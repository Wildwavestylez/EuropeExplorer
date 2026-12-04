import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/czechia/bohumin.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const photo = 'https://commons.wikimedia.org/wiki/Special:Redirect/file/N%C3%A1dra%C5%BE%C3%AD_Bohum%C3%ADn%2C_l%C3%A1vka.jpg'

test('Bohumín renders seven complete localized stories with its verified map position', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('view=map&country=CZ&lat=49.903203&lon=18.357958&zoom=16&lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes('"latitude":49.903203,"longitude":18.357958'), locale + ': structured coordinates')
    assert.ok(html.includes('href="/' + locale + '/places/czechia/north-moravia-silesia"'), locale + ': regional breadcrumb')
    assert.ok(html.includes(photo), locale + ': selected landmark photograph')
    assert.ok(html.includes('ŠJů') && html.includes('CC BY-SA 3.0'), locale + ': image attribution')
    const storyStart = html.indexOf('<section class="story"')
    const pStart = html.indexOf('<p>', storyStart) + 3
    const pEnd = html.indexOf('</p>', pStart)
    const length = html.slice(pStart, pEnd).length
    assert.ok(length >= 700 && length <= 800, locale + ': story length ' + length)
  }
})
