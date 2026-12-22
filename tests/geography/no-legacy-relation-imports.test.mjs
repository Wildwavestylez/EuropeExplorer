import { installRelationAssetFetch } from './helpers/mock-relation-assets.mjs'
installRelationAssetFetch()
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import test from "node:test";
import assert from "node:assert/strict";
import {getDestinationRelations} from "../../functions/_lib/relations-loader.js";
import {onRequest as rootMiddleware} from "../../functions/_middleware.js";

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
    return /\.(?:js|mjs|cjs)$/.test(entry.name) ? [file] : [];
  });
}

test("runtime, geography scripts and geography tests do not import legacy relation monoliths", () => {
  const legacyImport = /(?:from\s*|import\s*\()\s*(['"])([^'"]*data\/geography\/relations(?:-data\.js|\.json))\1/g;
  const offenders = SCAN_ROOTS.flatMap(sourceFiles).flatMap(file => {
    const source = fs.readFileSync(file, "utf8");
    return [...source.matchAll(legacyImport)].map(match =>
      path.relative(ROOT, file).split(path.sep).join("/") + " -> " + match[2]
    );
  });

  assert.deepEqual(offenders, []);
});


test("root Pages middleware wires its ASSETS binding into the relation loader", async () => {
  let assetFetches = 0
  await rootMiddleware({
    request: new Request("https://europe-explorer.org/cs"),
    env: {
      ASSETS: {
        fetch: async request => {
          assetFetches += 1
          const pathname = new URL(request.url).pathname
          return globalThis.fetch(new URL(pathname, "https://europe-explorer.pages.dev"))
        }
      }
    },
    next: async () => new Response("ok", {headers: {"content-type": "text/plain"}})
  })
  const locales = await getDestinationRelations("cz-jaromer")
  assert.ok(locales, "Pages ASSETS binding must return the relation shard")
  assert.equal(assetFetches, 1)
})

test("generated relation loader fetches representative static relation assets without bundling shard imports", async () => {
  const loaderSource = fs.readFileSync(path.join(ROOT, "functions/_lib/relations-loader.js"), "utf8")
  assert.match(loaderSource, /RELATION_ASSET_PREFIX = ['"]\/data\/geography\/relations\//)
  assert.match(loaderSource, /relationAssets\s*\?\s*await relationAssets\.fetch\(request\)/)
  assert.doesNotMatch(loaderSource, /import\([^)]*data\/geography\/relations/)
  for (const id of ["cz-dvur-kralove-nad-labem", "cz-jaromer", "cz-vrchlabi"]) {
    const locales = await getDestinationRelations(id);
    assert.ok(locales, id + " must resolve a relation shard");
    assert.equal(locales.cs?.length, 8, id + " must expose eight Czech neighbours");
  }
});

test("production relation generator has no legacy writer, CLI or oracle imports", () => {
  const generator = fs.readFileSync(
    path.join(ROOT, "scripts/geography/generate-relations.mjs"),
    "utf8"
  );
  for (const forbidden of ["export function buildRelations(", "--legacy", "relations-data.js", "relations.json"]) {
    assert.equal(generator.includes(forbidden), false, "production generator must not contain " + forbidden);
  }

  const oracleImports = sourceFiles(path.join(ROOT, "tests/geography")).flatMap(file => {
    const source = fs.readFileSync(file, "utf8");
    const importsProductionGenerator = source.includes("from \"../../scripts/geography/generate-relations.mjs\"");
    const importsOracleSymbols = source.includes("buildRelations") || source.includes("haversineKm");
    return importsProductionGenerator && importsOracleSymbols
      ? [path.relative(ROOT, file).split(path.sep).join("/")]
      : [];
  });
  assert.deepEqual(oracleImports, []);
});
