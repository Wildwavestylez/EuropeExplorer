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
