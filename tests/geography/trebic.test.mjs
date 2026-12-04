import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import relations from '../../data/geography/relations-data.js'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { onRequestGet } from '../../functions/[lang]/places/czechia/trebic.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Třebíč keeps its verified destination identity and coordinates', async () => {
  const item = registry.destinations.find(entry => entry.id === 'cz-trebic')
  assert.ok(item)
  assert.deepEqual(item.coordinates, { lat: 49.2149, lon: 15.8817 })
  assert.equal(item.route, '/places/czechia/trebic')
  assert.equal(item.record_status, 'active')
  assert.equal(item.publication_status, 'source_implemented')
  assert.deepEqual(item.supported_languages, locales)
  assert.equal(item.localized_names.de, 'Trebitsch')
})

test('Třebíč map deep link focuses the UNESCO quarter and basilica in all locales', async () => {
  for (const lang of locales) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200)
    const html = await response.text()
    assert.ok(html.includes('lat=49.2172&lon=15.8789&zoom=16&lang=' + lang))
  }
})

test('Třebíč uses the attributed Commons photograph without cropping', async () => {
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(html.includes('Palickap'))
  assert.ok(html.includes('CC BY 4.0'))
  assert.ok(html.includes('https://creativecommons.org/licenses/by/4.0/'))
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:T%C5%99eb%C3%AD%C4%8D,_pohled_ze_%C5%BEidovsk%C3%A9_%C4%8Dtvrti_(1).jpg'))
  assert.match(html, /class="hero-photo"[^>]+width="1280" height="960" alt=/)
  assert.match(html, /\.hero-photo\{display:block;width:100%;height:auto;object-fit:contain/)
})

test('Třebíč has eight localized Europe-wide discovery destinations and sitemap entries', async () => {
  for (const lang of locales) {
    assert.equal(relations.relations['cz-trebic'][lang].length, 8, lang + ' must have exactly eight destinations')
    const html = await destinationDiscoveryHtml(lang, 'cz-trebic')
    assert.ok(html.includes('Pokračujte v objevování Evropy') || lang !== 'cs')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, lang)
  }
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const lang of locales) assert.ok(sitemap.includes('https://europe-explorer.org/' + lang + '/places/czechia/trebic'))
})

test('Třebíč passes the shared SSR destination contract in all seven locales', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      locale,
      slug: '/places/czechia/trebic',
      name: 'Třebíč',
      lat: '49.2149',
      lon: '15.8817',
      mapLat: '49.2172',
      mapLon: '15.8789'
    })
    assert.deepEqual(failures, [], locale + ': ' + failures.join(', '))
    for (const alternate of locales) assert.ok(html.includes('hreflang="' + alternate + '"'), locale + ': missing ' + alternate)
  }
})
