# Destination discovery scopes — global network and local city clusters

**Status:** Implemented in source and generated geography artifacts on the feature branch; CI and production verification pending.  
**First application:** Rome (IT), including its five visitor-area pages and the Vatican area page.  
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

Local clusters are independent of the global nearest-eight graph and are derived from registry relationships, not geographic distance.

For a small cluster:

- The global hub links to every eligible local-cluster member in a dedicated local-area section.
- Each local-cluster member links back to its hub.
- Each local-cluster member links to the other eligible members of the same cluster.
- Local links are localized using the destination's supported languages and localized names.
- Local links have no distance label and do not count toward the global eight.
- A member never links to a member of another cluster through this local section.

The initial implementation should support a small number of members with full cross-linking. If a future cluster grows enough to make a full list unhelpful, introduce an explicit curated local adjacency model as a separate reviewed change; do not silently apply the global nearest-eight algorithm to local pages.

If a hub has no local members, no local-cluster section is rendered. If a local member is not implemented in the requested language, it is omitted from that locale's rendered section.

## 5. Runtime rendering

Keep the existing global renderer responsible only for global nearest-eight relationships.

Add a separate local-cluster renderer that uses the destination registry and the member's `parent_id`:

- On a global hub page, render its eligible local-cluster members as a dedicated section such as “Explore Rome by area”.
- On a local member page, render the hub link and its eligible sibling pages in a dedicated section such as “Explore other areas”.
- Use the existing shared visual language, accessible HTML links, responsive layout, escaping, and server-rendered output.
- Do not use client-side JavaScript to assemble these links.
- Do not duplicate a page's own local links if the page already renders an equivalent custom section. Prefer a single shared renderer and remove/replace duplicate hand-maintained link lists as part of the relevant page migration.
- Keep the global and local sections visually and semantically distinct.

The middleware must inject both sections independently. A page may legitimately render a global section, a local section, both, or neither depending on its scope and available relationships.

## 6. Incremental and full generation

Changing a destination's discovery scope changes graph membership and can alter many existing global top-eight lists. Therefore:

- Any bulk assignment of `local_cluster`, scope change, or parent-cluster reassignment requires a full global relation rebuild.
- Rebuild the spatial index and source-impact index from the current registry when their membership or source counts change.
- Regenerate global relation shards and the static loader together.
- The add-only incremental path may be used only for a newly added `global` destination when both indexes represent the immediately preceding registry version.
- A newly added `local_cluster` member must not enter the global source-impact index or global relation shards. Its local links are resolved at runtime from the cluster registry.
- Add tests proving that local members are excluded as global sources and candidates, that global top-eight lists remain exact, and that local links stay within one parent cluster.

Do not hand-edit generated relation shards or the generated loader.

## 7. First application: Rome

Keep `it-rome` as a global destination. Its European discovery list should be based on genuinely nearby independent destinations in Lazio and elsewhere in Europe as the registry grows.

Assign `local_cluster` to the Rome-area pages (all five already have `parent_id: "it-rome"`):

- `it-rome-ancient` — Ancient Rome
- `it-rome-historic-centre` — Historic Centre
- `it-rome-north-villa-borghese` — Northern Rome & Villa Borghese
- `it-rome-trastevere` — Trastevere
- `it-vatican` — the Vatican area page

The Vatican remains a sovereign state with its correct `country_code: VA`. Its inclusion in the Rome visitor-area cluster is a deliberate navigation relationship, not a claim that Vatican City is part of Italy or an Italian administrative district.

The Rome hub should keep a dedicated area index linking to all five area pages. Area pages should link back to Rome and to their sibling areas. The local cluster must not include nearby independent destinations such as Tivoli, Civitavecchia, Frascati, or the Lido di Ostia / Ostia Antica destinations if and when those receive their own independent landing pages. Those belong in the global geographic network, not inside the Rome-area cluster.

Do not conflate Lido di Ostia (the coastal district/resort area) with Ostia Antica (the archaeological site). If both become destinations, they require separate records and editorial scopes.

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
10. Middleware injects sections without duplicating existing custom sections.
11. Rome hub and area pages render the intended local network in all seven supported languages.
12. Sitemap, canonical/hreflang behavior, map deep links, and the interactive map remain unchanged.
13. Focused geography tests and the production build pass.

## 10. Explicit non-goals

This change does not:
- modify the interactive map, its database, markers, filters, or deep-link contract;
- change the global eight-nearest selection rule for independent destinations;
- add manual distance overrides or editorial ranking boosts;
- automatically create new pages for Tivoli, Frascati, Civitavecchia, Ostia, or other nearby places;
- claim that Rome pages are deployed or indexed without live verification.
