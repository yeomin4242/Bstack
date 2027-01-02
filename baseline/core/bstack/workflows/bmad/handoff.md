# Handoff — Matt / BMAD planning & Ticket roles → Poteto

## Minimal accountable handoff

| Field | Origin | Receiving responsibility |
|---|---|---|
| Goal and observable Done-when | Actual user/approved product decision | Preserve; do not reduce or invent |
| Scope, exclusions, Constraints | Sofia's Ticket / authorized source | Implement within boundaries |
| Owning paths | Initiative → refined Epic → planned `[[entry]]`, or standalone backlog | Resolve by owning path and local ID |
| Requirements | Qualified parent/child `R<n>` / `CAP-N` and source IDs | Follow settled intent; report conflicts to Sofia |
| Acceptance | Existing Entry `verify` or approved Story criteria | Plan may add runnable technical checks; Build records per-AC proof (`*-result.md`, explicit `NOT VERIFIED` for unrun checks) |
| UX/architecture | Actual companion document path or URL | Read only relevant adopted decisions |
| Baseline and code area | Git state when observed | Plan-only drafts may leave `baseline_revision` blank. Build records the actual HEAD immediately before its first code edit. |
| Risk, unresolved decisions, permissions | Source-supported facts and user/host grants | Do not manufacture approval or launch a forbidden action |

Example Ticket ref: `workspace/initiative-checkout/tickets/epic-cart/tickets/tickets.toml → [[entry]] id=1`. `R1` by itself is **not** globally unique.

## Stage transition

1. Finish current stage and record the artifact paths, factual decisions and unresolved gaps. Handoff *files and facts*, not the previous Agent's persona or a pretend independent conversation.
2. Previous Owner releases its stage authority. New Owner activates its own role/Skill and reads authoritative files first. Only one Engineering Owner is active for a code change.
3. Poteto verifies the owning path and local ID before writing a Plan. If the Entry lives directly under an Initiative and its routing is unresolved, return its existing path and ID to Sofia and stop with no file writes. For a resolved Epic Entry, read Epic Requirements and the applicable Sources/Companions. Use the owning Ticket for standalone backlog work. For a small direct task without a Ticket, use bounded user intent and reproducible acceptance without creating planning files.
4. Missing product decisions go to John/Sally/Winston and Sofia. Poteto may select engineering details but must not silently modify Sofia's derived Requirements.
5. Distinguish `built`, `done`, `MERGED`, and Epic closure; none implies another.

## Matt (Brownfield Decision) → BMAD / Poteto

| Artifact | Origin | Receiving responsibility |
|---|---|---|
| `decision-brief` (chat or `_bstack-output/grill/<slug>.md`) | Matt (`bstack-grill`) | Decision input for `/bstack` Plan or small `bstack-build`; never treated as an execution Plan file itself. |
| `wayfinder-map` (`_bstack-output/wayfinder/<slug>/map.md`, `status: handed-off`) | Matt (`bstack-grill` Wayfinder mode) | Small settled scope (1–2 stories) → Poteto Plan/Build; multi-story or shared-boundary scope → cited in `sources:` by Winston (`bstack-architecture`) or Sofia (`bstack-tickets`). |
| `needs_probe` node | Matt (`bstack-grill` Wayfinder mode) | Poteto runs `bstack-explore` (impact mode) or `prototype` and returns cited evidence to attach back to the decision node. |

**Backward loopback from Build:** if `bstack-build` hits a product requirement conflict, stop and route to Sofia (`bstack-tickets` → [replan](replan.md)); if it hits unexpected legacy trade-off fog, pause without guessing, settle the branch in one `bstack-grill` pass, update the Plan, and resume `bstack-build`.

## Direct Skill versus multi-stage `/bstack`

- An explicitly named individual Skill runs to **its own** exit and stops, even if the message requests follow-up stages; name the follow-up Skill and necessary artifact.
- An explicitly multi-stage `/bstack` request can proceed through the stages **within that request** with one Owner at a time. Stop at missing decisions/approval, unsupported capabilities, or a requested plan-only/read-only exit.
- Exploration (`bstack-explore`) and reframing (`bstack-reframe`) end with a read-only report. A Plan-only invocation ends when the Plan file is written. A later explicit Build request uses that file. If the user asks `bstack` to plan and implement in one invocation, pass the saved Plan to Build only after the required decisions and checkpoints are satisfied. Babysit and Shipping each require their own request.

See [routing](../../references/routing.md), [Ticket templates](../../templates/ticket-tree-examples.md), [Story execution plan](../../templates/story-plan.md), and [Build Result](../../templates/build-result.md).

## End-to-end contract check (per handoff)

Before Sofia describes an Entry as ready for Poteto, record **all of these from actual files**, not from a role's memory:

1. **Qualified identity:** owning initiative path → Epic path → the correct `tickets/tickets.toml` → local `[[entry]].id` (or the concrete standalone backlog file). Bare `R1` / `1` is not enough.
2. **Approved intent:** PRD/source path, accepted user decisions (if any), Epic `refined` status, stable `covers` references and readable Constraints. If not approved, state `UNAPPROVED` and halt the dependent stage.
3. **Executable acceptance:** actual `[[entry]].verify`, known prerequisites in `after`, unresolved `unknown` or `hitl` work. Missing runnable acceptance means return to Sofia, not an invented Poteto test.
4. **Engineering boundary:** Poteto may add code-level checks and a Plan, but may not change Sofia's product Requirements, create an approval, or silently mark a Ticket `done`.
5. **Allowed next action:** record whether the user requested a Plan, implementation or another scoped action. When the request is Plan-only, the only write is the Plan file. During Build, capture the actual first-edit baseline, preserve it on resume, and record per-AC proof (`*-result.md`, `NOT VERIFIED` for unrun checks). Use the [Board workflow](board.md) to read Ticket completion.

A source-backed handoff may be represented as a concise message with these fields; **no additional manifest or new persistent file is required**. A concrete manual test, including negative cases, is documented in [Sofia → Poteto E2E](../../E2E_TICKET_ACCEPTANCE.md). The fixture there is illustrative and not evidence of an actual host run.
