import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/czechia/bitva-u-slavkova.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Battle of Austerlitz destination is localized and focused on the battlefield in all seven languages', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('/' + locale + '/places/czechia/bitva-u-slavkova'), 'localized canonical route: ' + locale)
    assert.ok(html.includes('lat=49.12827&lon=16.76233&zoom=13&lang=' + locale), 'battlefield map focus: ' + locale)
    assert.ok(html.includes('Prateck'), 'battlefield story: ' + locale)
    assert.ok(html.includes('CC BY-SA 4.0'), 'photo license credit: ' + locale)
    assert.ok(html.includes('Martin Strachoň (Bazi)'), 'photo author credit: ' + locale)
    assert.ok(html.includes('"@type":"Place"'), 'historical place structured data: ' + locale)
    assert.ok(!html.includes('<h1>Slavkov u Brna</h1>'), 'page is not the town landing page: ' + locale)
  }
})
