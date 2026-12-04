import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/czechia/trinec.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const photo = 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Widok_na_Hut%C4%99_trzynieck%C4%85_i_Beskid_%C5%9Al%C4%85sko-Morawski_01.JPG'

test('Třinec renders seven localized destination pages with correct map and landmark data', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('view=map&country=CZ&lat=49.6775&lon=18.6708&zoom=15&lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes('"latitude":49.6775,"longitude":18.6708'), locale + ': structured coordinates')
    assert.ok(html.includes('href="/' + locale + '/places/czechia/north-moravia-silesia"'), locale + ': regional breadcrumb')
    assert.ok(html.includes(photo), locale + ': Třinec and Beskids photograph')
    assert.ok(html.includes('Hons084') && html.includes('CC BY-SA 4.0'), locale + ': image attribution')
    assert.ok(html.includes('hreflang="x-default"'), locale + ': language alternates')
    assert.ok(html.includes('<span aria-current="page">Třinec</span>'), locale + ': breadcrumb identity')
    const storyStart = html.indexOf('<section class="story"')
    const pStart = html.indexOf('<p>', storyStart) + 3
    const pEnd = html.indexOf('</p>', pStart)
    const length = html.slice(pStart, pEnd).length
    assert.ok(length >= 700 && length <= 800, locale + ': story length ' + length)
  }
})
