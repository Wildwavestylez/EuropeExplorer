import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
const registry = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data/geography/registry.json'), 'utf8'))
const regionRegistry = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data/geography/regions.json'), 'utf8'))
import { resolveStaticSeoTargets, LOCALES } from './static-seo-targets.mjs'

// All SEO pages are rendered through the existing page and discovery middleware
// at build time; page sources live in seo-pages/, outside the Functions bundle.
const ROOT = process.cwd()
const PUBLIC = path.join(ROOT, 'public')
const ORIGIN = 'https://europe-explorer.org'
const RELATIONS = path.join(ROOT, 'data/geography/relations')
const TARGETS = resolveStaticSeoTargets(registry, regionRegistry)

const relationAssets = {
  async fetch(request) {
    const url = new URL(request.url)
    const match = url.pathname.match(/\/data\/geography\/relations\/([a-z0-9-]+)\.json$/)
    if (!match) return new Response('Not found', { status: 404 })
    const file = path.join(RELATIONS, match[1] + '.json')
    if (!fs.existsSync(file)) return new Response('Not found', { status: 404 })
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
      if (Array.isArray(links) && links.length) {
        if (!html.includes('id="destination-local-landmarks"')) errors.push('Local Nearest 8 section missing')
        for (const link of links) {
          if (!html.includes('href="/' + lang + link.route + '"')) errors.push('Local Nearest 8 internal link missing: ' + link.route)
        }
      } else {
        validationWarnings.push('STATIC SEO: local nearest-eight shard has no localized links for ' + destination.id + ' [' + lang + ']; existing page behavior retained.')
      }
    } else {
      validationWarnings.push('STATIC SEO: local nearest-eight shard absent for ' + destination.id + '; existing page behavior retained.')
    }
  } else if (destination.discovery_scope !== 'local_cluster') {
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
        validationWarnings.push('STATIC SEO: nearest-eight shard does not contain 8 localized relations for ' + destination.id + ' [' + lang + ']; existing page behavior retained.')
      }
    } else {
      validationWarnings.push('STATIC SEO: nearest-eight shard absent for ' + destination.id + '; existing page behavior retained.')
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

for (const lang of LOCALES) fs.rmSync(path.join(PUBLIC, lang, 'places'), { recursive: true, force: true })
let generated = 0
const validationErrors = []
for (const destination of TARGETS) {
  const file = routeFile(destination)
  if (!fs.existsSync(file)) {
    throw new Error('STATIC SEO: registered page source missing: ' + destination.id + ': ' + destination.source_file)
  }
  let page
  try {
    page = await import(pathToFileURL(file).href)
  } catch (error) {
    validationErrors.push(destination.id + ': page module import failed: ' + error.message)
    continue
  }
  const handler = page.onRequest || page.onRequestGet
  if (typeof handler !== 'function') {
    validationErrors.push(destination.id + ': page module has no supported request handler: ' + destination.source_file)
    continue
  }

  for (const lang of LOCALES) {
   try {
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

    const html = await response.text()
    for (const error of validateHtml(html, destination, lang, destination.route)) {
      validationErrors.push(destination.id + ' [' + lang + ']: ' + error)
    }
    const output = path.join(PUBLIC, lang, destination.route.slice(1), 'index.html')
    fs.mkdirSync(path.dirname(output), { recursive: true })
    fs.writeFileSync(output, html, 'utf8')
    generated++
   } catch (error) {
    validationErrors.push(destination.id + ' [' + lang + ']: render failed: ' + error.message)
   }
  }
}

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
console.log('Static SEO build PASS: ' + TARGETS.length + ' destinations × ' + LOCALES.length + ' locales = ' + generated + ' HTML files.')
console.log('Pages Functions exclusion: /*/places* (route manifest uses ' + (routes.include.length + routes.exclude.length) + '/100 rules).')
