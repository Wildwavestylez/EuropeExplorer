import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import regions from '../../data/geography/regions.json' with { type: 'json' }
import { getDestinationRelations } from '../../functions/_lib/relations-loader.js'
import { onRequest } from '../../functions/[lang]/places/_middleware.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const slug = '/places/slovakia/michalovce'
const lat = '48.755833'
const lon = '21.918333'
const mapLat = '48.757222'
const mapLon = '21.925278'
const route = await import('../../functions/[lang]/places/slovakia/michalovce.js')
const destination = registry.destinations.find(item => item.id === 'sk-michalovce')
const region = regions.regions.find(item => item.id === 'sk-kosice-region')

function extractStory(html) {
  const sectionStart = html.indexOf('<section class="story"')
  const headingEnd = html.indexOf('</h2>', sectionStart)
  const paragraphStart = html.indexOf('<p>', headingEnd)
  const paragraphEnd = html.indexOf('</p>', paragraphStart)
  assert.ok(sectionStart >= 0 && headingEnd >= 0 && paragraphStart >= 0 && paragraphEnd >= paragraphStart, 'localized story is rendered')
  return html.slice(paragraphStart + 3, paragraphEnd)
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
}

test('Michalovce is a global city destination in the Košice Region', () => {
  assert.ok(destination)
  assert.ok(region)
  assert.equal(destination.id, 'sk-michalovce')
  assert.equal(destination.type, 'city')
  assert.equal(destination.record_status, 'active')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.equal(destination.route, slug)
  assert.equal(destination.source_file, 'functions/[lang]/places/slovakia/michalovce.js')
  assert.deepEqual(destination.coordinates, { lat: Number(lat), lon: Number(lon) })
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.ok(region.destination_ids.includes(destination.id))
})

test('All seven Michalovce pages satisfy the shared SSR, SEO, map, image and editorial contract', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Michalovce returns HTTP 200 for ' + locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, {
      locale,
      slug,
      name: 'Michalovce',
      lat,
      lon,
      mapLat,
      mapLon,
      entityType: 'City'
    }), [], 'Michalovce (' + locale + ')')

    const story = extractStory(html)
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    for (const fact of ['1244', '1865', '1957']) {
      assert.ok(story.includes(fact), locale + ' story includes ' + fact)
    }
    assert.ok(html.includes('Szt%C3%A1ray_mansion'), locale + ' includes the verified Sztáray manor photograph')
    assert.ok(html.includes('ZemplinTemplar') && html.includes('CC BY-SA 4.0'), locale + ' credits the photographer and licence')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), locale + ' links to the licence')
    assert.ok(html.includes('href="/' + locale + '/places/slovakia"'), locale + ' links to the Slovakia country guide')
    assert.ok(html.includes('href="/' + locale + region.route + '"'), locale + ' links to the Košice regional guide')
    assert.ok(html.includes('country=SK&lat=' + mapLat + '&lon=' + mapLon + '&zoom=16&lang=' + locale), locale + ' map deep link is correctly framed')
    for (const alternate of SUPPORTED_DESTINATION_LOCALES) {
      assert.ok(html.includes('hreflang="' + alternate + '"'), locale + ' includes hreflang ' + alternate)
    }

    const rendered = await onRequest({
      request: new Request('https://europe-explorer.org/' + locale + slug),
      next: async () => new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } })
    })
    const finalHtml = await rendered.text()
    assert.match(finalHtml, /id="destination-discovery"/, locale + ' includes the Europe-wide nearest-eight section')
    assert.equal((finalHtml.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ' renders exactly eight nearest destinations')
  }
})

test('Michalovce has eight locale-aware generated nearest destinations without self-links', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const relations = await getDestinationRelations('sk-michalovce')
    assert.ok(relations, 'Michalovce relation shard is available')
    assert.equal(relations[locale].length, 8, locale + ' has eight generated neighbours')
    assert.equal(new Set(relations[locale].map(item => item.id)).size, 8, locale + ' neighbours are unique')
    assert.ok(relations[locale].every(item => item.id !== 'sk-michalovce'), locale + ' excludes itself')
  }
})

test('Unsupported locales return 404', async () => {
  assert.equal((await route.onRequestGet({ params: { lang: 'pl' } })).status, 404)
})
