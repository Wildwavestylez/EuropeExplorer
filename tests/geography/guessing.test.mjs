import { installRelationAssetFetch } from './helpers/mock-relation-assets.mjs'
installRelationAssetFetch()
import test from 'node:test'
import assert from 'node:assert/strict'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

test('Güssing localized city page, licensed castle photograph and map focus satisfy the destination contract', async () => {
  const route = await import(new URL('../../functions/[lang]/places/austria/guessing.js', import.meta.url))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale + ' route responds successfully')
    const html = await response.text()
    assert.ok(html.includes('G%C3%BCssing_-_Burg.JPG'), locale + ' representative castle image is present')
    assert.ok(html.includes('C.Stadler/Bwag') && html.includes('CC BY-SA 3.0 AT'), locale + ' photo attribution and license are present')
    assert.ok(html.includes('country=AT'), locale + ' map deep link targets Austria')
    assert.ok(html.includes('lat=47.056685') && html.includes('lon=16.323028') && html.includes('zoom=16'), locale + ' map deep link focuses the castle and historic centre')
    assert.ok(html.includes('1157') && html.includes('Batthyány'), locale + ' documented castle history is present')
    assert.ok(html.includes('class="story-text"'), locale + ' editorial story is present')
    assert.equal((html.match(/class="cta"/g) || []).length, 1, locale + ' has one primary CTA')
    assert.ok(html.indexOf('class="cta"') < html.indexOf('class="hero-photo"'), locale + ' CTA precedes the hero photograph')
    for (const alternate of SUPPORTED_DESTINATION_LOCALES) assert.ok(html.includes('hreflang="' + alternate + '"'), locale + ' is missing hreflang ' + alternate)
  }
})
