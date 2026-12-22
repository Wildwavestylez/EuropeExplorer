import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {writeIncrementalPlan} from "../../scripts/geography/write-incremental-plan.mjs";

function withTempRoot(run) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "europe-explorer-plan-"));
  try {
    return run(root);
  } finally {
    fs.rmSync(root, {recursive: true, force: true});
  }
}

test("writer stages and writes only the approved incremental files", () => {
  withTempRoot(root => {
    const plan = {
      files: {
        "data/geography/relations/cz-test.json": {destination_id: "cz-test", locales: {cs: []}},
        "data/geography/spatial/manifest.json": {destination_count: 1},
        "functions/_lib/relations-loader.js": "export const test = true;\n"
      }
    };
    const result = writeIncrementalPlan(plan, {root});
    assert.equal(result.written_count, 3);
    assert.deepEqual(
      JSON.parse(fs.readFileSync(path.join(root, "data/geography/relations/cz-test.json"), "utf8")),
      plan.files["data/geography/relations/cz-test.json"]
    );
    assert.equal(
      fs.readFileSync(path.join(root, "functions/_lib/relations-loader.js"), "utf8"),
      plan.files["functions/_lib/relations-loader.js"]
    );
    const allFiles = [];
    const walk = directory => {
      for (const entry of fs.readdirSync(directory, {withFileTypes: true})) {
        const file = path.join(directory, entry.name);
        if (entry.isDirectory()) walk(file);
        else allFiles.push(path.relative(root, file).split(path.sep).join("/"));
      }
    };
    walk(root);
    assert.equal(allFiles.some(file => file.includes(".stage-") || file.includes(".backup-")), false);
  });
});

test("writer rejects paths outside the incremental geography allowlist", () => {
  withTempRoot(root => {
    assert.throws(
      () => writeIncrementalPlan({files: {"../../outside.json": "unsafe"}}, {root}),
      /disallowed path/
    );
  });
});

test("writer restores an existing file when a later rename fails", () => {
  withTempRoot(root => {
    const target = path.join(root, "data/geography/relations/cz-test.json");
    fs.mkdirSync(path.dirname(target), {recursive: true});
    fs.writeFileSync(target, "previous-content", "utf8");
    let renameCalls = 0;
    const failingFs = {
      accessSync: fs.accessSync.bind(fs),
      mkdirSync: fs.mkdirSync.bind(fs),
      writeFileSync: fs.writeFileSync.bind(fs),
      unlinkSync: fs.unlinkSync.bind(fs),
      renameSync(from, to) {
        renameCalls += 1;
        if (renameCalls === 2) throw new Error("simulated rename failure");
        return fs.renameSync(from, to);
      }
    };

    assert.throws(
      () => writeIncrementalPlan({
        files: {
          "data/geography/relations/cz-test.json": {destination_id: "cz-test"},
          "functions/_lib/relations-loader.js": "export const test = true;\n"
        }
      }, {root, fsModule: failingFs}),
      /simulated rename failure/
    );
    assert.equal(fs.readFileSync(target, "utf8"), "previous-content");
    assert.equal(fs.existsSync(path.join(root, "functions/_lib/relations-loader.js")), false);
  });
});


test("writer rolls back earlier installed files when a later replacement fails", () => {
  withTempRoot(root => {
    const firstTarget = path.join(root, "data/geography/relations/cz-first.json");
    const secondTarget = path.join(root, "functions/_lib/relations-loader.js");
    fs.mkdirSync(path.dirname(firstTarget), {recursive: true});
    fs.mkdirSync(path.dirname(secondTarget), {recursive: true});
    fs.writeFileSync(firstTarget, "first-previous", "utf8");
    fs.writeFileSync(secondTarget, "second-previous", "utf8");

    let renameCalls = 0;
    const failingFs = {
      accessSync: fs.accessSync.bind(fs),
      mkdirSync: fs.mkdirSync.bind(fs),
      writeFileSync: fs.writeFileSync.bind(fs),
      unlinkSync: fs.unlinkSync.bind(fs),
      renameSync(from, to) {
        renameCalls += 1;
        if (renameCalls === 4) throw new Error("simulated later replacement failure");
        return fs.renameSync(from, to);
      }
    };

    assert.throws(
      () => writeIncrementalPlan({
        files: {
          "data/geography/relations/cz-first.json": {destination_id: "cz-first"},
          "functions/_lib/relations-loader.js": "export const updated = true;\\n"
        }
      }, {root, fsModule: failingFs}),
      /simulated later replacement failure/
    );

    assert.equal(fs.readFileSync(firstTarget, "utf8"), "first-previous");
    assert.equal(fs.readFileSync(secondTarget, "utf8"), "second-previous");

    const leftovers = [];
    const walk = directory => {
      for (const entry of fs.readdirSync(directory, {withFileTypes: true})) {
        const file = path.join(directory, entry.name);
        if (entry.isDirectory()) walk(file);
        else if (/\\.(stage|backup)-/.test(entry.name)) leftovers.push(file);
      }
    };
    walk(root);
    assert.deepEqual(leftovers, []);
  });
});
