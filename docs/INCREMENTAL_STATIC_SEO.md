# Incremental Static SEO Build

## Purpose

Europe Explorer publishes a complete static SEO site, but adding one destination must not trigger a render and HTML validation of every existing destination. The static generator should render only the destinations affected by the change while assembling a complete production artifact from a verified prior baseline.

This document describes the production contract implemented by `scripts/geography/generate-static-seo.mjs` and the geography workflow.

## Normal new-destination flow

1. Register and implement the new destination with stable ID, verified coordinates, valid route(s), and the required localized page sources.
2. Run the incremental geography update for the new destination using `npm run geography:generate -- --add <destination-id>`.
3. Calculate the new destination's **exactly eight nearest eligible destinations by Haversine distance**, where at least eight candidates exist. This is the new destination's own Nearest 8 list.
4. Update the new destination's relation shard and all existing relation shards whose Nearest 8 actually changes. Update only the required spatial/source-index shards, manifests, map/export data, and generated loader artifacts as the incremental planner determines.
5. Pass the new destination ID, the IDs of actually affected existing destinations, and any changed regional hub page IDs to the static SEO generator as render targets.
6. Render the selected destinations in all seven supported locales: cs, de, en, es, fr, it, nl.
7. Assemble the full production static output by copying unaffected HTML pages from the restored cache baseline, then replacing only selected target pages with newly rendered output.
8. Run targeted checks for the updated geography and pages, build the production application, upload the complete artifact, deploy, and perform live smoke checks.

## Render scope

For a normal additive destination change, the render scope is:

- the newly added/changed destination;
- existing destinations whose own Nearest 8 relations were proven to change;
- a regional hub whose own page source/listing changed as part of the destination registration;
- all seven localized variants for each selected destination.

The render scope is **not** all destinations, all HTML files, or all locale-page combinations in the registry.

The following operations must not be performed on unaffected cached pages in an incremental run:

- importing their page source or rendering their SSR/static response;
- recomputing their render signature;
- revalidating their HTML output;
- running unrelated city-specific page contracts.

Copying unaffected cached files into the complete deployment directory is necessary artifact assembly, not rendering or validation.

## Cache baseline and safety

Incremental output is valid only when a previous complete baseline is available.

The required previous baseline is calculated from **unaffected targets only**. A newly added or changed destination selected for the current render is expected to have no prior HTML entry; it must not make an otherwise complete unaffected baseline appear incomplete. Every unaffected destination/locale entry and its cached file must still exist, or the incremental build fails safely.

The generator must fail safely when:

- no incremental target IDs were selected;
- a target ID is not a registered static SEO destination;
- the cache manifest is incomplete for unaffected destinations/locales;
- any required unaffected cached HTML file is missing;
- the build cannot determine the changed-file set or compare the previous registry safely.

Do not publish a partial site or silently treat a missing cache entry as a valid page. An explicit full static SEO rebuild is required to establish or repair a complete baseline.

The cache manifest should retain valid entries for unaffected pages and update entries only for newly rendered targets. Cache invalidation and route removal must preserve correctness; stale routes must not be left in the final output.

## When a full static SEO rebuild is required

Switch out of incremental rendering and establish a new complete baseline when a shared dependency can change the HTML of all or many pages, including:

- `scripts/geography/generate-static-seo.mjs`;
- `scripts/geography/static-seo-targets.mjs`;
- `seo-pages/places/_middleware.js`;
- `functions/_middleware.js`;
- shared destination/local discovery renderers;
- shared country/region guide renderer;
- shared region render metadata used to produce page output, such as region IDs, active/publication status, routes, aliases, and source-file mappings.

Changes limited to a region's `destination_ids` membership or a destination's breadcrumb-area assignment do not alter the shared renderer output by themselves. The affected regional hub or destination page is added as an explicit static render target; its HTML is rebuilt alongside the new destination and genuinely affected Nearest 8 pages. Shared region metadata and breadcrumb area labels remain global dependencies and still require a full baseline refresh when changed. Removing a destination from the active target registry also requires a full refresh so stale cached HTML cannot survive.

A full rebuild may also be required when the cache baseline is missing/incomplete, or when a non-additive geography change cannot be safely covered by the incremental planner.

A full geography audit and a full HTML render are distinct operations. Run only the full checks required by the change type; do not make a normal one-city addition run every global audit and render by default.

## Geography update scope and correctness

- The Nearest 8 calculation is based on Haversine distance and the eligible global destination set, not arbitrary country or region boundaries.
- The new destination receives its own nearest-eight relation.
- Existing destination shards are updated only when the incremental planner identifies a real change in their ordered nearest-eight result.
- The planner/writer must preserve completeness: do not skip a potentially affected source destination merely to make the update faster.
- If the incremental planner cannot prove that all affected relation shards are covered, use the appropriate full geography regeneration as a safe fallback. This does not automatically mean a full static HTML render is required unless shared page output or render dependencies changed.
- Generated relation shards, spatial/source-index manifests, and loader outputs must be produced by the repository scripts. Do not hand-edit generated files or the loader.

## CI contract

For an ordinary additive destination update, CI should:

- select the changed destination and genuinely affected destination/page tests;
- verify the incremental geography output and changed relation shards;
- run focused page contract/SSR checks for selected pages across all seven locales;
- verify static SEO target selection and cache-baseline safety;
- build the production application and complete static artifact;
- deploy the complete artifact;
- run live production smoke checks for sitemap, destination, Nearest 8 and relevant map deep links.

CI should not render or HTML-validate every unrelated page during a normal incremental addition. Nor should it run unrelated legacy editorial tests as a blocking gate for the current destination; any legacy report should remain explicitly non-blocking if the workflow defines it that way.

Full geography, registration, Nearest 8, sitemap/map audits or a full static SEO rebuild are appropriate for explicit full refreshes, migrations, relevant shared dependency changes, or cases where the incremental planner/baseline cannot safely establish correctness. The workflow should make this decision through its change selector and incremental/full flags, not by defaulting every registry addition to a global audit.

## Implementation references

- Static generator: `scripts/geography/generate-static-seo.mjs`
- Target selection: `scripts/geography/static-seo-targets.mjs`
- Incremental geography planner/generator: `scripts/geography/generate-relations.mjs`
- Incremental plan writer: `scripts/geography/write-incremental-plan.mjs`
- Workflow: `.github/workflows/deploy.yml`
- City production prompt: `docs/PROMPT_CITY_LANDING_PAGE.md`

## Change discipline

When changing this contract:

1. Update the implementation and focused tests together.
2. Verify target selection includes the new destination and every actually affected page, without adding unrelated destinations.
3. Verify unaffected HTML is restored from baseline and not rendered/validated.
4. Verify a missing/incomplete baseline fails safely and shared render dependency changes trigger full refresh.
5. Run the relevant CI workflow and confirm the build and live deployment before declaring the change complete.


## Zero-target incremental CI builds

A workflow/documentation/test-only change can require the production build and deployment checks while selecting no destination HTML for rerender. In that case CI may set `EE_STATIC_SEO_ALLOW_EMPTY_TARGETS=true`: the generator must still require and verify a complete restored cache baseline, stage every unaffected cached HTML file into the full artifact, render exactly zero destination pages, and report zero rendered / all cached. This exception is not allowed for an ordinary destination addition, pending registration, or page-source change; those must select at least one valid target. Without the explicit flag, an empty incremental target set remains a hard failure.
