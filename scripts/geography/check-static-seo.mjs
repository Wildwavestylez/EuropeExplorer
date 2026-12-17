import fs from 'node:fs'
import path from 'node:path'
const registry = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data/geography/registry.json'), 'utf8'))
const regionRegistry = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data/geography/regions.json'), 'utf8'))
import { resolveStaticSeoTargets, LOCALES } from './static-seo-targets.mjs'

const ROOT = process.cwd()
const DIST = path.join(ROOT, 'dist')
const ORIGIN = 'https://europe-explorer.org'
const targets = resolveStaticSeoTargets(registry).filter(destination =>
  destination.record_status === 'active'
  && ['source_implemented', 'published'].includes(destination.publication_status)
  && destination.source_file
  && destination.route
  && Array.isArray(destination.supported_languages)
  && LOCALES.every(lang => destination.supported_languages.includes(lang))
)
const routesFile = path.join(DIST, '_routes.json')
if (!fs.existsSync(routesFile)) throw new Error('dist/_routes.json missing after Vite build')
const routes = JSON.parse(fs.readFileSync(routesFile, 'utf8'))
if (routes.version !== 1 || !Array.isArray(routes.include) || !routes.include.includes('/*') || !Array.isArray(routes.exclude)) {
  throw new Error('Invalid Cloudflare Pages _routes.json structure')
}
if (routes.include.length + routes.exclude.length > 100) throw new Error('_routes.json exceeds Cloudflare Pages 100-rule limit')

const pageRoutes = new Set()
function walk(dir) {
  if (!fs.existsSync(dir)) return
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(file)
    else if (entry.isFile() && file.endsWith('.js') && !file.endsWith('/_middleware.js')) {
      const relative = path.relative(path.join(ROOT, 'functions/[lang]/places'), file).split(path.sep).join('/')
      let route = '/places/' + relative.replace(/\.js$/, '')
      route = route.replace(/\/index$/, '')
      pageRoutes.add(route)
    }
  }
}
walk(path.join(ROOT, 'functions/[lang]/places'))
for (const region of regionRegistry.regions || []) if (region.route) pageRoutes.add(region.route)
pageRoutes.add('/places/czechia')
pageRoutes.add('/places/austria')
pageRoutes.add('/places/italy')
pageRoutes.add('/places/slovakia')
pageRoutes.add('/places/vatican')

let checked = 0
for (const destination of targets) {
  const exclusion = '/*' + destination.route + '*'
  if (!routes.exclude.includes(exclusion)) throw new Error('Functions exclusion missing for ' + destination.route)
  for (const lang of LOCALES) {
    const pathname = '/' + lang + destination.route
    const file = path.join(DIST, lang, destination.route.slice(1), 'index.html')
    if (!fs.existsSync(file)) throw new Error('Static HTML missing: ' + pathname)
    const html = fs.readFileSync(file, 'utf8')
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

    const relationFile = path.join(ROOT, 'data/geography/relations', destination.id + '.json')
    if (fs.existsSync(relationFile)) {
      const shard = JSON.parse(fs.readFileSync(relationFile, 'utf8'))
      const links = shard?.locales?.[lang]
      if (Array.isArray(links) && links.length === 8) {
        if (!html.includes('id="destination-discovery"')) throw new Error('Nearest 8 section missing: ' + pathname)
        const cards = (html.match(/class="destination-discovery-card"/g) || []).length
        if (cards !== 8) throw new Error('Nearest 8 card count wrong (' + cards + '): ' + pathname)
        for (const link of links) {
          if (!html.includes('href="/' + lang + link.route + '"')) throw new Error('Nearest 8 link missing: ' + pathname + ' -> ' + link.route)
        }
      }
    }

    const internalLinks = [...html.matchAll(/href=["'](\/[^"'#?]+)["']/g)].map(match => match[1])
    for (const href of internalLinks) {
      if (!href.startsWith('/' + lang + '/places/')) continue
      const route = href.slice(lang.length + 1)
      if (!pageRoutes.has(route)) throw new Error('Broken internal destination link in ' + pathname + ': ' + href)
    }
    checked++
  }
}
console.log('Static SEO output/routing/link/Nearest 8 check PASS: ' + checked + ' files; ' + targets.length + ' route families excluded from Pages Functions.')
