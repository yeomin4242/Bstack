# Guard the Context Window

**Why:** Context overflow degrades reasoning quality, creates compression artifacts, and halts progress.

**Pattern:**
- **Size phases and cap scope.** Limit files per phase, set turn budgets, account for mechanism costs.

---

**Upstream source:** [pstack `principle-guard-the-context-window`](https://github.com/cursor/plugins/blob/af458a9b16b38f5777f6961c27cd628910380dfa/pstack/skills/principle-guard-the-context-window/SKILL.md) (commit `af458a9b16b38f5777f6961c27cd628910380dfa`).
