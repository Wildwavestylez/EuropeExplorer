import fs from 'node:fs'
import path from 'node:path'

export const LOCALES = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

// Country guide routes served from seo-pages/places/<country>.js.
// Vatican is listed in the sitemap but has no page source yet; it is skipped
// with a warning until a source file exists.
export const COUNTRY_ROUTES = ['czechia', 'austria', 'italy', 'slovakia', 'vatican']

// Every active destination, region guide and country guide is rendered to
// static HTML at build time. Page sources live in seo-pages/ (outside
// functions/) so they no longer inflate the Pages Functions bundle.
export function resolveStaticSeoTargets(registry, regionRegistry, root = process.cwd()) {
  const destinations = Array.isArray(registry?.destinations) ? registry.destinations : []
  const targets = []
  const seenRoutes = new Set()
  const add = target => {
    if (!target.route || !target.source_file || seenRoutes.has(target.route)) return
    seenRoutes.add(target.route)
    targets.push(target)
  }

  for (const destination of destinations) {
    if (destination.record_status !== 'active' || !['source_implemented', 'published'].includes(destination.publication_status)) continue
    if (!destination.route || !destination.source_file) throw new Error('Active public destination lacks route or page source: ' + destination.id)
    if (!Array.isArray(destination.supported_languages) || !LOCALES.every(lang => destination.supported_languages.includes(lang))) throw new Error('Active public destination lacks one or more required locales: ' + destination.id)
    if (!fs.existsSync(path.join(root, destination.source_file))) throw new Error('Active public destination page source does not exist: ' + destination.id + ': ' + destination.source_file)
    add(destination)
  }

  for (const region of regionRegistry?.regions || []) {
    if (!region.route || !region.source_file) continue
    add({ ...region, discovery_scope: region.discovery_scope || 'global' })
  }

  for (const country of COUNTRY_ROUTES) {
    const sourceFile = 'seo-pages/places/' + country + '.js'
    if (!fs.existsSync(path.join(root, sourceFile))) {
      console.warn('STATIC SEO: country guide source missing, route skipped: /places/' + country)
      continue
    }
    add({ id: 'country-' + country, route: '/places/' + country, source_file: sourceFile, discovery_scope: 'global' })
  }

  return targets
}
