# Quotation Maker

A small business writes a quotation with discount and tax, and prints it or saves it as a PDF.

A practice project of the GoDisai weekend "Become a Proper Vibe Coder". It is a proof of concept: no login, no server and no backup. The data
stays in your browser, so use made-up names and numbers only.

## Try it

```bash
git clone https://github.com/godisai-in/poc_quotation_maker.git
```

Open `index.html` in a browser. Nothing needs to be installed. To run the tests, you need Node.js 20 or newer:

```bash
node --test
```

## The rule that needs a test

The discount is taken off first, and the tax is calculated on the rest. The other order shows the customer a wrong tax amount.

## What is where

| File | Job |
|---|---|
| `SPEC.md` | What the app does, its rules, and examples with numbers |
| `PLAN.md` | The steps, and ideas for what you can build next |
| `AGENTS.md`, `CLAUDE.md` | How a coding agent works in this project |
| `PROGRESS.md` | What happened, and what not to try again |
| `js/quote.js` | The rules, without page code |
| `tests/` | The examples from `SPEC.md` as tests |
| `.claude/`, `.codex/`, `hooks/` | A hook that runs the tests when the agent wants to stop |
| `.claude/skills/`, `.agents/skills/` | The skill `add-feature`, for Claude Code and Codex |
| `SAFETY.md` | What to check before you publish |

## Practise with it

1. Read `SPEC.md`, and then try the examples under "Done means" in the browser.
2. Change one number in `js/quote.js` and run the tests. Which one fails, and does its message help? Undo with `git restore .`
3. Choose an idea from `PLAN.md`. Write its rule into `SPEC.md` first, then ask your agent for it.

## Licence

MIT. You may use, change and share this project, also for your own work. See `LICENSE`.
