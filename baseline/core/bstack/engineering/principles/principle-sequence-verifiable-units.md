# Sequence Verifiable Units

**Trigger:** Multi-step migration, batch changes, stacked PRs.

## Apply
Split work into small units, verify each, record a stable checkpoint before proceeding.

## Evidence
When this principle changes a decision, record the actual choice, affected file/command and observed outcome. A principle does not replace a test or a product decision.

## Anti-pattern
Do not defer all tests to the last giant PR.

**Source lineage:** pstack `/poteto-mode` Principles index, pinned `35a90942a7f02e1ebbc2443643179815f2147954`. Adapted for Bstack; not a runtime dependency.
