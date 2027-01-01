import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const TESTS = path.join(ROOT, 'tests/geography')
const CONTRACT_SOURCE = fs.readFileSync(path.join(TESTS, 'destination-page-contract.mjs'), 'utf8')
const CONTRACT_PAGE_FILES = new Set([...CONTRACT_SOURCE.matchAll(/\bfile:\s*'([^']+)'/g)].map(match => match[1]))
const CONTRACT_PAGE_ROUTES = new Map([...CONTRACT_SOURCE.matchAll(/\{[^}]*file:\s*'([^']+)'[^}]*slug:\s*'([^']+)'[^}]*\}/g)].map(match => [match[1], match[2]]))

const SPATIAL_TESTS = [
  'spatial-shards.test.mjs',
  'build-spatial-shards.test.mjs',
  'find-nearest-spatial.test.mjs',
  'build-source-index.test.mjs',
  'source-index-data-parity.test.mjs',
  'litomysl-spatial-parity.test.mjs',
  'plan-incremental-update.test.mjs',
  'real-data-incremental-plan.test.mjs',
  'write-incremental-plan.test.mjs',
  'spatial-full-generation.test.mjs',
  'generator.test.mjs',
]

const GLOBAL_TESTS = new Set([
  'countries.test.mjs',
  'destination-discovery.test.mjs',
  'destination-page-contract.test.mjs',
  'generator.test.mjs',
  'regions.test.mjs',
  'pages-functions-relations.test.mjs',
  'no-legacy-relation-imports.test.mjs',
  'prague-navigation.test.mjs',
  'west-bohemia-navigation.test.mjs',
  'selector.test.mjs',
])

function addStaticSeoTargetsForDestinationSource(file, targets) {
  const registry = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/geography/registry.json'), 'utf8'))
  const destination = registry.destinations.find(item => item.source_file === file)
  if (!destination?.id) return
  targets.add(destination.id)
  const relationsFile = path.join(ROOT, 'data/geography/relations', destination.id + '.json')
  if (!fs.existsSync(relationsFile)) return
  const relations = JSON.parse(fs.readFileSync(relationsFile, 'utf8'))
  const nearest = relations.locales?.en || relations.locales?.de || []
  nearest.forEach(item => { if (item?.id) targets.add(item.id) })
}

function addStaticSeoTargetsForRegionSource(file, targets) {
  const regions = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/geography/regions.json'), 'utf8'))
  const region = regions.regions?.find(item => item.source_file === file)
  if (region?.id) targets.add(region.id)
}

function existsTest(name) {
  return fs.existsSync(path.join(TESTS, name))
}

function cityTests() {
  return fs.readdirSync(TESTS)
    .filter(name => name.endsWith('.test.mjs') && !GLOBAL_TESTS.has(name) && !name.endsWith('-region-page.test.mjs') && !SPATIAL_TESTS.includes(name))
    .sort()
}

function regionTests() {
  return fs.readdirSync(TESTS)
    .filter(name => name.endsWith('-region-page.test.mjs'))
    .sort()
}

function addDestinationChecksForRelationShard(file, add, contractSlugs) {
  const destinationId = path.basename(file, '.json')
  const registry = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/geography/registry.json'), 'utf8'))
  const destination = registry.destinations.find(item => item.id === destinationId)
  if (!destination?.route) return

  const route = destination.route.match(/^\/places\/([^/]+)\/(.+)$/)
  if (!route) return
  const [, country, routeSlug] = route
  const candidates = [
    routeSlug.replaceAll('/', '-') + '.test.mjs',
    routeSlug.split('/').at(-1) + '.test.mjs',
    routeSlug.replaceAll('/', '-') + '-page.test.mjs',
    routeSlug.replaceAll('/', '-') + '-release-contract.test.mjs',
  ]
  candidates.forEach(add)

  const hasSharedContract = CONTRACT_PAGE_FILES.has(country + '/' + routeSlug + '.js')
    || CONTRACT_PAGE_FILES.has(routeSlug + '.js')
  if (hasSharedContract) {
    contractSlugs.add(destination.route)
    add('destination-page-contract.test.mjs')
  }
}

export function selectTestPlan(changedFiles, { globalRegistryChanged = true, localRegistryChanged = true, changedContractRoutes = [] } = {}) {
  const tests = new Set()
  const contractSlugs = new Set()
  const staticSeoTargetIds = new Set()
  let runSpatial = false
  let runSpatialTests = true
  let runLocal = false
  let runFullGeography = false
  let runBuild = false
  let hasApplicationChange = false
  let hasNonDocumentationChange = false
  const reasons = []

  const add = name => { if (existsTest(name)) tests.add(name) }
  const addAllCities = () => cityTests().forEach(add)

  for (const raw of changedFiles) {
    const file = raw.replace(/^\.\//, '')
    if (!file || file.startsWith('docs/') || file.endsWith('.md') || file.startsWith('.github/')) {
      if (file.startsWith('.github/')) {
        hasNonDocumentationChange = true
        add('selector.test.mjs')
        runBuild = true
        reasons.push('CI/workflow configuration changed; validating selector, runtime smoke test and production build')
      }
      continue
    }

    hasNonDocumentationChange = true

    if (file.startsWith('scripts/testing/')) {
      add('selector.test.mjs')
      runBuild = true
      hasApplicationChange = true
      reasons.push('test-selection logic changed; validating discovery, runtime integration and production build')
      continue
    }

    if (file.startsWith('tests/geography/')) {
      const name = path.basename(file)
      if (name === 'destination-page-contract.test.mjs') {
        add(name)
        contractSlugs.add('*')
      } else if (name === 'destination-page-contract.mjs') {
        add('destination-page-contract.test.mjs')
        const destinationRouteChanges = changedFiles
          .map(changed => changed.match(/^(?:functions\/\[lang\]\/places|seo-pages\/places)\/(.+\.js)$/)?.[1])
          .filter(Boolean)
        const focusedTests = changedFiles
          .map(changed => changed.match(/^tests\/geography\/([^/]+)\.test\.mjs$/)?.[1])
          .filter(Boolean)
        let focusedContractFound = false
        for (const route of changedContractRoutes) {
          contractSlugs.add(route)
          focusedContractFound = true
        }
        for (const routeFile of destinationRouteChanges) {
          const route = CONTRACT_PAGE_ROUTES.get(routeFile)
          if (route) {
            contractSlugs.add(route)
            focusedContractFound = true
          }
        }
        for (const slug of focusedTests) {
          const route = CONTRACT_PAGE_ROUTES.get('germany/' + slug + '.js')
            || [...CONTRACT_PAGE_ROUTES].find(([file]) => file.endsWith('/' + slug + '.js'))?.[1]
          if (route) {
            contractSlugs.add(route)
            focusedContractFound = true
          }
        }
        // Adding a new page's shared-contract record should test that page only.
        // A shared contract edit without an identifiable destination remains a full audit.
        if (!focusedContractFound && destinationRouteChanges.length === 0) contractSlugs.add('*')
      } else if (name === 'selector.test.mjs') {
        add(name)
        runBuild = true
        hasApplicationChange = true
        reasons.push('test selector contract changed; validating discovery, runtime integration and production build')
      } else if (name === 'no-legacy-relation-imports.test.mjs') {
        add(name)
        add('pages-functions-relations.test.mjs')
        add('destination-discovery.test.mjs')
        runBuild = true
        hasApplicationChange = true
        reasons.push('production relation-loader guard changed; validating runtime integration and production build')
      } else if (file === 'tests/geography/helpers/mock-relation-assets.mjs') {
        add('no-legacy-relation-imports.test.mjs')
        add('pages-functions-relations.test.mjs')
        add('destination-discovery.test.mjs')
        add('poysdorf.test.mjs')
        add('relations-assets.test.mjs')
        runBuild = true
        hasApplicationChange = true
        reasons.push('shared relation asset test shim changed; validating loader, asset publishing and destination SSR without unrelated city audits')
      } else if (name === 'relation-shard-fixture.mjs') {
        runFullGeography = true
        reasons.push('shared relation test fixture changed')
      } else if (name.endsWith('.test.mjs')) {
        add(name)
      } else {
        runFullGeography = true
        reasons.push('shared or unclassified geography test support changed')
      }
      continue
    }

    if (file.startsWith('data/geography/local-relations/')) {
      addDestinationChecksForRelationShard(file, add, contractSlugs)
      runBuild = true
      hasApplicationChange = true
      reasons.push('only the destination pages whose local relation shards changed are re-tested')
      continue
    }

    if ([
      'scripts/geography/static-seo-targets.mjs',
      'scripts/geography/generate-static-seo.mjs',
      'scripts/geography/check-static-seo.mjs',
    ].includes(file)) {
      add('generator.test.mjs')
      add('destination-discovery.test.mjs')
      add('pages-functions-relations.test.mjs')
      add('local-landmark-discovery.test.mjs')
      add('regions.test.mjs')
      runSpatial = true
      runSpatialTests = false
      runLocal = true
      runFullGeography = false
      runBuild = true
      hasApplicationChange = true
      reasons.push('static SEO generation/routing changed; rebuild nearest-eight data, run focused relation tests and production build')
      continue
    }

    if (file === 'scripts/geography/generate-local-relations.mjs' || file === 'scripts/geography/validate-registry.mjs') {
      add('local-landmark-discovery.test.mjs')
      add('generator.test.mjs')
      add('pages-functions-relations.test.mjs')
      runLocal = true
      runBuild = true
      hasApplicationChange = true
      reasons.push('shared local landmark relation generation or registry validation changed')
      continue
    }

    if ([
      'scripts/geography/build-source-index.mjs',
      'scripts/geography/build-spatial-shards.mjs',
      'scripts/geography/build-seo-map-export.mjs',
      'scripts/geography/generate-relations.mjs',
      'scripts/geography/find-nearest-spatial.mjs',
      'scripts/geography/plan-incremental-update.mjs',
      'scripts/geography/build-relations-spatial.mjs',
      'scripts/geography/required-audit.mjs',
    ].includes(file)) {
      runSpatial = true
      runSpatialTests = true
      runLocal = true
      runFullGeography = true
      runBuild = true
      hasApplicationChange = true
      add('generator.test.mjs')
      reasons.push('regional hub exclusion changed in spatial, map or nearest-eight generation; rebuild and audit all geography outputs')
      continue
    }

    if (file === 'scripts/geography/generate-destination-photos.mjs') {
      add('destination-photos.test.mjs')
      runBuild = true
      hasApplicationChange = true
      reasons.push('destination photo index generator changed; preserve photo metadata without rebuilding spatial network')
      continue
    }

    if (file.startsWith('scripts/geography/') || file.startsWith('data/geography/spatial/')) {
      runSpatial = true
      runBuild = true
      hasApplicationChange = true
      add('generator.test.mjs')
      reasons.push('spatial generation or source-index dependency changed')
      continue
    }

    if (file === 'data/geography/registry.schema.json') {
      add('generator.test.mjs')
      add('local-landmark-discovery.test.mjs')
      add('destination-discovery.test.mjs')
      add('pages-functions-relations.test.mjs')
      runLocal = true
      runBuild = true
      hasApplicationChange = true
      reasons.push('destination registry schema changed; validating local discovery metadata without rebuilding global spatial indexes')
      continue
    }

    if (file === 'data/geography/registry.json') {
      // Only changes to global destinations require the global spatial network; local-only changes stay isolated.
      // A local landmark addition affects the isolated local graph, not city nearest-eight.
      runSpatial = runSpatial || globalRegistryChanged
      runSpatialTests = false
      runLocal = runLocal || localRegistryChanged
      runBuild = true
      hasApplicationChange = true
      reasons.push(globalRegistryChanged && localRegistryChanged
        ? 'global and local destination registry changed; regenerate both affected graphs'
        : globalRegistryChanged
          ? 'global destination registry changed; regenerate the global nearest-eight graph without unrelated city editorial tests'
          : 'local-only destination registry change; regenerate isolated local graph without rebuilding global spatial indexes')
      continue
    }

    if (file === 'data/geography/rules.json') {
      add('generator.test.mjs')
      runSpatial = true
      runBuild = true
      hasApplicationChange = true
      reasons.push('geography generation rules changed')
      continue
    }

    if (file === 'data/geography/destination-photos.json') {
      runBuild = true
      hasApplicationChange = true
      reasons.push('generated photo index changed; validate generated metadata and production build')
      continue
    }

    if (file.startsWith('data/geography/relations/')) {
      addDestinationChecksForRelationShard(file, add, contractSlugs)
      runBuild = true
      hasApplicationChange = true
      reasons.push('only destinations with changed nearest-eight relation shards are re-tested')
      continue
    }

    if (file === 'functions/_lib/relations-loader.js') {
      add('pages-functions-relations.test.mjs')
      add('destination-discovery.test.mjs')
      runBuild = true
      hasApplicationChange = true
      continue
    }

    if (file === 'seo-pages/_lib/destination-discovery.js' || file === 'seo-pages/places/_middleware.js') {
      add('destination-discovery.test.mjs')
      add('pages-functions-relations.test.mjs')
      runBuild = true
      hasApplicationChange = true
      reasons.push('shared discovery integration tests cover all registered destinations and locales')
      continue
    }

    if (file === 'seo-pages/_lib/local-relations-loader.js') {
      add('local-landmark-discovery.test.mjs')
      runBuild = true
      hasApplicationChange = true
      continue
    }

    if (file === 'seo-pages/_lib/local-cluster-discovery.js') {
      add('local-landmark-discovery.test.mjs')
      runBuild = true
      hasApplicationChange = true
      reasons.push('local landmark renderer changed; validate isolated local navigation and production build')
      continue
    }

    if (file === 'seo-pages/places/_middleware.js') {
      add('local-landmark-discovery.test.mjs')
      add('destination-discovery.test.mjs')
      add('pages-functions-relations.test.mjs')
      runBuild = true
      hasApplicationChange = true
      reasons.push('shared Pages middleware changed; validate global and local discovery integration')
      continue
    }

    if (file === 'seo-pages/places/italy/rome.js' || file.startsWith('seo-pages/places/italy/rome/')) {
      const legacyRomeRoute = file.match(/^seo-pages\/places\/italy\/(rome(?:\/.+)?)\.js$/)
      if (legacyRomeRoute) {
        const routeSlug = legacyRomeRoute[1]
        if (CONTRACT_PAGE_FILES.has('italy/' + routeSlug + '.js') || CONTRACT_PAGE_FILES.has(routeSlug + '.js')) {
          contractSlugs.add('/places/italy/' + routeSlug)
          add('destination-page-contract.test.mjs')
        }
      }
      if (file === 'seo-pages/places/italy/rome/pantheon.js') add('pantheon.test.mjs')
      if (file === 'seo-pages/places/italy/rome/trevi-fountain.js') add('trevi-fountain.test.mjs')
      if (file === 'seo-pages/places/italy/rome/roman-forum.js') add('roman-forum.test.mjs')
      const route = file.match(/^functions\/\[lang\]\/places\/([^/]+)\/(.+)\.js$/)
      if (route) {
        const [, country, routeSlug] = route
        if (CONTRACT_PAGE_FILES.has(country + '/' + routeSlug + '.js') || CONTRACT_PAGE_FILES.has(routeSlug + '.js')) {
          contractSlugs.add('/places/' + country + '/' + routeSlug)
          add('destination-page-contract.test.mjs')
        }
      }
      runBuild = true
      hasApplicationChange = true
      reasons.push('Rome hub or area route changed; validating only its own page contract and focused test')
      continue
    }

    if (file === 'seo-pages/_lib/prague-navigation.js') {
      add('prague-navigation.test.mjs')
      runBuild = true
      hasApplicationChange = true
      continue
    }

    if (file === 'seo-pages/_lib/west-bohemia-navigation.js') {
      add('west-bohemia-navigation.test.mjs')
      add('west-bohemia-region-page.test.mjs')
      runBuild = true
      hasApplicationChange = true
      continue
    }

    if (file === 'seo-pages/_lib/country-guide-renderer.js' || file.startsWith('seo-pages/_data/')) {
      add('countries.test.mjs')
      runBuild = true
      hasApplicationChange = true
      continue
    }

    const regionRoute = file.match(/^functions\/\[lang\]\/places\/(?:czechia\/(central-bohemia|east-bohemia|north-bohemia|south-bohemia|west-bohemia|lipensko|vysocina)|slovakia\/(nitra|zilina|bratislava|trnava|trencin|banska-bystrica)-region)\.js$/)
    if (regionRoute) {
      add((regionRoute[1] || regionRoute[2]) + '-region-page.test.mjs')
      runBuild = true
      hasApplicationChange = true
      continue
    }

    const route = file.match(/^functions\/\[lang\]\/places\/([^/]+)\/(.+)\.js$/)
    if (route) {
      const [, country, routeSlug] = route
      const candidates = [
        routeSlug.replaceAll('/', '-') + '.test.mjs',
        routeSlug.split('/').at(-1) + '.test.mjs',
        routeSlug.replaceAll('/', '-') + '-page.test.mjs',
        routeSlug.replaceAll('/', '-') + '-release-contract.test.mjs',
      ]
      candidates.forEach(add)
      const pageSlug = '/places/' + country + '/' + routeSlug
      const hasSharedContract = CONTRACT_PAGE_FILES.has(country + '/' + routeSlug + '.js') || CONTRACT_PAGE_FILES.has(routeSlug + '.js')
      if (hasSharedContract) {
        contractSlugs.add(pageSlug)
        add('destination-page-contract.test.mjs')
      }
      if (candidates.every(name => !existsTest(name)) && !hasSharedContract) {
        // An untested single page must not fan out into every city's editorial test.
        // Require the production build; publication must add the route to the shared page contract.
        reasons.push('destination route has no dedicated test or shared contract entry; production build only, add the page to the shared contract before publication: ' + file)
      }
      runBuild = true
      hasApplicationChange = true
      continue
    }

    if (file === 'data/geography/regions.json') {
      add('regions.test.mjs')
      runBuild = true
      hasApplicationChange = true
      continue
    }

    const legacyRegionRoute = file.match(/^seo-pages\/places\/(?:czechia\/(central-bohemia|east-bohemia|north-bohemia|south-bohemia|west-bohemia|lipensko|vysocina)|slovakia\/(nitra|zilina|bratislava|trnava|trencin|banska-bystrica)-region)\.js$/)
    if (legacyRegionRoute) {
      add((legacyRegionRoute[1] || legacyRegionRoute[2]) + '-region-page.test.mjs')
      runBuild = true
      hasApplicationChange = true
      reasons.push('legacy regional landing page changed; run only its focused region test and production build')
      continue
    }

    if (file.startsWith('data/geography/regions/') || file.startsWith('seo-pages/places/czechia/') && /-(?:bohemia|region|lipensko)\.js$/.test(file)) {
      add('regions.test.mjs')
      regionTests().forEach(add)
      runBuild = true
      hasApplicationChange = true
      continue
    }

    if (file === 'public/sitemap.xml') {
      // A sitemap edit is validated by focused destination/region tests already changed in the same commit.
      for (const changed of changedFiles) {
        const match = changed.match(/^tests\/geography\/([^/]+)\.test\.mjs$/)
        if (match) add(match[1] + '.test.mjs')
      }
      runBuild = true
      hasApplicationChange = true
      reasons.push('sitemap changed; run only focused tests included in the same change and build')
      continue
    }

    if (file === 'package.json') {
      add('local-landmark-discovery.test.mjs')
      add('destination-discovery.test.mjs')
      add('pages-functions-relations.test.mjs')
      runBuild = true
      hasApplicationChange = true
      continue
    }

    if (file.startsWith('functions/') || file.startsWith('src/') || file.startsWith('public/') || file === 'vite.config.js' || file === 'index.html' || file === 'package.json') {
      // Unknown application files get the shared runtime smoke tests, not every city's editorial suite.
      add('pages-functions-relations.test.mjs')
      runBuild = true
      hasApplicationChange = true
      reasons.push('unclassified application dependency; using shared runtime smoke tests: ' + file)
      continue
    }

    if (file.startsWith('seo-pages/places/') && file.endsWith('.js')) {
      addStaticSeoTargetsForRegionSource(file, staticSeoTargetIds)
      addStaticSeoTargetsForDestinationSource(file, staticSeoTargetIds)
      const route = file.match(/^seo-pages\/places\/([^/]+)\/(.+)\.js$/)
      if (route) {
        const [, country, routeSlug] = route
        const candidates = [
          routeSlug.replaceAll('/', '-') + '.test.mjs',
          routeSlug.split('/').at(-1) + '.test.mjs',
          routeSlug.replaceAll('/', '-') + '-page.test.mjs',
          routeSlug.replaceAll('/', '-') + '-release-contract.test.mjs',
        ]
        candidates.forEach(add)
        const hasSharedContract = CONTRACT_PAGE_FILES.has(country + '/' + routeSlug + '.js')
          || CONTRACT_PAGE_FILES.has(routeSlug + '.js')
        if (hasSharedContract) {
          contractSlugs.add('/places/' + country + '/' + routeSlug)
          add('destination-page-contract.test.mjs')
        }
        runBuild = true
        hasApplicationChange = true
        reasons.push(hasSharedContract || candidates.some(existsTest)
          ? 'legacy SEO landing page changed; run only its focused test/page contract and production build'
          : 'legacy SEO landing page has no focused test or shared contract; production build only, without unrelated global relation smoke tests')
        continue
      }
    }

    // Unknown paths still get a production build; a full geography audit is reserved
    // for explicit full-audit runs and changes to shared geography test fixtures.
    add('pages-functions-relations.test.mjs')
    runBuild = true
    reasons.push('unclassified changed path; using shared runtime smoke tests: ' + file)
  }

  if (runFullGeography && !runSpatial) {
    // Full geography generation/audit is distinct from the full city editorial suite.
    // Spatial implementation changes keep their dedicated spatial validation group.
    for (const name of fs.readdirSync(TESTS).filter(name => name.endsWith('.test.mjs'))) tests.add(name)
    contractSlugs.clear()
  }

  return {
    tests: [...tests].sort(),
    contractSlugs: [...contractSlugs].sort(),
    runSpatial,
    runSpatialTests,
    runLocal,
    runFullGeography,
    registryChanged: changedFiles.includes('data/geography/registry.json') || changedFiles.includes('data/geography/regions.json'),
    runBuild: runBuild || hasApplicationChange,
    skipApplicationChecks: !hasNonDocumentationChange,
    staticSeoTargetIds: [...staticSeoTargetIds].sort(),
    reasons: [...new Set(reasons)],
  }
}

function readGitDiff(base, head) {
  return execFileSync('git', ['diff', '--name-only', '--diff-filter=ACMR', base, head], {
    cwd: ROOT,
    encoding: 'utf8',
  }).split('\n').filter(Boolean)
}


function writeGithubOutput(file, plan) {
  const lines = [
    'test_files=' + plan.tests.map(name => 'tests/geography/' + name).join(' '),
    'contract_slugs=' + plan.contractSlugs.join(','),
    'run_spatial=' + String(plan.runSpatial),
    'run_spatial_tests=' + String(plan.runSpatialTests),
    'run_local=' + String(plan.runLocal),
    'run_full_geography=' + String(plan.runFullGeography),
    'registry_changed=' + String(plan.registryChanged || false),
    'pending_registration_changed=' + String(plan.pendingRegistrationChanged || false),
    'run_build=' + String(plan.runBuild),
    'skip_application_checks=' + String(plan.skipApplicationChecks),
    'static_seo_target_ids=' + (plan.staticSeoTargetIds || []).join(','),
    'reasons=' + plan.reasons.join('; '),
  ]
  fs.appendFileSync(file, lines.join('\n') + '\n')
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [base, head = 'HEAD', outputFlag, outputPath] = process.argv.slice(2)
  if (!base) {
    console.error('Usage: node scripts/testing/select-tests.mjs <base-sha> [head-sha] [--github-output <path>]')
    process.exit(2)
  }
  let changed
  try {
    changed = readGitDiff(base, head)
  } catch (error) {
    console.error('Unable to calculate changed files. Refusing to skip tests.')
    console.error(error.message)
    process.exit(2)
  }
  let globalRegistryChanged = true
  let localRegistryChanged = true
  if (changed.includes('data/geography/registry.json')) {
    try {
      const baseRegistry = JSON.parse(execFileSync('git', ['show', base + ':data/geography/registry.json'], { cwd: ROOT, encoding: 'utf8' }))
      const headRegistry = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/geography/registry.json'), 'utf8'))
      const globalProjection = registry => registry.destinations.filter(destination => destination.discovery_scope !== 'local_cluster')
      const localProjection = registry => registry.destinations.filter(destination => destination.discovery_scope === 'local_cluster')
      globalRegistryChanged = JSON.stringify(globalProjection(baseRegistry)) !== JSON.stringify(globalProjection(headRegistry))
      localRegistryChanged = JSON.stringify(localProjection(baseRegistry)) !== JSON.stringify(localProjection(headRegistry))
    } catch (error) {
      console.warn('Unable to compare registry projections; retaining safe regeneration for both graphs.', error.message)
      globalRegistryChanged = true
      localRegistryChanged = true
    }
  }
  let changedContractRoutes = []
  if (changed.includes('tests/geography/destination-page-contract.mjs')) {
    try {
      const baseSource = execFileSync('git', ['show', base + ':tests/geography/destination-page-contract.mjs'], { cwd: ROOT, encoding: 'utf8' })
      const routeMap = source => new Map([...source.matchAll(/\{[^}]*file:\s*'([^']+)'[^}]*slug:\s*'([^']+)'[^}]*\}/g)].map(match => [match[1], { slug: match[2], record: match[0] }]))
      const baseRoutes = routeMap(baseSource)
      const currentRoutes = routeMap(CONTRACT_SOURCE)
      for (const [file, current] of currentRoutes) {
        if (baseRoutes.get(file)?.record !== current.record) changedContractRoutes.push(current.slug)
      }
      if ([...baseRoutes.keys()].some(file => !currentRoutes.has(file))) changedContractRoutes.push('*')
      if (changedContractRoutes.length === 0) changedContractRoutes.push('*')
    } catch (error) {
      console.warn('Unable to compare destination contract routes; retaining full contract audit.', error.message)
      changedContractRoutes = ['*']
    }
  }
  const plan = selectTestPlan(changed, { globalRegistryChanged, localRegistryChanged, changedContractRoutes })
  plan.registryChanged = changed.includes('data/geography/registry.json') || changed.includes('data/geography/regions.json')
  plan.pendingRegistrationChanged = changed.some(file => file.startsWith('data/geography/pending-destination-additions/') && file.endsWith('.json'))
  if (outputFlag === '--github-output' && outputPath) writeGithubOutput(outputPath, plan)
  console.log(JSON.stringify({ changed, ...plan }, null, 2))
}
