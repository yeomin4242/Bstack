# Poteto Playbook Router

1. A clearly named playbook determines the procedure within the user's permitted scope. Never reinterpret a read-only request as permission to edit code.
2. Existing code question → `investigation`; live-process diagnosis → `runtime-forensics`; an existing trace → `trace-forensics`.
3. Reproducible defect → `bug-fix`; new behavior → `feature`; behavior-preserving change → `refactoring`; one measured regression → `perf-issue`; sustained metric-driven iteration → `hillclimb`.
4. Cheap design experiment → `prototype`; screenshot-equivalence migration → `visual-parity`.
5. Execution plan **only** → `multi-phase-plan`, including an explicitly requested single-Entry Plan. For unusual cross-cutting work with no fit, use `figure-it-out`.
6. Existing PR follow-up → `babysit` or `shipping` according to the requested action; creating a new PR → `opening-a-pr`.
7. Other routes (autonomous run, session pickup, pause, evaluation, authoring a Skill, cleanup) require their explicit goal, authorization and suitable host capability.

Read the selected Playbook and its triggered Principles only. The Playbook's explicit `no product edit` or `plan only` restriction overrides a generic PR recommendation. After a Plan-only invocation, later implementation requires a separate explicit `bstack-build` request.

## Advanced entrypoint availability

Before invoking a public advanced Skill (Arena, Swarm, Formal, Eval or another optional one), inspect the loaded variant and follow [optional advanced](optional-advanced.md). Core may reference a technique inside an ordinary authorized playbook, but must not claim it invoked an advanced public Skill or independent workers it did not use.
