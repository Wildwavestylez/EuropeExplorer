import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/slovakia/dubnica-nad-vahom.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/slovakia/dubnica-nad-vahom')

test('Dubnica nad Váhom renders seven localized SSR pages with the verified manor photograph', async () => {
  assert.ok(page, 'Dubnica nad Váhom is included in the shared destination contract')
  assert.equal(page.slug, '/places/slovakia/dubnica-nad-vahom')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale + ' destination contract')
    assert.ok(html.includes('Dubnica%20nad%20V%C3%A1hom'), locale + ' manor photograph')
    assert.ok(html.includes('Punteador') && html.includes('CC BY-SA 4.0'), locale + ' photo attribution')
    assert.ok(html.includes('width="4032" height="3024"'), locale + ' original landscape image dimensions')
    assert.ok(html.includes('country=SK') && html.includes('lat=48.962822') && html.includes('lon=18.168372') && html.includes('zoom=16'), locale + ' map deep link')
    const story = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)?.[1] || ''
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length: ' + story.length)
    assert.ok(html.includes('id="destination-discovery"'), locale + ' global nearest-eight section')
    assert.ok(html.includes('/' + locale + '/places/slovakia/trencin-region'), locale + ' regional breadcrumb')
  }
})

test('Dubnica nad Váhom rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
