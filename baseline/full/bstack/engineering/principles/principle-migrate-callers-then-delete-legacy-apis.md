# Migrate Callers Then Delete Legacy APIs

- Update tests to assert the new contract, and delete tests that only protect pre-refactor implementation details

**When this applies:**
- No external users depend on backward compatibility
- The project can absorb coordinated breaking changes
- The new API is part of a simplification or refactor initiative

---

**Upstream source:** [pstack `principle-migrate-callers-then-delete-legacy-apis`](https://github.com/cursor/plugins/blob/af458a9b16b38f5777f6961c27cd628910380dfa/pstack/skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md) (commit `af458a9b16b38f5777f6961c27cd628910380dfa`).
