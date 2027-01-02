# Host-native plugin loading — Bstack

Bstack uses each **host's native plugin loader** without any installer that modifies project files. See [DISTRIBUTION.md](../DISTRIBUTION.md) for local distribution policy and procedures.

| Host | Manifest | Expected layout | Live verification |
|---|---|---|---|
| Cursor | `.cursor-plugin/plugin.json` | 30/38 Skills, 5 native BMAD subagents; Poteto activated as top-level Owner via Skills | `NOT RUN` |
| Claude Code | `.claude-plugin/plugin.json` | Namespaced Skills, 5 native BMAD subagents | `NOT RUN` |
| Codex | `.codex-plugin/plugin.json` | Compatible Skill plugin; no claim of native BMAD subagent parity | `NOT RUN` |

- Poteto is the **sixth role**, but is not installed as a native subagent definition. Actual worker execution depends on host capabilities.
- Core and Full share the `bstack` identifier, so never load both in the same scope. Confirm ownership manually before cleaning up legacy wrappers or duplicate plugins.
- Markdown instructions do not enforce OS permissions or Git branch protection. Always follow user authorization and actual host permissions.
- File presence alone never counts as `PASS`. Execute [HOST_CHECKLIST.md](../HOST_CHECKLIST.md) and [E2E_TICKET_ACCEPTANCE.md](../E2E_TICKET_ACCEPTANCE.md) on a real host and record evidence in [HOST_EXECUTION_STATUS.md](../HOST_EXECUTION_STATUS.md).

Host-specific guides: [Cursor](../adapters/cursor/README.md) · [Claude Code](../adapters/claude-code/README.md) · [Codex](../adapters/codex/README.md).
