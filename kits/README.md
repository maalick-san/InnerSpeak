# Kits

Project starters kept here as zips. They are NOT active in this repository: each one carries its own Claude settings, so it is unpacked only into a new project that wants it.

| Kit | What it is | Source and licence | Why it is a zip and not installed |
|---|---|---|---|
| `textura-ai-design-vault.zip` | Textura's "AI Design Vault": an Obsidian vault of website-building conventions (motion, tokens, SEO, QA), 13 skills, 4 subagents and 10 slash commands, meant to be dropped into a website project and fitted to it with `/adapt`. Works with any framework. | github.com/textura-agency/ai-design-vault, commit f0cdc2b, public domain (Unlicense). Copied 6 Dec 2026. | It adds three hooks (session start, every prompt, end of turn) and a list of pre-approved commands to `.claude/settings.json`. That is fine inside a dedicated website project and wrong for this workspace. Scanned: its scripts make no network calls and delete nothing. Not tested. |

To use the vault in a new website project: unzip it, copy `.claude/`, `obsidian/`, `AGENTS.md`, `CLAUDE.md` and `.cursorrules` into that project, open Claude Code there and run `/adapt`. Read `.claude/settings.json` first so the hooks are no surprise.
