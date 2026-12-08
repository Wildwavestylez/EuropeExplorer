# Change-based CI validation

The production validation workflow on `main` selects checks from the files changed in the push. The goal is to catch relevant regressions without making an unrelated legacy test block every small release.

## Push validation matrix

| Changed area | Required checks |
| --- | --- |
| One destination route | Its focused destination test; the shared SSR contract for that destination when it is in the current contract registry; production build |
| Shared destination discovery or places middleware | Registry-wide discovery and Pages Functions integration tests across supported destinations/locales, production build |
| Relation loader or relation shards | Pages Functions relation smoke tests and discovery checks, production build |
| Spatial generation scripts or spatial/source-index shards | Spatial/source-index data checks, spatial migration and incremental tests, full nearest-eight regeneration, generated-output diff check, production build |
| Destination registry or generation rules | Registry/generator/discovery checks, spatial checks and production build; destination route changes separately select their own page tests |
| Region registry or a regional landing page | Region validation and regional-page tests, production build |
| Shared country-guide renderer/data | Country-guide tests and production build |
| Documentation only | No application tests or build |
| Unknown application paths | Shared destination/runtime smoke tests plus production build; never all city editorial tests by default |

The selector is implemented in `scripts/testing/select-tests.mjs`. Its rules are tested in `tests/geography/selector.test.mjs`.

## Shared SSR contract

`tests/geography/destination-page-contract.mjs` remains the single source of truth for the common destination-page contract. A route change runs only the relevant entry using `EE_CONTRACT_SLUGS`; changing the shared contract definition or its test runs the complete current contract registry. Common SEO, localization, SSR, map and page-layout checks must not be copied into every city test.

## Full audit

The full geography suite remains available through `workflow_dispatch` and runs automatically every Monday at 04:17 UTC. It is intentionally separate from normal push validation. Failures in this audit are not hidden; they are reported without making unrelated destination checks part of every ordinary push.

## Safety rules

- Changes are committed directly to `main`; no branch or pull-request workflow is used.
- An unknown application dependency change runs shared destination/runtime smoke tests and the production build; it must not fan out into every city's editorial tests.
- A missing city-specific test is not a reason to run the full geography suite. Use the shared destination contract when registered, otherwise shared runtime smoke tests plus the build.
- The full geography suite is reserved for explicit manual/scheduled audits and changes to genuinely global geography fixtures or logic that cannot be covered by narrower checks.
- Apply this policy to every destination and every country, not only the city that exposed the original selector bug.
- Application code changes run the production build.
- Spatial regeneration is followed by a generated-output diff check so generated files cannot be left uncommitted.
- Documentation-only commits skip application checks.
