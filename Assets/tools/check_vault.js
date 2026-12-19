// Vault check: broken [[links]], notes missing from their folder's 00 index,
// notes without front matter, duplicate note names. Run from anywhere:
//   node Assets/tools/check_vault.js
// Exits 1 if it finds a problem.
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..", "..");
const skipDirs = new Set([".git", ".obsidian", ".trash", ".claude", ".githooks", "Assets", "node_modules"]);
// Notes that need no index line: the top-level notes, indexes and templates.
const isTopLevel = (rel) => !rel.includes("/");

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) {
      if (!skipDirs.has(e.name)) walk(path.join(dir, e.name), out);
    } else if (e.name.endsWith(".md")) {
      out.push(path.relative(root, path.join(dir, e.name)).split(path.sep).join("/"));
    }
  }
  return out;
}

const notes = walk(root);
const byName = new Map();
for (const rel of notes) {
  const name = path.basename(rel, ".md");
  byName.set(name, [...(byName.get(name) || []), rel]);
}
// Files Obsidian can link to that are not notes (pictures, scripts).
const otherFiles = new Set();
(function walkAll(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) { if (e.name !== ".git") walkAll(path.join(dir, e.name)); }
    else otherFiles.add(e.name);
  }
})(root);

const problems = [];
const text = (rel) => fs.readFileSync(path.join(root, rel), "utf8").replace(/\r\n/g, "\n");
// Drop code blocks and inline code, which may hold example links.
const strip = (t) => t.replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "");
// The CLAUDE.md file is for Claude, not Obsidian, so it needs no front matter.
const noFrontMatterOk = new Set(["CLAUDE.md"]);

for (const [name, rels] of byName) {
  if (rels.length > 1) problems.push(`Duplicate note name "${name}": ${rels.join(", ")}`);
}

for (const rel of notes) {
  const t = text(rel);
  if (!noFrontMatterOk.has(rel) && !/^---\n[\s\S]*?\n---\n/.test(t)) problems.push(`No front matter: ${rel}`);
  for (const m of strip(t).matchAll(/!?\[\[([^\]|#^]*)(?:[#^][^\]|]*)?(?:\|[^\]]*)?\]\]/g)) {
    const target = m[1].trim();
    if (!target) continue; // [[#Heading]] in the same note
    const base = path.basename(target);
    if (byName.has(base) || byName.has(base.replace(/\.md$/, "")) || otherFiles.has(base)) continue;
    problems.push(`Broken link [[${target}]] in ${rel}`);
  }
}

// Each note in a category folder must be linked from that folder's 00 index.
// Bug Reports/ and Suggestions/ are listed by their Base tables instead.
const tableFolders = ["Bug Reports", "Suggestions"];
for (const rel of notes) {
  if (isTopLevel(rel)) continue;
  const folder = rel.split("/")[0];
  const name = path.basename(rel, ".md");
  if (tableFolders.includes(folder) || name.startsWith("00 ")) continue;
  const index = notes.find((n) => n.startsWith(folder + "/") && path.basename(n).startsWith("00 "));
  if (!index) { problems.push(`No 00 index in ${folder}/ for ${rel}`); continue; }
  if (!text(index).includes(`[[${name}]]`)) problems.push(`Missing from ${index}: ${rel}`);
}

const loose = notes.filter(isTopLevel).filter((n) => !["Home.md", "To Do.md", "Changelog.md", "Bug Reports.md", "Suggestions.md", "CLAUDE.md"].includes(n));
for (const n of loose) problems.push(`Loose note at the top of the vault: ${n}`);

console.log(`Checked ${notes.length} notes.`);
if (problems.length) { console.log(problems.join("\n")); process.exit(1); }
console.log("No problems found.");
