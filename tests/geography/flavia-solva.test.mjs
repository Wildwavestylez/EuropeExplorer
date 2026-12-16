import { installRelationAssetFetch } from './helpers/mock-relation-assets.mjs'
installRelationAssetFetch()
import test from 'node:test'
import assert from 'node:assert/strict'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

test('Flavia Solva has localized Roman archaeology, verified image and map focus in all seven locales', async () => {
  const route = await import(new URL('../../functions/[lang]/places/austria/flavia-solva.js', import.meta.url))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale + ' route responds successfully')
    const html = await response.text()
    assert.ok(html.includes('Flavia_Solva_%281%29.JPG'), locale + ' verified photo is present')
    assert.ok(html.includes('Norbert Radtke (Dramburg)') && html.includes('CC BY-SA 3.0'), locale + ' image attribution and license are present')
    assert.ok(html.includes('country=AT'), locale + ' map deep link targets Austria')
    assert.ok(html.includes('lat=46.76915') && html.includes('lon=15.56931') && html.includes('zoom=17'), locale + ' map focuses the archaeological site')
    assert.ok(html.includes('Vespasian') || html.includes('Vespasiano') || html.includes('Vespasiano') || html.includes('Vespasien') || html.includes('Vespasiano') || html.includes('Vespasianus'), locale + ' Roman municipal history is included')
    const story = html.match(/<section class="story"[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>/)
    assert.ok(story, locale + ' editorial story exists')
    const plain = story[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(plain.length >= 700 && plain.length <= 800, locale + ' story length is ' + plain.length)
  }
})
