# CI pre-flight

Before starting each new SEO landing page, verify that the latest `main` commit has a completed, successful GitHub Actions validation run for that exact commit. If the run is missing, queued, in progress, failed, or tied to an older commit, stop production until the current `main` head is green.

After a destination is implemented, validate the changed destination and its required geography contracts before marking it `— HOTOVO`.
