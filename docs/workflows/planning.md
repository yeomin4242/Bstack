# From idea to implementation plan

[한국어](planning.ko.md) · [Usage guide](../usage.md)

Start here when the requested behavior needs a product decision or several related changes. Bring an issue, notes, an agreed brief, or an existing ticket. A bounded bug with a reproducible check can go straight to [Build](build.md).

```mermaid
flowchart TD
    accTitle: Plan an approved ticket
    accDescr: Draft and approve requirements, refine the Epic, approve a Story entry, and save the plan without editing code.
    Start([Feature idea or existing work]) --> Existing{Approved ticket available?}
    Existing -->|Yes| Plan["bstack · Request a plan only"]
    Existing -->|No| Settled{Requirements agreed?}
    Settled -->|Yes| Epic["bstack-epics · Draft the Epic"]
    Settled -->|No| PRD["bstack-prd · Draft requirements"]
    PRD --> Product{PRD approved?}
    Product -->|No| Decision([Wait for the product decision])
    Product -->|Yes| Epic
    Epic --> Scope{Epic scope agreed?}
    Scope -->|No| Decision
    Scope -->|Yes| Refine["bstack-epics · Refine the Epic"]
    Refine --> Stories["bstack-stories · Draft entries"]
    Stories --> Story{Entry approved?}
    Story -->|No| Decision
    Story -->|Yes| Plan
    Plan --> Draft([Save a draft Plan beside the ticket])
```

## Example requests

1. **Agree on the behavior.** Select `bstack-prd`. “Draft a short PRD for renaming a saved bookmark. Keep the URL unchanged and make the new title persist after reload. Leave search and folders outside the scope. Save it as `prd-bookmarks.md`.” Read the result and resolve the decisions before approving it.
2. **Prepare a ticket.** Give `bstack-epics` the approved source. Ask for a thin Epic with its outcome, boundaries, and acceptance check. Confirm the scope and ask to refine it, then use `bstack-stories` to produce entries in that Epic. Approve the entry you want to build. Its `verify` should describe an executable check.
3. **Save the plan.** Select `bstack`. “Write only the implementation plan for `_bstack-output/initiative-bookmarks/tickets/epic-bookmark-titles/tickets/tickets.toml#1`. Stop after saving the plan.”

## Hand off to Build

Use the path returned by your session. The number after `#` identifies the entry within that particular file. Continue with the approved source, the ticket path and ID, its acceptance check, and the draft Plan beside the ticket. Send a separate Build request once you've reviewed the Plan.

[Bstack ticket examples](../../release/core/templates/ticket-tree-examples.md) · [Build flow](build.md) · [BMAD: Plan the Work](https://docs.bmad-method.org/plan/plan-the-work/)
