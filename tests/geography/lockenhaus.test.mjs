import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/austria/lockenhaus.js'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const regions = readJson('../../data/geography/regions.json')
const languages = SUPPORTED_DESTINATION_LOCALES
const relationLocales = Object.fromEntries(languages.map(locale => [locale, []]))

setRelationAssets({
  fetch: async () => new Response(JSON.stringify({
    destination_id: 'at-lockenhaus',
    locales: relationLocales
  }), { status: 200, headers: { 'content-type': 'application/json' } })
})

test('Lockenhaus is registered as an independent global Burgenland town', () => {
  const destination = registry.destinations.find(item => item.id === 'at-lockenhaus')
  assert.ok(destination)
  assert.equal(destination.name, 'Lockenhaus')
  assert.equal(destination.type, 'city')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.route, '/places/austria/lockenhaus')
  assert.equal(destination.source_file, 'functions/[lang]/places/austria/lockenhaus.js')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.deepEqual(destination.coordinates, { lat: 47.40753, lon: 16.41623 })
  assert.deepEqual(destination.supported_languages, languages)
  assert.ok(destination.aliases.includes('Léka'))
  const region = regions.regions.find(item => item.id === 'at-burgenland')
  assert.ok(region)
  assert.ok(region.destination_ids.includes(destination.id))
})

test('Lockenhaus passes the shared destination contract in all seven locales', async () => {
  const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/austria/lockenhaus')
  assert.ok(page, 'Lockenhaus is included in the shared page contract')
  for (const locale of languages) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, { locale, ...page })
    assert.deepEqual(failures, [], locale + ': ' + failures.join(', '))
    assert.ok(html.includes('Lockenhaus_-_Burg_%281%29.JPG'), locale + ': castle hero image')
    assert.ok(html.includes('C.Stadler/Bwag') && html.includes('CC BY-SA 4.0'), locale + ': verified image attribution')
    assert.ok(html.includes('/' + locale + '/places/austria/burgenland'), locale + ': Burgenland breadcrumb')
    assert.ok(html.includes('zoom=16&amp;lang=' + locale), locale + ': castle map zoom')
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
