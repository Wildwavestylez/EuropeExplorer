import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../seo-pages/places/italy/cagliari.js'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { CURRENT_DESTINATION_PAGES, inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'

const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/italy/cagliari')
const relationPath = new URL('../../data/geography/relations/it-cagliari.json', import.meta.url)
if (relationPath.pathname && readFileSync(relationPath, 'utf8')) {
  const relation = JSON.parse(readFileSync(relationPath, 'utf8'))
  setRelationAssets({ fetch: async () => new Response(JSON.stringify(relation), { status: 200, headers: { 'content-type': 'application/json' } }) })
}

test('Cagliari satisfies shared destination-page contract in all seven locales', async () => {
  assert.ok(page, 'Cagliari is listed in the shared destination contract')
  const item = registry.destinations.find(destination => destination.id === 'it-cagliari')
  assert.ok(item, 'Cagliari is registered')
  assert.equal(item.parent_id, 'it-sardegna')
  assert.equal(item.route, '/places/italy/cagliari')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale)
    const story = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\\s\\S]*?<\\/h2><p>([\\s\\S]*?)<\\/p>/)?.[1] || ''
    assert.ok(story.length >= 700 && story.length <= 1000, locale + ' editorial story length: ' + story.length)
    assert.equal((html.match(/<h1(?:\\s|>)/g) || []).length, 1, locale + ' single H1')
    assert.ok(html.includes('CagliariBastioneRemy.jpg') && html.includes('Elgaard') && html.includes('CC BY-SA 4.0'), locale + ' verified Bastione photo attribution')
    assert.ok(html.includes('Castello') && html.includes('Bastione di Saint Remy') && html.includes('Molentargius'), locale + ' destination-specific content')
    assert.ok(html.includes('id="destination-discovery"'), locale + ' Nearest 8 discovery')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ' exactly eight Nearest 8 cards')
    assert.ok(!story.includes('Marsala') && !story.includes('Palermo') && !story.includes('Sardegna is an island'), locale + ' no copied city editorial story')
    assert.ok(html.includes('view=map') && html.includes('country=IT') && html.includes('lat=39.2160') && html.includes('lon=9.1164'), locale + ' map deep link focus')
  }
})

test('Cagliari rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
