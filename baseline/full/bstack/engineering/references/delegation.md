# Delegation kickoff template

```
Read <bstack-root>/engineering/worker.md before anything else.
Goal: <user's observable outcome>
Assigned role: <implementation|investigation|candidate|reviewer|verifier>
Source: <qualified Ticket or direct intent + path>
Baseline: <commit/path>
Writable: <exact files/worktree; none for read-only>
Data shape: <important types, API contract, shared state>
Acceptance: <exact predicates and minimum tests>
Verification surface: <web|API|CLI|mobile|library|other>
Budget: <time/tokens/parallelism available>
Return: <PASS|ISSUES|BLOCKED|INCONCLUSIVE + evidence paths>
```

Poteto retains the playbook. An implementation worker is never the independent verifier of its own code. Separate reviewer execution contexts when available; if unavailable, label verification SELF.
