import fs from 'node:fs'
import path from 'node:path'
import { execFileSync, spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const testsDir = path.join(root, 'tests/geography')
const routesDir = path.join(root, 'functions/[lang]/places/czechia')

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

  const slugs = [...new Set(changed
    .map(file => file.match(/^functions\/\[lang\]\/places\/czechia\/([^/]+)\.js$/)?.[1])
    .filter(Boolean))]

  const focusedTests = slugs
    .map(slug => path.join(testsDir, slug + '.test.mjs'))
    .filter(file => fs.existsSync(file))

  if (focusedTests.length === 0) {
    console.log('No destination landing-page test is needed: this change does not modify a city page with a focused test.')
    process.exit(0)
  }

  console.log('Running focused tests only: ' + focusedTests.map(file => path.basename(file)).join(', '))
  for (const file of focusedTests) runTest(file)
} else {
  console.error('Usage: node scripts/geography/test-city.mjs <city-slug> | --changed')
  process.exit(2)
}
