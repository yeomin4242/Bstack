# BMAD V7-style Ticket Tree examples — Bstack Markdown adaptation

These examples describe the **files Sofia writes in the user's workspace**. They are NOT additional plugin executables and contain invented, illustrative product names. Preserve existing agreed Ticket IDs and layouts instead of replacing them with examples.

## Workspace layout

`<output-folder>` is the [configured Bstack output folder](../references/output-folder.md).

```text
<output-folder>/
  initiative-checkout/
    initiative-checkout.md
    .memlog.md                        # only when decisions/changes need recording
    tickets/
      tickets.toml                    # [[epic]] tables
      epic-cart/
        epic-cart.md                  # starts as refined: false
        .memlog.md
        tickets/
          tickets.toml                # [[entry]] tables for story / spike / bug
          story-add-item-plan.md      # created by Plan-only or Build, may exist without leaf story .md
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
- Poteto records Plan `built` after execution and verification. Sofia records the authorized Ticket completion decision as described in the [Board workflow](../workflows/bmad/board.md).
- Use an independent `backlog/bug-discount.md` Ticket or the user’s bounded direct request for small work. Its Plan can sit in `backlog/`. Preserve the path and ID of any existing Initiative-level Entry and ask Sofia to resolve its routing before execution.

**Reference:** BMAD V7 `skills/method/bmad-agent-po/assets/tickets-template.toml` at the pinned source commit listed in `references/source-lock.md`. These are Bstack-authored illustrations, not verbatim upstream examples.
