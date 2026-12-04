import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regions from '../../data/geography/regions.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/czechia/nove-mesto-na-morave.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'

const slug = '/places/czechia/nove-mesto-na-morave'
const lat = '49.5610313'
const lon = '16.0739880'

test('Nové Město na Moravě is registered as a city in the Vysočina tourism region', () => {
  const item = registry.destinations.find(entry => entry.id === 'cz-nove-mesto-na-morave')
  const region = regions.regions.find(entry => entry.id === 'cz-vysocina')
  assert.ok(item)
  assert.equal(item.type, 'city')
  assert.equal(item.route, slug)
  assert.deepEqual(item.coordinates, { lat: Number(lat), lon: Number(lon) })
  assert.equal(item.publication_status, 'source_implemented')
  assert.equal(item.deployment_verified, false)
  assert.deepEqual(item.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.equal(item.localized_names.de, 'Neustadt in Mähren')
  assert.ok(region.destination_ids.includes(item.id))
})

test('Nové Město na Moravě renders its localized city guide, map and credited panorama in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('view=map&country=CZ&lat=' + lat + '&lon=' + lon + '&zoom=17&lang=' + locale), locale + ': map coordinates')
    assert.ok(html.includes('href="/' + locale + '/places/czechia/vysocina"'), locale + ': Vysočina breadcrumb')
    assert.ok(html.includes('Photo: Votoja'), locale + ': image attribution')
    assert.ok(html.includes('CC BY-SA 3.0'), locale + ': image license')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/3.0/'), locale + ': license URL')
    assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:NOV%C3%89_M%C4%9ASTO_na_Morav%C4%9B_-_panorama_Vratislavovo_n%C3%A1m%C4%9Bst%C3%AD_s_kostelem_sv_Kunhuty.jpg'), locale + ': source file')
    assert.match(html, /class="hero-photo"[^>]+width="1280" height="393" alt=/, locale + ': panorama dimensions')
    assert.ok(html.includes('"latitude":49.5610313,"longitude":16.073988'), locale + ': structured coordinates')
    assert.ok(html.includes('class="story"'), locale + ': editorial story')
    assert.ok(html.includes('class="fact"'), locale + ': city fact')
    const storyStart = html.indexOf('<section class="story"')
    const textStart = html.indexOf('<p>', storyStart) + 3
    const textEnd = html.indexOf('</p>', textStart)
    assert.ok(textEnd - textStart >= 700 && textEnd - textStart <= 1200, locale + ': story length')
    assert.deepEqual(inspectDestinationHtml(html, { locale, slug, name: 'Nové Město na Moravě', lat, lon }), [], locale)
  }
})

test('Nové Město na Moravě has eight localized nearby destinations in the Europe discovery network', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const html = await destinationDiscoveryHtml(locale, 'cz-nove-mesto-na-morave')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale)
    assert.ok(html.includes('Nové Město na Moravě') || locale === 'de', locale + ': region context')
  }
})

test('Nové Město na Moravě is included in all seven sitemap locales', () => {
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale)
  }
})
