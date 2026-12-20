# SEO Landing Page Deactivation Prompt

Use this prompt when a destination or landmark should be removed from the public SEO layer but retained in the Europe Explorer repository.

> Deactivate the SEO landing page(s) for **[DESTINATION NAME / ID]** in Europe Explorer. Find the exact record(s) in `data/geography/registry.json`, set `record_status: "paused"`, and keep the page source, route, and registry history intact. Do not delete files or move the destination to the PSČ layer unless explicitly requested; PSČ coverage is a separate map/data task. Apply the repository's approved lifecycle rules so paused records are excluded from static page generation, sitemap, SEO map export, global/local relationship generation, and highlight API as applicable. Preserve unrelated records and editorial content. Because pausing is a non-additive registry change, perform the required full regeneration of affected geography/spatial/source indexes and relation outputs—never use the incremental `--add` path or hand-edit generated files. Validate the registry and generated outputs, run the relevant tests/CI, fix failures, and wait for a final **PASS**. Report the exact IDs/names changed, CI result, and commit SHA. Do not claim production removal or deployment verification solely from source changes or CI; state that separately if live verification has not been done.

## Quick reference

- **Pause / deactivate:** `record_status: "paused"`
- **Keep:** registry record, source file, route reservation, history
- **Exclude from public output:** generated page, sitemap, SEO map export, relationships, highlight API
- **Never:** delete the source, manually edit generated artifacts, use incremental `--add` for a pause
- **Reactivate:** set back to `active` and regenerate required spatial shards and relations
