# Sofia Board and Completion (BMAD V7 method adaptation)

## Read
1. Resolve an explicit Ticket reference within the correct workspace and initiative, including planned entries that have no leaf file and standalone backlog entries.
2. Read the Ticket Tree and the corresponding Plan when present. Keep tracker state, Plan state and Git/PR state distinct; report provenance of each.

## Plan state
- `draft` / `ready-for-dev` / `in-progress` / `in-review` / `built` / `blocked` / `done` / `dropped` are Plan-level labels in the BMAD-style convention.
- A `built` run means execution finished and still needs a separate completion decision. `PR_OPEN` or `MERGED` do not by themselves mean `done`.
- Do not mark Ticket `done` or `dropped`, assign a human, or assert approval without an authorized decision.

## Publish / mark
3. Validate IDs, parent relations, dependencies and the requested transition before writing. Preserve existing plan/history and user edits; if there's a conflict, report it instead of force-overwriting.
4. For a tracker bridge, adapt to the existing tracker and inspect its permissions; do not assume a network connector exists.
5. For completion, check the **specific** Story's done-when and acceptance evidence, record who made the decision and when. Epic closure is a separate check of all outcomes/integrated verification; retrospective is an optional or configured additional activity.
6. When dropping or moving an entry, write the explicit user decision and affected dependencies. Never erase a completed work record.

## Output
Return accurate status and blockers, cite paths/PRs/commit IDs, and distinguish observed state from intended next step.

## Persisted status and ownership contract

Read the [Story Plan template](../../templates/story-plan.md) for `status`, `ticket`, and `baseline_revision` Frontmatter. A planned `[[entry]]` need not have any Plan yet; its absence does not imply `done`. The Plan is written next to its owning Epic's `tickets.toml` (or in `backlog/`), and its `ticket` refers to the local entry ID or standalone stem.

Ticket/board state, Plan state and real Git/PR state must be reported separately. Poteto can record `built`; Sofia or another **actually authorized** decision holder may record `done` after checking the relevant Completion Contract. Preserve prior decisions and never assume a tracker integration exists.
