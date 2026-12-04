import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/czechia/havirov.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const photo = 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Hav%C3%AD%C5%99ov_-_Hlavn%C3%AD_t%C5%99%C3%ADda.jpg'

test('Havířov renders seven localized destination pages with correct map and landmark data', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('view=map&country=CZ&lat=49.780000&lon=18.430064&zoom=16&lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes('"latitude":49.78,"longitude":18.430064'), locale + ': structured coordinates')
    assert.ok(html.includes('href="/' + locale + '/places/czechia/north-moravia-silesia"'), locale + ': regional breadcrumb')
    assert.ok(html.includes(photo), locale + ': Hlavní třída photograph')
    assert.ok(html.includes('Petr Michalik') && html.includes('CC BY-SA 4.0'), locale + ': image attribution')
    assert.ok(html.includes('hreflang="x-default"'), locale + ': language alternates')
    const storyStart = html.indexOf('<section class="story"')
    const pStart = html.indexOf('<p>', storyStart) + 3
    const pEnd = html.indexOf('</p>', pStart)
    const length = html.slice(pStart, pEnd).length
    assert.ok(length >= 700 && length <= 800, locale + ': story length ' + length)
  }
})
