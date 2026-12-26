import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { onRequestGet } from '../../seo-pages/places/germany/lutherstadt-eisleben.js'

const ROOT = new URL('../../', import.meta.url)
const readJson = file => JSON.parse(fs.readFileSync(new URL(file, ROOT), 'utf8'))
const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const id = 'de-lutherstadt-eisleben'
const route = '/places/germany/lutherstadt-eisleben'

test('Lutherstadt Eisleben has a complete seven-language global city registration', () => {
  const registry = readJson('data/geography/registry.json')
  const destination = registry.destinations.find(item => item.id === id)
  assert.ok(destination)
  assert.equal(destination.name, 'Lutherstadt Eisleben')
  assert.equal(destination.route, route)
  assert.equal(destination.source_file, 'seo-pages/places/germany/lutherstadt-eisleben.js')
  assert.deepEqual(destination.coordinates, { lat: 51.5282, lon: 11.5473 })
  assert.deepEqual(destination.supported_languages, locales)
  assert.equal(destination.record_status, 'active')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
})

test('localized Eisleben pages render destination-specific story, licensed photo, SEO and map CTA', async () => {
  for (const lang of locales) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, lang)
    const html = await response.text()
    assert.match(html, /<h1>Lutherstadt Eisleben<\/h1>/)
    assert.match(html, /Luther|Lutero|Luther/i)
    assert.match(html, /Lutherstadt%20Eisleben%20Marktplatz\.jpg/)
    assert.match(html, /CC BY-SA 2\.0 DE/)
    assert.match(html, /rel="canonical"/)
    assert.match(html, /application\/ld\+json/)
    assert.match(html, /view=map/)
    assert.match(html, /lat=51\.5282/)
    assert.match(html, /lon=11\.5473/)
    assert.match(html, /zoom=17/)
    assert.match(html, new RegExp('hreflang="' + lang + '"'))
    assert.doesNotMatch(html, /Sangerhausen|Wittenberg|Gräfenhainichen/)
  }
})

test('Eisleben stories follow the compact editorial length target in every locale', () => {
  const source = fs.readFileSync(new URL('seo-pages/places/germany/lutherstadt-eisleben.js', ROOT), 'utf8')
  const stories = [...source.matchAll(/"story": "([^"]*)"/g)].map(match => match[1])
  assert.equal(stories.length, 7)
  for (const story of stories) assert.ok(story.length >= 700 && story.length <= 800, story.length)
})

test('Eisleben is present in generated relations, photo index, source index, SEO map and localized sitemap', () => {
  const relations = readJson('data/geography/relations/' + id + '.json')
  assert.equal(relations.destination_id, id)
  for (const lang of locales) {
    assert.ok(Array.isArray(relations.locales[lang]), lang)
    assert.equal(relations.locales[lang].length, 8, lang)
  }
  const photos = readJson('data/geography/destination-photos.json')
  assert.ok(photos.destinations?.some(item => item.id === id) || photos[id], 'photo index contains destination')
  const registry = readJson('data/geography/registry.json')
  const spatial = readJson('data/geography/spatial/manifest.json')
  const sourceIndex = readJson('data/geography/spatial/source-index/manifest.json')
  assert.equal(spatial.source_registry_version, registry.registry_version)
  assert.equal(sourceIndex.source_registry_version, registry.registry_version)
  const seoManifest = readJson('public/data/seo-map/manifest.json')
  assert.equal(seoManifest.source_registry_version, registry.registry_version)
  const sitemap = fs.readFileSync(new URL('public/sitemap.xml', ROOT), 'utf8')
  for (const lang of locales) assert.ok(sitemap.includes('/' + lang + route), lang)
})
