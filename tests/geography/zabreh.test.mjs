import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/czechia/zabreh.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const photo = 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Castle_in_Zabreh.jpg'

test('Zábřeh renders seven localized destination pages with verified regional and map links', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, { locale, slug: '/places/czechia/zabreh', name: 'Zábřeh', lat: '49.8819', lon: '16.8720' })
    assert.deepEqual(failures, [], locale + ': destination page contract: ' + failures.join(', '))
    assert.ok(html.includes('view=map&country=CZ&lat=49.8819&lon=16.8720&zoom=16&lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes('"latitude":49.8819,"longitude":16.8720'), locale + ': structured coordinates')
    assert.ok(html.includes('href="/' + locale + '/places/czechia/central-moravia"'), locale + ': Central Moravia breadcrumb')
    assert.ok(html.includes(photo), locale + ': selected castle photograph')
    assert.ok(html.includes('Michal Maňas') && html.includes('Public domain'), locale + ': image attribution and licence')
    assert.ok(html.includes('Jan Eskymo Welzl'), locale + ': destination-specific local figure')
    const storyStart = html.indexOf('<section class="story"')
    const pStart = html.indexOf('<p>', storyStart) + 3
    const pEnd = html.indexOf('</p>', pStart)
    const length = html.slice(pStart, pEnd).length
    assert.ok(length >= 700 && length <= 800, locale + ': story length ' + length)
  }
})
