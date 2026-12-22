import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

const ALLOWED_PATHS = [
  /^data\/geography\/relations\/[a-z0-9-]+\.json$/,
  /^data\/geography\/spatial\/cells\/\d{1,3}-\d{1,3}\.json$/,
  /^data\/geography\/spatial\/manifest\.json$/,
  /^data\/geography\/spatial\/source-index\/(?:\d{1,3}-\d{1,3}|manifest)\.json$/,
  /^functions\/_lib\/relations-loader\.js$/
];

const exists = (fsModule, file) => {
  try {
    fsModule.accessSync(file);
    return true;
  } catch {
    return false;
  }
};

/**
 * Stage every file before replacing any target. Each rename is atomic on the
 * same filesystem; backups allow best-effort rollback if a later rename fails.
 * This is a rollback-capable multi-file write, not a filesystem-wide transaction.
 */
export function writeIncrementalPlan(plan, {root = ROOT, fsModule = fs} = {}) {
  if (!plan || !plan.files || typeof plan.files !== "object" || Array.isArray(plan.files)) {
    throw new Error("An incremental plan with a files object is required.");
  }

  const rootPath = path.resolve(root);
  const entries = Object.entries(plan.files).sort(([a], [b]) => a.localeCompare(b));
  if (!entries.length) throw new Error("Incremental plan contains no files to write.");

  const staged = [];
  const backups = [];
  const installed = [];
  const token = process.pid + "-" + Date.now();

  try {
    for (let index = 0; index < entries.length; index += 1) {
      const [relativePath, value] = entries[index];
      if (!ALLOWED_PATHS.some(pattern => pattern.test(relativePath))) {
        throw new Error("Incremental plan contains a disallowed path: " + relativePath);
      }

      const target = path.resolve(rootPath, relativePath);
      if (!target.startsWith(rootPath + path.sep)) {
        throw new Error("Incremental plan path escapes the repository root: " + relativePath);
      }

      const content = typeof value === "string"
        ? value
        : JSON.stringify(value, null, 2) + "\n";
      const temporary = target + ".stage-" + token + "-" + index;
      fsModule.mkdirSync(path.dirname(target), {recursive: true});
      fsModule.writeFileSync(temporary, content, "utf8");
      staged.push({target, temporary});
    }

    for (const [index, item] of staged.entries()) {
      let backup = null;
      if (exists(fsModule, item.target)) {
        backup = item.target + ".backup-" + token + "-" + index;
        fsModule.renameSync(item.target, backup);
      }
      backups.push({target: item.target, backup});
      fsModule.renameSync(item.temporary, item.target);
      installed.push(item.target);
    }

    const cleanupWarnings = [];
    for (const item of backups) {
      if (item.backup && exists(fsModule, item.backup)) {
        try {
          fsModule.unlinkSync(item.backup);
        } catch {
          cleanupWarnings.push(path.relative(rootPath, item.backup).split(path.sep).join("/"));
        }
      }
    }

    return {
      written_count: installed.length,
      written_paths: installed.map(file => path.relative(rootPath, file).split(path.sep).join("/")),
      cleanup_warnings: cleanupWarnings
    };
  } catch (error) {
    for (const target of installed.reverse()) {
      if (exists(fsModule, target)) fsModule.unlinkSync(target);
    }
    for (const item of backups.reverse()) {
      if (item.backup && exists(fsModule, item.backup)) {
        fsModule.renameSync(item.backup, item.target);
      }
    }
    for (const item of staged) {
      if (exists(fsModule, item.temporary)) fsModule.unlinkSync(item.temporary);
    }
    throw error;
  }
}
