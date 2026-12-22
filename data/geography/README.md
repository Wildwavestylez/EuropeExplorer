# Geographic SEO destination registry

This directory contains the editable source data for the Europe Explorer geographic network between destination landing pages. It is deliberately separate from the interactive map dataset.

## Files

- `registry.json` — canonical, open-ended catalogue of SEO destinations and candidate records.
- `countries.json` — catalogue of implemented country-level editorial guide pages used by the welcome-page area picker.
- `countries.schema.json` — JSON Schema for the country guide catalogue.
- `registry.schema.json` — JSON Schema for validating the registry structure.
- `public/data/seo-map/manifest.json` and its cell files are generated at dev/build time from the canonical registry by `scripts/geography/build-seo-map-export.mjs`. They include all `active` destinations with publication state `source_implemented` or `published`, across both global and local-cluster scopes. `deployment_verified` is tracked separately and is not a map-visibility condition. Never edit the public export by hand. The interactive map can load these static files without calling Neon.
- `overrides.json` — retained legacy file; the global nearest-eight generator does not read or apply manual relationship overrides.

Generated relationships used by production are stored in `relations/<destination-id>.json`. The prebuild step copies these shards to `public/data/geography/relations/`, where Cloudflare Pages serves them as static assets. `functions/_lib/relations-loader.js` uses the Pages-provided `context.env.ASSETS.fetch` binding to read and cache only the requested destination shard; relation JSON is therefore excluded from the Pages Functions bundle. Direct Node-only tests use a local asset-fetch shim. The old `relations.json` and `relations-data.js` remain frozen historical comparison artifacts; the production generator has no legacy writer or `--legacy` mode and never reads or rewrites them. The independent global nearest-eight oracle now lives only in `tests/geography/helpers/build-relations-oracle.mjs`. Tests use that helper for parity comparisons, relation-shard fixtures, or the production loader. Never edit generated outputs by hand.

## Current seed

The initial registry was populated from the existing `seo-pages/places/**` landing-page source files present on the main branch on 2026-12-01. Since then it has expanded; the spatial-shard build currently indexes 95 eligible destination records across the countries represented in the registry, including the separately registered Prague National Theatre page. There are currently no Polish destination records.

The source inventory proves that the page implementation exists in the repository. It does **not** prove that every route is deployed, returns a successful production response, or is indexed by Google. Those states are tracked separately in each record.

Some initial significance tiers and destination classifications are provisional editorial metadata. They are editable and must not be treated as hard-coded eligibility rules.

## Adding a destination

1. Assign a permanent unique `id` (country prefix plus stable slug is the current convention).
2. Add the canonical name, ISO 3166-1 alpha-2 country code, destination type, editable significance tier, and representative coordinates.
3. Add the canonical route and source file when a page implementation exists.
4. Set `record_status` and `publication_status` accurately. Do not mark a page `published` until its production URL has been verified.
5. Add `parent_id` only when the parent record already exists in this registry. Use `null` when no registered parent exists.
6. Set the supported languages that are actually implemented; do not claim a locale exists merely because it is globally supported.

Before using the incremental `--add` path, verify that the existing source-index shards pass `npm run geography:source-index:check`. Matching registry versions and destination counts alone do not prove that generated shard contents are current; source thresholds must also match the canonical full-precision Haversine output byte for byte. If the check finds stale data, use the approved full spatial/source-index/relation regeneration; never repair generated shards by hand.
7. Validate the JSON against `registry.schema.json` and check for duplicate IDs, routes, and likely duplicate places before committing.

The registry has no fixed destination count, country count, or fixed tier ceiling. Adding a record must remain a data-only operation; it must not require changing generator source code.

## Lifecycle

- `candidate`: optional planning record; not a mandatory approval queue.
- `active`: eligible to be considered by the network once the page and publication state qualify.
- `paused`: stored in the repo but not published. The page source stays in `seo-pages/`, but static generation, the sitemap, the SEO map export, relationship generation and the highlight API all skip it, so it has no live URL. Set it back to `active` (and regenerate spatial shards + relations) to publish it again.
- `archived`: retained for history and excluded from active relationship generation.

Publication state is independent of significance tier. Changing a tier must not unpublish a page. Pausing a record keeps its page source and URL reserved in the repo while removing it from the live site and sitemap; reactivating restores the same URL. Archiving retains history only.

## Relationship generator and approved network model

The deterministic Node.js generator lives at `scripts/geography/generate-relations.mjs`. Generated relationship output is consumed by destination-page rendering and must never be edited by hand.

### Approved product rule

The approved target behavior for the Europe Explorer destination network is:

- Every individual landing page is one destination with its own representative coordinates. A major city may therefore have several pages for its major landmarks and districts.
- Each eligible destination receives the **eight nearest other eligible destinations in the entire registry**.
- There is no fixed final distance cutoff: candidate discovery expands progressively (30, 50, 70, 100, 150 km, then by the configured growth factor) until eight locale-eligible destinations are found or the full geographic range is exhausted.
- Country and regional borders do not restrict candidate selection.
- Ranking uses only exact Haversine distance. Self-links and duplicate targets are excluded; equal distances use stable destination ID as a deterministic tie-break.
- A locale stops expanding as soon as its eight nearest eligible destinations are known. If a configured radius limit is reached before eight are found, the generator checks the remaining registry as a correctness fallback. If at least eight eligible destinations exist anywhere in the registry for that locale, include exactly the eight nearest; if fewer exist, include all available ones.
- Parent-child relationships, destination type, significance tiers, manual includes/excludes, pinned order, and editorial relevance must not influence the eight-place selection.
- A newly added destination can use the add-only incremental generator. It identifies every existing source whose top-eight list could be changed, then recalculates only those lists plus the new page. Removals, pauses, coordinate edits, or an untrusted generated baseline require full regeneration.
- As local coverage grows, nearby destinations naturally replace distant cities. This is expected behavior, not a manual editorial change.
- Locale-specific output may include only destinations with a real source-implemented or published route in the same locale, according to the registry lifecycle and publication fields.
- Public page requests read precomputed output; they never calculate distances or discover neighbours.

Large cities may have multiple independent destination pages. Four or five major places is a useful editorial starting point, not a hard city-level cap. Existing groups such as Rome may retain six pages when each has a distinct editorial purpose. The eight-link rule applies to each page's outgoing list, not to the number of pages in a city.

The eight-nearest graph offers natural stepping stones across Europe, but nearest-neighbour selection alone does not mathematically guarantee that every node is reachable from every other node. Do not add a distant ninth link to force connectivity; report disconnected components as a separate network-coverage/navigation issue.

### Current implementation status — 4 December 2026

The global nearest-eight implementation is now present in the repository:

- `scripts/geography/generate-relations.mjs` generates every active destination with a real source file and publication state `source_implemented` or `published`.
- The generator has one full-network mode. The former 250 km radius, pilot selector, preview mode, parent-child boosts, and manual include/exclude/pin ranking have been removed from execution.
- The production runtime fetches only the requested per-destination relation shard from the static Pages asset directory. The generated loader contains no shard imports, so relation data is not part of the Functions bundle. The old global files are not part of the production import chain.
- `seo-pages/places/_middleware.js` injects the localized generated discovery section into destination pages that do not already render the shared West Bohemia discovery section. The National Theatre's former manually maintained cards have been replaced by this generated section.
- `npm run geography:generate` performs a full nearest-eight rebuild from the spatial-cell shards.
- `npm run geography:local:generate` independently rebuilds local landmark nearest-eight shards from registry coordinates. It does not read or modify global relation shards, spatial cells, or the source-impact index.
- `npm run geography:generate -- --add <destination-id>` incrementally adds one active destination using the spatial-cell manifest and source-impact index. It updates the new page plus only existing pages whose current top-eight may be displaced.
- Incremental add is valid only when generated relations match the registry immediately before the new destination was added. If that baseline is missing or stale, use full generation.
- The eight-link selection remains strict and global: no country restriction and no editorial or hierarchy weighting. Candidate discovery uses progressive spatial-grid annuli: each source page visits each grid cell at most once, retains discovered candidates, and calculates each source-to-destination Haversine distance once. Locale lists stop independently at eight; the source-page search stops when all of its locales are complete. A full-registry fallback preserves global correctness if a configured search radius is ever lower than the full geographic range. Only active records with implemented/published source files are eligible; locale matching is applied per source page.
- A successful build validates source implementation, not production deployment or Google indexing. Keep `deployment_verified` and `indexing_status` truthful; do not infer them from generated relationships.

### Spatial-shard generation — 4 December 2026

The spatial-shard workflow is now the default full nearest-eight generation path:

- `spatial/manifest.json` and `spatial/cells/<cell-id>.json` partition the 92 currently eligible destinations into 19 occupied one-degree spatial cells. These are technical partitions, not administrative-region boundaries.
- `scripts/geography/find-nearest-spatial.mjs` progressively loads cells by a conservative geographic lower bound. It stops only when no unvisited cell can contain a closer result, preserving exact Haversine ranking and stable-ID tie-breaking.
- `scripts/geography/build-relations-spatial.mjs` performs a full nearest-eight rebuild using only spatial-cell shards. It does not read `relations.json` or `relations-data.js`.
- `tests/geography/spatial-full-generation.test.mjs` compares the complete spatial result with the independent test-only global oracle across the real registry. The previous 87-destination parity check passed before Telč was added. The current 89-destination network is awaiting the post-addition CI validation.
- `spatial/source-index/manifest.json` and its cell shards store each source page's exact eighth-neighbour distance per locale. `scripts/geography/build-source-index.mjs` builds this index; `findPotentiallyAffectedSources` uses conservative cell bounds and per-source thresholds to identify pages that may be displaced by a new destination.
- `npm run geography:generate` is the default full spatial-shard rebuild. `npm run geography:generate:spatial` is an explicit alias. The removed legacy CLI is not available; parity tests import the independent oracle from `tests/geography/helpers/build-relations-oracle.mjs`.
- `npm run geography:spatial:build` / `npm run geography:spatial:check` manage destination spatial shards. `npm run geography:source-index:build` / `npm run geography:source-index:check` manage the source-impact index.
- For one newly added destination, use `node scripts/geography/generate-relations.mjs --add <destination-id>` with both indexes at the immediately preceding registry version. For bulk registry changes, rebuild both spatial and source indexes first, then run `npm run geography:generate`.

The full and incremental generators write only the per-destination relation shards and static runtime loader; the production generator contains no legacy writer or legacy CLI. The comparison oracle is isolated under `tests/geography/helpers/`. The last full geography audit before Telč was added passed 253/258 tests; five known city-page editorial/SEO failures remain (Rumburk, Jaroměř, Litomyšl, Varnsdorf and Vrchlabí). Spatial/source-index checks, the 87-destination full generation and the all-locale parity test passed. The production build was skipped because the full suite retains those five failures. A dedicated Node runtime smoke test exercises every eligible relation shard, each supported locale, the discovery HTML renderer and destination Pages middleware; this is not a substitute for verifying a live Cloudflare deployment.

The legacy `overrides.json` file is retained for historical reference only and is not an input to the generator. Do not use it to change the nearest-eight list.

### Adding a destination

1. Assign a permanent unique `id` (country prefix plus stable slug is the current convention).
2. Add the canonical name, ISO 3166-1 alpha-2 country code, destination type, and verified representative coordinates.
3. Add the canonical route and source file when a page implementation exists.
4. Set `record_status` and `publication_status` accurately. Do not mark a page `published` until its production URL has been verified.
5. Add `parent_id` only when the parent record already exists. This is hierarchy metadata, not a ranking boost.
6. Set only the languages that are actually implemented and published for the destination.
7. Validate the JSON against `registry.schema.json`; check duplicate IDs/routes and likely duplicate places.
8. If this is the only additive registry change and both spatial indexes represent the immediately preceding registry version, run `npm run geography:generate -- --add <destination-id>`. For bulk or non-additive changes, rebuild the spatial and source indexes, then run `npm run geography:generate`. Inspect the new page's list and any existing lists that changed.

The registry has no fixed destination count, country count, or fixed tier ceiling. Adding a record must remain a data operation; it must not require changing generator source code.

### Lifecycle and eligibility

- `candidate`: optional planning record; not eligible for public links.
- `active`: available for relationship generation once its public route and publication state qualify.
- `paused`: stored in the repo but not published. The page source stays in `seo-pages/`, but static generation, the sitemap, the SEO map export, relationship generation and the highlight API all skip it, so it has no live URL. Set it back to `active` (and regenerate spatial shards + relations) to publish it again.
- `archived`: retained for history and excluded from active relationship generation.

A source file or successful build does not prove production deployment. Only genuinely published routes may appear as public clickable destinations. Publication state is independent of significance tier.

### Runtime and validation

- `npm run test:geography` runs the focused geographic-network unit tests.
- Use incremental `--add` only when both spatial indexes represent exactly the registry immediately before the single new destination was added. For bulk registry changes, first run `npm run geography:spatial:build` and `npm run geography:source-index:build`, then `npm run geography:generate`. Coordinate edits, removals, pauses/archives, locale or publication changes, and an untrusted baseline require this full rebuild. Commit registry, indexes, relation shards, and loader together.
- Keep the focused geography tests lean. They cover Haversine distance, global nearest-eight selection, cross-border candidates, locale filtering, self exclusion, deterministic tie-breaking, full-network regeneration, displacement of a former eighth-place destination, progressive expansion, and retention of candidates first discovered by a bounding-box cell before their exact distance enters the radius. Do not duplicate shared behavior in city-specific test files.
- Tests must also cover multi-page cities: pages in the same city are separate candidates at their own coordinates, and parent-child metadata does not alter ranking.
- Public rendering must use the generated output, not a manually maintained list or preview artifact.
- Page requests must not calculate distances or query the destination registry to discover neighbours; they load the precomputed destination shard only.

## Regional hub registry

Regional landing pages have a separate source registry:

- `regions.json` — curated regional records and explicit links to destination IDs.
- `regions.schema.json` — JSON Schema for validating regional records.

Keep this registry separate from `registry.json`: a region is a navigational/editorial layer, not automatically a destination or a map feature. Region membership is explicit and may overlap. A destination can belong to more than one geographic, tourism, cultural, or administrative region; do not force all memberships into the destination registry's single `parent_id`.

### Region record rules

1. Give each region a stable ID and classify it as `administrative`, `geographic`, `tourism`, `cultural`, or `natural`.
2. Use `country_codes` for the countries covered. Cross-border regions may list more than one country.
3. Maintain explicit `destination_ids` and `child_region_ids`; validate every referenced ID against the appropriate registry before publishing.
4. Keep lifecycle and publication state separate. Seed records are candidates, not published pages. Do not invent routes, source files, supported locales, or deployment verification.
5. Use `map_scope` only as a declared scope for a future map integration. A country code is a coarse filter, not a precise regional boundary. Do not present a whole-country map as if it were clipped to a region.
6. Administrative and tourism/geographic regions are different concepts. For example, Provence must not be described as identical to the administrative region Provence-Alpes-Côte d'Azur.
7. Do not derive region membership solely from distance. Use researched boundaries for administrative regions and deliberate editorial membership for tourism/geographic regions.

### Current regional hub implementation

The regional registry now contains active, source-implemented Czech hub pages for:

- Západní Čechy — `/places/czechia/west-bohemia`
- Severní Čechy — `/places/czechia/north-bohemia`
- Jižní Čechy — `/places/czechia/south-bohemia`
- Lipensko — `/places/czechia/lipensko`
- Praha — `/places/czechia/prague`
- Středočeský kraj — `/places/czechia/central-bohemia`
- Východní Čechy — `/places/czechia/east-bohemia`
- Vysočina — `/places/czechia/vysocina`
- Severní Morava a Slezsko — `/places/czechia/north-moravia-silesia`
- Střední Morava — `/places/czechia/central-moravia`

Střední Morava is an editorial tourism-geographic area combining the Olomouc and Zlín administrative regions. Its destination list is maintained in `regions.json` and currently includes the implemented city guides for Olomouc and Prostějov. Vysočina is deliberately a wider tourism-geographic area on the historic Bohemian–Moravian boundary, not a synonym for the present-day administrative region. Its current explicit destination membership includes Jihlava, Telč and Třebíč; membership is maintained in `regions.json` and rendered by the regional page. Telč's historic centre is inscribed on the UNESCO World Heritage List (1992), and its destination guide focuses on the Renaissance square, arcades, chateau and surrounding pond landscape.

Bavaria and Provence remain candidate planning records without public page routes. All regional pages marked `source_implemented` still require independent deployment verification before they can be described as publicly deployed or indexed.
### West Bohemia regional page pilot

The first regional page source is implemented at `seo-pages/places/czechia/west-bohemia.js` for all seven supported locales, using the route `/{lang}/places/czechia/west-bohemia`. The registry record is marked `source_implemented`, not published: deployment and indexability must be verified before changing those states or adding the page to the sitemap.

The page links only to the four existing destination page sources currently selected for this pilot: Plzeň, Karlovy Vary, Mariánské Lázně, and Cheb. The map CTA reuses the established map query parameters and opens a regional focus near 50.05 N, 12.95 E at zoom 8. This is a useful map focus, not a precise regional boundary or a region-only filtered map. Do not describe it as a clipped regional map until the map application supports and verifies that behavior.

Editorial framing is based on the Czech national tourism portal's West Bohemia overview and official regional information. West Bohemia is treated as a geographic/tourism concept spanning parts of the present-day Plzeň and Karlovy Vary administrative regions, not as a current administrative unit.

### Country guide catalogue and welcome-page navigation

The welcome page is the existing Europe Explorer entry point; it is not replaced by a second landing page. Its **Choose an area / Vybrat oblast** action opens a country-guide picker driven by `countries.json`, not by the availability of postal-area map records.

- A country appears as a navigable guide only when it has an actual country-level page route, active catalogue status, a supported locale, and localized name/description for that locale.
- The country catalogue records the route, source file, lifecycle/publication state, deployment verification, supported languages, and localized card copy. Validate it against `countries.schema.json`.
- Do not infer that a country guide exists merely because the map contains postal areas or destination records for that country.
- Do not infer map coverage from the existence of an editorial guide. The country page itself links to the map only through its existing validated deep-link contract and must describe the actual coverage honestly.
- The old country/region/county (Bundesland/Landkreis) dropdown workflow is not the welcome-page navigation model and must not be reintroduced as a parallel country discovery path.
- Adding a new country guide requires a real localized country page plus a corresponding catalogue record. Do not display placeholder links for countries whose country page does not exist.

The picker is an entry into the editorial hierarchy. The country page then links to implemented regional pages and destination pages. Map filtering remains a separate capability inside the interactive map; changing the picker must not alter map data, filters, or behavior.


### Implemented country guides

The following country-level SSR guides are source-implemented for all seven supported locales and are registered in `countries.json`:

- Czechia: `seo-pages/places/czechia.js`
- Slovakia: `seo-pages/places/slovakia.js`
- Austria: `seo-pages/places/austria.js`
- Italy: `seo-pages/places/italy.js`

Slovakia and Italy link only to destination pages that already have source implementations. Austria currently has no regional landing-page routes. Its country guide presents the nine federal provinces as non-clickable editorial cards; featured destinations become links only when their own source pages exist. Vienna and Schönbrunn now have localized destination landing pages and are linked from the country guide. The three new country pages share `seo-pages/_lib/country-guide-renderer.js` and use localized editorial data in `seo-pages/_data/country-guides.js`.

All three new catalogue records are marked `source_implemented` with `deployment_verified: false`. A successful source build or test run does not establish production deployment or search indexing.

### Geographic breadcrumb and editorial page hierarchy

The long-term navigation model is **Europe Explorer welcome page → country index → country page → regional page → destination page**. On a destination page, the region name in the upper geographic identity line is a clickable breadcrumb link when the corresponding regional page exists. On a regional page, the country ancestor is linked to its real country page. The same parent-to-child logic applies consistently at higher levels.

This is a content-rich hierarchy, not a collection of empty directory pages. Every published welcome, country-index, country, region, and destination page must contain its own researched, localized editorial value, clear purpose, and useful onward links. Never publish placeholder pages merely to fill a level in the hierarchy.

Breadcrumbs must be ordinary server-rendered HTML anchors, localized consistently, accessible, and aligned with canonical URLs and hreflang. Add matching Schema.org `BreadcrumbList` data where appropriate. Never link to an unimplemented or unverified placeholder route. Editorial pages should also connect visitors to the interactive map through the existing validated map deep-link mechanism; breadcrumb links and map-discovery links serve different purposes.

The detailed editorial, accessibility, structured-data, and validation requirements are defined in `docs/CITY_LANDING_CONTENT_STANDARD.md`, section 3.4–3.5.


## Global discovery and local city clusters

The registry supports a planned separation between the Europe-wide nearest-eight network and local visitor-area clusters within major cities. The city hub remains global; explicitly assigned local-cluster members are excluded from the global graph as both sources and candidates. Local navigation is rendered separately from the precomputed global relation shards.

The complete architecture, registry contract, generation requirements, first Rome application, and acceptance tests are documented in [Destination discovery scopes](../../docs/DESTINATION_DISCOVERY_SCOPES.md). The Rome area cluster is implemented. The local landmark nearest-eight source code and CI integration are implemented on the current feature branch; no registry records use that mode yet, so the real landmark network remains inactive until pages are registered and deployed.


### Global and local discovery scopes — 7 December 2026

The optional registry property `discovery_scope` preserves the established global behaviour by default: omitted or `global` records participate in the Europe-wide nearest-eight network. Explicit `local_cluster` records are excluded as both global sources and candidates and require a `parent_id` pointing to a global hub. Parent-child metadata alone never changes scope.

The Rome local area cluster now contains only `it-rome-trastevere`; the four older general-area pages (`it-rome-ancient`, `it-vatican`, `it-rome-historic-centre`, and `it-rome-north-villa-borghese`) have been retired and removed from the destination registry. `it-rome` remains global. The hub and remaining Trastevere page receive a separate localized server-rendered local-navigation section. The hub's former manually maintained area list is replaced by the shared renderer.

### Local landmark nearest-eight — implementation status

The current local_cluster behavior for city-area pages remains unchanged. A second local mode is approved for standalone landmark pages:

- City hubs remain global and retain their unchanged global nearest-eight relations.
- Landmark pages use discovery_scope: local_cluster, parent_id equal to the city hub, local_discovery_mode: nearest_eight, and a stable local_discovery_group such as landmarks.
- The city hub lists every eligible landmark page in a dedicated index section placed above its global nearest-eight section. The index is not limited to eight.
- Each landmark page receives up to eight nearest other eligible landmarks from the same parent hub and same local group, ranked by exact Haversine distance from each landmark's own coordinates, with stable-ID tie-breaking. Self-links and duplicates are excluded; candidates are filtered by implemented locale routes.
- If fewer than eight candidates exist, show all available candidates. Each page calculates its list independently; links are not required to be reciprocal.
- The landmark page links separately to its parent city. That parent link does not count toward the eight local landmark peers.
- No landmark may enter the global relation shards, global source-impact index, or any city's global nearest-eight candidate set. Local landmark relations require their own generated output and tests.
- Existing area pages without the new mode keep their current all-members sibling navigation. Do not silently convert them to nearest-eight.

The source implementation now provides `npm run geography:local:generate`, separate per-source shards under `data/geography/local-relations/`, a separate static loader, and localized server-rendered hub/member sections. CI regenerates and verifies these artifacts independently from the global graph. The current registry has no eligible records in `nearest_eight` mode, so no real Rome landmark relations are generated yet. Do not hand-author links or mark the feature active until landmark records are added, CI passes, and deployed pages are verified.


Spatial shards, source-impact indexes, global relation shards, and the generated loader are rebuilt from global-scope eligible records only. Incremental `--add` remains available for one new global destination only; local-cluster additions and any scope/parent reassignment require a full spatial-index, source-index, and nearest-eight rebuild. Ordinary destinations without `discovery_scope` need no change to their normal creation workflow.

The current registry keeps the Rome city hub global, Trastevere as its remaining all-members area page, and the separately registered Rome landmark nearest-eight group. Do not mark the feature production-verified until the migration commit passes CI/build and the deployed Rome hub/member pages have been checked. The interactive map and its deep-link contract are unchanged.


## Global nearest-eight destination photography

The global nearest-eight cards reuse the representative hero photography already declared by destination landing pages:

- `data/geography/destination-photos.json` is a generated index keyed by stable destination ID. It contains only images with a Wikimedia Commons file page, author, explicit reuse license and license URL.
- `scripts/geography/generate-destination-photos.mjs` reads each eligible global destination's source file and extracts its existing `PHOTO` metadata. It does not choose, download, modify or invent images.
- `npm run geography:photos:generate` refreshes the index. The normal `npm run build` runs this generator automatically before Vite builds.
- `npm run geography:photos:check` verifies that the committed index matches current landing-page photo metadata. `npm run test:geography` runs this check before the geography tests.
- The shared `seo-pages/_lib/destination-discovery.js` renderer uses the indexed image and displays a separate Wikimedia file-page and license attribution beneath each photo card. A destination without complete reusable photo metadata keeps its text-only card.
- New destination pages should continue to define a complete `PHOTO` object with `src`, `filePage`, `author`, `license`, and `licenseUrl`. The generator automatically adds eligible photos; no manual nearest-eight list or relationship data is changed.

This is strictly a presentation enhancement. It does not modify global/local discovery scope, nearest-eight eligibility, Haversine ranking, locale filtering, relation shards, spatial indexes, destination coordinates, or map data.
