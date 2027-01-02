# Parallel Worktrees & Unattended `auto` Recovery Contract

Use this contract when scaling beyond single interactive stories into multi-session orchestrators (Orca, Codex, Claude Code, Antigravity) or concurrent Git worktrees.

## 1. Zero-Overlap Parallel Grouping (`bstack-tickets` / Sofia)

Before dispatching concurrent workers on an Epic:

1. **Single-repo Epic invariant:** Keep every Epic inside one repository (in poly-repos, lock a shared `arch-spine` first and ship the provider repo's Epic before the consumer repo's Epic).
2. **Declare `touched_paths` & `parallel_group`:** When slicing a refined Epic, verify that concurrent stories have **zero overlapping files/migrations/shared contracts** and clean `after` dependencies.
3. **Cap concurrency at 2–4 worktrees:** Never exceed human review throughput. Keep shared `tickets.toml` and `deferred-work.md` sync points explicit so branches do not drift.
4. **Separate worktree per parallel story:** Each parallel story runs in its own linked Git worktree (automatically inheriting `.bstack/config.json` and `.bstack/custom/` from the main checkout).

## 2. Unattended `auto` Mode Checkpoints (`bstack-build`)

When invoked in unattended `auto` mode (e.g., via an orchestrator or explicit unattended batch request):

- **`plan_checkpoint` (`Halt after planning.`):** On an unrefined or checkpoint-flagged entry, write the Story Plan (`status: ready-for-dev`), pause cleanly without editing product code, and emit the closing 5-key JSON summary for human inspection.
- **`done_checkpoint`:** Complete implementation, AC verification (`*-result.md`), and built-in review, mark Plan `status: built` (never `done`), leave changes uncommitted or committed locally only when explicitly authorized (never push/merge), and stop for human sign-off.
- **`hitl: true`:** Skip or halt immediately on human-in-the-loop tickets rather than guessing user decisions.

## 3. Deterministic Mid-Run Recovery

Never guess past a broken unattended run; follow one of three deterministic recovery paths:

1. **Intent gap / spec contradiction:** Save the attempted working-tree diff to `<ticket-or-plan-stem>-attempt.patch` beside the Plan/Result file, cleanly revert the working-tree edits so no half-broken state remains, mark status `blocked` with exact `blocked_reason`, and route the clarification to Sofia (`bstack-tickets` replan) or Matt (`bstack-grill`). After clarification, either `git apply` the saved `.patch` to resume from review or reset to replan cleanly.
2. **Required reviewer unavailable or failing checks:** Preserve the verified/uncommitted edits (do not discard working code when only review is blocked), record `status: blocked` with exact `blocked_reason` and `NOT VERIFIED` items in `*-result.md`, and stop.
3. **Follow-up review needed (`followup_review_recommended: true`):** When built-in review fixed a `high` defect or multiple `medium` defects, run a clean fresh verification pass before accepting the story.

## 4. Orchestrator 5-Key Closing JSON Summary

In unattended `auto` runs (including early halts and checkpoints), close with one fenced `json` block so external orchestrators can parse state deterministically:

```json
{
  "result": "<path/to/slug-result.md or null>",
  "status": "built | ready-for-dev | blocked",
  "changed_files": ["<repo-relative path>"],
  "blocked_reason": "<concrete reason or null>",
  "unverified_risks": ["<risk or NOT VERIFIED check>"]
}
```

## 5. Mandatory End-of-Epic Code-Gardening & Retrospective

Before starting the next Epic wave:
1. Reconcile all `open` entries in `<output_folder>/deferred-work.md` and per-Plan `deferred:` items (resolve in a code-gardening pass, promote to tracked tickets, or explicitly drop).
2. Run `bstack-tickets` (Retrospective mode) so recurring lessons harden `AGENTS.md`, `.bstack/custom/rules.md`, or `bstack-correct` guardrails for the next wave.
