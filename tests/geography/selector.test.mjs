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

test('shared destination discovery changes select all dependent city checks', () => {
  const plan = selectTestPlan(['functions/_lib/destination-discovery.js'])
  assert.ok(plan.tests.includes('destination-discovery.test.mjs'))
  assert.ok(plan.tests.includes('pages-functions-relations.test.mjs'))
  assert.ok(plan.tests.includes('litomysl.test.mjs'))
  assert.ok(plan.tests.includes('chrudim.test.mjs'))
  assert.equal(plan.runBuild, true)
})

test('documentation-only changes skip application checks', () => {
  const plan = selectTestPlan(['docs/CITY_LANDING_CONTENT_STANDARD.md', 'README.md'])
  assert.equal(plan.skipApplicationChecks, true)
  assert.deepEqual(plan.tests, [])
  assert.equal(plan.runBuild, false)
})

test('unknown application dependencies fail closed to the complete suite', () => {
  const plan = selectTestPlan(['src/components/NewMapWidget.jsx'])
  assert.equal(plan.runFullGeography, true)
  assert.equal(plan.runBuild, true)
  assert.ok(plan.tests.length > 30)
})

test('workflow changes validate the selector, runtime smoke test and build without legacy editorial failures', () => {
  const plan = selectTestPlan(['.github/workflows/deploy.yml'])
  assert.equal(plan.runFullGeography, false)
  assert.equal(plan.runBuild, true)
  assert.ok(plan.tests.includes('selector.test.mjs'))
  assert.ok(plan.tests.includes('pages-functions-relations.test.mjs'))
})

test('targeted shared SSR contract runner executes only the requested destination', () => {
  const result = spawnSync(process.execPath, ['--test', 'tests/geography/destination-page-contract.test.mjs'], {
    cwd: ROOT,
    encoding: 'utf8',
    env: { ...process.env, EE_CONTRACT_SLUGS: '/places/czechia/plzen' },
  })
  assert.equal(result.status, 0, result.stdout + result.stderr)
  assert.match(result.stdout, /Plzeň renders the shared destination contract/)
  assert.doesNotMatch(result.stdout, /Rumburk renders the shared destination contract/)
})
