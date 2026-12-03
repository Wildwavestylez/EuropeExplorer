import fs from 'node:fs'
import path from 'node:path'
import { execFileSync, spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const testsDir = path.join(root, 'tests/geography')

function runTest(file) {
  console.log('\n▶ Testing current destination: ' + path.basename(file))
  const result = spawnSync(process.execPath, ['--test', file], {
    cwd: root,
    stdio: 'inherit'
  })
  if (result.status !== 0) process.exit(result.status ?? 1)
}

const args = process.argv.slice(2)
if (args.length === 1 && args[0] !== '--changed') {
  const slug = args[0].replace(/\.js$/, '')
  if (!/^[a-z0-9-]+$/.test(slug)) {
    console.error('Use a destination slug, for example: npm run test:city -- semily')
    process.exit(2)
  }
  const file = path.join(testsDir, slug + '.test.mjs')
  if (!fs.existsSync(file)) {
    console.error('No focused geography test found for: ' + slug)
    process.exit(1)
  }
  runTest(file)
} else if (args.length === 1 && args[0] === '--changed') {
  const base = process.env.EE_BASE_SHA || 'HEAD^'
  let changed
  try {
    changed = execFileSync('git', ['diff', '--name-only', base, 'HEAD'], {
      cwd: root,
      encoding: 'utf8'
    }).split('\n').filter(Boolean)
  } catch (error) {
    console.error('Could not determine changed files against ' + base)
    console.error(error.message)
    process.exit(2)
  }

  const selected = new Set()

  // A changed city route selects only that city's focused test.
  for (const file of changed) {
    const match = file.match(/^functions\/\[lang\]\/places\/czechia\/([^/]+)\.js$/)
    if (!match) continue
    const slug = match[1]
    const candidates = [slug + '.test.mjs', slug + '-page.test.mjs', slug + '-release-contract.test.mjs']
    for (const candidate of candidates) {
      const testFile = path.join(testsDir, candidate)
      if (fs.existsSync(testFile)) selected.add(testFile)
    }
  }

  // Also support workflows where the city test is committed after its route.
  for (const file of changed) {
    const match = file.match(/^tests\/geography\/([^/]+)\.test\.mjs$/)
    if (!match) continue
    const name = match[1]
    if (['countries', 'destination-discovery', 'destination-page-contract', 'generator'].includes(name)) continue
    if (name.endsWith('-region-page')) continue
    selected.add(path.join(root, file))
  }

  const focusedTests = [...selected].sort()
  if (focusedTests.length === 0) {
    console.log('No city landing-page test is needed: this commit does not change a city route or its focused test.')
    process.exit(0)
  }

  console.log('Running focused city tests only: ' + focusedTests.map(file => path.basename(file)).join(', '))
  for (const file of focusedTests) runTest(file)
} else {
  console.error('Usage: node scripts/geography/test-city.mjs <city-slug> | --changed')
  process.exit(2)
}
