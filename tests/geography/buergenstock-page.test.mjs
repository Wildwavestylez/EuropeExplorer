import test from 'node:test'
import assert from 'node:assert/strict'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const page = await import(new URL('../../seo-pages/places/switzerland/buergenstock-felsenweg-hammetschwand.js', import.meta.url))
const contract = {
  slug: '/places/switzerland/buergenstock-felsenweg-hammetschwand',
  name: 'Bürgenstock, Felsenweg and Hammetschwand Lift',
  lat: '47.0010',
  lon: '8.3961',
  mapLat: '47.0010',
  mapLon: '8.3961',
  entityType: 'TouristDestination',
  storyMinLength: 700,
  storyMaxLength: 1200,
}

test('Bürgenstock, Felsenweg and Hammetschwand Lift satisfy the shared destination contract in all seven locales', async () => {
  assert.equal(typeof page.onRequestGet, 'function')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await page.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale + ' route response')
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { ...contract, locale }), [], locale + ' destination contract')
    for (const alternate of SUPPORTED_DESTINATION_LOCALES) {
      assert.ok(html.includes('hreflang="' + alternate + '"'), locale + ' missing alternate ' + alternate)
    }
  }
})
