import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import regions from '../../data/geography/regions.json' with { type: 'json' }
import { getDestinationRelations } from '../../functions/_lib/relations-loader.js'
import { onRequest } from '../../functions/[lang]/places/_middleware.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const slug = '/places/slovakia/moldava-nad-bodvou'
const lat = '48.613889'
const lon = '21.001389'
const mapLat = '48.614561'
const mapLon = '21.001342'
const route = await import('../../functions/[lang]/places/slovakia/moldava-nad-bodvou.js')
const destination = registry.destinations.find(item => item.id === 'sk-moldava-nad-bodvou')
const region = regions.regions.find(item => item.id === 'sk-kosice-region')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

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

test('Moldava nad Bodvou is an independent global city destination in the Košice Region', () => {
  assert.ok(destination)
  assert.ok(region)
  assert.equal(destination.id, 'sk-moldava-nad-bodvou')
  assert.equal(destination.type, 'city')
  assert.equal(destination.record_status, 'active')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.equal(destination.route, slug)
  assert.equal(destination.source_file, 'functions/[lang]/places/slovakia/moldava-nad-bodvou.js')
  assert.deepEqual(destination.coordinates, { lat: Number(lat), lon: Number(lon) })
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.ok(region.destination_ids.includes(destination.id))
})

test('All seven Moldava nad Bodvou pages satisfy the shared SSR, SEO, map, image and editorial contract', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Moldava nad Bodvou returns HTTP 200 for ' + locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, {
      locale,
      slug,
      name: 'Moldava nad Bodvou',
      lat,
      lon,
      mapLat,
      mapLon,
      entityType: 'City'
    }), [], 'Moldava nad Bodvou (' + locale + ')')

    const story = extractStory(html)
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    for (const fact of ['1255', '1773', '1789']) {
      assert.ok(story.includes(fact), locale + ' story includes ' + fact)
    }
    assert.ok(html.includes('Moldava_nad_Bodvou%2C_kostol_sv%C3%A4t%C3%A9ho_Ducha'), locale + ' includes the verified watchtower photograph')
    assert.ok(html.includes('Rauenstein') && html.includes('CC BY-SA 3.0'), locale + ' credits the photographer and licence')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/3.0/'), locale + ' links to the licence')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale + ' sitemap entry')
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

test('Moldava nad Bodvou has eight locale-aware generated nearest destinations without self-links', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const relations = await getDestinationRelations('sk-moldava-nad-bodvou')
    assert.ok(relations, 'Moldava nad Bodvou relation shard is available')
    assert.equal(relations[locale][0].id, 'sk-kosice', locale + ' starts with the nearest regional centre Košice')
    assert.equal(relations[locale].length, 8, locale + ' has eight generated neighbours')
    assert.equal(new Set(relations[locale].map(item => item.id)).size, 8, locale + ' neighbours are unique')
    assert.ok(relations[locale].every(item => item.id !== 'sk-moldava-nad-bodvou'), locale + ' excludes itself')
  }
})

test('Unsupported locales return 404', async () => {
  assert.equal((await route.onRequestGet({ params: { lang: 'pl' } })).status, 404)
})
