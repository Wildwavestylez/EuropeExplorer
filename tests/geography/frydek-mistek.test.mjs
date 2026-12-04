import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/czechia/frydek-mistek.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const photo = 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Fr%C3%BDdek_-_n%C3%A1m%C4%9Bst%C3%AD.jpg'

test('Frýdek-Místek renders seven localized destination pages with correct map and landmark data', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('view=map&country=CZ&lat=49.685816&lon=18.345829&zoom=16&lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes('"latitude":49.685816,"longitude":18.345829'), locale + ': structured coordinates')
    assert.ok(html.includes('href="/' + locale + '/places/czechia/north-moravia-silesia"'), locale + ': regional breadcrumb')
    assert.ok(html.includes(photo), locale + ': Frýdek Castle and square photograph')
    assert.ok(html.includes('Daniel Baránek') && html.includes('CC BY-SA 4.0'), locale + ': image attribution')
    assert.ok(html.includes('hreflang="x-default"'), locale + ': language alternates')
    assert.ok(html.includes('<span aria-current="page">Frýdek-Místek</span>'), locale + ': breadcrumb identity')
    const storyStart = html.indexOf('<section class="story"')
    const pStart = html.indexOf('<p>', storyStart) + 3
    const pEnd = html.indexOf('</p>', pStart)
    const length = html.slice(pStart, pEnd).length
    assert.ok(length >= 700 && length <= 800, locale + ': story length ' + length)
  }
})
