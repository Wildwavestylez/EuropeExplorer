import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../seo-pages/places/italy/marsala.js'
import { CURRENT_DESTINATION_PAGES, inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'

const relation = JSON.parse(readFileSync(new URL('../../data/geography/relations/it-marsala.json', import.meta.url), 'utf8'))
setRelationAssets({ fetch: async () => new Response(JSON.stringify(relation), { status: 200, headers: { 'content-type': 'application/json' } }) })
const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/italy/marsala')

test('Marsala satisfies the shared destination-page contract in all seven locales', async () => {
  assert.ok(page, 'Marsala is listed in the shared destination contract')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale)
    const story = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)?.[1] || ''
    assert.ok(story.length >= 700 && story.length <= 1000, locale + ' editorial story length: ' + story.length)
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, locale + ' single H1')
    assert.ok(html.includes('Marsala-porta-garibaldi.JPG') && html.includes('Mboesch') && html.includes('CC BY-SA 3.0'), locale + ' verified Porta Garibaldi photo attribution')
    assert.ok(html.includes('Porta Garibaldi') && html.includes('Stagnone') && html.includes('Mozia'), locale + ' Marsala-specific content')
    assert.ok(html.includes('id="destination-discovery"'), locale + ' Nearest 8 discovery')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ' exactly eight Nearest 8 cards')
    assert.ok(!story.includes('Trapani') && !story.includes('Noto') && !story.includes('Modica'), locale + ' no copied city editorial story')
    assert.ok(html.includes('view=map') && html.includes('country=IT') && html.includes('lat=37.7980') && html.includes('lon=12.4350'), locale + ' map deep link focus')
  }
})

test('Marsala rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
