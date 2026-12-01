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

Select the skill in your coding tool. A named skill returns the result of its own stage. Use `bstack` to choose a starting point or coordinate the stages you explicitly request. It pauses at any missing decision or approval. [Install Bstack](installation.md) · [How to select Bstack in each tool](../README.md#quick-start)

| Request | Skill |
| --- | --- |
| Explain how existing code works | `bstack-how` |
| Explore an idea or turn notes into a brief | `bstack-brainstorm` or `bstack-brief` |
| Draft or update product requirements | `bstack-prd` |
| Organize and refine Epics, then split a refined Epic | `bstack-epics`, then `bstack-stories` |
| Write a plan for an approved ticket and stop | `bstack` |
| Implement, fix, or resume | `bstack-build` |
| Review a diff or exercise real behavior | `bstack-code-review` for the diff, `bstack-verify` for the app, endpoint, or command |
| Inspect or merge an open PR | `bstack-babysit` for status, `bstack-ship` for an authorized merge |
| Look up a ticket or record authorized completion | `bstack-tickets` |

[Core skill list](../release/core/CATALOG.md) · [Full skill list](../release/full/CATALOG.md)

## Build in Poteto mode

Select `bstack-build` in your current session and give it the Plan path. Build runs in Poteto mode, splits the implementation into scoped assignments, and delegates them to the installed `bstack-poteto` subagent. The current session reviews the diff, reruns the acceptance checks, and records the result in the Plan. [Tool-specific commands](installation.md#poteto-모드와-구현-위임) · [Planning examples](workflows/planning.md)

## Hand work over to another session

Pass the ticket path and local ID, the Plan path, and the last verification result. Include any decision still needed before work can continue.

New artifacts normally go under `_bstack-output/`. Run `npx bstack-cli config` to check the folder or `npx bstack-cli config --output-folder docs` to update it for future artifacts. Existing paths stay usable. [Output folder settings](installation.md#산출물-경로-설정)

The planning and ticket guides follow the staged handoff described by BMAD. The build and PR guides draw on pstack's runnable verification and separate PR actions. [BMAD: Plan the Work](https://docs.bmad-method.org/plan/plan-the-work/) · [pstack: Verify and ship](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/06-verify-and-ship.md)
