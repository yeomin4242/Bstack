# Bstack

[한국어](https://github.com/yeomin4242/Bstack/blob/main/README.ko.md)

Bstack installs project-level skills for AI coding tools. Use them to write a product brief, turn an approved requirement into a ticket, plan the implementation, or review a change. Requirements, tickets, and plans live in your project so you can pick up the work in a later session.

## Quick start

You need Node.js 22 or later and a coding tool from the table below. Run this command from your project folder.

```sh
npx bstack-cli
```

Use the arrow keys to choose Core or Full and press Enter. On the next screen, toggle your coding tools with Space and press Enter again. At the output folder prompt, press Enter to use `_bstack-output/` or type a path of your choice.

![The Bstack installer running in iTerm, from package selection to the installation summary](https://raw.githubusercontent.com/yeomin4242/Bstack/main/docs/installation.gif)

Open a new session in the same project and select the Bstack skill for your tool.

| Coding tool | Start with Bstack |
| --- | --- |
| Codex | `$bstack` |
| Claude Code | `/bstack` |
| Grok Build desktop (formerly Cursor) | `/bstack` |
| Google Antigravity CLI (`agy`) | Check `/skills`, then use `/bstack` |
| Gemini CLI | Ask Gemini to use the `bstack` skill |

Try a request such as “Write a plan for this approved ticket and stop after saving it.” When you're ready to implement the plan, make a separate request using the `bstack-build` skill. For a single task such as drafting a PRD, you can start with `bstack-prd` directly.

See the [usage guide](https://github.com/yeomin4242/Bstack/blob/main/docs/usage.md) for skill selection and example prompts, or jump to the [workflow diagrams](https://github.com/yeomin4242/Bstack/blob/main/docs/usage.md#workflow-diagrams).

Use `bstack` to write an implementation Plan and `bstack-build` to carry it out. Build runs in the current session in Poteto mode, assigns scoped code changes to the `bstack-poteto` subagent, and verifies the result. [Use Poteto in your coding tool](https://github.com/yeomin4242/Bstack/blob/main/docs/installation.md#poteto-모드와-구현-위임)

## Core or Full

| Package | What's included |
| --- | --- |
| **Core** · 31 skills | Brownfield grilling, discovery, product requirements, UX, architecture, tickets, implementation, QA, code review, and pull request workflows. [Core skill list](https://github.com/yeomin4242/Bstack/blob/main/release/core/CATALOG.md) |
| **Full** · 40 skills | Everything in Core plus Wayfinder, Arena, Swarm, Formal, Reflect, Party, Shard, Eval, and Customize. [Full skill list](https://github.com/yeomin4242/Bstack/blob/main/release/full/CATALOG.md) |

Some Full skills depend on capabilities provided by your coding tool, such as worker delegation or verification tools. [Release notes and ZIP downloads](https://github.com/yeomin4242/Bstack/blob/main/release/CHANGELOG.md) · [Host validation](https://github.com/yeomin4242/Bstack/blob/main/release/core/HOST_EXECUTION_STATUS.md)

## Update, global install, or uninstall

Run this from your project folder to update an existing installation:

```sh
npx bstack-cli@latest install --yes
```

To install, update, check, or remove Bstack globally under your home directory (instead of one project), add `--global` (`-g`):

```sh
npx bstack-cli@latest install --global --variant full --tools codex,claude-code,antigravity,gemini --yes
npx bstack-cli@latest status --global
npx bstack-cli@latest uninstall --global
```

Bstack keeps your Core or Full choice, selected platforms, output folder, and existing project documents. If you edited a file managed by Bstack, `install` and `uninstall` report its path and stop before making changes (pass `--force` only when you intentionally want to override). Open a new session in your coding tool after updating.

## Project settings

The installer keeps its settings in `.bstack/` and registers skills where your selected coding tools can find them. To send new Bstack documents to `docs/`, update the project's output folder.

```sh
npx bstack-cli config --output-folder docs
npx bstack-cli status
```

The setting is stored in `.bstack/config.json`. It applies when creating new artifacts. Existing artifacts stay where they are, and plans tied to a ticket stay beside the ticket.

The [installation guide (Korean)](https://github.com/yeomin4242/Bstack/blob/main/docs/installation.md) covers non-interactive installation, project layout, and ZIP setup.

## Credits and license

Bstack is an independent project that bundles and adapts planning and ticket prompts from BMAD-METHOD, engineering prompts from pstack, and Brownfield grilling/wayfinder prompts from mattpocock/skills. [BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD/tree/466d3822ba28eeff215d08a52500b2aa4df06cf3) · [pstack](https://github.com/cursor/plugins/tree/0e62c9820c8b4a4b755e5fd3d7942635298fdd4d/pstack) · [mattpocock/skills](https://github.com/mattpocock/skills/tree/6634aff3416b6cd9cc6ac825ab68349096ff35eb)

Bstack's own code and documentation are released under the [MIT License](https://github.com/yeomin4242/Bstack/blob/main/LICENSE). Upstream authors, source revisions, and license texts are listed in the [third-party notices](https://github.com/yeomin4242/Bstack/blob/main/THIRD_PARTY_NOTICES.md).
