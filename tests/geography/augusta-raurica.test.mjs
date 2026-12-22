import test from 'node:test'
import assert from 'node:assert/strict'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { installRelationAssetFetch } from './helpers/mock-relation-assets.mjs'

test('Augusta Raurica landing page satisfies the shared contract in all seven locales', async () => {
  installRelationAssetFetch()
  const route = await import(new URL('../../seo-pages/places/switzerland/augusta-raurica.js', import.meta.url))
  const page = {
    slug: '/places/switzerland/augusta-raurica',
    name: 'Augusta Raurica',
    lat: '47.5320',
    lon: '7.7220',
    mapLat: '47.5320',
    mapLon: '7.7220',
    entityType: 'TouristAttraction',
    photoPolicy: 'required',
    storyMinLength: 700,
    storyMaxLength: 800
  }
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Augusta Raurica page returns HTTP 200 for ' + locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale + ' destination contract')
    assert.ok(html.includes('country=CH&amp;lat=47.5320&amp;lon=7.7220&amp;zoom=16&amp;lang=' + locale), locale + ' map CTA must preserve the destination viewport')
    assert.ok(html.includes('Augst_Augusta_Raurica.jpg'), 'representative Roman amphitheatre photo is present for ' + locale)
    assert.ok(html.includes('Uwelino'), 'photo author attribution is present for ' + locale)
    assert.ok(html.includes('CC BY-SA 4.0'), 'photo license credit is present for ' + locale)
    assert.ok(html.includes('class="destination-discovery"'), 'Nearest 8 discovery section is rendered for ' + locale)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ' must render exactly eight nearest destinations')
  }
})
