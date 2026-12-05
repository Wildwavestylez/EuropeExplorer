import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/czechia/brno.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

test('Brno satisfies the current destination-page contract in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Brno must return HTTP 200 for ' + locale)

    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      file: 'brno.js',
      slug: '/places/czechia/brno',
      name: 'Brno',
      locale,
      lat: '49.1947',
      lon: '16.6059'
    })
    assert.deepEqual(failures, [], 'Brno (' + locale + ') violates the shared contract: ' + failures.join(', '))

    assert.ok(html.includes('Brno_Spilberk_vyhled_Petrov.jpg'), 'representative Brno photo is present for ' + locale)
    assert.ok(html.includes('JiriMatejicek'), 'photo author is credited for ' + locale)
    assert.ok(html.includes('CC BY-SA 4.0'), 'photo licence is credited for ' + locale)
    assert.ok(html.includes('/' + locale + '/places/czechia/south-moravia'), 'localized South Moravia breadcrumb is present for ' + locale)

    const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
    assert.ok(storyMatch, 'Brno editorial story is rendered for ' + locale)
    const story = storyMatch[1]
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)

    const cards = html.match(/class="destination-discovery-card"/g) || []
    assert.equal(cards.length, 8, 'Brno must show exactly eight generated nearby destinations for ' + locale)
    assert.ok(html.includes('destination-discovery-region-link'), 'regional onward link is rendered for ' + locale)
  }
})
