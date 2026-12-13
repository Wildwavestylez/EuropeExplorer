import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import bzovikRelations from '../../data/geography/relations/sk-klastor-bzovik.json' with { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/slovakia/klastor-bzovik.js'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const ID = 'sk-klastor-bzovik'
const SLUG = '/places/slovakia/klastor-bzovik'
const LAT = '48.315278'
const LON = '19.089722'
const PHOTO_PAGE = 'https://commons.wikimedia.org/wiki/File:Bzovik_opevneny_klastor.jpg'
const PHOTO_SRC = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Bzovik_opevneny_klastor.jpg/1280px-Bzovik_opevneny_klastor.jpg'
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const destination = registry.destinations.find(item => item.id === ID)

test('Bzovík Monastery is a standalone global landmark without a village parent', () => {
  assert.ok(destination)
  assert.equal(destination.type, 'landmark')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.route, SLUG)
  assert.equal(destination.source_file, 'functions/[lang]/places/slovakia/klastor-bzovik.js')
  assert.deepEqual(destination.coordinates, { lat: Number(LAT), lon: Number(LON) })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
})

test('All seven Bzovík Monastery pages satisfy localized SSR, SEO, map and photo requirements', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, {
      locale, slug: SLUG, name: destination.localized_names[locale],
      lat: LAT, lon: LON, entityType: 'TouristAttraction'
    }), [], locale)
    assert.ok(html.includes('view=map&country=SK&lat=' + LAT + '&lon=' + LON + '&zoom=17&lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes(PHOTO_PAGE) && html.includes(PHOTO_SRC), locale + ': verified Wikimedia Commons photo')
    assert.ok(html.includes('Jiri') && html.includes('CC BY-SA 4.0'), locale + ': photo attribution and licence')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), locale + ': licence URL')
    assert.ok(html.includes('"latitude":48.315278,"longitude":19.089722'), locale + ': structured coordinates')
    assert.ok(html.includes('twitter:image:alt'), locale + ': localized social image alt')
    assert.ok(html.includes('href="/' + locale + '/places/slovakia"'), locale + ': country breadcrumb')
    const story = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)?.[1]
    assert.ok(story, locale + ': editorial story')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ': story length ' + story.length)
  }
})

test('Bzovík Monastery has eight correctly ordered Europe-wide nearest destinations in every locale', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const recommendations = bzovikRelations.locales[locale] ?? []
    assert.equal(recommendations.length, 8, locale + ': generated relation shard contains eight destinations')
    const distances = recommendations.map(item => item.distance_km)
    assert.deepEqual(distances, [...distances].sort((a, b) => a - b), locale + ': recommendations are ordered by distance')
    const html = await destinationDiscoveryHtml(locale, ID)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale)
    assert.ok(html.includes('href="/' + locale + '/places/slovakia/krupina"'), locale + ': nearest local city is linked')
  }
})

test('Bzovík Monastery is indexed in all seven sitemap locales exactly once', () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const url = 'https://europe-explorer.org/' + locale + SLUG
    assert.ok(sitemap.includes('<loc>' + url + '</loc>'), locale)
    assert.equal(sitemap.split('<loc>' + url + '</loc>').length - 1, 1, locale)
  }
})

test('Unsupported locales are rejected', async () => {
  assert.equal((await onRequestGet({ params: { lang: 'pl' } })).status, 404)
})
