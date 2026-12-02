---
name: ui-review-fixes
description: Review and fix generated app UI - data tables, onboarding flows and dashboard or home screens - against a short list of senior-designer rules. Use when building or reviewing a table, a sign-up or onboarding flow, or a mobile app home screen, or when the user says a screen is cluttered or hard to scan.
---

# UI review fixes

Apply the matching section, change the screen, then show a before/after summary of what moved and why. These are defaults: a rule gives way when the product's real data or users say otherwise.

## Data tables

The test: can someone find the row that needs them without reading every cell?

1. Merge identity columns. Name, email and avatar go in one cell (avatar left, name over email).
2. Remove columns that repeat the same value on most rows. Flag only the unusual rows instead (a badge or a tinted row).
3. Say what to do, not only what is wrong. Replace a status label such as "Payment failed" with the action "Retry payment" beside it.
4. Keep the one or two actions people use often visible in the row. Move rare actions into an overflow menu.
5. Add search and filters above the table as soon as it can exceed one screen.
6. On mobile, turn each row into a card and show less: identity, the flag, the main action.

## Onboarding and sign-up

1. Offer Sign in with Apple and Google first. They are faster than a password form and people trust them.
2. Link the privacy policy and terms on the sign-up screen. App stores reject apps without a privacy policy.
3. Delete screens that only confirm something ("Account created!"). Use a toast and move on.
4. Ask one question per screen, and say why each question is asked.
5. If the product has a mascot or a voice, let it lead onboarding.
6. Do not add an interactive product tour. Needing one means the first screen is unclear: fix that screen so it has a few self-explanatory actions.

## App home and dashboard screens

1. Compress status. Points, tier or balance belong in the header, not in a large hero wheel.
2. Lead with the brand colour and a personal greeting so the screen has character.
3. Show progress as compact tiles with a clear next step: locked rewards show how close the user is to unlocking them.
4. Order "what to do next" by what the user is closest to completing, with progress bars and checkpoints.
5. Break long lists into a search bar, a featured carousel, a "for you" row and browse-by-category.
6. Use a floating tab bar, badge the tab that has something to claim, and give high-value areas their own tab.

Rules adapted from public breakdowns by @gadirlabs (tables, onboarding) and @amanbirdi (app redesign).
