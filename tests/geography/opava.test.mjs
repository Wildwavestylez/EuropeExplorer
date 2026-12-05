import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regions from '../../data/geography/regions.json' assert { type: 'json' }
import relations from './relation-shard-fixture.mjs'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { onRequestGet } from '../../functions/[lang]/places/czechia/opava.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const slug = '/places/czechia/opava'
const lat = '49.93886'
const lon = '17.90264'
const imageUrl = 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Slezsk%C3%A9_divadlo_a_radnice_Hl%C3%A1ska%2C_Opava_-_panoramio.jpg'

test('Opava is registered as a city and belongs to North Moravia and Silesia', () => {
  const item = registry.destinations.find(entry => entry.id === 'cz-opava')
  const region = regions.regions.find(entry => entry.id === 'cz-north-moravia-silesia')
  assert.ok(item)
  assert.deepEqual(item.coordinates, { lat: Number(lat), lon: Number(lon) })
  assert.equal(item.route, slug)
  assert.equal(item.publication_status, 'source_implemented')
  assert.equal(item.deployment_verified, false)
  assert.deepEqual(item.supported_languages, locales)
  assert.equal(item.localized_names.de, 'Troppau')
  assert.ok(region.destination_ids.includes('cz-opava'))
})

test('Opava renders localized map links, regional breadcrumb and 700–800 character stories in all seven locales', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('view=map&country=CZ&lat=' + lat + '&lon=' + lon + '&zoom=17&lang=' + locale))
    assert.ok(html.includes('href="/' + locale + '/places/czechia/north-moravia-silesia"'))
    const storyStart = html.indexOf('<section class="story"')
    const storyTextStart = html.indexOf('<p>', storyStart) + 3
    const storyTextEnd = html.indexOf('</p>', storyTextStart)
    assert.ok(storyTextEnd - storyTextStart >= 700 && storyTextEnd - storyTextStart <= 800, locale + ': story length')
    assert.ok(html.includes('"latitude":49.93886,"longitude":17.90264'), locale + ': structured coordinates')
    assert.ok(html.includes('"@type":"City"'), locale + ': City structured data')
    assert.ok(html.includes('"@type":"BreadcrumbList"'), locale + ': breadcrumb structured data')
    assert.equal((html.match(/class="cta"/g) || []).length, 1, locale + ': exactly one primary CTA')
    for (const alternate of locales) assert.ok(html.includes('hreflang="' + alternate + '"'), locale + ': alternate ' + alternate)
    assert.deepEqual(inspectDestinationHtml(html, { locale, slug, name: 'Opava', lat, lon }), [], locale)
  }
})

test('Opava uses the credited Hláska and Silesian Theatre photograph', async () => {
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(html.includes(imageUrl))
  assert.ok(html.includes('Vladimír Jadrný'))
  assert.ok(html.includes('CC BY 3.0'))
  assert.ok(html.includes('https://creativecommons.org/licenses/by/3.0/'))
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Slezské_divadlo_a_radnice_Hláska,_Opava_-_panoramio.jpg'))
  assert.match(html, /class="hero-photo"[^>]+width="1011" height="768" alt=/)
  assert.match(html, /\.hero-photo\{display:block;width:100%;height:auto;object-fit:contain/)
})

test('Opava has eight localized Europe-wide discovery destinations and preserves the strict nearest-eight network', async () => {
  for (const locale of locales) {
    assert.equal(relations.relations['cz-opava'][locale].length, 8, locale)
    assert.ok(relations.relations['cz-opava'][locale].some(item => item.id === 'cz-ostrava'), locale + ': Ostrava is nearby')
    assert.ok(relations.relations['cz-ostrava'][locale].some(item => item.id === 'cz-opava'), locale + ': Ostrava is updated')
    assert.equal(((await destinationDiscoveryHtml(locale, 'cz-opava')).match(/class="destination-discovery-card"/g) || []).length, 8, locale)
  }
  for (const id of ['sk-banska-bystrica', 'sk-kosice']) {
    const source = relations.relations[id].cs
    assert.equal(source.length, 8, id + ': exactly eight nearest destinations')
    assert.equal(new Set(source.map(item => item.id)).size, 8, id + ': no duplicate destinations')
  }
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of locales) assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug))
})
