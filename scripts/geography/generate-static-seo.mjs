import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import { resolveStaticSeoTargets, missingStaticSeoTargetIds, LOCALES } from './static-seo-targets.mjs'

// The static SEO subset is rendered through the existing page and discovery middleware at build time.
const ROOT = process.cwd()
const PUBLIC = path.join(ROOT, 'public')
const ORIGIN = 'https://europe-explorer.org'
const RELATIONS = path.join(ROOT, 'data/geography/relations')
const TARGETS = resolveStaticSeoTargets(registry).filter(destination =>
  destination.record_status === 'active'
  && ['source_implemented', 'published'].includes(destination.publication_status)
  && destination.source_file
  && destination.route
  && Array.isArray(destination.supported_languages)
  && LOCALES.every(lang => destination.supported_languages.includes(lang))
)

const missing = missingStaticSeoTargetIds(registry)
if (missing.length) {
  for (const id of missing) {
    if (id === 'cz-lednice') {
      console.warn('STATIC SEO: requested standalone destination cz-lednice is absent from registry; using existing cz-lednicko-valticky-areal guide instead.')
    } else {
      console.warn('STATIC SEO: requested destination is absent from registry and will be skipped: ' + id)
    }
  }
}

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

const pageMiddleware = await import(pathToFileURL(path.join(ROOT, 'functions/[lang]/places/_middleware.js')).href)
const globalMiddleware = await import(pathToFileURL(path.join(ROOT, 'functions/_middleware.js')).href)

function routeFile(destination) {
  return path.join(ROOT, destination.source_file)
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
      if (Array.isArray(links) && links.length) {
        if (!html.includes('id="destination-local-landmarks"')) errors.push('Local Nearest 8 section missing')
        const cards = (html.match(/class="related-card"/g) || []).length
        if (cards !== links.length) errors.push('Local Nearest 8 expected ' + links.length + ' cards, found ' + cards)
        for (const link of links) {
          if (!html.includes('href="/' + lang + link.route + '"')) errors.push('Local Nearest 8 internal link missing: ' + link.route)
        }
      } else {
        console.warn('STATIC SEO: local nearest-eight shard has no localized links for ' + destination.id + ' [' + lang + ']; existing page behavior retained.')
      }
    } else {
      console.warn('STATIC SEO: local nearest-eight shard absent for ' + destination.id + '; existing page behavior retained.')
    }
  } else {
    const relationFile = path.join(RELATIONS, destination.id + '.json')
    if (fs.existsSync(relationFile)) {
      const shard = JSON.parse(fs.readFileSync(relationFile, 'utf8'))
      const links = shard?.locales?.[lang]
      if (Array.isArray(links) && links.length === 8) {
        if (!html.includes('id="destination-discovery"')) errors.push('Nearest 8 section missing')
        const cards = (html.match(/class="destination-discovery-card"/g) || []).length
        if (cards !== 8) errors.push('Nearest 8 expected 8 cards, found ' + cards)
        for (const link of links) {
          if (!html.includes('href="/' + lang + link.route + '"')) errors.push('Nearest 8 internal link missing: ' + link.route)
        }
      } else {
        console.warn('STATIC SEO: nearest-eight shard does not contain 8 localized relations for ' + destination.id + ' [' + lang + ']; existing page behavior retained.')
      }
    } else {
      console.warn('STATIC SEO: nearest-eight shard absent for ' + destination.id + '; existing page behavior retained.')
    }
  }
  if (errors.length) throw new Error(destination.id + ' [' + lang + ']: ' + errors.join(', '))
}

const exclude = TARGETS.map(destination => '/*' + destination.route + '*')
const routes = { version: 1, include: ['/*'], exclude }
if (routes.include.length + routes.exclude.length > 100) {
  throw new Error('_routes.json exceeds Cloudflare Pages 100-rule limit: ' + (routes.include.length + routes.exclude.length))
}
for (const rule of [...routes.include, ...routes.exclude]) {
  if (rule.length > 100) throw new Error('Cloudflare Pages route rule exceeds 100 characters: ' + rule)
}

let generated = 0
for (const destination of TARGETS) {
  const file = routeFile(destination)
  if (!fs.existsSync(file)) {
    throw new Error('STATIC SEO: registered page source missing: ' + destination.id + ': ' + destination.source_file)
  }
  const page = await import(pathToFileURL(file).href)
  const handler = page.onRequest || page.onRequestGet
  if (typeof handler !== 'function') {
    throw new Error('STATIC SEO: page module has no supported request handler: ' + destination.source_file)
  }

  for (const lang of LOCALES) {
    const pathname = '/' + lang + destination.route
    const request = new Request(ORIGIN + pathname)
    const context = { request, params: { lang }, env: { ASSETS: relationAssets } }
    let response = await handler(context)
    if (!(response instanceof Response) || !response.ok) {
      throw new Error('Page handler failed for ' + destination.id + ' [' + lang + ']')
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
    validateHtml(html, destination, lang, destination.route)
    const output = path.join(PUBLIC, lang, destination.route.slice(1), 'index.html')
    fs.mkdirSync(path.dirname(output), { recursive: true })
    fs.writeFileSync(output, html, 'utf8')
    generated++
  }
}

fs.writeFileSync(path.join(PUBLIC, '_routes.json'), JSON.stringify(routes, null, 2) + '\n')
console.log('Static SEO build PASS: ' + TARGETS.length + ' destinations × ' + LOCALES.length + ' locales = ' + generated + ' HTML files.')
console.log('Pages Functions exclusions generated for ' + TARGETS.length + ' destination URL families; route manifest uses ' + (routes.include.length + routes.exclude.length) + '/100 rules.')
