# Installing Bstack

[한국어](installation.ko.md)

Requires **Node.js 22 or later**. Run the installer from your project root (or pass `--global` for a home-directory install).

## Interactive setup

```sh
npx bstack-cli
```

Use the arrow keys to choose **Core 18** or **Full 24** and press Enter. On the platform screen, move with the arrow keys, toggle one or more tools with Space, and press Enter to install. Choose **Google Antigravity (agy)** if you use Antigravity CLI. First-time runs default to Core and Codex; subsequent runs pre-select your saved choices. Press Esc to cancel.

The summary screen prints installed paths, the configured output folder, `CATALOG.md`, and the first command for each selected host.

## Update an existing installation

Run from your project root. Existing Core/Full selection, platforms, output folder, and project documents are preserved:

```sh
npx bstack-cli@latest install --yes
npx bstack-cli@latest status
```

If you manually edited a Bstack-managed file, the installer reports its path and stops before making changes. Preserve your custom edits (or move reusable overrides into `.bstack/custom/`), resolve the conflict, and re-run. Open a **new session** in your coding tool after updating.

## Output folder configuration

The default output folder is `_bstack-output/`. Set a custom path during interactive setup, pass `--output-folder docs` for non-interactive installs, or update it later:

```sh
npx bstack-cli config --output-folder docs
```

Omit `--output-folder` to display the current value. The setting is stored in `.bstack/config.json` as `output_folder` (relative to project root or an absolute path). Linked Git worktrees automatically inherit the main checkout's `.bstack/config.json` when no local override is present. For ZIP installs, create `.bstack/config.json` manually:

```json
{
  "output_folder": "docs"
}
```

The setting applies to newly created PRDs, Tickets, and Plans. Existing artifacts stay usable where they are, and plans/results tied to a ticket stay beside the ticket.

## Core 18 vs Full 24

**Core 18** covers reframing, brainstorming/forging, research/distill, product & architecture specs, Brownfield grilling/Wayfinder, Sofia tickets & retro, code exploration, code design, Poteto build/`TEST`-only/simplify, code & document review, real-surface verification, PR babysit/ship, and repo guardrail hardening.

| Area | Core Skills (18) |
| --- | --- |
| Router, setup, repo rules & customization | `bstack` (`/bstack setup`, `/bstack context`, `/bstack customize`) |
| Reframing, ideation, research & brief | `bstack-reframe`, `bstack-brainstorm` (`diverge`/`forge`), `bstack-research` (`recon`/`distill`/`shard`), `bstack-brief` |
| Product & architecture | `bstack-prd`, `bstack-ux`, `bstack-architecture` |
| Brownfield decisions | `bstack-grill` (single-session `decision-brief`, multi-session Wayfinder `map.md`) |
| Tickets & retrospective (Sofia) | `bstack-tickets` (`spec`/`slice`/`board`/`replan`/`retro`) |
| Code exploration, design, build & guardrails | `bstack-explore` (`how`/`why`/`impact`/`walkthrough`), `bstack-code-design`, `bstack-build` (Build/`TEST`-only/`simplify`), `bstack-correct` (`correct`/`reflect`) |
| Review & verification | `bstack-code-review` (code & document review), `bstack-verify` |
| PR monitoring & shipping | `bstack-babysit`, `bstack-ship` |

**Full 24** adds 6 advanced skills on top of Core 18:

| Additional Skill (6) | Purpose |
| --- | --- |
| `bstack-party` | Multi-persona roundtable with numbered candidate options (`Option A/B/C...`) and a comparison matrix. |
| `bstack-interrogate` | Attacks an implementation or design with reproducible falsifying probes. |
| `bstack-arena` | Evaluates isolated competing implementations or designs. |
| `bstack-swarm` | Fans out independent tasks across parallel workers. |
| `bstack-formal` | Applies formal reasoning or model checking to high-risk invariants. |
| `bstack-eval` | Evaluates Bstack skills with human-calibrated `PASS`/`MID`/`FAIL` grading and blind A/B runs. |

Some advanced skills require host-level worker delegation or verification tools. [Core catalog](../release/core/CATALOG.md) · [Full catalog](../release/full/CATALOG.md)

## Non-interactive, global, and offline install

```sh
# Project-local non-interactive install
npx --yes bstack-cli install \
  --directory /path/to/project --variant full --tools codex,claude-code,cursor,antigravity --yes
npx bstack-cli status --directory /path/to/project

# Global ($HOME) install, status, and uninstall
npx --yes bstack-cli install --global --variant full --tools codex,claude-code,antigravity,gemini --yes
npx bstack-cli status --global
npx bstack-cli uninstall --global
```

- Run `npx bstack-cli --list-tools` to see valid platform IDs (`antigravity`, `agy`, and `antigravity-cli` are aliases; `grok-build` and `cursor` are aliases).
- `--global` (`-g`) cannot be combined with `--directory`. Global installs store the bundle in `~/.bstack/plugin/` and register absolute references in each tool's global skill/agent directory (`~/.agents/skills/`, `~/.codex/agents/`, `~/.claude/skills/`, `~/.claude/agents/`, `~/.gemini/config/skills/`, `~/.gemini/agents/`, etc.).
- `uninstall` removes only files recorded in `.bstack/install.json`, preserving `.bstack/config.json`, `.bstack/custom/`, and user-authored artifacts (`_bstack-output/`). Pass `--force` only when intentionally overwriting or removing modified managed files.
- **Offline install:** Run `npm pack bstack-cli` on a connected machine, transfer the tarball, and run `npx --offline --yes file:/path/to/bstack-cli-<version>.tgz`. If you cloned this repository, you can also run `node /path/to/Bstack/cli/bstack.mjs`.

## Starting in each platform

| Platform | Project paths | Invoke in a new session |
| --- | --- | --- |
| Codex | `.agents/skills/`, `.codex/agents/` | `$bstack`, `$bstack-prd` |
| Claude Code | `.claude/skills/`, `.claude/agents/` | `/bstack`, `/bstack-prd` |
| Grok Build desktop (formerly Cursor) | `.cursor/skills/`, `.cursor/agents/` | `/bstack`, `/bstack-prd` |
| Google Antigravity (`agy`) | `.agents/skills/`, `.agents/agents/` | Check `/skills`, then run `/bstack` or `/bstack-prd` |
| Gemini CLI | `.gemini/skills/`, `.gemini/agents/` | Check `/skills list`, then ask Gemini to use `bstack-prd` |

Trust the project folder and open a new session. In an existing Antigravity session, run `/skills reload`; in Gemini CLI, run `gemini skills list` to confirm discovery. Accounts, login, and models are configured in each host. [Grok Build skills](https://docs.grok.com/build/agents-window/skills) · [Antigravity skills](https://antigravity.google/docs/skills?app=antigravity) · [Codex CLI](https://developers.openai.com/api/reference/cli) · [Claude Code skills](https://code.claude.com/docs/en/skills) · [Gemini CLI skills](https://geminicli.com/docs/cli/skills/)

For example prompts and everyday workflows, see the [usage guide](usage.md).

## Poteto mode and implementation delegation

Both Core and Full register `bstack-poteto` as the implementation subagent. Invoke `bstack-build` in your current session and pass the Plan file path; Build reads the Plan in Poteto mode, assigns scoped changes to `bstack-poteto`, and verifies the result.

| Tool | Start Build in current session |
| --- | --- |
| Codex | Select `$bstack-build` and pass the Plan path |
| Claude Code | Run `/bstack-build` with the Plan path |
| Grok Build desktop | Run `/bstack-build` with the Plan path |
| Google Antigravity CLI | Run `/bstack-build` with the Plan path |
| Gemini CLI | Ask Gemini to implement the Plan using the `bstack-build` skill |

Use `bstack` to write and save a Plan first, then pass that Plan to `bstack-build` in a fresh session. [Planning & Build examples](workflows/planning.md)

## Project layout after installation

Example layout when all platforms are selected (representative skill/agent files shown):

```text
project/
├── .bstack/
│   ├── install.json                  # Version, Core/Full variant, platforms, managed file hashes
│   ├── config.json                   # Project output folder (inherited by linked Git worktrees)
│   ├── custom/                       # Upgrade-safe team/personal overrides (/bstack customize)
│   └── plugin/
│       ├── skills/                   # Source skills for the selected variant (18 or 24)
│       ├── agents/                   # 7 role definitions
│       ├── engineering/              # Poteto playbooks and 24 engineering principles
│       ├── workflows/bmad/           # Facilitation, ticket, review, and Wayfinder workflows
│       ├── references/               # Shared contracts and routing rules
│       └── templates/                # PRD, Epic, Story Plan, and result templates
├── .agents/
│   ├── skills/bstack/SKILL.md        # Shared by Codex, Antigravity, Grok Build desktop, Gemini CLI
│   └── agents/bstack-poteto.md       # Antigravity implementation subagent
├── .codex/agents/                    # 7 Codex roles including bstack-poteto.toml & bstack-matt.toml
├── .claude/
│   ├── skills/bstack/SKILL.md        # Claude Code skills
│   └── agents/bstack-poteto.md
├── .cursor/agents/bstack-poteto.md
└── .gemini/agents/bstack-poteto.md
```

Selecting only Antigravity creates `.bstack/` and `.agents/`. Codex and Antigravity share `.agents/skills/`, and when combined with Grok Build desktop or Gemini CLI, those tools share `.agents/skills/` as well (otherwise Grok Build uses `.cursor/skills/` and Gemini CLI uses `.gemini/skills/`).

To share Bstack across a team, commit `.bstack/` and the selected platform directories. ZIP packages are available for local plugin loading in Codex, Claude Code, and Cursor; Antigravity and Gemini CLI are configured via `bstack-cli`.
