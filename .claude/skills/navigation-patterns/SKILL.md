---
name: navigation-patterns
description: Ten distinctive website navigation menus, each described closely enough to rebuild and each with a working, browser-tested reference build in this repository. Use when building or redesigning a site header or menu, when the user asks for a navigation that does not look generic, or names a pattern such as morphing nav, layered drawer, push drawer or page drop.
---

# Navigation patterns

Pick one pattern that suits the brand, say which and why in one line, then build it. Working reference builds of all ten are in `skills-test/nav/` (`nav-01.html` to `nav-10.html`, sharing `base.css` and `base.js`); read the matching file before writing a new one. `skills-test/tests/nav-all.js` is the test they all pass.

## Rules for every pattern

**Behaviour**
- While open: lock page scroll, set `inert` on the page so focus and clicks stay in the menu, and move focus to the first link once the container has settled. Escape closes. A click on the page closes. On close, focus returns to the trigger.
- **Link clicks.** If the pattern moves or scales the page, the browser's own anchor jump lands in the wrong place. Cancel it, close the menu, and scroll to the target's layout position (sum of `offsetTop`) yourself.
- An inert page gets no hover or cursor. If the page itself is a click target (pattern 9), fake the hover from the pointer position.
- Links that belong to a closed sub-panel must not sit in the page hidden. Add them when the panel opens and remove them when it closes.

**Trigger**
- The trigger becomes the close control in the same place: burger to X, "Menu" to "Close". Exception: when the trigger sits at the end of a bar that widens (pattern 2), it travels with the bar.
- A fixed trigger floats over content once the page scrolls and will cover things like row menus on a phone. Hide it on scroll down and bring it back on scroll up. Exception: a trigger that shows a live readout (pattern 8) stays visible.
- A fixed trigger also collides with whatever the header already has in that corner (a logo top-left, a badge top-right). Pad the header or move that item.

**Motion**
- Content fades or staggers in only after the container has finished moving. On close, content leaves first.
- Give growth a slow start. With a plain ease-out most of the movement is over in the first 100 ms and the origin is lost.
- "Slight overshoot" means 2 to 4% past the final size. A standard spring curve gives about 10%, which is too much.
- Under `prefers-reduced-motion`: nothing moves or resizes. Fade the container in at its final size. Where the pattern moves the page, leave the page still and fade the panel over it. No letter scramble.

**Hover**
- One clear signal per pattern. When "the hovered link stays strong and the others fade", fade with colour, not opacity, so focused and hovered links stay fully visible.
- Markers take no space when hidden, or every link sits out of line with its heading.
- Anything that swaps on hover (a thumbnail, a picture) also swaps on keyboard focus. On touch, where nothing hovers, drop it or show one fixed image.

**Narrow screens**
- Fewer columns. Let the menu's height come from its content, except panels that are revealed underneath the page, which stay full height.
- Pad the top so the first heading or link clears the trigger.
- Each pattern below says what changes on a phone.

## The ten

1. **Morphing card** (primeasialeather.com). A round "Menu" button top-right. A white rounded card grows from the button's centre to fill the right half, empty first, then content fades in: large links at the top, small links in the middle, an image tile with a round arrow button at the bottom. The page dims. One of the large links is a button that toggles a second card, which grows on the left half and fills with three stacked rounded tiles, photo or solid colour, each with its own arrow button. *Phone:* the first card is nearly full width; the second card covers the first, with a Back control.

2. **Top morphing bar** (sunday.ai). A small centred header strip: logo, wordmark, two-line burger. The strip itself becomes the card's header row as it grows down and outward into a white rounded card about half the viewport wide, with a slight overshoot. The burger becomes an X and travels outward with the strip's end. Links in a left column; on the right a thumbnail that swaps for each hovered or focused link. Grey scrim behind. *Phone:* near full width, no thumbnail.

3. **Layered drawer** (Joby Aviation). Full-width panels wipe down from the top one after another in different colours, about 85 ms apart, on an ease-in-out curve so the coloured bands are visible trailing at the lower edge. The last, dark panel covers about 60% of the height and leaves a thin accent line (about 5 px) at its bottom. Links then rise line by line. The page is not dimmed. *Phone:* one column, content height.

4. **Right-side push drawer** (inversa.com). The whole page slides left by half and stays visible, darkened, casting a shadow onto a dark panel that is fixed behind it and only as wide as the revealed area. Large stacked links; the hovered one takes the accent colour and a small dot appears in the gutter to its left. *Phone:* the page slides off except for a strip of about 56 px, which stays as the tap-to-close area.

5. **Bottom morphing bar**. A light pill labelled "Menu" at bottom centre. On open the pill shrinks in place into a round X, and a rounded card rises out of it and sits just above: about a quarter of the width and half the height on desktop. The page content dims to about 20% opacity with no dark layer. Links top-left of the card, the hovered one dark and the rest grey; a full-width primary button for the main call to action at the card's base. *Phone:* card is full width less the gutters, content height.

6. **Serif side drawer** (Brunello Cucinelli). A white panel grows out of the top-left menu button, starting as exactly the button's box and extending right and down to full height, about 35% wide with a 420 px minimum, while the page blurs and darkens. Links in a light serif (load a 300 weight) stagger in from the top; the hovered link stays black and the rest go light grey. Move the logo out of the top-left corner. *Phone:* full width, content height.

7. **Diagonal full screen** (exoape.com). A dark panel with a slanted leading edge enters from the trigger's corner while the page slides away toward the opposite corner; the edge follows the viewport's diagonal. Give the floor behind the departing page a colour that differs from the panel, or the edge cannot be seen. Full-screen menu: large links with an underline that draws on hover, and one portrait image that cross-fades to a different picture for each hovered or focused link. *Phone:* links top-left, the image takes the remaining height.

8. **Minimal top pill**. A small black pill at top centre, about 250 px wide, holding "Menu" and a live scroll-percentage readout. A white panel the same width grows straight down from behind it to about 70% of the height; the pill stays as the panel's header and its label becomes "Close". The page is not dimmed, so the panel needs a hairline border and a shadow. Links scramble their letters on hover and settle left to right on the real word in under half a second, with the real name kept as the accessible label. *Phone:* content height; move the header down a row so the pill does not sit on the logo.

9. **Page drop** (Realevate). The part of the page currently on screen is clipped to the viewport, scales down about its bottom centre and drops to become a thumbnail. Above it, tall portrait cards fall into a row from the top, one per section, each a solid colour with a vertical title and a picture field in its lower third. On hover the card under the pointer rises most, its neighbours less and a beat later. Clicking a card cuts the thumbnail to that section, then scales it up; clicking the thumbnail returns to where the reader was. *Phone:* keep the row as narrow columns; the vertical titles still read.

10. **Push-down drawer** (cominvi.com.mx). The whole site, as a rounded card, slides down by about 45% and reveals a dark strip above it with three columns of plain links. The hovered link gets a small square marker and nudges right. *Phone:* two columns, and the site slides down by the strip's real height.

## Tested

All ten were built and pass the shared test in Chromium at 1360 and 390 px wide: open, close, Escape, focus in and back, page click, link click landing on its section, scroll lock, reduced motion settling within half a second, and no sideways scroll. Motion was checked by freezing frames through each opening. Not tested: Safari and Firefox (pattern 8 animates grid rows, which older versions show as a snap), real touch devices, and screen readers.

Patterns from a public breakdown by @kopp. Sites were identified from logos and link addresses visible in the video; 5 and 8 could not be identified.
