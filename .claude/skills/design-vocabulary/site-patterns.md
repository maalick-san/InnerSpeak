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

- **Make a wait feel shorter without making it shorter.** (The Glide Studio, reel DhA0o9gxkxG, 16 Dec 2026; their rule of thumb, not measured here.) Two screens that both take two seconds can feel very different. Three habits: (1) start the motion the instant the visitor acts, before the data has arrived; (2) ease out, so the movement is quick at first and settles slowly; (3) fill in the content while the motion is still running, so nothing arrives onto a finished, empty screen. The AL site intro already does the first two: the counter and the logo start at once and the circle opens with an ease-out. Related rules are in the `emil-kowalski-skills` and `userinterface-wiki` skills.

## E. Liquid glass components (twelve)

Source: Instagram reel DgzF2HQTq4C by @muhammadalim_s, "Liquid Glass Components", 11 Dec 2026. Small interface parts where the glass bends the background like a real lens instead of blurring it. The creator says they use WebGL refraction (Snell's law), no framework, 16 KB, 60 frames a second; those figures are the creator's and were not measured. The reel shows 12 and the caption offers 16. The code is sent only by DM after following and commenting "CRYSTAL", so it is not in this repository. Notes below were read from the video frames. None has been rebuilt or tested here.

| # | Name | What the visitor sees | Good for |
|---|---|---|---|
| 1 | Optical Loupe ("Pure Refraction") | A round lens follows the pointer and bends the text and background under it, clear in the centre with a thick bright rim. | A hero headline, a single showpiece |
| 2 | Live Switch | A glass card with an on/off toggle; the knob springs across and light wraps the rim. | Settings, status cards |
| 3 | AirDrop Beam | A pill button launches a glass orb upward with pulse rings, then reads "Delivered". | Send, share, submit |
| 4 | Vault Tumbler | An "Unlock" pill splits into three pieces, a dial turns in steps, and it closes as unlocked. | Sign-in, reveal, gated content |
| 5 | Magnetic Dock Nav | A glass bar (Home, Work, Labs, Info) with a second lens that slides inside it to the chosen item. | A site menu |
| 6 | Liquid Select | A drop-down whose menu grows out of the trigger. | Choosing a plan, model or option |
| 7 | Liquid Compass | A dial you drag; the needle swings with weight and a heading readout updates. | Direction, a playful control |
| 8 | Range Scrubber | A slider that lifts a small glass readout with the value as you drag. | Volume, price range, timeline |
| 9 | Cloud Drop | An "Upload" pill that fills with a rising wave of colour while syncing. | File upload, progress |
| 10 | Rolling Stepper | Minus and plus glass buttons with a number that rolls between values. | Quantity, counters |
| 11 | Glass Spotlight | A command bar you can type in, with a results list that opens below. | Site search, quick actions |
| 12 | Card Stack | Three notification cards that fan apart from one. | Activity feeds, alerts |
| 13 | Radial Orbit | One orb that bursts into four floating round controls. | A compact action menu |

(The transcript counts the stepper and command bar among the twelve and calls the last two "not buttons"; thirteen names appear on screen.)

How it is built, as shown in the reel's code panels: each part is a custom element wrapping normal HTML (`<liquid-glass backdrop="..." sheen="0.84">`), loaded from one script module. A shader refracts a backdrop image through a front and a rear surface with an index of refraction of 1.54, and motion uses spring-style easing. Properties such as dome height, frost and tint are set as CSS variables.

Before using the idea:
- The glass refracts a known backdrop image, so it suits a section with a fixed background more than a page of scrolling text.
- Plan a plain fallback for devices where WebGL does not start, and a reduced-motion version.
- Glass over a busy background hurts legibility. Check text contrast.
- A free alternative that is already recorded here: see the liquid glass entries in the main file of this skill.
- A full open-source set of the same kind is installed here as the `liquid-glass` skill (Liquid Glass UI by bilalgursen, MIT): about twenty React components with WebGL2 refraction, including a button, tabs, a slider, a switch, a select, a search input, a dialog and a slide-to-confirm. It needs React 19 and Tailwind v4.

## F. Signs a page was machine-made, and six steps to an editorial hero

Source: Instagram reel DgJsZRpztOv by @muhammadalim_s, 25 Nov 2026. The creator's opinion, shown on a made-up headphone brand. The "full 20-tell checklist" and the six-step prompts are sent only by DM (comment "PREMIUM"). The list below was read from the narration and the frames: 19 of the 20 were recovered. Not tested here.

His point: one of these is fine; five together give the page away. Removing all of them only gets a page to "clean", which is still forgettable.

| # | Sign | Note from the reel |
|---|---|---|
| 1 | An arrow on every button | |
| 2 | Little dots between words (interpuncts) | |
| 3 | A small label above every heading (eyebrows), overused | |
| 4 | Cream or warm beige backgrounds | often #F4F1EA |
| 5 | One italic word in the headline | |
| 6 | Sparkle icons | |
| 7 | Everything in a bordered card | |
| 8 | The word "quiet" | |
| 9 | Numbered sections (01, 02, 03) | |
| 10 | Pulsing green "live" dots | |
| 11 | Blurry glows behind the hero | |
| 12 | Instrument Serif as the display face | |
| 13 | Coloured left borders on boxes | |
| 14 | Three icon cards in a row | he calls it the biggest one |
| 15 | A badge pill above the headline | "New" or "v2.4" |
| 16 | The word "real" doing no work | |
| 17 | Two-word sentences | "Pure sound. Every moment." |
| 18 | Every section fading in on scroll | |
| 19 | Dithered photos | |

The six steps he then applies to the same page:

1. **One bold typeface, edge to edge.** The product name set very large across the full width (his code shows `font-size: clamp(6rem, 18vw, 12rem)`).
2. **Float the product dead centre, overlapping the headline.** A clean cut-out image layered above the type gives depth.
3. **One directional key light and a grounded shadow** on the product, like a studio shot.
4. **Pin real specifications to the corners** and leave about 60% of the frame empty.
5. **One frosted glass control bar,** nothing else competing.
6. **Save motion for one moment:** a slow float on the product and a light sweep across it.

How to use it here: the `unslop` skill already removes most of the nineteen signs. The six steps are one specific look (dark, product-centred) and not a rule; they need a good cut-out image of the product. Several items in the list are matters of taste: a brand may keep eyebrows or numbered sections on purpose.

## G. App sidebar that expands from a pill ("Sidebar V11")

Source: Instagram reel Dg2XkzAzVqL by @code.xr, 12 Dec 2026, six seconds, no narration. The creator says it is built with React, CSS and HTML. The source code is sent only by DM (comment "Code") and is not in this repository. The notes were read from the video frames. Not rebuilt or tested here.

What the visitor sees:
- **Closed:** a tall, narrow glass pill at the side of an app, holding only round icons: workspace mark, search, eight sections, a plan-usage ring and the user's avatar. The current section is a white circle, with a small dot beside it. Icons swell slightly under the pointer.
- **Open:** the pill widens into a full panel with labels (Home, Measure, Analyze, Reduce, Report, Team, Calendar, Inbox), a search field with a keyboard hint, count badges, an "upgrade" row and the user's name.
- **The distinctive part:** a white rail runs down the right edge, and the selected row is white and joined to that rail with rounded inner corners, so the selection reads as one continuous white shape that slides from row to row. The rail carries the current section's name written vertically and a few quick-action icons that change with the section.
- A row with children (Analyze) opens in place to show sub-items (Overview, Trends, Benchmarks) on a thin guide line.
- Colour: deep burgundy to near-black, white for the selection, small amber badges.

How to build the joined selection: one absolutely positioned white element that moves to the active row's position, with the two inward curves made from pseudo-elements using a radial gradient or a large box-shadow in the panel's colour. Animate its top position and height, not each row.

Good for: dashboards and internal tools with five to ten sections. Not a website menu; for those use the `navigation-patterns` skill. For reviewing the finished screen use `ui-review-fixes`.

Before using it: the narrow closed state needs tooltips or labels for accessibility; the white-on-burgundy contrast must be checked with the client's colours; on a phone it should become a bottom bar or a drawer.

## Related

- Site menus: the `navigation-patterns` skill (ten menus, each with a tested build).
- Scroll-driven pages: the `scroll-craft` skill.
- Names of visual styles and effect libraries: the main file of this skill.
