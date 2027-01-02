# Codex — Bstack local plugin

Codex supports instruction-based Skills, and Bstack maintains the compatible **`.codex-plugin/plugin.json`** format. Parity with native subagent features in other hosts is not guaranteed.

1. Choose **one** complete plugin directory (Core 30 or Full 38).
2. When using a Codex local Marketplace, copy the entire folder into `plugins/bstack/` at the test project root and add a local entry to `.agents/plugins/marketplace.json` using the JSON example in `DISTRIBUTION.md`. A personal user Marketplace is also possible depending on the host's supported paths and UI.
3. Enable `bstack` through the Codex Plugins Directory or the host's supported local plugin flow. Confirm that **30 or 38 Skills** appear in a new chat.
4. Test supported Skill invocations such as `$bstack-build`. `agents/poteto.md` defines Poteto's **top-level Owner role instructions** and does not guarantee automatic native subagent registration.
5. Run [HOST_CHECKLIST.md](../../HOST_CHECKLIST.md) and [E2E_TICKET_ACCEPTANCE.md](../../E2E_TICKET_ACCEPTANCE.md) in a real environment and record observed evidence.

No code that automatically installs or modifies plugins in user folders or Git repositories is included. Public Directory submission and review are separate from this local package.

Official docs: https://developers.openai.com/plugins/build/plugins · https://developers.openai.com/plugins/deploy/connect-chatgpt
