import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/hustopece.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Hustopeče renders seven localized landing pages with licensed almond-orchard photography', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('Hustopeče'), 'destination name: ' + locale)
    assert.ok(html.includes('Andrej4502'), 'photo author attribution: ' + locale)
    assert.ok(html.includes('CC BY-SA 4.0'), 'photo license: ' + locale)
    assert.match(html, /50[., ]?000/, 'almond-orchard history: ' + locale)
    assert.ok(html.includes('1572') && html.includes('1322'), 'town status and wine-seal facts: ' + locale)
    assert.ok(html.includes('48.94085') && html.includes('16.73762'), 'representative map coordinates: ' + locale)
    assert.ok(html.includes('view=map') && html.includes('zoom=16'), 'map deep link: ' + locale)
    assert.ok(html.includes('hreflang="x-default"'), 'localized SEO alternates: ' + locale)
    assert.ok(html.includes('/places/czechia/south-moravia'), 'regional breadcrumb: ' + locale)
    assert.ok(html.includes('destination-discovery'), 'Europe-wide discovery section: ' + locale)
  }
})

test('Hustopeče is registered in South Moravia and all seven localized URLs are in the sitemap', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-hustopece')
  assert.ok(destination)
  assert.equal(destination.route, '/places/czechia/hustopece')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.deepEqual(destination.coordinates, { lat: 48.94085, lon: 16.73762 })
  const region = regions.regions.find(item => item.id === 'cz-south-moravia')
  assert.ok(region.destination_ids.includes('cz-hustopece'))
  for (const locale of locales) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/hustopece'), locale + ': sitemap entry')
  }
})
