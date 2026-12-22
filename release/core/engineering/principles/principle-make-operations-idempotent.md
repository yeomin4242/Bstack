# Make Operations Idempotent

Design every state-changing operation to converge to the correct state however many times it runs and wherever the previous run stopped.

Derive each step from the state that exists, not from what the previous run meant to do. Read the current state, compare it to the goal, and apply only the difference.

Anything a run leaves behind (a lock, a temporary file, a half-written record, a claimed job) must be recognizable as stale by the next run, by evidence that holds wherever the previous run could have stopped. Write to a temporary path and rename it into place.

The test: what happens if this runs twice? What if the previous run crashed at every possible point? If the answer depends on what was left behind, add a reconciliation step.

---

**Upstream source:** [pstack `principle-make-operations-idempotent`](https://github.com/cursor/plugins/blob/0e62c9820c8b4a4b755e5fd3d7942635298fdd4d/pstack/skills/principle-make-operations-idempotent/SKILL.md) (commit `0e62c9820c8b4a4b755e5fd3d7942635298fdd4d`).
