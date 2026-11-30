# Migrate Callers Then Delete Legacy Apis

**Trigger:** Replacing an internal API with several consumers.

## Apply
Migrate every consumer, check integrations, remove obsolete API in the same controlled wave.

## Evidence
When this principle changes a decision, record the actual choice, affected file/command and observed outcome. A principle does not replace a test or a product decision.

## Anti-pattern
Do not leave dead compatibility paths indefinitely.

**Source lineage:** pstack `/poteto-mode` Principles index, pinned `35a90942a7f02e1ebbc2443643179815f2147954`. Adapted for Bstack; not a runtime dependency.
