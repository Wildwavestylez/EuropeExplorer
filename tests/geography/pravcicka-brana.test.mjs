import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/czechia/pravcicka-brana.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/czechia/pravcicka-brana')

test('Pravčická brána renders its seven-language landmark page and generated nearest-eight discovery', async () => {
  assert.ok(page, 'Pravčická brána is included in the shared destination contract')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale + ' destination contract')
    assert.ok(html.includes('Brama_Prav%C4%8Dicka'), locale + ' hero photograph')
    assert.ok(html.includes('Morpat3') && html.includes('CC BY-SA 4.0'), locale + ' photo attribution')
    assert.match(html, /id="destination-discovery"/, locale + ' generated discovery section')
    assert.ok(html.includes('Hřensko'), locale + ' nearest local destination')
    assert.ok(html.includes('26,5') || html.includes('26.5'), locale + ' researched arch dimensions')
  }
})
