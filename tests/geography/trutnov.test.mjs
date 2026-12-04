import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regions from '../../data/geography/regions.json' assert { type: 'json' }
import relations from '../../data/geography/relations-data.js'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { onRequestGet } from '../../functions/[lang]/places/czechia/trutnov.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Trutnov keeps its verified destination identity and coordinates', async () => {
  const item = registry.destinations.find(entry => entry.id === 'cz-trutnov')
  assert.ok(item)
  assert.deepEqual(item.coordinates, { lat: 50.5611078, lon: 15.9132431 })
  assert.equal(item.route, '/places/czechia/trutnov')
  assert.equal(item.record_status, 'active')
  assert.equal(item.publication_status, 'source_implemented')
  assert.deepEqual(item.supported_languages, locales)
  assert.equal(item.localized_names.de, 'Trautenau')
  const region = regions.regions.find(entry => entry.id === 'cz-east-bohemia')
  assert.ok(region.destination_ids.includes('cz-trutnov'))
})

test('Trutnov map deep link focuses Krakonoš Square in all locales', async () => {
  for (const lang of locales) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200)
    const html = await response.text()
    assert.ok(html.includes('lat=50.5611078&lon=15.9132431&zoom=16&lang=' + lang))
  }
})

test('Trutnov uses the attributed Commons photograph without cropping', async () => {
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(html.includes('Ludmila Zellner Rotbauerová'))
  assert.ok(html.includes('CC BY-SA 4.0'))
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'))
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Pohled_na_Krakono%C5%A1ovo_n%C3%A1m%C4%9Bst%C3%AD_v_Trutnov%C4%9B%2C_2026.jpg'))
  assert.match(html, /class="hero-photo"[^>]+width="1280" height="720" alt=/)
  assert.match(html, /\.hero-photo\{display:block;width:100%;height:auto;object-fit:contain/)
})

test('Trutnov has eight localized Europe-wide discovery destinations and sitemap entries', async () => {
  for (const lang of locales) {
    assert.equal(relations.relations['cz-trutnov'][lang].length, 8, lang + ' must have exactly eight destinations')
    const html = await destinationDiscoveryHtml(lang, 'cz-trutnov')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, lang)
  }
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const lang of locales) assert.ok(sitemap.includes('https://europe-explorer.org/' + lang + '/places/czechia/trutnov'))
})

test('Trutnov passes the shared SSR destination contract in all seven locales', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      locale,
      slug: '/places/czechia/trutnov',
      name: 'Trutnov',
      lat: '50.5611078',
      lon: '15.9132431',
      mapLat: '50.5611078',
      mapLon: '15.9132431'
    })
    assert.deepEqual(failures, [], locale + ': ' + failures.join(', '))
    for (const alternate of locales) assert.ok(html.includes('hreflang="' + alternate + '"'), locale + ': missing ' + alternate)
  }
})
