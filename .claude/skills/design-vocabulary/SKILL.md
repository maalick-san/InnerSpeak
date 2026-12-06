---
name: design-vocabulary
description: The correct names for visual styles and web effects, the open-source libraries that implement them with starter prompts, and where to find references. Use when the user describes a look loosely ("glassy", "text with icons", "liquid metal logo", "moving gradient"), wants an effect from a GitHub repo added to a site, or wants a web or motion design briefed precisely. For menus, use the navigation-patterns skill.
---

# Design vocabulary

A vague brief gets the average result. Translate what the user describes into its real name, confirm it in one line, then build from the named pattern or library.

## Style names

| The user says | It is called | Notes |
|---|---|---|
| text with little icons or pictures in it | Rebus typography | small inline photos or icons replace or sit between words in a bold headline |
| glassy, frosted panels | Glassmorphism | blur plus translucency; Apple's refracting variant is Liquid Glass |
| ribbed glass that bends what is behind it | Fluted (reeded) glass | add "fractal distortion" to the brief for this effect |
| pixel or blocky lettering | Modular typeface | letters built from a repeated grid unit |
| chrome, melted metal logo | Liquid metal | shader-driven, usually reacts to the cursor |
| soft moving colour background | Shader gradient | animated mesh gradient rendered on the GPU |
| thin line drawings that react to the mouse | Isometric line figures | see the hairline-create skill |
| words or characters hanging off a 3D object | Glyph particle curtain | reacts to the cursor; pairs with large type that a 3D subject overlaps |

## Effect libraries

| Effect | Repository | Install or use | Licence |
|---|---|---|---|
| 3D scenes in React | pmndrs/react-three-fiber | `@react-three/fiber` with `three` | MIT |
| Liquid Glass, plain JS | dashersw/liquid-glass-js | no build step | MIT |
| Liquid Glass, React | rdev/liquid-glass-react | `liquid-glass-react` | MIT |
| Moving gradients | ruucm/shadergradient | `@shadergradient/react`, component `ShaderGradientCanvas`; also Framer and Figma plugins | none declared, check before commercial use |
| Liquid metal logo | paper-design/liquid-logo | built on `@paper-design/shaders-react`; hosted at liquid.paper.design | check before use |
| Animated React components | DavidHDev/react-bits | copy per component | check before use |
| Cursor-reactive line figures | lucasmarkes/hairline | `@lucasmarkes/hairline` | MIT |

### Adding an effect from a repository

1. Read the repository's README first to learn how it installs and what it needs.
2. Check the licence, upkeep and framework against the project. Say what the site is built with: some of these need React, one is plain JS, one works from a hosted demo.
3. Get the specifics before writing code: exactly where it goes (hero background, nav bar, logo), brand colours in hex, and how loud or subtle. "Slow, soft, cream to warm orange" beats "make it cool".
4. Work on a throwaway branch and adapt the smallest piece needed. Install, wire it into that one section, run the site, then adjust in words: slower, less grain, only behind the hero.
5. Keep a plain fallback in place (a normal link or a CSS background) and swap the effect in only if it starts without error. Give anything clickable a role, a tab stop and Enter/Space handling if the library does not.

Tested so far: only dashersw/liquid-glass-js, as one button. It loaded and ran, but over a flat or softly patterned background it reads as a plain tinted pill. Liquid Glass needs a busy background (a photo, video or strong pattern) behind it to show any refraction, so place it there or do not use it. The other libraries in the table are untested here.

## Reference sites

Pick two or three references, then say exactly what is liked in each (type, pacing, colour, one interaction), for example: "the playful 3D hero in the first, the oversized type and bold orange in the second, the clean contrast in the third; bring these together into one design."

- Motion graphics with prompts: Prompt Motion
- Named video techniques: Eyecandy
- Website designs with prompts: MotionSites (also installed as the motionsites-web-builder skill)
- Full-site prompts, 500 to 1,200 lines each: getlayers.ai/layer/dantora, /forma, /lumea, /stackside, /stride
- Animated components to customise and export: React Bits, Tweakit AI, 21st.dev
- Still visual references: Savee
- Launch films and motion design: Motionographer

## Briefing a build

1. Design first. A complete Figma file (every section, state and interaction) beats a description. Use the Figma connector to read it.
2. Name the details: texture, lighting, what responds to the cursor, timings.
3. Compress every asset and report the before and after sizes.
4. Judge the result like a designer: does it feel like the brand, is the motion considered. Give specific corrections.

## Website design library

When the user asks for a whole-page idea, an opening animation, or "a website like the ones I saved", read `site-patterns.md` in this skill folder first. It lists ten single-file showcase pages and seven opening sequences, with how each is built and which have been built and tested here.

Names and lists compiled from public posts by @anthonyalxnder, @cindie.zhu, @itsmariahbrunner, @jackwatsondesigns, @textura.us, @nomadatoast and @marina_uiux.
