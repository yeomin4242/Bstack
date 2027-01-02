# Delegation kickoff template

```
Read <bstack-root>/engineering/worker.md before anything else.
Goal: <user's observable outcome>
Assigned role: <implementation|investigation|candidate|reviewer|verifier>
Source: <qualified Ticket or direct intent + path>
Plan step: <Plan path and exact step, or inline implementation brief>
Baseline: <commit/path>
Writable: <exact files/worktree; none for read-only>
Data shape: <important types, API contract, shared state>
Acceptance: <exact predicates and minimum tests>
Verification surface: <web|API|CLI|mobile|library|other>
Budget: <time/tokens/parallelism available>
Return: <PASS|ISSUES|BLOCKED|INCONCLUSIVE + evidence paths>
```

## Build delegation

1. In the owning session, record the Plan's baseline and prepare the smallest independently verifiable implementation brief. Give the worker product or test files in its write scope and the Plan as input. Keep Plan status, review, and acceptance in the owning session. For Plan-backed work, use the [Build checkpoints](#build-checkpoints) before any dispatch or direct implementation.
2. Use the registered worker `bstack-poteto` when the host can invoke it. Follow [Host agent calls](#host-agent-calls) to collect its result. For multiple work units, parallelize only disjoint writes and keep dependencies in order.
3. If the host cannot invoke this worker or a call fails with confirmed zero work in flight, implement the remaining brief in the owning session and report the fallback. Treat the implementation worker's checks as author checks. Inspect the actual diff and run the matching acceptance check before accepting the work. Label verification SELF when it shares the implementation context.

## Build checkpoints

1. In the same Plan's **Execution checkpoint** section, identify each work unit by a stable task label, writable paths and worktree or branch. Save `dispatching` before the host call and save `running` with its handle or conversation reference if returned. For direct work, save `running` and identify the owning session. When a worker returns, save `returned` and the actual changed paths and evidence. After the owning session passes acceptance, save `verified` and the check result. Use `blocked` for a known blocker and preserve the last observed state and reason.
2. On resume, read the checkpoint, current diff, and host status before any new dispatch. Reuse the recorded baseline. Collect a live worker's result using its existing handle. If its write status cannot be determined, keep that scope pending and report the missing state. Recheck a verified unit if its affected files changed. Verify returned edits before deciding what remains. For a terminal failure, inventory any partial changes and assign only the remaining work after confirming the previous worker has stopped.
3. Older Plans may lack this section. Read their tasks, execution notes, and current changes, then record only observed state before dispatching. Use `built` only when all required units pass acceptance in the owning session.

## Host agent calls

1. Use the host's subagent tool for each scoped assignment when available and permitted. In Codex, call `spawn_agent` with the registered role in `agent_type` and collect the result with `wait_agent`. In Antigravity, `invoke_subagent` starts an asynchronous task; its successful tool response acknowledges dispatch (`conversationId`). Collect the result message or confirmed terminal failure for each role through the host's available completion mechanism. Resolve native names from the host: a project install uses `bstack-<role>`, and a Claude Code plugin uses `bstack:<role>`.
2. **Automatic role resolution & fallback chain:** Never silently drop a role or abort a Party/Review/Arena discussion just because a named `bstack-<role>` subagent is not registered in the current host:
   - First try the host's registered role (`bstack-<role>` or `bstack:<role>`).
   - If that named role is unavailable or rejected by the host, fall back to a built-in read-only/general worker (`research`, `explorer`, or `default`) when the host permits it, include the role's full profile path (`agents/<role>.md`) and explicit task in the brief, and mark its execution mode `fallback-worker`. Specify zero writable paths and no external actions for read-only assignments. Reserve `bstack-poteto` for scoped implementation.
   - If the host cannot delegate at all (or `--mode session` is requested in Party), state why clearly and label any inline multi-role perspectives `SIMULATED (session mode)`.
3. **Completion tracking & non-empty reporting:** Keep each assignment pending until its result or terminal failure arrives. If the host offers a wait or status tool, use it with the actual handles. If results arrive through follow-up messages, continue in the same conversation when they arrive without re-dispatching still-running handles. If the CLI turn must return before all results arrive, report `PENDING` (or `PARTIAL` on timeout/terminal failure) and **always include**: (a) the full Decision Question / Candidate Options list under evaluation (when applicable), (b) a Role Status Table with every role's handle/conversation reference, execution mode, and status (`RECEIVED` / `PENDING` / `FAILED` / `STANDBY`), and (c) every already-received finding. A bare “waiting” reply or a report with missing candidates is incomplete. Use `COMPLETE` only for a synthesis backed by every required result.
