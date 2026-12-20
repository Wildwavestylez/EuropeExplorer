# SEO Landing Page Deactivation Prompt

Use this prompt when a destination or landmark should be removed from the public SEO layer but retained in the Europe Explorer repository.

> Deactivate the SEO landing page(s) for **[DESTINATION NAME / ID]** in Europe Explorer. Find the exact record(s) in `data/geography/registry.json`, set `record_status: "paused"`, increment `registry_version` once for the registry change, and update `updated_at`. Keep the page source, route, and registry history intact. Do not delete files or move the destination to the PSČ layer unless explicitly requested; PSČ coverage is a separate map/data task. Apply the repository's approved lifecycle rules so paused records are excluded from static page generation, sitemap, SEO map export, global/local relationship generation, and highlight API as applicable. Preserve unrelated records and editorial content.

## Required regeneration and verification

Pausing is a non-additive registry change. **Do not repeat the earlier incomplete pattern of committing only the registry status and then trying to repair CI by hand-editing generated files or sitemap entries.** Historical pause commits initially changed only `registry.json`; CI exposed stale generated outputs, and the sitemap needed a separate correction. The current prompt requires the complete generated-data refresh in the same change series.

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
8. If any check or CI fails, inspect the failure, correct the source/generator issue, regenerate affected outputs using the approved scripts, and rerun checks/CI. Wait for a final **PASS** before marking the work complete. Commit the registry and all generated artifacts together; never hand-edit generated files.
9. Report the exact IDs/names changed, CI result, commit SHA, and whether production/live URL verification was performed. Do not claim production removal or deployment verification solely from source changes or CI.

## Quick reference

- **Pause / deactivate:** `record_status: "paused"`
- **Keep:** registry record, source file, route reservation, history
- **Exclude from public output:** generated page, sitemap, SEO map export, global/local relationships, highlight API
- **Never:** delete the source, manually edit generated artifacts, use incremental `--add` for a pause, or stop after a registry-only commit
- **Reactivate:** set back to `active` and regenerate required spatial/source indexes, global/local relations, SEO map, sitemap, and static build outputs
