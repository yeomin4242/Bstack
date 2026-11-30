# Verification and evidence discipline

The goal is observable behavior, not a friendly PASS. Identify the **matching surface** (real web app, API, CLI, mobile flow, DB migration, library contract). Inspect existing project harness first; if none, propose/create a project-local reproducible procedure when requested.

- Record baseline failure before a fix when reproducible; use the same scenario after the change.
- Capture exact commands, outputs, logs/screenshots and current commit/PR head. Label missing tool or inaccessible environment `INCONCLUSIVE` or `BLOCKED`.
- QA creates additional automated API/E2E coverage for working features; unit tests on work-in-flight belong to implementation.
- Independent verification requires a separate non-author execution context and observation of the real artifact. An AI reviewer comment, CI green or author self-test is not equivalent.
- Shipping checks current PR head/base, required review, protected CI and permissions through actual host/Git Forge tools; no trusted verifier means no independent PASS claim.
- Never present markdown evidence as a cryptographic attestation or host-level enforcement.
