import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
const route = await import('../../functions/[lang]/places/czechia/louny.js')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
test('Louny renders localized late-Gothic church story and credited Commons photograph', async () => {
 for (const locale of SUPPORTED_DESTINATION_LOCALES) {
  const response = await route.onRequestGet({ params: { lang: locale } })
  assert.equal(response.status, 200, locale)
  const html = await response.text()
  assert.ok(html.includes('Louny-Nikolauskirche-03.jpg'), locale + ': image')
  assert.ok(html.includes('Photo: SchiDD'), locale + ': author')
  assert.ok(html.includes('CC BY-SA 4.0'), locale + ': license')
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), locale + ': license URL')
  assert.ok(html.includes('"@type":"City"'), locale + ': City schema')
  assert.ok(html.includes('"@type":"BreadcrumbList"'), locale + ': breadcrumb schema')
  assert.ok(html.includes('class="story"'), locale + ': story section')
  assert.equal((html.match(/class="cta"/g) || []).length, 1, locale + ': single CTA')
 }
})
test('Louny map, historical dates, regional membership and sitemap are correct', async () => {
 const response = await route.onRequestGet({ params: { lang: 'cs' } })
 const html = await response.text()
 assert.ok(html.includes('lat=50.35712&lon=13.79571&zoom=16'))
 assert.ok(html.includes('1115'))
 assert.ok(html.includes('1253'))
 assert.ok(html.includes('1519'))
 const destination = registry.destinations.find(item => item.id === 'cz-louny')
 assert.ok(destination)
 assert.deepEqual(destination.coordinates, { lat: 50.35712, lon: 13.79571 })
 const region = regions.regions.find(item => item.id === 'cz-north-bohemia')
 assert.ok(region.destination_ids.includes('cz-louny'))
 const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
 for (const locale of SUPPORTED_DESTINATION_LOCALES) assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/louny'))
})
