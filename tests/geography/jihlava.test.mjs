import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regions from '../../data/geography/regions.json' assert { type: 'json' }
import relations from './relation-shard-fixture.mjs'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { onRequestGet } from '../../functions/[lang]/places/czechia/jihlava.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const slug = '/places/czechia/jihlava'
const lat = '49.395736'
const lon = '15.590197'

test('Jihlava is registered as a city and explicitly belongs to the Vysočina tourism region', () => {
  const item = registry.destinations.find(entry => entry.id === 'cz-jihlava')
  const region = regions.regions.find(entry => entry.id === 'cz-vysocina')
  assert.ok(item)
  assert.deepEqual(item.coordinates, { lat: Number(lat), lon: Number(lon) })
  assert.equal(item.route, slug)
  assert.equal(item.publication_status, 'source_implemented')
  assert.equal(item.deployment_verified, false)
  assert.deepEqual(item.supported_languages, locales)
  assert.equal(item.localized_names.de, 'Iglau')
  assert.ok(region.destination_ids.includes('cz-jihlava'))
})

test('Jihlava renders localized map links and the Vysočina breadcrumb in all seven locales', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('view=map&country=CZ&lat=' + lat + '&lon=' + lon + '&zoom=16&lang=' + locale))
    assert.ok(html.includes('href="/' + locale + '/places/czechia/vysocina"'))
    const storyStart = html.indexOf('<section class="story"')
    const storyTextStart = html.indexOf('<p>', storyStart) + 3
    const storyTextEnd = html.indexOf('</p>', storyTextStart)
    assert.ok(storyTextEnd - storyTextStart >= 700 && storyTextEnd - storyTextStart <= 800, locale + ': story length')
    assert.ok(html.includes('"latitude":49.395736,"longitude":15.590197'), locale + ': structured coordinates')
    assert.ok(html.includes('Vysočina'))
    for (const alternate of locales) assert.ok(html.includes('hreflang="' + alternate + '"'))
  }
})

test('Jihlava uses the verified Masaryk Square photograph and complete attribution', async () => {
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(html.includes('Vojtasekd'))
  assert.ok(html.includes('CC BY 4.0'))
  assert.ok(html.includes('https://creativecommons.org/licenses/by/4.0/'))
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Jihlava_Masarykovo_n%C3%A1m%C4%9Bst%C3%AD_%28srpen_2024%29.jpg'))
  assert.match(html, /class="hero-photo"[^>]+width="1280" height="727" alt=/)
  assert.match(html, /\.hero-photo\{display:block;width:100%;height:auto;object-fit:contain/)
})

// The shared card class remains stable while photo media is optional.
test('Jihlava has eight localized Europe-wide discovery destinations and seven sitemap routes', async () => {
  for (const locale of locales) {
    assert.equal(relations.relations['cz-jihlava'][locale].length, 8, locale)
    assert.equal(((await destinationDiscoveryHtml(locale, 'cz-jihlava')).match(/class="destination-discovery-card"/g) || []).length, 8, locale)
  }
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of locales) assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug))
})

test('Jihlava passes the shared SSR destination contract in all seven locales', async () => {
  for (const locale of locales) {
    const html = await (await onRequestGet({ params: { lang: locale } })).text()
    assert.deepEqual(inspectDestinationHtml(html, { locale, slug, name: 'Jihlava', lat, lon }), [], locale)
  }
})

test('global nearest-eight cards use verified destination photos and show reuse attribution', async () => {
  const html = await destinationDiscoveryHtml('cs', 'cz-jihlava')
  assert.equal((html.match(/class="destination-discovery-card-media"/g) || []).length, 8)
  assert.equal((html.match(/class="destination-discovery-attribution"/g) || []).length, 8)
  assert.ok(html.includes('Photo: ŠJů'))
  assert.ok(html.includes('CC BY 4.0'))
  assert.ok(html.includes('loading="lazy"'))
  const imageSources = [...html.matchAll(/<img src="([^"]+)"/g)].map(match => match[1])
  assert.equal(imageSources.length, 8)
  assert.ok(imageSources.every(src => /^https:\/\/(?:upload|thumb)\.wikimedia\.org|^https:\/\/commons\.wikimedia\.org/.test(src)))
})
