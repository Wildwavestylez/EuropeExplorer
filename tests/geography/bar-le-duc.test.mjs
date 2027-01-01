import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../seo-pages/places/france/bar-le-duc.js'
import { onRequestGet as grandEstGet } from '../../seo-pages/places/france/grand-est.js'
import { CURRENT_DESTINATION_PAGES, inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'

const relation = JSON.parse(readFileSync(new URL('../../data/geography/relations/fr-bar-le-duc.json', import.meta.url), 'utf8'))
setRelationAssets({ fetch: async () => new Response(JSON.stringify(relation), { status: 200, headers: { 'content-type': 'application/json' } }) })
const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/france/bar-le-duc')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Bar-le-Duc satisfies the shared destination-page contract in all seven locales', async () => {
  assert.ok(page, 'Bar-le-Duc is listed in the shared destination contract')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale)
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, locale + ' single H1')
    assert.ok(html.includes('Place_Saint-Pierre,_Bar-le-Duc.JPG') && html.includes('Ketounette') && html.includes('CC BY-SA 4.0'), locale + ' licensed Place Saint-Pierre photo attribution')
    assert.ok(html.includes('id="destination-discovery"'), locale + ' Nearest 8 discovery section')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ' exactly eight Nearest 8 cards')
    assert.ok(html.includes('view=map') && html.includes('lat=48.7686748') && html.includes('lon=5.1592559'), locale + ' map deep link focus')
  }
})

test('Bar-le-Duc is active, included in Grand Est, and present in all seven sitemap locales', () => {
  const destination = registry.destinations.find(item => item.id === 'fr-bar-le-duc')
  assert.ok(destination)
  assert.equal(destination.record_status, 'active')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.photo.author, 'Ketounette')
  assert.equal(destination.photo.license, 'CC BY-SA 4.0')
  assert.deepEqual(destination.coordinates, { lat: 48.7686748, lon: 5.1592559 })
  const grandEst = regions.regions.find(item => item.id === 'fr-grand-est')
  assert.ok(grandEst)
  assert.ok(grandEst.destination_ids.includes('fr-bar-le-duc'))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + page.slug), locale + ' sitemap route')
  }
})

test('Grand Est remains a text-only regional hub while listing Bar-le-Duc in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await grandEstGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('/places/france/bar-le-duc'), locale + ' Bar-le-Duc regional listing')
    assert.ok(!/<img\b/i.test(html), locale + ' regional hub has no photo')
    assert.ok(!html.includes('view=map'), locale + ' regional hub has no map deep link')
    assert.ok(!html.includes('destination-discovery-card'), locale + ' regional hub has no Nearest 8 cards')
  }
})

test('Bar-le-Duc falls back to English for unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 200)
  const html = await response.text()
  assert.ok(html.startsWith('<!doctype html>') && html.includes('<html lang="en">'))
  assert.ok(html.includes('https://europe-explorer.org/en/places/france/bar-le-duc'))
})
