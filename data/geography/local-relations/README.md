# Local landmark relation shards

This directory contains generated per-source local nearest-eight relationships for destinations with:

- `discovery_scope: "local_cluster"`
- `local_discovery_mode: "nearest_eight"`
- a stable `local_discovery_group`
- a valid global `parent_id`

The generator is `npm run geography:local:generate`. It ranks only eligible members of the same parent and group using exact Haversine distance, with destination ID as the deterministic tie-break. Locale availability is applied per source and target.

These shards are deliberately separate from `data/geography/relations/`, the global spatial-cell shards, and the global source-impact index. Do not edit generated JSON by hand. The current registry may contain no eligible landmark pages yet; in that case this directory contains only this README and the generated loader has no relation imports.
