---
name: brand-guidelines-system
description: Build or review a brand identity system and its guidelines - positioning, logo rationale, colour ramp, type pairing and layout rules that scale from one base unit - so that other people can apply it without breaking it. Use when creating brand guidelines, a brand book, a visual identity for a new company or product, or when checking layouts against a brand. For Estithmar Holding material, the Estithmar brand skills take precedence.
---

# Brand guidelines system

Guidelines exist so that someone else can produce on-brand work. Every rule should be specific enough to check with a ruler.

## 1. Strategy before visuals

- Run discovery as a conversation whose goal is for the client to state their own strategy. Research beforehand so the time goes on follow-up questions.
- Write one positioning line (the "inner world") and one North Star phrase. Use the phrase to accept or reject every later design choice.
- Look at the category's visual habits and decide deliberately where to differ. If every competitor is dark and blue, that is a reason to pick neither.

## 2. Logo

- Present exploration in volume (a grid of marks, a sheet of wordmark variants), then one annotated final.
- Annotate the final with the reason for each feature: what the form refers to, any hidden shape in the negative space, what the terminals or curves are meant to convey.

## 3. Colour

- One lead colour carries a full tint ramp, named by step: 700, 500, 400, base, 100.
- Off-black and off-white are tinted toward the lead colour, not pure.
- Secondary colours are accents only. List every colour with its name and hex.

## 4. Type

- Name a face for each role: headline, subhead, button, body, wordmark.
- Give one emphasis device and use only that one, for example a single word of a headline in italic or in the lead colour.
- State sizes as ratios, such as "body is 50% of the subhead size", and give each ratio a floor. On a small format a pure ratio makes body text unreadable: say "never below 12 px on screen or 7 pt in print".

## 5. Layout from one unit

The margin is the base unit and everything scales from it:

- Set the margin per format (it differs for landscape, square and tall).
- Headlines sit relative to the margins: cap height touches the top margin, and ascenders may rise above it.
- Body copy is placed and sized relative to the headline.
- The logo has a fixed position, usually bottom right, and a width tied to the margin, such as twice the margin. State any exception, such as larger on billboards.
- Show each rule as a diagram with dashed margin and column guides, then one worked example with real content.
- On the web, build the examples as live layouts driven by one variable for the margin, so every rule can be measured in the browser. `text-box: trim-both cap alphabetic` makes a headline's capitals sit exactly on the margin.

## 6. Signature treatment

Give the brand one repeatable image or graphic treatment and document it as layers in order, so it can be reproduced or built into a tool (see the brand-tool-builder skill).

## Review checklist

- Can each rule be verified by measuring?
- Does every colour and typeface have a named role, and is every colour actually used on the page one of the named ones?
- Is there a worked example for each format the client will actually use?
- Would a non-designer following only this document stay on brand?

Tested: a one-page guideline was built as `skills-test/guidelines.html` in this repository. Margin, headline position, logo size and position, and the body-to-subhead ratio were measured in a browser on three formats and matched the stated rules; a colour audit found nothing outside the palette.

Method adapted from a public case study by @jackwatsondesigns.
