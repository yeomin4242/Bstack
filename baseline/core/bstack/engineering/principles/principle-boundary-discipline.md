# Boundary Discipline

**Trigger:** Validation, error handling or adapter changes.

## Apply
Parse and guard untrusted input at boundaries, use reliable internal invariants, keep business logic focused.

## Evidence
When this principle changes a decision, record the actual choice, affected file/command and observed outcome. A principle does not replace a test or a product decision.

## Anti-pattern
Avoid redundant validation on every internal function.

**Source lineage:** pstack `/poteto-mode` Principles index, pinned `35a90942a7f02e1ebbc2443643179815f2147954`. Adapted for Bstack; not a runtime dependency.
