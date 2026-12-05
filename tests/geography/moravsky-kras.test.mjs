import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/moravsky-kras.js'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Moravian Karst is registered as a natural region and destination', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-moravian-karst')
  assert.ok(destination)
  assert.equal(destination.route, '/places/czechia/moravsky-kras')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.deepEqual(destination.supported_languages, locales)
  assert.deepEqual(destination.coordinates, { lat: 49.3636, lon: 16.7089 })
  const region = regions.regions.find(item => item.id === 'cz-moravian-karst')
  assert.ok(region)
  assert.equal(region.type, 'natural')
  assert.equal(region.route, destination.route)
})

test('Moravian Karst renders localized SEO routes and a regional map link', async () => {
  for (const lang of locales) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, `unexpected status for ${lang}`)
    const html = await response.text()
    assert.match(html, new RegExp(`<html lang="${lang}"`))
    assert.match(html, /rel="canonical"/)
    assert.match(html, new RegExp(`hreflang="${lang}" href="https:\\/\\/europe-explorer\\.org\\/${lang}\\/places\\/czechia\\/moravsky-kras"`))
    assert.match(html, /view=map/)
    assert.match(html, /49\.3636/)
    assert.match(html, /Macocha|Macocha/)
    assert.match(html, /Punkva/)
    assert.match(html, /Wikimedia Commons/)
    assert.match(html, /CC BY 3\.0/)
  }
})

test('Moravian Karst rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})

test('Moravian Karst is connected to Blansko through regional discovery', () => {
  const region = regions.regions.find(item => item.id === 'cz-moravian-karst')
  assert.ok(region.destination_ids.includes('cz-blansko'))
})
