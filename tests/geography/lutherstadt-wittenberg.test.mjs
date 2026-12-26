import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { onRequestGet } from '../../seo-pages/places/germany/lutherstadt-wittenberg.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const readJson = file => JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8'))
const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const id = 'de-lutherstadt-wittenberg'
const route = '/places/germany/lutherstadt-wittenberg'

test('Lutherstadt Wittenberg has a complete seven-language public registration', () => {
  const registry = readJson('data/geography/registry.json')
  const destination = registry.destinations.find(item => item.id === id)
  assert.ok(destination)
  assert.equal(destination.name, 'Lutherstadt Wittenberg')
  assert.equal(destination.route, route)
  assert.equal(destination.record_status, 'active')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.source_file, 'seo-pages/places/germany/lutherstadt-wittenberg.js')
  assert.deepEqual(destination.coordinates, { lat: 51.8666, lon: 12.6391 })
  assert.deepEqual(destination.supported_languages, locales)
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
})

test('localized Wittenberg landing pages render their own city, photo, SEO and map CTA', async () => {
  for (const lang of locales) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, lang)
    const html = await response.text()
    assert.match(html, /Lutherstadt Wittenberg/)
    assert.match(html, /Martin Luther|Martín Lutero|Martín Luther|Maarten Luther|Martin Lutero|Martin Luther/i)
    assert.match(html, /Schlosskirche_Lutherstadt_Wittenberg_01\.jpg/)
    assert.match(html, /CC BY-SA 4\.0/)
    assert.match(html, /rel="canonical"/)
    assert.match(html, /application\/ld\+json/)
    assert.match(html, /view=map/)
    assert.match(html, /lat=51\.8666/)
    assert.match(html, /lon=12\.6391/)
    assert.match(html, /zoom=16/)
    assert.match(html, new RegExp('hreflang="' + lang + '"'))
  }
})

test('Wittenberg is present in generated relations, SEO map and localized sitemap', () => {
  const relations = readJson('data/geography/relations/' + id + '.json')
  assert.equal(relations.destination_id, id)
  for (const lang of locales) {
    assert.ok(Array.isArray(relations.locales[lang]), lang)
    assert.equal(relations.locales[lang].length, 8, lang)
  }
  const sitemap = fs.readFileSync(path.join(ROOT, 'public/sitemap.xml'), 'utf8')
  for (const lang of locales) assert.ok(sitemap.includes('/' + lang + route), lang)
  const seoManifest = readJson('public/data/seo-map/manifest.json')
  const registry = readJson('data/geography/registry.json')
  assert.equal(seoManifest.source_registry_version, registry.registry_version)
  assert.ok(seoManifest.destination_count > 0)
})
