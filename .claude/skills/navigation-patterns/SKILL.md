---
name: navigation-patterns
description: Ten distinctive website navigation menus with their motion described closely enough to rebuild, each tied to a live reference site. Use when building or redesigning a site header or menu, when the user asks for a navigation that does not look generic, or names a pattern such as morphing nav, layered drawer, push drawer or page drop.
---

# Navigation patterns

Pick one pattern that suits the brand, say which and why in one line, then build it. Shared rules for all ten:

- The trigger changes into the close control in the same place (burger to X, "Menu" to "Close").
- Content fades or staggers in after the container has finished moving, never with it.
- Hover gives one clear signal: the hovered link stays strong while the others fade, or a small marker appears beside it.
- Respect `prefers-reduced-motion` with a plain fade, and close on Escape.
- While open, lock page scroll and set `inert` on the page so focus and clicks stay in the menu. A click on the page closes it. On close, return focus to the trigger.
- A fixed trigger floats over content once the page scrolls and will cover things like row menus on a phone. Hide it on scroll down and bring it back on scroll up, or keep it inside the header bar.
- Hover markers must take no space when hidden, or every link sits out of line with its heading.
- On narrow screens use fewer columns, let the drawer's height come from its content (not a share of the viewport), and pad the top so the first heading clears the trigger.

## The ten

1. **Morphing card** (primeasialeather.com). A round "Menu" button top-right. A white rounded card scales out from that corner to fill the right half, empty first, then content fades in: four links at the top, small links and social icons in the middle, an image tile with a round arrow button at the bottom. The page dims. Clicking a link grows a second card on the left half that fills with three stacked rounded tiles, photo or solid colour, each with its own arrow button.

2. **Top morphing bar** (sunday.ai). A small centred header strip: logo, wordmark, two-line burger. It expands down and outward into a white rounded card about half the viewport wide, with a slight overshoot. Links in a left column; on the right a thumbnail that swaps for each hovered link. Grey scrim behind.

3. **Layered drawer** (Joby Aviation). Full-width panels wipe down from the top one after another in different colours, each slightly delayed, so coloured bands trail at the lower edge. The last panel covers about 60% of the height and leaves a thin accent line at its bottom. Links then stagger in line by line.

4. **Right-side push drawer** (inversa.com). The whole page slides left by half and stays visible, darkened, while a dark panel is revealed on the right as if it had been underneath. Large stacked links; the hovered one takes the accent colour and gets a small dot at its left.

5. **Bottom morphing bar**. A light pill at bottom centre grows upward into a rounded card about a quarter of the width and half the height, anchored at the bottom. Page text dims to about 20%. Links top-left of the card, a full-width primary button at its base, a round X below the card.

6. **Serif side drawer** (Brunello Cucinelli). A white panel grows out of the top-left menu button, down to full height at about 35% width, while the page blurs and darkens. Links in a light serif stagger in from the top; the hovered link stays black and the rest fade to light grey.

7. **Diagonal full screen** (exoape.com). The page slides away down a diagonal as a dark panel with a slanted edge enters from the top corner. Full-screen menu: large links with underline on hover, and one portrait image that cross-fades to a different photo for each hovered link.

8. **Minimal top pill**. A small black pill at top centre holding "Menu" and a scroll-percentage readout. A light panel the same width as the pill grows straight down to about 70% of the height. The pill stays as the panel's header and its label becomes "Close". Links scramble their letters on hover. The page is not dimmed.

9. **Page drop** (Realevate). The page scales down and drops to the bottom centre as a thumbnail of itself. Above it, tall portrait cards drop into a row, one per section, each a solid colour with a vertical title and a photo in its lower third. Hover shifts the cards in a staggered wave. Clicking the thumbnail scales the page back up.

10. **Push-down drawer** (cominvi.com.mx). The whole site, as a rounded card, slides down by about 45% and reveals a dark strip above it with three columns of plain links. The hovered link gets a small square marker and nudges right.

Tested: pattern 10 was built and checked in a browser at desktop and phone widths (open, close, Escape, focus, reduced motion). The other nine have not been built yet.

Patterns from a public breakdown by @kopp. Sites were identified from logos and link addresses visible in the video; 5 and 8 could not be identified.
