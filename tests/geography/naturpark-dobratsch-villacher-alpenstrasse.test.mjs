import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import regions from '../../data/geography/regions.json' with { type: 'json' }
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/austria/naturpark-dobratsch-villacher-alpenstrasse.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const id = 'at-naturpark-dobratsch-villacher-alpenstrasse'
const slug = '/places/austria/naturpark-dobratsch-villacher-alpenstrasse'
const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const names = {"cs":"Naturpark Dobratsch a Villacher Alpenstraße","de":"Naturpark Dobratsch und Villacher Alpenstraße","en":"Dobratsch Nature Park and Villach Alpine Road","es":"Parque natural del Dobratsch y carretera alpina de Villach","fr":"Parc naturel du Dobratsch et route alpine de Villach","it":"Parco naturale del Dobratsch e strada alpina di Villach","nl":"Naturpark Dobratsch en Villacher Alpenstraße"}
const destination = registry.destinations.find(item => item.id === id)
const region = regions.regions.find(item => item.id === 'at-kaernten')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations/at-naturpark-dobratsch-villacher-alpenstrasse.json', import.meta.url), 'utf8'))
const photoIndex = JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json', import.meta.url), 'utf8'))

test('Dobratsch Nature Park and Villach Alpine Road are one standalone global destination across seven locales', async () => {
  assert.ok(destination)
  assert.equal(destination.name, 'Naturpark Dobratsch a Villacher Alpenstraße – společná destinace')
  assert.equal(destination.type, 'natural_place')
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.created_from, 'SEO_SEQUENCE.md item 466')
  assert.deepEqual(destination.coordinates, { lat: 46.59327, lon: 13.710724 })
  assert.equal(destination.route, slug)
  assert.deepEqual(destination.supported_languages, locales)
  assert.deepEqual(Object.keys(relations.locales).sort(), locales)
  for (const locale of locales) assert.equal(relations.locales[locale].length, 8, locale + ': eight nearest destinations')
  assert.equal(photoIndex.photos[id].author, 'Naturpuur')
  assert.ok(region.destination_ids.includes(id))
  assert.deepEqual(locales, SUPPORTED_DESTINATION_LOCALES)
  for (const lang of locales) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, lang)
    const html = await response.text()
    assert.ok(html.includes('<h1>' + names[lang] + '</h1>'), lang + ': localized H1')
    assert.ok(html.includes('Dobratsch_Naturpark_Villach'), lang + ': verified Dobratsch hero image')
    assert.ok(html.includes('Naturpuur'), lang + ': photographer attribution')
    assert.ok(html.includes('CC BY-SA 4.0'), lang + ': image license')
    assert.ok(html.includes('lat=46.59327') && html.includes('lon=13.710724') && html.includes('zoom=12'), lang + ': Rosstratte map deep link')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + lang + slug), lang + ': sitemap URL')
    assert.deepEqual(inspectDestinationHtml(html, { locale:lang, slug, name:names[lang], lat:'46.59327', lon:'13.710724', entityType:'TouristDestination', storyMinLength:700, storyMaxLength:800 }), [], lang + ': shared destination page contract')
  }
})
