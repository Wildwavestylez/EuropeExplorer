import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/czechia/brno/spilberk.js'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

test('Špilberk has complete localized editorial content and a licensed landmark photograph', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Špilberk must return HTTP 200 for ' + locale)

    const html = await response.text()
    assert.ok(html.includes('Brno_%C5%A0pilberk_Castle_%2855569238082%29.jpg'), 'representative castle photo is present for ' + locale)
    assert.ok(html.includes('Jorge Franganillo'), 'photo author is credited for ' + locale)
    assert.ok(html.includes('CC BY 4.0'), 'photo license is credited for ' + locale)
    assert.ok(html.includes('/' + locale + '/places/czechia/brno'), 'localized parent-city breadcrumb is present for ' + locale)
    assert.ok(html.includes('/' + locale + '/places/czechia/south-moravia'), 'localized regional breadcrumb is present for ' + locale)
    assert.ok(html.includes('TouristAttraction'), 'landmark structured data is present for ' + locale)

    const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
    assert.ok(storyMatch, 'Špilberk editorial story is rendered for ' + locale)
    const story = storyMatch[1]
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)

    const cards = html.match(/class="destination-discovery-card"/g) || []
    assert.equal(cards.length, 8, 'Špilberk must show exactly eight generated nearby destinations for ' + locale)
  }
})
