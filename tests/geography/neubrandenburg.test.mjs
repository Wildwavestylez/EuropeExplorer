import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../seo-pages/places/germany/neubrandenburg.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

test('Neubrandenburg destination page has city-specific content and a working map/photo in all locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200)
    const html = await response.text()
    assert.match(html, /Neubrandenburg/)
    assert.match(html, /Treptower Tor/)
    assert.match(html, /Tollensesee/)
    assert.match(html, /view=map&amp;country=DE|view=map&amp;country=DE|view=map&country=DE/)
    assert.match(html, /Neubrandenburg_-_Treptower_Tor_-_20200808182244\.jpg/)
    assert.match(html, /QCA7/)
    assert.match(html, /CC BY-SA 4\.0/)
    assert.doesNotMatch(html, /Ludwigslust|Plzeň|Pilsen/)
    const contract = inspectDestinationHtml(html, {
      slug: '/places/germany/neubrandenburg',
      name: 'Neubrandenburg',
      lat: '53.5569',
      lon: '13.2606',
      entityType: 'City',
      storyMinLength: 700,
      storyMaxLength: 800
    })
    assert.ok(contract, 'shared destination page contract should pass')
  }
})
