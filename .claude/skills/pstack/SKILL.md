---
name: pstack
description: "pstack by Lauren Tan (Cursor) as one pack (60 guides): working principles and workflows for writing less but better code, such as architect, interrogate, blast-radius, tdd, unslop for code, and show-me-your-work. Use when the user names pstack or poteto mode, or asks for a rigorous review of a code plan."
---

# pstack (pack)

Source: github.com/cursor/plugins, folder `pstack`, MIT, version 0.15.51, copied 11 Dec 2026 (skills only; its agents, automations and plugin manifest were left out). Written for Cursor, so some guides name Cursor features that Claude Code does not have. Read only the guide the task needs: `guides/<name>/GUIDE.md`.

| Guide | What it is for |
|---|---|
| `architect` | Sketch types, signatures, and module structure before code, then stay in the loop while implementation fills in |
| `arena` | Spawn N parallel candidates at the same task, pick a base, graft the strongest parts of the losers into it |
| `automate-me` | Use for "automate me", "create/update/refresh my -mode skill", "turn/capture my preferences or working style into a skill", or wanting agents to follo |
| `benchmark-checklist` | Vet a perf measurement (limiter, tuning, limits, errors, repeatability, relevance, and whether the work happened) before you report or act on it |
| `blast-radius` | Find what a change could break somewhere else before it ships, beyond the diff, and prove the one fact it's safe because of by running real code inste |
| `bro` | Restate the last message in plain human language, with no jargon. |
| `correct` | Find the mistakes agents keep repeating in this repo and make each one impossible |
| `create-formal-verification-skill` | Generate a project-local skill that formally verifies the code where a bug costs the most and tests reach the least, in any language, with whichever v |
| `create-verification-skill` | Generate a project-local verification skill that drives your app the way a user does — any language, framework, or platform |
| `figure-it-out` | Design an auditable playbook when no narrower one fits: a large migration, an ambitious multi-part change, or work a human reviews after stepping away |
| `how` | Use for "how does X work", code walkthroughs before changing something, and placement / ownership / layering questions ("where should this live", "whi |
| `in-your-own-words` | Restate in your own words what you think the user's goals are and what problem they're trying to solve |
| `interrogate` | Use for "interrogate", "adversarial review", "multi-model review", "challenge this", "stress test this code", "find blind spots", or "tear this apart" |
| `ketchup-video` | Catch the user up like /ketchup, with a short subtitled video of slides for what happened and the waiting calls as text under it |
| `ketchup` | Catch the user up on what changed in this chat since their last message, in plain words and small visuals |
| `maintain-formal-verification-skill` | Bring a project's formal verification back in line with the code after the code changes: find the commits that touched verified code, update the model |
| `maintain-verification-skill` | Periodic pass that keeps a project's verification skill and feature map honest: parallel source readers per feature, one live session driving every fe |
| `make-bot-ui` | Use when building a custom UI (page, dashboard, buttons) that should wake a Grok Bot over a webhook, when the user must provide a webhook sender key,  |
| `no-comments` | Spawn Comment Sicko, fix accepted findings, and offer encodings for claimed constraints. |
| `no-prose` | Audit unstructured agent-facing prose, replace enforceable rules with code, types, lints, and tests, and prune remaining text by blinded ablation |
| `poteto-help` | Guides users through pstack setup, /poteto-mode, and picking the skill, playbook, or principle for a task |
| `poteto-mode` | poteto's agent style for concise, detailed responses, deliberate subagents, unslopped prose, simple code, and verified work |
| `principle-attack-the-premise` | Apply when two or more fixes that share one premise have failed the same gate |
| `principle-boundary-discipline` | Apply when wiring validation, error handling, or framework adapters |
| `principle-build-the-lever` | Apply to any non-trivial work, not just bulk work: edits, migrations, analyses, checks |
| `principle-encode-lessons-in-structure` | Apply when you catch yourself writing the same instruction a second time, or notice a recurring correction |
| `principle-exhaust-the-design-space` | Apply when facing a novel UI interaction or architectural decision with no precedent in the codebase |
| `principle-experience-first` | Apply when product, UX, or feature-scope tradeoffs come up |
| `principle-explain-the-number` | Apply before you measure, and before you trust, report, or act on a number you measured: a speedup, a regression, a throughput, a latency, or an eval  |
| `principle-fix-root-causes` | Apply when debugging |
| `principle-foundational-thinking` | Apply before writing logic: choosing core types and data structures, sequencing scaffold-vs-feature work, asking what concurrent actors share |
| `principle-guard-the-context-window` | Apply when context is filling up: large outputs, long files, repeated reads, fan-out planning |
| `principle-laziness-protocol` | Apply when refactoring, evaluating diff size, or tempted to add abstractions, layers, or signal threading |
| `principle-make-operations-idempotent` | Apply when designing commands, lifecycle steps, or processing loops that run amid crashes, restarts, and retries |
| `principle-migrate-callers-then-delete-legacy-apis` | Apply when introducing a new internal API while old callers still exist |
| `principle-minimize-reader-load` | Apply when reviewing or shaping code that's hard to trace |
| `principle-model-the-domain` | Apply when writing stateful logic, or when code branches a lot or repeats a shape assumption across files. |
| `principle-never-block-on-the-human` | Apply when tempted to ask 'should I do X?' on reversible work. |
| `principle-outcome-oriented-execution` | Apply during planned rewrites and migrations with explicit phase boundaries |
| `principle-prove-it-works` | Apply after completing a task, before declaring done |
| `principle-redesign-from-first-principles` | Apply when integrating a new requirement into an existing design. |
| `principle-separate-before-serializing-shared-state` | Apply when concurrent actors might write to the same file, branch, key, or state object |
| `principle-sequence-verifiable-units` | Apply to multi-step work (sweeps, migrations, runs of similar edits) and to how you stack commits and PRs |
| `principle-subtract-before-you-add` | Apply when sequencing an addition, refactor, or rewrite |
| `principle-test-behavior-not-implementation` | Apply when you write, change, or keep a test |
| `principle-type-system-discipline` | Apply when designing types, reviewing a function signature, or writing code in any statically-typed language |
| `recall` | Reconstruct your recent working context from your own chat history, live state, and the shared record (user reports, prior fixes, incidents), then han |
| `reflect` | Mine the active transcript for durable learnings and route each to a concrete edit on an existing skill |
| `reframe` | Teach the expert words for what the operator is building, borrow words from neighboring fields that solved the same problem, then rewrite their descri |
| `setup-pstack` | Configure which models pstack uses per role and at what reasoning budget |
| `sharpen` | Make a task deeper, not bigger, then rewrite the prompt |
| `show-me-your-work` | Keep a reviewable decision trail for long-running or unattended work: a TSV log with one row per decision (what, why, evidence, result) |
| `statechart` | Check a TLA+ model with TLC or a Lean 4 proof and draw it as Mermaid |
| `swarm` | Fan out N parallel workers, drain them, and return one report |
| `tdd` | Use only when the user explicitly asks for TDD, a failing test, or a regression test, OR when the bug has an obvious cheap local test target |
| `teach` | Explain a body of work plainly so a person actually understands it |
| `technical-writing` | Layered technical-writing standard: Diátaxis structure, Google developer style sentences, STE instruction rules, Global English syntax |
| `typescript-best-practices` | TypeScript best practices |
| `unslop` | Cut AI tells from any writing. |
| `why` | Use for 'why does X work this way', 'why we picked Y', design rationale, regressions, postmortems, or data-backed thresholds |

Its `unslop` guide is about code and is different from the `unslop` design skill in this workspace.

Tested: files copied and listed only. None of the guides has been run.
