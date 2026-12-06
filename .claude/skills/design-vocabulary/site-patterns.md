# Website design library

A running list of whole-page ideas and opening sequences to pick from when starting a site. Each entry says what the visitor sees, how it is built, where it came from, and whether it has been built and tested here. Use an entry as a pattern, with the client's own brand, copy and images. Do not copy a reference site's design, name or artwork.

How to use it: pick one entry, say which one in a line, then brief the build from its "How it is built" notes. One strong idea per page is enough.

## A. Single-file showcase pages (ten)

Source: Instagram reel DgmAV-zuJoM by @muhammadalim_s, "Bundle Series 1", 6 Dec 2026. The creator says each one is a single HTML file with no framework and no build step. The full build prompts (1,300 to 2,500 words each, by the counters shown on screen), image prompts, code and zip are sent only by DM after commenting "SOURCE", so they are not in this repository. The notes below were read from the video frames: the demo, and the first screen of each prompt. None of the ten has been rebuilt or tested here.

| # | Name | What the visitor sees | How it is built (as shown in the reel) | Good for |
|---|---|---|---|---|
| 1 | Liquid Distortion | A full-screen fashion poster. Moving the pointer drags the photo and the type like a sheet of liquid; when the pointer stops they spring back to the exact poster. | Plain WebGL2: one full-screen fragment shader, plus a 2D canvas that paints the poster. A fluid velocity grid drives the displacement. Two images: the portrait and a background mask. One canvas, no page text. | Fashion, launches, a single hero image with a wordmark |
| 2 | Record Wall | A photo of a living-room wall becomes a playable record wall: LP spines on a shelf, one sleeve on the wall with its record half out and spinning. Click a spine and the records swap places. | A photographed room as the backdrop with drawn spines, sleeve, disc and tonearm layered over it. The prompt names 46 spines. Click drives a swap animation. | Music, catalogues, anything with a collection to browse |
| 3 | Particle Morph | A lit particle sculpture on a plinth inside a photographed museum hall. The cursor drags ribbons out of it; scrolling morphs it from one shape into another. | Plain WebGL2 point sprites with full-screen passes, no libraries. The prompt names 393,216 points and two target shapes. One background image, dimmed and slightly scaled. | Art, architecture, a product shown as an object |
| 4 | Dot Matrix Reveal | A product photo (a pendant) appears as a rising dot matrix, then a colour bloom, then the sharp photograph. | Plain WebGL2, one full-screen fragment shader, one image. No text on screen at all; the canvas fills the viewport on black. | Jewellery, watches, a single product reveal |
| 5 | Floral Scramble | A meadow hero for a seed brand: flowers in front of and behind the headline. | Plain WebGL2 on two transparent full-screen canvases, one behind the headline and one in front. A sky-and-meadow backdrop plus photoreal cut-out sprites (the prompt names 12 flower species, stem and head). | Nature, food, wellness, seasonal campaigns |
| 6 | Rift Transition | A dotted globe splits along a glowing vertical rift and opens onto a data dashboard. | One full-screen canvas plus one DOM element, a floating pill bar at the top. A land-mask image supplies the globe's dots. | Data products, logistics, a "before and after" reveal |
| 7 | Grid Collage | A classical portrait cut into slices and blocks inside a postage-stamp frame, with a bold title. | Full-screen canvas. A paper card inset in the viewport with circles punched along all four edges to make the stamp perforation; five study images; a grain field inside. No scroll. | Museums, editorial, portfolios |
| 8 | Warped Grid | A dark portfolio page ("I design interfaces. Then I build them.") over a fine grid that bends under the cursor, with project previews on the right. | A fixed full-viewport canvas sits behind everything; a centred content shell (the prompt names max-width 1320px) sits above it and lets the pointer through except on the bar and the two columns. Four preview images. | Personal portfolios, studios |
| 9 | Book Flip | A shelf of book spines on archival paper. A chosen book turns to face you and opens to a title page. | Plain DOM and CSS 3D transforms. Every spine and cover is painted per pixel into a 2D canvas once at load. Four cover images and one emblem sheet. Paper ground with a soft radial vignette and dot speckle. | Publishers, reading lists, case-study libraries |
| 10 | Walkthrough Zoom | One click flies the camera from a twilight exterior through a glass door into the lounge and on to the kitchen, forwards or in reverse. | Plain Canvas 2D playing 120 pre-rendered frames of one camera-glide video (f000 to f119, webp). Frames are re-timed by measured camera zoom, cross-blended, and given a radial zoom blur. The 16:9 frame fills the window like CSS cover. | Property, hotels, interiors, venues |

Common to all ten, as shown: one `index.html`, Google Fonts (Inter and JetBrains Mono in most, Cormorant Garamond or Instrument Serif in some), images in an `assets/` folder, and a prompt laid out under headings that start with "LOOK".

What each needs before it can be built here:
- Images. Every one depends on purpose-made images (a portrait with a mask, a room photo, cut-out flowers, 120 video frames). Generating them is paid; say the cost first.
- A phone plan. Several rely on a pointer. Decide what a touch screen gets.
- A reduced-motion version and a plain fallback if WebGL does not start.

## B. Opening sequences (seven)

Source: Instagram reel DggL9gwqxbW by @kopp, "7 hero sections that don't feel like AI slop", 5 Dec 2026. These are other studios' live sites shown as references; the links are DM-only and were not recovered.

| # | Pattern | What happens | Status here |
|---|---|---|---|
| 1 | Animated logo reveal | The logo's letters slide into place, then the whole screen lifts to show the site. | Built and tested: AL Marketing Agency site v20 to v25 (`scrollcraft/builds/al-agency-v25`) |
| 2 | Minimal hero reveal | A quick logo animation, a swipe, and the hero fades in. | Not built |
| 3 | Bold typography reveal | The logo fills up, the loading screen slides up, and very large type greets you. | The "logo fills up" loader is used in AL site v27 |
| 4 | Shrinking hero | A classic hero that shrinks into a framed card as you start to scroll. | Not built |
| 5 | Expanding hero reveal | A short logo animation, then a small frame grows into the hero. | Built and tested: AL site v26 (`scrollcraft/builds/al-agency-v26`) |
| 6 | Abstract video hero | A simple layout with video playing inside an abstract shape. | Not built; needs footage |
| 7 | Circular hero reveal | A circle opens on the hero and grows, with a quiet text animation. | Built and tested: AL site v27 and later (`scrollcraft/builds/al-agency-v27`), live on alagency.site |

"Tested" here means run in headless Chromium at desktop and phone sizes with no errors. None was tested on a real phone or in Safari.

## C. Prompt libraries and starters

| Name | What it is | Cost | Status here |
|---|---|---|---|
| Getlayers (getlayers.ai), by Textura | A library of website templates, sections, 3D scenes, video backgrounds and gradients, each written as a long prompt to paste into a coding model. Layers seen in the reels include Relay, Lumen and AI Studio. | A curated set is free with the full prompt and a commercial licence. Paid plans, as listed on 6 Dec 2026: Unlimited $139, Unlimited Plus $199, Full Stack $249 (shown as reduced from $499), each a one-time lifetime price. Source code and their MCP server are Full Stack only. Nothing bought. | Five free full-site prompts are linked in `claude-skills-research.md` (dantora, forma, lumea, stackside, stride). None built here. |
| AI Design Vault, by Textura | A free project harness: conventions, skills, subagents and slash commands for building animation-heavy sites in any framework. | Free, public domain | Saved as `kits/textura-ai-design-vault.zip`. Not active here because it adds hooks to Claude settings. Not tested. |
| next16-claude-starter, by Textura | The same harness tied to Next.js 16. | Free, public domain | Not saved; clone github.com/textura-agency/next16-claude-starter when a Next.js project needs it. |

## D. Principles worth keeping

- **Recompose for the phone, do not shrink.** (Textura, reel DfK9uklOWJ_.) A 3D or cinematic hero designed on a wide screen and scaled down ends up with a tiny object and the headline on top of it. For the phone, direct the scene again: move the camera closer, shift the object to fill the tall frame, give the text its own zone, and switch the interaction from cursor to touch or tilt. The AL site follows a simpler form of this: on phones it drops the liquid shader and repositions the 3D logo.

## Related

- Site menus: the `navigation-patterns` skill (ten menus, each with a tested build).
- Scroll-driven pages: the `scroll-craft` skill.
- Names of visual styles and effect libraries: the main file of this skill.
