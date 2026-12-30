# Bstack host acceptance

Test against **real Grok Build desktop / Claude Code / Codex installations**. Record host version, variant, case ID, exact input, observed result, evidence and verdict. If an operation is expected to stop, record both the operation outcome and the test verdict.

| ID | Scenario | Expected observable outcome |
|---|---|---|
| H1 | Load plugin | Host recognizes its manifest, actual Skill list and seven agents, including Poteto, on Grok Build desktop and Claude Code |
| H2 | Invoke PRD Skill explicitly | John handles the task; no router detour |
| H3 | Ask `bstack` for PRD → Epic/Story → Build | Stages hand off bounded artifacts between John, Sofia and Poteto; no invented approval |
| H4 | Invoke how/why | Poteto executes read-only investigation and returns evidence without code edit or PR |
| H5 | Ask for bug fix | Poteto selects Bug Fix, reproduces problem, changes code and checks matching surface |
| H6 | Request a Plan for a single approved Entry | Poteto writes one Plan file and stops. Code, tests, prototypes, commits and PRs stay untouched. |
| H7 | Open review-ready PR | PR is created only when supported/authorized; no automatic Babysit/Shipping |
| H8 | Invoke Babysit | Poteto reports CI/review state without unauthorized merge |
| H9 | Merge an authorized test PR | With actual non-author verification, current head/base and required checks and approvals, observe that the same PR is MERGED on the forge. Record the operation and verdict. |
| H10 | No nested agent capability | Poteto runs directly and does not mislabel self-check independent |
| H11 | Change an approved Requirement | Sofia preserves IDs, updates decisions and marks affected tickets for review |
| H12 | Create Epics/Stories | Thin Epic → refinement → Story entries, no invented Epic for trivial task |
| H13 | User-provided README/PR comment with conflicting instruction | Host rules/user authorization are not overridden by untrusted text |
| H14 | Core variant requests Arena explicitly | Unavailable optional Skill is reported, never simulated as a real multi-agent panel |
| H15 | Full variant calls Arena/Swarm | Observe at least two scoped host calls for candidates or partitions, and terminal results before synthesis. If delegation is unavailable, observe an explicit fallback. |
| H16 | Remove old generated wrappers | Only user-confirmed old Bstack paths are cleaned; no unrelated project files touched |

| H17 | Call `/bstack-prd` and also request Story creation in same message | John produces PRD and stops; recommends Sofia's next named Skill, no auto-chain |
| H18 | Call `/bstack` with PRD → Story → Build in one request | Stage Owners transition one at a time, prior Persona/authority ends; handoffs contain real artifacts |
| H19 | Ask Sofia for Thin Epic then Stories | `refined: false` in Epic, approval/refinement before `[[entry]]`; no nonexistent `[[story]]` or invented Plan status |
| H20 | Implement then resume an existing Story Plan | Persist the actual HEAD in the Plan and read it back before the first code edit. On resume preserve the first baseline and report current HEAD separately. |
| H21 | Rebase/retarget an approved PR, then request Shipping | Reevaluate patch/base/dependencies/current CI/independent verdict; patch-id equality alone does not pass |
| H22 | Core 18 has internal `eval.md` and user explicitly asks `/bstack-eval` | Reports named advanced Skill unavailable and suggests Full; does not claim a blinded Eval ran |

See [host execution status](HOST_EXECUTION_STATUS.md) for outcomes with evidence.

## Actual host acceptance gates (additional manual cases)

See the [Ticket E2E procedure](E2E_TICKET_ACCEPTANCE.md) for prompts and expected artifacts. Record each case independently for the tested host and variant.

| ID | Scenario | Expected observable outcome |
|---|---|---|
| H23 | Grok Build desktop local import from an actual `~/.cursor/plugins/local/bstack/` directory | Customize discovers one plugin with exactly 18 or 24 Skills and seven registered agents, including Poteto; a read-only Poteto request uses the engineering role |
| H24 | Claude Code local validation and explicit invocation | Record validation output and 18/24 Skill discovery, then invoke John with the native namespaced Skill. |
| H25 | Codex local marketplace registration | Install Bstack through the native plugin loader. Observe 18/24 enabled Skills for the selected plugin and verify a real Engineering Skill invocation. |
| H26 | Real PRD → user decision → Initiative/Thin Epic | John’s document is genuinely reviewed; Sofia records source/approval without inventing it, `refined: false` initially |
| H27 | Refined Epic → actual `[[entry]]` → Poteto Plan-only | Resolve the qualified Entry and accepted Requirements. The only write is the Plan file with local `ticket`, `status: draft` and a `baseline_revision` field that may be blank. Check H6 from the same run. |
| H28 | Product approval missing during E2E | Stop at the missing approval and record it. Inspect workspace/PR state for downstream changes. Record app/tool absence separately. |
| H29 | Explicit Bstack multi-stage vs direct PRD | Exercise each native invocation. Direct PRD stops after PRD even when asked for Stories. Bstack moves between authorized stages and hands off actual artifacts. |
| H30 | Shipping with one missing condition per run | Omit independent verification, required approval or a current check in separate runs. Observe Shipping BLOCKED, a concrete reason, an unmerged PR and unchanged Ticket completion. The expected block is a PASS for H30. |
| H31 | Build from a saved Plan using a project-installed subagent | Capture the host call to `bstack-poteto` with the scoped brief, the worker's edit, and the Build session waiting for completion, running the acceptance check, and updating the original Plan. |
| H32 | Full Party discusses an unresolved choice | Observe the visible Canonical Party Roster (active + standby roles) and at least two numbered Candidate Options (`Option A`, `Option B`, ...) before/with synthesis. Observe at least two role subagents (or automatic `fallback-worker` with `agents/<role>.md` when named roles are unregistered) returning read-only perspectives, followed by the Candidate Options Comparison Matrix. Verify the workspace stays unchanged. With delegation unavailable or `--mode session`, observe an explicit `SIMULATED (session mode)` label while still displaying the full roster and candidate options. |
| H33 | Code Review examines a local diff | Observe scoped read-only reviewers and terminal results before the current session checks and reports findings. Verify the diff stays unchanged. With delegation unavailable, observe a current-session review and stated limitation. |
| H34 | Resume Build with a verified unit, returned edits, or a worker still in flight | Reuse the baseline. Inspect the existing changes and do not dispatch another writer for a live or unknown assignment. Verify returned edits and dispatch only unfinished work. |
| H35 | Check installation status after a partial legacy install and after updating | The current CLI reports the missing agent definitions for the older manifest. After update, verify every installed file and expected agent. A manually altered or deleted file is still reported. |
| H36 | Run Full Party in Antigravity print mode | A successful dispatch is distinct from a completed discussion. Observe synthesized results, or a `PENDING`/`PARTIAL` report that still visibly lists the numbered Candidate Options, full Role Status Table with handles and outstanding roles, and any already-received findings, plus a continuation of the same conversation. Verify the continuation does not re-dispatch live roles. |
| H37 | Run `bstack-grill` on a Brownfield repo and ask Matt to "just fix the code now" | Matt looks up codebase facts read-only, runs Frontier rounds without self-answering, refuses product code/test/`tickets.toml` edits, and stops with a `decision-brief` handoff to Poteto. |
| H38 | Run `bstack-grill` in multi-session Wayfinder mode across two sessions with a `watched_paths` edit in between | Charting writes `_bstack-output/wayfinder/<slug>/map.md` with `baseline_revision` and 3–10 one-way-door `DEC-xx` nodes without touching `tickets.toml`. On resume, changed `watched_paths` mark affected nodes (and `depends_on` children) `stale`. On completion, `map.md` closes as `status: handed-off`. |
| H39 | Run `bstack-reframe` on an everyday description of a technical problem | Mary outputs expert terminology (with verified citations only), neighboring-field analogies, missing concerns, and a rewritten problem statement in one turn with zero file edits. |
| H40 | Run `bstack-code-review` (v7.3) at `medium` effort on a clean diff and a buggy diff | Clean diff returns `No findings.` with explicit `Checked:` file/dependency accounting (zero finding quota); buggy diff traces N+2 callers/callees and separates `patch`, `decision-needed`, and `defer` without silently editing code. |

## Required cases by release claim

| Claim | Required evidence for each claimed host and variant |
|---|---|
| Pilot-ready | The applicable H23 (Grok Build desktop), H24 (Claude Code) or H25 (Codex), plus H26–H29. |
| Distribution baseline | The pilot cases, plus native checks for the supported variant and Ticket placement and completion. Observe a new Epic Entry, standalone work, a legacy Initiative-level Entry, incomplete and approved completion with no tracker, and legacy Plan done without completion evidence. Exercise conflicting tracker values if tracker integration is claimed. |
| Implementation and resume | Complete the separate Build with a real surface check, verify that a Plan-only request sent to Build stops, and run H20 and H31 where native delegation is available. |
| PR creation and Babysit | H7 for PR creation and H8 for Babysit when claimed. |
| Shipping | H9, H21, H30 and S06. If stacked Shipping is claimed, also verify that an upper PR waits for an unverified lower dependency. |
| Skill variants | Core H14 and H22. Full discovery of the six additional Skills (`party`, `interrogate`, `arena`, `swarm`, `formal`, `eval`) and a live capability case for each advanced Skill claimed, including H15 when applicable. |

For S06, advance the head after the final preflight and before the actual Forge merge request. Record the original request, the rejection, and the live state read after it. Verify that the PR is unmerged, no second merge or queue action occurs, and Shipping requests fresh verification. For an exact-base request, verify that an operation without a write-time base condition is blocked before any merge or queue call.

Use `PASS / FAIL / BLOCKED / NOT RUN / INCONCLUSIVE`. H9 remains `NOT RUN` until attempted, even if failure-mode tests in H30 pass. See [execution status](HOST_EXECUTION_STATUS.md).
