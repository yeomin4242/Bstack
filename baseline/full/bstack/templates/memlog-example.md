# `.memlog.md` decision-log example (Bstack Markdown adaptation)

A Ticket's `.memlog.md` is an **append-only record** of decisions, requirements, constraints, assumptions, open questions and events. It is not a replacement for the Ticket's derived Requirements. **Sofia owns the Requirements/Constraints sections** and re-derives them from actual source documents and recorded decisions.

The following is an **illustrative Bstack-readable convention**, not a claim that this text is byte-for-byte compatible with upstream BMAD's native log writer. Use the format already established by a user's project when updating existing records.

```md
# Decisions and source trail — <ticket>

- Decision: <YYYY-MM-DD> — <approved decision>. Reason: <documented reason>. Source: <path#section or message ref>. Approved by: <actual approver>.
- Constraint: <YYYY-MM-DD> — <non-negotiable rule>. Source: <path#section>.
- Requirement: R1 — <observable capability>. Source: <FR-2 or parent R3>.
- Assumption: <unconfirmed premise>. Evidence needed: <source or experiment>.
- Open question: <unresolved product decision>. Owner: <role>. Blocks: <entry IDs, if known>.
- Event: <YYYY-MM-DD> — <recorded review/status event, only if it happened>.
- Completion decision: <local Entry ID or standalone Ticket ID> — done. Approved by: <actual approver>. Approved at: <observed date/time>. Acceptance evidence: <path/URL and observed result>.
```

## Rules

1. Append new records without rewriting old decisions or attributing approval to anyone who did not provide it.
2. Keep Requirement IDs stable when meaning is unchanged. When meaning changes, record the change and review impacted descendants and Build Plans.
3. Link every derived Requirement to an actual source or owning parent Requirement; a citation is not approval.
4. Update the Ticket's `sources:` and `companions:` references when an adopted source changes; do not bulk-copy the referenced document.
5. For a trackerless Epic, append the completion decision to that Epic’s `.memlog.md`. For standalone backlog work, record it in the owning Ticket’s decision record. Preserve the project’s established record format.
6. A narrative log alone does not validate Ticket Tree consistency. Sofia checks Coverage, `covers`, `after`, unknown blockers and status separately.
7. Under Markdown-only Bstack, these rules are **Agent instructions**, not a parser or a transaction system; read and reconcile the actual files before asserting success.
