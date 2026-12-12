import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/slovakia/trencianske-teplice.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/slovakia/trencianske-teplice')

test('Trenčianske Teplice renders seven localized SSR pages with the verified Hammam photograph', async () => {
  assert.ok(page, 'Trenčianske Teplice is included in the shared destination contract')
  assert.equal(page.slug, '/places/slovakia/trencianske-teplice')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale + ' destination contract')
    assert.ok(html.includes('Tren%C4%8Dianske_Teplice%2C_Hammam'), locale + ' Hammam photograph')
    assert.ok(html.includes('Jan Polák') && html.includes('CC BY-SA 3.0'), locale + ' photo attribution')
    assert.ok(html.includes('width="2304" height="3072"'), locale + ' original portrait image dimensions')
    assert.ok(html.includes('country=SK') && html.includes('lat=48.909131') && html.includes('lon=18.172845') && html.includes('zoom=16'), locale + ' map deep link')
    const story = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)?.[1] || ''
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length: ' + story.length)
    assert.ok(html.includes('id="destination-discovery"'), locale + ' global nearest-eight section')
    assert.ok(html.includes('/' + locale + '/places/slovakia/trencin-region'), locale + ' regional breadcrumb')
  }
})

test('Trenčianske Teplice rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
