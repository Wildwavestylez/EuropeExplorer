import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/czechia/zeliv-klaster.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/czechia/zeliv-klaster')

test('Klášter Želiv renders seven localized SSR pages with its own map focus, story and licensed monastery photo', async () => {
  assert.ok(page, 'Klášter Želiv is included in the shared destination contract')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale + ' destination contract')
    assert.ok(html.includes('Kl%C3%A1%C5%A1ter_%C5%BDeliv_%281%29.jpg'), locale + ' monastery photo')
    assert.ok(html.includes('Vlach Pavel') && html.includes('CC BY-SA 4.0'), locale + ' photo attribution')
    assert.ok(html.includes('country=CZ') && html.includes('lat=49.529780146') && html.includes('lon=15.214895009') && html.includes('zoom=17'), locale + ' map deep link')
    const story = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)?.[1] || ''
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length: ' + story.length)
    assert.ok(html.includes('id="destination-local-landmarks"'), locale + ' local landmark section')
    assert.ok(html.includes('/' + locale + '/places/czechia/zeliv'), locale + ' parent village link')
    assert.ok(!html.includes('id="destination-discovery"'), locale + ' landmark must not enter the global city network')
  }
})

test('Klášter Želiv rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
