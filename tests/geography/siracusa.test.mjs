import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../seo-pages/places/italy/siracusa.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

test('Siracusa satisfies the shared destination-page contract in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, {
      locale,
      slug: '/places/italy/siracusa',
      name: 'Siracusa (Syracuse)',
      lat: '37.0606',
      lon: '15.2939'
    }), [], locale)
    const story = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\\s\\S]*?<\\/h2><p>([\\s\\S]*?)<\\/p>/)?.[1] || ''
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length: ' + story.length)
    assert.equal((html.match(/<h1(?:\\s|>)/g) || []).length, 1, locale + ' single H1')
    assert.ok(html.includes('Cathedral%20of%20Syracuse.jpg') && html.includes('Julian Lupyan') && html.includes('CC0 1.0'), locale + ' verified cathedral photo attribution')
    assert.ok(html.includes('id="destination-discovery"'), locale + ' Nearest 8 discovery')
    assert.ok(!html.includes('Modica'), locale + ' no copied Modica content')
  }
})

test('Siracusa rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
