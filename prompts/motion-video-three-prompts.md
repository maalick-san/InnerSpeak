# Three-prompt recipe for a short motion graphics video

Source: Instagram reel Dd9NE1NsSMc by @astapable (Ev Astapov), who says he made a motion video with Claude Opus using these three prompts in order. The prompts below are his, lightly generalised: swap in your own name and website. The result he shows was not reproduced here.

Use it with the `motion` skill in this repository, which turns the idea into a storyboard and renders it as code.

## 1. Brief it from your website

> Make a dynamic 15-second motion graphics video that shows what an incredible motion designer you are. The content should focus on [NAME], [ROLE]. They have a specific brand style and tone of voice. Visit their website, [URL], to learn about the brand, then write the video content yourself.

## 2. Fix the story

He found the first version's headlines did not tell one story, so he asked:

> Rewrite the headlines to tell one cohesive story, with a clear beginning, progression, and ending. Each scene should naturally lead into the next, and the visuals and transitions should support that narrative.

## 3. Give the transitions room

The story improved but the transitions were too fast for 15 seconds:

> Make the transitions between scenes smoother. It is okay if the video ends up being 17 to 19 seconds long.

## What to take from it

- Point the model at the real website so it learns the brand before writing.
- Judge the first cut on story before polish.
- Let the length grow a little rather than rushing transitions.

## A shorter brief (added 8 Dec 2026)

Source: Instagram reel DgqbSwStOOW by @therenderatelier. The creator's method, not tested here.

Tell the model, in plain words:
1. Exactly what the video says, word for word.
2. How long it runs.
3. The colours.
4. How each word comes in, and how fast.

Before any animation, ask for a mood board and two directions to choose from.

Which tool: HyperFrames uses plain web code and is quicker to start (the `hyperframes` skill here). Remotion uses React and suits templates and 3D; it is not installed here and needs a paid company licence above a small team size. To copy the feel of a motion you like, give the reference video to the `reanimate` skill.

## A brand motion prompt seen in a Synthesia reel (added 17 Dec 2026)

Source: Instagram reel Dg2Sg5xRMAW by @janm_ux, used in Synthesia's "Syren" tool. Only part of the prompt is visible on screen; the full text is DM-only. The gaps are marked. Not tested here.

> make a dynamic 15-second motion graphics video that shows what an incredible motion designer you [...] your showreel [...] a résumé. go all out. in this video feature this brand with its features and tokens: [website link]

The same brief works with the code-based tools here (`motion`, `hyperframes`), which are free: give the website link, the length, and ask it to use the site's own colours and type.
