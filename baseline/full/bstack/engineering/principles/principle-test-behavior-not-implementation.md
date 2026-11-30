# Test Behavior Not Implementation

**Trigger:** Writing or reviewing tests.

## Apply
Test user-observable semantics and public contracts, not incidental call order or private implementation.

## Evidence
When this principle changes a decision, record the actual choice, affected file/command and observed outcome. A principle does not replace a test or a product decision.

## Anti-pattern
Avoid brittle mocks that pass while behavior is broken.

**Source lineage:** pstack `/poteto-mode` Principles index, pinned `35a90942a7f02e1ebbc2443643179815f2147954`. Adapted for Bstack; not a runtime dependency.
