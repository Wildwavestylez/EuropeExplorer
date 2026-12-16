import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/austria/laakirchen.js'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/austria/laakirchen')
const relationShard = JSON.parse(readFileSync(new URL('../../data/geography/relations/at-laakirchen.json', import.meta.url), 'utf8'))
setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })

test('Laakirchen satisfies the localized destination contract and generated Nearest 8', async () => {
  assert.ok(page, 'Laakirchen is registered in the shared destination contract')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Laakirchen returns HTTP 200 for ' + locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], 'Laakirchen contract passes for ' + locale)
    assert.ok(html.includes('Pfarrkirche_Laakirchen.jpg'), 'Laakirchen hero photo is present for ' + locale)
    assert.ok(html.includes('CC BY-SA 3.0 AT'), 'photo attribution and license are present for ' + locale)
    assert.ok(html.includes('lat=47.982289') && html.includes('lon=13.823345') && html.includes('zoom=16'), 'map CTA frames the historic centre for ' + locale)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'Laakirchen shows exactly eight nearest destinations for ' + locale)
    const story = html.match(/<p class="story-text">([\s\S]*?)<\/p>/)
    assert.ok(story, 'Laakirchen editorial story is present for ' + locale)
    const text = story[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(text.length >= 700 && text.length <= 800, locale + ' story length is ' + text.length)
  }
})
