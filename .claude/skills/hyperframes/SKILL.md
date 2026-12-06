---
name: hyperframes
description: "HeyGen HyperFrames, an open-source framework that renders HTML compositions to video. Guides for authoring compositions, the hyperframes command-line tool, its block registry, media (voice, music, captions), slideshows, converting Remotion projects, importing from Figma, reversing a reference video, and sampling a style. Use when the user asks for a video built with HyperFrames or HTML-to-video."
license: See the LICENSE file in this folder
---

# HyperFrames: video from HTML

HyperFrames itself is an npm package run with `npx hyperframes`; it is not vendored here. Only its skills folder is. Start with `guides/hyperframes/SKILL.md`, then `guides/hyperframes-cli/SKILL.md`.

This is one skill holding 9 guides. Do not load them all. Pick the guide that matches the task from the table, read that file, and follow it. Paths are relative to this skill folder.

| Guide | Use it for |
|---|---|
| `guides/figma/SKILL.md` | Bring Figma into a HyperFrames video - rendered assets, brand tokens, components, storyboard frames as reconstructed motion (frames read as states, not slides), shaders and connector-assisted motion. Use when the person asks to us |
| `guides/hyperframes/SKILL.md` | Read first to make, edit, animate or render any video with HyperFrames (HTML rendered to video), including launch films, explainers, music videos, charts, maps, vertical clips, title cards, captions and overlays. Holds the render  |
| `guides/hyperframes-cli/SKILL.md` | HyperFrames CLI - scaffold, check frames, edit timelines, preview, render, share and project history; read JSON and recover from failures. |
| `guides/hyperframes-registry/SKILL.md` | About 450 ready-made HyperFrames blocks and components installed as editable source - transitions, overlays, titles, kinetic type, captions, charts, map overlays, 3D, camera moves. Use it before hand-building any named visual (CRT |
| `guides/media-use/SKILL.md` | Get or make any media for a HyperFrames video - music, sound effects, images, icons, logos, voiceover, avatar and generated video, transcripts, cutouts, colour grades and looks - with HeyGen or free local tools, and mix placed aud |
| `guides/remotion-to-hyperframes/SKILL.md` | Bring existing video code or footage into HyperFrames and verify it frame by frame against the original - Remotion first, also Motion Canvas, Lottie, Three.js, p5.js, canvas or plain HTML/CSS animation, or renders from Manim, Afte |
| `guides/reverse-any-video/SKILL.md` | Rebuild any video file as an editable HyperFrames project - motion graphics, talking heads, live action or AI-generated footage - checked against the original frame by frame. Use to reverse, recreate, remake, replicate or copy a v |
| `guides/slideshow/SKILL.md` | Build a HyperFrames slideshow to present live - slides, fragment reveals, branching hotspots and presenter mode with speaker notes, served by `hyperframes present` - or turn an existing page into one. Use when the person wants a d |
| `guides/style-sampling/SKILL.md` | Make a new episode in a proven video style - Collage Explainer, Finance Explainer, Animated Science Explainer, 3D Brand Explainer, 3D True Crime - on the person's topic. Use for "an episode of", "in the style of", "sample this sty |

---
Source: github.com/heygen-com/hyperframes (skills folder only), Apache 2.0, commit 35eee87, copied 6 Dec 2026. The guides are unchanged under guides/; this index file was written here. The repository's Codex hooks, plugin files and the 350 MB framework source were left out. Tested here: see claude-skills-research.md.
