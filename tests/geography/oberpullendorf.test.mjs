import { installRelationAssetFetch } from './helpers/mock-relation-assets.mjs'
installRelationAssetFetch()
import test from 'node:test'
import assert from 'node:assert/strict'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

test('Oberpullendorf localized stories, Franziskuskapelle photo and map focus satisfy the destination contract', async () => {
  const route = await import(new URL('../../functions/[lang]/places/austria/oberpullendorf.js', import.meta.url))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale + ' route responds successfully')
    const html = await response.text()
    const storyStart = html.indexOf('<section class="story"')
    const headingEnd = html.indexOf('</h2>', storyStart)
    const paragraphStart = html.indexOf('<p class="story-text">', headingEnd)
    const paragraphEnd = html.indexOf('</p>', paragraphStart)
    assert.ok(paragraphStart >= 0 && paragraphEnd > paragraphStart, locale + ' editorial story is rendered')
    const story = html.slice(paragraphStart + '<p class="story-text">'.length, paragraphEnd)
      .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    assert.ok(html.includes('Oberpullendorf_-_Franziskuskirche.JPG'), locale + ' representative chapel photo is present')
    assert.ok(html.includes('C.Stadler/Bwag') && html.includes('CC BY-SA 4.0'), locale + ' photo attribution and license are present')
    assert.ok(html.includes('country=AT'), locale + ' map deep link targets Austria')
    assert.ok(html.includes('lat=47.499200') && html.includes('lon=16.506200') && html.includes('zoom=16'), locale + ' map deep link focuses the historic centre')
    assert.ok(html.includes('Krebsler'), locale + ' local crayfish story is present')
    assert.equal((html.match(/class="cta"/g) || []).length, 1, locale + ' has one primary CTA')
    assert.ok(html.indexOf('class="cta"') < html.indexOf('class="hero-photo"'), locale + ' mobile CTA precedes the hero photograph')
    assert.equal((html.match(/class="related-card"/g) || []).length, 8, locale + ' renders exactly eight nearest destinations')
    for (const alternate of SUPPORTED_DESTINATION_LOCALES) {
      assert.ok(html.includes('hreflang="' + alternate + '"'), locale + ' is missing hreflang ' + alternate)
    }
  }
})
