# Quotation Maker

SPEC.md says what we build. PLAN.md says what is next. PROGRESS.md says what happened.

- Plain HTML, CSS and JavaScript. No libraries and no build step. `index.html` must work when it is opened as a file.
- Rules go in `js/<feature>.js` without page code. `js/app.js` only connects them to the page.
- Money is counted in paise (whole numbers) and shown in rupees. Never add rupees with decimals.
- Show names with `textContent`, never with `innerHTML`.
- Do one step of PLAN.md at a time. If SPEC.md does not answer a question, ask.
- Run `node --test` before you say that you are done. Do not change a test to make it pass.
- Do not open the `private/` folder.
- At the end, add three lines at most to PROGRESS.md.
