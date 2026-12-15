import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/austria/neusiedl-am-see.js'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const regions = readJson('../../data/geography/regions.json')
const languages = SUPPORTED_DESTINATION_LOCALES
const relationLocales = Object.fromEntries(languages.map(locale => [locale, []]))

setRelationAssets({
  fetch: async () => new Response(JSON.stringify({
    destination_id: 'at-neusiedl-am-see',
    locales: relationLocales
  }), { status: 200, headers: { 'content-type': 'application/json' } })
})

test('Neusiedl am See is registered as a global Burgenland city', () => {
  const destination = registry.destinations.find(item => item.id === 'at-neusiedl-am-see')
  assert.ok(destination)
  assert.equal(destination.name, 'Neusiedl am See')
  assert.equal(destination.type, 'city')
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.route, '/places/austria/neusiedl-am-see')
  assert.equal(destination.source_file, 'functions/[lang]/places/austria/neusiedl-am-see.js')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.deepEqual(destination.coordinates, { lat: 47.9491367, lon: 16.8419371 })
  assert.deepEqual(destination.supported_languages, languages)
  const region = regions.regions.find(item => item.id === 'at-burgenland')
  assert.ok(region)
  assert.ok(region.destination_ids.includes(destination.id))
})

test('Neusiedl am See passes the shared destination contract in all seven locales', async () => {
  for (const locale of languages) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      locale,
      slug: '/places/austria/neusiedl-am-see',
      name: 'Neusiedl am See',
      lat: '47.9491367',
      lon: '16.8419371',
      mapLat: '47.950200',
      mapLon: '16.841300',
      entityType: 'City'
    })
    assert.deepEqual(failures, [], locale + ': ' + failures.join(', '))
    assert.ok(html.includes('Neusiedl_am_See,_Ausztria_-_panoramio.jpg'), locale + ': Tabor hero image')
    assert.ok(html.includes('SamuT') && html.includes('CC BY 3.0'), locale + ': image attribution')
    assert.ok(html.includes('/' + locale + '/places/austria/burgenland'), locale + ': Burgenland breadcrumb')
    assert.ok(html.includes('zoom=16&amp;lang=' + locale), locale + ': city-centre map zoom')
    for (const alternate of languages) assert.ok(html.includes('hreflang="' + alternate + '"'), locale + ': hreflang ' + alternate)
    const storyStart = html.indexOf('<section class="story"')
    const paragraphTagStart = html.indexOf('<p', storyStart)
    const paragraphStart = html.indexOf('>', paragraphTagStart) + 1
    const paragraphEnd = html.indexOf('</p>', paragraphStart)
    assert.ok(storyStart >= 0 && paragraphTagStart >= 0 && paragraphStart > paragraphTagStart && paragraphEnd > paragraphStart, locale + ': editorial story')
    const story = html.slice(paragraphStart, paragraphEnd)
      .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ': story length ' + story.length)
  }
})
