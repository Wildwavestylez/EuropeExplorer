# Destination discovery scopes — global network and local city clusters

**Status:** Existing Rome area cluster is implemented. The isolated local landmark generator, renderer, loader, tests, and CI integration are implemented on the current feature branch; CI and production verification are pending. The current registry does not yet contain eligible `nearest_eight` landmark records.  
**First application:** Rome (IT), with Trastevere as the remaining visitor-area page and a separate landmark nearest-eight group.  
**Scope:** Destination landing-page discovery only. The interactive map and its data remain out of scope.

## 1. Why two discovery scopes are needed

Europe Explorer has two different visitor-navigation jobs:

1. A destination such as Rome should connect to other independent places in Europe and its surrounding region.
2. A page describing one part of a large city should help visitors move between the city's other visitor areas without pretending that each district is an independent nearby town.

These jobs must not compete for the same eight links. A city's internal area pages therefore need a separate local cluster network.

## 2. Registry model

Add an optional destination property named `discovery_scope`:

- `global` — participates in the Europe-wide nearest-eight network as both a source and a candidate. This is the default for existing records when the property is absent.
- `local_cluster` — excluded from the global nearest-eight network as both a source and a candidate. It participates only in the local cluster identified by its `parent_id`.

The property is navigational metadata only. It must not change publication eligibility, significance, editorial quality, map visibility, canonical URLs, sitemap membership, or indexing state.

A local-cluster member must have a valid `parent_id` referencing its global hub. The parent remains a normal global destination. A local-cluster member must never be allowed to become a parent of another local cluster in the first implementation; this keeps the model simple and prevents nested cluster ambiguity.

The hub's `parent_id` remains null unless it has a separate genuine parent in the wider destination hierarchy.

## 3. Global nearest-eight rules remain unchanged

The existing global network continues to follow the exact nearest-eight contract:

- Every eligible `global` destination receives up to eight nearest other eligible `global` destinations per supported locale.
- Ranking remains exact Haversine distance, with stable destination-ID tie-breaking.
- No country, region, parent-child, type, significance, editorial, or manual weighting is introduced.
- No fixed final distance cutoff is introduced.
- The eight-link count applies only to the global discovery section.
- Local-cluster members are excluded from both sides of the global graph. They cannot appear in another city's global list and cannot displace a real town or city from a global top-eight list.

The spatial index may retain all eligible records for technical reuse, but the nearest-neighbour selector must explicitly filter candidates by global scope. Global source generation and the source-impact index must likewise contain only global-scope records.

## 4. Local cluster rules

Local clusters are independent of the global nearest-eight graph and are scoped by the relationship to a city hub. They support two explicit local discovery modes; these modes must never be inferred from proximity or from parent_id alone.

**Mode A — all_members (existing city-area behavior):**

- The global hub links to every eligible local-cluster member in a dedicated local-area section.
- Each local-cluster member links back to its hub and to the other eligible members of the same area cluster.
- These links are not distance-ranked, have no distance label, and do not count toward either nearest-eight graph.
- This preserves the current Rome visitor-area cluster behavior unless a separate migration explicitly changes it.

**Mode B — nearest_eight (new landmark behavior):**

- The global hub links to **all** eligible landmark pages in a dedicated landmark index; the index is not capped at eight.
- Each landmark page links to up to eight nearest other eligible landmark pages from the same parent hub and the same explicit local_discovery_group.
- Candidate ranking uses exact Haversine distance from each landmark's own verified coordinates, with stable destination ID as the tie-break. Exclude self and duplicates; filter by real route availability in the requested locale.
- If fewer than eight eligible peers exist, show all available peers. There is no artificial distance cutoff and no padded ninth-or-farther link.
- Each landmark page computes its own list independently. Links are directed and need not be reciprocal.
- A separate link back to the parent city is required and does not count among the eight landmark peers.
- Area pages, ordinary city pages, surrounding towns, landmarks from other parent cities, and members of another local discovery group are never candidates.

The registry uses discovery_scope: local_cluster to exclude both local modes from the global graph. local_discovery_mode distinguishes the behavior (all_members or nearest_eight); local_discovery_group partitions nearest-eight candidates under the same parent hub (for example, landmarks). Existing local-cluster records without these optional properties retain the existing all-members behavior during migration.

If a hub has no local members, no corresponding local section is rendered. If a member is not implemented in the requested language, it is omitted from that locale's section and cannot be a locale candidate.

## 5. Runtime rendering

Keep the existing global renderer responsible only for global nearest-eight relationships.

The local renderer must support the two explicit local modes independently:

- For all_members, render the hub's complete area index and the member's hub/sibling navigation, preserving current behavior.
- For nearest_eight, render the hub's complete landmark index (not capped at eight) and each landmark page's precomputed local nearest-eight peers from the same parent and local_discovery_group.
- Keep the parent-city link separate from the eight peer links.
- Use the shared visual language, localized accessible HTML anchors, responsive layout, escaping, and server-rendered output. Do not assemble links in client-side JavaScript.
- Avoid duplicate custom and generated sections. Keep global nearest-eight, local area navigation, and local landmark nearest-eight visually and semantically distinct.

Local nearest-eight must be precomputed or loaded from a deterministic generated artifact; page requests must not calculate Haversine distances or scan the full registry at runtime. The local generator must not read or write the global relation shards or change the global source-impact index.

The middleware/rendering layer must inject each applicable section independently. A page may legitimately render a global section, an all-members area section, a landmark index, a local landmark nearest-eight section, or an applicable combination without duplicating any section.

## 6. Incremental and full generation

Changing a destination's discovery scope changes graph membership and can alter many existing global top-eight lists. Therefore:

- Any bulk assignment of local_cluster, global/local scope change, or parent-cluster reassignment requires a full global relation rebuild because global eligibility may change.
- Rebuild global spatial/source-impact indexes and global relation shards from global-scope records only; local landmark generation must use a separate index/artifact and must not contaminate the global indexes or shards.
- The add-only global path may be used only for a newly added global destination when both global indexes represent the immediately preceding registry version.
- A newly added local member must never enter global source-impact indexes or global relation shards.
- Adding/removing/changing coordinates, locale availability, publication state, parent, or local discovery group for a landmark requires the local landmark relationship output to be updated for every potentially affected landmark in that same parent/group. If a complete incremental impact set cannot be proven, rebuild the affected local group (or all local groups as a safe fallback).
- Add tests proving global exclusion, exact global parity, same-parent/same-group local candidate isolation, local Haversine ranking, locale filtering, self/duplicate exclusion, fewer-than-eight behavior, and independent directed lists.

Do not hand-edit generated relation shards or the generated loader.

## 7. First application: Rome

Keep `it-rome` as a global destination. Its European discovery list should be based on genuinely nearby independent destinations in Lazio and elsewhere in Europe as the registry grows.

Keep `it-rome-trastevere` as the remaining `all_members` Rome-area page with `parent_id: "it-rome"`. The four older general-area pages (`it-rome-ancient`, `it-vatican`, `it-rome-historic-centre`, and `it-rome-north-villa-borghese`) have been retired and removed from the registry and sitemap. The Rome hub's area index therefore links to Trastevere only; Trastevere links back to Rome. The separate Vatican Museums, Sistine Chapel, St Peter's Basilica, and St Peter's Square pages remain standalone landmarks in the landmark group. The local cluster must not include nearby independent destinations such as Tivoli, Civitavecchia, Frascati, or the Lido di Ostia / Ostia Antica destinations if and when those receive their own independent landing pages. Those belong in the global geographic network, not inside the Rome-area cluster.

Do not conflate Lido di Ostia (the coastal district/resort area) with Ostia Antica (the archaeological site). If both become destinations, they require separate records and editorial scopes.

### Rome landmark group — approved target behavior

Rome's existing area pages keep Mode A (all_members) unless separately reviewed. Standalone landmark pages such as the Colosseum, Pantheon, Trevi Fountain, and Roman Forum belong to a distinct Mode B group under it-rome:

- discovery_scope: local_cluster
- parent_id: it-rome
- local_discovery_mode: nearest_eight
- local_discovery_group: landmarks

The Rome hub renders a dedicated list of all eligible Rome landmark pages **above** its unchanged global nearest-eight section. Each Rome landmark page receives up to eight nearest landmark peers from the Rome landmarks group only. Trastevere, Tivoli, Frascati, Civitavecchia, and other independent towns are not candidates in this landmark list.

The source implementation now includes a separate local relation generator (`npm run geography:local:generate`), per-source local relation shards and loader, localized server-rendered landmark sections, and independent CI generation/verification. The current registry has no records assigned to `local_discovery_mode: nearest_eight`, so no real Rome landmark graph is generated yet. CI and production deployment verification remain pending; do not mark the feature active until eligible landmark records are added and the deployed pages are verified.


## 8. SEO and publication safeguards

- Local-cluster links are ordinary crawlable HTML anchors with the correct localized routes.
- Every page keeps its own canonical URL, hreflang set, title, description, structured data, and sitemap entry.
- Local clustering does not create new URLs or automatically publish candidate pages.
- A source implementation is not proof of production deployment or Google indexing. Keep deployment and indexing fields truthful.
- The local section must provide useful navigation, not replace substantive page content.
- Do not add a separate monument page merely to fill a cluster. Create a page only where there is distinct search intent and enough unique editorial value.

## 9. Acceptance criteria

The implementation is complete only when all of the following hold:

1. Registry schema accepts the new scope property and rejects unsupported values.
2. Existing records without the property continue to behave as `global`.
3. Every `local_cluster` record has a valid global parent.
4. Global source generation excludes local-cluster members.
5. Global candidate selection excludes local-cluster members.
6. Source-impact indexing excludes local-cluster members as global sources.
7. Full generation, incremental-add guards, generated shards, and loader agree on scope.
8. The global nearest-eight oracle and spatial implementation produce identical results for the global-only registry.
9. Local cluster rendering is separate from global rendering, localized, escaped, server-rendered, and cluster-contained.

10. Existing all_members area clusters preserve their current complete local navigation behavior.
11. nearest_eight landmark groups are isolated by both parent hub and local group ID, use exact Haversine ranking, and never leak into the global graph.
12. City hubs render all eligible landmark links in a dedicated section above (not merged with) the global nearest-eight section.
13. Each landmark page renders up to eight local peers plus a separate parent-city link; locale filtering, directed/non-reciprocal selection, and fewer-than-eight cases are tested.
14. Middleware injects sections without duplicating existing custom sections.
15. Rome hub and area pages render the intended local network in all seven supported languages.
16. Sitemap, canonical/hreflang behavior, map deep links, and the interactive map remain unchanged.
17. Focused geography tests and the production build pass.

## 10. Explicit non-goals

This change does not:
- modify the interactive map, its database, markers, filters, or deep-link contract;
- change the global eight-nearest selection rule for independent destinations;
- add manual distance overrides or editorial ranking boosts;
- automatically create new pages for Tivoli, Frascati, Civitavecchia, Ostia, or other nearby places;
- claim that Rome pages are deployed or indexed without live verification.


## Regional hubs

Destination records with `type: region` are regional landing-page hubs, not independent destination nodes. They are excluded from the global nearest-eight source and candidate graph, the source-impact index, and global relation shards. Regional hubs remain available through their own guide page and explicit navigation from country guides and curated destination directories. A regional landing page must provide a curated directory of destinations rather than global nearest-eight links. The global spatial generator and selectors filter `type: region` in addition to `discovery_scope: local_cluster`.
