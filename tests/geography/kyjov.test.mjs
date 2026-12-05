import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/czechia/kyjov.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Kyjov uses its verified town-hall photograph and locally grounded editorial facts in all locales', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('Radnice_(Kyjov)'), 'Kyjov town-hall image: ' + locale)
    assert.ok(html.includes('Daleca.czech'), 'photo author attribution: ' + locale)
    assert.ok(html.includes('CC BY-SA 3.0'), 'photo license: ' + locale)
    assert.ok(html.includes('1561') && html.includes('1921'), 'historical facts: ' + locale)
    assert.ok(html.includes('cz-kyjov'), 'nearest-destination discovery source: ' + locale)
  }
})
