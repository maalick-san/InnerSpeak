# Claude skills research: 22 Instagram posts

Researched 2 December 2026 from each post's caption and spoken or on-screen text. Most posts hide their links behind "comment for the link", so tools were identified by name and confirmed on GitHub or npm. Star counts and licences are as of that date.

## Installed in this repo

| Skill | Source | From post | How it is installed |
|---|---|---|---|
| hallmark | Nutlope/hallmark (MIT, ~65K stars) | nick_saraev "5 plugins" | project plugin, `.claude/settings.json` |
| unslop | heydamir/unslop (CC-BY-4.0, ~25K stars) | nick_saraev "5 plugins" | project plugin |
| motionsites-web-builder | Motionsites-AI/claude-skill (~2.8K stars) | drcintas "700 designs" (closest match, not confirmed) and mariah's MotionSites | project plugin |
| hairline-create, hairline-adopt | lucasmarkes/hairline (MIT, ~4.3K stars) | nick_saraev "5 plugins" | copied to `.claude/skills/` |
| astryx | meta/astryx (MIT, ~34K stars) | nick_saraev "5 plugins" | copied to `.claude/skills/`; needs `npm i -g @astryxdesign/cli` |
| ui-review-fixes | written here | gadirlabs tables and onboarding, amanbirdi app redesign | `.claude/skills/` |
| design-vocabulary | written here | anthonyalxnder, kopp, cindie.zhu, mariah, jackwatson, textura, nomadatoast | `.claude/skills/` |

Notes on the installed third-party skills:

- hallmark, motionsites-web-builder and the existing design skills all trigger on "build a website". Name the one you want.
- motionsites-web-builder adds one credit line with a link to motionsites.ai in its first reply. Its example designs and media may be used to build sites but not redistributed, which is why it is installed from its source and not copied here.
- hallmark ships an optional script that adds a lint hook to Claude settings, and optional image generation that needs a Together API key. Neither was run.
- Each was scanned for scripts, network calls, key handling and hidden instructions before install. That is a scan, not a line-by-line audit.

## Needs your account or key

| Tool | What it is | Next step |
|---|---|---|
| 21st.dev Magic MCP | 10K+ UI components for Claude | get a key at 21st.dev, then `claude mcp add magic -e API_KEY=YOUR_KEY -- npx -y @21st-dev/magic@latest` |
| Designer HQ | client portal with a "brand tool" skill | sign up at designerhq.app, then Settings > Connections > Add to Claude |
| LTX Upscale, LTX Reframe | video upscaling to 4K/8K; aspect-ratio expansion | LTX account and API key; no Claude skill found |
| Figma | design-to-build workflow | already connected in this session |

## Reference only

| Item | Where |
|---|---|
| Stanford CS 329Z Engineering AI Agents | cs329z.stanford.edu (no recordings or Terminal-Bench guest lecture confirmed) |
| Website prompts | getlayers.ai (prompts sent on request by textura.us) |
| Component and reference sites | React Bits, Tweakit AI, Prompt Motion, Eyecandy, Savee, Motionographer |
| Effect repositories | listed in the design-vocabulary skill |

## Not installed, and why

| Item | Reason |
|---|---|
| Google Harness2 (google-research/harness2) | Real, Apache-2.0, ~26K stars. It is a research benchmark framework that runs OpenCode and Codex, not Claude Code as the post says. |
| "Experiential Labs" free API keys | Routes prompts and code through an unknown third party. Not safe for company or trading work. |
| laeshaai trading repo ("$200 to $4,000 in 48 hours") | Repo not named in the post and not found. The return claim is unverified. |
| kopp's 10 navigation links | Links sent only on comment. The ten patterns are described in design-vocabulary. |

## Post by post

| Post | Account | Content | Outcome |
|---|---|---|---|
| Deua8tgMcol | jackwatsondesigns | Agency site rebuilt from a full Figma file | workflow in design-vocabulary |
| DfhkZ1ihlMj | jackwatsondesigns | Brand tool built with Designer HQ skill | needs account |
| DeRQvTjMPUL | jackwatsondesigns | Riverflow brand identity case study | nothing to install |
| DcxV37-CJOC | cindie.zhu | Four design repos | in design-vocabulary |
| DgXwbgDIaEp | tohidgolkar | Designer portfolio reel | nothing to install |
| DgIzvLpkVAE | textura.us | Full-site prompts on getlayers.ai | reference |
| Dgaq3iwtqjN | amanbirdi | Vitality app redesign | in ui-review-fixes |
| DgWA7D3uQ9E | laeshaai | Automated trading system | not installed |
| De4EwvahdMl | itsmariahbrunner | Six reference sites | in design-vocabulary |
| DgX9B82udcj | gadirlabs | Fixing generated tables | in ui-review-fixes |
| DgX7LReu6JN | gadirlabs | Fixing onboarding screens | in ui-review-fixes |
| DgbTe9aIbU8 | kopp | Ten navigation patterns | in design-vocabulary |
| Df76BMXMkQX | anthonyalxnder | Real names of design trends | in design-vocabulary |
| Ddj4YmwsnQn | marina_uiux | Portfolio recap | nothing to install |
| DgXun4MvJmQ | nick_saraev | Google Harness2 | not installed |
| DgIMkpDpcg9 | nomadatoast | Tweakit AI components | reference |
| DgXu7ypyADn | drcintas | 700 website designs as a skill | closest match installed |
| Dgc2pEQAIr2 | nick_saraev | Five design plugins | four installed, one needs a key |
| Dgb8TzBvQtt | nick_saraev | Free API keys site | not installed |
| DgZZmoWBEUT | nick_saraev | LTX Reframe | needs account |
| DgWycI5PJTO | nick_saraev | LTX Upscale | needs account |
| DgVLHffPwPU | nick_saraev | Stanford agents course | reference |
