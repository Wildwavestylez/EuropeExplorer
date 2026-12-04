import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regions from '../../data/geography/regions.json' assert { type: 'json' }
import relations from './relation-shard-fixture.mjs'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { onRequestGet } from '../../functions/[lang]/places/czechia/telc.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const slug = '/places/czechia/telc'
const lat = '49.183808'
const lon = '15.454158'

test('Telč is registered as a city and explicitly belongs to the Vysočina tourism region', () => {
  const item = registry.destinations.find(entry => entry.id === 'cz-telc')
  const region = regions.regions.find(entry => entry.id === 'cz-vysocina')
  assert.ok(item)
  assert.deepEqual(item.coordinates, { lat: Number(lat), lon: Number(lon) })
  assert.equal(item.route, slug)
  assert.equal(item.publication_status, 'source_implemented')
  assert.equal(item.deployment_verified, false)
  assert.deepEqual(item.supported_languages, locales)
  assert.equal(item.localized_names.de, 'Teltsch')
  assert.ok(region.destination_ids.includes('cz-telc'))
})

test('Telč renders localized map links and the Vysočina breadcrumb in all seven locales', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('view=map&country=CZ&lat=' + lat + '&lon=' + lon + '&zoom=17&lang=' + locale))
    assert.ok(html.includes('href="/' + locale + '/places/czechia/vysocina"'))
    const storyStart = html.indexOf('<section class="story"')
    const storyTextStart = html.indexOf('<p>', storyStart) + 3
    const storyTextEnd = html.indexOf('</p>', storyTextStart)
    assert.ok(storyTextEnd - storyTextStart >= 700 && storyTextEnd - storyTextStart <= 800, locale + ': story length')
    assert.ok(html.includes('"latitude":49.183808,"longitude":15.454158'), locale + ': structured coordinates')
    assert.ok(html.includes('Vysočina'))
    for (const alternate of locales) assert.ok(html.includes('hreflang="' + alternate + '"'))
  }
})

test('Telč uses a verified Zachariáš Square photograph and complete attribution', async () => {
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(html.includes('Eliška Jindříšková'))
  assert.ok(html.includes('CC BY-SA 4.0'))
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'))
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Tel%C4%8D_N%C3%A1m%C4%9Bst%C3%AD_Zachari%C3%A1%C5%A1e_z_Hradce.jpg'))
  assert.match(html, /class="hero-photo"[^>]+width="1280" height="833" alt=/)
  assert.match(html, /\.hero-photo\{display:block;width:100%;height:auto;object-fit:contain/)
})

test('Telč has eight localized Europe-wide discovery destinations and seven sitemap routes', async () => {
  for (const locale of locales) {
    const nearest = relations.relations['cz-telc'][locale]
    assert.equal(nearest.length, 8, locale)
    assert.deepEqual(nearest.slice(0, 4).map(item => item.id), ['cz-slavonice', 'cz-jihlava', 'cz-trebic', 'cz-pelhrimov'], locale)
    assert.ok(relations.relations['cz-jihlava'][locale].some(item => item.id === 'cz-telc'), locale + ': Telč must update Jihlava')
    assert.ok(relations.relations['cz-trebic'][locale].some(item => item.id === 'cz-telc'), locale + ': Telč must update Třebíč')
    assert.ok(relations.relations['cz-pelhrimov'][locale].some(item => item.id === 'cz-telc'), locale + ': Pelhřimov must include Telč')
    assert.equal(((await destinationDiscoveryHtml(locale, 'cz-telc')).match(/class="destination-discovery-card"/g) || []).length, 8, locale)
  }
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of locales) assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug))
})

test('Telč passes the shared SSR destination contract in all seven locales', async () => {
  for (const locale of locales) {
    const html = await (await onRequestGet({ params: { lang: locale } })).text()
    assert.deepEqual(inspectDestinationHtml(html, { locale, slug, name: 'Telč', lat, lon }), [], locale)
  }
})
