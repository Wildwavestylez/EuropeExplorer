import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/czechia/lanskroun.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/czechia/lanskroun')

test('Lanškroun renders seven localized SSR pages with its own map focus, story and licensed castle photo', async () => {
  assert.ok(page, 'Lanškroun is included in the shared destination contract')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale + ' destination contract')
    assert.ok(html.includes('Lan%C5%A1kroun_%284%29.jpg'), locale + ' castle photo')
    assert.ok(html.includes('Vlach Pavel') && html.includes('CC BY-SA 4.0'), locale + ' photo attribution')
    assert.ok(html.includes('country=CZ') && html.includes('lat=49.9120097') && html.includes('lon=16.6115542') && html.includes('zoom=16'), locale + ' map deep link')
    assert.ok(html.includes('id="destination-discovery"'), locale + ' generated nearest-eight section')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ' nearest-eight count')
    const story = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)?.[1] || ''
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length: ' + story.length)
  }
})

test('Lanškroun rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
