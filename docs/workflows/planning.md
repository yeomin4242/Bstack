# From idea to implementation plan

[한국어](planning.ko.md) · [Usage guide](../usage.md)

Start here when the requested behavior needs a product decision or several related changes. Bring an issue, notes, an agreed brief, or an existing ticket. On an existing (Brownfield) codebase with ambiguous direction, use `bstack-reframe` (when domain terminology is vague) and clear the fog with `bstack-grill` (single-session `decision-brief`, or multi-session Wayfinder `map.md`) before writing a Plan or Epic. A bounded bug with a reproducible check can go straight to [Build](build.md).

```mermaid
flowchart TD
    accTitle: Plan an approved ticket
    accDescr: Draft and approve requirements, refine the Epic, approve a Story entry, and save the plan without editing code.
    Start([Feature idea or existing work]) --> Existing{Approved ticket available?}
    Existing -->|Yes| Plan["bstack · Request a plan only"]
    Existing -->|No| Settled{Requirements agreed?}
    Settled -->|Yes| Epic["bstack-tickets · Draft the Epic"]
    Settled -->|No| PRD["bstack-prd · Draft requirements"]
    PRD --> Product{PRD approved?}
    Product -->|No| Decision([Wait for the product decision])
    Product -->|Yes| Epic
    Epic --> Scope{Epic scope agreed?}
    Scope -->|No| Decision
    Scope -->|Yes| Refine["bstack-tickets · Refine the Epic"]
    Refine --> Stories["bstack-tickets · Slice entries"]
    Stories --> Story{Entry approved?}
    Story -->|No| Decision
    Story -->|Yes| Plan
    Plan --> Draft([Save a draft Plan beside the ticket])
```

## Example requests

1. **Agree on the behavior.** Select `bstack-prd`. “Draft a short PRD for renaming a saved bookmark. Keep the URL unchanged and make the new title persist after reload. Leave search and folders outside the scope. Save it as `prd-bookmarks.md`.” Read the result and resolve the decisions before approving it.
2. **Prepare a ticket.** Give `bstack-tickets` (Sofia) the approved source. Ask for a thin Epic with its outcome, boundaries, and acceptance check. Confirm the scope and ask to refine it, then slice entries in that Epic. Approve the entry you want to build. Its `verify` should describe an executable check.
3. **Save the plan.** Select `bstack`. “Write only the implementation plan for `_bstack-output/initiative-bookmarks/tickets/epic-bookmark-titles/tickets/tickets.toml#1`. Stop after saving the plan.”

## Hand off to Build

Use the actual Plan path returned by your session. After review, select `bstack-build` and say “Implement the approved Plan at `<path>` and run its acceptance check.” Include the ticket path and ID if there is one. The number after `#` identifies the entry within that particular ticket file.

If the scope is already settled and you want both steps in one request, select `bstack` and say “Save the implementation Plan, then implement that Plan now.” The same Plan carries through to Build in Poteto mode. If you ask to review it first, Bstack stops after saving the Plan.

With Full, use `bstack-party` when a choice is still open. Party asks relevant subagents for read-only perspectives and compares their findings. It reports which agents contributed and identifies any perspectives filled in by the current session. Once you've chosen, give that decision to `bstack` as input for the Plan.

If Antigravity print mode returns `PENDING`, continue the original conversation with `agy --conversation <conversation-id>` and ask for the outstanding results. Use the parent conversation ID from the JSON output or `agy conversations list`. In an interactive session, `/agents` shows the outstanding workers.

[Bstack ticket examples](../../release/core/templates/ticket-tree-examples.md) · [Build flow](build.md) · [BMAD: Plan the Work](https://docs.bmad-method.org/plan/plan-the-work/)
