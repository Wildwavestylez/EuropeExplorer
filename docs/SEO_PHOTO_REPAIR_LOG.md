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
