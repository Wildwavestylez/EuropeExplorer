import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'
const registry = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data/geography/registry.json'), 'utf8'))
const regionRegistry = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data/geography/regions.json'), 'utf8'))
const breadcrumbAreas = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data/geography/breadcrumb-areas.json'), 'utf8'))
const activeRegionalHubIds = new Set(regionRegistry.regions.filter(region => region.record_status === 'active' && ['source_implemented', 'published'].includes(region.publication_status)).map(region => region.id))
import { resolveStaticSeoTargets, normalizeRegionalGuideLinks, getRegionRenderSignatureData, getBreadcrumbRenderSignatureData, getChangedRegionMembershipIds, getChangedBreadcrumbDestinationIds, LOCALES } from './static-seo-targets.mjs'
import { getStaticSeoCacheBaseline } from './static-seo-cache-baseline.mjs'

// CACHE BASELINE REPAIR v3 (2027-01-02): Perpignan was newly registered while the restored incremental cache has no locale HTML for fr-perpignan. This shared-signature bump forces one complete baseline render; missing-baseline refusal stays strict.
// CACHE BASELINE REPAIR v2 (2027-01-02): bump the shared render signature to force one complete baseline rebuild after the cache audit found 7 missing unaffected locale HTML entries.
// CACHE BASELINE REPAIR: this shared generator change intentionally disables incremental mode once,
// because the restored cache still misses 14 unaffected locale HTML entries (including earlier region pages). CI must render and
// validate the complete static SEO baseline before incremental runs can safely resume.
// All SEO pages are rendered through the existing page and discovery middleware
// at build time; page sources live in seo-pages/, outside the Functions bundle.
const ROOT = process.cwd()
const CACHE_ROOT = path.join(ROOT, '.cache/static-seo')
const CACHE_PAGES = path.join(CACHE_ROOT, 'pages')
const CACHE_MANIFEST = path.join(CACHE_ROOT, 'manifest.json')
const previousCache = fs.existsSync(CACHE_MANIFEST) ? JSON.parse(fs.readFileSync(CACHE_MANIFEST, 'utf8')) : { entries: {} }
const cacheEntries = {}
let renderErrorStackLogged = false
const sharedSignature = crypto.createHash('sha256').update(['CACHE BASELINE REPAIR 2027-01-02: rebuild complete HTML baseline after 7 missing unaffected locale entries','CACHE BASELINE REPAIR 2027-01-02: rebuild complete HTML baseline after 7 missing unaffected locale entries',
  fs.readFileSync(path.join(ROOT, 'scripts/geography/generate-static-seo.mjs'), 'utf8'),
  fs.readFileSync(path.join(ROOT, 'scripts/geography/static-seo-targets.mjs'), 'utf8'),
  fs.readFileSync(path.join(ROOT, 'scripts/geography/static-seo-cache-baseline.mjs'), 'utf8'),
  fs.readFileSync(path.join(ROOT, 'seo-pages/places/_middleware.js'), 'utf8'),
  fs.readFileSync(path.join(ROOT, 'functions/_middleware.js'), 'utf8'),
  fs.readFileSync(path.join(ROOT, 'seo-pages/_lib/destination-discovery.js'), 'utf8'),
  fs.readFileSync(path.join(ROOT, 'seo-pages/_lib/local-cluster-discovery.js'), 'utf8'),
  fs.readFileSync(path.join(ROOT, 'seo-pages/_lib/country-guide-renderer.js'), 'utf8'),
  // Region destination_ids are page-specific membership; the changed region guide is rendered as an explicit target.
  JSON.stringify(getRegionRenderSignatureData(regionRegistry)),
  JSON.stringify(getBreadcrumbRenderSignatureData(breadcrumbAreas))
].join('\\n')).digest('hex')
const sharedRenderChanged = previousCache.shared_signature !== sharedSignature
if (sharedRenderChanged) console.log('Incremental static SEO disabled: shared render signature changed or missing; refreshing the complete HTML baseline.')
fs.mkdirSync(CACHE_PAGES, { recursive: true })
const PUBLIC = path.join(ROOT, 'public')
const ORIGIN = 'https://europe-explorer.org'
const RELATIONS = path.join(ROOT, 'data/geography/relations')
const TARGETS = resolveStaticSeoTargets(registry, regionRegistry)
let incrementalMode = process.env.EE_STATIC_SEO_INCREMENTAL === 'true'
const currentTargetIds = new Set(TARGETS.map(destination => destination.id))
const cachedTargetIds = new Set(Object.keys(previousCache.entries || {}).map(key => key.split('|')[0]))
const removedCachedTargets = [...cachedTargetIds].filter(id => !currentTargetIds.has(id))
if (removedCachedTargets.length) {
  console.log('Incremental static SEO disabled: cached pages no longer exist in the active target registry (' + removedCachedTargets.join(', ') + ').')
  incrementalMode = false
}
if (sharedRenderChanged) incrementalMode = false
const incrementalIds = new Set((process.env.EE_STATIC_SEO_TARGET_IDS || '').split(',').filter(Boolean))
if (incrementalMode && process.env.EE_BASE_SHA && process.env.EE_HEAD_SHA) {
  let changedFiles = []
  try {
    changedFiles = execFileSync('git', ['diff', '--name-only', '--diff-filter=ACMR', process.env.EE_BASE_SHA, process.env.EE_HEAD_SHA], {
      cwd: ROOT, encoding: 'utf8'
    }).split(String.fromCharCode(10)).filter(Boolean)
  } catch (error) {
    throw new Error('Incremental static SEO build cannot determine changed files: ' + error.message)
  }
  const sharedRenderDependencies = new Set([
    'scripts/geography/generate-static-seo.mjs',
    'scripts/geography/static-seo-targets.mjs',
    'seo-pages/places/_middleware.js',
    'functions/_middleware.js',
    'seo-pages/_lib/destination-discovery.js',
    'seo-pages/_lib/local-cluster-discovery.js',
    'seo-pages/_lib/country-guide-renderer.js'
  ])
  if (changedFiles.some(file => sharedRenderDependencies.has(file))) {
    console.log('Incremental render disabled: shared HTML dependency changed; refreshing full static SEO baseline.')
    incrementalMode = false
  }
  for (const changedFile of changedFiles) {
    const relationParts = changedFile.split('/')
    const relation = relationParts.length === 4 && relationParts[0] === 'data' && relationParts[1] === 'geography' && relationParts[2] === 'relations' && relationParts[3].endsWith('.json')
      ? relationParts[3].slice(0, -5)
      : null
    if (relation) incrementalIds.add(relation)
    for (const destination of TARGETS) {
      if (destination.source_file === changedFile) incrementalIds.add(destination.id)
    }
  }
  if (changedFiles.includes('data/geography/registry.json')) {
    try {
      const previousRegistry = JSON.parse(execFileSync('git', ['show', process.env.EE_BASE_SHA + ':data/geography/registry.json'], {
        cwd: ROOT, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024
      }))
      const previousById = new Map(previousRegistry.destinations.map(destination => [destination.id, destination]))
      for (const destination of registry.destinations) {
        if (destination.record_status === 'active' && ['source_implemented', 'published'].includes(destination.publication_status)
          && JSON.stringify(previousById.get(destination.id)) !== JSON.stringify(destination)) incrementalIds.add(destination.id)
      }
    } catch (error) {
      throw new Error('Incremental static SEO build cannot compare destination registry: ' + error.message)
    }
  }
  if (changedFiles.includes('data/geography/regions.json')) {
    try {
      const previousRegions = JSON.parse(execFileSync('git', ['show', process.env.EE_BASE_SHA + ':data/geography/regions.json'], {
        cwd: ROOT, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024
      }))
      for (const id of getChangedRegionMembershipIds(previousRegions, regionRegistry)) {
        if (TARGETS.some(destination => destination.id === id)) incrementalIds.add(id)
      }
    } catch (error) {
      throw new Error('Incremental static SEO build cannot compare regional membership: ' + error.message)
    }
  }
  if (changedFiles.includes('data/geography/breadcrumb-areas.json')) {
    try {
      const previousBreadcrumbs = JSON.parse(execFileSync('git', ['show', process.env.EE_BASE_SHA + ':data/geography/breadcrumb-areas.json'], {
        cwd: ROOT, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024
      }))
      const changedBreadcrumbIds = getChangedBreadcrumbDestinationIds(previousBreadcrumbs, breadcrumbAreas)
      const removedTargets = changedBreadcrumbIds.filter(id => !TARGETS.some(destination => destination.id === id)
        && previousCache.entries[id + '|cs'])
      if (removedTargets.length) {
        console.log('Incremental render disabled: breadcrumb assignments were removed for cached pages no longer in the active target set.')
        incrementalMode = false
      } else {
        for (const id of changedBreadcrumbIds) {
          if (TARGETS.some(destination => destination.id === id)) incrementalIds.add(id)
        }
      }
    } catch (error) {
      throw new Error('Incremental static SEO build cannot compare breadcrumb assignments: ' + error.message)
    }
  }
}

let renderTargets = TARGETS
if (incrementalMode) {
  if (!incrementalIds.size && process.env.EE_STATIC_SEO_ALLOW_EMPTY_TARGETS !== 'true') {
    throw new Error('Incremental static SEO build refused: no destination targets were selected.')
  }
  renderTargets = TARGETS.filter(destination => incrementalIds.has(destination.id))
  const unknownIds = [...incrementalIds].filter(id => !TARGETS.some(destination => destination.id === id))
  if (unknownIds.length) throw new Error('Incremental static SEO target IDs are not registered static pages: ' + unknownIds.join(', '))
  const { baselineDestinations, expectedBaselineEntries } = getStaticSeoCacheBaseline(TARGETS, incrementalIds, LOCALES)
  if (Object.keys(previousCache.entries || {}).length < expectedBaselineEntries) {
    throw new Error('Incremental static SEO build refused: cache baseline is incomplete (' + Object.keys(previousCache.entries || {}).length + '/' + expectedBaselineEntries + ' unaffected entries required). Run an explicit full static SEO rebuild once.')
  }
  for (const destination of baselineDestinations) {
    for (const lang of LOCALES) {
      const key = destination.id + '|' + lang
      const entry = previousCache.entries[key]
      const cachedPath = entry && path.join(CACHE_ROOT, entry.path)
      if (!entry || !fs.existsSync(cachedPath)) {
        throw new Error('Incremental static SEO build refused: baseline HTML missing for unaffected page ' + key + '. Run an explicit full static SEO rebuild once.')
      }
    }
  }
  // Stage the last complete static site from the restored baseline. This is file
  // assembly only: no unrelated page is imported, rendered, signature-checked,
  // or HTML-validated in the incremental run.
  fs.cpSync(CACHE_PAGES, PUBLIC, { recursive: true })
  Object.assign(cacheEntries, previousCache.entries)
  console.log('Incremental static SEO: staged complete cached baseline; rendering only ' + renderTargets.length + ' destinations × ' + LOCALES.length + ' locales (' + [...incrementalIds].join(', ') + ').')
}

const relationAssets = {
  async fetch(request) {
    const url = new URL(request.url)
    const match = url.pathname.match(/\/data\/geography\/relations\/([a-z0-9-]+)\.json$/)
    if (!match) return new Response('Not found', { status: 404 })
    const file = path.join(RELATIONS, match[1] + '.json')
    if (!fs.existsSync(file)) {
      // Newly activated destinations may be missing a precomputed relation shard.
      // Build a deterministic nearest-eight relation from active, routable registry
      // destinations with coordinates instead of silently omitting discovery.
      const origin = registry.destinations.find(item => item.id === match[1]
        && item.record_status === 'active'
        && ['source_implemented', 'published'].includes(item.publication_status)
        && item.type !== 'region'
        && !activeRegionalHubIds.has(item.id)
        && item.discovery_scope !== 'local_cluster')
      if (!origin?.coordinates) return new Response('Not found', { status: 404 })
      const radians = value => value * Math.PI / 180
      const distanceKm = (a, b) => {
        const dLat = radians(b.lat - a.lat), dLon = radians(b.lon - a.lon)
        const lat1 = radians(a.lat), lat2 = radians(b.lat)
        const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2
        return 6371 * 2 * Math.asin(Math.min(1, Math.sqrt(h)))
      }
      const nearest = registry.destinations
        .filter(item => item.id !== origin.id && item.record_status === 'active'
          && ['source_implemented', 'published'].includes(item.publication_status)
          && !activeRegionalHubIds.has(item.id)
          && item.discovery_scope !== 'local_cluster' && item.coordinates
          && item.route && item.name)
        .map(item => ({ item, distance_km: Math.round(distanceKm(origin.coordinates, item.coordinates)) }))
        .sort((a, b) => a.distance_km - b.distance_km || a.item.id.localeCompare(b.item.id))
        .slice(0, 8)
      const locales = Object.fromEntries(LOCALES.map(lang => [lang, nearest.map(({ item, distance_km }) => ({
        id: item.id, name: item.localized_names?.[lang] || item.name, route: item.route,
        country_code: item.country_code, type: item.type, distance_km
      }))]))
      return new Response(JSON.stringify({ destination_id: origin.id, locales }), {
        status: 200, headers: { 'content-type': 'application/json; charset=utf-8' }
      })
    }
    return new Response(fs.readFileSync(file, 'utf8'), {
      status: 200,
      headers: { 'content-type': 'application/json; charset=utf-8' }
    })
  }
}

const relationLoader = await import(pathToFileURL(path.join(ROOT, 'functions/_lib/relations-loader.js')).href)
relationLoader.setRelationAssets(relationAssets)

const pageMiddleware = await import(pathToFileURL(path.join(ROOT, 'seo-pages/places/_middleware.js')).href)
const globalMiddleware = await import(pathToFileURL(path.join(ROOT, 'functions/_middleware.js')).href)

function routeFile(destination) {
  return path.join(ROOT, destination.source_file)
}

const validationWarnings = []

function escapeSEOText(value){return String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));}
function normalizeSEOIdentity(html,destination,lang){
 const h1=html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
 const title=html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
 const localized=destination.localized_names?.[lang]||destination.name;
 const identity=localized;
 if(h1){const opening=h1[0].match(/^<h1\\b[^>]*>/i)?.[0]||'<h1>';html=html.replace(h1[0],opening+escapeSEOText(identity)+'</h1>');}
 else html=html.replace(/<main\b[^>]*>/i,match=>match+'<h1 class="ee-seo-title">'+escapeSEOText(identity)+'</h1>');
 if(title)html=html.replace(title[0],'<title>'+escapeSEOText(identity)+' | Europe Explorer</title>');
 else html=html.replace(/<head\b[^>]*>/i,match=>match+'<title>'+escapeSEOText(identity)+'</title>');
 html=html.replace(/<img([^>]*class=["'][^"']*(?:hero-photo|hero-image)[^"']*["'][^>]*)>/i,(tag,attrs)=>'<img'+attrs.replace(/\s+alt=["'][^"']*["']/i,'')+' alt="'+escapeSEOText(localized)+'">');
 return html;
}


function stripInactiveDestinationLinks(html){
 const pausedRoutes=new Set(registry.destinations.filter(d=>d.record_status!=="active"&&d.route).map(d=>d.route.replace(/\/$/,'')));
 return html.replace(/<a\b([^>]*?)href=(["'])(\/[a-z]{2}\/places\/[^"']+|https?:\/\/europe-explorer\.org\/[a-z]{2}\/places\/[^"']+)\2([^>]*)>([\s\S]*?)<\/a>/gi,(tag,before,quote,href,after,inner)=>{
  const match=href.match(/^(?:https?:\/\/europe-explorer\.org)?\/[a-z]{2}(\/places\/[^?#]*)\/?$/i);
  if(match&&pausedRoutes.has(match[1].replace(/\/$/,'')))return inner;
  return tag;
 });
}

function validateHtml(html, destination, lang, route) {
  const errors = []
  const canonical = ORIGIN + '/' + lang + route
  if (!/<title>[^<]+<\/title>/i.test(html)) errors.push('missing title')
  if (!/<meta\s+name=["']description["']\s+content=["'][^"']+["']/i.test(html)) errors.push('missing meta description')
  const canonicalMarker = 'rel="canonical" href="'
  const canonicalIndex = html.indexOf(canonicalMarker)
  const canonicalValueStart = canonicalIndex + canonicalMarker.length
  const actualCanonical = canonicalIndex >= 0 ? html.slice(canonicalValueStart, html.indexOf('"', canonicalValueStart)) : ''
  if (actualCanonical !== canonical) errors.push('missing/wrong canonical; expected ' + canonical + ', found ' + (actualCanonical || '(none)'))
  for (const locale of LOCALES) {
    if (!html.includes('hreflang="' + locale + '"')) errors.push('missing hreflang ' + locale)
  }
  if (!html.includes('data-website-id="a2b9d8bc-8432-479e-9c6c-e7537194aa51"')) errors.push('Umami tracker missing')
  if (!html.includes('src="/umami-control.js"')) errors.push('Umami preference helper missing')
  if (!html.includes('</main>')) errors.push('main content missing')

  if (destination.discovery_scope === 'local_cluster' && destination.local_discovery_mode === 'nearest_eight') {
    const localRelationFile = path.join(ROOT, 'data/geography/local-relations', destination.id + '.json')
    if (fs.existsSync(localRelationFile)) {
      const shard = JSON.parse(fs.readFileSync(localRelationFile, 'utf8'))
      const links = shard?.locales?.[lang] ?? []
      if (Array.isArray(links) && links.length <= 8) {
        if (!html.includes('id="destination-local-landmarks"')) errors.push('Local Nearest 8 section missing; middleware must inject complete local navigation')
        for (const link of links) {
          if (!html.includes('href="/' + lang + link.route + '"')) errors.push('Local Nearest 8 internal link missing: ' + link.route)
        }
      } else {
        errors.push('Local Nearest 8 shard has an invalid localized list (maximum 8): ' + destination.id + ' [' + lang + ']')
      }
    } else {
      errors.push('Local Nearest 8 shard missing; local relation regeneration required: ' + destination.id)
    }
  } else if (destination.type !== 'region' && (destination.discovery_scope === 'global' || !destination.discovery_scope)) {
    // Local-cluster pages intentionally render their local discovery cards only;
    // don't require the global nearest-eight section for their unrelated shard.
    const relationFile = path.join(RELATIONS, destination.id + '.json')
    if (fs.existsSync(relationFile)) {
      const shard = JSON.parse(fs.readFileSync(relationFile, 'utf8'))
      const links = shard?.locales?.[lang]
      if (Array.isArray(links) && links.length === 8) {
        const customWestBohemiaSection = ['cz-cheb', 'cz-marianske-lazne', 'cz-tachov', 'cz-plzen', 'cz-plasy', 'cz-rokycany', 'cz-prestice', 'cz-karlovy-vary'].includes(destination.id) && html.includes('id="west-bohemia-related"')
        if (!customWestBohemiaSection && !html.includes('id="destination-discovery"')) errors.push('Nearest 8 section missing')
        if (!customWestBohemiaSection) {
          const cards = (html.match(/class="destination-discovery-card"/g) || []).length
          if (cards !== 8) errors.push('Nearest 8 expected 8 cards, found ' + cards)
        }
        for (const link of links) {
          if (!html.includes('href="/' + lang + link.route + '"')) errors.push('Nearest 8 internal link missing: ' + link.route)
        }
      } else {
        errors.push('Global Nearest 8 shard must contain exactly 8 localized links: ' + destination.id + ' [' + lang + ']')
      }
    } else {
      errors.push('Global Nearest 8 shard missing; full relation regeneration required: ' + destination.id)
    }
  }
  return errors
}

// One wildcard keeps every static SEO page out of Pages Functions while the
// API and global middleware keep running for the rest of the site.
const routes = { version: 1, include: ['/*'], exclude: ['/*/places*'] }
if (routes.include.length + routes.exclude.length > 100) {
  throw new Error('_routes.json exceeds Cloudflare Pages 100-rule limit: ' + (routes.include.length + routes.exclude.length))
}
for (const rule of [...routes.include, ...routes.exclude]) {
  if (rule.length > 100) throw new Error('Cloudflare Pages route rule exceeds 100 characters: ' + rule)
}

let generated = 0
let reused = 0
const validationErrors = []
for (const destination of renderTargets) {
  const file = routeFile(destination)
  if (!fs.existsSync(file)) {
    throw new Error('STATIC SEO: registered page source missing: ' + destination.id + ': ' + destination.source_file)
  }
  const relationFile = path.join(RELATIONS, destination.id + '.json')
  const signature = crypto.createHash('sha256').update(JSON.stringify({
    sharedSignature,
    destination,
    pageSource: fs.readFileSync(file, 'utf8'),
    relation: fs.existsSync(relationFile) ? fs.readFileSync(relationFile, 'utf8') : null
  })).digest('hex')
  let page
  let handler
  for (const lang of LOCALES) {
   try {
    const cacheKey = destination.id + '|' + lang
    const cacheOutput = path.join(CACHE_PAGES, lang, destination.route.slice(1), 'index.html')
    const output = path.join(PUBLIC, lang, destination.route.slice(1), 'index.html')
    cacheEntries[cacheKey] = { signature, path: path.relative(CACHE_ROOT, cacheOutput) }
    if (previousCache.entries?.[cacheKey]?.signature === signature && fs.existsSync(cacheOutput)) {
      if (!incrementalMode) {
        const cachedHtml = fs.readFileSync(cacheOutput, 'utf8')
        for (const error of validateHtml(cachedHtml, destination, lang, destination.route)) validationErrors.push(destination.id + ' [' + lang + ']: cached output: ' + error)
        fs.mkdirSync(path.dirname(output), { recursive: true })
        fs.copyFileSync(cacheOutput, output)
      }
      reused++
      continue
    }
    if (incrementalMode && Object.keys(previousCache.entries || {}).length > 0 && !incrementalIds.has(destination.id)) {
      validationErrors.push(destination.id + ' [' + lang + ']: unrelated page cache miss; run an explicit full static SEO rebuild to refresh the baseline')
      continue
    }
    if (!page) {
      try {
        page = await import(pathToFileURL(file).href)
      } catch (error) {
        validationErrors.push(destination.id + ': page module import failed: ' + error.message)
        break
      }
      handler = page.onRequest || page.onRequestGet
      if (typeof handler !== 'function') {
        validationErrors.push(destination.id + ': page module has no supported request handler: ' + destination.source_file)
        break
      }
    }
    const pathname = '/' + lang + destination.route
    const request = new Request(ORIGIN + pathname)
    const context = { request, params: { lang }, env: { ASSETS: relationAssets } }
    let response = await handler(context)
    if (!(response instanceof Response) || !response.ok) {
      throw new Error('Page handler failed (status ' + (response?.status ?? 'none') + ')')
    }

    response = await pageMiddleware.onRequest({
      request,
      params: { lang },
      env: { ASSETS: relationAssets },
      next: async () => response
    })

    response = await globalMiddleware.onRequest({
      request,
      env: { ASSETS: relationAssets },
      next: async () => response,
      waitUntil() {}
    })

    const renderedHtml = await response.text()
    const html = stripInactiveDestinationLinks(normalizeSEOIdentity(normalizeRegionalGuideLinks(renderedHtml, regionRegistry, lang), destination, lang))
    for (const error of validateHtml(html, destination, lang, destination.route)) {
      validationErrors.push(destination.id + ' [' + lang + ']: ' + error)
    }
    fs.mkdirSync(path.dirname(output), { recursive: true })
    fs.mkdirSync(path.dirname(cacheOutput), { recursive: true })
    fs.writeFileSync(output, html, 'utf8')
    fs.writeFileSync(cacheOutput, html, 'utf8')
    generated++
   } catch (error) {
    if (!renderErrorStackLogged) { console.error(error.stack || error.message); renderErrorStackLogged = true }
    validationErrors.push(destination.id + ' [' + lang + ']: render failed: ' + error.message)
   }
  }
}

for (const [cacheKey, entry] of Object.entries(previousCache.entries || {})) {
  if (cacheEntries[cacheKey]) continue
  const cachedPath = path.join(CACHE_ROOT, entry.path)
  const publicPath = path.join(PUBLIC, entry.path.replace(/^pages\//, ''))
  fs.rmSync(cachedPath, { force: true })
  fs.rmSync(publicPath, { force: true })
}
fs.writeFileSync(CACHE_MANIFEST, JSON.stringify({ schema_version: 2, shared_signature: sharedSignature, entries: cacheEntries }, null, 2) + '\n')
fs.writeFileSync(path.join(PUBLIC, '_routes.json'), JSON.stringify(routes, null, 2) + '\n')
if (validationErrors.length) {
  const byKind = {}
  for (const error of validationErrors) {
    const kind = error.replace(/^[^:]+: /, '').replace(/: .*$/, '')
    byKind[kind] = (byKind[kind] || 0) + 1
  }
  console.error('STATIC SEO validation errors: ' + validationErrors.length + ' ' + JSON.stringify(byKind))
  for (const error of validationErrors.slice(0, 500)) console.error('  ' + error)
  process.exit(1)
}
if (validationWarnings.length) console.warn('STATIC SEO warnings: ' + validationWarnings.length + ' (first: ' + validationWarnings[0] + ')')
console.log('Static SEO build PASS: ' + (incrementalMode ? renderTargets.length : TARGETS.length) + ' destinations × ' + LOCALES.length + ' locales processed = ' + generated + ' rendered + ' + reused + ' cache-reused HTML files.' + (incrementalMode ? '; incremental target IDs: ' + [...incrementalIds].join(', ') : '; full render mode'))
console.log('Pages Functions exclusion: /*/places* (route manifest uses ' + (routes.include.length + routes.exclude.length) + '/100 rules).')
