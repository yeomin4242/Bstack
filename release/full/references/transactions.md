# Transactions — cautious use of host-native tools

This is a human-readable **procedure**, not a database transaction, OS sandbox or forceable mutex.

- Inspect `git status` and any preexisting uncommitted user work before edits. Stage only scoped files; avoid `git add .` and destructive reset unless authorized.
- Use separate branches/worktrees for independent code writers when supported. Do not assume Git worktree grants a security boundary or disjoint history.
- Record commands performed, affected paths, commits and results. For an interrupted task, preserve work in task-owned branch and return an exact resume note; never silently commit/delete unrelated user changes.
- PR creation, remote updates, force-push, merge, deploy and data deletion require the user/host permissions described by the actual tool and project policy. Markdown cannot grant them.
- On timeout, re-read external state before attempting a repeat action. Do not claim atomicity across Git and external APIs.
