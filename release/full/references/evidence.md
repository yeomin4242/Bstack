# Evidence — what can actually be claimed

Distinguish: (a) author/self-verification, (b) non-author independent real-surface verification, and (c) Git Forge CI. One does not imply another.

- A PASS names tested scenario, actual command or action, observed result, current code/PR target, evidence location and environment. `INCONCLUSIVE` is not PASS.
- A Code Review identifies source-supported issues; `Interrogate` keeps only reproduced/probed counterexamples; `QA` creates API/E2E tests for implemented features; `Verify` drives an actual UI/API/CLI when the host allows.
- For code changes, run relevant project tests and matching-surface tests. If a browser or service isn't available, describe what remains unverified rather than claiming user behavior proved.
- Shipping's independent verdict must come from a reviewer that did not author the change and observed the actual artifact. CI/checks are verified through trusted Git Forge controls where available.
- A report is not a cryptographic attestation and a markdown file cannot enforce tool security boundaries.

See `../engineering/references/verification.md`.
