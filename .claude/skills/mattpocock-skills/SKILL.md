---
name: mattpocock-skills
description: "Matt Pocock's software engineering skills as one pack (31 guides): specs, tickets, test-driven development, bug diagnosis, code review, architecture, prototypes, handoffs and being questioned on a plan. Use when the user names Matt Pocock's skills or one of them (grill-me, tdd, to-spec, to-tickets, triage), or asks for a disciplined engineering workflow on real code."
---

# Matt Pocock skills (pack)

Source: github.com/mattpocock/skills, MIT, copied 11 Dec 2026. Kept as guides under one skill so the skill list stays short. The repository's `in-progress` and `deprecated` folders were left out. Read only the guide the task needs: `guides/<name>/GUIDE.md`.

| Guide | What it is for |
|---|---|
| `ask-matt` | Ask which skill or flow fits your situation |
| `code-review` | Review the changes since a fixed point (commit, branch, tag, or merge-base) along two axes: Standards (does the code follow this repo's documented cod |
| `codebase-design` | Shared vocabulary for designing deep modules |
| `diagnosing-bugs` | Diagnosis loop for hard bugs and performance regressions |
| `domain-modeling` | Build and sharpen a project's domain model |
| `git-guardrails-claude-code` | Set up Claude Code hooks to block dangerous git commands (push, reset --hard, clean, branch -D, etc.) before they execute |
| `grill-me` | A relentless interview to sharpen a plan or design. |
| `grill-with-docs` | A relentless interview to sharpen a plan or design, which also creates docs (ADR's and glossary) as we go. |
| `grilling` | Grill the user relentlessly about a plan, decision, or idea |
| `handoff` | Compact the current conversation into a handoff document for another agent to pick up. |
| `implement-spec` | Implement the result of /to-spec and /to-tickets in code. |
| `implement` | Implement a piece of work based on a spec or set of tickets. |
| `improve-codebase-architecture` | Scan a codebase for deepening opportunities, present them as a visual HTML report, then grill through whichever one you pick. |
| `migrate-to-shoehorn` | Migrate test files from `as` type assertions to @total-typescript/shoehorn |
| `pr` | Use when writing a PR body. |
| `prototype` | Build a throwaway prototype to answer a design question |
| `research` | Investigate a question against high-trust primary sources and capture the findings as a Markdown file in the repo |
| `retro` | Conduct a retrospective on a coding session. |
| `scaffold-exercises` | Create exercise directory structures with sections, problems, solutions, and explainers that pass linting |
| `setup-matt-pocock-skills` | Configure this repo for the engineering skills: set up its issue tracker, triage label vocabulary, and domain doc layout |
| `setup-pre-commit` | Set up Husky pre-commit hooks with lint-staged (Prettier), type checking, and tests in the current repo |
| `tdd` | Test-driven development |
| `teach` | Teach the user a new skill or concept, within this workspace. |
| `to-questionnaire` | Turn a decision you can't fully answer into a questionnaire for someone else to fill in. |
| `to-spec` | Turn the current conversation into a spec and publish it to the project issue tracker: no interview, just synthesis of what you've already discussed. |
| `to-tickets` | Break a plan, spec, or the current conversation into a set of tracer-bullet tickets, each declaring its blocking edges, published to the configured tr |
| `triage` | Move issues and external PRs through a state machine of triage roles, categorise, verify, grill if needed, and write agent-ready briefs. |
| `wait-what` | Stop |
| `wayfinder` | Plan a huge chunk of work (more than one agent session can hold) as a shared map of decision tickets on your issue tracker, and resolve them one at a  |
| `wizard` | Generate an interactive bash wizard that walks a human through steps only they can perform |
| `writing-for-agents` | Writing documents for agents |

Two guides change a project's own setup when run (`git-guardrails-claude-code` adds a Claude hook, `setup-pre-commit` adds git hooks). Say so and get a yes before running either.

Tested: files copied and listed only. None of the guides has been run.
