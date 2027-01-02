# Multi-phase or multi-PR plan

**You own the plan, not the code. The plan is a checklist an owner runs box by box and the operator audits from the evidence.** The plan is the deliverable. Do not implement.

1. When the change is one or two files with an obvious approach, skip the plan. Say so and stop.
2. Settle open questions by prototype before you write, per `playbooks/prototype.md`. Ask the operator only about a product or preference call that no run can settle.
3. Write the plan file. Open with what changes, the PR ids in landing order, and the dependency graph, which says which PRs are independent and branch from trunk, which wait for which, and the files each may touch. Then one section per PR. One PR is one change with its own evidence (the **sequence-verifiable-units** principle skill). Each section has checkboxes for what it depends on, the files it edits, the one change it builds, the result you see, and its verification.
4. Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked. Each live box drives the real surface with a concrete scenario and a pass predicate. The perf box names the metric, the probe, the trunk baseline measured first, and the number that fails. A PR that changes an interaction waits for the operator's review before merge.
5. Hand back the plan path and stop. Execution starts on the operator's explicit go.

**Reply:** the plan path, the PR ids with their dependencies and the review-gated set, and what stays unproven.

---

## Bstack integration & boundaries

**Authority/mode:** `plan-only`. Poteto may write one Plan file in this stage. Implementation has its own exit and authorization through [Build](../../skills/bstack-build/SKILL.md).

- **Ticket, deferred work & output folder:** For a Ticket request, resolve the owning path and local Entry ID and read accepted intent, dependencies, and runnable acceptance. Return an unresolved legacy Initiative-level Entry to Sofia without writing files. A `decision-brief` or `wayfinder-map` from `bstack-grill` is planning input, never an implementation approval or Story Plan by itself. Before writing the Plan, check `<output_folder>/deferred-work.md` ([deferred-work.md](../../templates/deferred-work.md)) for `open` entries overlapping target files and surface them so the user can include or defer them explicitly. For a standalone Plan without a Ticket, resolve location via [Bstack output folder](../../references/output-folder.md) (`backlog/` by default).
- **Plan format & baseline:** Use the [Story Plan format](../../templates/story-plan.md) with `status: draft` and blank `baseline_revision` for new Plans; preserve existing execution state, baseline, and history on existing Plans. Read the saved Plan back and return its exact path. For Plan-only, stop and provide a ready-to-send `bstack-build` prompt.

### Build handoff

- Read the Plan at its actual path and [validate the Ticket handoff](../../workflows/bmad/handoff.md#end-to-end-contract-check-per-handoff) before writing code. Before the first edit, write and verify Git `HEAD` as `baseline_revision` (or `NO_VCS`). A status, a Party recommendation, a `decision-brief`, or a Plan review request alone does not authorize code changes.

**Upstream source:** [pstack `multi-phase-plan`](https://github.com/cursor/plugins/blob/af458a9b16b38f5777f6961c27cd628910380dfa/pstack/skills/poteto-mode/playbooks/multi-phase-plan.md) (commit `af458a9b16b38f5777f6961c27cd628910380dfa`).
