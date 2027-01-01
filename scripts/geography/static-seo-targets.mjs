import fs from 'node:fs'
import path from 'node:path'

export const LOCALES = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

// Country guide routes served from seo-pages/places/<country>.js.
// Vatican is listed in the sitemap but has no page source yet; it is skipped
// with a warning until a source file exists.
export const COUNTRY_ROUTES = ['czechia', 'austria', 'italy', 'slovakia', 'slovenia', 'vatican', 'france']

// Membership changes are covered by explicit regional-page targets, not by the shared renderer signature.
export function getRegionRenderSignatureData(regionRegistry) {
  return (regionRegistry?.regions || []).map(region => {
    const { destination_ids, ...renderRelevantFields } = region
    return renderRelevantFields
  })
}

export function getBreadcrumbRenderSignatureData(breadcrumbAreas) {
  return breadcrumbAreas?.areas || {}
}

export function getChangedRegionMembershipIds(previousRegistry, currentRegistry) {
  const previous = new Map((previousRegistry?.regions || []).map(region => [
    region.id, [...(region.destination_ids || [])].sort()
  ]))
  return (currentRegistry?.regions || [])
    .filter(region => JSON.stringify(previous.get(region.id) || []) !== JSON.stringify([...(region.destination_ids || [])].sort()))
    .map(region => region.id)
    .sort()
}

export function getChangedBreadcrumbDestinationIds(previousBreadcrumbs, currentBreadcrumbs) {
  const previous = previousBreadcrumbs?.destinations || {}
  const current = currentBreadcrumbs?.destinations || {}
  const ids = new Set([...Object.keys(previous), ...Object.keys(current)])
  return [...ids].filter(id => JSON.stringify(previous[id]) !== JSON.stringify(current[id])).sort()
}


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
    add({ ...region, discovery_scope: 'region' })
  }

  for (const country of COUNTRY_ROUTES) {
    const sourceFile = 'seo-pages/places/' + country + '.js'
    if (!fs.existsSync(path.join(root, sourceFile))) {
      console.warn('STATIC SEO: country guide source missing, route skipped: /places/' + country)
      continue
    }
    add({ id: 'country-' + country, route: '/places/' + country, source_file: sourceFile, discovery_scope: 'country_guide' })
  }

  return targets
}

/**
 * Canonicalize legacy regional guide links using the routes in regions.json.
 * Regional guides are mounted under their country route; historical aliases
 * such as /places/thuringia or /places/bavaria must never ship as dead links.
 */
export function normalizeRegionalGuideLinks(html, regionRegistry, lang) {
  const aliases = new Map()
  for (const region of regionRegistry?.regions || []) {
    if (!region.route || !Array.isArray(region.route_aliases)) continue
    for (const alias of region.route_aliases) {
      aliases.set('/places/' + alias, region.route)
      aliases.set('/places/germany/' + alias, region.route)
    }
  }
  if (!aliases.size) return html
  const escapeRegex = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const legacyRoutes = [...aliases.keys()].sort((a, b) => b.length - a.length)
  const pattern = legacyRoutes.map(escapeRegex).join('|')
  const linkPattern = new RegExp('href=([\\x22\\x27])/' + lang + '(' + pattern + ')([\\x22\\x27])', 'g')
  return html.replace(linkPattern, (match, openQuote, legacyRoute, closeQuote) =>
    'href=' + openQuote + '/' + lang + aliases.get(legacyRoute) + closeQuote
  )
}
