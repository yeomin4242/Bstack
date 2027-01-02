# Bstack

[한국어](https://github.com/yeomin4242/Bstack/blob/main/README.ko.md)

Bstack is an **instruction-only** (pure Markdown skills and agent prompts — no external server, database, hooks, or hidden runtime) toolkit for AI coding tools, inspired by **BMAD-METHOD**, **pstack**, and **mattpocock/skills**. It guides your AI coding tool from rough ideas to specs, scoped code changes, real verification, and PR review — keeping every plan, ticket, and result in your repository so any new session picks up right where you left off.

![Bstack execution flow](https://raw.githubusercontent.com/yeomin4242/Bstack/main/docs/workflow-overview.png)

## Quick start

Requires **Node.js 22+**. Run from your project root:

```sh
npx bstack-cli
```

Pick **[Core (18)](https://github.com/yeomin4242/Bstack/blob/main/release/core/CATALOG.md)** or **[Full (24)](https://github.com/yeomin4242/Bstack/blob/main/release/full/CATALOG.md)**, select your coding tools, and open a **new session** in the same project:

| Tool | Start |
| --- | --- |
| Codex | `$bstack` |
| Claude Code | `/bstack` |
| Grok Build desktop (formerly Cursor) | `/bstack` |
| Google Antigravity CLI (`agy`) | `/skills` → `/bstack` |
| Gemini CLI | Ask Gemini to use `bstack` |

**One command does it all:** You don't need to memorize 18 or 24 skill names — just start with `bstack` (`/bstack` or `$bstack`) and describe your goal. Bstack routes to the right role and stage automatically (and you can still invoke individual skills like `bstack-build` directly whenever you want).

## Common CLI commands

```sh
npx bstack-cli@latest install --yes              # Update project install
npx bstack-cli@latest install --global --yes     # Global ($HOME) install/update
npx bstack-cli config --output-folder docs       # Change artifact folder (default: _bstack-output/)
```

## Docs

- [Usage guide](https://github.com/yeomin4242/Bstack/blob/main/docs/usage.md) — Prompt recipes, skill cheat sheet, and FAQ
- [Workflow diagrams](https://github.com/yeomin4242/Bstack/blob/main/docs/usage.md#full-24-skill-overview) — [Planning](https://github.com/yeomin4242/Bstack/blob/main/docs/workflows/planning.md) · [Build](https://github.com/yeomin4242/Bstack/blob/main/docs/workflows/build.md) · [Pull Request](https://github.com/yeomin4242/Bstack/blob/main/docs/workflows/pull-request.md) · [Ticket Completion](https://github.com/yeomin4242/Bstack/blob/main/docs/workflows/ticket-completion.md)
- [Installation guide](https://github.com/yeomin4242/Bstack/blob/main/docs/installation.md) — Global/offline/ZIP installs, platform paths, and `.bstack/` layout
- [Changelog & ZIPs](https://github.com/yeomin4242/Bstack/blob/main/release/CHANGELOG.md) · [Host validation](https://github.com/yeomin4242/Bstack/blob/main/release/core/HOST_EXECUTION_STATUS.md)

## License & credits

Adapts workflows from [BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD/tree/8ab4695d53138a554fb473030fd11cfb47c6dafc), [pstack](https://github.com/cursor/plugins/tree/af458a9b16b38f5777f6961c27cd628910380dfa/pstack), and [mattpocock/skills](https://github.com/mattpocock/skills/tree/6634aff3416b6cd9cc6ac825ab68349096ff35eb). Released under the [MIT License](https://github.com/yeomin4242/Bstack/blob/main/LICENSE) ([Third-party notices](https://github.com/yeomin4242/Bstack/blob/main/THIRD_PARTY_NOTICES.md)).
