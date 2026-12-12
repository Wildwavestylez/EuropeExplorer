import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/kromeriz.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Kroměříž renders a complete localized destination page in all seven locales', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      locale,
      slug: '/places/czechia/kromeriz',
      name: 'Kroměříž',
      lat: '49.2994',
      lon: '17.3932'
    })
    assert.deepEqual(failures, [], locale + ': shared destination page contract')
    assert.ok(html.includes('Bjalek Michal'), locale + ': image attribution')
    assert.ok(html.includes('CC BY-SA 3.0'), locale + ': image license')
    assert.ok(html.includes('Květná zahrada') || html.includes('Flower Garden') || html.includes('Blumengarten') || html.includes('Jardín de las Flores') || html.includes('Jardin des Fleurs') || html.includes('Giardino dei Fiori') || html.includes('Bloementuin'), locale + ': localized landmark story')
    assert.ok(!html.includes('PSČ'), locale + ': no internal postal data')
    const inscriptionDates = { cs: '5. prosince 1998', de: '5. Dezember 1998', en: '5 December 1998', es: '5 de diciembre de 1998', fr: '5 décembre 1998', it: '5 dicembre 1998', nl: '5 december 1998' }
    assert.ok(html.includes(inscriptionDates[locale]), locale + ': UNESCO inscription date')
    const story = html.match(/<section class="story"[^>]*>[\s\S]*?<p>([\s\S]*?)<\/p>/)
    assert.ok(story, locale + ': editorial story')
    assert.ok(story[1].length >= 700 && story[1].length <= 800, locale + ': story length')
  }
})

test('Kroměříž is registered and all seven localized URLs are in the sitemap', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-kromeriz')
  assert.ok(destination)
  assert.equal(destination.route, '/places/czechia/kromeriz')
  assert.deepEqual(destination.coordinates, { lat: 49.2994, lon: 17.3932 })
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  for (const locale of locales) {
    assert.ok(destination.supported_languages.includes(locale), locale + ': registry locale')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/kromeriz'), locale + ': sitemap URL')
  }
})
