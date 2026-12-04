import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regions from '../../data/geography/regions.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/czechia/zdar-nad-sazavou.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'

const slug = '/places/czechia/zdar-nad-sazavou'
const lat = '49.562180'
const lon = '15.940138'

test('Žďár nad Sázavou is registered as a city in the Vysočina tourism region, without unrelated landmark references', () => {
  const item = registry.destinations.find(entry => entry.id === 'cz-zdar-nad-sazavou')
  const region = regions.regions.find(entry => entry.id === 'cz-vysocina')
  assert.ok(item)
  assert.equal(item.type, 'city')
  assert.equal(item.route, slug)
  assert.deepEqual(item.coordinates, { lat: Number(lat), lon: Number(lon) })
  assert.equal(item.publication_status, 'source_implemented')
  assert.equal(item.deployment_verified, false)
  assert.deepEqual(item.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.equal(item.localized_names.de, 'Saar')
  assert.ok(region.destination_ids.includes(item.id))
  assert.equal(item.localized_names.de, 'Saar')
  assert.doesNotMatch(readFileSync(new URL('../../functions/[lang]/places/czechia/zdar-nad-sazavou.js', import.meta.url), 'utf8'), /Zelená hora|Green Hill|Grüner Berg/i)
})

test('Žďár nad Sázavou renders its localized city guide, map and credited panorama in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('view=map&country=CZ&lat=' + lat + '&lon=' + lon + '&zoom=17&lang=' + locale), locale + ': map coordinates')
    assert.ok(html.includes('href="/' + locale + '/places/czechia/vysocina"'), locale + ': Vysočina breadcrumb')
    assert.ok(html.includes('Photo: Herbert Frank'), locale + ': image attribution')
    assert.ok(html.includes('CC BY 2.0'), locale + ': image license')
    assert.ok(html.includes('https://creativecommons.org/licenses/by/2.0/'), locale + ': license URL')
    assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Žďár nad Sázavou,_Horn%C3%AD_n%C3%A1m%C4%9Bst%C3%AD_%C4%8Dp._301,_304,_306.jpg'), locale + ': source file')
    assert.match(html, /class="hero-photo"[^>]+width="1280" height="865" alt=/, locale + ': panorama dimensions')
    assert.ok(html.includes('"latitude":49.562180,"longitude":15.940138'), locale + ': structured coordinates')
    assert.ok(html.includes('class="story"'), locale + ': editorial story')
    assert.ok(html.includes('class="fact"'), locale + ': city fact')
    const storyStart = html.indexOf('<section class="story"')
    const textStart = html.indexOf('<p>', storyStart) + 3
    const textEnd = html.indexOf('</p>', textStart)
    assert.ok(textEnd - textStart >= 700 && textEnd - textStart <= 1200, locale + ': story length')
    assert.deepEqual(inspectDestinationHtml(html, { locale, slug, name: 'Žďár nad Sázavou', lat, lon }), [], locale)
  }
})

test('Žďár nad Sázavou has eight localized nearby destinations in the Europe discovery network', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const html = await destinationDiscoveryHtml(locale, 'cz-zdar-nad-sazavou')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale)
    assert.ok(html.includes('destination-discovery-region'), locale + ': region context')
  }
})

test('Žďár nad Sázavou is included in all seven sitemap locales', () => {
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale)
  }
})
