import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/italy/santa-marinella.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const slug = '/places/italy/santa-marinella'
const mapCenter = { lat: '42.03474', lon: '11.87017', zoom: '16' }

function decodeHtml(value) {
  return value.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Santa Marinella is registered as an active global seven-language city destination', () => {
  const item = registry.destinations.find(destination => destination.id === 'it-santa-marinella')
  assert.ok(item)
  assert.equal(item.type, 'city')
  assert.equal(item.country_code, 'IT')
  assert.equal(item.record_status, 'active')
  assert.equal(item.publication_status, 'source_implemented')
  assert.equal(item.deployment_verified, false)
  assert.equal(item.discovery_scope, undefined)
  assert.equal(item.parent_id, null)
  assert.equal(item.route, slug)
  assert.equal(item.source_file, 'functions/[lang]/places/italy/santa-marinella.js')
  assert.deepEqual(item.supported_languages, locales)
  assert.deepEqual(item.localized_names, Object.fromEntries(locales.map(lang => [lang, 'Santa Marinella'])))
  assert.deepEqual(item.coordinates, { lat: 42.03474, lon: 11.87017 })
})

test('Santa Marinella renders complete localized stories, licensed castle photography and map framing', async () => {
  const titles = new Set()
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { locale, slug, name: 'Santa Marinella', lat: '42.03474', lon: '11.87017', mapLat: '42.03474', mapLon: '11.87017' }), [], locale + ' shared page contract')
    assert.ok(html.includes('Castel_odescalchi_santa_Marinella_%2814805516908%29.jpg'), locale + ' castle photograph')
    assert.ok(html.includes('fotokoci'), locale + ' photographer credit')
    assert.ok(html.includes('CC0 1.0'), locale + ' photo licence')
    assert.ok(html.includes('href="/' + locale + '/places/italy"'), locale + ' localized Italy breadcrumb')
    assert.ok(html.includes('og:image:height" content="960'), locale + ' correct image dimensions')
    const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
    assert.ok(storyMatch, locale + ' editorial story')
    const story = decodeHtml(storyMatch[1])
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    const ctaMatch = html.match(/<a class="cta" href="([^"]+)"/)
    assert.ok(ctaMatch, locale + ' map CTA')
    const mapUrl = new URL(ctaMatch[1].replace(/&amp;/g, '&'), 'https://europe-explorer.org')
    assert.equal(mapUrl.searchParams.get('view'), 'map', locale + ' map view')
    assert.equal(mapUrl.searchParams.get('country'), 'IT', locale + ' country')
    assert.equal(mapUrl.searchParams.get('lat'), mapCenter.lat, locale + ' map latitude')
    assert.equal(mapUrl.searchParams.get('lon'), mapCenter.lon, locale + ' map longitude')
    assert.equal(mapUrl.searchParams.get('zoom'), mapCenter.zoom, locale + ' map zoom')
    assert.equal(mapUrl.searchParams.get('lang'), locale, locale + ' map locale')
    titles.add(html.match(/<title>(.*?)<\/title>/)?.[1])
  }
  assert.equal(titles.size, 7, 'each language has its own localized SEO title')
})

test('Santa Marinella rejects unsupported language routes', async () => {
  const response = await onRequestGet({ params: { lang: 'ru' } })
  assert.equal(response.status, 404)
})
