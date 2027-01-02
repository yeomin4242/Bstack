---
title: "" # Planned entry or standalone work title.
type: feature # feature | bugfix | refactor | chore; engineering kind, not Ticket type.
ticket: "" # Local Entry ID or backlog Ticket stem. Leave empty for work without a Ticket.
created: "" # YYYY-MM-DD on creation; do not invent dates of prior work.
status: draft # draft | ready-for-dev | in-progress | in-review | built | blocked | dropped (preserve legacy done values)
baseline_revision: "" # May be blank for Plan-only. Record actual Git HEAD (or NO_VCS) immediately before the first code edit and preserve it on resume.
route: "" # oneshot | full, selected for the task; not a fictional approved route.
risk: "" # low | medium | high; assess from observed impact.
review: "" # none | quick | thorough; record the selected review, do not fake review.
blocked_reason: "" # Filled only when genuinely blocked.
deferred: [] # Actual evidence-backed out-of-scope findings, not invented backlog.
---

# Story execution plan — <actual entry/title>

## Owning Ticket and intent
- Tree location: <project-relative owning tickets.toml path and entry ID, backlog Ticket path, or Standalone>
- Parent Requirements and Constraints: <qualified references and actual paths>
- Required outcome: <what should be true; preserve accepted non-goals>

## Frozen intent after approval
<!-- Once approved, preserve the accepted goal/constraints. A later product change goes
     to Sofia and creates a recorded revision, not a silent rewrite. -->

## Code Map
- `<path>` — <relevance to intended change>

## Tasks & Acceptance
- [ ] `<path>` — <change and why>
- Given <precondition>, when <action>, then <observable result>.

## Implementation Notes
<!-- Poteto-owned; preserve prior decisions and observed evidence on resume. -->

## Execution checkpoint

<!-- Build records one entry per work unit in this Plan before dispatch or direct
     implementation. Update the state and evidence as the work is reconciled. -->

| Work unit | Writable paths / worktree | State | Worker / conversation | Last observed result |
| --- | --- | --- | --- | --- |

## Verification
- Baseline: <actual commit / reproducible pre-change behavior>
- Matching surface: <API/UI/CLI/etc.>
- Evidence: <actual command, output/trace/screenshot, result>
- Verdict: <PASS / FAIL / INCONCLUSIVE / BLOCKED, only when observed>

## Review and Delivery
- Code review: <actual status/findings, if performed>
- PR: <actual URL/state if one exists>
- Ticket completion decision reference: <link to the owning decision record or designated tracker, if present>

## Plan Change Log
<!-- What changed, why, who authorized the change, which original constraints remain. -->

<!-- Keep this execution plan beside the relevant Epic's tickets.toml (or in backlog/).
     Do not put Plan `status` into tickets.toml; a planned entry may have no Story .md. -->
