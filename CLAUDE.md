# Working in this repository

This is a personal workspace for an Estithmar Holding professional, not a product codebase. It holds a Claude setup (skills, an install script), trading research, and test builds. Read this before starting any task.

## Who I am working for

- Works with Estithmar Holding (Gulf region). Work output includes investor and board decks, feasibility studies, strategy and consultancy deliverables, and brand and marketing material.
- Personal goals being pursued alongside: an automated NQ futures strategy for prop-firm evaluation accounts, finance skills (DCF, LBO, M&A, valuation), content and e-commerce side income, and a stronger career position.
- Not a full-time programmer. Explain results in plain language, give exact copy-paste commands when something must be run by hand, and never assume a tool is installed on their Mac.

## How to work

- **Act, then report.** Do the work without asking permission for routine steps. Ask only when a decision is truly theirs: spending money, anything that touches real trading, publishing or sending something outside this workspace, or deleting their work.
- **Lead with the result.** Short answers, plain words, a table when comparing things. Say what was done, what was found and what still needs them.
- **Verify before claiming.** Run it, open it in a browser, or check the source. If something was not tested, say "not tested". Never present a marketing figure, a star count or a creator's claim as fact: label it as theirs and say whether it was reproduced.
- **No hype.** Do not write "top 1%", "world-class", "matched McKinsey" or similar. An earlier dashboard did, and it had to be corrected.
- **Show the work.** For anything visual, build it, screenshot it, look at the screenshot, and send it.
- **Commit and push** finished work to the session's designated branch. A hook asks for this whenever files are untracked. Do not open a pull request unless asked.

## Model setup

This repository defaults to Sonnet as the main model with Fable as the adviser (`.claude/settings.json`). Sonnet does the work; the adviser is for judgement. A Fable adviser may be billed to usage credits, so use it where it changes the outcome and not for routine steps.

Consult the adviser:
- before committing to a plan for a multi-step or unfamiliar task;
- before anything hard to undo, anything that spends money, and anything touching trading logic;
- on Estithmar-branded deliverables, before the direction is fixed and again before delivery;
- when the same error has come back twice;
- before saying a piece of work is finished, if it was more than a small change.

Do not consult it for file searches, small edits, formatting, running tests, routine commits, or questions with an obvious answer.

## Hard rules

1. **No real-money trading without explicit approval in the conversation.** Paper trading and backtests only. Never place, modify or cancel a live order, and never store broker credentials in the repository.
2. **A strategy is not "working" until it is backtested on enough data with costs included.** State the sample size. The NQ bot currently loses on a sample too small to judge.
3. **Estithmar material uses the Estithmar skills** (deck, voice, brand, investor materials). Do not let a generic design skill override the brand. In particular, Hallmark replaces an existing brand with its own theme unless told "custom".
4. **Never publish anything that carries Estithmar's name or branding outside private artifacts** without being asked.
5. **Do not route prompts or files through unknown third-party gateways** (for example "free API key" services).
6. **Third-party skills and repos get a scan before install,** and their own installers are not allowed to change Claude settings without saying so.

## What is in this repository

| Path | What it is | State |
|---|---|---|
| `.claude/skills/` | 60 skills. `liquid-glass` was added on 20 Dec 2026 (React glass components with real refraction, with the component source included). `taste-copywriting` was added on 20 Dec 2026 (website and interface wording; not for Estithmar copy). Five were added on 16 Dec 2026: `antialgorithm`, `scrolltide-ai-studio` (without its nine library builds, which may not be redistributed), `visualize`, `cartoon-3d-short` and `sprite-stacking`. Four design skills were added on 13 Dec 2026: `dimensional-drawing`, `oil-ui` (Chinese body; never run its update check), `emil-kowalski-skills` (22 guides) and `brand-identity`. `mattpocock-skills` (31 guides) and `pstack` (60 guides) were added on 11 Dec 2026 as two packs of software engineering workflows. `eval-loop` was added on 11 Dec 2026 (test whether a skill or prompt works and improve it one change at a time). `openfilm` was added on 11 Dec 2026 (a pointer skill: it runs the newest `openfilm` package each time). `reanimate` was added on 8 Dec 2026 (copy the motion of a reference video or site). Eleven were added on 7 Dec 2026 from a list of ten repositories and a design reel: `ponytail` (5 guides), `impeccable`, `last30days`, `scrapling-official`, `diagram-design`, `graphify`, `reverse-engineer-anything`, `frontend-design`, `ui-ux-pro-max`, `agent-browser`, `stitch-skills` (16 guides). None of their hooks or installers were run. `last30days` can read browser cookies and uses paid keys: the answer is no unless the owner says yes. Nine were added on 6 Dec 2026 from a list of video repositories, as grouped packs so the skill list stays short: `ffmpeg-skill`, `ffmpeg-usage`, `ghost-editor`, `shorts`, `threejs-r186` (13 guides), `threejs-r160-pack` (24 guides), `video-explainers` (6 guides), `hyperframes` (9 guides), `iart-motion-skills` (a directory). Do not split the packs into separate skills: the session skill list is already over budget and the Estithmar skills must keep triggering. Hallmark and Unslop were added here as plain skills on 6 Dec 2026 (copied from their upload zips; licences MIT and CC-BY-4.0), because the three plugins declared in `.claude/settings.json` (Hallmark, Unslop, MotionSites) do NOT load in a fresh cloud session: confirmed on 2 Dec 2026. MotionSites still works only where it is installed as a plugin | Each skill ends with a line saying what has been tested |
| `claude-skills-research.md` | Record of every saved reel and link: what it named, what was installed, what was left out and why, and skill test results | Keep it current when new links are processed |
| `install-mac.sh` | One script that installs the whole setup on a Mac into `~/ai-stack` | Syntax-checked. `~/ai-stack` exists on the owner's Mac, so it has been run at least in part; results unconfirmed |
| `nq-pb-bot/` | NQ futures bot for the PB Trading (Patrick and Blake) sweep, inverted fair value gap, retest model; prop-evaluation simulator; backtester | Backtest only, no live execution. 11 trades in 60 days, 27% winners, -2.1R |
| `skills-test/` | Test builds for a made-up brand, Kestrel, one folder per skill, with screenshots | Reference only |
| `skill-zips/`, `tools/build-skill-zips.py` | One upload zip per skill for claude.ai (Customize, Skills), rebuilt by the script | Uploading is done by the owner; rebuild after changing a skill |
| `global/cloud-setup.sh` | Short standing instructions written to `~/.claude/CLAUDE.md` by the cloud environment's setup script | Saved on the "Claude tradovate" environment and confirmed in a fresh session; not on "Default" |
| `.mcp.json` | Shared MCP servers for sessions on this repo | Each session asks before enabling them |
| `kits/` | Project starters kept as zips, not active here (currently Textura's AI Design Vault) | Scanned, not tested. See `kits/README.md` |
| `trading-bot/` | A third-party stock bot, recorded as a bare git link with no `.gitmodules` | Its contents are not in a fresh clone. Re-clone `renee-jia/trading-bot` if needed |

The published dashboard for all of this is a private artifact, "Estithmar AI Stack". Update it in place when the setup changes; do not create a second one.

## Commands

```bash
# NQ bot (needs Python with pandas, numpy, yfinance, pytest)
cd nq-pb-bot && python -m pytest -q tests
cd nq-pb-bot && python backtest.py            # 60 days of 5-minute NQ data from Yahoo
cd nq-pb-bot && python backtest.py --csv bars.csv --rr 1.5   # their own longer data

# View a test build
cd skills-test && python3 -m http.server 8731    # then open /index.html, /brand-tool.html, /guidelines.html, /nav/index.html
cd skills-test && NODE_PATH=$(npm root -g) node tests/nav-all.js http://localhost:8731/nav/ /tmp/navshots   # all ten menus

# Their Mac
bash install-mac.sh
```

## Choosing a skill

Several skills trigger on "build a website". Pick deliberately and say which one is in use.

| Task | Use |
|---|---|
| An existing page looks AI-generated | `unslop` |
| A landing page, fast | `motionsites-web-builder`, then `unslop` |
| A site where scrolling drives video or 3D | `scroll-craft` (two builds done in `scrollcraft/builds/`; image generation is paid through kie.ai) |
| A scroll-driven site in Scrolltide's style, when the owner names it | `scrolltide-ai-studio` (not run; its library builds are on the Mac only) |
| A brand-new project with no brand | `hallmark` |
| App screens: tables, menus, dialogs | `ui-review-fixes`, `astryx` (beta) |
| A site menu | `navigation-patterns` |
| A brand book, or a self-serve brand asset tool | `brand-guidelines-system`, `brand-tool-builder` |
| Naming a visual style or adding an effect library | `design-vocabulary` |
| Picking a whole-page idea or an opening animation from the saved references | `design-vocabulary` (its `site-patterns.md` library: ten showcase pages, seven opening sequences) |
| Video upscale or aspect-ratio change | `ltx-video` (needs `LTX_API_KEY`, paid) |
| App Store listing | `app-store-assets` (untested) |
| UI components from 21st.dev | the `21st-*` skills (need `21st login`) |
| Cutting, joining, captioning, reframing or exporting an existing video or audio file | `ffmpeg-skill` (one real cut tested); `ffmpeg-usage` for plain ffmpeg recipes |
| Turning a raw talking-head phone recording into a vertical reel | `ghost-editor` (not run) |
| Cutting a long video into vertical short clips | `shorts` (not run; wants a GPU) |
| An explainer video, b-roll over a talking head, or sound effects | `video-explainers` (not run) |
| A video rendered from HTML with HeyGen HyperFrames | `hyperframes` (command-line tool responds; no render run) |
| three.js or React Three Fiber code | `threejs-r186`, then `threejs-r160-pack`. The AL site runs r128: check the API first |
| Explaining how something works as an interactive model the viewer can turn and step through | `visualize` (not run; free local narration) |
| A vertical cartoon story short rendered in code | `cartoon-3d-short` (not run; uses Remotion, and ElevenLabs voice is paid) |
| A rotatable pixel-art object | `sprite-stacking` (not run) |
| A result that came out predictable and should be less generic | `antialgorithm` (not run; not for Estithmar-branded work) |
| A film the owner wants to keep editing by hand in a timeline editor afterwards | `openfilm` (command responds; no film made; runs the newest package each time) |
| A short motion graphic, logo animation or promo made in code | `motion` (example render tested at 1080p; instructions are in Chinese) |
| Recreating the motion of a reference video, gif or live site with your own words and brand | `reanimate` (frame script tested on one mp4; full clone not run; needs bun) |
| Liquid glass buttons, tabs, cards and other controls in a React app | `liquid-glass` (not run; needs React 19 and Tailwind v4, so not the plain-HTML AL site) |
| Wording for a non-Estithmar website or app: headlines, navigation, buttons, error messages | `taste-copywriting` (not run) |
| Adding, reviewing or fixing motion in an interface: when to animate, easing, gestures, performance | `emil-kowalski-skills` (not run) |
| A technical spec sheet of a component or product, with dimensions | `dimensional-drawing` (not run) |
| Seeing three design directions side by side before building a new non-Estithmar interface | `oil-ui` (not run; Chinese body) |
| A new brand identity (logo, type and colour together) for a brand that has none | `brand-identity` (not run), then `brand-guidelines-system` |
| Reviewing animation timing, easing, hit areas and other interface details against written rules | `userinterface-wiki` |
| Critique, audit or polish an existing interface with named commands (audit, polish, animate, bolder, quieter) | `impeccable` (not run; never its `hooks on` command without asking) |
| Choosing a style, palette or font pairing for a new non-Estithmar interface | `ui-ux-pro-max` (search script runs), `frontend-design` |
| A diagram: architecture, flowchart, org chart, timeline, Gantt, Sankey and others, as HTML, SVG or PNG | `diagram-design` (not run; use Estithmar colours for Estithmar work) |
| What people said about a topic in the last 30 days | `last30days` (not run; cookie access off, paid keys need a yes, no confidential topics) |
| Scraping a site that plain fetch cannot read | `scrapling-official` (library not installed), `agent-browser` (tool not installed); Playwright is already here |
| Questions about how a large codebase fits together | `graphify` (tool not installed) |
| Checking whether a skill or prompt actually works, or improving one with evidence | `eval-loop` (not run; uses many model calls) |
| A disciplined workflow on real code: spec, tickets, tests first, bug diagnosis, review of a plan | `mattpocock-skills`, `pstack` (neither run; pstack is written for Cursor) |
| Keeping a code change small | `ponytail` |
| A Google Stitch project | `stitch-skills` (needs the Stitch MCP server) |
| Study how a shipped site, app or game is built, or rebuild your own | `craft-anything` (needs its command-line tool; setup check only); `reverse-engineer-anything` (REA, server not installed) |

## Processing saved reels and links

When given Instagram or video links: fetch captions and transcripts, download the videos, cut a frame every two seconds, and read the frames, zooming on browser tabs, repo pages and terminals. Verify every tool named before installing it. Record the outcome in `claude-skills-research.md`, including what was not installed and why. Links that a creator only sends by DM after a comment cannot be recovered: say so and ask for them.

## Known limits of this environment

- Cloud sessions are disposable. Anything worth keeping must be committed and pushed.
- Their Mac's folders cannot be attached to a cloud session. Work on the Mac is done by starting a session there (`create_session` on one of its bridge environments). `~/ai-stack` exists on the Mac, so the install script has been run at least in part; which steps succeeded is unconfirmed.
- Reaching every surface goes through the claude.ai account: skills uploaded there reach chat, Cowork, cloud sessions and the Mac. Memory does not sync between surfaces, and the adviser setting and local MCP servers are per repo in the cloud.
- Robinhood needs sign-in from connector settings. 21st needs a login. LTX, Exa, Brave, Tavily and Alpha Vantage need keys.
- Yahoo provides only 60 days of 5-minute futures data. A real NQ backtest needs data they supply.
