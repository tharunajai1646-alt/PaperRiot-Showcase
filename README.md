# PaperRiot — Resume Studio

**A privacy-minded résumé workspace, built and operated by Tharun Ajai.**

[Open the live application](https://paperriot.petal-eustoma.workers.dev/) · [Architecture](docs/architecture.md) · [Testing and trade-offs](docs/engineering.md) · [Illustrative matching example](examples/README.md)

PaperRiot brings résumé analysis, editing, template selection, job comparison and contextual career coaching together in one responsive product. It distinguishes measurable document and keyword evidence from generative guidance, so candidates can see the reason for a suggestion instead of trusting an unexplained AI score.

> **Portfolio scope:** This is a public engineering showcase, not the production source repository. Proprietary product code, paid template assets, infrastructure configuration, account records and payment implementation remain private. The screenshots use fictional content. PaperRiot is an AI-assisted solo-founder project; system design, iterations, testing and deployment are part of the engineering work presented here.

## Product capabilities

| Workspace | What it does |
| --- | --- |
| **ATS Checker** | Local PDF, DOCX, TXT and permitted JSON import; deterministic readiness and separate job-term matching; original PDF page previews, located document errors and concrete improvement opportunities. |
| **Résumé Builder** | Responsive editor, live A4 canvas, non-destructive template previews, explicit apply, text export, local draft versions and selectable-text PDF download. |
| **Template gallery** | 102 editable layouts: 20 free and 82 premium. Locked layouts show preview watermarks; the retained free layout is not replaced until an entitled choice is applied. |
| **AI Coach Pro** | Context-aware career coaching tasks, résumé rewrites, interview practice and grounded suggestions. Users review the selected context and proposed wording; nothing is automatically inserted into their draft. |
| **Tailor** | Compare a résumé with a supplied job description or browse supported public employer boards, then review missing terms and known evidence. |
| **Commercial controls** | Separate ₹149 one-time premium-template purchase and ₹149 one-month Coach Pro pass, with 30 AI replies and no automatic renewal. Account-bound access and verification are handled server-side. |

The document readiness score is a transparent product-specific estimate, **not an official employer ATS score, hiring prediction or guarantee**. Different systems and job requirements produce different results.

## Architecture at a glance

```mermaid
flowchart LR
    U[Browser / responsive workspace]
    L[Local document extraction and checks]
    E[Edge API and identity boundary]
    D[(Account and entitlement store)]
    A[AWS API Gateway / Lambda]
    B[Amazon Bedrock]
    P[Razorpay]
    J[Supported public job boards]
    U --> L
    U -->|Explicitly selected AI context| E
    E --> D
    E --> A --> B
    U -->|User-approved checkout| P
    P -->|Verified payment events| E
    E --> J
```

- **Edge:** Cloudflare Workers serve the browser assets and backend application routes; Cloudflare D1 supports account-linked access and payment state.
- **Document and matching:** browser-local JavaScript, PDF.js and local document parsing; NumPy, pandas and scikit-learn support local analytical workflows, with a locally bundled skills catalogue.
- **Generative AI:** AWS API Gateway, Lambda, and Amazon Bedrock support selected coaching requests; server-side routing, grounding and validation distinguish advice from editable output.
- **Payments:** Razorpay integration, account sign-in and server-side entitlement verification; the showcase contains no payment credentials, customer records or production configuration.

## Engineering evidence

| Evidence | Verified |
| --- | --- |
| Automated regression suite | 309 tests passed in the latest reported full suite at the time of this showcase. |
| Template verification | 102 unique cards and preview states checked; 20 free / 82 premium; all 20 free layouts exported and re-imported as selectable single-page PDFs with a synthetic draft. |
| Regression scenarios | Stable repeated scoring, job-term mismatch, PDF page preview, DOCX/TXT extraction, malformed and scanned PDF handling, premium access revocation, and payment UI mock states. |
| Security-oriented changes | Server-side account/entitlement checks, upload and request limits, privacy controls, transport/security headers, and dependency upgrade to PDF.js 6.5.438. |
| Real deployment smoke checks | Public responsive navigation, synthetic uploads, score visibility, free PDF export, and both guest checkout offers. Payment flows were tested with fixtures; this showcase makes no claim about actual customer transactions. |

### Preview

The screenshots below use a made-up résumé and job description. No real account or customer data is shown.

![ATS workspace — fictional document](screenshots/ats-desktop.png)

![Builder — fictional draft](screenshots/builder-desktop.png)

![Mobile ATS workspace](screenshots/ats-mobile.png)

![Career coaching workspace, guest view](screenshots/coach-desktop.png)

## Sample code

`examples/job-term-coverage.mjs` is an intentionally small, independently written illustration of deterministic exact-term matching. It is not PaperRiot's production scorer and it demonstrates only the distinction between matching evidence and generative advice.

Run its focused tests using Node.js 22+:

```sh
node --test examples/job-term-coverage.test.mjs
```

## About the founder

**Tharun Ajai** — project founder and AI-assisted developer. The project provides a practical case study in browser-local data processing, AWS-backed generative AI, edge deployment, structured validation, payment integration, responsive interfaces and iterative quality engineering.

[Explore PaperRiot](https://paperriot.petal-eustoma.workers.dev/) · [Developer portfolio](https://tharun-ajai-portfolio16.netlify.app/)
