# Bstack — instruction-only agent skills plugin

Bstack combines five **BMAD V7** planning and ticket roles with an engineering workflow adapted from pstack `/poteto-mode`. This plugin ZIP contains instructions and host manifests. Bstack also ships a separate project installer.

Two alternate distributions are provided: **Core 31 Skills** and **Full 40 Skills** (the extra nine are advanced). Install only one variant under the `bstack` plugin name. Both variants contain seven role profiles, 23 engineering playbooks, 24 principles, five BMAD Ticket workflows and eight shared reference guides.

## Host-native use

Keep the entire `bstack/` directory together.

- **Grok Build desktop (formerly Cursor)**: `.cursor-plugin/plugin.json`; import the whole folder as a local plugin. The package declares 31 or 40 skills and seven agents, including Poteto.
- **Claude Code**: `.claude-plugin/plugin.json`; for development `claude --plugin-dir ./bstack`. Claude Skills are namespaced, e.g. `/bstack:bstack-prd` or `/bstack:bstack-build`.
- **Codex**: `.codex-plugin/plugin.json`; register the entire plugin in the supported plugin manager. The project CLI registers all six roles, including the `bstack-poteto` implementation subagent, in `.codex/agents/`.

See `adapters/` for host-specific instructions, `CATALOG.md` for the Skill catalog, `FINAL_WORKFLOW.md` for the end-to-end path, `THIRD_PARTY_NOTICES.md` for attribution, and `HOST_CHECKLIST.md` for live acceptance cases.

**Direct Skill requests are never rerouted.** A multi-stage request has one Owner per stage. In `bstack-build`, the current session runs Poteto mode. It reads the Plan, assigns scoped implementation to the Poteto subagent where available, verifies the change, and updates the Plan. Sofia owns Ticket requirements. A PR does not imply merging or Ticket completion. Instruction documents are not enforced operating-system permissions.

## Credits and license

Bstack is an independent project that adapts planning and ticket workflows from BMAD-METHOD and engineering workflows from pstack. Bstack-authored work is released under the MIT License. The upstream license texts and credits accompany this package. [Bstack MIT License](LICENSE) · [Third-party notices](THIRD_PARTY_NOTICES.md)

## Canonical Ticket / handoff format

Sofia uses [Initiative](templates/initiative.md), [Epic](templates/epic.md), and [Ticket Tree examples](templates/ticket-tree-examples.md) as **Markdown writing aids**, including `[[epic]]` / `[[entry]]` TOML examples. Poteto records work in a separate [Story Plan](templates/story-plan.md) with frontmatter `ticket`, `status`, `baseline_revision`; the optional [decision log example](templates/memlog-example.md) is a Bstack adaptation and does not overwrite native BMAD logs.

A named individual Skill ends at its own exit. Explicit multi-stage requests use `/bstack` and reset each stage's role at handoff. A Plan-only request writes the Plan and stops. A later `bstack-build` request can implement that file, or one explicit `/bstack` request can save the Plan and continue into Build. Core 31 and Full 40 differ in public Skill entrypoints. See [routing](references/routing.md), [optional advanced](engineering/references/optional-advanced.md), and [Shipping](engineering/playbooks/shipping.md).

## Distribution and live validation

Install project skills with `bstack install --variant core --tools codex --yes` using the separate CLI, or register this ZIP using the host plugin loader. The Grok Build desktop, Claude Code and Codex steps and future Marketplace boundary are documented in [DISTRIBUTION.md](DISTRIBUTION.md).

See [host execution status](HOST_EXECUTION_STATUS.md) for observed results and unexecuted cases.
