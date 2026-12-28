import fs from 'node:fs'
import path from 'node:path'
const registry = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data/geography/registry.json'), 'utf8'))
const regionRegistry = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data/geography/regions.json'), 'utf8'))
import { resolveStaticSeoTargets, normalizeRegionalGuideLinks, LOCALES } from './static-seo-targets.mjs'

const ROOT = process.cwd()
const DIST = path.join(ROOT, 'dist')
const ORIGIN = 'https://europe-explorer.org'
const targets = resolveStaticSeoTargets(registry, regionRegistry)
const routesFile = path.join(DIST, '_routes.json')
if (!fs.existsSync(routesFile)) throw new Error('dist/_routes.json missing after Vite build')
const routes = JSON.parse(fs.readFileSync(routesFile, 'utf8'))
if (routes.version !== 1 || !Array.isArray(routes.include) || !routes.include.includes('/*') || !Array.isArray(routes.exclude)) {
  throw new Error('Invalid Cloudflare Pages _routes.json structure')
}
if (routes.include.length + routes.exclude.length > 100) throw new Error('_routes.json exceeds Cloudflare Pages 100-rule limit')

const pageRoutes = new Set(targets.map(destination => destination.route))
for (const region of regionRegistry.regions || []) if (region.route) pageRoutes.add(region.route)
pageRoutes.add('/places/czechia')
pageRoutes.add('/places/germany')
pageRoutes.add('/places/germany/lower-bavaria')
pageRoutes.add('/places/austria')
pageRoutes.add('/places/italy')
pageRoutes.add('/places/slovakia')
pageRoutes.add('/places/vatican')
pageRoutes.add('/places/switzerland')
pageRoutes.add('/places/france')
pageRoutes.add('/places/france/grand-est')

let checked = 0
for (const destination of targets) {
  if (!routes.exclude.includes('/*/places*')) throw new Error('Functions exclusion /*/places* missing')
  for (const lang of LOCALES) {
    const pathname = '/' + lang + destination.route
    const file = path.join(DIST, lang, destination.route.slice(1), 'index.html')
    if (!fs.existsSync(file)) throw new Error('Static HTML missing: ' + pathname)
    const html = fs.readFileSync(file, 'utf8')
    if (normalizeRegionalGuideLinks(html, regionRegistry, lang) !== html) throw new Error('Legacy regional slug link remains in static HTML: ' + pathname)
    const canonical = ORIGIN + pathname
    if (!html.includes('<title>') || !html.includes('name="description"') || !html.includes('rel="canonical"') || !html.includes(canonical)) {
      throw new Error('SEO title/description/canonical missing or wrong: ' + pathname)
    }
    for (const locale of LOCALES) {
      if (!html.includes('hreflang="' + locale + '"')) throw new Error('hreflang ' + locale + ' missing: ' + pathname)
    }
    if (!html.includes('data-website-id="a2b9d8bc-8432-479e-9c6c-e7537194aa51"') || !html.includes('src="/umami-control.js"')) {
      throw new Error('Umami tracker or preference helper missing: ' + pathname)
    }
    if (!html.includes('</main>')) throw new Error('HTML main section missing: ' + pathname)

    if (destination.discovery_scope === 'local_cluster' && destination.local_discovery_mode === 'nearest_eight') {
      const relationFile = path.join(ROOT, 'data/geography/local-relations', destination.id + '.json')
      if (!fs.existsSync(relationFile)) throw new Error('Local Nearest 8 shard missing: ' + destination.id)
      const shard = JSON.parse(fs.readFileSync(relationFile, 'utf8'))
      const links = shard?.locales?.[lang]
      if (!Array.isArray(links) || links.length > 8) throw new Error('Local Nearest 8 must contain exactly 8 links: ' + destination.id + ' [' + lang + ']')
      if (!html.includes('id="destination-local-landmarks"')) throw new Error('Local Nearest 8 section missing: ' + pathname)
      for (const link of links) if (!html.includes('href="/' + lang + link.route + '"')) throw new Error('Local Nearest 8 link missing: ' + pathname + ' -> ' + link.route)
    } else if (destination.type !== 'region' && (destination.discovery_scope === 'global' || !destination.discovery_scope)) {
      const relationFile = path.join(ROOT, 'data/geography/relations', destination.id + '.json')
      if (!fs.existsSync(relationFile)) throw new Error('Global Nearest 8 shard missing: ' + destination.id)
      const shard = JSON.parse(fs.readFileSync(relationFile, 'utf8'))
      const links = shard?.locales?.[lang]
      if (!Array.isArray(links) || links.length !== 8) throw new Error('Global Nearest 8 must contain exactly 8 links: ' + destination.id + ' [' + lang + ']')
      const customWestBohemiaSection = html.includes('id="west-bohemia-related"')
      if (!customWestBohemiaSection && !html.includes('id="destination-discovery"')) throw new Error('Nearest 8 section missing: ' + pathname)
      if (!customWestBohemiaSection) {
        const cards = (html.match(/class="destination-discovery-card"/g) || []).length
        if (cards !== 8) throw new Error('Nearest 8 card count wrong (' + cards + '): ' + pathname)
      }
      for (const link of links) if (!html.includes('href="/' + lang + link.route + '"')) throw new Error('Nearest 8 link missing: ' + pathname + ' -> ' + link.route)
    }

    const internalLinks = [...html.matchAll(/href=["'](\/[^"'#?]+)["']/g)].map(match => match[1])
    for (const href of internalLinks) {
      if (!href.startsWith('/' + lang + '/places/')) continue
      const route = href.slice(lang.length + 1).replace(/\/$/, '')
      if (!pageRoutes.has(route)) throw new Error('Broken internal destination link in ' + pathname + ': ' + href)
    }
    checked++
  }
}

// The registry is the single source of truth: sitemap and map export must
// include every active, implemented destination, not merely whichever shards exist.
const sitemapPath = path.join(ROOT, 'public/sitemap.xml')
if (!fs.existsSync(sitemapPath)) throw new Error('public/sitemap.xml missing after build')
const sitemap = fs.readFileSync(sitemapPath, 'utf8')
for (const destination of registry.destinations.filter(item => item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status))) {
  for (const lang of LOCALES) {
    const url = ORIGIN + '/' + lang + destination.route
    if (!sitemap.includes('<loc>' + url + '</loc>')) throw new Error('Active destination missing from sitemap: ' + destination.id + ' [' + lang + ']')
  }
}
const mapManifestPath = path.join(ROOT, 'public/data/seo-map/manifest.json')
if (!fs.existsSync(mapManifestPath)) throw new Error('SEO map export manifest missing')
const mapManifest = JSON.parse(fs.readFileSync(mapManifestPath, 'utf8'))
const mapIds = new Set()
for (const cell of mapManifest.cells || []) {
  const cellPath = path.join(ROOT, 'public/data/seo-map', cell.file.replace('/data/seo-map/', ''))
  if (!fs.existsSync(cellPath)) throw new Error('SEO map cell missing: ' + cell.file)
  for (const item of JSON.parse(fs.readFileSync(cellPath, 'utf8')).destinations || []) mapIds.add(item.id)
}
const publicIds = registry.destinations.filter(item => item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status) && item.type !== 'region').map(item => item.id)
for (const id of publicIds) if (!mapIds.has(id)) throw new Error('Active destination missing from SEO map export: ' + id)
if (mapIds.size !== publicIds.length) throw new Error('SEO map export contains unregistered or duplicate active destination records: map=' + mapIds.size + ' registry=' + publicIds.length)

console.log('Static SEO output/routing/link/Nearest 8/sitemap/map check PASS: ' + checked + ' files; ' + targets.length + ' routes excluded from Pages Functions via /*/places*.')
