import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../seo-pages/places/switzerland/caumasee-flims.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const route = '/places/switzerland/caumasee-flims'
const destination = registry.destinations.find(item => item.id === 'ch-caumasee-flims')

test('Caumasee and Flims renders the seven-language natural destination contract', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, {
      locale, slug: route, name: locale === 'cs' ? 'Caumasee a Flims' : locale === 'de' ? 'Caumasee und Flims' : locale === 'en' ? 'Caumasee and Flims' : locale === 'es' ? 'Caumasee y Flims' : locale === 'fr' ? 'Caumasee et Flims' : locale === 'it' ? 'Caumasee e Flims' : 'Caumasee en Flims',
      lat: '46.820521', lon: '9.295508', mapLat: '46.820521', mapLon: '9.295508', entityType: 'Place'
    }), [], locale + ': shared destination page contract')
    assert.ok(html.includes('Sabrina Schreiber'), locale + ': photo author')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ': photo license')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), locale + ': license URL')
    assert.ok(html.includes('id="destination-discovery"'), locale + ': global nearest-eight discovery')
    assert.ok(html.includes('Caumasee') && html.includes('Flims'), locale + ': destination identity')
    const storySection = html.indexOf('<section class="story"')
    const headingEnd = html.indexOf('</h2>', storySection)
    const paragraphStart = html.indexOf('<p>', headingEnd)
    const paragraphEnd = html.indexOf('</p>', paragraphStart)
    assert.ok(storySection >= 0 && headingEnd >= 0 && paragraphStart >= 0 && paragraphEnd > paragraphStart, locale + ': editorial story')
    const storyLength = html.slice(paragraphStart + 3, paragraphEnd).length
    assert.ok(storyLength >= 700 && storyLength <= 800, locale + ': story length is ' + storyLength)
    assert.ok(html.includes('view=map') && html.includes('country=CH'), locale + ': map deep link')
  }
})

test('Caumasee and Flims is a standalone global natural destination in registry and sitemap', () => {
  assert.ok(destination)
  assert.equal(destination.name, 'Caumasee and Flims')
  assert.equal(destination.type, 'natural_place')
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.route, route)
  assert.equal(destination.source_file, 'seo-pages/places/switzerland/caumasee-flims.js')
  assert.deepEqual(destination.coordinates, { lat: 46.820521, lon: 9.295508 })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + route), locale + ': sitemap entry')
  }
})

test('Caumasee and Flims rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
