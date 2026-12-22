# Opening a PR

Invoked at the end of every other playbook.

Work from a git worktree off trunk, and keep unrelated work out of it. Rebase into small, landable commits. Run a final Bstack diff-cleanup / unslop pass via host-available verification tools over the diff before commit.

Title: `type(scope): subject`, naming a real symbol when one carries the change. Body: a one-minute briefing under 40 lines with these `##` headings in order, dropping empty ones: `## Why`, `## What changed`, `## Scope`, `## Tradeoffs` (only rejected alternatives a reviewer would otherwise ask about), `## Blast Radius`, `## Verification`.

Stack follow-ups by base branch. Open PRs ready, through the run's PR tool with `draft: false`. Without one, use `gh pr create` without `--draft`, or `origin pr create --status open` when Origin's CLI resolves the repository. Opening a PR does not start a babysit.

---

## Bstack integration & boundaries

- **Authority/mode:** `external-write`. Run available Bstack review / unslop checks; never claim unexecuted checks ran.
- **Exit boundary:** Return the created PR URL (or draft PR description when Forge tooling is unavailable). Opening a PR does not authorize Babysit or Shipping.

**Upstream source:** [pstack `opening-a-pr`](https://github.com/cursor/plugins/blob/0e62c9820c8b4a4b755e5fd3d7942635298fdd4d/pstack/skills/poteto-mode/playbooks/opening-a-pr.md) (commit `0e62c9820c8b4a4b755e5fd3d7942635298fdd4d`).
