import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/zidlochovice.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Židlochovice renders seven localized landing pages with licensed chateau photography', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('Židlochovice'), 'destination name: ' + locale)
    assert.ok(html.includes('Martin Hajda'), 'photo author attribution: ' + locale)
    assert.ok(html.includes('CC BY-SA 3.0'), 'photo license: ' + locale)
    assert.ok(html.includes('1237') && html.includes('1724') && html.includes('1730'), 'historical facts: ' + locale)
    assert.ok(html.includes('22') && html.includes('hectares'), 'park size: ' + locale)
    assert.ok(html.includes('49.03725') && html.includes('16.61793'), 'representative map coordinates: ' + locale)
    assert.ok(html.includes('view=map') && html.includes('zoom=16'), 'map deep link: ' + locale)
    assert.ok(html.includes('hreflang="x-default"'), 'localized SEO alternates: ' + locale)
    assert.ok(html.includes('/places/czechia/south-moravia'), 'regional breadcrumb: ' + locale)
    assert.ok(html.includes('destination-discovery'), 'Europe-wide discovery section: ' + locale)
  }
})

test('Židlochovice is registered in South Moravia and all seven localized URLs are in the sitemap', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-zidlochovice')
  assert.ok(destination)
  assert.equal(destination.route, '/places/czechia/zidlochovice')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.deepEqual(destination.coordinates, { lat: 49.03725, lon: 16.61793 })
  const region = regions.regions.find(item => item.id === 'cz-south-moravia')
  assert.ok(region.destination_ids.includes('cz-zidlochovice'))
  for (const locale of locales) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/zidlochovice'), locale + ': sitemap entry')
  }
})
