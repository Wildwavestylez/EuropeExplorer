import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/czechia/breclav.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Břeclav landing page is localized and credits the castle photograph', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('Breclav_zamek.jpg'), 'Břeclav Castle photo: ' + locale)
    assert.ok(html.includes('Radek Linner'), 'photo author attribution: ' + locale)
    assert.ok(html.includes('CC BY-SA 3.0'), 'photo license: ' + locale)
    assert.ok(html.includes('1839') && html.includes('1872'), 'railway and town-status facts: ' + locale)
    assert.ok(html.includes('48.758950') && html.includes('16.880646'), 'map coordinates: ' + locale)
    assert.ok(html.includes('hreflang="x-default"'), 'localized SEO alternates: ' + locale)
  }
})
