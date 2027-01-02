# Poteto activation — codex

Select `$bstack-build` in the current session and supply the Plan path, any linked ticket, and the acceptance check. The project CLI installs `.codex/agents/bstack-poteto.toml` so Build can delegate scoped implementation to the `bstack-poteto` subagent.

The Build session runs the acceptance check and updates the Plan. With only the native Skill ZIP, select the namespaced Build Skill and use the direct implementation fallback if the worker is unavailable. For a Plan-only request, select `bstack` and stop after saving the Plan. [Poteto mode](../../engineering/poteto-mode.md) · [Implementation worker](../../agents/poteto.md)
