# Bstack distribution policy

**Distribution goal: a single plugin package for local development and team file sharing.** Choose either **Core 30** or **Full 38**. Public Marketplace submission and automatic installation are outside the scope of this baseline distribution.

## Scope

- This repository/archive provides **instruction files and host manifests only**. There is no custom installer, pre/post hook, server, long-running agent, or automated test runner.
- It uses each host's existing local plugin loader. **Until actually loaded in each host, the status remains `NOT RUN`.**
- Bstack defines six **roles**, while Cursor and Claude Code native **subagent** declarations expose only the five BMAD roles. Poteto is the top-level engineering owner activated through engineering Skills.
- Core and Full share the `bstack` plugin identity. Do not install both in the same scope on the same host.
- Legacy duplicate Bstack wrappers in `.cursor/skills`, `.agents/skills`, `.claude/skills`, and similar paths must be cleaned up **manually after the user confirms ownership**. The plugin never deletes user files automatically.

## Local host testing

| Host | Entry manifest | How to test | Expected observable result |
|---|---|---|---|
| Cursor | `.cursor-plugin/plugin.json` | Copy the plugin folder to `~/.cursor/plugins/local/bstack/` and restart Cursor or run Reload Window | 30/38 Skills and 5 native BMAD subagents in Customize |
| Claude Code | `.claude-plugin/plugin.json` | `claude plugin validate ./bstack`; `claude --plugin-dir ./bstack` | Namespaced commands such as `/bstack:bstack-prd` and registered agents |
| Codex | `.codex-plugin/plugin.json` | Register the plugin folder in a local Marketplace supported by the app/CLI | Discovery of 30/38 Skills and invocation of Poteto Skills |

Cursor may ignore symlinks pointing outside the local plugins directory. Copy the folder directly, and if a Marketplace plugin with the same name is also enabled, keep only one active to avoid duplicate loading.

Example **project-local Marketplace** for Codex: place the entire `plugins/bstack/` folder at the project root and add the following catalog entry to `.agents/plugins/marketplace.json`. `source.path` is the **project-root-relative path** read by the Marketplace. Perform actual installation and activation through the Codex UI/CLI workflow. This JSON is an example only and is not installed inside the Bstack archive.

```json
{
  "name": "local-repo",
  "plugins": [
    {
      "name": "bstack",
      "source": { "source": "local", "path": "./plugins/bstack" },
      "policy": { "installation": "AVAILABLE", "authentication": "ON_INSTALL" },
      "category": "Productivity"
    }
  ]
}
```

## Marketplace boundary

- **Cursor public Marketplace:** After passing real local execution tests, you may submit a public Git repository link for review. A single-plugin repository only needs `.cursor-plugin/plugin.json`; `.cursor-plugin/marketplace.json` is for multi-plugin repositories.
- **Claude Code Marketplace:** A separate distribution step requiring a `.claude-plugin/marketplace.json` catalog. Not included in this archive.
- **Codex/ChatGPT public Directory:** A separate submission and review path from local plugins. This package keeps the supported `.codex-plugin/plugin.json` format; publisher metadata, license, and review requirements for public distribution must be verified at publication time.
- No **root portable `plugin.json` manifest** was added, so that each host keeps its existing manifest without losing Cursor-specific native agent declarations. Consolidating into a single open standard requires separate compatibility verification.

## Acceptance criteria

1. Execute the core cases in [HOST_CHECKLIST.md](HOST_CHECKLIST.md) on **actual supported hosts**, recording host version, output/screenshots, and PASS/FAIL status.
2. Execute the Sofia → Poteto chain in [E2E_TICKET_ACCEPTANCE.md](E2E_TICKET_ACCEPTANCE.md) in a small real Git test repository. The existence of illustrative example documents does not count as a pass.
3. Mark any untested host, worker, or PR merge behavior as `NOT RUN` or `BLOCKED`. Shipping without explicit authorization and independent verification is not a pass.

## Reference documentation

- Cursor: https://cursor.com/docs/plugins
- Cursor Manifest: https://prod.cursor.com/docs/reference/plugins
- Claude Code — Create plugins: https://code.claude.com/docs/en/plugins/create
- Claude Code — Manifest reference: https://code.claude.com/docs/en/plugins/manifest-reference
- OpenAI — Plugin packaging and local Marketplace: https://developers.openai.com/plugins/build/plugins

**Verification status:** Manifests and file layout can be checked statically. Accuracy of these instructions does not imply successful installation on a live host.
