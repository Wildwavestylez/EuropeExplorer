# Geographic SEO destination registry

This directory contains the editable source data for the Europe Explorer geographic network between destination landing pages. It is deliberately separate from the interactive map dataset.

## Files

- `registry.json` — canonical, open-ended catalogue of SEO destinations and candidate records.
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
- `npm run geography:pilot` is a narrowly scoped exception for the Plzeň pilot only. It writes the production-consumed `relations.json` for `cz-plzen` using source-implemented destination pages, and is allowed only while the pilot destinations are being verified. Do not expand this mode to other pages or treat it as the normal production generation path. After the pilot destinations are independently verified, mark their registry publication states accurately and switch to `npm run geography:generate`.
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
