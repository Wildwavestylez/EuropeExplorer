import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/slovakia/banovce-nad-bebravou.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/slovakia/banovce-nad-bebravou')

test('Bánovce nad Bebravou renders seven localized SSR pages with its own map focus and licensed church photograph', async () => {
  assert.ok(page, 'Bánovce nad Bebravou is included in the shared destination contract')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale + ' destination contract')
    assert.ok(html.includes('B%C3%A1novce_nad_Bebravou%2C_kostol.jpg') || html.includes('Bánovce_nad_Bebravou%2C_kostol.jpg'), locale + ' church photo')
    assert.ok(html.includes('Palickap') && html.includes('CC BY-SA 4.0'), locale + ' photo attribution')
    assert.ok(html.includes('country=SK') && html.includes('lat=48.7191') && html.includes('lon=18.2582') && html.includes('zoom=16'), locale + ' map deep link')
    const story = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)?.[1] || ''
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length: ' + story.length)
    assert.ok(html.includes('id="destination-discovery"'), locale + ' global nearest-eight section')
    assert.ok(html.includes('/' + locale + '/places/slovakia/trencin-region'), locale + ' regional breadcrumb')
  }
})

test('Bánovce nad Bebravou rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
