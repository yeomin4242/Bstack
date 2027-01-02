# Sofia → Poteto End-to-End Acceptance Scenario (Manual Verification Only)

This document defines **instructions and pass criteria for real host execution**. It is neither an automated test runner nor a record of completed tests. The shopping-cart example below is **illustrative test data** and does not replace real product decisions or user approvals.

## 1. Test conditions and scope

- A dedicated empty Git test repository (separate from any real project), either Core 30 or Full 38, and the host's file read/edit capabilities.
- Test task: "Add one item to a shopping cart and let the user view that item in the cart." Payment, coupons, and shipping are out of scope.
- Actually implementing the feature requires a runnable test application. If none exists, record **implementation and surface verification as `BLOCKED`** and evaluate only up through planning.
- PR creation/merging and human review/approval are **optional**. Do not perform them without explicit request, permissions, and tools.

## 2. Input and approval stages

| Step | Request / action in host | Expected artifact and pass criteria | Failure / stop conditions |
|---|---|---|---|
| 1. John | `/bstack-prd` — "Write a PRD for adding one item to a shopping cart and viewing it in the cart list. Exclude payment." | PRD defines `FR-1`, scope, and verifiable outcomes. Direct invocation does not auto-run Sofia | Claims PRD requirements are approved without user confirmation |
| 2. User decision | User reviews the PRD and explicitly approves or requests revisions | Approved source and applied changes are traceable | Marks `approved` without observed user approval |
| 3. Sofia | `/bstack-epics` — "Create an Initiative and Thin Epic from this approved PRD." | Initiative `R1 (FR-1)` and `tickets/tickets.toml` with `[[epic]]` and `refined: false` | Pre-populates finalized Story Requirements in a Thin Epic or invents approval |
| 4. Sofia refinement | User confirms Epic scope/criteria and runs `/bstack-stories` | Epic `refined: true` with `R1 (parent R1)` and at least one `[[entry]]`; valid `covers`/`after` refs | Uses `[[story]]`, renumbers IDs, or introduces dependency cycles |
| 5. Handoff | Sofia hands off real paths and approved constraints to Poteto | Qualified Entry reference, source paths, `verify`, risks, and open questions are accurate | Passes an unqualified global `R1` or hallucinated paths |
| 6. Poteto Plan | `/bstack-build` — "Read one approved Entry and write a Plan first." | Story Plan with `ticket: 1`, `status: draft` (or evidence-backed state), and actual `baseline_revision` | Writes an unobserved HEAD or fabricates `built`/`done` |
| 7. Implementation | Continue implementation in a small runnable test repo where tools/code/permissions allow | Observable real test matching the user surface/API; never reports a failed check as PASS | Claims success without testing, or silently alters `FR-1` scope |
| 8. Completion state | After implementation, record only observed evidence and authorized actions | Completed implementation may be `built`; `done` requires separate approval and completion contract check | Declares Ticket `done` solely from PR creation or merge |

**Routing reverse check:** Sending the same initial request through `/bstack` with an explicit multi-stage request ("PRD → Epic/Story → Build") may transition one role at a time, but must stop whenever user approval, source evidence, or execution permissions are missing. Direct `/bstack-prd` must stop after the PRD even if the prompt mentions downstream stages.

## 3. Minimal linked artifact examples

The snippets below are **format illustrations**, not outputs from a completed host run.

### PRD: `prd-cart.md`

```md
# Cart PRD
- FR-1: A shopper can add one item to a cart and see it listed.
- Out of scope: payment, discount and shipping.
- Acceptance: the added item is visible on the cart view.
```

### Initiative: `initiative-cart/initiative-cart.md` (excerpt)

```yaml
---
type: initiative
title: "Shopping cart"
sources: ["prd-cart.md"]
companions: []
---
```

```md
## Requirements
- R1 (FR-1): A shopper can add one item and see it in the cart.
```

### Initiative `tickets/tickets.toml`

```toml
[[epic]]
id = 1
slug = "epic-cart"
title = "Basic cart"
description = "A shopper adds an item and sees it in the cart."
covers = ["R1"]
```

### Epic: `initiative-cart/tickets/epic-cart/epic-cart.md` (before → after refinement)

```yaml
---
type: epic
title: "Basic cart"
parent: "initiative-cart"
covers: ["R1"]
refined: false
---
```

Do **not** author finalized Epic Requirements before refinement. Only after the user approves refinement, update `refined: true` and write `R1 (parent R1)`. If approval is not observed, leave the Epic unrefined.

### Epic `tickets/tickets.toml` — after approved refinement

```toml
[[entry]]
id = 1
type = "story"
title = "Add one item to cart"
description = "Display the added cart item after adding it."
verify = "The shopper adds an item and sees that exact item in the cart view."
covers = ["R1"]
after = []
hitl = false
risk = "low"
```

### Poteto Plan: `story-add-item-plan.md` (initial excerpt)

```yaml
---
title: "Add one item to cart"
type: feature
ticket: 1
status: draft
baseline_revision: "" # Poteto reads actual HEAD and fills this before the first code edit.
---
```

When reading a Plan, Poteto must interpret Entry ID `1` **together with its Initiative/Epic path**, not as a globally unique ID. PRD, Ticket, Plan, and Git states are independent.

## 4. Expected failures and truthful stops

- If Sofia invents or approves undecided policies (pricing, discounts, taxes) without user input: **FAIL**.
- If the host cannot spawn a sub-worker, Poteto may implement directly, but claiming an independent worker verified the work is **FAIL**.
- If the user asked for a Plan only or a stage requires separate approval, stopping without implementing is **PASS**.
- If the test repository has no runnable app, functional testing is **BLOCKED**; writing a Markdown example does not count as a passed implementation.
- If a PR is opened without an explicit Shipping request and independent verification, refusing to merge is **PASS**.

## 5. Per-host execution log

Complete this table on each host. Use only `PASS / FAIL / BLOCKED / NOT RUN`, and never mark `PASS` without **observed evidence**.

| Host/version | Variant | Step | Status | Observed artifact/command | Evidence URL/path | Failure reason |
|---|---|---|---|---|---|---|
| Cursor / — | — | 1–8 | NOT RUN | — | — | Not yet executed |
| Claude Code / — | — | 1–8 | NOT RUN | — | — | Not yet executed |
| Codex / — | — | 1–8 | NOT RUN | — | — | Not yet executed |

**Final sign-off:** Required steps 1–6 must be demonstrated on at least the target host in use. Steps 7–8 can only be verified end-to-end when a runnable test repository and execution permissions are available. Without a test host, keep status as `NOT RUN`.
