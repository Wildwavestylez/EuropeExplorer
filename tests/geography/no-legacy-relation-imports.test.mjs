import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import test from "node:test";
import assert from "node:assert/strict";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const SCAN_ROOTS = [
  path.join(ROOT, "functions"),
  path.join(ROOT, "scripts/geography"),
  path.join(ROOT, "tests/geography")
];

function sourceFiles(directory) {
  return fs.readdirSync(directory, {withFileTypes: true}).flatMap(entry => {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) return sourceFiles(file);
    return /\\.(?:js|mjs|cjs)$/.test(entry.name) ? [file] : [];
  });
}

test("runtime, geography scripts and geography tests do not import legacy relation monoliths", () => {
  const legacyImport = /(?:from\\s*|import\\s*\\()\\s*(['"])([^'"]*data\\/geography\\/relations(?:-data\\.js|\\.json))\\1/g;
  const offenders = SCAN_ROOTS.flatMap(sourceFiles).flatMap(file => {
    const source = fs.readFileSync(file, "utf8");
    return [...source.matchAll(legacyImport)].map(match =>
      path.relative(ROOT, file).split(path.sep).join("/") + " -> " + match[2]
    );
  });

  assert.deepEqual(offenders, []);
});
