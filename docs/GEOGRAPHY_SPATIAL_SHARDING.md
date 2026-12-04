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
- `relations/<destination-id>.json` remains the small, precomputed output consumed by the page renderer.

## Exact nearest-eight search

1. Load the source destination record and the compact cell manifest.
2. Visit occupied cells in increasing order of a **conservative lower bound** on the distance from the source point to any point in that cell.
3. A safe lower bound can be computed as `max(0, haversine(source, cellCenter) - cellRadius)`, where `cellRadius` is the maximum Haversine distance from the cell centre to its corners. This follows the triangle inequality and cannot overstate the nearest possible distance in the cell.
4. Load cell shards progressively. Filter self-links and destinations that do not support the requested locale. Calculate exact Haversine distances and keep deterministic ordering by distance, then destination ID.
5. A locale is complete only when it has eight candidates **and** the smallest lower bound of every unvisited cell is strictly greater than that locale's current eighth exact distance. If fewer than eight eligible destinations exist, all occupied cells must be exhausted.
6. No country, administrative region, editorial category, parent/child relation, or fixed kilometre cutoff may remove a candidate.

This stopping condition is stronger than stopping after eight matches in a fixed radius: it proves that no unvisited cell can contain a closer destination. Strict inequality is required because an equal-distance candidate may win the stable destination-ID tie-break.

## Full rebuild

The default `npm run geography:generate` command now uses `build-relations-spatial.mjs` and the committed spatial-cell shards. It progressively loads only the cells needed for each source and writes the per-destination relation shards plus the static runtime loader. It never reads or rewrites `relations.json` or `relations-data.js`.

The complete real-registry parity test compares every generated relation and locale with the independent legacy `buildRelations` oracle. The legacy implementation is retained temporarily as a test oracle and can be invoked explicitly with `npm run geography:generate:legacy`; it is not the routine generation path.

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

## Migration gates

Do not remove or stop generating `relations-data.js` or `relations.json` until:

1. the spatial-shard pilot passes all oracle comparisons;
2. incremental-add tests prove that only affected cell/index/relation shards change;
3. all tests that currently import monolithic data have been migrated to shard fixtures or compact summary assertions;
4. the production loader and Cloudflare Pages build pass;
5. a repository-wide search confirms that normal city creation and runtime have no monolith dependency.

## Current limitations

This document records the target contract only. The current generator still reads the complete registry, the current `--add` still reads and rewrites `relations.json`, and the generator still writes `relations-data.js`. No runtime or generator behavior changes until the pilot code and its tests are implemented.
