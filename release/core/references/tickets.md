# Tickets — source of truth and BMAD V7 workflow

The authoritative requirements live in Sofia-managed Ticket files or a planned Ticket Entry; Bstack does not invent a second ticket database. Implemented source/board conventions are described in:

- `../workflows/bmad/spec.md`: Requirement derivation, source IDs and `.memlog.md`.
- `../workflows/bmad/slice.md`: Initiative, Thin Epic, Epic Refinement, Story slicing, `tickets/tickets.toml`.
- `../workflows/bmad/board.md`: Plan/Ticket/PR status separation, publishing and completion decisions.
- `../workflows/bmad/replan.md`: significant changes and stale descendent plans.
- `../workflows/bmad/handoff.md`: qualified contract sent to Poteto.

**Sofia is the only editor of derived Requirements/Constraints.** Any other Agent proposes source/decision changes with reasons; it does not rewrite an approved Ticket spec. Sofia writes new Entries below refined Epics. A planned Entry can exist without a Story file. Standalone small work goes to backlog or directly to Poteto. Preserve the path and ID of legacy Initiative-level Entries. PR, Plan and Ticket completion are read from their own sources.

With no tracker, read the owning Ticket’s decision record for completion. When a tracker is present, follow the project’s designated source and report discrepancies. See [Board](../workflows/bmad/board.md) for approval and legacy Plan handling.

## Writing aids and source-of-truth reminder

- [Initiative template](../templates/initiative.md) · [Epic template](../templates/epic.md) · [Story Plan template](../templates/story-plan.md)
- [Correct `tickets.toml` tables and path examples](../templates/ticket-tree-examples.md) · [Bstack-native `.memlog.md` example](../templates/memlog-example.md)

These examples are **instructional templates**, not an additional Ticket parser or automatic checker. A new Ticket must use actual source evidence, stable local IDs, qualified cross-Ticket refs and authorized acceptance decisions.

## Real-workflow acceptance requirement

Before declaring the Sofia → Poteto workflow validated, run [the host E2E protocol](../E2E_TICKET_ACCEPTANCE.md) with a test repository and record a real host's observed PRD, user approval, `[[epic]]`/`[[entry]]`, qualified handoff and Poteto Plan. An illustrative TOML/YAML template **does not** prove that a host obeyed the workflow. Until observed, record `NOT RUN` in [the host execution status](../HOST_EXECUTION_STATUS.md).
