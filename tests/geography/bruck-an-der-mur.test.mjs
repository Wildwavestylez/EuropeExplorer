import test from 'node:test'
import assert from 'node:assert/strict'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { onRequestGet } from '../../functions/[lang]/places/austria/steiermark.js'

test('Bruck an der Mur is linked from the Styria regional guide in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Styria guide returns HTTP 200 for ' + locale)
    const html = await response.text()
    assert.ok(
      html.includes('href="/' + locale + '/places/austria/bruck-an-der-mur"'),
      'Bruck an der Mur has a localized destination link for ' + locale
    )
    assert.ok(html.includes('Bruck an der Mur'), 'Bruck an der Mur is named for ' + locale)
  }
})
