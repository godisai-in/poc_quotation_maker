// Runs when the agent wants to stop. Exit code 2 sends it back to work with the message on stderr.
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");

const input = JSON.parse(fs.readFileSync(0, "utf8") || "{}");
if (input.stop_hook_active) process.exit(0); // it was already sent back once: let a person look

const run = spawnSync(process.execPath, ["--test", "--test-reporter=tap"], { encoding: "utf8" });
if (run.status === 0) process.exit(0);

const lines = (run.stdout + run.stderr).split("\n");
const useful = lines.filter((line) => /not ok|expected:|actual:|\d+ !== \d+/.test(line));
console.error("The tests fail. Fix the code, not the tests.\n" + [...new Set(useful)].slice(0, 12).join("\n"));
process.exit(2);
