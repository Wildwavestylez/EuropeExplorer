import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/czechia/sumperk.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const photo = 'https://commons.wikimedia.org/wiki/Special:Redirect/file/%C5%A0umperk%2C_radnice_a_sloup.JPG'

test('Šumperk renders seven localized destination pages with verified regional and map links', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, { locale, slug: '/places/czechia/sumperk', name: 'Šumperk', lat: '49.96537', lon: '16.97058' })
    assert.deepEqual(failures, [], locale + ': destination page contract: ' + failures.join(', '))
    assert.ok(html.includes('view=map&country=CZ&lat=49.96537&lon=16.97058&zoom=16&lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes('"latitude":49.96537,"longitude":16.97058'), locale + ': structured coordinates')
    assert.ok(html.includes('href="/' + locale + '/places/czechia/central-moravia"'), locale + ': Central Moravia breadcrumb')
    assert.ok(html.includes(photo), locale + ': selected town hall photograph')
    assert.ok(html.includes('Palickap') && html.includes('CC BY-SA 4.0'), locale + ': image attribution')
    assert.ok(html.includes('Mährisch Schönberg') || locale !== 'de', locale + ': historical German name')
    const storyStart = html.indexOf('<section class="story"')
    const pStart = html.indexOf('<p>', storyStart) + 3
    const pEnd = html.indexOf('</p>', pStart)
    const length = html.slice(pStart, pEnd).length
    assert.ok(length >= 700 && length <= 800, locale + ': story length ' + length)
  }
})
