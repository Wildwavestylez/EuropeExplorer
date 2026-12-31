# Germany photo repair batch — 2026-12-31

## Dry-run and apply

- Dry-run workflow: [run #5](https://github.com/Wildwavestylez/EuropeExplorer/actions/runs/52955306779)
- Dry-run artifact: `seo-fix-batch-germany-dry-run`
- Target scope verified against `docs/SEO_AUDIT.md`: 87 missing-photo destinations in `DE/—` plus Dachau, and all 4 German duplicate-photo findings; 4 additional missing-photo findings in other German regional sections are intentionally outside this batch.
- Dry-run: 91 targets total, 5 safe matches, 86 uncertain, 0 applied.
- Apply workflow: [run #12](https://github.com/Wildwavestylez/EuropeExplorer/actions/runs/52957034919)
- Apply commits: `c551a8f28` (initial verified photos), `23fd972a4` (idempotent metadata/index correction), `2d41bb441` (final inline-PHOTO extraction correction; workflow-created commit rebased over concurrent audit updates).
- Final apply workflow: [run #14](https://github.com/Wildwavestylez/EuropeExplorer/actions/runs/52958025096) — PASS, rebuild/index/audit/commit all successful.
- Apply: 5 verified photos added to page source and destination photo index; 86 uncertain cases left unchanged.

## Applied Wikimedia Commons photos

| Destination | Commons file | Author | License |
|---|---|---|---|
| Veste Coburg | In der Veste Coburg - panoramio.jpg | holger mohaupt | CC BY-SA 3.0 |
| Arnsberg | Sauerland Arnsberg 2.jpg | PaulT (Gunther Tschuch) | CC BY-SA 4.0 |
| Attendorn | Attendorn St. Johannes Baptist 1951.jpg | Manfred Niermann | CC BY-SA 4.0 |
| Aurich | Sous-Turm Aurich 1.jpg | Gerd Fahrenhorst | CC BY 4.0 |
| Bad Salzungen | Bad salzungen Gradierwerk pavillion.jpg | Laserlicht | CC BY-SA 3.0 |

## Selection rules

1. Wikipedia pageimage for exact place title, prioritizing de/cs/en editions and validating the page/redirect title against registry names/aliases.
2. Otherwise Commons geosearch within 2 km of registry coordinates; file title must contain the place name.
3. Accept only CC0, public domain, CC BY or CC BY-SA; author and license data must come from imageinfo extmetadata.
4. Require minimum 1200×700 dimensions; reject map/logo/icon/plan/diagram/schematic file-name patterns.
5. Ambiguous or unverifiable candidates are reported and left without a photo. No guesses.

The full uncertain-ID list and candidate details are retained in the dry-run artifact. No checker rule was weakened.
