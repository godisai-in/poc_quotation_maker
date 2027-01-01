---
name: add-feature
description: Add one feature to this app from SPEC.md, with a plan, a test and a progress note. Use when the user asks for a new feature. Not for bug fixes or text changes.
---

# Add one feature

1. Read the feature and its rules in SPEC.md. If a rule is missing, ask and stop.
2. Write a plan of at most five lines. Wait for a yes.
3. Write the test in `tests/<feature>.test.js` from the rules. Run it and see it fail.
4. Write the rules in `js/<feature>.js` without page code. Then connect them in `js/app.js`.
5. Run `node --test`. Every test must pass, also the old ones.
6. Tick the step in PLAN.md and add three lines at most to PROGRESS.md.
7. Tell the user what to try in the browser, and what you did not test.
