# Guard the Context Window

**Why:** Context overflow degrades reasoning quality, creates compression artifacts, and halts progress.

**Pattern:**
- **Size phases and cap scope.** Limit files per phase, set turn budgets, account for mechanism costs.

---

**Upstream source:** [pstack `principle-guard-the-context-window`](https://github.com/cursor/plugins/blob/0e62c9820c8b4a4b755e5fd3d7942635298fdd4d/pstack/skills/principle-guard-the-context-window/SKILL.md) (commit `0e62c9820c8b4a4b755e5fd3d7942635298fdd4d`).
