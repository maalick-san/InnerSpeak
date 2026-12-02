---
name: design-vocabulary
description: The correct names for visual styles, navigation patterns and web effects, the open-source libraries that implement them, and where to find references. Use when the user describes a look loosely ("glassy", "text with icons", "cool menu", "liquid metal logo", "moving gradient"), asks for a non-generic navigation, or wants a web or motion design briefed precisely.
---

# Design vocabulary

A vague brief gets the average result. Translate what the user describes into its real name, confirm it in one line, then build from the named pattern or library.

## Style names

| The user says | It is called | Notes |
|---|---|---|
| text with little icons or pictures in it | Rebus typography | images replace words or letters inside a headline |
| glassy, frosted panels | Glassmorphism | blur plus translucency; Apple's refracting variant is Liquid Glass |
| pixel or blocky lettering | Modular typeface | letters built from a repeated grid unit |
| chrome, melted metal logo | Liquid metal | shader-driven, usually reacts to the cursor |
| soft moving colour background | Shader gradient | animated mesh gradient rendered on the GPU |
| thin line drawings that react to the mouse | Isometric line figures | see the hairline-create skill |

## Navigation patterns

Avoid the default burger icon that opens a plain list. Pick one by name:

1. Morphing navigation: the menu morphs open with images, and morphs again per link.
2. Top morphing bar: stays at the top and grows into the menu with a slight bounce.
3. Layered drawer: drops from the top in several coloured layers, one after another.
4. Right-side push drawer: slides in from the right and pushes the page aside.
5. Bottom morphing bar: sits at the bottom and grows upward into the menu.
6. Serif side drawer: grows out of the menu button, links set in a serif face.
7. Diagonal full screen: page exits diagonally while the menu enters diagonally.
8. Minimal top pill: a small pill that stretches into the menu.
9. Page drop: the page drops and the other pages appear stacked above it.
10. Push-down drawer: the whole page moves down to reveal the links underneath.

## Effect libraries

Treat a repository as reference code. Check its licence, upkeep and framework, then adapt the smallest piece needed on a throwaway branch.

| Effect | Repository | Licence |
|---|---|---|
| 3D scenes in React | pmndrs/react-three-fiber | MIT |
| Liquid Glass (React) | rdev/liquid-glass-react | MIT |
| Liquid Glass (plain JS, WebGL) | dashersw/liquid-glass-js | MIT |
| Moving gradients | ruucm/shadergradient | check before use, none declared |
| Liquid metal logo | paper-design/liquid-logo | check before use |
| Animated React components | DavidHDev/react-bits | check before use |
| Cursor-reactive line figures | lucasmarkes/hairline | MIT |

## Reference sites

Pick two or three references, then say exactly what is liked in each (type, pacing, colour, one interaction).

- Motion graphics with prompts: Prompt Motion
- Named video techniques: Eyecandy
- Website designs with prompts: MotionSites, getlayers.ai
- Animated components to customise and export: React Bits, Tweakit AI
- Still visual references: Savee
- Launch films and motion design: Motionographer

## Briefing a build

1. Design first. A complete Figma file (every section, state and interaction) beats a description. Use the Figma connector to read it.
2. Name the details: texture, lighting, what responds to the cursor, timings.
3. Judge the result like a designer: does it feel like the brand, is the motion considered. Give specific corrections.

Names and lists compiled from public posts by @anthonyalxnder, @kopp, @cindie.zhu, @itsmariahbrunner, @jackwatsondesigns, @textura.us and @nomadatoast.
