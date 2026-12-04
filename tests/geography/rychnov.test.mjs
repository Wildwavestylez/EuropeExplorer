import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/rychnov-nad-kneznou.js'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Rychnov nad Kněžnou renders a localized, credited destination page in all seven locales', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + locale + '"'), locale + ': document language')
    assert.ok(html.includes('hreflang="nl"'), locale + ': language alternates')
    assert.ok(html.includes('class="map-support"'), locale + ': map support')
    assert.ok(html.includes('class="cta"'), locale + ': primary map CTA')
    assert.ok(html.includes('view=map&country=CZ&lat=50.16617&lon=16.27537&zoom=16&lang=' + locale), locale + ': map focus')
    assert.ok(html.includes('Photo: Tommick'), locale + ': photo attribution')
    assert.ok(html.includes('CC BY-SA 3.0'), locale + ': image license')
    assert.ok(html.includes('class="story"'), locale + ': editorial story')
    assert.ok(html.includes('class="fact"'), locale + ': destination fact')
  }
})

test('Rychnov is registered, included in the sitemap and the global nearest-eight network', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-rychnov-nad-kneznou')
  assert.ok(destination)
  assert.equal(destination.route, '/places/czechia/rychnov-nad-kneznou')
  assert.deepEqual(destination.coordinates, { lat: 50.166172, lon: 16.275369 })
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.equal(relations.source_registry_version, registry.registry_version)
  assert.equal(relations.destination_count, Object.keys(relations.relations).length)
  for (const locale of locales) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/rychnov-nad-kneznou'), locale + ': sitemap')
    assert.equal(relations.relations['cz-rychnov-nad-kneznou'][locale].length, 8, locale + ': exactly eight nearest')
  }
})
