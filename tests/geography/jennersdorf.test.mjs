import { installRelationAssetFetch } from './helpers/mock-relation-assets.mjs'
installRelationAssetFetch()
import test from 'node:test'
import assert from 'node:assert/strict'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

test('Jennersdorf city page uses its verified parish-church image, map focus and local history', async () => {
  const route = await import(new URL('../../functions/[lang]/places/austria/jennersdorf.js', import.meta.url))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale + ' route responds successfully')
    const html = await response.text()
    assert.ok(html.includes('960px-Church_Jennersdorf_AT_01.jpg'), locale + ' verified parish-church image is present')
    assert.ok(html.includes('Zeitblick') && html.includes('CC BY-SA 4.0'), locale + ' photo attribution and license are present')
    assert.ok(html.includes('country=AT'), locale + ' map deep link targets Austria')
    assert.ok(html.includes('lat=46.93721') && html.includes('lon=16.14182') && html.includes('zoom=17'), locale + ' map deep link focuses the parish church and main square')
    assert.ok(html.includes('1187') && html.includes('Janafalu'), locale + ' documented early history is present')
    assert.ok(html.includes('class="story-text"'), locale + ' editorial story is present')
    assert.ok(html.includes('width="960" height="1283"'), locale + ' portrait hero image keeps its verified natural aspect ratio')
  }
})
