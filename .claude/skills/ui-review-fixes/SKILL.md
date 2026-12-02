---
name: ui-review-fixes
description: Review and fix generated app UI - data tables, onboarding flows and dashboard or home screens - against a short list of senior-designer rules. Use when building or reviewing a table, a sign-up or onboarding flow, or a mobile app home screen, or when the user says a screen is cluttered or hard to scan.
---

# UI review fixes

Apply the matching section, change the screen, then show a before/after summary of what moved and why. These are defaults: a rule gives way when the product's real data or users say otherwise.

## Data tables

The test: can someone find the row that needs them without reading every cell?

1. **Merge identity.** Name, email and avatar go in one cell: avatar left (photo, or initials on a grey circle), name in bold, email small and grey beneath.
2. **Use the two-line cell again** for any pair where one value qualifies the other, such as programme over "Week 5 of 8".
3. **Drop columns that say the same thing on most rows.** A Status column that reads "Active" seven times in eight goes. Show only the exception, inline, with an icon: "Paused until 23 Nov".
4. **Turn states into actions.** Rename the column from "Alerts" to "To do" and reword each chip: "New clip" becomes "Reply to clip", "Missed legs" becomes "Add legs again", "No plan next week" becomes "Plan next week".
5. **Quiet the chips.** Neutral light-grey chips with dark text; only the small icon keeps its colour. Rows with nothing to do leave the cell empty.
6. **Collapse row buttons.** Replace View / Edit / Delete on every row with one overflow menu at the far right. A destructive action should never sit permanently visible on every row.
7. **Order columns so actions sit together:** identity, context, last activity, to do, menu.
8. **Add search and one useful filter above the table**, with counts: "All 8 | Needs you 5".
9. **Mobile: one card per row.** Avatar, name, email and menu on the first line; context on the second; action chips on the third. Drop secondary columns, but keep the inline exception line. Separate cards with thin dividers, not boxes or shadows. Default the filter to the rows that need attention.

10. **Finish the states.** Keep the table in a container that scrolls sideways instead of breaking the page. Give search and filters an empty state that says how to clear them. The overflow menu closes on Escape and on a click elsewhere.

## Onboarding and sign-up

1. **Open on a personal invite or the product's story, not a carousel.** Replace generic value-prop slides with one screen: who invited the user or why the product exists.
2. **Sign-in order:** Continue with Apple, Continue with Google, Continue with email. No phone-number field unless the product needs it.
3. **Legal line under the buttons:** Terms and Privacy Policy as links, then "I already have an account". App stores reject apps without a privacy policy.
4. **Delete confirmation screens** ("You're all set!"). Show a toast on the next screen instead.
5. **One question per screen,** with a reason line beneath saying what the answer changes in the app.
6. **Ask only what a feature uses.** Replace a demographic field with the question the feature needs ("Which body should your body map show?" in place of "Gender"). Make questions conditional on earlier answers, and offer a skip where the user can answer later.
7. **Give each option a benefit line,** not only a label.
8. **Confirm the consequence** after an answer: "Your Progress page will lead with your weight."
9. **Use a thin continuous progress bar,** not "Step 1 of 3".
10. **Prime permissions.** Trigger the system notification prompt on the screen where the user has just chosen a reminder time, with one line saying the prompt is coming.
11. **End on a payoff,** something the user receives, not a confirmation.
12. **If the product has a mascot or voice, let it ask the questions.**
13. **No interactive tour.** Needing one means the first screen is unclear. Rebuild that screen instead: one primary button, today's task with its details, a couple of small secondary chips. Remove profile-completion banners, empty zero-value stat tiles, grids of quick actions and article rows.

## App home and dashboard screens

1. **Compress status into the header.** Tier and points become a pill in the header, not a large ring card. Move Help to a header icon.
2. **Give the header the brand colour** as a full-bleed block with a personal greeting, and let the first card overlap its lower edge.
3. **Compact progress tile.** Title, one line of numbers, a small ring, and a day row with distinct states for done, missed, today and upcoming.
4. **Show locked rewards with the gap to unlock:** "You need 4 more points", a progress bar, and reward cards marked locked.
5. **"Earn today" list ordered by what is closest to done.** Tag the first item "Closest". Each row has a points chip and a progress bar with checkpoint markers.
6. **Turn text links into buttons** where they are the main action of a tile.
7. **Condense recommendations** from full-width banners into one row of half-width cards with a category label.
8. **Browse sections get filter chips and a two-column grid,** then a "Search all" button.
9. **Floating tab bar:** a rounded pill with a shadow, outline icons, the active item in a tinted capsule, a badge on the tab with something to claim. Rename tabs to what people look for ("Offers", "Me").
10. **Long lists become a discovery page:** pinned search, featured carousel, a "For you" row with a reason line on each card, browse by category with counts, compact one-line rows with the value pulled into a chip, then "Popular".

Tested: the table rules and the header, progress and locked-reward rules were applied to a real 11-row trade log in `skills-test/index.html` in this repository and checked in a browser at desktop and phone widths. The onboarding rules have not been built yet.

Rules adapted from public breakdowns by @gadirlabs (tables, onboarding) and @amanbirdi (app redesign).
