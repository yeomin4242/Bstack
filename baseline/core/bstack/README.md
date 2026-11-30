# Bstack — instruction-only agent skills plugin

Bstack combines five **BMAD V7** planning/ticket roles and a **Poteto** engineering-owner role adapted from pstack `/poteto-mode`. There is **no custom installer, programmatic verifier, database, server, hook, MCP server or hidden execution engine** in this distribution.

Two alternate distributions are provided: **Core 30 Skills** and **Full 38 Skills** (the extra eight are advanced). Install only one variant under the `bstack` plugin name. Both variants contain six role profiles, 23 engineering playbooks, 24 principles, five BMAD Ticket workflows and eight shared reference guides.

## Host-native use

Keep the entire `bstack/` directory together.

- **Cursor**: `.cursor-plugin/plugin.json`; import the whole folder as a local plugin. The host discovers 30 or 38 Skills and five native BMAD subagents. Poteto is activated in the owning session through an Engineering Skill.
- **Claude Code**: `.claude-plugin/plugin.json`; for development `claude --plugin-dir ./bstack`. Claude Skills are namespaced, e.g. `/bstack:bstack-prd` or `/bstack:bstack-build`.
- **Codex**: `.codex-plugin/plugin.json`; register the entire plugin in the supported plugin manager. Roles are read via selected Skills, not asserted as native subagents.

See `adapters/` for host-specific instructions, `CATALOG.md` for the Skill catalog, `FINAL_WORKFLOW.md` for the end-to-end path, `THIRD_PARTY_NOTICES.md` for attribution, and `HOST_CHECKLIST.md` for real-environment smoke tests (not yet run).

**Direct Skill requests are never rerouted.** A multi-stage request has one Owner per stage. Poteto owns Engineering playbooks, worker delegation and code verification; Sofia owns Ticket requirements. A PR does not imply merging or Ticket completion. Instruction documents are not enforced operating-system permissions.

This kit is an independently authored adaptation. It does **not** reproduce every behavior of upstream BMAD and pstack executables or Cursor-exclusive tools. Do not claim runtime equivalence without host-level tests.

## Canonical Ticket / handoff format

Sofia uses [Initiative](templates/initiative.md), [Epic](templates/epic.md), and [Ticket Tree examples](templates/ticket-tree-examples.md) as **Markdown writing aids**, including `[[epic]]` / `[[entry]]` TOML examples. Poteto records work in a separate [Story Plan](templates/story-plan.md) with frontmatter `ticket`, `status`, `baseline_revision`; the optional [decision log example](templates/memlog-example.md) is a Bstack adaptation and does not overwrite native BMAD logs.

A named individual Skill ends at its own exit. Explicit multi-stage requests use `/bstack` and reset each stage's role at handoff. Core 30 and Full 38 differ in **public Skill entrypoints**; internal playbook prose may overlap, but a core run must not claim an uninstalled advanced Skill executed. See [routing](references/routing.md), [optional advanced](engineering/references/optional-advanced.md), and [Shipping](engineering/playbooks/shipping.md).

## 0.2.2 release decision and remaining live validation

**Local plugin distribution only** for this baseline. The official host plugin loaders are used, with no Bstack installer or executable. The precise Cursor, Claude Code and Codex steps and future Marketplace boundary are documented in [DISTRIBUTION.md](DISTRIBUTION.md).

The remaining host-validation work is now an **explicit manual acceptance contract** rather than an unbounded architectural task: [HOST_CHECKLIST.md](HOST_CHECKLIST.md) and [E2E_TICKET_ACCEPTANCE.md](E2E_TICKET_ACCEPTANCE.md). The packaged [execution status](HOST_EXECUTION_STATUS.md) is `NOT RUN` for all three host runtimes. A static ZIP/Manifest check is **not** a successful agent invocation, worker delegation or PR merge.
