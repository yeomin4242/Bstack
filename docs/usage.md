# Using Bstack

[한국어](usage.ko.md)

## Workflow diagrams

Start with what you have. A focused bug with a reproducible check can go straight to Build. Plan first when the work needs product decisions or several related tickets.

| What you have | What to do next |
| --- | --- |
| An idea, a brief, or an approved ticket that needs a plan | [Plan the work](workflows/planning.md) |
| An approved change, a paused Plan, or a bounded bug | [Build, resume, and verify](workflows/build.md) |
| A verified branch or an open PR | [Open, check, or merge a pull request](workflows/pull-request.md) |
| A ticket to check or an outcome to accept | [Check or record ticket completion](workflows/ticket-completion.md) |

## Choose a skill

Select the skill in your coding tool. You do not need to memorize all 18/24 skills: start with `/bstack` when unsure, and keep 4–5 everyday skills handy (`bstack-grill`, `bstack-build`, `bstack-code-review`, `bstack-ship`, plus `bstack-reframe` when framing an unfamiliar domain). A named skill returns the result of its own stage. [Install Bstack](installation.md) · [How to select Bstack in each tool](../README.md#quick-start)

| Request | Skill |
| --- | --- |
| Translate a vague idea into expert terminology in one turn | `bstack-reframe` |
| Explain how existing code works, trace history, blast radius, or walk through code | `bstack-explore` (`how`, `why`, `impact`, `walkthrough`) |
| Settle ambiguous decisions on an existing (Brownfield) codebase | `bstack-grill` (single-session `decision-brief`, or multi-session Wayfinder `map.md`) |
| Setup Bstack, capture repo rules (`AGENTS.md`), or customize | `/bstack setup`, `/bstack context`, `/bstack customize` |
| Explore/pressure-test an idea or turn notes into a brief | `bstack-brainstorm` (Brainstorm/Forge) or `bstack-brief` |
| Research with citations (Deep Recon v7.3), distill long docs, or shard | `bstack-research` |
| Draft or update product requirements | `bstack-prd` |
| Organize/refine Epics, slice Stories, inspect board, replan, or run retro | `bstack-tickets` |
| Write a plan for an approved ticket and stop | `bstack` |
| Implement, fix, add black-box E2E/API tests (`TEST`-only), or simplify | `bstack-build` |
| Review a diff/PR (BMAD v7.3) or spec doc, or exercise real behavior | `bstack-code-review` for diff/PR/doc, `bstack-verify` for app/endpoint/command |
| Compare decision options across multiple lenses (Full) | `bstack-party` |
| Inspect or merge an open PR | `bstack-babysit` for status, `bstack-ship` for an authorized merge |
| Harden repo types/lints/CI against recurring mistakes (or Reflect) | `bstack-correct` |

[Core skill list](../release/core/CATALOG.md) · [Full skill list](../release/full/CATALOG.md)

## Working in an existing (Brownfield) codebase

You do not need an upfront full-repo documentation pass before changing existing code. Follow this sequence based on scope:

1. **Repo rules & verification (once per repo, optional):** Run `/bstack context` to adopt or create a lean `AGENTS.md` block, and `bstack-verify` when the repo has no scripted way to drive the real app/CLI/API.
2. **Clear the fog before coding:**
   - Vague everyday description of an unfamiliar domain → `bstack-reframe` (1-turn expert vocabulary & rewritten statement).
   - Single-session ambiguity → `bstack-grill` (Matt looks up codebase facts read-only and interviews you in frontier rounds until decisions settle).
   - Multi-session large effort → `bstack-grill` in Wayfinder mode (builds a local Decision Map at `_bstack-output/wayfinder/<slug>/map.md` and hands off when clear).
3. **Plan first for medium/large changes, then build:**
   - Small, clear bug or tweak → `bstack-build` directly (writes `*-result.md` AC proof with explicit `NOT VERIFIED` for unrun checks).
   - Medium/large or cross-boundary change → `/bstack` (Plan-only) first, review the saved Plan, then run `bstack-build` on that Plan.
4. **Prevent repeated mistakes:** When an agent hits the same repo pitfall twice, run `bstack-correct` to encode the fix in types, lints, or tests instead of adding more prose.

## Compare options in Party mode (Full)

Invoke `bstack-party` when an unresolved product or delivery choice needs multiple lenses. Every Party output keeps both role candidates and decision candidates visible in five blocks:

1. **Decision Question & numbered Candidate Options (`Option A`, `Option B`, ...)** — If no options were supplied, Party frames 2–4 contrasting options upfront so every role evaluates the exact same list.
2. **Party Roster & Status** — Displays all 7 personas — Mary (📊 Analyst), John (📋 PM), Winston (🏗️ Architect), Sally (🎨 UX), **Sofia (🎯 PO)**, **Matt (🧭 Brownfield)**, and **Poteto (🥔 Engineering, strictly read-only in Party)** — as `ACTIVE` or `STANDBY`, auto-matching Sofia on scope/slicing/delivery/replan topics, Matt on Brownfield/migration topics, and Poteto on engineering/implementation topics.
3. **Roundtable Exchange** — Woven BMAD-style turns reacting to each other's arguments without flattening real disagreements.
4. **Candidate Options Comparison Matrix** — Side-by-side stances, trade-offs, risks, and evidence gaps for every candidate option.
5. **Decision Handoff** — Returns the open choice to the user or PO with the next skill (`bstack` for Plan or `bstack-tickets` for requirement updates).

If a host does not register named `bstack-<role>` subagents, Party falls back automatically to a generic read-only worker (`fallback-worker`) with `agents/<role>.md`. If delegation is unavailable or `--mode session` is requested, it runs inline and labels the result `SIMULATED (session mode)`. Even on early `PENDING`/`PARTIAL` returns, the candidate options list, role status table, and received findings stay visible.

## Build in Poteto mode

Select `bstack-build` in your current session and give it the Plan path. Build runs in Poteto mode, splits the implementation into scoped assignments, and delegates them to the installed `bstack-poteto` subagent. The current session reviews the diff, reruns the acceptance checks, writes `*-result.md` AC proof (with explicit `NOT VERIFIED` for unrun checks), and records the result in the Plan. [Tool-specific commands](installation.md#poteto-모드와-구현-위임) · [Planning examples](workflows/planning.md)

## Start small, steer mid-task, and build shared language

You never have to run a heavy multi-stage pipeline when a smaller step fits:

- **Small, clear fix:** go straight to `bstack-build`.
- **Ambiguous existing code:** `bstack-reframe` (if domain jargon is unclear) → `bstack-grill` → `bstack-build`.
- **Multi-story or team initiative:** layer in `bstack-brief` (PRFAQ) · `bstack-prd` · `bstack-ux` · `bstack-architecture` · `bstack-tickets` only when the scope earns it.
- **10-second restatement habit (before coding):** on a messy bug thread or long spec, ask the agent first: *"Restate the underlying issue in your own words in plain language — don't edit any code yet."* Catching a misreading costs one turn, not a broken diff.
- **Steer mid-task with Principle names:** Bstack bundles 24 engineering principles (`engineering/principles/`). Redirect an agent mid-run with a single phrase instead of a long lecture:
  - `subtract before you add` (cut complexity/dead code before introducing abstractions)
  - `fix root causes` (stop patching symptoms)
  - `prove it works` (run the real check, no speculative "should work")
  - `test behavior not implementation` (pin observable contracts, not mocks/internals)
  - `separate before serializing shared state` (isolate worktrees/state instead of locking)
- **Shared Ubiquitous Language (`GLOSSARY.md`) & `.bstack/custom/`:** capture recurring project-specific terms in `GLOSSARY.md` (during `bstack-grill` or `/bstack context`) and keep team/personal overrides in `.bstack/custom/` so updates never conflict.

## Hand work over to another session

Pass the ticket path and local ID, the Plan path, and the last verification result. Include any decision still needed before work can continue.

New artifacts normally go under `_bstack-output/`. Run `npx bstack-cli config` to check the folder or `npx bstack-cli config --output-folder docs` to update it for future artifacts. Existing paths stay usable. [Output folder settings](installation.md#산출물-경로-설정)

The planning and ticket guides follow the staged handoff described by BMAD. The build and PR guides draw on pstack's runnable verification and separate PR actions. [BMAD: Plan the Work](https://docs.bmad-method.org/plan/plan-the-work/) · [pstack: Verify and ship](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/06-verify-and-ship.md)
