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

1. Use the host's subagent tool for each scoped assignment when available and permitted. In Codex, call `spawn_agent` with the registered role in `agent_type` and collect the result with `wait_agent`. In Antigravity, `invoke_subagent` starts an asynchronous task. Its successful tool response acknowledges dispatch. Collect the result message or confirmed terminal failure for each role through the host's available completion mechanism. Resolve native names from the host: a project install uses `bstack-<role>`, and a Claude Code plugin uses `bstack:<role>`.
2. If a particular named role is unavailable, use a built-in worker when the host permits it. Include the role's profile path and explicit task in the brief. For a read-only assignment, use a relevant specialist or an investigation worker and specify zero writable paths and no external actions. Reserve `bstack-poteto` for scoped implementation.
3. Keep each assignment pending until its result or terminal failure arrives. If the host offers a wait or status tool, use it with the actual handles. If results arrive through follow-up messages, continue in the same conversation when they arrive. If the CLI turn must return before a result arrives, report `PENDING`, the roles still outstanding, any received findings, and the handle or conversation reference when available. A bare “waiting” reply is incomplete. For a time limit or terminal failure, report `PARTIAL` with the missing roles and observed cause. Use `COMPLETE` for a synthesis backed by every required result. If the host cannot delegate, state why and label any local perspectives `SIMULATED`.
