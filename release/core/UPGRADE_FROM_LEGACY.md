# Upgrading to Bstack `0.1.0` (Core 18 / Full 24)

## Upgrading from Bstack `0.0.x` (40 skills) via `bstack-cli`

Bstack `0.1.0` consolidates the previous 40 skills (Core 31 / Full 40) into **Core 18 / Full 24** with zero loss of functionality by moving secondary modes and shared facilitation plumbing into on-demand workflows.

Run the CLI updater from your project (or with `--global` for user-global installs):

```sh
npx bstack-cli@latest install --yes
# or global:
npx bstack-cli@latest install --global --yes
```

`bstack-cli` reads `.bstack/install.json`, **automatically removes the 18 retired managed skill directories**, installs the new `bstack-reframe` and `bstack-explore` skills, and preserves your `.bstack/config.json` and existing `_bstack-output/` artifacts.

### Skill migration table (`0.0.8` → `0.1.0`)

| Retired `0.0.8` Skill | `0.1.0` Replacement | Notes |
|---|---|---|
| `bstack-setup` | `/bstack setup` | Sub-mode of `bstack` |
| `bstack-project-context` | `/bstack context` | Sub-mode of `bstack` (`AGENTS.md` generation) |
| `bstack-customize` | `/bstack customize` | Sub-mode of `bstack` |
| `bstack-forge-idea` | `bstack-brainstorm` (Forge mode) | On-demand `workflows/bmad/forge-idea.md` |
| `bstack-ingest` | `bstack-research` (Distill mode) | Upgraded to BMAD v7.3 `distill` |
| `bstack-shard` | `bstack-research` (Shard mode) | On-demand `workflows/bmad/shard.md` |
| `bstack-discover` | `bstack-brief` (Discovery/Opportunity mode) | Shared `workflows/bmad/facilitate.md` |
| `bstack-wayfinder` | `bstack-grill` (Wayfinder mode) | Available in Core & Full via `workflows/bmad/wayfinder.md` |
| `bstack-epics` | `bstack-tickets` (Spec mode) | Unified Sofia skill |
| `bstack-stories` | `bstack-tickets` (Slice mode) | Unified Sofia skill |
| `bstack-retro` | `bstack-tickets` (Retro mode) | Unified Sofia skill |
| `bstack-how` | `bstack-explore` (`how` mode) | Unified read-only code exploration |
| `bstack-why` | `bstack-explore` (`why` mode) | Unified read-only code exploration |
| `bstack-impact` | `bstack-explore` (`impact` mode) | Unified read-only code exploration |
| `bstack-walkthrough` | `bstack-explore` (`walkthrough` mode) | Unified read-only code exploration |
| `bstack-qa` | `bstack-build` (`TEST`-only mode) | Upgraded to BMAD v7.3 black-box E2E/API mode |
| `bstack-review` | `bstack-code-review` (Document Review mode) | On-demand `workflows/bmad/doc-review.md` |
| `bstack-reflect` | `bstack-correct` (Reflect mode) | On-demand `workflows/bmad/reflect-mode.md` |
| *(new)* | `bstack-reframe` (Core) | One-shot expert terminology & problem reframing |

## Moving from manual ZIP / legacy wrapper packages

1. Back up your existing project and note any local modifications made to Bstack files.
2. Remove or archive the previous manual Bstack plugin folder so only a single plugin named `bstack` is loaded.
3. Import one new native Bstack plugin folder (**Core 18** or **Full 24**) and confirm its displayed Skill list matches `CATALOG.md`.
4. Inspect `HOST_CHECKLIST.md` and verify basic routing before relying on a migrated workflow.
