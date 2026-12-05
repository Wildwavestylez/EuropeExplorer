import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/czechia/hodonin.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Hodonín landing page has localized Masaryk and spa content with verified town-hall photo', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('Hodon%C3%ADn_-_radnice'), 'Hodonín town-hall image: ' + locale)
    assert.ok(html.includes('Mercy'), 'photo author attribution: ' + locale)
    assert.ok(html.includes('CC BY-SA 3.0'), 'photo license: ' + locale)
    assert.ok(html.includes('1850') && html.includes('1979'), 'historical and spa facts: ' + locale)
    assert.ok(html.includes('cz-hodonin'), 'destination discovery ID: ' + locale)
  }
})
