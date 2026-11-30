# Minimize Reader Load

**Trigger:** When code takes disproportionate effort to trace.

## Apply
Shrink mutable scope, collapse one-caller wrappers, make state and flow explicit.

## Evidence
When this principle changes a decision, record the actual choice, affected file/command and observed outcome. A principle does not replace a test or a product decision.

## Anti-pattern
Do not add forwarding layers without a caller need.

**Source lineage:** pstack `/poteto-mode` Principles index, pinned `35a90942a7f02e1ebbc2443643179815f2147954`. Adapted for Bstack; not a runtime dependency.
