import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/czechia/lednicko-valticky-areal.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Lednice-Valtice cultural landscape page is localized, mapped and credits its Wikimedia Commons photo montage', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('/' + locale + '/places/czechia/lednicko-valticky-areal'), 'localized canonical route: ' + locale)
    assert.ok(html.includes('lat=48.799944&lon=16.803386&zoom=12&lang=' + locale), 'cultural landscape map focus: ' + locale)
    assert.ok(html.includes('RomanM82') && html.includes('CC BY-SA 4.0'), 'photo montage attribution and license: ' + locale)
    assert.ok(html.includes('Lednice%E2%80%93Valtice_Cultural_Landscape_Montage_II.jpg'), 'selected montage image: ' + locale)
    assert.ok(html.includes('1996') && html.includes('2025'), 'UNESCO inscription and boundary update: ' + locale)
    assert.ok(html.includes('"@type":"Place"'), 'Place structured data: ' + locale)
    assert.ok(html.includes('hreflang="x-default"'), 'localized SEO alternates: ' + locale)
    assert.ok(html.includes('destination-discovery'), 'shared destination discovery section: ' + locale)
  }
})
