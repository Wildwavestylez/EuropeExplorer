# Geographic SEO destination registry

This directory contains the editable source data for the Europe Explorer geographic network between destination landing pages. It is deliberately separate from the interactive map dataset.

## Files

- `registry.json` — canonical, open-ended catalogue of SEO destinations and candidate records.
- `countries.json` — catalogue of implemented country-level editorial guide pages used by the welcome-page area picker.
- `countries.schema.json` — JSON Schema for the country guide catalogue.
- `registry.schema.json` — JSON Schema for validating the registry structure.
- `overrides.json` — manual relationship decisions (include and exclude) that must survive regeneration.

Generated relationships will be stored separately (planned: `relations.json`). Never edit generated output by hand.

## Current seed

The initial registry was populated from the existing `functions/[lang]/places/**` landing-page source files present on the main branch on 2026-12-01. It contains 27 destination records across Czechia, Italy/Vatican City, and Slovakia.

The source inventory proves that the page implementation exists in the repository. It does **not** prove that every route is deployed, returns a successful production response, or is indexed by Google. Those states are tracked separately in each record.

Some initial significance tiers and destination classifications are provisional editorial metadata. They are editable and must not be treated as hard-coded eligibility rules.

## Adding a destination

1. Assign a permanent unique `id` (country prefix plus stable slug is the current convention).
2. Add the canonical name, ISO 3166-1 alpha-2 country code, destination type, editable significance tier, and representative coordinates.
3. Add the canonical route and source file when a page implementation exists.
4. Set `record_status` and `publication_status` accurately. Do not mark a page `published` until its production URL has been verified.
5. Add `parent_id` only when the parent record already exists in this registry. Use `null` when no registered parent exists.
6. Set the supported languages that are actually implemented; do not claim a locale exists merely because it is globally supported.
7. Validate the JSON against `registry.schema.json` and check for duplicate IDs, routes, and likely duplicate places before committing.

The registry has no fixed destination count, country count, or fixed tier ceiling. Adding a record must remain a data-only operation; it must not require changing generator source code.

## Lifecycle

- `candidate`: optional planning record; not a mandatory approval queue.
- `active`: eligible to be considered by the network once the page and publication state qualify.
- `paused`: temporarily excluded from new automatic relationships.
- `archived`: retained for history and excluded from active relationship generation.

Publication state is independent of significance tier. Changing a tier must not unpublish a page. Pausing or archiving a record must not silently delete its page, change its URL, or remove it from the sitemap.

## Important implementation boundary

This commit establishes the registry data foundation. It does not yet connect the registry to production page rendering, generate `relations.json`, change existing landing pages, alter sitemap generation, or deploy a release controller. Those are subsequent implementation steps and must be tested separately. The current landing-page routes and map application remain unchanged.


## Relationship generator

The deterministic Node.js generator lives at `scripts/geography/generate-relations.mjs`.

- `npm run test:geography` runs the focused unit tests.
- `npm run geography:generate` writes production `relations.json`; only active records with `publication_status: "published"` and `deployment_verified: true` are eligible.
- `npm run geography:preview` is run manually when destination data or editorial overrides change. It writes `relations.preview.json` and additionally allows `source_implemented` records so relationships can be inspected before production verification. Preview output is explicitly marked and must never be wired into public rendering.
- `npm run geography:pilot` is a narrowly scoped exception for an explicitly selected pilot group while destination pages are being verified. The CLI accepts one or more comma-separated source IDs, for example `node scripts/geography/generate-relations.mjs --pilot=cz-plzen,cz-cheb,cz-marianske-lazne,cz-karlovy-vary`. It writes only those selected source destinations to the production-consumed `relations.json`, using source-implemented destination pages. Do not treat this mode as the normal production generation path. After the pilot destinations are independently verified, mark their registry publication states accurately and switch to `npm run geography:generate`.
- `npm run geography:generate` is also an explicit manual content operation. Commit the generated production `relations.json` with the registry/override change. Routine deployments and page requests do not regenerate relationships.

The first editable operating defaults are a 250 km radius and at most 8 links per page. These are pilot parameters, not fixed limits or Google guidance. The list is intentionally straightforward: select up to 8 eligible destinations and sort them from nearest to farthest by exact Haversine distance. Displayed distances are rounded to whole kilometres using standard rounding. Parent-child relationships and manual `include` entries may add relevant candidates beyond the radius, but do not change the nearest-first order. Manual `exclude` always wins. All relationships are locale-aware, self-links are excluded, and generation is a separate build/content operation; page requests never calculate distances or discover neighbours.

Manual override format (optional `include` and `exclude` only):

```json
{
  "version": 1,
  "destinations": {
    "cz-plzen": {
      "include": ["cz-karlovy-vary"],
      "exclude": ["cz-ostrava"]
    }
  }
}
```

The generator validates override IDs and fails closed if radius or link limits are not configured. It does not modify page functions, map data, sitemap, or runtime behavior.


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

### Current regional pilot

The initial registry seeds four unpublished candidate records: Západní Čechy, Jižní Čechy, Bavorsko, and Provence. The two Czech examples reuse existing destination IDs where they are available. The Bavaria and Provence records are planning seeds without destination membership or page implementation.

This is a data-model foundation only. It does not create public routes, alter destination relationships, change the interactive map, or add regions to the sitemap. Those steps require separate implementation and validation.


### West Bohemia regional page pilot

The first regional page source is implemented at `functions/[lang]/places/czechia/west-bohemia.js` for all seven supported locales, using the route `/{lang}/places/czechia/west-bohemia`. The registry record is marked `source_implemented`, not published: deployment and indexability must be verified before changing those states or adding the page to the sitemap.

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

- Czechia: `functions/[lang]/places/czechia.js`
- Slovakia: `functions/[lang]/places/slovakia.js`
- Austria: `functions/[lang]/places/austria.js`
- Italy: `functions/[lang]/places/italy.js`

Slovakia and Italy link only to destination pages that already have source implementations. Austria currently has no destination landing-page routes in its country folder, so its featured places are deliberately non-clickable editorial cards; they must not be converted into links until their own pages exist. The three new country pages share `functions/_lib/country-guide-renderer.js` and use localized editorial data in `functions/_data/country-guides.js`.

All three new catalogue records are marked `source_implemented` with `deployment_verified: false`. A successful source build or test run does not establish production deployment or search indexing.

### Geographic breadcrumb and editorial page hierarchy

The long-term navigation model is **Europe Explorer welcome page → country index → country page → regional page → destination page**. On a destination page, the region name in the upper geographic identity line is a clickable breadcrumb link when the corresponding regional page exists. On a regional page, the country ancestor is linked to its real country page. The same parent-to-child logic applies consistently at higher levels.

This is a content-rich hierarchy, not a collection of empty directory pages. Every published welcome, country-index, country, region, and destination page must contain its own researched, localized editorial value, clear purpose, and useful onward links. Never publish placeholder pages merely to fill a level in the hierarchy.

Breadcrumbs must be ordinary server-rendered HTML anchors, localized consistently, accessible, and aligned with canonical URLs and hreflang. Add matching Schema.org `BreadcrumbList` data where appropriate. Never link to an unimplemented or unverified placeholder route. Editorial pages should also connect visitors to the interactive map through the existing validated map deep-link mechanism; breadcrumb links and map-discovery links serve different purposes.

The detailed editorial, accessibility, structured-data, and validation requirements are defined in `docs/CITY_LANDING_CONTENT_STANDARD.md`, section 3.4–3.5.
