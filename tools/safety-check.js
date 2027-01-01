// Looks for secrets before you publish. Run: node tools/safety-check.js
// It finds common mistakes only. A clean result does not prove that a project is safe.
const fs = require("node:fs");
const path = require("node:path");

const SKIP = new Set([".git", "node_modules"]);
const CHECKS = [
  ["looks like a key or password", /(api[_-]?key|secret|token|password)["']?\s*[:=]\s*["'][^"']{8,}["']/i],
  ["private key", /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ["name shown as code", /\.innerHTML\s*=/],
];
let found = 0;
const report = (file, line, what) => { found += 1; console.log(`${file}${line ? `:${line}` : ""}  ${what}`); };

function walk(folder) {
  for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
    if (SKIP.has(entry.name)) continue;
    const file = path.join(folder, entry.name);
    if (entry.name === ".env" || entry.name === "private") report(file, 0, "must not be published: check .gitignore");
    else if (entry.isDirectory()) walk(file);
    else fs.readFileSync(file, "utf8").split("\n").forEach((text, i) => {
      for (const [what, pattern] of CHECKS) if (pattern.test(text)) report(file, i + 1, what);
    });
  }
}
walk(".");
console.log(found ? `${found} thing(s) to look at before you publish.` : "Nothing found. Now read SAFETY.md.");
process.exit(found ? 1 : 0);
