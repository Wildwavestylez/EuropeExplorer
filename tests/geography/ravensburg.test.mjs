import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../seo-pages/places/germany/ravensburg.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/germany/ravensburg')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

if (!page) throw new Error('Ravensburg must be listed in the shared destination page contract')
const record = registry.destinations.find(item => item.id === 'de-ravensburg')
if (!record) throw new Error('Ravensburg registry record is missing')
if (record.route !== page.slug || record.source_file !== 'seo-pages/places/germany/ravensburg.js') throw new Error('Ravensburg registry route/source mismatch')
if (record.coordinates.lat !== Number(page.lat) || record.coordinates.lon !== Number(page.lon)) throw new Error('Ravensburg registry coordinates mismatch')
if (!sitemap.includes('/cs/places/germany/ravensburg')) throw new Error('Ravensburg is missing from sitemap')

for (const lang of SUPPORTED_DESTINATION_LOCALES) {
  const response = await onRequestGet({ params: { lang } })
  if (response.status !== 200) throw new Error(`Ravensburg SSR failed for ${lang}: ${response.status}`)
  const html = await response.text()
  const problems = inspectDestinationHtml(html, { ...page, locale: lang })
  if (problems.length) throw new Error(`Ravensburg contract failed for ${lang}: ${problems.join('; ')}`)
}
