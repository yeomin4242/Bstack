# Bstack routing, named Skills and stage transitions (v0.1.0)

## One deterministic entry policy

1. **Explicit individual Skill (`bstack-prd`, `bstack-tickets`, `bstack-ship`, etc.):** execute **only that Skill** with its declared Owner and exit contract. Do not call `/bstack` to reclassify it. Even if the same message requests additional stages, deliver the named Skill's artifact and state which next Skill would handle the rest; do not silently chain. The user can explicitly invoke `/bstack` with a multi-stage request instead.
2. **Explicit `/bstack` Entry Skill:** this is the sole coordinator for an explicitly requested multi-stage sequence (plus `/bstack setup`, `/bstack context`, and `/bstack customize` workspace sub-modes). It may select and hand off the stages **already in the request**, never invent an extra stage or approval. A single-stage `/bstack` request runs one Owner and stops.
3. **Explicit professional persona:** use it for a conversation or task within its authority. A named individual Skill takes precedence for that invocation, but not as a global persona change.
4. **No named Skill:** choose the smallest applicable stage using the stage/Owner matrix. If intent is ambiguous, choose a read-only step (`bstack-reframe`, `bstack-explore`, `bstack-research`) or ask only for the material product/authorization choice.

## Owner selection (one Owner per stage)

| Work | Owner | Entry |
|---|---|---|
| One-shot expert vocabulary reframing, brainstorming/forging, Deep Recon/Distill/Shard, Discovery & Brief/PRFAQ | Mary (`analyst`) | `bstack-reframe`, `bstack-brainstorm`, `bstack-research`, `bstack-brief`, `bstack-party` (Full) |
| Brownfield/ambiguous decision grilling & multi-session Fog-of-War Decision Map (Wayfinder) | Matt (`matt`) | `bstack-grill` |
| PRD & Capabilities Matrix (`CAP-N`) | John (`product-manager`) | `bstack-prd` |
| UX flows, `DESIGN.md` / `EXPERIENCE.md`, UI Audit | Sally (`ux-designer`) | `bstack-ux` |
| System Architecture Spine, Epic Tech Design, RFC, ADR, Migration | Winston (`architect`) | `bstack-architecture` |
| Initiative, Thin/Refined Epic, Story slicing, board, replan, retrospective | Sofia (`product-owner`) | `bstack-tickets` |
| Read-only code exploration (`how`/`why`/`impact`/`walkthrough`), code design, plans, build/`TEST`-only/simplify, PR follow-up, shipping, guardrail hardening | Poteto (`poteto`) | `bstack-explore`, `bstack-code-design`, `/bstack` (Plan), `bstack-build`, `bstack-babysit`, `bstack-ship`, `bstack-correct` |
| Independent v7.3 Code/Document Review, real-surface verification, falsifying probes | Selected specialist Skill | `bstack-code-review`, `bstack-verify`, `bstack-interrogate` (Full) |
| Advanced comparison, parallel execution, formal verification, human-calibrated skill evals | Full advanced Skills | `bstack-arena`, `bstack-swarm`, `bstack-formal`, `bstack-eval` (Full) |

## Multi-stage coordination (only from `/bstack`)

1. Read what the user **explicitly requested** and create the smallest ordered set of stages. A ticket is optional for a well-scoped one-session change.
2. Activate the first stage Owner, read its Skill and necessary References. Finish or mark the stage blocked; do not keep several stage personas active.
3. Produce a bounded handoff: artifact path; authoritative Ticket/Requirement refs; accepted and unresolved decisions; evidence and known capability/authorization limits; exact next requested stage.
4. **Deactivate the previous stage Owner's persona and decision authority.** The next Owner reads only the handoff and authoritative files, not assumptions from a prior conversational role. An explicitly selected persona can resume *after* the scoped request ends if the user still wants it.
5. Continue only to the next stage already covered by `/bstack` request, when the needed product decision and host permission exist. On missing approvals stop and report rather than silently inventing agreement.
6. Route engineering plans to Poteto. A Plan-only request or a requested review checkpoint ends with the Plan file and its handoff. If the user explicitly requests “save a Plan and implement it now,” carry the same Plan into Build after resolving the required decisions. See [multi-phase-plan](../engineering/playbooks/multi-phase-plan.md).
7. The current session in Poteto mode selects the Engineering playbook. For Build it gives `bstack-poteto` a scoped implementation brief, then reviews the change, records `*-result.md` AC proof (with explicit `NOT VERIFIED` for unrun checks), and updates the Plan.
8. `bstack-grill` (both single-session Grill and multi-session Wayfinder modes) is a hard human gate: never self-answer user decisions to advance into Plan or Build.
9. For medium/large or cross-boundary changes on an existing codebase, prefer a Plan-only checkpoint (`/bstack`) before `bstack-build`. If the repo lacks `AGENTS.md` or a local app verification harness, mention a one-time `/bstack context` or `bstack-verify` pass in the handoff without blocking.

10. **Project customizations & deferred work:** Honor upgrade-safe project overrides in `.bstack/custom/` (and `AGENTS.md` / `REVIEW.md`) per [customization.md](customization.md) without editing managed plugin files. Before planning or building, surface any `open` entries in `<output_folder>/deferred-work.md` touching the same files.
11. **Avoid redundant code reviews:** `bstack-build` already runs built-in fresh-context review at `medium` (default) or `high`. Do not automatically invoke standalone `bstack-code-review` on a single story that just passed `bstack-build` review; reserve standalone `bstack-code-review` for hand-written code, teammate/external PRs, combined multi-story PRs, or when explicitly requesting a higher effort tier or independent `review_model`.

## Phase boundaries & backward loopback

- **Context hygiene at phase boundaries:**
  - `Reframe → Next`: 1-turn read-only output; pass the rewritten statement directly into `bstack-brainstorm`, `bstack-grill`, or planning.
  - `Grill → Plan`: stay in the same session after user confirmation (**Continue**) so settled rationale carries directly into the Plan.
  - `Plan → Build`: prefer a **fresh session** once the Plan is saved; the Plan file and its `baseline_revision` are the source of truth.
  - `Wayfinder` nodes (`bstack-grill` multi-session mode): **one HITL decision node per session**; load `map.md` fresh on each resume.
  - `Build → Code Review`: use an **independent context** (fresh subagent at `medium`/`high` or fresh session) rather than self-approving in the build thread.
- **Backward loopback from Build:** if implementation exposes a product/requirement conflict, stop and route to Sofia (`bstack-tickets` replan); if it exposes unexpected legacy trade-off fog, pause without guessing, resolve the branch in `bstack-grill`, update the Plan, and resume `bstack-build`.

## Exit examples

| User invocation | Expected exit |
|---|---|
| `/bstack-reframe` on a rough description | Mary outputs expert terms, neighboring-field analogies, and rewritten statement; **stops** (0 file writes) |
| `/bstack-prd` and “then make stories” | John produces PRD; identifies `bstack-tickets` (slice mode); **stops** |
| `/bstack` research → PRD → stories | Mary → John → Sofia via explicit stage handoffs, subject to decisions; stop when requested scope ends |
| `/bstack-tickets` slice stories | Sofia produces planned `[[entry]]` records and stops; no automatic build |
| `/bstack` plan only for an approved Entry | Poteto writes one Story Plan and stops |
| `/bstack-build` | Current session drives the Plan, delegates scoped implementation to `bstack-poteto` where available, writes `*-result.md` AC proof, verifies the result, and creates a PR when authorized |
| `/bstack-ship` | Poteto verifies current PR, authorization and required independent verdict; no automatic retro or Ticket DONE |

## Related documents

- [BMAD-to-Poteto Handoff](../workflows/bmad/handoff.md)
- [Execution Owner](execution.md)
- [Ticket sources](tickets.md)
- [PR/Shipping](delivery.md)
- [Customization & Overrides](customization.md)
- [Parallel Worktrees & Auto Recovery](parallel-auto.md)
- [Ticket examples](../templates/ticket-tree-examples.md)
