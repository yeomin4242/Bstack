# Sofia Board and Completion

## Read the board

1. Resolve the Ticket by its owning path and local Entry ID or by its standalone backlog file. Entries without Plans can be shown as `planned`. A read-only Board lookup shows the existing location and ID of a legacy Initiative-level Entry. Keep its displayed Plan state separate from its execution eligibility and report unresolved routing to Sofia. Hold execution handoff until Sofia's decision is recorded.
2. Read the Plan alongside the Ticket’s completion record and any Git/PR or tracker state. Show the source of each value. Poteto records Plan `built` when implementation and verification finish. A Ticket remains incomplete until an authorized completion decision is available.

## Record and verify completion

1. Sofia checks the Ticket’s Done-when and the actual acceptance evidence. Record the authorized decision with the local Entry ID or backlog identifier, approver, approval timestamp and evidence reference.
2. With no tracker, use the owning Epic’s `.memlog.md` for an Epic Entry and the owning Ticket’s decision record for standalone backlog work. Create the record for the first decision if needed. Append decisions using the existing project format and preserve prior entries.
3. With a tracker, follow the project’s designated completion source (the tracker or the local decision record). Check actual permissions before writing. If the sources disagree, show both with their provenance and report the designated result. If the sources conflict and the project has designated neither, defer the completion verdict.
4. Show Ticket `done` once the authorized completion decision is recorded. A Plan can remain `built` while its Ticket is `done`. Preserve any legacy Plan `done` value and its history. If the corresponding completion evidence is missing, show that Ticket completion is unconfirmed.
5. Track PR `MERGED` separately. For Epic closure, check all relevant outcomes and integrated verification. Apply the project’s separate closure decision and any configured retrospective.

## Publish changes

Validate IDs, parent relations, dependencies and the requested transition before writing. If records conflict, report the conflict and preserve existing user edits. When dropping or moving a Ticket, record the authorized decision and affected dependencies. Preserve completed work history.

Return the observed Ticket, Plan and PR states, the supporting sources, and any unresolved decisions. See the [Plan template](../../templates/story-plan.md), [completion decision example](../../templates/memlog-example.md) and [Ticket Tree examples](../../templates/ticket-tree-examples.md).
