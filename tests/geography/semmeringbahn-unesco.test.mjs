import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import photos from '../../data/geography/destination-photos.json' assert { type: 'json' }
import relationShard from '../../data/geography/relations/at-semmeringbahn-unesco.json' assert { type: 'json' }
import { getDestinationRelations, setRelationAssets } from '../../functions/_lib/relations-loader.js'

setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { headers: { 'content-type': 'application/json' } }) })
import { onRequestGet } from '../../functions/[lang]/places/austria/semmeringbahn-unesco.js'

// The generated relation shard is produced by the pre-test geography sync step.
const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const id = 'at-semmeringbahn-unesco'
const slug = '/places/austria/semmeringbahn-unesco'
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Semmering Railway is an independent global UNESCO landmark', () => {
  const destination = registry.destinations.find(item => item.id === id)
  assert.ok(destination)
  assert.equal(destination.type, 'landmark')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.route, slug)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.created_from, 'SEO_SEQUENCE.md item 337')
  assert.deepEqual(destination.coordinates, { lat: 47.648778, lon: 15.827972 })
  assert.deepEqual(destination.supported_languages, locales)
})

test('Semmering Railway has eight global nearest destinations and seven sitemap routes', async () => {
  const relations = await getDestinationRelations(id)
  for (const locale of locales) {
    assert.equal(relations?.[locale]?.length, 8, locale + ': exactly eight nearest destinations')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale + ': sitemap entry')
  }
})

test('Semmering Railway renders seven localized SSR pages with verified image and map framing', async () => {
  assert.ok(photos.photos[id])
  assert.equal(photos.photos[id].author, 'C.Stadler/Bwag')
  assert.equal(photos.photos[id].license, 'CC BY-SA 4.0')
  assert.equal(photos.photos[id].filePage, 'https://commons.wikimedia.org/wiki/File:Breitenstein_-_Semmeringbahn,_Viadukt_Kalte_Rinne.JPG')
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.match(html, /Kalte[- ]Rinne/)
    assert.match(html, /1848/)
    assert.match(html, /1854/)
    assert.match(html, /UNESCO/)
    assert.match(html, /C\.Stadler\/Bwag/)
    assert.match(html, /CC BY-SA 4\.0/)
    assert.match(html, /lat=47\.657130&amp;lon=15\.805550&amp;zoom=14/)
    assert.match(html, /hreflang="nl"/)
    assert.match(html, /application\/ld\+json/)
    const story = html.match(/<p class="story-text">([\s\S]*?)<\/p>/)?.[1] || ''
    assert.ok(story.length >= 700 && story.length <= 800, locale + ': story length ' + story.length)
  }
})
