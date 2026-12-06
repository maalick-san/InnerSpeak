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
