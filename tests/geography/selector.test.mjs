import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { selectTestPlan } from '../../scripts/testing/select-tests.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')

test('one Czech destination route selects only its focused tests and shared contract entry', () => {
  const plan = selectTestPlan(['functions/[lang]/places/czechia/litomysl.js'])
  assert.ok(plan.tests.includes('litomysl.test.mjs'))
  assert.ok(plan.tests.includes('destination-page-contract.test.mjs'), JSON.stringify(plan))
  assert.deepEqual(plan.contractSlugs, ['/places/czechia/litomysl'])
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runSpatial, false)
  assert.equal(plan.runBuild, true)
})

test('a current-contract destination without a unique test still gets its targeted contract', () => {
  const plan = selectTestPlan(['functions/[lang]/places/czechia/plzen.js'])
  assert.deepEqual(plan.contractSlugs, ['/places/czechia/plzen'])
  assert.ok(plan.tests.includes('destination-page-contract.test.mjs'))
  assert.equal(plan.runFullGeography, false)
})

test('spatial implementation changes select spatial work without unrelated city tests', () => {
  const plan = selectTestPlan(['scripts/geography/find-nearest-spatial.mjs'])
  assert.equal(plan.runSpatial, true)
  assert.equal(plan.runBuild, true)
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.tests.some(name => name === 'litomysl.test.mjs' || name === 'plzen.test.mjs'), false)
})

test('shared destination discovery changes select comprehensive registry-wide integration checks', () => {
  const plan = selectTestPlan(['functions/_lib/destination-discovery.js'])
  assert.ok(plan.tests.includes('destination-discovery.test.mjs'))
  assert.ok(plan.tests.includes('pages-functions-relations.test.mjs'))
  assert.equal(plan.tests.includes('litomysl.test.mjs'), false)
  assert.equal(plan.tests.includes('chrudim.test.mjs'), false)
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runBuild, true)
})

test('test-selection logic changes validate runtime integration and production build', () => {
  const plan = selectTestPlan(['scripts/testing/select-tests.mjs'])
  assert.ok(plan.tests.includes('selector.test.mjs'))
  assert.ok(plan.tests.includes('pages-functions-relations.test.mjs'))
  assert.ok(plan.tests.includes('destination-discovery.test.mjs'))
  assert.equal(plan.runBuild, true)
  assert.equal(plan.runFullGeography, false)
})

test('selector test changes validate runtime integration and production build', () => {
  const plan = selectTestPlan(['tests/geography/selector.test.mjs'])
  assert.ok(plan.tests.includes('selector.test.mjs'))
  assert.ok(plan.tests.includes('pages-functions-relations.test.mjs'))
  assert.ok(plan.tests.includes('destination-discovery.test.mjs'))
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
  assert.ok(plan.tests.includes('destination-discovery.test.mjs'))
  assert.ok(plan.tests.includes('pages-functions-relations.test.mjs'))
  assert.equal(plan.tests.length < 10, true)
})

test('Železná Ruda route does not trigger unrelated city audits when it has no dedicated test yet', () => {
  const plan = selectTestPlan(['functions/[lang]/places/czechia/zelezna-ruda.js'])
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runBuild, true)
  assert.ok(plan.tests.includes('destination-discovery.test.mjs'))
  assert.ok(plan.tests.includes('pages-functions-relations.test.mjs'))
  assert.equal(plan.tests.includes('nepomuk.test.mjs'), false)
  assert.equal(plan.tests.length < 10, true)
})

test('workflow changes validate the selector, runtime smoke test and build without legacy editorial failures', () => {
  const plan = selectTestPlan(['.github/workflows/deploy.yml'])
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runBuild, true)
  assert.ok(plan.tests.includes('selector.test.mjs'))
  assert.ok(plan.tests.includes('pages-functions-relations.test.mjs'))
})

test('a real destination change runs its focused test and only its shared SSR contract', () => {
  const plan = selectTestPlan(['functions/[lang]/places/czechia/chrudim.js'])
  const files = plan.tests.map(name => 'tests/geography/' + name)
  const result = spawnSync(process.execPath, ['--test', ...files], {
    cwd: ROOT,
    encoding: 'utf8',
    env: { ...process.env, EE_CONTRACT_SLUGS: plan.contractSlugs.join(',') },
  })
  assert.equal(result.status, 0, result.stdout + result.stderr)
})

test('the isolated spatial validation group and source-index checks pass without city tests', () => {
  const spatialFiles = [
    'tests/geography/spatial-shards.test.mjs',
    'tests/geography/build-spatial-shards.test.mjs',
    'tests/geography/find-nearest-spatial.test.mjs',
    'tests/geography/build-source-index.test.mjs',
    'tests/geography/source-index-data-parity.test.mjs',
    'tests/geography/litomysl-spatial-parity.test.mjs',
    'tests/geography/plan-incremental-update.test.mjs',
    'tests/geography/real-data-incremental-plan.test.mjs',
    'tests/geography/write-incremental-plan.test.mjs',
    'tests/geography/spatial-full-generation.test.mjs',
  ]
  for (const script of ['scripts/geography/build-spatial-shards.mjs', 'scripts/geography/generate-source-index.mjs']) {
    const check = spawnSync(process.execPath, [script, '--check'], { cwd: ROOT, encoding: 'utf8' })
    assert.equal(check.status, 0, check.stdout + check.stderr)
  }
  const tests = spawnSync(process.execPath, ['--test', ...spatialFiles], { cwd: ROOT, encoding: 'utf8' })
  assert.equal(tests.status, 0, tests.stdout + tests.stderr)
})

test('destination registry changes select shared data, generator and spatial dependencies only', () => {
  const plan = selectTestPlan(['data/geography/registry.json'])
  assert.ok(plan.tests.includes('countries.test.mjs'))
  assert.ok(plan.tests.includes('generator.test.mjs'))
  assert.ok(plan.tests.includes('destination-discovery.test.mjs'))
  assert.equal(plan.tests.includes('chrudim.test.mjs'), false)
  assert.equal(plan.runSpatial, true)
  assert.equal(plan.runBuild, true)
  assert.equal(plan.runFullGeography, false)
})

test('a regional landing-page change selects only that region page test', () => {
  const plan = selectTestPlan(['functions/[lang]/places/czechia/central-bohemia.js'])
  assert.deepEqual(plan.tests, ['central-bohemia-region-page.test.mjs'])
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runBuild, true)
})

test('a Slovak regional landing-page change selects only its focused region test', () => {
  const plan = selectTestPlan(['functions/[lang]/places/slovakia/banska-bystrica-region.js'])
  assert.deepEqual(plan.tests, ['banska-bystrica-region-page.test.mjs'])
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runBuild, true)
})

test('shared navigation changes select only their dependent navigation checks', () => {
  const prague = selectTestPlan(['functions/_lib/prague-navigation.js'])
  assert.deepEqual(prague.tests, ['prague-navigation.test.mjs'])
  const west = selectTestPlan(['functions/_lib/west-bohemia-navigation.js'])
  assert.ok(west.tests.includes('west-bohemia-navigation.test.mjs'))
  assert.ok(west.tests.includes('west-bohemia-region-page.test.mjs'))
  assert.equal(west.runFullGeography, false)
})

test('combined destination and shared discovery changes merge only their required checks', () => {
  const plan = selectTestPlan([
    'functions/[lang]/places/czechia/chrudim.js',
    'functions/_lib/destination-discovery.js',
    'data/geography/relations/czechia/chrudim.json',
  ])
  assert.ok(plan.tests.includes('chrudim.test.mjs'))
  assert.ok(plan.tests.includes('destination-page-contract.test.mjs'))
  assert.ok(plan.tests.includes('destination-discovery.test.mjs'))
  assert.ok(plan.tests.includes('pages-functions-relations.test.mjs'))
  assert.equal(plan.tests.includes('litomysl.test.mjs'), false)
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runSpatial, false)
  assert.equal(plan.runBuild, true)
})

test("Trevi Fountain route selects its focused localized landing-page test", () => {
  const plan = selectTestPlan(['functions/[lang]/places/italy/rome/trevi-fountain.js'])
  assert.ok(plan.tests.includes('trevi-fountain.test.mjs'))
  assert.ok(plan.tests.includes('destination-discovery.test.mjs'))
  assert.ok(plan.tests.includes('pages-functions-relations.test.mjs'))
  assert.equal(plan.runBuild, true)
  assert.equal(plan.runFullGeography, false)
})

test("Pantheon route selects its focused localized landing-page test", () => {
  const plan = selectTestPlan(['functions/[lang]/places/italy/rome/pantheon.js'])
  assert.ok(plan.tests.includes('pantheon.test.mjs'))
  assert.ok(plan.tests.includes('destination-discovery.test.mjs'))
  assert.ok(plan.tests.includes('pages-functions-relations.test.mjs'))
  assert.equal(plan.runBuild, true)
  assert.equal(plan.runFullGeography, false)
})

test("local-cluster renderer and Rome hub use targeted navigation tests", () => {
  const localRenderer = selectTestPlan(['functions/_lib/local-cluster-discovery.js'])
  assert.ok(localRenderer.tests.includes('destination-discovery.test.mjs'))
  assert.ok(localRenderer.tests.includes('pages-functions-relations.test.mjs'))
  assert.equal(localRenderer.runFullGeography, false)
  assert.equal(localRenderer.runBuild, true)

  const rome = selectTestPlan(['functions/[lang]/places/italy/rome.js'])
  assert.ok(rome.tests.includes('destination-discovery.test.mjs'))
  assert.ok(rome.tests.includes('pages-functions-relations.test.mjs'))
  assert.equal(rome.runFullGeography, false)
  assert.equal(rome.runBuild, true)
})

test('local landmark generation changes select isolated local checks without rebuilding global spatial indexes', () => {
  const generator = selectTestPlan(['scripts/geography/generate-local-relations.mjs'])
  assert.equal(generator.runLocal, true)
  assert.equal(generator.runSpatial, false)
  assert.equal(generator.runBuild, true)
  assert.ok(generator.tests.includes('local-landmark-discovery.test.mjs'))

  const registry = selectTestPlan(['data/geography/registry.json'])
  assert.equal(registry.runLocal, true)
  assert.equal(registry.runSpatial, true)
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
  const plan = selectTestPlan(['functions/[lang]/places/italy/rome/roman-forum.js'])
  assert.ok(plan.tests.includes('roman-forum.test.mjs'))
  assert.ok(plan.tests.includes('destination-discovery.test.mjs'))
  assert.ok(plan.tests.includes('pages-functions-relations.test.mjs'))
  assert.equal(plan.runBuild, true)
  assert.equal(plan.runFullGeography, false)
})

test("Roman Forum local relation shard selects its focused page test", () => {
  const plan = selectTestPlan(['data/geography/local-relations/it-roman-forum.json'])
  assert.ok(plan.tests.includes('roman-forum.test.mjs'))
  assert.ok(plan.tests.includes('local-landmark-discovery.test.mjs'))
  assert.equal(plan.runLocal, true)
  assert.equal(plan.runSpatial, false)
  assert.equal(plan.runBuild, true)
})


test('generated destination photo index changes select focused card checks without full geography audit', () => {
  const plan = selectTestPlan(['data/geography/destination-photos.json'])
  assert.ok(plan.tests.includes('destination-discovery.test.mjs'))
  assert.ok(plan.tests.includes('pages-functions-relations.test.mjs'))
  assert.equal(plan.runBuild, true)
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runSpatial, false)
})


test('Stříbro route selects only its focused shared destination contract', () => {
  const plan = selectTestPlan(['functions/[lang]/places/czechia/stribro.js'])
  assert.deepEqual(plan.contractSlugs, ['/places/czechia/stribro'])
  assert.ok(plan.tests.includes('destination-page-contract.test.mjs'))
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runSpatial, false)
  assert.equal(plan.runBuild, true)
})


test('Horšovský Týn route selects its focused test and shared destination contract', () => {
  const plan = selectTestPlan(['functions/[lang]/places/czechia/horsovsky-tyn.js'])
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
    'functions/[lang]/places/czechia/blatna.js',
    'tests/geography/blatna.test.mjs'
  ])
  assert.ok(plan.tests.includes('blatna.test.mjs'))
  assert.ok(plan.tests.includes('south-bohemia-region-page.test.mjs'))
  assert.equal(plan.tests.includes('piazza-navona.test.mjs'), false)
  assert.equal(plan.tests.includes('vatican-museums.test.mjs'), false)
  assert.equal(plan.tests.includes('destination-discovery.test.mjs'), false)
  assert.equal(plan.tests.includes('pages-functions-relations.test.mjs'), false)
  assert.equal(plan.runSpatial, true)
  assert.equal(plan.runSpatialTests, false)
  assert.equal(plan.runLocal, false)
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runBuild, true)
})
