import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/czechia/semily.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

for (const locale of SUPPORTED_DESTINATION_LOCALES) {
  test('Semily renders the destination-page contract in ' + locale, async () => {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      locale,
      slug: '/places/czechia/semily',
      name: 'Semily',
      lat: '50.602897',
      lon: '15.334678'
    })
    assert.deepEqual(failures, [])
  })
}
