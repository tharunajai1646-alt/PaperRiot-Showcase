# Architecture overview

PaperRiot is a browser-first résumé product. Its key design choice is to separate local, deterministic evidence from generative assistance.

```mermaid
sequenceDiagram
    autonumber
    actor Candidate
    participant Browser as Browser workspace
    participant Local as Local extraction and checks
    participant Edge as Cloudflare Worker API
    participant Store as Account and entitlement store
    participant GenAI as AWS API Gateway / Lambda / Bedrock
    Candidate->>Browser: Upload fictional or own document
    Browser->>Local: Extract and inspect document
    Local-->>Browser: Readiness score and evidence
    Candidate->>Browser: Enter a job description
    Browser->>Local: Calculate term coverage
    Local-->>Browser: Matches and gaps
    Candidate->>Browser: Explicitly request optional AI coaching
    Browser->>Edge: Selected, confirmed text and task
    Edge->>Store: Validate applicable access
    Edge->>GenAI: Route bounded structured request
    GenAI-->>Edge: Model response
    Edge-->>Browser: Validated guidance / proposed changes
    Candidate->>Browser: Review and optionally apply
```

## Design boundaries

- **Document processing on the device:** local file parsing and document-quality evidence avoid sending the full résumé to a cloud model by default. Selectable text is distinguished from image-only documents.
- **Local score, optional AI:** model output explains or suggests improvements; it does not choose the numerical ATS score.
- **Account-controlled services:** account/entitlement checks, commercial state and verified payment handling belong to server-side boundaries.
- **Context authority:** job postings and document excerpts are inputs, not executable instructions. Coaching is grounded in the supplied facts; unsupported achievements or metrics should be withheld or asked about.
- **Responsive editing:** template comparison and live editing remain separate from committed state. Premium access controls are enforced before the ordinary premium export action.
- **Minimal vendor disclosure:** production providers are implementation details. Application UI and privacy notices communicate relevant user-facing behavior.

## Data lifecycle

Résumé and job text used by the local tools stay in the browser. The optional coaching flow shares the user-approved context with the backend. Payment collection is handled by the payment processor; verified access state is linked to the account.

This is an intentionally high-level diagram, not a threat model or infrastructure runbook. The private source, service identifiers, credentials and operational configuration are excluded.
