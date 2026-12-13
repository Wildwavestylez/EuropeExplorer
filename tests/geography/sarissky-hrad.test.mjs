import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/slovakia/sarissky-hrad.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { readFileSync } from 'node:fs'

const slug = '/places/slovakia/sarissky-hrad'
const lat = '49.051389'
const lon = '21.176389'
const photoPage = 'https://commons.wikimedia.org/wiki/File:Slovakia_Castle_Saris_1.jpg'
const photoSrc = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Slovakia_Castle_Saris_1.jpg/1280px-Slovakia_Castle_Saris_1.jpg'

test('Šariš Castle is an independent global landmark with no town parent', () => {
  const matches = registry.destinations.filter(item => item.id === 'sk-sarissky-hrad' || item.route === slug)
  assert.equal(matches.length, 1)
  const destination = matches[0]
  assert.equal(destination.name, 'Šarišský hrad')
  assert.equal(destination.type, 'landmark')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.source_file, 'functions/[lang]/places/slovakia/sarissky-hrad.js')
  assert.deepEqual(destination.coordinates, { lat: Number(lat), lon: Number(lon) })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
})

test('All seven Šariš Castle pages satisfy localized SSR, SEO, map and photo requirements', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { locale, slug, name: 'Šarišský hrad', lat, lon, entityType: 'TouristAttraction' }), [], locale)
    assert.ok(html.includes('view=map&country=SK&lat=' + lat + '&lon=' + lon + '&zoom=15&lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes(photoPage) && html.includes(photoSrc), locale + ': verified Commons image source')
    assert.ok(html.includes('Jozef Kotulič') && html.includes('CC BY-SA 3.0'), locale + ': photo author and licence')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/3.0/'), locale + ': licence URL')
    assert.ok(html.includes('"latitude":49.051389,"longitude":21.176389'), locale + ': structured coordinates')
    assert.ok(html.includes('href="/' + locale + '/places/slovakia"'), locale + ': correct country breadcrumb')
    assert.ok(!html.includes('/places/slovakia/velky-saris'), locale + ': no artificial parent town')
    const match = html.match(/<section class="story"[^>]*>[\s\S]*?<p>([\s\S]*?)<\/p>/)
    assert.ok(match, locale + ': editorial story')
    const story = match[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ': story length ' + story.length)
  }
})

test('Šariš Castle participates in the Europe-wide nearest-eight network', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const html = await destinationDiscoveryHtml(locale, 'sk-sarissky-hrad')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale)
  }
})

test('Šariš Castle is indexed in all seven sitemap locales exactly once', () => {
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const url = 'https://europe-explorer.org/' + locale + slug
    assert.ok(sitemap.includes('<loc>' + url + '</loc>'), locale)
    assert.equal(sitemap.split('<loc>' + url + '</loc>').length - 1, 1, locale)
  }
})
