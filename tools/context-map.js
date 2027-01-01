// Estimates how many tokens each file of this project would use. Run: node tools/context-map.js
// Rule of thumb: about 4 characters for one token in English text. Your agent's own number is the real one.
const fs = require("node:fs");
const path = require("node:path");

const SKIP = new Set([".git", "node_modules", "private"]);
const rows = [];
function walk(folder) {
  for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
    if (SKIP.has(entry.name)) continue;
    const file = path.join(folder, entry.name);
    if (entry.isDirectory()) walk(file);
    else rows.push([Math.round(fs.readFileSync(file, "utf8").length / 4), path.relative(".", file)]);
  }
}
walk(".");
rows.sort((a, b) => b[0] - a[0]);
for (const [tokens, file] of rows) console.log(String(tokens).padStart(6), file);
console.log(String(rows.reduce((sum, r) => sum + r[0], 0)).padStart(6), "all files");
