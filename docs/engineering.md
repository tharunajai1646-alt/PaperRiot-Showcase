# Verification notes

The engineering process combines focused unit tests, mocked commercial service states, synthetic documents in an isolated browser and read-only public smoke tests.

| Scenario | Expected behavior |
| --- | --- |
| Repeated scan | Same document and job terms produce the same local evidence. |
| Job matching | Matching 2 of 3 specified terms yields 67%, separately from readiness. |
| Multi-page PDF | Both pages and corresponding selectable text remain available. |
| Scanned / unsupported file | Clear limitation shown instead of a fabricated score. |
| Editing and layout | Template previews do not replace or erase user content. |
| Commercial access | Free users retain free layouts. Unpaid premium previews are watermarked; verified access controls premium export. |
| Paid access revoked | Restore free layout without erasing résumé text. |
| AI answers | Provide useful guidance; do not invent metrics, employment or credentials. Proposed edits require review. |

The latest reported full regression suite at the time this showcase was prepared passed **309 tests**. Tests include synthetic data and provider mocks. Independent browser checks covered 102 template cards, 20 free PDF exports, representative premium exports under simulated entitlement, current public checkout offers and public page navigation.

## Trade-offs and limits

- A PaperRiot readiness estimate is not independently calibrated to every employer's ATS. It must not be sold as an interview or hiring probability.
- Job board discovery is limited to supported public employer sources. It is not a crawler of arbitrary job networks.
- Native speech recognition quality and availability depend on device/browser support. A genuine desktop fixture produced editable text but was not word-perfect; Android hardware recognition was not independently certified.
- Payment and entitlement flows require real account/provider verification in live use. Mock tests cannot demonstrate actual customer financial outcomes.
- No business revenue, user count, affiliation, employer approval or hiring-success claim is made.
