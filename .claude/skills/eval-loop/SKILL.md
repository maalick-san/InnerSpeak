---
name: eval-loop
description: "Build and run a test loop for a skill, prompt or repeated workflow: a small test set from real past work, yes/no checks, a separate judge, three runs per case, a with-and-without comparison, and one change at a time kept only if nothing gets worse. Use when the user says eval loop or asks whether a skill actually works or how to improve one."
---

# Eval loop

Built on three published methods: Garry Tan's skillify recipe (github.com/garrytan/gbrain, `skills/skillify`), his memory test suite gbrain-evals (fixed test set, a sealed set, with-vs-without, several runs, a regression lane) and NVIDIA SkillEvaluator's "Skill Lift" (same tasks with and without the skill). This skill is the light version anyone can run in one sitting.

Everything lives in one folder next to the thing under test: `evals/`.

```
evals/
  cases/        one file per test input (01.md, 02.md, …)
  answers/      what a good result looks like for each case (01.md, …), from your real past work
  checks.md     3–6 yes/no checks + 1–2 hard fails
  sealed.txt    the case numbers kept aside (never used while fixing)
  runs/         every output and every score, never overwritten (YYYY-MM-DD-HHMM/)
  REPORT.md     latest results, newest first
```

## 1. Set it up (once)
1. **Ask what is being tested**: a skill (path to its `SKILL.md`), a prompt, or a workflow (an ICM stage folder works too). Ask what "good" means in one sentence.
2. **Cases from real work**: ask for 10–20 real past inputs and the result the user actually kept (their own past work is the answer key). If they have fewer, start with 5; never invent answers. Put 1 in 4 aside in `sealed.txt`.
3. **Checks**: draft 3–6 yes/no checks and 1–2 hard fails from what the user says they always fix by hand. Each check must be answerable yes or no by reading the output alone ("Is the hook 4 to 6 words?", not "Is it good?"). Show them, and write `checks.md` only after the user agrees.

## 2. Run it
For each case, **3 runs** of the thing under test, each in a fresh subagent that gets only the case input (and the skill, when testing a skill). Then the **baseline**: the same case, 3 runs, without the skill (plain model, same input). Save every output under `runs/<time>/`.

## 3. Judge it
- The judge is a **fresh subagent that never saw the writing step**. It gets the output, the case's answer from `answers/`, and `checks.md`, nothing else.
- It answers each check **yes or no with one line of proof** quoted from the output. Then the hard fails.
- Ask each check **twice, with the output and the answer swapped** in the prompt. If the two verdicts disagree, the check counts as a no.
- If another model's command line is installed (`codex`, `gemini`), use it as a second judge and count a check as yes only when both say yes. If none is installed, say in the report that the judge is the same model family as the writer.

## 4. Score it
- A run **passes** when it has no hard fail and at least all-but-one checks are yes.
- A case **passes** only when all 3 runs pass (pass^3: it has to work every time, not once).
- Report: cases passed / total, with the skill and without it (the lift), per check, and the sealed cases on their own line. Write it to `REPORT.md`, newest on top, with the date and the model.

## 5. The loop (fix and re-score, at most 3 rounds)
1. Read the failed checks across cases and pick **the single most common failure**.
2. Make **one** change to the skill or prompt that targets it. Save the old version.
3. Re-run steps 2–4 on the non-sealed cases.
4. **Keep the change only if no check's pass count fell.** Otherwise put the old version back and say why.
5. After the last round, run the **sealed** cases once. If they score clearly worse than the others, the fixes were tuned to the test: say so.

Stop after 3 rounds, or earlier when every non-sealed case passes.

## 6. Keep it running
- Cases that pass become the **regression set**: re-run them whenever the skill changes or a **new model** ships.
- On a new model, also run the baseline. If the plain model now passes as often as with the skill, tell the user the skill may not be needed anymore (Garry removed his `/investigate` skill this way).
- Add a case every time the user corrects an output by hand: that correction is a new answer.

## Rules
- Never change `answers/`, `checks.md` or `sealed.txt` to make a score go up. Only the user changes them.
- Never call it "accuracy": always say what was counted ("12 of 15 cases passed all 3 runs").
- Report losses as plainly as wins.
- Paid calls (APIs, other tools): say what and roughly how much before running.

## Heavier options
- A skill you want to publish: NVIDIA SkillEvaluator (the `skillevaluator` skill; needs Docker and an API key) runs it in a sandbox and checks safety too.
- Anthropic's skill-creator also has an eval and benchmark mode for skills.

---

Source: github.com/edouard38000/eval-loop, MIT, copied 11 Dec 2026. Instructions only, no scripts. Each loop runs every case several times with a judge, so it uses many model calls: say roughly how many before starting a large one. Test sets built from Estithmar or client work stay in this workspace.

Tested: files copied only. No loop has been run.
