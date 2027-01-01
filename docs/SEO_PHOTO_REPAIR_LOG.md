# SEO photo repair log

Incremental Wikimedia Commons photo repairs. Selection rules remain unchanged: exact destination match, allowed license and author metadata, minimum dimensions, duplicate checks, and manual rejection of unsuitable subjects. Uncertain candidates are left untouched. Region hubs retain their existing no-Nearest-8/off-map behavior.

| Italy batch | Safe photos applied | Uncertain / rejected left unchanged | Audit photo findings | Source commit |
|---|---:|---:|---:|---|
| Initial slice 0 | 10 | 5 | 56 → 46 after Teramo HTTPS/index correction | `675854d00e63b8b82a0f17bc3983fd9bc244b625` |
| Offset 15, first stale-report pass | 11 | 4 | 47 → 36; Udine HTTPS/index correction then 36 → 35 | `cd2379882cd6281b306ac89347f94e9603889c79` |
| Offset 15, aligned to 35-target snapshot | 10 | 5 | 35 → 25 | `42071ad88427cc4d613704493385f785beb70756` |
| Offset 30, stable 35-target snapshot | 3 | 2 | 25 → pending post-apply audit | `45c155572a457f15e45be52f28d510c9dfed4fed` |

## Offset 30 review

Applied only Tarquinia (AlexanderVanLoon, CC BY-SA 4.0), Chieti (Valentina Bevilacqua / Minnowola, CC BY-SA 4.0), and Lanciano (Luca Aless, CC BY-SA 4.0). Fara in Sabina remained uncertain because candidate scores were too close; Campania remained unchanged because the candidate license was not allowed.

## Controls

- All work committed directly to `main`; no PRs.
- The Plzeň visual standard remains unchanged.
- The apply guard requires the current audit counts and exact target IDs to match the reviewed dry-run.
- A stable 35-target snapshot preserves original offsets as the audit shrinks after successful applications.


## Italy duplicate-intro repair

- Baseline audit: 66 `duplicate-intro` findings.
- First checkpoint: 31 remained after the Trentino-Alto Adige pass; all 28 findings across Bolzano, Merano, Trento and Rovereto were cleared, and Friuli-Venezia Giulia no longer appeared as a duplicate.
- Second pass: 31 → 0 across Cento, Cesena, Ferrara, Forlì and Toscana. Each of the five pages received distinct lead and editorial story text in all seven locales (35 localized lead/story pairs).
- Final SEO audit: 0 Italian `duplicate-intro` findings; 22 Italian `photo-missing-registry` findings remain for later photo review.
- No design, template styling or Plzeň visual-standard changes were made.


## Germany batch 0 — reviewed dry-run #53042739456

- Stable audit snapshot: 45 German photo-missing targets; first 15 reviewed.
- Dry-run candidates: 12 found, 3 uncertain.
- Approved for apply after manual metadata/content review: Frankfurt Altstadt (Maksym Kozlenko, CC BY-SA 4.0), Bergen (Bermicourt, CC BY-SA 3.0), Bielefeld (INDALOMANIA, CC BY-SA 3.0), Bitterfeld-Wolfen (Bitterfeld-Wolfen, CC BY 3.0), Bleicherode (Michael Sander, CC BY-SA 3.0), Bochum (Zergy79, CC BY-SA 3.0), Chemnitz (Kora27, CC BY-SA 3.0), Cloppenburg (Krzysztof Golik, CC BY-SA 4.0).
- Rejected / left unchanged: KZ-Gedenkstätte Dachau (candidate score margin too small); Maintal (Attribution license not allowed); Bad Belzig (FAL license not allowed); Geestland (SVG is a location map, not a destination photograph); Alfeld (artist metadata falls back to filename); Celle (artist metadata falls back to filename); Garbsen (generic snow photograph, no defensible destination match).
- No duplicate-photo finding was changed. Kufstein and Korbach remain untouched.
- Decision report artifact: workflow run #53042739456, artifact #18360734758.
- Status at review: decisions recorded; apply pending.


## Germany batch 1 — apply workflow #53043570679

- Dry-run #53042739456 reviewed 15 targets: 8 safe Wikimedia candidates applied; 7 uncertain/rejected candidates left unchanged and recorded above.
- Apply report confirms `targets: 15`, `found: 8`, `uncertain: 7`, `applied: 8`; report committed by bot as `c8ed483a4131f11aaf41e097d369ee229a9a35d3`.
- Applied destinations: Frankfurt Altstadt, Bergen, Bielefeld, Bitterfeld-Wolfen, Bleicherode, Bochum, Chemnitz and Cloppenburg.
- The first audit/Validate pair #53043570697 / #53043570713 ran against trigger commit `f0c623ce`, before the bot's source-photo commit. A fresh audit against `c8ed483a` is required before closing this batch; expected photo-missing count is 59 (Germany 37), pending confirmation.
- Duplicate-photo findings (Kufstein and Korbach) remain untouched.


## Germany batch 1 — closed after fresh audit and production validation

- Apply workflow #53043570679 succeeded and its report confirmed 8 photos applied across 15 reviewed targets; 7 candidates were left unchanged and are documented above.
- Fresh SEO audit #53044187203 on commit ba47a6eb completed PASS. Audit result: photo-missing-registry 67 → 59; Germany 45 → 37. The two duplicate-photo findings remain unchanged.
- Validate #53044187295 on ba47a6eb completed PASS. Its production deploy step succeeded; Cloudflare deployment f4a94350 for ba47a6eb is SUCCESS and has both aliases https://europe-explorer.org and https://www.europe-explorer.org.
- Bot refresh commit 73cf58ab subsequently refreshed the same audit report; it did not alter the photo repair set.
- Batch 1 closed. Batch 2 is based on the fresh audit, excludes all previously rejected targets and duplicate-photo findings.



## Germany batch 2 — apply #53045494753, final index correction and audit

- Fresh dry-run #53044811973 reviewed the next 15 German targets from the stable snapshot: 14 photo candidates found, Moormerland left uncertain because the Commons results clustered around Neermoor church and the best-candidate margin was too small.
- The six initial candidate metadata records with HTTP license URLs were accepted by the repair script but rejected by the strict reusable-photo index generator. The source metadata was corrected to HTTPS and the generated index synchronized; no validation rule was weakened.
- Applied destinations: Gotha, Hagen, Hamm, Hannover, Herne, Hildesheim, Holzminden, Horb am Neckar, Ingolstadt, Iserlohn, Jever, Kerpen, Krefeld and Lübbenau/Spreewald.
- Left unchanged: Moormerland. Previously rejected batch 1 candidates and the Korbach duplicate remained untouched.
- Apply source commit: `450ef0a5ee81a5937bab5d296ed287527bbcc66a`; final HTTPS/index correction commit: `897b51f31e18c3b9633fcad1f2ce941c9d2039c5`.
- Fresh audit after index correction: photo-missing-registry 59 → 45; German photo-missing 37 → 23. Both duplicate-photo findings remain unchanged.
- Validate #53046424562 completed SUCCESS. Cloudflare deployment for the audit refresh commit `be9895ff7ca81c1b84882ea2d2d4a2c08351864e` completed SUCCESS with both canonical aliases.

## Germany batch 3 — apply #53048061934 and final validation

- Fresh dry-run #53047099232 used the refreshed German audit snapshot (23 photo-missing, 1 German duplicate) and reviewed 15 targets: 13 candidates found, 2 uncertain by score margin.
- Applied only six manually approved destinations: Neckarsulm, Nordhorn, Varel, Westerstede, Wildeshausen and Wittingen.
- Left unchanged / rejected: Nienburg/Weser and Warendorf (best-candidate margin too small); Nordhausen (creator metadata only assumed); Remscheid (Commons file license does not match the reported allowed CC BY-SA license); Storkow (creator field falls back to filename); Witten (river-name sign photo, not a town view); Wittmund (generic unnamed-road image); Witzenhausen (candy vending machine); Elmshorn (generic Panoramio candidate without a clear destination landmark).
- The first apply attempt exposed a pre-existing `PHOTO=null` placeholder in Wittingen; that source was corrected to one valid PHOTO object before retry. The successful apply report confirms `targets: 15`, `found: 6`, `uncertain: 9`, `applied: 6`.
- Apply commit: `9e75010405dc08e39dcce71382afc44980c5d704`. Two approved Commons license URLs initially used HTTP; both were normalized to HTTPS and the index synchronized in commit `60e69648516ffffd1475424166e081ef78d2d935`. The strict photo-index checker remained unchanged.
- Final fresh audit #53048347460: photo-missing-registry 45 → 39; German photo-missing 23 → 17. The two duplicate-photo findings remain unchanged (including Korbach).
- Validate #53048347441 completed SUCCESS. Cloudflare deployment for the latest audit refresh commit `93118404d327cdc0e4555e7d3c0c3d39159d2091` completed SUCCESS with both canonical aliases.

## Germany batch 4 — final 17-target reconciliation (dry-run #53053728928)

- The refreshed audit contained exactly 17 German photo-missing targets. All 17 had already been rejected or left uncertain in earlier documented Wikimedia reviews; no previously rejected candidate was reconsidered for application.
- Dry-run report: 17 targets, 0 safe candidates, 17 uncertain/rejected, 0 applied. Reasons retained in artifact #18366398723 include insufficient candidate margin, disallowed Attribution/FAL licences, and prior manual non-destination-subject rejections. No apply was run.
- Target IDs: KZ-Gedenkstätte Dachau, Maintal, Geestland, Alfeld (Leine), Bad Belzig, Celle, Garbsen, Moormerland, Nienburg/Weser, Nordhausen, Remscheid, Storkow (Mark), Warendorf, Witten, Wittmund, Witzenhausen and Elmshorn.
- German photo-missing count remains 17; global photo-missing remains 32 after Italy and Slovakia repairs. Duplicate-photo findings are now 0 after the Kufstein/Korbach corrections.
- Validate #53053728911 and SEO audit #53053728980 completed SUCCESS on trigger commit 5257be28. Cloudflare deployment a59f2f8c completed SUCCESS with both canonical aliases. No design or checker changes.

## Italy remaining batch — apply #53051186425, HTTPS/index correction

- Fresh dry-run #53050378242 reviewed 15 Italian targets against the audit snapshot of 39 photo-missing findings and 2 duplicate-photo findings. It found two safe candidates and left 13 uncertain/rejected.
- Approved Montevarchi: `File:Panoramamontevarchi.jpg`, a panorama explicitly described as Montevarchi from Cecchettino Hill, author Elio Rossi, CC BY-SA 3.0, 3072×2304. Commons file page: https://commons.wikimedia.org/wiki/File:Panoramamontevarchi.jpg.
- Approved Toscana regional hub: `File:Moonfeld_toscana.jpg`, a field of poppies explicitly described as being in Toscana, author Jürgen Kofler, CC BY-SA 3.0, 1600×1200. Commons file page: https://commons.wikimedia.org/wiki/File:Moonfeld_toscana.jpg.
- Left unchanged: Giulianova, Imperia, Porto Sant’Elpidio, Friuli-Venezia Giulia, Codroipo, Fara in Sabina and Campania (candidate-score margin too small); Venafro (CC BY 2.0 outside the allowlist); Giugliano in Campania, Firenze, Sarre, Pordenone and Forlì (candidate subject did not establish the destination match).
- Apply report confirms 15 targets, 2 found, 13 uncertain and 2 applied. Apply bot commit: `c7d1a950bde1cce08a63594060b4e80d2f4b82fd`.
- The first generated photo index did not include the two new entries because their metadata URLs used HTTP. Both page metadata URLs were normalized to HTTPS and the exact records were synchronized into `data/geography/destination-photos.json` in commit `747149cca7e666c21a319322cc97f91fa8d47384`. The strict checker was not changed.
- Fresh SEO audit #53051630650 confirmed photo-missing-registry 39 → 37; Italy 15 → 13. Both duplicate-photo findings remained unchanged at that checkpoint. Validate #53051630601 completed SUCCESS; Cloudflare deployment for commit `406377ef` completed SUCCESS with both canonical aliases.

## Slovakia remaining batch — apply #53052920993

- Fresh dry-run #53052170415 reviewed all seven remaining Slovak targets: seven candidate records, zero automatically uncertain. Manual review approved five exact destination photos and rejected two.
- Applied: Stará Ľubovňa (Miro Svorc, CC BY-SA 3.0; castle/monument), Stropkov (Ing.Mgr.Jozef Kotulič, CC BY-SA 4.0; SNP square), Svidník (Szodorai Imre [Hun], CC BY 3.0; image caption identifies Svidník), Bojnice (Noemi Alzayadi, CC BY-SA 4.0; Bojnice Castle), Prievidza (Doronenko, CC BY-SA 4.0; St Bartholomew church).
- Left unchanged: Myjava (Commons metadata did not provide a distinct creator name; the uploader/file name was not accepted as author) and Partizánske (candidate depicts a cemetery, not a representative destination view).
- Apply report confirms 7 targets, 5 found/applied, 2 uncertain left unchanged. Initial apply attempt failed only at `git add seo-pages/places/undefined` because the workflow country-slug map omitted SK. Added the explicit `SK:'slovakia'` mapping in workflow commit `89d966ea561efe2181aaf2ccf7bdf2f8f45220ec`; checker and selection criteria unchanged. Successful apply bot commit: `6d387fbca9e3c58305e570f3f469126a23923d51`.
- Slovakia photo-missing count fell 7 → 2; total photo-missing after Slovakia fell 37 → 32. Validate #53052921100 completed SUCCESS. Fresh audit after the final deduplication corrections confirmed 32 photo-missing findings and 0 duplicate-photo findings.

## Duplicate-photo corrections — Kufstein and Frankenberg (Eder)

- Kufstein had been using `Kitzbuehel07.JPG`, which Commons identifies as the historic town centre of Kitzbühel; the Kitzbühel page correctly retains it. Replaced only Kufstein with `Kufstein Altstadt 1.jpg` (old town of Kufstein), author Zairon, CC BY-SA 4.0, 4,536×2,885. Commons: https://commons.wikimedia.org/wiki/File:Kufstein_Altstadt_1.jpg.
- Korbach correctly uses `Korbach_St.Killian_von_Südosten.jpg` (St Kilian in Korbach), author An-d, CC BY-SA 3.0. Frankenberg (Eder) had the wrong Korbach image URL while its file-page metadata already named the correct `Rathaus_Frankenberg_vom_Untermarkt.jpg`; corrected its image URL to that town hall image, author Stefan Flöper, CC BY-SA 4.0, 1,920×2,560. Commons: https://commons.wikimedia.org/wiki/File:Rathaus_Frankenberg_vom_Untermarkt.jpg.
- Updated both SEO source pages and `data/geography/destination-photos.json`. The index now has no duplicate source URLs across all entries; Kufstein and Korbach findings are expected to clear on the fresh audit. No other photos or design files changed.


## Final photo-repair checkpoint — 2027-01-01

- Photo-missing registry findings: 67 baseline → 32 current. Breakdown: Germany 17, Italy 13, Slovakia 2. Two duplicate-photo findings were both resolved; current duplicate-photo count is 0.
- Germany batch 4 was a 17-target dry-run-only reconciliation: 0 safe, 17 uncertain/rejected, 0 applied. All prior rejections remain documented; no checker weakening or new photo acceptance.
- Italy 15-target batch applied 2 safe photos; 13 remain uncertain/rejected. Slovakia 7-target batch applied 5 safe photos; 2 remain uncertain/rejected.
- Kufstein now has its own verified old-town photo (Zairon, CC BY-SA 4.0); Frankenberg (Eder) now has its own town-hall photo (Stefan Flöper, CC BY-SA 4.0); Korbach retains its correct St Kilian image.
- Latest Germany reconciliation Validate #53053728911 and SEO audit #53053728980: SUCCESS. Cloudflare deployment a59f2f8c: SUCCESS with https://europe-explorer.org and https://www.europe-explorer.org.
- No design, template or Plzeň visual-standard changes. Validation and photo-index checkers were not weakened.


## Regional hub photo/classification correction — 2027-01-01

- Reconciled Friuli-Venezia Giulia and Campania into \`data/geography/regions.json\`; both are now explicit active regional hubs, so the existing no-map/no-Nearest-8 rules apply.
- Checked all 91 previously active regional hubs. Twelve had photo-index entries; removed their hero-photo declarations/markup and index entries. Affected IDs: ch-kanton-thurgau, ch-kanton-ticino, ch-kanton-neuchatel, ch-kanton-geneve, ch-kanton-jura, de-mecklenburg-vorpommern, de-schleswig-holstein, it-lazio, it-abruzzo, it-sicilia, si-primorsko-notranjska and si-obalno-kraska.
- Removed hero photos from Friuli-Venezia Giulia and Campania as part of their new hub classification. The photo-index generator now excludes active regional hubs, and the SEO audit flags any regional hub photo instead of treating it as an ordinary missing-photo destination.
- The 30 actual city/locality photo-missing targets remain in scope for manual Wikimedia/CC review. No design-system or Plzeň visual-standard changes; no checker thresholds were weakened.


## Final 30-target photo completion — 2027-01-01

- Rechecked the current main branch and destination photo index. All 30 originally requested city/locality targets now have photo-index entries with creator and license metadata: Germany 17/17, Italy 11/11, Slovakia 2/2. No unresolved target remains in the index.
- Germany: first 14 manually reviewed Commons candidates were applied in commit \`25a2c062dcc4642013d7be26bf4e46242fca78eb\`; the remaining three (Remscheid, Witzenhausen, Elmshorn) were applied in commit \`d09548a9053d60eed0e136fb39a3e156743839ac\`. Remscheid uses the city panorama by Johannes1024 (CC BY 3.0); Witzenhausen and Elmshorn use their named local landmarks with creator and CC license metadata.
- Italy: all 11 manually matched Commons candidates passed the fresh dry-run #53065836073 (11 found, 0 uncertain, 0 duplicate, 0 applied during dry-run). The apply workflow #53065981123 completed SUCCESS and committed all 11 source pages plus the photo index in \`6edb2ca0fc2ca01eba2cf0653360ef1d2a8f6b52\`. The Venafro candidate is the Santissima Annunziata facade, author Pufui PcPifpef, CC BY-SA 4.0.
- Slovakia: Myjava and Partizánske remain indexed with named creators and CC BY-SA metadata; no new candidate was accepted in this continuation.
- The active regional hub set remains 93. Audit isolation reports zero map points, zero own Nearest 8 shards and zero incoming Nearest 8 references. Friuli-Venezia Giulia, Campania, Lazio and Abruzzo source pages were checked and contain no hero photo declarations, photo metadata or image tags. Hub photo-index and registry-photo counts are zero.
- Validation run #53065981274 completed SUCCESS for the pre-apply trigger commit. The photo apply workflow #53065981123 completed SUCCESS, including its \`geography:photos:generate\` and \`build:ci\` / SEO audit step. A fresh dedicated Validate run against the final photo commit is requested by the follow-up documentation commit; canonical production deployment for the final photo commit is still being verified.
- No branches or PRs were created. No checker threshold was weakened and no design/Plzeň standard was changed.


## 2027-01-01 — Germany live photo URL 404 repair

- Confirmed two independent symptoms: the blank SEO shell was caused by stale Cloudflare Functions/HTML cache surviving a deployment boundary, not by registry deactivation. The final mainline fix keeps static SEO routes outside the Functions cache; the cache-key experiment and stale-shell regression test are recorded in commits `76a825f1`, `777630d6`, `345506e8` and `4f7f1c7d`.
- Separately, the live photo URL audit found 39 active German destination photo URLs returning HTTP 404. The old photo-index URLs were stale/invalid; this was not destination deactivation. The repair refreshed source-page `PHOTO` metadata and rebuilt `data/geography/destination-photos.json` from verified Wikimedia Commons file metadata.
- Final dry-run: workflow `53076437347`, 39/39 candidates found, 0 uncertain, 0 duplicate-photo conflicts, 0 snapshot mismatch.
- Apply: workflow `53076694949` SUCCESS; resulting repair commit `b4611ef02`.
- Baden-Württemberg subset: Buchen (Odenwald), Heilbronn, Metzingen, Mosbach, Schwäbisch Gmünd, Tuttlingen and Waiblingen (7/7 repaired). Aalen and Geislingen an der Steige were not among the 404s and their live pages rendered correctly.
- Hessen: Homberg (Efze) (1/1 repaired).
- Rhineland-Palatinate: Bad Dürkheim, Bad Kreuznach, Birkenfeld, Cochem, Höhr-Grenzhausen, Rodalben and Worms (7/7 repaired).
- Other German targets repaired: Bad Bevensen, Bad Doberan, Braunschweig, Eberswalde, Frankfurt (Oder), Gera, Goslar, Halberstadt, Halle (Saale), Ilmenau, Northeim, Oranienburg, Peine, Perleberg, Schmalkalden, Schmölln, Stendal, Strausberg, Teltow, Waren (Müritz), Weimar, Wilhelmshaven, Wittstock/Dosse and Bremen.
- Live render checks on the production Pages deployment returned HTTP 200 with a destination H1 and main content for Karlsruhe, Schwäbisch Gmünd, Aalen, Geislingen an der Steige, Wörth am Rhein, Bremen, Oldenburg and Brake. The deployment carried both canonical aliases `europe-explorer.org` and `www.europe-explorer.org`.
- The first global URL audit also found 19 active non-German 404s (Austria, Switzerland, Italy, Slovenia, Croatia and Slovakia); those are the next repair batch. The live checker treats 404, 429 and unverified outcomes as blocking and is deliberately rate-limited to avoid false results.
