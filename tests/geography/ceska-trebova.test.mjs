import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/ceska-trebova.js'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations/cz-ceska-trebova.json', import.meta.url), 'utf8'))
const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Česká Třebová renders localized, credited destination content in all seven locales', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + locale + '"'), locale + ': document language')
    assert.ok(html.includes('hreflang="nl"'), locale + ': language alternates')
    assert.ok(html.includes('class="map-support"'), locale + ': map support')
    assert.ok(html.includes('class="cta"'), locale + ': primary map CTA')
    assert.ok(html.includes('view=map&country=CZ&lat=49.90182&lon=16.44765&zoom=16&lang=' + locale), locale + ': map focus')
    assert.ok(html.includes('Photo: VikyV'), locale + ': photo attribution')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ': image license')
    assert.ok(html.includes('class="story"'), locale + ': editorial story')
    assert.ok(html.includes('class="fact"'), locale + ': destination fact')
    assert.ok(html.includes('rel="canonical"'), locale + ': canonical')
  }
})

test('Česká Třebová is registered and all seven localized routes are in the sitemap', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-ceska-trebova')
  assert.ok(destination)
  assert.equal(destination.route, '/places/czechia/ceska-trebova')
  assert.deepEqual(destination.coordinates, { lat: 49.90182, lon: 16.44765 })
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.equal(relations.destination_id, 'cz-ceska-trebova')
  assert.deepEqual(Object.keys(relations.locales).sort(), locales.slice().sort())
  for (const locale of locales) {
    assert.equal(relations.locales[locale].length, 8, locale + ': eight nearest destinations')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/ceska-trebova'), locale + ': sitemap')
  }
})
