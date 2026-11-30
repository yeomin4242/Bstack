# Guard The Context Window

**Trigger:** Large traces, bulk files, fan-out outputs or long sessions.

## Apply
Give bulk work to bounded helpers; keep concise evidence pointers and decisions in owning context.

## Evidence
When this principle changes a decision, record the actual choice, affected file/command and observed outcome. A principle does not replace a test or a product decision.

## Anti-pattern
Do not paste entire logs into main thread.

**Source lineage:** pstack `/poteto-mode` Principles index, pinned `35a90942a7f02e1ebbc2443643179815f2147954`. Adapted for Bstack; not a runtime dependency.
