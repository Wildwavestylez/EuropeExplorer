import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/czechia/mikulov.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Mikulov landing page is localized and uses its verified castle image and local history', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('/' + locale + '/places/czechia/mikulov'), 'localized canonical route: ' + locale)
    assert.ok(html.includes('lat=48.80556&lon=16.63730&zoom=16&lang=' + locale), 'historic centre map focus: ' + locale)
    assert.ok(html.includes('Mikulov_Castle.jpg'), 'Mikulov Castle image: ' + locale)
    assert.ok(html.includes('Radler59') && html.includes('CC BY-SA 4.0'), 'photo author and license: ' + locale)
    assert.ok(html.includes('1173') && html.includes('1945') && html.includes('1982'), 'local historical facts: ' + locale)
    assert.ok(html.includes('"@type":"City"'), 'City structured data: ' + locale)
    assert.ok(html.includes('hreflang="x-default"'), 'localized SEO alternates: ' + locale)
    assert.ok(html.includes('destination-discovery'), 'shared destination discovery section: ' + locale)
  }
})
