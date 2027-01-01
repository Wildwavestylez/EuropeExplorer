import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { spawnSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { selectTestPlan } from '../../scripts/testing/select-tests.mjs'
import { getRegionRenderSignatureData, getBreadcrumbRenderSignatureData, getChangedRegionMembershipIds, getChangedBreadcrumbDestinationIds } from '../../scripts/geography/static-seo-targets.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')

test('changed registered SEO page source selects its page and Nearest 8 neighbours for static rendering', () => {
  const plan = selectTestPlan(['seo-pages/places/germany/bremerhaven.js'])
  assert.ok(plan.staticSeoTargetIds.includes('de-bremerhaven'))
  assert.ok(plan.staticSeoTargetIds.includes('de-geestland'))
  assert.ok(plan.staticSeoTargetIds.includes('de-brake-unterweser'))
  assert.equal(plan.staticSeoTargetIds.length, 9)
  assert.equal(plan.runFullGeography, false)
})

test('one Czech destination route selects only its focused tests and shared contract entry', () => {
  const plan = selectTestPlan(['seo-pages/places/czechia/litomysl.js'])
  assert.ok(plan.tests.includes('litomysl.test.mjs'))
  assert.ok(plan.tests.includes('destination-page-contract.test.mjs'), JSON.stringify(plan))
  assert.deepEqual(plan.contractSlugs, ['/places/czechia/litomysl'])
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runSpatial, false)
  assert.equal(plan.runBuild, true)
})

test('a current-contract destination without a unique test still gets its targeted contract', () => {
  const plan = selectTestPlan(['seo-pages/places/czechia/plzen.js'])
  assert.deepEqual(plan.contractSlugs, ['/places/czechia/plzen'])
  assert.ok(plan.tests.includes('destination-page-contract.test.mjs'))
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.tests.includes('pages-functions-relations.test.mjs'), false)
})

test('spatial implementation changes select spatial work without unrelated city tests', () => {
  const plan = selectTestPlan(['scripts/geography/distance.mjs'])
  assert.equal(plan.runSpatial, true)
  assert.equal(plan.runBuild, true)
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.tests.some(name => name === 'litomysl.test.mjs' || name === 'plzen.test.mjs'), false)
})


test('regional hub exclusion generator changes force full geography regeneration', () => {
  const plan = selectTestPlan(['scripts/geography/build-relations-spatial.mjs'])
  assert.equal(plan.runSpatial, true)
  assert.equal(plan.runFullGeography, true)
  assert.equal(plan.runLocal, true)
  assert.equal(plan.runBuild, true)
  assert.ok(plan.tests.includes('generator.test.mjs'))
})

test('shared destination discovery changes select comprehensive registry-wide integration checks', () => {
  const plan = selectTestPlan(['seo-pages/_lib/destination-discovery.js'])
  assert.equal(plan.tests.includes('destination-discovery.test.mjs'), true)
  assert.ok(plan.tests.includes('pages-functions-relations.test.mjs'))
  assert.equal(plan.tests.includes('litomysl.test.mjs'), false)
  assert.equal(plan.tests.includes('chrudim.test.mjs'), false)
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runBuild, true)
})

test('test-selection logic changes validate the selector and production build only', () => {
  const plan = selectTestPlan(['scripts/testing/select-tests.mjs'])
  assert.deepEqual(plan.tests, ['selector.test.mjs'])
  assert.equal(plan.runBuild, true)
  assert.equal(plan.runFullGeography, false)
})

test('adding a destination contract entry alongside its new route checks only that city', () => {
  const plan = selectTestPlan([
    'tests/geography/destination-page-contract.mjs',
    'seo-pages/places/germany/gersthofen.js',
  ])
  assert.ok(plan.tests.includes('destination-page-contract.test.mjs'))
  assert.deepEqual(plan.contractSlugs, ['/places/germany/gersthofen'])
  assert.equal(plan.contractSlugs.includes('*'), false)
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runBuild, true)
})

test('selector test changes validate only the selector and production build', () => {
  const plan = selectTestPlan(['tests/geography/selector.test.mjs'])
  assert.deepEqual(plan.tests, ['selector.test.mjs'])
  assert.equal(plan.runBuild, true)
  assert.equal(plan.runFullGeography, false)
})

test('the production legacy-relation guard validates runtime integration and production build', () => {
  const plan = selectTestPlan(['tests/geography/no-legacy-relation-imports.test.mjs'])
  assert.ok(plan.tests.includes('no-legacy-relation-imports.test.mjs'))
  assert.ok(plan.tests.includes('pages-functions-relations.test.mjs'))
  assert.ok(plan.tests.includes('destination-discovery.test.mjs'))
  assert.equal(plan.runBuild, true)
  assert.equal(plan.runFullGeography, false)
})

test('the shared relation asset test shim selects only its dependent runtime and asset checks', () => {
  const plan = selectTestPlan(['tests/geography/helpers/mock-relation-assets.mjs'])
  assert.deepEqual(plan.tests, [
    'destination-discovery.test.mjs',
    'no-legacy-relation-imports.test.mjs',
    'pages-functions-relations.test.mjs',
    'poysdorf.test.mjs',
    'relations-assets.test.mjs'
  ])
  assert.equal(plan.runSpatial, false)
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runBuild, true)
  assert.ok(plan.reasons.some(reason => reason.includes('shared relation asset test shim changed')))
})

test('documentation-only changes skip application checks', () => {
  const plan = selectTestPlan(['docs/CITY_LANDING_CONTENT_STANDARD.md', 'README.md'])
  assert.equal(plan.skipApplicationChecks, true)
  assert.deepEqual(plan.tests, [])
  assert.equal(plan.runBuild, false)
})

test('unknown application dependencies use shared smoke tests instead of the full city suite', () => {
  const plan = selectTestPlan(['src/components/NewMapWidget.jsx'])
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runBuild, true)
  assert.equal(plan.tests.includes('destination-discovery.test.mjs'), false)
  assert.ok(plan.tests.includes('pages-functions-relations.test.mjs'))
  assert.equal(plan.tests.length < 10, true)
})

test('an unregistered legacy route does not fan out into unrelated city audits', () => {
  const plan = selectTestPlan(['seo-pages/places/czechia/zelezna-ruda.js'])
  assert.deepEqual(plan.contractSlugs, [])
  assert.deepEqual(plan.tests, [])
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runBuild, true)
  assert.equal(plan.tests.includes('nepomuk.test.mjs'), false)
  assert.equal(plan.tests.includes('litomysl.test.mjs'), false)
  assert.equal(plan.tests.length < 10, true)
})

test('workflow changes validate the selector and production build without unrelated city smoke tests', () => {
  const plan = selectTestPlan(['.github/workflows/deploy.yml'])
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runBuild, true)
  assert.deepEqual(plan.tests, ['selector.test.mjs'])
})

test('a real destination change runs its focused test and only its shared SSR contract', () => {
  const plan = selectTestPlan(['seo-pages/places/czechia/chrudim.js'])
  const files = plan.tests.map(name => 'tests/geography/' + name)
  const result = spawnSync(process.execPath, ['--test', ...files], {
    cwd: ROOT,
    encoding: 'utf8',
    env: { ...process.env, EE_CONTRACT_SLUGS: plan.contractSlugs.join(',') },
  })
  assert.equal(result.status, 0, result.stdout + result.stderr)
})

test('spatial implementation changes select their dedicated validation group without city editorial tests', () => {
  const plan = selectTestPlan(['scripts/geography/find-nearest-spatial.mjs'])
  assert.equal(plan.runSpatial, true)
  assert.equal(plan.runSpatialTests, true)
  assert.equal(plan.runBuild, true)
  assert.equal(plan.runFullGeography, true, 'spatial changes still request full geography generation/audit')
  assert.equal(plan.runSpatialTests, true, 'workflow selects the dedicated spatial validation group')
  assert.ok(plan.tests.includes('generator.test.mjs'), 'generator invariants remain blocking')
  assert.equal(plan.tests.includes('litomysl.test.mjs'), false, 'city editorial tests are not part of spatial validation')
  assert.equal(plan.tests.includes('plzen.test.mjs'), false, 'city editorial tests are not part of spatial validation')
  assert.equal(plan.tests.some(name => name.endsWith('.test.mjs') && !['spatial-shards.test.mjs', 'build-spatial-shards.test.mjs', 'find-nearest-spatial.test.mjs', 'build-source-index.test.mjs', 'source-index-data-parity.test.mjs', 'litomysl-spatial-parity.test.mjs', 'plan-incremental-update.test.mjs', 'real-data-incremental-plan.test.mjs', 'write-incremental-plan.test.mjs', 'spatial-full-generation.test.mjs', 'generator.test.mjs'].includes(name)), false, 'spatial validation must stay in the dedicated group')
})

test('destination registry changes regenerate geography without re-testing unrelated city pages', () => {
  const plan = selectTestPlan(['data/geography/registry.json'], { globalRegistryChanged: true, localRegistryChanged: false })
  assert.deepEqual(plan.tests, [])
  assert.equal(plan.tests.includes('destination-discovery.test.mjs'), false, 'a new global city must not run unrelated city SSR checks')
  assert.equal(plan.tests.includes('local-landmark-discovery.test.mjs'), false, 'a global city addition does not change local landmark clusters')
  assert.equal(plan.runSpatial, true)
  assert.equal(plan.runSpatialTests, false)
  assert.equal(plan.runLocal, false)
  assert.equal(plan.runBuild, true)
  assert.equal(plan.runFullGeography, false)
})

test('a regional landing-page change selects only that region page test', () => {
  const plan = selectTestPlan(['seo-pages/places/czechia/central-bohemia.js'])
  assert.deepEqual(plan.tests, ['central-bohemia-region-page.test.mjs'])
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runBuild, true)
})

test('a legacy Czech regional landing-page change selects only its focused region test', () => {
  const plan = selectTestPlan(['seo-pages/places/czechia/central-bohemia.js'])
  assert.deepEqual(plan.tests, ['central-bohemia-region-page.test.mjs'])
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runBuild, true)
})

test('a Slovak regional landing-page change selects only its focused region test', () => {
  const plan = selectTestPlan(['seo-pages/places/slovakia/banska-bystrica-region.js'])
  assert.deepEqual(plan.tests, ['banska-bystrica-region-page.test.mjs'])
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runBuild, true)
})

test('shared navigation changes select only their dependent navigation checks', () => {
  const prague = selectTestPlan(['seo-pages/_lib/prague-navigation.js'])
  assert.deepEqual(prague.tests, ['prague-navigation.test.mjs'])
  const west = selectTestPlan(['seo-pages/_lib/west-bohemia-navigation.js'])
  assert.ok(west.tests.includes('west-bohemia-navigation.test.mjs'))
  assert.ok(west.tests.includes('west-bohemia-region-page.test.mjs'))
  assert.equal(west.runFullGeography, false)
})

test('combined destination and shared discovery changes merge only their required checks', () => {
  const plan = selectTestPlan([
    'seo-pages/places/czechia/chrudim.js',
    'seo-pages/_lib/destination-discovery.js',
    'data/geography/relations/czechia/chrudim.json',
  ])
  assert.ok(plan.tests.includes('chrudim.test.mjs'))
  assert.ok(plan.tests.includes('destination-discovery.test.mjs'))
  assert.ok(plan.tests.includes('pages-functions-relations.test.mjs'))
  assert.equal(plan.tests.includes('litomysl.test.mjs'), false)
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runSpatial, false)
  assert.equal(plan.runBuild, true)
})

test("Trevi Fountain route selects its focused localized landing-page test", () => {
  const plan = selectTestPlan(['seo-pages/places/italy/rome/trevi-fountain.js'])
  assert.ok(plan.tests.includes('trevi-fountain.test.mjs'))
  assert.equal(plan.tests.includes('destination-discovery.test.mjs'), false)
  assert.equal(plan.tests.includes('pages-functions-relations.test.mjs'), false)
  assert.equal(plan.runBuild, true)
  assert.equal(plan.runFullGeography, false)
})

test("Pantheon route selects its focused localized landing-page test", () => {
  const plan = selectTestPlan(['seo-pages/places/italy/rome/pantheon.js'])
  assert.ok(plan.tests.includes('pantheon.test.mjs'))
  assert.equal(plan.tests.includes('destination-discovery.test.mjs'), false)
  assert.equal(plan.tests.includes('pages-functions-relations.test.mjs'), false)
  assert.equal(plan.runBuild, true)
  assert.equal(plan.runFullGeography, false)
})

test("local-cluster renderer and Rome hub use targeted navigation tests", () => {
  const localRenderer = selectTestPlan(['seo-pages/_lib/local-cluster-discovery.js'])
  assert.ok(localRenderer.tests.includes('local-landmark-discovery.test.mjs'))
  assert.equal(localRenderer.tests.includes('destination-discovery.test.mjs'), false)
  assert.equal(localRenderer.tests.includes('pages-functions-relations.test.mjs'), false)
  assert.equal(localRenderer.runFullGeography, false)
  assert.equal(localRenderer.runBuild, true)

  const rome = selectTestPlan(['seo-pages/places/italy/rome.js'])
  assert.deepEqual(rome.contractSlugs, ['/places/italy/rome'])
  assert.ok(rome.tests.includes('destination-page-contract.test.mjs'))
  assert.equal(rome.tests.includes('destination-discovery.test.mjs'), false)
  assert.equal(rome.runFullGeography, false)
  assert.equal(rome.runBuild, true)
})

test('local landmark generation changes select isolated local checks without rebuilding global spatial indexes', () => {
  const generator = selectTestPlan(['scripts/geography/generate-local-relations.mjs'])
  assert.equal(generator.runLocal, true)
  assert.equal(generator.runSpatial, false)
  assert.equal(generator.runBuild, true)
  assert.ok(generator.tests.includes('local-landmark-discovery.test.mjs'))

  const registry = selectTestPlan(['data/geography/registry.json'], { globalRegistryChanged: true, localRegistryChanged: false })
  assert.equal(registry.runLocal, false)
  assert.equal(registry.runSpatial, true)
  assert.equal(registry.runSpatialTests, false)
  assert.equal(registry.tests.includes('local-landmark-discovery.test.mjs'), false)
})

test('a local-only registry addition rebuilds the isolated landmark graph without global spatial work', () => {
  const plan = selectTestPlan(['data/geography/registry.json'], { globalRegistryChanged: false, localRegistryChanged: true })
  assert.equal(plan.runLocal, true)
  assert.equal(plan.runSpatial, false)
  assert.equal(plan.runSpatialTests, false)
  assert.equal(plan.runBuild, true)
  assert.equal(plan.tests.includes('local-landmark-discovery.test.mjs'), false, 'changed local relation shards select only their destination tests')
  assert.equal(plan.tests.includes('destination-discovery.test.mjs'), false)
})

test('local discovery validator changes do not rebuild global spatial shards', () => {
  const plan = selectTestPlan(['scripts/geography/validate-registry.mjs'])
  assert.equal(plan.runLocal, true)
  assert.equal(plan.runSpatial, false)
  assert.ok(plan.tests.includes('generator.test.mjs'))
  assert.ok(plan.tests.includes('local-landmark-discovery.test.mjs'))
})

test('registry schema changes validate local discovery contracts without global spatial regeneration', () => {
  const plan = selectTestPlan(['data/geography/registry.schema.json'])
  assert.equal(plan.runLocal, true)
  assert.equal(plan.runSpatial, false)
  assert.equal(plan.runBuild, true)
  assert.ok(plan.tests.includes('local-landmark-discovery.test.mjs'))
  assert.ok(plan.tests.includes('generator.test.mjs'))
})

test("Roman Forum route selects its focused localized landing-page test", () => {
  const plan = selectTestPlan(['seo-pages/places/italy/rome/roman-forum.js'])
  assert.deepEqual(plan.tests, ['destination-page-contract.test.mjs', 'roman-forum.test.mjs'])
  assert.equal(plan.runBuild, true)
  assert.equal(plan.runFullGeography, false)
})

test("Roman Forum local relation shard selects its focused page test", () => {
  const plan = selectTestPlan(['data/geography/local-relations/it-roman-forum.json'])
  assert.ok(plan.tests.includes('roman-forum.test.mjs'))
  assert.ok(plan.tests.includes('destination-page-contract.test.mjs'))
  assert.equal(plan.tests.includes('local-landmark-discovery.test.mjs'), false)
  assert.equal(plan.runLocal, false)
  assert.equal(plan.runSpatial, false)
  assert.equal(plan.runBuild, true)
})


test('generated destination photo index changes select focused card checks without full geography audit', () => {
  const plan = selectTestPlan(['data/geography/destination-photos.json'])
  assert.deepEqual(plan.tests, [])
  assert.equal(plan.runBuild, true)
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runSpatial, false)
})


test('Stříbro route selects only its focused shared destination contract', () => {
  const plan = selectTestPlan(['seo-pages/places/czechia/stribro.js'])
  assert.deepEqual(plan.contractSlugs, ['/places/czechia/stribro'])
  assert.ok(plan.tests.includes('destination-page-contract.test.mjs'))
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runSpatial, false)
  assert.equal(plan.runBuild, true)
})


test('Horšovský Týn route selects its focused test and shared destination contract', () => {
  const plan = selectTestPlan(['seo-pages/places/czechia/horsovsky-tyn.js'])
  assert.deepEqual(plan.contractSlugs, ['/places/czechia/horsovsky-tyn'])
  assert.ok(plan.tests.includes('horsovsky-tyn.test.mjs'))
  assert.ok(plan.tests.includes('destination-page-contract.test.mjs'))
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runSpatial, false)
  assert.equal(plan.runBuild, true)
})


test('one destination addition regenerates the network without testing unrelated city pages', () => {
  const plan = selectTestPlan([
    'data/geography/registry.json',
    'data/geography/regions.json',
    'seo-pages/places/czechia/blatna.js',
    'tests/geography/blatna.test.mjs'
  ], { globalRegistryChanged: true, localRegistryChanged: false })
  assert.ok(plan.tests.includes('blatna.test.mjs'))
  assert.ok(plan.tests.includes('blatna.test.mjs'))
  assert.equal(plan.tests.includes('regions.test.mjs'), true)
  assert.equal(plan.tests.includes('generator.test.mjs'), false)
  assert.equal(plan.tests.includes('countries.test.mjs'), false)
  assert.equal(plan.tests.includes('piazza-navona.test.mjs'), false)
  assert.equal(plan.tests.includes('vatican-museums.test.mjs'), false)
  assert.equal(plan.tests.includes('destination-discovery.test.mjs'), false)
  assert.equal(plan.tests.includes('local-landmark-discovery.test.mjs'), false)
  assert.equal(plan.tests.includes('pages-functions-relations.test.mjs'), false)
  assert.equal(plan.runSpatial, true)
  assert.equal(plan.runSpatialTests, false)
  assert.equal(plan.runLocal, false)
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runBuild, true)
})


test('a contract-only addition targets the newly added route without auditing unrelated destinations', () => {
  const plan = selectTestPlan(['tests/geography/destination-page-contract.mjs'], {
    changedContractRoutes: ['/places/france/paris']
  })
  assert.deepEqual(plan.contractSlugs, ['/places/france/paris'])
  assert.ok(plan.tests.includes('destination-page-contract.test.mjs'))
  assert.equal(plan.contractSlugs.includes('*'), false)
  assert.equal(plan.runFullGeography, false)
})

test('adding a destination to the shared contract tests only that changed destination', () => {
  const targeted = selectTestPlan([
    'tests/geography/destination-page-contract.mjs',
    'seo-pages/places/czechia/blatna.js'
  ])
  assert.deepEqual(targeted.contractSlugs, ['/places/czechia/blatna'])
  assert.ok(targeted.tests.includes('destination-page-contract.test.mjs'))
  assert.ok(targeted.tests.includes('blatna.test.mjs'))
  assert.equal(targeted.contractSlugs.includes('*'), false)

  const sharedChange = selectTestPlan(['tests/geography/destination-page-contract.mjs'])
  assert.deepEqual(sharedChange.contractSlugs, ['*'])

  const focusedPage = selectTestPlan(['tests/geography/destination-page-contract.mjs', 'tests/geography/landshut.test.mjs'])
  assert.deepEqual(focusedPage.contractSlugs, ['/places/germany/landshut'])
  assert.ok(focusedPage.tests.includes('landshut.test.mjs'))
  assert.ok(focusedPage.tests.includes('destination-page-contract.test.mjs'))
})

test('a sitemap update alongside a city change runs only the changed city test and build', () => {
  const plan = selectTestPlan([
    'public/sitemap.xml',
    'seo-pages/places/czechia/cernosice.js',
    'tests/geography/cernosice.test.mjs'
  ])
  assert.ok(plan.tests.includes('cernosice.test.mjs'))
  assert.ok(plan.tests.includes('destination-page-contract.test.mjs'))
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runSpatial, false)
  assert.equal(plan.runBuild, true)
})
test('a sitemap-only update does not trigger a full geography audit', () => {
  const plan = selectTestPlan(['public/sitemap.xml'])
  assert.deepEqual(plan.tests, [])
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runBuild, true)
})

test('a city contract entry with a country-relative file path is selected for that route only', () => {
  const plan = selectTestPlan([
    'seo-pages/places/czechia/cernosice.js',
    'tests/geography/cernosice.test.mjs'
  ])
  assert.deepEqual(plan.contractSlugs, ['/places/czechia/cernosice'])
  assert.ok(plan.tests.includes('destination-page-contract.test.mjs'))
  assert.ok(plan.tests.includes('cernosice.test.mjs'))
  assert.equal(plan.runFullGeography, false)
})

test('Černošice route selects its focused test and country-relative shared contract', () => {
  const plan = selectTestPlan([
    'seo-pages/places/czechia/cernosice.js',
    'tests/geography/cernosice.test.mjs'
  ])
  assert.deepEqual(plan.contractSlugs, ['/places/czechia/cernosice'])
  assert.ok(plan.tests.includes('cernosice.test.mjs'))
  assert.ok(plan.tests.includes('destination-page-contract.test.mjs'))
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runBuild, true)
})


test('a Slovak city hub in the shared destination contract selects its localized SSR contract', () => {
  const plan = selectTestPlan(['seo-pages/places/slovakia/bratislava.js'])
  assert.deepEqual(plan.contractSlugs, ['/places/slovakia/bratislava'])
  assert.ok(plan.tests.includes('destination-page-contract.test.mjs'))
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runBuild, true)
})

test('static SEO generation changes run focused nearest-eight tests and production build', () => {
  const plan = selectTestPlan(['scripts/geography/generate-static-seo.mjs'])
  assert.equal(plan.runSpatial, true)
  assert.equal(plan.runSpatialTests, false)
  assert.equal(plan.runLocal, true)
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runBuild, true)
  assert.ok(plan.tests.includes('destination-discovery.test.mjs'))
  assert.ok(plan.tests.includes('pages-functions-relations.test.mjs'))
  assert.ok(plan.tests.includes('local-landmark-discovery.test.mjs'))
})

test('legacy Germany landing pages use focused route checks without unrelated local discovery smoke tests', () => {
  const page = selectTestPlan(['seo-pages/places/germany/sindelfingen.js'])
  assert.deepEqual(page.contractSlugs, ['/places/germany/sindelfingen'])
  assert.ok(page.tests.includes('destination-page-contract.test.mjs'))
  assert.equal(page.tests.includes('destination-discovery.test.mjs'), false)
  assert.equal(page.tests.includes('pages-functions-relations.test.mjs'), false)

  const localShard = selectTestPlan(['data/geography/local-relations/de-burg-zu-burghausen.json'])
  assert.equal(localShard.tests.includes('destination-discovery.test.mjs'), false)
  assert.equal(localShard.tests.includes('pages-functions-relations.test.mjs'), false)
})

test('global relation loader changes select relation runtime checks without local-only renderer tests', () => {
  const plan = selectTestPlan(['functions/_lib/relations-loader.js'])
  assert.ok(plan.tests.includes('pages-functions-relations.test.mjs'))
  assert.ok(plan.tests.includes('destination-discovery.test.mjs'))
  assert.equal(plan.tests.includes('local-landmark-discovery.test.mjs'), false)
  assert.equal(plan.runBuild, true)
})


test('any pending destination file triggers generic registration regardless of selector flag or destination ID', () => {
  const workflow = fs.readFileSync(path.join(ROOT, '.github/workflows/deploy.yml'), 'utf8')
  const registrationStep = workflow.split('id: registration')[1]?.split('      - name: Regenerate sitemap')[0] || ''
  assert.match(registrationStep, /hashFiles\('data\/geography\/pending-destination-additions\/\*\.json'\) != ''/)
  assert.doesNotMatch(registrationStep, /it-sciacca\.json|EE_PENDING_DESTINATION_IDS: it-/)
})

test('destination photo generator changes select focused photo-index tests without spatial regeneration', () => {
  const plan = selectTestPlan(['scripts/geography/generate-destination-photos.mjs'])
  assert.deepEqual(plan.tests, ['destination-photos.test.mjs'])
  assert.equal(plan.runSpatial, false)
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runBuild, true)
})


test('regional registry changes regenerate the sitemap without forcing a full geography rebuild', () => {
  const plan = selectTestPlan(['data/geography/regions.json'])
  assert.equal(plan.registryChanged, true)
  assert.ok(plan.tests.includes('regions.test.mjs'))
  assert.equal(plan.runBuild, true)
  assert.equal(plan.runFullGeography, false)
})

test('destination registry changes continue to regenerate the sitemap', () => {
  const plan = selectTestPlan(['data/geography/registry.json'])
  assert.equal(plan.registryChanged, true)
})


test('region destination membership changes do not invalidate shared render dependencies', () => {
  const region = {
    id: 'fr-grand-est',
    record_status: 'active',
    publication_status: 'source_implemented',
    route: '/places/france/grand-est',
    source_file: 'seo-pages/places/france/grand-est.js',
    route_aliases: ['/grand-est'],
    destination_ids: ['fr-chaumont'],
  }
  const before = getRegionRenderSignatureData({ regions: [region] })
  const after = getRegionRenderSignatureData({ regions: [{ ...region, destination_ids: ['fr-chaumont', 'fr-nancy'] }] })
  assert.deepEqual(after, before)
  const changedRoute = getRegionRenderSignatureData({ regions: [{ ...region, route: '/places/france/other-region' }] })
  assert.notDeepEqual(changedRoute, before, 'render-relevant region route changes must invalidate the shared signature')
})

test('changed regional guide source selects that region hub as a static render target', () => {
  const plan = selectTestPlan(['seo-pages/places/france/grand-est.js'])
  assert.ok(plan.staticSeoTargetIds.includes('fr-grand-est'), JSON.stringify(plan))
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runSpatial, false)
  assert.equal(plan.runBuild, true)
  const regionRegistryPlan = selectTestPlan(['data/geography/regions.json'])
  assert.equal(regionRegistryPlan.runFullGeography, false)
  assert.equal(regionRegistryPlan.runBuild, true)
})


test('breadcrumb destination assignments are page-specific while shared area labels remain global', () => {
  const before = { areas: { 'meuse': { cs: 'Meuse', en: 'Meuse' } }, destinations: { 'fr-nancy': 'meuse' } }
  const after = { areas: { 'meuse': { cs: 'Meuse', en: 'Meuse' } }, destinations: { 'fr-nancy': 'meuse', 'fr-bar-le-duc': 'meuse' } }
  assert.deepEqual(getBreadcrumbRenderSignatureData(after), getBreadcrumbRenderSignatureData(before))
  assert.deepEqual(getChangedBreadcrumbDestinationIds(before, after), ['fr-bar-le-duc'])
  const changedLabel = { areas: { 'meuse': { cs: 'Mosa', en: 'Meuse' } }, destinations: after.destinations }
  assert.notDeepEqual(getBreadcrumbRenderSignatureData(changedLabel), getBreadcrumbRenderSignatureData(after))
})

test('region membership changes are explicit hub targets, not shared render changes', () => {
  const before = { regions: [{ id: 'fr-grand-est', route: '/places/france/grand-est', destination_ids: ['fr-nancy'] }] }
  const after = { regions: [{ id: 'fr-grand-est', route: '/places/france/grand-est', destination_ids: ['fr-nancy', 'fr-bar-le-duc'] }] }
  assert.deepEqual(getRegionRenderSignatureData(after), getRegionRenderSignatureData(before))
  assert.deepEqual(getChangedRegionMembershipIds(before, after), ['fr-grand-est'])
})
