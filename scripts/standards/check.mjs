#!/usr/bin/env node
// The house writing standards gate. It fails the build on any of these:
//
//   1. An em or en dash, a contraction, a blocked word, the derivation
//      sense of "drawn", or a British spelling. These rules come from
//      house-standards/, the copy every app carries, with goodR's settings
//      in standards.config.json.
//   2. A logic file whose comments fall below 10 percent of its lines,
//      which is goodR's own rule.
//
// Usage: node scripts/standards/check.mjs [--quiet]

import { readFileSync, readdirSync, statSync } from "node:fs";
import { extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { run } from "../../house-standards/standards.mjs";

const root = join(fileURLToPath(import.meta.url), "..", "..", "..");
const SKIP_DIRS = new Set(["node_modules", "target", "dist", ".git", "gen", "binaries", "test-results", "playwright-report", "house-standards"]);
// Generated or third party files that the project does not author.
const EXEMPT = [/package-lock\.json$/, /Cargo\.lock$/, /src-tauri\/resources\//, /schemas\//];

// Logic files carry the comment density floor. Markup, styles, data, and
// tests are excluded because their comments would only restate the code.
const LOGIC = new Set([".rs", ".ts", ".mjs", ".py"]);
const DENSITY_FLOOR = 0.1;
const DENSITY_MIN_LINES = 40;

// Every path the rules see uses forward slashes, as written in the rules
// themselves, so an exemption such as scripts/standards/spelling holds on
// Windows, where the system writes paths with backslashes.
const slashed = (path) => path.replaceAll("\\", "/");

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, files);
    else if (LOGIC.has(extname(name)) && !EXEMPT.some((pattern) => pattern.test(slashed(path)))) files.push(path);
  }
  return files;
}

function commentDensity(text, ext) {
  // Rust unit tests live at the end of the file they test. They are tests,
  // not logic, so counting stops where they begin.
  const body = ext === ".rs" ? text.split("#[cfg(test)]")[0] : text;
  const lines = body.split("\n").map((line) => line.trim()).filter(Boolean);
  // Rust files can embed R source, whose comments start with a bare #.
  const comment = ext === ".py" ? /^#/ : ext === ".rs" ? /^(\/\/|\/\*|\*|# |#$)/ : /^(\/\/|\/\*|\*|#!)/;
  let docstring = false;
  let count = 0;
  for (const line of lines) {
    if (ext === ".py" && line.startsWith('"""')) {
      count += 1;
      if (!(line.length > 3 && line.endsWith('"""'))) docstring = !docstring;
      continue;
    }
    if (docstring || comment.test(line)) count += 1;
  }
  return { ratio: count / Math.max(lines.length, 1), lines: lines.length };
}

const readJson = (path) => JSON.parse(readFileSync(join(root, path), "utf8"));
const problems = run(root, readJson("standards.config.json"), readJson("house-standards/lexicon.json"));

for (const path of walk(root)) {
  const rel = slashed(relative(root, path));
  const ext = extname(path);
  const isTest = /(^|\/)tests?\//.test(rel) || /\.test\.ts$/.test(rel);
  if (isTest) continue;
  const { ratio, lines } = commentDensity(readFileSync(path, "utf8"), ext);
  if (lines >= DENSITY_MIN_LINES && ratio < DENSITY_FLOOR) {
    problems.push(`${rel} comment density ${(ratio * 100).toFixed(1)} percent, floor is ${DENSITY_FLOOR * 100}`);
  }
}

if (problems.length) {
  console.error(problems.join("\n"));
  console.error(`\n${problems.length} standards problem${problems.length === 1 ? "" : "s"} found.`);
  process.exit(1);
}
if (!process.argv.includes("--quiet")) console.log("Standards gate passed.");
