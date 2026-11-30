# Subtract Before You Add

**Trigger:** During refactor, rewrite or feature reshaping.

## Apply
Delete dead paths, wrappers and obsolete dependencies before adding new ones.

## Evidence
When this principle changes a decision, record the actual choice, affected file/command and observed outcome. A principle does not replace a test or a product decision.

## Anti-pattern
No speculative extra compatibility layer.

**Source lineage:** pstack `/poteto-mode` Principles index, pinned `35a90942a7f02e1ebbc2443643179815f2147954`. Adapted for Bstack; not a runtime dependency.
