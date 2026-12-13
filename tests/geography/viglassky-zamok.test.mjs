import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/slovakia/viglassky-zamok.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { readFileSync } from 'node:fs'

const slug = '/places/slovakia/viglassky-zamok'
const lat = '48.555278'
const lon = '19.299444'
const photoPage = 'https://commons.wikimedia.org/wiki/File:Z%C3%A1mok_V%C3%ADg%C4%BEa%C5%A1.jpg'
const photoSrc = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Z%C3%A1mok_V%C3%ADg%C4%BEa%C5%A1.jpg/1280px-Z%C3%A1mok_V%C3%ADg%C4%BEa%C5%A1.jpg'

test('Vígľaš is an independent global landmark with no town parent', () => {
  const matches = registry.destinations.filter(item => item.id === 'sk-viglassky-zamok' || item.route === slug)
  assert.equal(matches.length, 1)
  const destination = matches[0]
  assert.equal(destination.type, 'landmark')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.source_file, 'functions/[lang]/places/slovakia/viglassky-zamok.js')
  assert.deepEqual(destination.coordinates, { lat: Number(lat), lon: Number(lon) })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
})

test('All seven Vígľaš pages satisfy localized SSR, SEO, map and photo requirements', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { locale, slug, name: 'Vígľašský zámek', lat, lon, entityType: 'TouristAttraction' }), [], locale)
    assert.ok(html.includes('view=map&country=SK&lat=' + lat + '&lon=' + lon + '&zoom=16&lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes(photoPage) && html.includes(photoSrc), locale + ': verified Commons image')
    assert.ok(html.includes('Zamok Viglas') && html.includes('CC BY-SA 4.0'), locale + ': photo attribution and licence')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), locale + ': licence URL')
    assert.ok(html.includes('"latitude":48.555278,"longitude":19.299444'), locale + ': structured coordinates')
    assert.ok(html.includes('href="/' + locale + '/places/slovakia"'), locale + ': country breadcrumb')
    const story = html.match(/<section class="story"[^>]*>[\s\S]*?<p>([\s\S]*?)<\/p>/)
    assert.ok(story, locale + ': editorial story')
    const text = story[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(text.length >= 700 && text.length <= 800, locale + ': story length ' + text.length)
  }
})

test('Vígľaš renders eight generated Europe-wide nearest-eight links in every locale', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const html = await destinationDiscoveryHtml(locale, 'sk-viglassky-zamok')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale)
  }
})

test('Vígľaš is indexed in all seven sitemap locales exactly once', () => {
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const url = 'https://europe-explorer.org/' + locale + slug
    assert.ok(sitemap.includes('<loc>' + url + '</loc>'), locale)
    assert.equal(sitemap.split('<loc>' + url + '</loc>').length - 1, 1, locale)
  }
})

test('Unsupported locales are rejected', async () => {
  assert.equal((await onRequestGet({ params: { lang: 'pl' } })).status, 404)
})
