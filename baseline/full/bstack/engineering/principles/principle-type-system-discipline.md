# Type System Discipline

**Trigger:** Typed-language API, signature or domain model design.

## Apply
Use expressive types and explicit parsing to rule out illegal states and mixing of domain IDs.

## Evidence
When this principle changes a decision, record the actual choice, affected file/command and observed outcome. A principle does not replace a test or a product decision.

## Anti-pattern
Avoid unchecked strings for distinct identifiers.

**Source lineage:** pstack `/poteto-mode` Principles index, pinned `35a90942a7f02e1ebbc2443643179815f2147954`. Adapted for Bstack; not a runtime dependency.
