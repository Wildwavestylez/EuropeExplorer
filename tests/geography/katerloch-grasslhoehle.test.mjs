import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/austria/katerloch-grasslhoehle.js'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'

const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const regions = readJson('../../data/geography/regions.json')
const relations = readJson('../../data/geography/relations/at-katerloch-grasslhoehle.json')
const languages = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

setRelationAssets({
  fetch: async () => new Response(JSON.stringify(relations), {
    status: 200,
    headers: { 'content-type': 'application/json' }
  })
})

test('Katerloch and Grasslhöhle are registered as one global Styrian natural destination', () => {
  const destination = registry.destinations.find(item => item.id === 'at-katerloch-grasslhoehle')
  assert.ok(destination)
  assert.equal(destination.name, 'Katerloch a Grasslhöhle')
  assert.equal(destination.type, 'natural_place')
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.route, '/places/austria/katerloch-grasslhoehle')
  assert.deepEqual(destination.coordinates, { lat: 47.249108, lon: 15.550264 })
  assert.deepEqual(destination.supported_languages, languages)

  const region = regions.regions.find(item => item.id === 'at-steiermark')
  assert.ok(region)
  assert.ok(region.destination_ids.includes(destination.id))
  for (const locale of languages) assert.equal(relations.locales[locale].length, 8, locale + ': global nearest eight')
})

test('the combined cave destination renders seven localized pages with map, photo and discovery links', async () => {
  for (const lang of languages) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, lang)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + lang + '">'), lang + ': document language')
    assert.ok(html.includes('rel="canonical" href="https://europe-explorer.org/' + lang + '/places/austria/katerloch-grasslhoehle"'), lang + ': canonical')
    assert.ok(html.includes('hreflang="x-default"'), lang + ': x-default alternate')
    assert.ok(html.includes('Katerloch.JPG'), lang + ': hero photograph')
    assert.ok(html.includes('Koch Werner Klaus'), lang + ': photo author')
    assert.ok(html.includes('CC BY-SA 3.0'), lang + ': photo license')
    assert.ok(html.includes('https://www.katerloch.at/en/'), lang + ': Katerloch official link')
    assert.ok(html.includes('https://www.grasslhoehle.at/'), lang + ': Grasslhöhle official link')
    assert.ok(html.includes('https://www.tourismus-weiz.at/natur-aktiv/wandern-laufen/wandern/naaser-hoehlenweg/'), lang + ': connecting trail link')
    assert.ok(html.includes('"@type":"TouristAttraction"'), lang + ': structured destination data')
    assert.ok(html.includes('country=AT&amp;lat=47.249108&amp;lon=15.550264&amp;zoom=15'), lang + ': map focuses between both caves')
    assert.ok(html.includes('id="destination-discovery"'), lang + ': global discovery section')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, lang + ': exactly eight nearest destinations')

    const storyStart = html.indexOf('<p class="story-text">')
    const storyEnd = html.indexOf('</p>', storyStart)
    assert.ok(storyStart >= 0 && storyEnd > storyStart, lang + ': editorial story')
    const story = html.slice(storyStart + '<p class="story-text">'.length, storyEnd)
      .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
      .replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, lang + ': story length ' + story.length)
    assert.equal((html.match(/class="cta"/g) || []).length, 1, lang + ': one primary map CTA')
  }
})

test('unsupported locales return 404', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
