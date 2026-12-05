import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/czechia/jesenik.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const photo = 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Vodn%C3%AD_tvrz_v_Jesen%C3%ADku.jpg'

test('Jeseník renders seven localized destination pages with verified regional and map links', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const contractFailures = inspectDestinationHtml(html, { locale, slug: '/places/czechia/jesenik', name: 'Jeseník', lat: '50.2297', lon: '17.2069' })
    assert.deepEqual(contractFailures, [], locale + ': destination page contract: ' + contractFailures.join(', '))
    assert.ok(html.includes('view=map&country=CZ&lat=50.2297&lon=17.2069&zoom=16&lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes('"latitude":50.2297,"longitude":17.2069'), locale + ': structured coordinates')
    assert.ok(html.includes('href="/' + locale + '/places/czechia/central-moravia"'), locale + ': Central Moravia breadcrumb')
    assert.ok(html.includes(photo), locale + ': selected Water Fortress photograph')
    assert.ok(html.includes('Tomáš Neuwirth') && html.includes('CC BY-SA 4.0'), locale + ': image attribution')
    assert.ok(html.includes('Frývaldov') || locale !== 'cs', locale + ': historical name')
    const storyStart = html.indexOf('<section class="story"')
    const pStart = html.indexOf('<p>', storyStart) + 3
    const pEnd = html.indexOf('</p>', pStart)
    const length = html.slice(pStart, pEnd).length
    assert.ok(length >= 700 && length <= 800, locale + ': story length ' + length)
  }
})
