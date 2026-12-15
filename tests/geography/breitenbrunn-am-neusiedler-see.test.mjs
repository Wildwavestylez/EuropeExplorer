import { installRelationAssetFetch } from './helpers/mock-relation-assets.mjs'
installRelationAssetFetch()
import test from 'node:test'
import assert from 'node:assert/strict'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

test('Breitenbrunn am Neusiedler See page uses its verified fortified-tower photograph, map focus and local history', async () => {
  const route = await import(new URL('../../functions/[lang]/places/austria/breitenbrunn-am-neusiedler-see.js', import.meta.url))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale + ' route responds successfully')
    const html = await response.text()
    assert.ok(html.includes('Wehrturm_in_Breitenbrunn_%283%29.jpg'), locale + ' verified Wehrturm photograph is present')
    assert.ok(html.includes('Krzysztof Golik') && html.includes('CC BY-SA 4.0'), locale + ' photo attribution and license are present')
    assert.ok(html.includes('country=AT'), locale + ' map deep link targets Austria')
    assert.ok(html.includes('lat=47.945460') && html.includes('lon=16.733216') && html.includes('zoom=17'), locale + ' map deep link focuses the historic centre')
    assert.ok(html.includes('1257') && html.includes('1689') && html.includes('Wehrturm'), locale + ' local history and heritage are present')
    const start = html.indexOf('<p class="story-text">')
    const end = html.indexOf('</p>', start)
    assert.ok(start >= 0 && end > start, locale + ' editorial story is present')
    const story = html.slice(start + '<p class="story-text">'.length, end).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    assert.ok(html.includes('width="2520" height="5063"'), locale + ' hero image keeps its verified natural aspect ratio')
  }
})
