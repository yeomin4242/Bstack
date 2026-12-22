# Migrate Callers Then Delete Legacy APIs

- Update tests to assert the new contract, and delete tests that only protect pre-refactor implementation details

**When this applies:**
- No external users depend on backward compatibility
- The project can absorb coordinated breaking changes
- The new API is part of a simplification or refactor initiative

---

**Upstream source:** [pstack `principle-migrate-callers-then-delete-legacy-apis`](https://github.com/cursor/plugins/blob/0e62c9820c8b4a4b755e5fd3d7942635298fdd4d/pstack/skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md) (commit `0e62c9820c8b4a4b755e5fd3d7942635298fdd4d`).
