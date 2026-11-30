# Handoff — BMAD planning/Ticket roles → Poteto

## Minimal accountable handoff

| Field | Origin | Receiving responsibility |
|---|---|---|
| Goal and observable Done-when | Actual user/approved product decision | Preserve; do not reduce or invent |
| Scope, exclusions, Constraints | Sofia's Ticket / authorized source | Implement within boundaries |
| Owning paths | Initiative / Epic / planned `[[entry]]` / standalone backlog | Resolve **in its container**; no guessed global IDs |
| Requirements | Qualified parent/child `R<n>` and source IDs | Follow settled intent; report conflicts to Sofia |
| Acceptance | Existing Entry `verify` or approved Story criteria | Plan may add runnable technical checks; not new product behavior |
| UX/architecture | Actual companion document path or URL | Read only relevant adopted decisions |
| Baseline and code area | Git state when observed | Record actual `baseline_revision` before editing |
| Risk, unresolved decisions, permissions | Source-supported facts and user/host grants | Do not manufacture approval or launch a forbidden action |

Example Ticket ref: `workspace/initiative-checkout/tickets/epic-cart/tickets/tickets.toml → [[entry]] id=1`. `R1` by itself is **not** globally unique.

## Stage transition

1. Finish current stage and record the artifact paths, factual decisions and unresolved gaps. Handoff *files and facts*, not the previous Agent's persona or a pretend independent conversation.
2. Previous Owner releases its stage authority. New Owner activates its own role/Skill and reads authoritative files first. Only one Engineering Owner is active for a code change.
3. Poteto reads Entry + Epic Requirements/Constraints and any needed parent Sources/Companions, then selects a playbook. If no Ticket exists for a small direct task, use bounded user intent and a reproducible acceptance condition instead.
4. Missing product decisions go to John/Sally/Winston and Sofia. Poteto may select engineering details but must not silently modify Sofia's derived Requirements.
5. Distinguish `built`, `done`, `MERGED`, and Epic closure; none implies another.

## Direct Skill versus multi-stage `/bstack`

- An explicitly named individual Skill runs to **its own** exit and stops, even if the message requests follow-up stages; name the follow-up Skill and necessary artifact.
- An explicitly multi-stage `/bstack` request can proceed through the stages **within that request** with one Owner at a time. Stop at missing decisions/approval, unsupported capabilities, or a requested plan-only/read-only exit.
- Investigation produces a report, Multi-phase Plan a plan, and neither silently starts implementation or opens a PR. A feature PR does not silently initiate Babysit or Shipping.

See [routing](../../references/routing.md), [Ticket templates](../../templates/ticket-tree-examples.md), and [Story execution plan](../../templates/story-plan.md).

## End-to-end contract check (per handoff)

Before Sofia describes an Entry as ready for Poteto, record **all of these from actual files**, not from a role's memory:

1. **Qualified identity:** owning initiative path → Epic path → the correct `tickets/tickets.toml` → local `[[entry]].id` (or the concrete standalone backlog file). Bare `R1` / `1` is not enough.
2. **Approved intent:** PRD/source path, accepted user decisions (if any), Epic `refined` status, stable `covers` references and readable Constraints. If not approved, state `UNAPPROVED` and halt the dependent stage.
3. **Executable acceptance:** actual `[[entry]].verify`, known prerequisites in `after`, unresolved `unknown` or `hitl` work. Missing runnable acceptance means return to Sofia, not an invented Poteto test.
4. **Engineering boundary:** Poteto may add code-level checks and a Plan, but may not change Sofia's product Requirements, create an approval, or silently mark a Ticket `done`.
5. **Observed execution:** record Plan status and actual Git baseline only after reading the workspace. Status `built`, PR `MERGED` and Ticket `done` remain independent.

A source-backed handoff may be represented as a concise message with these fields; **no additional manifest or new persistent file is required**. A concrete manual test, including negative cases, is documented in [Sofia → Poteto E2E](../../E2E_TICKET_ACCEPTANCE.md). The fixture there is illustrative and not evidence of an actual host run.
