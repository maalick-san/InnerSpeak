---
name: video-explainers
description: "Six video-editing guides for Claude Code: three explainer-video styles (default, engaging, high-energy), motion b-roll drawn in code for talking-head videos, object separation, and sound effects. Use when the user wants an explainer video, b-roll over a talking head, a cut-out subject, or sound effects added to a video."
license: See the LICENSE file in this folder
---

# Video explainer and b-roll guides

Each guide does one job. The b-roll guide has a setup script that installs numpy and Playwright with Chromium; it was read, not run.

This is one skill holding 6 guides. Do not load them all. Pick the guide that matches the task from the table, read that file, and follow it. Paths are relative to this skill folder.

| Guide | Use it for |
|---|---|
| `guides/explainer-default/SKILL.md` | Make a clean 45–90 second product demo video for any software product, rendered from code to MP4 with music. Airy light canvas, short centred lines the camera pushes into, the product's own UI rebuilt and shown up close as it is u |
| `guides/explainer-engaging/SKILL.md` | Make a 10–30 second continuous-shot explainer for any product, rendered from code to MP4 with sound. One hero element (a ball, a cursor, a file, a message) travels through the product's workflow laid out as stations on one big can |
| `guides/explainer-high-energy/SKILL.md` | Make a 12–20 second high-energy motion-graphics promo for any product, rendered from code to MP4 with synthesised music. Fast beat-locked scene changes, kinetic typography, a shape that carries across every transition, a HUD frame |
| `guides/motion-broll/SKILL.md` | Turn a talking-head video and its transcript into motion-graphic B-roll timed to the speaker's words, in a continuous one-shape style (one element that morphs and never cuts, driven by a cursor, spring motion). Use when someone gi |
| `guides/object-separation/SKILL.md` | Separate a person, product or hand from the background in a video, on the user's own computer with SAM 2. Scans the machine first to pick the right model size, then outputs the same video with the separated subject highlighted in  |
| `guides/sound-effects/SKILL.md` | Add a measured sound pass to a motion-graphics video made with Claude Code (HyperFrames, Remotion, GSAP, Claude Motion or the motion-broll skill). Builds a cue list, checks the music's beat grid against the kick drums, lands cuts  |

---
Source: github.com/Barty-Bart/motion-graphics, MIT, commit 3d83d98, copied 6 Dec 2026. The 6 guides are unchanged under guides/ (the 25 MB docs folder was left out); this index file was written here. Tested: loaded and read, not run.
