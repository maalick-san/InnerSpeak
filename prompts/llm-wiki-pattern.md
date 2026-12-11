# The "LLM Wiki" pattern, in short

Source: an idea note by Andrej Karpathy (gist.github.com/karpathy/442a6bf555914893e9891c11519de94f), named in Instagram reel Dgvvi5Txj8U. The note has no licence, so this is a summary in this workspace's own words, not a copy. Not tried here.

The idea: do not make the model re-read your raw documents every time you ask something. Have it build and keep a wiki of plain text pages that sits between you and the sources, and gets better each time you add a source or ask a question.

Three layers:
1. **Sources.** The original documents. Never edited.
2. **The wiki.** Pages the model writes and maintains: summaries, one page per topic or entity, links between pages, an index, and a running log.
3. **The rules.** A short file telling the model how the wiki is organised and how to update it.

Three routine jobs:
- **Add a source:** read it, write its summary page, update every related page, note it in the log.
- **Answer a question:** read the wiki first, and file a good answer back as a new page.
- **Tidy:** look for contradictions, stale pages and pages nothing links to.

Where it could help here: a standing body of material that is asked about again and again, such as the Estithmar strategy and published results, or the record of saved reels. Keep any such wiki private.

Copy-paste start:

> Set up a wiki for this folder following the LLM Wiki pattern: keep my source files untouched, write one summary page per source and one page per recurring topic, keep an index and a log, and tell me the rules file you propose before writing anything.
