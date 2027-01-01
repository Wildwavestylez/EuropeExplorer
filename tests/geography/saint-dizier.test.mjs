import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../seo-pages/places/france/saint-dizier.js'
import { onRequestGet as grandEstGet } from '../../seo-pages/places/france/grand-est.js'
import { CURRENT_DESTINATION_PAGES, inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'

const relation = JSON.parse(readFileSync(new URL('../../data/geography/relations/fr-saint-dizier.json', import.meta.url), 'utf8'))
setRelationAssets({ fetch: async () => new Response(JSON.stringify(relation), { status: 200, headers: { 'content-type': 'application/json' } }) })
const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/france/saint-dizier')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Saint-Dizier satisfies the shared destination-page contract in all seven locales', async () => {
  assert.ok(page, 'Saint-Dizier is listed in the shared destination contract')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale)
    assert.ok(html.includes('Haute-Marne') || html.includes('Alta Marna'), locale + ' localized department context')
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, locale + ' single H1')
    assert.ok(html.includes('Saint-Dizier_Sous-pr%C3%A9fecture_200908.jpg') && html.includes('Vassil') && html.includes('Public domain'), locale + ' public-domain castle photo attribution')
    assert.ok(html.includes('id="destination-discovery"'), locale + ' Nearest 8 discovery section')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ' exactly eight Nearest 8 cards')
    assert.ok(html.includes('view=map') && html.includes('lat=48.635469') && html.includes('lon=4.951647'), locale + ' map deep link focus')
  }
})

test('Saint-Dizier is active, included in Grand Est, and present in all seven sitemap locales', () => {
  const destination = registry.destinations.find(item => item.id === 'fr-saint-dizier')
  assert.ok(destination)
  assert.equal(destination.record_status, 'active')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.photo.author, 'Vassil')
  assert.equal(destination.photo.license, 'Public domain')
  assert.deepEqual(destination.coordinates, { lat: 48.635469, lon: 4.951647 })
  const grandEst = regions.regions.find(item => item.id === 'fr-grand-est')
  assert.ok(grandEst)
  assert.ok(grandEst.destination_ids.includes('fr-saint-dizier'))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + page.slug), locale + ' sitemap route')
  }
})

test('Grand Est remains a text-only regional hub while listing Saint-Dizier in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await grandEstGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('/places/france/saint-dizier'), locale + ' Saint-Dizier regional listing')
    assert.ok(!/<img\b/i.test(html), locale + ' regional hub has no photo')
    assert.ok(!html.includes('view=map'), locale + ' regional hub has no map deep link')
    assert.ok(!html.includes('destination-discovery-card'), locale + ' regional hub has no Nearest 8 cards')
  }
})

test('Saint-Dizier falls back to English for unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 200)
  const html = await response.text()
  assert.ok(html.startsWith('<!doctype html>') && html.includes('<html lang="en">'))
  assert.ok(html.includes('https://europe-explorer.org/en/places/france/saint-dizier'))
})
