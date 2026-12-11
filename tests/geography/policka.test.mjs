import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/czechia/policka.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

test('Polička satisfies the shared destination contract in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Polička must return HTTP 200 for ' + locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      slug: '/places/czechia/policka',
      name: 'Polička',
      locale,
      lat: '49.7142',
      lon: '16.2653'
    })
    assert.deepEqual(failures, [], 'Polička (' + locale + ') violates the shared contract: ' + failures.join(', '))
    assert.ok(html.includes('Poli%C4%8Dka%2C_m%C4%9Bstsk%C3%A9_hradby_%283%29.jpg'), 'verified city-walls photo is present for ' + locale)
    assert.ok(html.includes('Vlach Pavel') && html.includes('CC BY-SA 4.0'), 'photo attribution and licence are present for ' + locale)
    const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
    assert.ok(storyMatch, 'Polička story is rendered for ' + locale)
    const story = storyMatch[1]
      .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
      .replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'Polička must show exactly eight generated nearby destinations for ' + locale)
  }
})

test('Polička rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
