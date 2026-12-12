import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/slovakia/kysucke-nove-mesto.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/slovakia/kysucke-nove-mesto')

test('Kysucké Nové Mesto renders seven localized SSR pages with its verified historic-square photograph', async () => {
  assert.ok(page, 'Kysucké Nové Mesto is included in the shared destination contract')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale + ' destination contract')
    assert.ok(html.includes('Kysuck%C3%A9%20Nov%C3%A9%20Mesto%2C%20Hlavn%C3%AD%20n%C3%A1m%C4%9Bst%C3%AD.jpg'), locale + ' historic-square photograph')
    assert.ok(html.includes('Vojtěch Dočkal') && html.includes('CC BY-SA 4.0'), locale + ' photo attribution')
    assert.ok(html.includes('width="3264" height="2176"'), locale + ' uncropped landscape image dimensions')
    assert.ok(html.includes('country=SK') && html.includes('lat=49.30515') && html.includes('lon=18.78811') && html.includes('zoom=17'), locale + ' map deep link')
    const story = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)?.[1] || ''
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length: ' + story.length)
    assert.ok(html.includes('id="destination-discovery"'), locale + ' global nearest-eight section')
    assert.ok(html.includes('/' + locale + '/places/slovakia/zilina-region'), locale + ' regional breadcrumb')
  }
})

test('Kysucké Nové Mesto rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
