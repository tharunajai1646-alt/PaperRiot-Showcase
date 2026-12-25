# Illustrative example: deterministic term coverage

This original educational sample is separate from the proprietary production application. It demonstrates exact case-insensitive phrase matching with Unicode token boundaries and deduplication. It uses no resume database, AI provider, authentication or payment code.

A production ATS checker needs document extraction, domain vocabulary, context and validation beyond this example. The percentage is the proportion of explicitly supplied terms found; it is not an ATS readiness score or hiring probability.

```sh
node --test examples/job-term-coverage.test.mjs
```
