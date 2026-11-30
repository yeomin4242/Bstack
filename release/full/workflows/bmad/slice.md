# Initiative → Thin Epic → Refined Epic → Stories

## Initiative and thin epics
1. Resolve the real outcome(s), boundaries, requirements and code deployment boundaries. On an existing codebase inspect the affected systems enough to identify shared code and meaningful integration seams.
2. Propose **one Epic** unless a distinct outcome or independently usable piece justifies separation; do not split merely along module names.
3. Draft the Initiative’s `tickets/tickets.toml` with `[[epic]]` tables and stable Epic IDs, `covers` qualified parent Requirement references and `after` dependencies. Explain build order, interaction between Epics, shared decisions and touch points.
4. After confirmation, write each **thin Epic** (`refined: false`) with Outcome, Boundaries, Known Done-when and Sources, but do not pretend detailed Requirements are finalized.

## Refinement
5. Before breaking an Epic into Stories, review its parent Requirements and unresolved technical/product questions; decide to settle now, spike, or explicitly defer without weakening the agreed outcome.
6. Use John/Sally/Winston when an Epic needs more product, UX or shared architecture detail. Sofia incorporates their results as `companions:` or source links, then derives Epic Requirements and marks `refined: true`.

## Story breakdown
7. Write Stories sized for one focused agent session. Each adds one checkable step toward Epic Done-when. A technical/internal Story is legitimate; user-visible behavior is not always required.
8. Capture `covers` qualified requirement refs, `after` dependencies, runnable Done-when, owner of shared interfaces, risk, and unknowns. Put prerequisite setup and tests into the Story needing them; never substitute a placeholder for an accepted requirement. Tests are part of each Story; a closing integrated E2E suite may also be its own Story when required.
9. Store planned entries in the Epic's `tickets/tickets.toml`; a separate Story Markdown is optional. Validate cyclic dependencies, coverage, duplicate IDs and cross-Epic edges before accepting.

## Small-work exception
One coherent small bug fix may be tracked in the [configured output folder](../../references/output-folder.md)'s standalone `backlog/`, or go directly to Poteto with bounded intent and a reproducible acceptance condition. New Initiative work is tracked as `[[entry]]` under a refined Epic.

## Exit
Return proposed/accepted Tree, thin/refined states, coverage, order and any blocking unknowns; never claim unapproved slicing was accepted.

## Concrete Ticket Tree writing contract

Use [Ticket Tree examples](../../templates/ticket-tree-examples.md) rather than inventing `[[story]]` or putting Plan `status` into `tickets.toml`. A `[[entry]]` may refer to a Story, Spike or Bug and can exist before a leaf Markdown file is created. `id` is permanent **inside the container**; a handoff must include its path and ID. An Epic's `covers` refers to Initiative Requirements; an Entry's `covers` refers to Epic Requirements. `after` expresses real prerequisites and must be checked for missing links and cycles.

Preserve the original path and ID of a legacy Entry stored directly under an Initiative. Show it on the Board. If execution is requested, Sofia decides whether to move it to a refined Epic or standalone backlog. Hold implementation handoff while that routing decision is unresolved.

Before accepting any new `[[entry]]` breakdown: confirm the Epic is `refined: true`, and the user has actually approved its boundaries/Requirement meaning. If the Epic remains thin, propose refinement or a clearly named Spike, not fabricated detail. The [Epic template](../../templates/epic.md) and [Story Plan template](../../templates/story-plan.md) have separate roles.
