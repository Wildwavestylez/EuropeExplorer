import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import regions from '../../data/geography/regions.json' with { type: 'json' }
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/austria/gerlitzen-alpe.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const id = 'at-gerlitzen-alpe'
const slug = '/places/austria/gerlitzen-alpe'
const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const names = {"cs":"Gerlitzen Alpe","de":"Gerlitzen Alpe","en":"Gerlitzen Alpe","es":"Monte Gerlitzen","fr":"Mont Gerlitzen","it":"Monte Gerlitzen","nl":"Gerlitzen Alpe"}
const destination = registry.destinations.find(item => item.id === id)
const region = regions.regions.find(item => item.id === 'at-kaernten')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Gerlitzen Alpe is a standalone global mountain destination across seven locales', async () => {
  assert.ok(destination)
  assert.equal(destination.name, 'Gerlitzen Alpe')
  assert.equal(destination.type, 'natural_place')
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.created_from, 'SEO_SEQUENCE.md item 465')
  assert.deepEqual(destination.coordinates, { lat: 46.69476, lon: 13.91433 })
  assert.equal(destination.route, slug)
  assert.deepEqual(destination.supported_languages, locales)
  assert.ok(region.destination_ids.includes(id))
  assert.deepEqual(locales, SUPPORTED_DESTINATION_LOCALES)
  for (const lang of locales) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, lang)
    const html = await response.text()
    assert.ok(html.includes('<h1>' + names[lang] + '</h1>'), lang + ': localized H1')
    assert.ok(html.includes('Blick_von_der_Gerlitzen'), lang + ': verified summit panorama')
    assert.ok(html.includes('Naturpuur'), lang + ': photographer attribution')
    assert.ok(html.includes('CC BY 4.0'), lang + ': image license')
    assert.ok(html.includes('lat=46.69476') && html.includes('lon=13.91433') && html.includes('zoom=13'), lang + ': summit map deep link')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + lang + slug), lang + ': sitemap URL')
    assert.deepEqual(inspectDestinationHtml(html, { locale:lang, slug, name:'Gerlitzen Alpe', lat:'46.69476', lon:'13.91433', entityType:'Landform', storyMinLength:700, storyMaxLength:800 }), [], lang + ': shared destination page contract')
  }
})
