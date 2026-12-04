import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import relations from '../../data/geography/relations-data.js'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { onRequestGet } from '../../functions/[lang]/places/czechia/jicin.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Jičín keeps its verified identity and representative square coordinates', async () => {
  const item = registry.destinations.find(entry => entry.id === 'cz-jicin')
  assert.ok(item)
  assert.deepEqual(item.coordinates, { lat: 50.4368836, lon: 15.3516667 })
  assert.equal(item.route, '/places/czechia/jicin')
  assert.equal(item.record_status, 'active')
  assert.equal(item.publication_status, 'source_implemented')
  assert.equal(item.deployment_verified, false)
  assert.deepEqual(item.supported_languages, locales)
  assert.equal(item.localized_names.de, 'Gitschin')
})

test('Jičín map deep link focuses Wallenstein Square in all locales', async () => {
  for (const lang of locales) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200)
    const html = await response.text()
    assert.ok(html.includes('lat=50.4368836&lon=15.3516667&zoom=16&lang=' + lang))
  }
})

test('Jičín uses the verified Valdice Gate and Wallenstein Square photograph with full attribution', async () => {
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(html.includes('David Paloch (Caroig)'))
  assert.ok(html.includes('CC BY-SA 3.0'))
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/3.0/'))
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Czechia,_Jicin,_Wallenstein%27s_square_in_Spring.jpg'))
  assert.match(html, /class="hero-photo"[^>]+width="1280" height="960" alt=/)
  assert.match(html, /\.hero-photo\{display:block;width:100%;height:auto;object-fit:contain/)
})

test('Jičín has eight localized Europe-wide discovery destinations and sitemap entries', async () => {
  for (const lang of locales) {
    assert.equal(relations.relations['cz-jicin'][lang].length, 8, lang + ' must have exactly eight destinations')
    const html = await destinationDiscoveryHtml(lang, 'cz-jicin')
    assert.ok(html.includes('Pokračujte v objevování Evropy') || lang !== 'cs')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, lang)
  }
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const lang of locales) assert.ok(sitemap.includes('https://europe-explorer.org/' + lang + '/places/czechia/jicin'))
})

test('Jičín passes the shared SSR destination contract in all seven locales', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      locale,
      slug: '/places/czechia/jicin',
      name: 'Jičín',
      lat: '50.4368836',
      lon: '15.3516667'
    })
    assert.deepEqual(failures, [], locale + ': ' + failures.join(', '))
    for (const alternate of locales) assert.ok(html.includes('hreflang="' + alternate + '"'), locale + ': missing ' + alternate)
  }
})
