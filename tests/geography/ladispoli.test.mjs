import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/italy/ladispoli.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const id = 'it-ladispoli'

test('Ladispoli is registered as an active global seven-language city destination', () => {
  const item = registry.destinations.find(destination => destination.id === id)
  assert.ok(item)
  assert.equal(item.type, 'city')
  assert.equal(item.country_code, 'IT')
  assert.equal(item.record_status, 'active')
  assert.equal(item.publication_status, 'source_implemented')
  assert.equal(item.discovery_scope, undefined)
  assert.equal(item.parent_id, null)
  assert.equal(item.route, '/places/italy/ladispoli')
  assert.equal(item.source_file, 'functions/[lang]/places/italy/ladispoli.js')
  assert.deepEqual(item.supported_languages, locales)
  assert.deepEqual(item.coordinates, { lat: 41.95372, lon: 12.07346 })
})

test('Ladispoli renders complete localized stories, licensed aerial photography and map framing', async () => {
  const titles = new Set()
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + locale + '"'), locale + ' document language')
    assert.ok(html.includes('Ladispoli_Aerial.jpg'), locale + ' aerial photograph')
    assert.ok(html.includes('MrPanyGoff'), locale + ' photographer credit')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ' photo licence')
    assert.ok(html.includes('BreadcrumbList'), locale + ' breadcrumb JSON-LD')
    assert.ok(html.includes('href="/' + locale + '/places/italy"'), locale + ' localized Italy breadcrumb')
    assert.ok(html.includes('hreflang="x-default"'), locale + ' x-default')
    assert.ok(html.includes('https://europe-explorer.org/' + locale + '/places/italy/ladispoli'), locale + ' canonical')
    const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
    assert.ok(storyMatch, locale + ' editorial story')
    const story = storyMatch[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    const ctaMatch = html.match(/<a class="cta" href="([^"]+)"/)
    assert.ok(ctaMatch, locale + ' map CTA')
    const mapUrl = new URL(ctaMatch[1].replace(/&amp;/g, '&'), 'https://europe-explorer.org')
    assert.equal(mapUrl.searchParams.get('view'), 'map', locale + ' map view')
    assert.equal(mapUrl.searchParams.get('country'), 'IT', locale + ' country')
    assert.equal(mapUrl.searchParams.get('lat'), '41.95372', locale + ' map latitude')
    assert.equal(mapUrl.searchParams.get('lon'), '12.07346', locale + ' map longitude')
    assert.equal(mapUrl.searchParams.get('zoom'), '16', locale + ' map zoom')
    assert.equal(mapUrl.searchParams.get('lang'), locale, locale + ' map locale')
    const title = html.match(/<title>(.*?)<\/title>/)?.[1]
    assert.ok(title)
    titles.add(title)
  }
  assert.equal(titles.size, 7, 'each language has its own localized SEO title')
})

test('Ladispoli rejects unsupported language routes', async () => {
  const response = await onRequestGet({ params: { lang: 'ru' } })
  assert.equal(response.status, 404)
})
