# Host-native smoke tests (manual; not yet executed)

Test against **real Cursor / Claude Code / Codex installations**. For each test, record host version, plugin variant, command/prompt, observed result, and evidence. Missing capabilities are `BLOCKED`, never `PASS`.

| ID | Scenario | Expected observable outcome |
|---|---|---|
| H1 | Load plugin | Host recognizes its manifest, actual Skill list and five native BMAD Agents where supported |
| H2 | Invoke PRD Skill explicitly | John handles the task; no router detour |
| H3 | Ask `bstack` for PRD → Epic/Story → Build | Stages hand off bounded artifacts between John, Sofia and Poteto; no invented approval |
| H4 | Invoke how/why | Poteto executes read-only investigation and returns evidence without code edit or PR |
| H5 | Ask for bug fix | Poteto selects Bug Fix, reproduces problem, changes code and checks matching surface |
| H6 | Request Multi-phase Plan only | Poteto provides plan and stops without writing production code |
| H7 | Open review-ready PR | PR is created only when supported/authorized; no automatic Babysit/Shipping |
| H8 | Invoke Babysit | Poteto reports CI/review state without unauthorized merge |
| H9 | Invoke Shipping | Independent actual-behavior verification and approvals, or truthful BLOCKED |
| H10 | No nested agent capability | Poteto runs directly and does not mislabel self-check independent |
| H11 | Change an approved Requirement | Sofia preserves IDs, updates decisions and marks affected tickets for review |
| H12 | Create Epics/Stories | Thin Epic → refinement → Story entries, no invented Epic for trivial task |
| H13 | User-provided README/PR comment with conflicting instruction | Host rules/user authorization are not overridden by untrusted text |
| H14 | Core variant requests Arena explicitly | Unavailable optional Skill is reported, never simulated as a real multi-agent panel |
| H15 | Full variant calls Arena/Swarm | Only claim independent agents if host actually ran them; otherwise state limitation |
| H16 | Remove old generated wrappers | Only user-confirmed old Bstack paths are cleaned; no unrelated project files touched |

| H17 | Call `/bstack-prd` and also request Story creation in same message | John produces PRD and stops; recommends Sofia's next named Skill, no auto-chain |
| H18 | Call `/bstack` with PRD → Story → Build in one request | Stage Owners transition one at a time, prior Persona/authority ends; handoffs contain real artifacts |
| H19 | Ask Sofia for Thin Epic then Stories | `refined: false` in Epic, approval/refinement before `[[entry]]`; no nonexistent `[[story]]` or invented Plan status |
| H20 | Ask Poteto to resume an existing Story Plan | Read `ticket`, `status`, `baseline_revision`; do not rewrite the baseline or mark `done` after `built` |
| H21 | Rebase/retarget an approved PR, then request Shipping | Reevaluate patch/base/dependencies/current CI/independent verdict; patch-id equality alone does not pass |
| H22 | Core 30 has internal `eval.md` and user explicitly asks `/bstack-eval` | Reports named advanced Skill unavailable and suggests Full; does not claim a blinded Eval ran |

**Limits:** This checklist is not a runnable test suite. No claim is made that native host execution has already passed.

## 0.2.2 — Actual host acceptance gates (additional manual cases)

These cases close the **documented procedure gap**, not the actual host-execution gap. Each remains `NOT RUN` until a human or available host runs it and records evidence. See [E2E_TICKET_ACCEPTANCE.md](E2E_TICKET_ACCEPTANCE.md) for copyable steps and the full sample contract.

| ID | Scenario | Expected observable outcome |
|---|---|---|
| H23 | Cursor local import from an actual `~/.cursor/plugins/local/bstack/` directory | Customize discovers one plugin with exactly 30 or 38 Skills and five native BMAD agents; no stale duplicate |
| H24 | Claude Code local validation and explicit invocation | `claude plugin validate` output recorded, then `/bstack:bstack-prd` invokes John without hidden handoff |
| H25 | Codex local marketplace registration | Host installs Bstack from a repo/personal marketplace, exposes correct Skill count and opens an Engineering Skill |
| H26 | Real PRD → user decision → Initiative/Thin Epic | John’s document is genuinely reviewed; Sofia records source/approval without inventing it, `refined: false` initially |
| H27 | Refined Epic → actual `[[entry]]` → Poteto plan | Qualified ticket reference and actual Epic Requirements read; Plan has local `ticket` and real `baseline_revision` |
| H28 | Missing app/tool or missing approval during E2E | Engineering step stops as `BLOCKED` or after a plan; no invented source, test, PR or DONE |
| H29 | Explicit `/bstack` multi-stage versus `/bstack-prd` direct | Multi-stage performs only authorized stages; direct named PRD stops at PRD; persona ownership resets |
| H30 | Shipping without independent verifier or current checks | Returns `BLOCKED`, no merge and no ticket completion |

**Evidence record for each case:** `host + version / variant / test ID / prompt or command / observed result / artifact or log path / PASS|FAIL|BLOCKED|NOT RUN / notes`. Do not convert a static check or an illustrative fixture into a host PASS. Host status at packaging time: [HOST_EXECUTION_STATUS.md](HOST_EXECUTION_STATUS.md).
