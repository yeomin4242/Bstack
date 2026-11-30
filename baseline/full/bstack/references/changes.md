# Changes — decisions, trace and replan

- Requirement change: record at the owning source/memlog through Sofia; qualified stable IDs remain where semantics remain. Do not modify generated Requirements by editing them directly.
- Implementation technique change: Poteto owns it unless it alters shared Architecture Spine (Winston) or product/UX behavior (John/Sally/Sofia).
- After a source change, name which planned/in-progress/finished Stories and verification claims may be stale. Preserve historic completed records; propose follow-ups instead of rewriting the past.
- An Interrogate/Code Review finding is a report, not automatic authorization to fix; request code correction from Poteto or product-scope decision from Sofia.
- Every handoff records change reason, source path, old/new intended behavior, decision owner and the next permitted step. Avoid recursive ping-pong between agents.

See `../workflows/bmad/replan.md`.
