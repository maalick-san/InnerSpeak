---
name: brand-tool-builder
description: Build a small browser tool that generates on-brand assets from a brand's own shapes, colours and type, with sliders and PNG, GIF and MP4 export, so a client can make their own assets without going off-brand. Use when the user asks for a brand tool, branded asset generator, logo-shape pattern or 3D generator, loading-animation generator, or a way to hand a client self-serve brand assets.
---

# Brand tool builder

The point of a brand tool is constraint: the brand is built into the tool, so every output is on-brand. Offer choices the brand allows and nothing else.

## Before building

Get, or ask once for: the logo as SVG (its individual shapes matter), the palette with hex values, the typefaces, and what the tool should produce. If a brand system already exists in the project, read it first.

## Rules

1. **Lock the brand.** Colour is a dropdown of approved pairings (highlight on background), never a free colour picker. Shapes come only from the logo. Type comes only from the brand faces.
2. **One self-contained file.** A single `index.html` with inline CSS and JS and pinned CDN libraries (three.js for 3D), so it opens anywhere and can be hosted as-is.
3. **Sensible ranges.** Every slider has a min, max and default chosen so no setting produces an ugly result. Include "Reset to preset".
4. **Export is the product.** PNG with transparency, GIF and MP4, with size and quality settings and a preview before download.
5. **Name it for the client**, e.g. "Bloom Object Studio", and style the tool's own interface in the brand.

## Reference build: logo-shape 3D generator

A 3D model rendered as a grid of cells, each drawn with one of the logo's own shapes chosen by brightness. In effect a halftone made of the logo.

- **Model:** a library of bundled objects, plus "swap 3D model" and drag-and-drop of `.glb` / `.gltf`. View presets: Front, 3/4, Side, Hero.
- **Colours:** pairing dropdown showing the highlight and background hex.
- **Shapes:** banding, cell size, margin, levels, the brightness threshold where each of the four shapes starts, and contact shadow strength.
- **Lighting:** a preset dropdown (e.g. Studio).
- **Scene:** auto-rotate on/off, speed, direction.
- **Export:** size (e.g. 1024), quality multiplier, PNG alpha, GIF fps, MP4 fps and quality; buttons Export PNG / GIF / MP4.
- **Keyboard:** undo/redo, `E` PNG, `G` GIF, `R` reset, Space play/pause.

## Other tools in the same family

- **Loading animation generator:** speed; style (solid, round dash, flat dash); fade; spins; length, stroke and dash gap; previews on dark and brand backgrounds at 32, 48, 64 and 96 px.
- **Image treatment generator:** upload a photo, apply a brand gradient map, motion blur and a repeating text overlay (colour, opacity, size, line height), then download.
- **Pattern generators:** stripes, waves, dot grids or line art driven by the brand palette.

## Finish

Open the tool in a browser, try the extreme ends of each slider, run every export, and fix what breaks. Say plainly if an export could not be tested. Then hand over the file and one line on how to host or share it.

Approach adapted from public work by @jackwatsondesigns.
