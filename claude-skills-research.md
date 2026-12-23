# Claude skills research: 22 Instagram posts

Researched 2 December 2026 in two passes. First from each post's caption and transcript. Then by watching: every reel was cut into a frame every two seconds, with full-resolution zooms on browser tabs, repo pages, terminals and settings screens. Star counts, licences and prices are as of that date.

## Installed in this repo

| Skill | Source | From post | How |
|---|---|---|---|
| hallmark | Nutlope/hallmark (MIT) | nick_saraev "5 plugins", confirmed on screen | project plugin |
| unslop | heydamir/unslop (CC-BY-4.0) | nick_saraev "5 plugins", confirmed on screen | project plugin |
| motionsites-web-builder | Motionsites-AI/claude-skill | drcintas "700 designs" (the video shows the MotionSites repo panel) | project plugin |
| hairline-create, hairline-adopt | lucasmarkes/hairline (MIT) | nick_saraev "5 plugins", confirmed on screen | `.claude/skills/` |
| astryx | meta/astryx (MIT) | nick_saraev "5 plugins"; the video shows astryx.atmeta.com only | `.claude/skills/`; needs `npm i -g @astryxdesign/cli` |
| 21st-cli-use, 21st-ai, 21st-ui-build, 21st-ui-explore, 21st-ui-review, 21st-design-sync, 21st-registry, 21st-video | @21st-dev/cli (MIT), setup page 21st.dev/mcp | nick_saraev "5 plugins" | `.claude/skills/`; needs the `21st` CLI and a 21st.dev sign-in |
| ltx-video | written here from docs.ltx.io | nick_saraev LTX Upscale and LTX Reframe | `.claude/skills/`; needs an LTX API key, paid per second |
| navigation-patterns | written here from the frames | kopp, ten navigations | `.claude/skills/` |
| brand-tool-builder | written here from the frames | jackwatsondesigns, branded tools | `.claude/skills/` |
| brand-guidelines-system | written here from the frames | jackwatsondesigns, Riverflow case study | `.claude/skills/` |
| ui-review-fixes | written here, expanded from the frames | gadirlabs tables and onboarding, amanbirdi app redesign | `.claude/skills/` |
| design-vocabulary | written here, expanded from the frames | anthonyalxnder, cindie.zhu, mariah, jackwatson, textura, nomadatoast, marina_uiux | `.claude/skills/` |

Notes:

- hallmark, motionsites-web-builder, 21st-ui-build and the existing design skills all trigger on "build a website". Name the one you want.
- motionsites-web-builder adds one credit line with a link to motionsites.ai in its first reply. Its example designs may not be redistributed, so it is installed from its source and not copied here.
- hallmark ships an optional script that adds a lint hook to Claude settings, and optional image generation that needs a Together API key. Neither was run.
- Third-party skills were scanned for scripts, network calls, key handling and hidden instructions. That is a scan, not a line-by-line audit.
- The skills written here paraphrase what the creators showed. They have not been tested on a real build yet.

## Needs your account or key

| Tool | Next step |
|---|---|
| 21st.dev | `npm i -g @21st-dev/cli`, then `21st login` (opens the browser). The eight skills then work. |
| LTX | Create a key in the LTX Developer Console and set `LTX_API_KEY`. Upscale costs $0.08 to $1.20 per second of video, reframe $0.10 to $0.20. |
| Designer HQ | Sign up at designerhq.app (free for one client; paid plans are Core and Studio), then Connections > Add to Claude. The video shows the creator's own agency address, `client.nonstopbrandingagency.com/api/mcp`; yours may differ. Its "brand tool skill" comes through that connection. |
| Figma | Already connected in this session. |

## Reference only

| Item | Where |
|---|---|
| Stanford CS 329Z Engineering AI Agents, Fall 2026 | cs329z.stanford.edu, with slides and video per lecture. YouTube playlist "Stanford CS329Z Engineering AI Agents, Autumn 2026" on Stanford Online, 12 videos, including the Terminal-Bench guest lecture (Alex Shaw and Ryan Marten). |
| Terminal-Bench | tbench.ai |
| Full-site prompts | getlayers.ai/layer/dantora, /forma, /lumea, /stackside, /stride (574 to 1,227 lines each; copy from the page) |
| Effect repositories with install names | in the design-vocabulary skill |
| Reference sites | Prompt Motion, Eyecandy, React Bits, MotionSites, Savee, Motionographer, Tweakit AI. Their addresses are never shown in the videos. |

## Not installed, and why

| Item | Reason |
|---|---|
| Google Harness2 (google-research/harness2) | Real, Apache-2.0. Its own README, visible in the video, lists OpenCode and Codex as executors and three research benchmarks. Claude Code is not supported, contrary to the narration. |
| Experiential Labs (experientiallabs.ai) | It works by pointing Claude Code's base URL at their gateway, so every prompt and file passes through a third party. On screen, the free tier needs card verification, and the free daily tokens cover three models only; Claude Haiku is a promotion. Not suitable for company or trading work. |
| laeshaai trading system | No repo, link or setup step is ever shown. The dashboard is named OPUSNET and is labelled "48H SESSION REPLAY", so the "$200 to $4,000" run is a replay view. The creator's own result card reads $50 to $54.20 in 4h 12m. A repo named neonpilot/opusnet-paper exists and describes itself as paper trading with simulated money and no broker connected; whether it is the one in the video is not confirmed. |

## Second batch: four reels and one article

Watched frame by frame on 2 December 2026.

| Link | Content | Outcome |
|---|---|---|
| Df9yZf8uDU_ (jackwatsondesigns) | CapCut's plugin for ChatGPT: plan, rough cut, review, then "save my style as a skill" | Not installable for Claude. It runs only in the ChatGPT desktop app; no Claude connector or MCP exists, and none is shown. The install link in the video is deliberately blurred; the page is capcut.com/tools/capcut-x-codex. |
| DgPjoZgM41_ (jackwatsondesigns) | "Gradientool", a gradient pattern generator built in Claude Code through Designer HQ | Its full control layout and the three pattern types are now in the brand-tool-builder skill. The tool is public at gradientool.com. The exact prompts are saved below. |
| DgUX7TMze9R (code.xr) | "Dashboard V60", a frosted-glass CRM dashboard demo | Nothing to install: no repo or link shown, source sent only on comment. |
| DebnVfryx_O (3d_reps) | Apple's App Store asset best-practices guide | New skill app-store-assets, written from Apple's page at developer.apple.com/app-store/asset-best-practices/ |
| callosum.com/blog/tailored-inference | Company post about splitting AI workloads across models and chips | Nothing to install: no product sign-up, API or code, and no mention of Claude. Its headline "77x cheaper" figure cannot be reproduced from the numbers on the page. |
| DgNSdTHvKuQ (nick_saraev) | Claude Code "advisor": run Sonnet as the main model with Opus as an adviser, Haiku for sub-agents | Real, and built into Claude Code: `/advisor opus`, or `"advisorModel": "opus"` in settings; sub-agents via `CLAUDE_CODE_SUBAGENT_MODEL=haiku`. Not switched on: it only saves usage if the main model is changed to Sonnet, which is the owner's choice. Experimental; Claude decides when to consult the adviser; the reel's "50%" figure is not in Anthropic's post, which reports 11.9% lower cost per task for the API tool. Docs: code.claude.com/docs/en/advisor |

Gradientool prompts, as typed in the video:

- "Use the brand tool skill to build a gradient art generator from my Gradientool mood board in Designer HQ: gradient bars with grain and soft shadows, in linear, radial and orbit layouts. Add a randomise button, sliders for everything, and PNG and MP4 export."
- "We want the bands to run diagonally too. Let them go up, across or on the diagonal."

## Third batch: one reel

Watched frame by frame on 4 December 2026.

| Link | Content | Outcome |
|---|---|---|
| Dfg2T-WNP1z (uijonah) | A red agency site, "SLICK": the cursor paints the page and a glass 3D mouse travels down it as you scroll. No voice, no tool named; the guide is sent only to people who comment "BUILD". | Identified from the on-screen copy: it is the paid kit "Slick" (LM-53) sold at lumette.ai/kits/slick, credited to Designed by Parallel, LLC, built with Vite, React, three.js and Lenis. $49 for the kit, $89 a year or $249 once for every kit (their prices). Not bought: needs the owner's yes. Two other kits, Stamen and Shoyu, are free with an account. The creator's guide could not be recovered. |
| scroll-craft (nateherkai/scroll-craft, MIT, v0.3.1) | Free skill for scroll-driven sites, found while tracing the reel. Not what the reel shows. | Installed in `.claude/skills/scroll-craft`, with `skill-zips/scroll-craft.zip`. Scanned: its only outside calls go to kie.ai for image and video generation, which is paid, needs `KIE_AI_API_KEY` and is optional. It changes no Claude settings. Its setup check passes here. Used on 4 December 2026 to build two versions of an AL Agency site in `scrollcraft/builds/`: both pass its scroll check (no dead scroll, text contrast clear) on desktop, phone size and reduced motion in headless Chromium. Not tested on a real phone, Safari or Firefox. |
| DgfyAgdMt_f (bachynskyi_ui) | Five 3D website hero concepts (Futura.ai, Feel Box, Omni Vision, j33, Fly Duck). Music only; the Figma and Blender logos are on screen. | Tools are Figma (connected) and Blender (free; added to `install-mac.sh`, with the Blender connector already in the script). The project files are sent only by DM to people who comment "NEED": not recoverable from here. |
| Dfpu521PAj- (rupture.branding) | A 76-second case study by Rupture, a branding studio, for a luxury brand called Corso. Told in fast kinetic type on white, black and red. | Nothing to install: no tool, repo or link is shown, and the studio is selling its service. What it shows is a method: strategy first, a positioning line with three rules ("no excess, no ostentation, nothing generic"), a name with a story (Corso, the main avenue, Vienna to Milan), a hand-drawn symbol from that story (a C shaped like the road), and a texture taken from the city map (Milan's rings) used on packaging, labels and the store. Their claims about the client and the previous agency are theirs and not checked. |
| DgA1lE8xWcG, DgDMDuVxATH, DgF9JR-RDdB, DgNmTzKSNAB (charles.unemployed) | Four short reels on accent colour for landing pages. Each shows a two-colour page, then adds one accent to the main subject. Rules stated: 60 percent background, 30 percent secondary, 10 percent accent; pick the accent straight across the colour wheel; or take it from the product itself (the paint, the fabric, the light). | Nothing to install: the "skill" is sent only to people who comment "accent", so it could not be recovered. The rules were applied directly to the AL Agency site (v12 and v13 in `scrollcraft/builds/`), with the colour split measured from screenshots. |
| DgiD1iNBJR2 (nick_saraev) | "Craft Anything": point it at a website, app or game and a coding agent rebuilds its own version, then compares the two and keeps fixing. | Real: github.com/storytold/craft-anything, by the ArtCraft team, MIT or Apache-2.0, written in Rust. 48,567 stars on 4 Dec 2026, repository created 31 Oct 2026, so about five weeks, not the "3 weeks" in the caption. It is a desktop app with a command-line tool and its own tool server, not a Claude skill: it runs the Claude Code already on the computer. Added to the stack on request: its own skill is in `.claude/skills/craft-anything` with `skill-zips/craft-anything.zip`, and `install-mac.sh` installs the command-line tool (v0.6.1) and registers its tool server with Claude Code on the Mac. Its own installer was not run because it edits other apps' config files. Tested in the cloud: the Linux build's checksum matched and `--version`, `doctor`, `commands` and `setup --dry-run` ran; no study or rebuild was run. Its page also lists a Craft App Suite of 15 more free apps from the same team (PhotoCraft, VectorCraft, FilmCraft, LightCraft, PdfCraft, EffectCraft, DesignCraft, FigCraft, WordCraft, SoundCraft, DeckCraft, CADCraft, GridCraft, TextureCraft, MaterialCraft) plus SolidCraft by Tangency Labs: recorded here and named in the install script, not installed and not tested. Read, not run: its default "Clean room" mode works only from what a visitor can see; "Deep" mode reads the original's code. The claim that the team "rebuilt all of Adobe and Microsoft's apps" is the creator's and was not checked. Copying someone else's site, app or game can infringe copyright or trademarks whatever the tool calls its mode. |
| DggL9gwqxbW (kopp) | "7 hero sections that don't feel like AI slop": seven reference sites for a website's opening screen. 1 animated logo reveal (Telha Clarke), 2 minimal hero reveal (ICOMAT), 3 bold typography reveal (Better Off Studio), 4 shrinking hero (Lassie), 5 expanding hero reveal (CoMinVi), 6 abstract video hero (Orchid), 7 circular hero reveal (United Carriers). | Nothing to download: these are other studios' live sites, shown as references, not tools or repos. The links are sent only by DM after commenting "HERO", so they were not recovered; the seven names come from the caption and the frames. Applied the pattern of number 1, not any site's design, to the AL Agency website as v20 (`scrollcraft/builds/al-agency-v20`): the AL logo's four strokes slide into place on a navy screen, "Marketing Agency" fades in, then the screen lifts to show the hero. About 2.8 seconds, CSS only, skipped for visitors who ask for reduced motion. Tested in headless Chromium at desktop and phone sizes: no errors, no sideways scroll, intro removed after it plays. Not tested on a real phone. On request the intro was later changed (v26) to the pattern of number 5, the expanding hero reveal: peak lines draw, the logo assembles, a counter runs to 100, then a small window opens onto the hero and grows to fill the screen, with the hero text holding its own entrance until the window opens. Tested the same way. |
| DgmAV-zuJoM (muhammadalim_s) | "Day 1 of turning every website into prompts and code", Bundle Series 1: ten single-file web pages. Liquid Distortion, Record Wall, Particle Morph, Dot Matrix Reveal, Floral Scramble, Rift Transition, Grid Collage, Warped Grid, Book Flip, Walkthrough Zoom. | Nothing downloadable: the prompts, image prompts, code and zip are sent only by DM after commenting "SOURCE", and a web search found no public copy. The claim that each is one HTML file with no framework is the creator's and was not checked. What could be recovered was read from the video frames: each demo and the first screen of each build prompt (technique, fonts, image list). That is recorded as a design library in `.claude/skills/design-vocabulary/site-patterns.md`, together with the seven opening sequences from the reel above, and the skill now points to it. None of the ten was rebuilt or tested. |
| DgNd6ydkU1I (razvanpb, carousel of 13 slides, 26 Nov 2026) | "10 GitHub repos you need" to edit video with Claude: HyperFrames, kajisho5/ffmpeg-skill, Whisper, yt-dlp, claude-shorts, ghost-editor, iart-ai/motion-skills, awesome-claude-video-skills, cloudai-x/threejs-skills, MotionClone. The last slides sell a "free training" by DM ("comment AI") with a per-view earnings table. | Nothing new: all ten are in the 15-repository list processed on 6 Dec 2026 (row below), so each is already installed, scheduled for the Mac, or declined with a reason there. The star counts on these slides differ from the other post's for the same repositories (ghost-editor 75 here against 682 there, claude-shorts 350 against 462, ffmpeg-skill 5.2k against about 9.5k), so neither set was treated as fact. The earnings table ($5 per 1,000 views up to $50,000 per 10 million) and "6 figures a year" are the creator's claims and were not checked. The DM training was not requested. |
| Screenshot, 6 Dec 2026 ("Turn Claude into a /Video Editor: 15 free GitHub repos") | A list of 15 repositories; the poster sends the links only to people who comment "VIDEO EDITOR". | All 15 were found from the names in the image and downloaded to a scratch folder for scanning. Two names in the image were misspelt: the real ones are `ychoi-kr/claude-ffmpeg-skill` and `Impertio-Studio/Three.js-Claude-Skill-Package`. Nothing was installed and no repository's installer was run. `tools/download-video-repos.sh` re-downloads all 15 (about 720 MB, of which hyperframes is 350 MB) and `install-mac.sh` calls it. Found: yt-dlp (public domain, downloader), openai/whisper (MIT, speech to text), kajisho5/ffmpeg-skill (MIT, 19 skills; its own repo settings enable six third-party plugins, which matters only if you open that repo as a project), ychoi-kr/claude-ffmpeg-skill (MIT, one skill), kurbaitaev/ghost-editor (MIT, edits raw recordings), agricidaniel/claude-shorts (MIT, long video to vertical clips with Remotion), cloudai-x/threejs-skills (MIT, 13 three.js skills), Impertio-Studio/Three.js-Claude-Skill-Package (MIT, 24 skills), iart-ai/motion-skills (MIT), Barty-Bart/motion-graphics (MIT, 6 skills), mattypark/Motion-graphics-skill (NO licence; see the Director reel above), LPengYang/MotionClone and Bujiazi/MotionClone (the same research code twice, NO licence, last changed June 2025; it is a video-generation research method that needs a GPU, not a Claude skill), heygen-com/hyperframes (Apache 2.0, 29 skills), zhuyansen/awesome-claude-video-skills (CC0 list of 623 repos). The star counts in the image are the poster's and were not checked. Later the same day, on request ("install all of them"): nine licensed repositories were installed as grouped skills in `.claude/skills` (ffmpeg-skill, ffmpeg-usage, ghost-editor, shorts, threejs-r186, threejs-r160-pack, video-explainers, hyperframes, iart-motion-skills), each with a source and test note and an upload zip. Tested in a cloud session: ffmpeg-skill passed its own check (94 capabilities, none required missing) and made one real cut of a generated clip; `npx hyperframes --version` answered 0.10.15; yt-dlp installed and answered 2026.12.06. Not run: ghost-editor, shorts, video-explainers, the three.js guides, any HyperFrames render, whisper. yt-dlp and whisper are tools, installed by `install-mac.sh`. mattypark/Motion-graphics-skill has no licence, so it is not stored in this public repository; `install-mac.sh` copies it from its own download onto the Mac only. MotionClone (both copies) was not installed: it is GPU research code, not a skill, and has no licence. The awesome list is a reading list and was not installed. |
| DfK9uklOWJ_ (textura.eu) | "How I build websites like these in 5 minutes with Claude": the Getlayers library of website and 3D-scene prompts, plus an Obsidian vault that "trains your agent". The caption argues that 3D heroes should be recomposed for phones, not shrunk. | Same studio as reel DgIzvLpkVAE. Getlayers is a paid product: a curated set of layers is free; plans listed on 6 Dec 2026 are $139, $199 and $249 lifetime (the last shown as reduced from $499). Nothing bought. The premium layer in the video (AI Studio) and "source code" need a paid plan. Two free public repositories exist: `textura-agency/ai-design-vault` and `textura-agency/next16-claude-starter`, both public domain. The vault was scanned (scripts make no network calls) and saved as `kits/textura-ai-design-vault.zip`, NOT installed, because it adds three hooks and pre-approved commands to Claude settings. Getlayers and the phone principle are recorded in the website design library (`site-patterns.md`). "5 minutes" and "production-ready" are the creator's claims and were not reproduced. |
| DgmFtFSAtQf (t1mline) | A "Director" skill file for Claude Code: breaks down the style of a reference video, writes the story and voiceover script, animates every scene in code in 2D and 3D, adds captions and sound design, and renders the final video. | Only the caption could be read: Instagram marks the reel as restricted, so the video and transcript were not available and no frames were read. The skill is DM-only ("comment Director", and the creator says his automation checks that you follow him). Not recovered. The closest public skill is github.com/mattypark/Motion-graphics-skill ("Motion Video Director", by Miftahul Islam Efaz, a different creator), which describes the same workflow. Scanned on 6 Dec 2026 and NOT installed: it has no licence file, so there is no permission to copy it into this repository; its instructions tell the agent to add MCP servers to the agent config itself, collect API keys in a .env file, install about a gigabyte of models, and browse the web to download assets; and it overlaps with the `motion` skill already installed. "No editor, no team" is the creator's claim and was not reproduced. |
| DfphRvFBx54 (charles.unemployed) | Twenty interface and motion "laws" shown one by one: the twelve animation principles adapted to UI (squash and stretch, anticipation, staging, pose to pose, follow through, slow in and out, arcs, secondary action, timing under 300ms, exaggeration, solid drawing, appeal) plus Fitts, bigger hit areas, Hick, Miller, Doherty (400ms), Postel, Jakob, and frequency of use. | His own skill is DM-only ("comment MOTION") and was not recovered. He credits Raphael Salaja's userinterface.wiki, which publishes its own skill openly: github.com/raphaelsalaja/userinterface-wiki, MIT, 152 rules in 12 categories as markdown, no scripts. Scanned and installed as `.claude/skills/userinterface-wiki` (commit 256a954) with `skill-zips/userinterface-wiki.zip`. It covers the same laws and more. Tested: loaded and read; not yet used on a real review. |
| DgcgsbeKijb (coachspitz.ai) | "Skill of the Week": a Claude skill that turns one sentence and a logo into a numbered storyboard, then builds the motion graphic as code and renders 4K on your own machine, with no image or video model. | His copy is DM-only ("comment SPITZ") and was not recovered. A public skill matches the description closely: github.com/risingjerry/motion-skill, MIT, v0.2.0 (numbered storyboard, HTML frame-by-frame render, 4K, music and sound effects). Whether it is the same skill he sends is not confirmed. Scanned: local scripts that call ffmpeg, a browser, Blender and (on a Mac) Swift; no network calls, no settings changes; needs playwright-core, numpy, Pillow and opencv. Installed as `.claude/skills/motion` (commit b8c83f3) with `skill-zips/motion.zip`; its instructions are in Chinese, so only the description line was rewritten in English. Tested: the bundled example rendered to a 10 second 1920x1080 video in a cloud session. Not tested: 4K, the sound mix, Blender, the Mac-only cut-out step. "Premium" and "studio quality" are the creator's words. |
| Dd9NE1NsSMc (astapable) | A designer's motion video made with Claude Opus from three prompts: brief it from his website, rewrite the headlines into one story, then slow the transitions. | Nothing to install. The three prompts are in the caption and are saved, generalised, as `prompts/motion-video-three-prompts.md`. His result was not reproduced. |
| DgkrRSDsjKO (mila_miru_) | A personal "brand system kit" for Claude: brand file, 200+ carousel designs made in Figma, 100+ reel styles, a six-role marketing chat, a link-in-bio page, deck templates and a motion library that turns a PDF into an interactive site. | DM-only ("comment SYSTEM"); not recovered and no public copy found. Nothing installed. The counts are hers and were not checked. The idea is the useful part and this stack already does most of it for Estithmar and AL Agency: brand skills, deck templates, the scroll-craft site builder. What it adds as an idea: saving your own carousel and reel styles as examples for Claude to follow. |
| jiro.build | Paid prompt library the same creator shows in another video (their price: $139 lifetime on sale) | Not installed. |

## Skill test results

Each skill was used on a real build for a made-up brand (Kestrel) and checked in a browser. Builds and screenshots are in `skills-test/`.

| Skill | Result | Use it for | Main catch |
|---|---|---|---|
| unslop | Works | Fixing an existing AI-looking page | Steers to one house look; removes claims it cannot verify |
| hairline-create, hairline-adopt | Work | A pointer-reactive line figure | Plainer than the bundled examples; adopt is a thin wrapper |
| motionsites-web-builder | Works | Landing pages | Good, not award-level; layout comes from its reference |
| hallmark | Works | Brand-new projects only | Ignores an existing brand unless told "custom" or given a design.md |
| astryx | Works | App screens | Beta; heavy install; writes a skill and cache to the home folder |
| navigation-patterns | Works (all 10 built) | Site menus | Chromium only; Safari, Firefox and touch untested |
| ui-review-fixes | Works for tables and home screens | Tables, dashboards | Onboarding rules unbuilt |
| brand-tool-builder | Works | Client asset generators | First defaults needed tuning |
| brand-guidelines-system | Works | Brand books | Ratio rules need a minimum size |
| design-vocabulary | Partly | Naming and adding effects | Only liquid glass tried; it needs a busy background |
| ltx-video | Endpoints confirmed | Upscale, reframe | No paid job run; needs a key |
| 21st skills | Not testable | UI components | Needs a 21st.dev sign-in |
| app-store-assets | Not tested | App Store listings | Written from Apple's page |

## Post by post

| Post | Account | Content | Outcome |
|---|---|---|---|
| Deua8tgMcol | jackwatsondesigns | Agency site rebuilt from a full Figma file; Blender for the 3D logo | workflow in design-vocabulary; no prompt or tool beyond Figma and Blender is shown |
| DfhkZ1ihlMj | jackwatsondesigns | Brand tool built through Designer HQ | brand-tool-builder; connection needs account |
| DeRQvTjMPUL | jackwatsondesigns | Riverflow brand identity case study | brand-guidelines-system |
| DcxV37-CJOC | cindie.zhu | Four design repos and how to point Claude at them | design-vocabulary |
| DgXwbgDIaEp | tohidgolkar | Designer showreel | nothing to install |
| DgIzvLpkVAE | textura.us | Five full-site prompts on getlayers.ai | links saved above |
| Dgaq3iwtqjN | amanbirdi | Vitality app redesign | ui-review-fixes |
| DgWA7D3uQ9E | laeshaai | Automated trading system | not installed |
| De4EwvahdMl | itsmariahbrunner | Six reference sites | design-vocabulary |
| DgX9B82udcj | gadirlabs | Fixing generated tables | ui-review-fixes |
| DgX7LReu6JN | gadirlabs | Fixing onboarding screens | ui-review-fixes |
| DgbTe9aIbU8 | kopp | Ten navigation patterns | navigation-patterns |
| Df76BMXMkQX | anthonyalxnder | Real names of design trends | design-vocabulary |
| Ddj4YmwsnQn | marina_uiux | Portfolio recap | two techniques noted in design-vocabulary |
| DgXun4MvJmQ | nick_saraev | Google Harness2 | not installed |
| DgIMkpDpcg9 | nomadatoast | Tweakit AI components | reference |
| DgXu7ypyADn | drcintas | 700 website designs as a skill | motionsites-web-builder |
| Dgc2pEQAIr2 | nick_saraev | Five design plugins | all five installed |
| Dgb8TzBvQtt | nick_saraev | Free API keys site | not installed |
| DgZZmoWBEUT | nick_saraev | LTX Reframe | ltx-video |
| DgWycI5PJTO | nick_saraev | LTX Upscale | ltx-video |
| DgVLHffPwPU | nick_saraev | Stanford agents course | reference |
| image of 10 repos, 7 Dec 2026 | unknown ("You need these 10 repos") | ponytail, hallmark, last30days-skill, humanizer, impeccable, rea, graphify, taste-skill, Scrapling, diagram-design | see "Fourth batch" below |
| YouTube short EvAFN-d-6eg | Andrew Bishop | Four prompting habits attributed to Karpathy | saved as `prompts/karpathy-four-prompting-tips.md`; nothing to install |
| Dgo1wY4h8W9 | nick_saraev | "20 GitHub repos to turn Claude Code into a full design studio" | four of the five named were added; the full list is DM-only (comment "DESIGN") |
| Dgk_TC4S8-g | nick_saraev | Unlimited SVG: Baidu model that redraws an image as an editable, layered SVG | Verified, not installed. Code github.com/baidu/Unlimited-SVG (MIT), model huggingface.co/baidu/Unlimited-SVG (MIT, one 6.7 GB file). Its scripts need an NVIDIA GPU (they call CUDA), so they do not run as written on a Mac or in this cloud session. A free browser demo exists as a Hugging Face Space (akhaliq/Unlimited-SVG): public service, so no Estithmar or client-confidential images. "Tiny, runs on your own computer" and "works on floor plans and CAD" are the creator's and Baidu's claims; not reproduced here. The link was readable from the video frames, so the "comment SVG" DM was not needed. |
| DgqbSwStOOW | therenderatelier | Motion graphics with Claude Code in four prompts: Remotion or HyperFrames, how to brief it, and the free "reanimate" skill | `reanimate` installed (github.com/NiazMorshed2007/reanimate, MIT; named on screen as "by Niaz Morshed"). HyperFrames is already here as the `hyperframes` pack. Remotion is not installed as a skill: its tool is free for individuals and small teams but needs a paid company licence above that, so check before using it for client work. The briefing method (say the words, the length, the colours, how each word enters and how fast; ask for a mood board and two directions first) is saved in `prompts/motion-video-three-prompts.md`. The "full guide" is DM-only (comment "MOTION") and was not recovered. |
| DgrjJ6nNdB2 | unknown | unknown | Not processed: on 11 Dec 2026 Instagram returned "post does not exist" (deleted, private or a mistyped link). Ask for the link again or a screenshot. |
| Dep0wuhvizo | riverisbuilding | OpenFilm: a free, MIT-licensed tool that lets a coding agent make and edit videos, with a timeline editor | `openfilm` skill installed (github.com/openfilm/openfilm; one skill file that runs `npx -y openfilm@latest`). The command responds here; no film made. A desktop app for macOS and Windows is at openfilm.dev: not downloaded. "It made this video" is the creator's claim, not reproduced. |
| DgzF2HQTq4C | muhammadalim_s | Twelve "liquid glass" interface components with real WebGL refraction | Added to the website design library as section E of `.claude/skills/design-vocabulary/site-patterns.md` (names, behaviour and build notes read from the frames). The code is DM-only (follow and comment "CRYSTAL") and was not recovered. "16 KB, 60 fps, zero frameworks" are the creator's figures. Nothing built or tested. |
| DgJsZRpztOv | muhammadalim_s | "20 AI tells" on a website and six steps to an editorial hero | Added to the website design library as section F of `.claude/skills/design-vocabulary/site-patterns.md`: 19 of the 20 signs recovered from the narration and frames, plus the six steps. The full checklist and prompts are DM-only (comment "PREMIUM"). The "$10,000 hero" figure is the creator's. Nothing built or tested. |
| Dgx96-qtZ6I | edouardtheginger | "Seven rules" for running AI agents, attributed to Garry Tan of Y Combinator | See the table "Seven rules reel" below. `eval-loop` installed; four other items recorded and left out. |
| Dgvvi5Txj8U | jens.heitmann | "Four horsemen" of coding with agents: gstack, pstack, Matt Pocock's skills, Karpathy's LLM Wiki | See "Four horsemen reel" below. Two installed as packs, two saved for the Mac. |
| Dglm5uwC1U7 | biswash.ai | A weekly "improve system" command that reads past Claude Code sessions and proposes skills, from the BuildPartner.ai plugin | Not installed. See "Four horsemen reel" below, last row. |
| Dg2XkzAzVqL | code.xr | "Sidebar V11": an app sidebar that expands from an icon pill, with the selected row joined to a white rail | Added to the design library as section G of `.claude/skills/design-vocabulary/site-patterns.md`, described from the frames. The code is DM-only (comment "Code") and was not recovered. Nothing built or tested. |
| DfhuN7yAX8P | rpn | "Eight free skills that make Claude Code design like a senior designer" | See "Eight design skills reel" below. Four installed, one already here, two set to download on the Mac, one left out. All links were in the caption. |
| Dg7kVGohINU | nocode.joshua | "Five new Claude skills": Antialgorithm, AI Studio by Scrolltide, Visualize, Claude Shorts, Sprite Stacking | See "Five new skills reel" below. All five installed, two of them in part. |
| Dg2Sg5xRMAW | janm_ux (Synthesia is tagged) | "Syren", a new tool inside Synthesia that makes a short brand motion video from a prompt and a website link, with editable layers and a share link | Not a skill and nothing to install. Synthesia is a paid video service; the reel shows a "Basic" workspace, and its price was not checked. The reel reads as a promotion for Synthesia. The full prompt and "free credits" are DM-only (comment "Motion"); the part visible on screen is saved in `prompts/motion-video-three-prompts.md`. A line on screen says Synthesia can also be used from Claude through a Synthesia MCP connector: not connected here, not tested. A client or Estithmar website link sent to it goes to an outside service. |
| DhA0o9gxkxG | theglidestudio | Why one two-second wait feels twice as fast as another: start at once, ease out, fill while moving | A principle, nothing to install. Added to section D (principles) of `.claude/skills/design-vocabulary/site-patterns.md`. |
| DhG_wOwMkXc | griffinwooldridge1 | Taste Skill 2.6 (Leonxlnx): art direction for AI-built sites, a browser self-check at five widths, and a new "Taste Copywriting" skill | The repository is public (github.com/Leonxlnx/taste-skill, MIT), so the "comment TASTE" DM was not needed. `taste-copywriting` installed (8 KB). The main skill is now about 122 MB in release 2.6.0, so it is not stored here; `install-mac.sh` already downloads the latest copy to the Mac, and the claude.ai account has an earlier version as `design-taste-frontend`. "About 130k stars" is the creator's figure. |
| liquidglass.onemorethink.dev (name given by the owner, 20 Dec 2026) | bilalgursen | Liquid Glass UI: open-source React components drawn in WebGL2 with real refraction | Installed as `liquid-glass`: the repository's own skill, plus a copy of the component source (38 files) and `llms.txt`. Source github.com/bilalgursen/liquid-glass, MIT, version 3.4 beta. Needs React 19, Tailwind v4 and two beta packages. Not rendered or tested. |
| DhKKeycz8wB | aidendjohnston | Opinion piece: with newer models, long prompts and large memory files matter less than hard checks and agents supervising agents | Nothing to install. He cites an Anthropic article "on Claude.dev" and figures (people caught 14% of dangerous commands, auto mode 89%; "$8,000 of usage in a day"). One search did not find the article, so the article and the figures are unverified and are his claims. The practical idea is noted in `prompts/taste-from-examples.md` under "Related". |
| DhLVfLgKgYz | joshuablatch | Teaching an AI your taste from examples: mark designs love or pass, let it propose rules with the examples each came from, approve each rule before it is saved | Nothing to install. His app "GoodEye" is his own product (link in his bio, price not checked) and his prompts are DM-only (comment "PROMPT"). The method needs no app and is saved as `prompts/taste-from-examples.md`. Not tried here. |

## Fourth batch: ten repos, one short, one reel (7 Dec 2026)

Every repository was cloned and its skill folder scanned for installers, settings changes, tracking and credential reads before copying. Only skill folders were copied. No hooks, plugins or installers were run.

| Repository | Licence | Outcome |
|---|---|---|
| DietrichGebert/ponytail | MIT | Installed as `ponytail`, with its five companion skills as guides. Hooks and status line left out. Savings figures in its README are the author's. |
| nutlope/hallmark | MIT | Already installed. The repository copy (v2.0.0) differs only by two header lines. |
| mvanhorn/last30days-skill | MIT | Installed as `last30days` without media samples. It can read browser cookies and the Keychain with consent, and several sources need paid keys. Cautions are written into the skill. |
| blader/humanizer | MIT | Not added: the claude.ai account already has a `humanizer` skill. |
| pbakaus/impeccable | Apache 2.0 | Installed as `impeccable` (v4.13.1) from `plugin/skills/impeccable`. Its `hooks on` command edits Claude settings and was not run. |
| morluto/rea (listed as "norluto/rea") | MIT | Installed as `reverse-engineer-anything` (skill folder only; the full repository is about 200 MB). Overlaps with `craft-anything`. |
| Graphify-Labs/graphify | Apache 2.0 | Installed as `graphify` (skill folder only). Hooks left out. The Mac already had a graphify skill, which the installer now backs up before copying. |
| senlindesign/taste-skill | none | Not stored here because it has no licence and this repository is public. `install-mac.sh` downloads it onto the Mac only. |
| D4Vinci/Scrapling | BSD-3 | Installed as `scrapling-official`. Library not installed. |
| cathrynlavery/diagram-design | MIT | Installed as `diagram-design`. |
| anthropics/skills (frontend-design) | Apache 2.0 | Installed as `frontend-design`. |
| nextlevelbuilder/ui-ux-pro-max-skill | MIT | Installed as `ui-ux-pro-max` (main skill only; six sibling skills left out). One style search run successfully. The "152K stars" in the reel is the creator's figure. |
| google-labs-code/stitch-skills | Apache 2.0 | Installed as one pack, `stitch-skills`, 16 guides. Needs the Stitch MCP server. |
| vercel-labs/agent-browser | Apache 2.0 | Installed as `agent-browser` (one file). Tool not installed. |
| Astryx | | Already installed. |

Not recovered from the reel: the unnamed repositories for cloning a site's design, UI components and cursor animations. They are sent by DM only.

Test status: files copied and every skill header parsed. Only the `ui-ux-pro-max` search script was run. Nothing else in this batch has been used on real work.

## Seven rules reel (Dgx96-qtZ6I, 11 Dec 2026)

Repository names were read from the browser bars in the frames. The attribution of the seven rules to Garry Tan, "it's how YC decides who gets funded" and "doubles your chance of an interview" are the creator's claims and were not checked. The "full setup" is DM-only (comment "ginger").

| Rule | What the reel names | Outcome |
|---|---|---|
| 1 Prompting | github.com/edouard38000/expectation, a skill based on Felix Rieseberg's "depth" prompt | No licence, so not stored in this public repository. `install-mac.sh` downloads it onto the Mac only. The idea is saved in `prompts/expert-depth-questions.md`. |
| 2 Skills | github.com/garrytan/gbrain, `skills/skillify` (MIT) | Not installed: it is written for the gbrain system (43 references to it in 661 lines) and does not stand alone. The account already has `skill-creator`. |
| 3 Eval loops | github.com/edouard38000/eval-loop (MIT) | Installed as `eval-loop`. Not run. |
| 4 Taste and agency | Paul Graham's book "Hackers & Painters"; the article "High Agency in 30 Minutes" (highagency.com) | Reading, nothing to install. |
| 5 Orchestration | github.com/awslabs/cli-agent-orchestrator (Apache 2.0, about 119 MB) | Not installed: a supervisor that runs several command-line agents in terminal panes. Claude Code here already has subagents and workflows. Fetch it if needed. |
| 6 Multiple subscriptions | github.com/router-for-me/CLIProxyAPI | Not installed and not recommended: it pools several paid subscriptions behind a proxy. The reel itself shows an issue titled "claude code subscription banned". It risks the owner's Claude account and routes prompts through a third-party gateway, which hard rule 5 forbids. |
| 7 "Paxel" | A site that reads uploaded Claude, Codex and Cursor sessions and suggests improvements | Not used: it means uploading whole session transcripts to an outside service. Sessions here contain Estithmar and client material. |

## Four horsemen reel (Dgvvi5Txj8U) and the BuildPartner reel (Dglm5uwC1U7), 11 Dec 2026

"Close to a million stars between them" and "what the top engineers use" are the creator's claims. All four are tools for software engineering, not for decks, films or sites.

| Item | Source and licence | Outcome |
|---|---|---|
| gstack (Garry Tan) | github.com/garrytan/gstack, MIT, about 148 MB, 75 skills plus its own browser tooling | Not installed here: too large for this repository and it would add 75 entries to a skill list that is already over budget. `install-mac.sh` downloads it to `~/ai-stack/engineering-repos` without running its installer. Its README says telemetry is off unless you opt in, but an update check and second-model reviews are on by default. |
| pstack (Lauren Tan, Cursor) | github.com/cursor/plugins, folder `pstack`, MIT | Installed as one pack, `pstack`, 60 guides. Written for Cursor. Not run. |
| Matt Pocock's skills | github.com/mattpocock/skills, MIT | Installed as one pack, `mattpocock-skills`, 31 guides (the `in-progress` and `deprecated` folders left out). Not run. |
| Karpathy's LLM Wiki | gist.github.com/karpathy/442a6bf555914893e9891c11519de94f, no licence stated | An idea document, not a repository (the reel calls it "AStack"). Not stored here because it has no licence; `install-mac.sh` downloads it onto the Mac. A summary in this workspace's own words is in `prompts/llm-wiki-pattern.md`. |
| BuildPartner.ai plugin | github.com/austinmarchese/buildpartner-plugin, no licence file | Not installed. It installs hooks that run at session boundaries, sends usage to buildpartner.ai, links the machine to an account there, updates itself, and its improve command edits `CLAUDE.md` and `.claude/settings.json`. Sessions here hold Estithmar and client material. The useful idea (review past sessions weekly, list repeated corrections, turn them into skills) can be done locally without it. |

## Eight design skills reel (DfhuN7yAX8P, 13 Dec 2026)

"Created by world class designers" and "design like a senior level designer" are the creator's words. Nothing below has been run on real work.

| # | Item | Source and licence | Outcome |
|---|---|---|---|
| 1 | Stageshow (Benji Taylor): animated product demos and bento grids | github.com/benjitaylor/skills, folder `stageshow`; no licence file | Not stored here because it has no licence. `install-mac.sh` downloads it onto the Mac only. |
| 2 | Impeccable | github.com/pbakaus/impeccable, Apache 2.0 | Already installed on 7 Dec 2026. |
| 3 | Dimensional Drawing | github.com/enesozturk/dimensional-drawing, MIT | Installed as `dimensional-drawing`, with its motion variant as a guide. |
| 4 | Oil UI | github.com/oil-oil/oil-ui, MIT | Installed as `oil-ui`. Its body is in Chinese. Its optional update check contacts ui.oiloil.org and is not to be run here. |
| 5 | Emil Kowalski's skills | github.com/emilkowalski/skills, MIT | Installed as one pack, `emil-kowalski-skills`, 22 guides. |
| 6 | Taste Skill | github.com/Leonxlnx/taste-skill, MIT, version 2.5.1, skill folder about 40 MB | Not installed here: the claude.ai account already has `design-taste-frontend` from the same author (an earlier version), and the new folder is too large for this repository. `install-mac.sh` downloads it. To update the account copy, upload the newer skill on claude.ai. |
| 7 | Brand Identity | github.com/fatihaydost/brand-identity-skill, MIT | Installed as `brand-identity`. Scoped away from Estithmar. |
| 8 | Awwwards MCP | github.com/INSANE0777/Awwwards-mcp, MIT, about 335 MB | Not installed. Beyond pulling references, its own description says it measures a site and "recreates the page section by section" as a runnable project. Using references is fine; rebuilding someone else's site is not something to do for client work. It can be added later for reference search only. |

## Five new skills reel (Dg7kVGohINU, 16 Dec 2026)

Repository names were read from the frames and each one cloned successfully. Star counts shown in the reel are the creator's figures. Nothing below has been run.

| # | Item | Source and licence | Outcome |
|---|---|---|---|
| 1 | Antialgorithm | github.com/mankidev/antialgorithm, MIT | Installed as `antialgorithm` (images and docs left out). |
| 2 | AI Studio by Scrolltide | github.com/scrolltide/ai-studio-skill; the skill is MIT, the nine library builds are all rights reserved (use allowed for own and client sites, redistribution not allowed) | Installed as `scrolltide-ai-studio` without the nine library builds, because this repository is public. `install-mac.sh` downloads the full skill onto the Mac. |
| 3 | Visualize | github.com/Aaryan1524/Visualize, MIT, about 139 MB | Installed as `visualize` (skill, references, scripts, runtime source; examples and gallery left out). Narration uses the free Kokoro voice model on the local machine. |
| 4 | Claude Shorts | github.com/fahniazz/claude-shorts-skills, MIT, four skills | Installed as `cartoon-3d-short`, with `captions` as a guide. The two Minecraft skills were left out (Indonesian, and built on Mojang's look and assets). Uses Remotion (paid company licence above a small team) and has an ElevenLabs voice script (paid). |
| 5 | Sprite Stacking | github.com/danielwh2/sprite-stacking, MIT | Installed as `sprite-stacking`. |

