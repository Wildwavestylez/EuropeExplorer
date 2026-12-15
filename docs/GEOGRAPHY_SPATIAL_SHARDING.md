# Geography data architecture: spatial shards

Status: implemented full and incremental spatial-shard generation  
Date: 2026-12-04  
Target branch: `main`

## Decision

Use **spatial grid shards**, not administrative regions as the technical source of truth. Administrative, tourism, cultural, and natural regions remain editorial metadata in `regions.json`; they must not determine which destinations are eligible for nearest-neighbour discovery.

The first partitioning level reuses the generator's existing one-degree latitude/longitude grid. Each occupied cell becomes an independently readable JSON shard. This is a spatial partition, not a claim that a grid cell is an administrative or tourism region.

This model avoids brittle hand-maintained lists such as "East Bohemia plus these three neighbouring regions". A search can cross any regional or national boundary because cell selection is based only on geographic distance.

## Target file layout

```text
data/geography/
  spatial/
    manifest.json
    cells/
      <lat-cell>-<lon-cell>.json
    source-index/
      manifest.json
      <lat-cell>-<lon-cell>.json
  relations/
    <destination-id>.json
```

- `spatial/manifest.json` is a compact directory of occupied cells, their numeric bounds, shard paths, record counts, and per-locale candidate counts. It contains no full destination records.
- A cell shard contains only the eligible destination metadata needed for discovery: stable ID, representative coordinates, supported locales, localized display names, canonical route, country code, type, and source/publication state needed for eligibility checks.
- The source index is a compact spatial directory of source destinations and their per-locale eighth-neighbour distance thresholds. Its cell payloads contain IDs and thresholds, not full page data.
- `relations/<destination-id>.json` remains the small, precomputed output consumed by the page renderer. The build copies these files into `public/data/geography/relations/` as static Pages assets; the Functions runtime fetches only the requested shard, keeping all relation JSON outside the 25 MiB Functions bundle.

## Exact nearest-eight search

1. Load the source destination record and the compact cell manifest.
2. Visit occupied cells in increasing order of a **conservative lower bound** on the distance from the source point to any point in that cell.
3. A safe lower bound can be computed as `max(0, haversine(source, cellCenter) - cellRadius)`, where `cellRadius` is the maximum Haversine distance from the cell centre to its corners. This follows the triangle inequality and cannot overstate the nearest possible distance in the cell.
4. Load cell shards progressively. Filter self-links and destinations that do not support the requested locale. Calculate exact Haversine distances and keep deterministic ordering by distance, then destination ID.
5. A locale is complete only when it has eight candidates **and** the smallest lower bound of every unvisited cell is strictly greater than that locale's current eighth exact distance. If fewer than eight eligible destinations exist, all occupied cells must be exhausted.
6. No country, administrative region, editorial category, parent/child relation, or fixed kilometre cutoff may remove a candidate.

This stopping condition is stronger than stopping after eight matches in a fixed radius: it proves that no unvisited cell can contain a closer destination. Strict inequality is required because an equal-distance candidate may win the stable destination-ID tie-break.

## Full rebuild

The default `npm run geography:generate` command now uses `build-relations-spatial.mjs` and the committed spatial-cell shards. It progressively loads only the cells needed for each source and writes the per-destination relation shards plus a small runtime loader. The `prebuild` and `predev` hooks publish relation shards into `public/data/geography/relations/`; the root Pages middleware supplies the default `env.ASSETS` binding to the loader, which fetches and caches the requested JSON asset instead of importing every shard into Functions. It never reads or rewrites `relations.json` or `relations-data.js`.

The complete real-registry parity test compares every generated relation and locale with the independent `buildRelations` oracle in `tests/geography/helpers/build-relations-oracle.mjs`. The production generator has no legacy writer or `--legacy` CLI; the oracle is imported only by tests.

Before a full rebuild after bulk registry changes, regenerate both spatial indexes with `npm run geography:spatial:build` and `npm run geography:source-index:build`. A single new destination should continue to use `--add`, which requires the manifests to represent exactly the immediately preceding registry version.

## Incremental add

A normal `--add <destination-id>` must not read or rewrite `relations.json` or `relations-data.js`.

1. Determine the new destination's one-degree cell and update only that cell shard plus the compact spatial manifest.
2. Use the source index to identify source destinations whose locale-specific eighth-distance threshold could be reached by the new destination. Cells outside the conservative search envelope are skipped.
3. Recalculate only the new destination's own relation shard and the identified affected source shards.
4. Update only the corresponding source-index entries.
5. Write outputs atomically where the runtime/tooling permits; validate all generated JSON before replacing committed files.

A full rebuild remains an explicit maintenance operation for removals, pauses/archives, coordinate edits, locale/publication eligibility changes, or an untrusted index baseline. It may read the full registry as a controlled batch operation, but it must not emit the legacy monolithic JavaScript artifact.

## Litomyšl pilot

The pilot uses `cz-litomysl` and the existing registry as the correctness oracle. It must compare all seven supported locales:

`cs, de, en, es, fr, it, nl`

Acceptance criteria:

- The new spatial-shard result exactly matches the current global oracle by destination IDs and order for every locale.
- Exact unrounded Haversine distances determine ranking; displayed distances remain rounded to whole kilometres.
- A synthetic nearer candidate in a different Czech administrative region displaces the previous eighth result.
- A synthetic nearer candidate in another country also displaces the previous eighth result.
- A locale with fewer than eight eligible candidates exhausts the index and returns all available candidates.
- A destination on a cell edge, near the antimeridian, and at high latitude is assigned and discovered without false negatives.
- The pilot reports the number of cell shards and destination records read; it must not load all destination records.
- Existing runtime page output remains unchanged until the pilot is proven.

## Migration gates and verified status

The following parts of the migration are implemented and verified on `main`:

1. The full spatial-shard generator matches the independent legacy global oracle across the current real registry and supported locales.
2. Incremental-add tests verify that only the new destination and potentially displaced source shards/index cells are written; rollback behavior is covered.
3. Runtime, geography scripts, and geography tests are checked for imports of the legacy relation monoliths. The production renderer fetches per-destination shards as static assets through `functions/_lib/relations-loader.js`; no relation shard is bundled into Pages Functions.
4. A dedicated Node runtime smoke test exercises every eligible relation shard, every supported locale, the discovery HTML renderer, and the destination Pages middleware. The Vite production build is also run in CI.
5. The normal full generator and incremental-add path leave `relations.json` and `relations-data.js` untouched. The production generator has no `--legacy` branch; the comparison implementation exists only in the test helper.

The Node smoke test validates the Pages Functions modules and their static-shard fetch contract under Node's runtime. It does **not** claim that a live Cloudflare Pages deployment or the Cloudflare production runtime has been verified. That remains a separate deployment-level check.

### Cross-border data status

The current registry contains no Polish destination records. Therefore there is not yet a real Czech–Polish neighbour pair to verify, and no Polish record should be fabricated for this migration. When the first Polish destination is created under the new destination-production rules, rebuild or incrementally update the indexes as appropriate and add a real-data parity check for its nearest-neighbour lists against Czech destinations. The synthetic cross-country tests verify that country borders do not constrain the algorithm; they are not a substitute for that future real-data check.

The absence of Polish records is a data-coverage milestone, not a defect in the spatial search implementation. Do not mark the real Poland verification complete until Polish destinations actually exist.

### Legacy artifact retirement

The legacy oracle has now been moved to `tests/geography/helpers/build-relations-oracle.mjs`, and the production `--legacy` writer/CLI plus its npm script have been removed. Keep the frozen `relations.json` and `relations-data.js` artifacts for now: they have not been deleted. The full geography audit on 4 December 2026 (run #1664) initially exposed five destination-page test failures: Rumburk, Jaroměř, Litomyšl, Varnsdorf, and Vrchlabí. These were corrected in commits `5f4366416c5d9e55aed41718b03efa1273d07bc1` and `eb62f5f9cb4a691f933c0b5680978d1284129257`; the final Jaroměř correction aligned a stale image-filename assertion with the current credited image. Per the project decision, the full geography audit was not run again after those fixes. The follow-up targeted CI run #1666 passed, and Cloudflare Pages deployed commit `eb62f5f` successfully. The Vite production build and Pages Functions relation-runtime smoke test had already passed in run #1601 (3/3 runtime checks); run #1666 skipped those steps because its change was limited to a test assertion. Do not describe #1666 as a repeat of the full geography audit. Before deleting frozen artifacts, verify a successful production build and confirm there are no remaining runtime or operational consumers.
