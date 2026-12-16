import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regions from '../../data/geography/regions.json' assert { type: 'json' }
import relationShard from '../../data/geography/relations/at-burg-clam.json' assert { type: 'json' }
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequestGet } from '../../functions/[lang]/places/austria/burg-clam.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const route = '/places/austria/burg-clam'
const destination = registry.destinations.find(item => item.id === 'at-burg-clam')
const region = regions.regions.find(item => item.id === 'at-upper-austria')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Burg Clam is a standalone global landmark, not a town child', () => {
  assert.ok(destination)
  assert.equal(destination.type, 'landmark')
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.route, route)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.deepEqual(destination.coordinates, { lat: 48.220920, lon: 14.778480 })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.ok(destination.aliases.includes('Burg Clam bei Grein'))
  assert.ok(region.destination_ids.includes('at-burg-clam'))
})

test('Burg Clam renders seven localized SSR pages with map, licensed photo and Europe-wide discovery', async () => {
  setRelationAssets({
    fetch: async () => new Response(JSON.stringify(relationShard), {
      status: 200,
      headers: { 'content-type': 'application/json' }
    })
  })

  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      locale, slug: route, name: 'Burg Clam',
      lat: '48.220920', lon: '14.778480',
      mapLat: '48.220920', mapLon: '14.778480',
      entityType: 'TouristAttraction',
      storyMinLength: 700, storyMaxLength: 800
    })
    assert.deepEqual(failures, [], locale + ' page contract: ' + failures.join(', '))
    assert.ok(html.includes('Klam_-_Burg_Clam'), locale + ' hero photo')
    assert.ok(html.includes('C.Stadler/Bwag'), locale + ' photo author')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ' photo license')
    assert.ok(html.includes('Klamschlucht'), locale + ' gorge content')
    assert.ok(html.includes('Sturmmühle'), locale + ' trail origin')
    assert.ok(html.includes('zoom=15'), locale + ' map zoom')
    assert.ok(html.includes('id="destination-discovery"'), locale + ' Europe-wide discovery')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ' exactly eight nearest destinations')
    assert.ok(html.includes('/' + locale + '/places/austria/upper-austria'), locale + ' regional context')
  }
})

test('Burg Clam has exactly seven localized sitemap URLs', () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const url = 'https://europe-explorer.org/' + locale + route
    assert.ok(sitemap.includes('<loc>' + url + '</loc>'), 'missing sitemap URL ' + url)
    assert.equal(sitemap.split('<loc>' + url + '</loc>').length - 1, 1, 'duplicate sitemap URL ' + url)
  }
  assert.equal((sitemap.match(/<loc>https:\/\/europe-explorer\.org\/(?:cs|de|en|es|fr|it|nl)\/places\/austria\/burg-clam<\/loc>/g) || []).length, 7)
})

test('unsupported locales return 404', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
