# Claude Code — Bstack local plugin

1. Choose **one** variant (Core 30 or Full 38) and keep the entire `bstack/` directory intact. `.claude-plugin/plugin.json`, `skills/`, and `agents/` must remain together at the plugin root.
2. In a terminal with the Claude Code CLI installed, run `claude plugin validate ./bstack` to verify the manifest and component layout, then start a session with `claude --plugin-dir ./bstack`.
3. Test namespaced Skill invocations: `/bstack:bstack-prd`, `/bstack:bstack-build`, `/bstack:bstack-ship`, and `/bstack:bstack`. Verify that direct Skills stop at their own exit while multi-stage `/bstack` requests respect stage boundaries.
4. Only the five BMAD roles are registered as native subagents. **Poteto is not a general subagent**; it is the top-level Owner activated by active engineering Skills. Only claim subagent execution when backed by live host logs.
5. Run [HOST_CHECKLIST.md](../../HOST_CHECKLIST.md) and [E2E_TICKET_ACCEPTANCE.md](../../E2E_TICKET_ACCEPTANCE.md) and record observed evidence directly. Distinguish `BLOCKED` from `FAIL` based on CLI availability and permissions.

Do not publish a `.claude-plugin/marketplace.json` catalog until local session tests are verified. No separate runtime or installer is required.

Official docs: https://code.claude.com/docs/en/plugins/create · https://code.claude.com/docs/en/plugins/manifest-reference
