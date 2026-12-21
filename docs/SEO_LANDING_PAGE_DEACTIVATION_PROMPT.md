# SEO Landing Page Deactivation Prompt

Use this prompt when a destination or landmark should be removed from the public SEO layer but retained in the Europe Explorer repository.

> Deactivate the SEO landing page(s) for **[DESTINATION NAME / ID]** in Europe Explorer. Find the exact record(s) in `data/geography/registry.json`, set `record_status: "paused"`, increment `registry_version` once for the registry change, and update `updated_at`. Keep the page source, route, and registry history intact. Do not delete files or move the destination to the PSČ layer unless explicitly requested; PSČ coverage is a separate map/data task. Apply the repository's approved lifecycle rules so paused records are excluded from static page generation, sitemap, SEO map export, global/local relationship generation, and highlight API as applicable. Preserve unrelated records and editorial content.

## Proven workflow (based on previous deactivations)

Follow the sequence below on `main`, matching the repository's established direct-commit workflow:

1. Find and confirm the exact registry records by ID and display name. Check prior deactivation commits for precedent; do not infer IDs from names alone.
2. Make the registry change: pause only the intended record(s), increment `registry_version` once, and update `updated_at`. Commit the registry source change directly to `main`.
3. Regenerate all dependent generated outputs from the updated registry using repository scripts (see the required commands below). Commit generated artifacts in a follow-up direct commit to `main` if the repo's established generator workflow produces them separately. Do not manually patch generated files.
4. Check the CI run for the source commit and for the final regeneration commit. Wait for the final relevant validation run to complete with **PASS / success**; queued, cancelled, or registry-only CI is not final completion.
5. Report the exact IDs/names, source and regeneration commit(s), final CI run number and result, and whether live URL/deployment checks were performed. CI PASS alone is not proof of production removal.

Previous examples to consult for the registry-only pause step:
- Lipnice town + castle: `f6c0da4b62af7d3c3d9ffcc5d14af532ccd54420`
- Pernštejn castle: `eaa0951cf4c02b49be45676e18a79314bdf4d562`
- Mohelenská hadcová step: `2086a44ea5c37925f7a19dfe4bbefb824d391629`

Related follow-up regeneration examples from the Lipnice deactivation:
- Full nearest-eight relation rebuild: `3b91b80e7f524ad5a2daad14541a35bff06de659`
- Enforce full refresh for paused destinations: `ec2102770e6ce6e50c741afc1b9e22a2f5276596`
- Sitemap regeneration after pausing pages: `ab97cea3dda60a0775d60e9dd58107c524f4f2e8`

## Required regeneration and verification

Pausing is a non-additive registry change. **Do not stop after the registry commit or try to repair CI by hand-editing generated files or sitemap entries.** Historical pause commits initially changed only `registry.json`; follow-up generation was needed to refresh dependent outputs. The complete generated-data refresh is required before declaring the task finished.

1. Validate `data/geography/registry.json` against its schema and confirm the exact intended IDs/names and that no unrelated record changed.
2. Rebuild the spatial and source-impact indexes from the updated registry:
   - `npm run geography:spatial:build`
   - `npm run geography:source-index:build`
3. Run the full global relation regeneration (never incremental `--add` for a pause):
   - `npm run geography:generate`
4. Regenerate local landmark relations too, because paused records must be removed from local outputs where applicable:
   - `npm run geography:local:generate`
5. Refresh generated SEO map output and sitemap:
   - `npm run geography:seo-map:build`
   - `npm run sitemap:generate`
6. Run the repository build/prebuild so generated static SEO pages, copied public relation assets, photos, and all other build-time outputs are refreshed:
   - `npm run build`
7. Check generated artifacts rather than editing them:
   - `npm run geography:spatial:check`
   - `npm run geography:source-index:check`
   - `npm run geography:seo-map:check`
   - `npm run sitemap:check`
   - `npm run test:geography`
   - relevant destination-page tests and the full GitHub Actions validation CI
8. If any check or CI fails, inspect the failure, correct the source/generator issue, regenerate affected outputs using the approved scripts, and rerun checks/CI. Wait for a final **PASS** before marking the work complete. Commit the registry and all generated artifacts; never hand-edit generated files.
9. Report the exact IDs/names changed, CI result, commit SHA(s), and whether production/live URL verification was performed. Do not claim production removal or deployment verification solely from source changes or CI.

## Quick reference

- **Pause / deactivate:** `record_status: "paused"`
- **Keep:** registry record, source file, route reservation, history
- **Exclude from public output:** generated page, sitemap, SEO map export, global/local relationships, highlight API
- **Never:** delete the source, manually edit generated artifacts, use incremental `--add` for a pause, or stop after a registry-only commit
- **Reactivate:** set back to `active` and regenerate required spatial/source indexes, global/local relations, SEO map, sitemap, and static build outputs
