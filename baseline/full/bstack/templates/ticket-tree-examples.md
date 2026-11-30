# BMAD V7-style Ticket Tree examples — Bstack Markdown adaptation

These examples describe the **files Sofia writes in the user's workspace**. They are NOT additional plugin executables and contain invented, illustrative product names. Preserve existing agreed Ticket IDs and layouts instead of replacing them with examples.

## Workspace layout

```text
<planning-store>/
  initiative-checkout/
    initiative-checkout.md
    .memlog.md                        # only when decisions/changes need recording
    tickets/
      tickets.toml                    # [[epic]] tables (or [[entry]] on a no-epic initiative)
      epic-cart/
        epic-cart.md                  # starts as refined: false
        .memlog.md
        tickets/
          tickets.toml                # [[entry]] tables for story / spike / bug
          story-add-item-plan.md      # generated on a build, may exist without leaf story .md
  backlog/
    bug-discount.md                   # standalone work need not invent an Epic
```

## Initiative `tickets/tickets.toml` (example)

```toml
# One [[epic]] per Epic, in build order. The id is local and permanent.
# No status here; Plan/Ticket status is tracked separately.
[[epic]]
id = 1
slug = "epic-cart"
title = "Shopping cart"
description = "A shopper can add and review items in the cart."
covers = ["R1"]                    # Parent Initiative Requirement IDs
# after = [{ epic = 2, needs = "the shared pricing contract" }]
```

## Epic `tickets/tickets.toml` (example)

```toml
# One [[entry]] per planned Story, Spike or Bug. Do NOT write [[story]].
[[entry]]
id = 1
type = "story"                      # story | spike | bug
title = "Add one item"
description = "Add an item through API and interface to cart state."
verify = "A shopper adds an item and sees it in the cart."
covers = ["R1"]                    # Epic's local Requirement IDs
after = []                         # Prerequisites only; not an implicit sequence
hitl = false
risk = "medium"
# unknown = "Product decision required before implementation"
# refine = true                   # Only on explicit request
# plan_checkpoint = true          # Human approves the plan before continuing
# done_checkpoint = true          # Pause after this entry for human decision

[[entry]]
id = 2
type = "story"
title = "Remove an item"
description = "Remove an existing cart item and update visible state."
verify = "A shopper removes the item and it no longer appears."
covers = ["R1"]
after = [1]                       # Same Epic entry ID, not parent Requirement ID
hitl = false
risk = "low"
```

## Identity and required invariants

- `id` is permanent **inside its owning container**; `1` can appear in several Epics. Handoffs qualify it by workspace/initiative/Epic path rather than claiming a globally unique `1`.
- `covers` uses the owning parent Ticket's local Requirements. Requirements themselves use stable `R<n>` IDs with source or parent citations.
- `after` is an actual prerequisite, not the display order. Check missing targets, cycles and cross-Epic dependencies before publishing.
- A newly sliced Epic remains `refined: false`, with no finalized Epic Requirements. Sofia refines it before slicing its Stories.
- Planned entries require no separate leaf Story file. On execution, Poteto reads `[[entry]]`, its Epic and its sources/companions, then writes a **separate Plan** with frontmatter `ticket`, `status` and `baseline_revision`.
- The Plan may reach `built`; Sofia or an authorized user/orchestrator separately decides `done`. A PR `MERGED` does not imply Ticket `done`.
- Never fabricate an Initiative/Epic/Story for a small direct engineering task. A backlog file or the user's bounded intent is enough.

**Reference:** BMAD V7 `skills/method/bmad-agent-po/assets/tickets-template.toml` at the pinned source commit listed in `references/source-lock.md`. These are Bstack-authored illustrations, not verbatim upstream examples.
