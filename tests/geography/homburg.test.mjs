import { installRelationAssetFetch } from './helpers/mock-relation-assets.mjs'
installRelationAssetFetch()
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

test('Homburg localized stories, licensed fortress photo and nearest-eight data satisfy the seven-locale contract', async () => {
  const relation = JSON.parse(await readFile(new URL('../../data/geography/relations/de-homburg.json', import.meta.url), 'utf8'))
  assert.equal(relation.destination_id, 'de-homburg')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) assert.equal(relation.locales[locale]?.length, 8, locale + ' has exactly eight nearest destinations')
  const route = await import(new URL('../../seo-pages/places/germany/homburg.js', import.meta.url))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Homburg page returns HTTP 200 for ' + locale)
    const html = await response.text()
    assert.ok(html.includes('Festungsruine_Hohenburg.jpg'), 'Hohenburg hero photo is present for ' + locale)
    assert.ok(html.includes('Tom S.66'), 'photo author attribution is present for ' + locale)
    assert.ok(html.includes('CC BY-SA 3.0'), 'photo license is present for ' + locale)
    assert.ok(html.includes('lat=49.3268') && html.includes('lon=7.3383') && html.includes('zoom=16'), 'map deep link is centred on Homburg for ' + locale)
    assert.ok(html.includes('rel="canonical"') && html.includes('/' + locale + '/places/germany/homburg'), 'localized canonical route is present for ' + locale)
    assert.ok(html.includes('id="destination-discovery"'), 'Europe-wide discovery section is rendered for ' + locale)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'Homburg shows exactly eight generated nearest destinations for ' + locale)
    const story = html.match(/<p class="story-text">([\s\S]*?)<\/p>/)
    assert.ok(story, 'Homburg story is rendered for ' + locale)
    const text = story[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(text.length >= 700 && text.length <= 800, locale + ' story length is ' + text.length)
  }
})
