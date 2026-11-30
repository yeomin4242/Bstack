# Separate Before Serializing Shared State

**Trigger:** Concurrent work targets same file, branch, key or mutable object.

## Apply
Partition ownership or use isolated worktrees first; serialize only genuine shared invariants.

## Evidence
When this principle changes a decision, record the actual choice, affected file/command and observed outcome. A principle does not replace a test or a product decision.

## Anti-pattern
Avoid concurrent unsynchronized writes.

**Source lineage:** pstack `/poteto-mode` Principles index, pinned `35a90942a7f02e1ebbc2443643179815f2147954`. Adapted for Bstack; not a runtime dependency.
