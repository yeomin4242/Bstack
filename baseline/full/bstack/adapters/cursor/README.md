# Cursor — Bstack local plugin

1. Unpack **only one** variant (Core 30 or Full 38) and **copy the entire `bstack/` directory** to `~/.cursor/plugins/local/bstack/`. Cursor may ignore symlinks pointing to external paths.
2. Restart Cursor or run `Developer: Reload Window`. In enterprise environments where local plugin imports are restricted, administrator approval is required first.
3. Verify in Customize that the Bstack plugin, **30 or 38 Skills** for the chosen variant, and **5 native BMAD subagents** are discovered. Poteto is activated as the **top-level engineering role** through Skills and is not registered as a native subagent.
4. Verify that direct `bstack-prd` stops after John's PRD stage and that `/bstack` multi-stage requests respect real artifacts and approvals. Record observations in [HOST_CHECKLIST.md](../../HOST_CHECKLIST.md) and [E2E_TICKET_ACCEPTANCE.md](../../E2E_TICKET_ACCEPTANCE.md).
5. If legacy Bstack wrappers or a Marketplace plugin with the **same name** are enabled, keep only one active to avoid duplicate loading. The plugin never removes user-owned files automatically.

Public Marketplace submission is outside the scope of this archive. After live local validation, a public Git repository link can be submitted for review. Single-plugin repositories use `.cursor-plugin/plugin.json`; `.cursor-plugin/marketplace.json` is for multi-plugin repositories.

**This package does not claim that live execution tests have passed.** Mark `PASS` only from actual observations on an installed host.

Official docs: https://cursor.com/docs/plugins · https://prod.cursor.com/docs/reference/plugins
