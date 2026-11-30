# Make Operations Idempotent

**Trigger:** Retryable commands, lifecycle operations, partial failures.

## Apply
Use stable operation identity and inspect current state before retrying; repeated execution should converge.

## Evidence
When this principle changes a decision, record the actual choice, affected file/command and observed outcome. A principle does not replace a test or a product decision.

## Anti-pattern
Do not blindly repeat external side effects after timeouts.

**Source lineage:** pstack `/poteto-mode` Principles index, pinned `35a90942a7f02e1ebbc2443643179815f2147954`. Adapted for Bstack; not a runtime dependency.
