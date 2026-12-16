import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/austria/saualpe.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const destination = registry.destinations.find(item => item.id === 'at-saualpe')

test('Saualpe is a standalone natural destination across seven locales', async () => {
  assert.ok(destination)
  assert.equal(destination.type, 'natural_place')
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.created_from, 'SEO_SEQUENCE.md item 482')
  assert.deepEqual(destination.coordinates, { lat: 46.86336, lon: 14.64287 })
  assert.equal(destination.route, '/places/austria/saualpe')
  assert.deepEqual(destination.supported_languages, locales)

  for (const lang of locales) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, lang)
    const html = await response.text()
    assert.ok(html.includes('LadingerSpitz_Gertrusk_Kienberg'), 'the verified Saualpe ridge photograph is present for ' + lang)
    assert.ok(html.includes('Niki.L'), 'the photographer is credited for ' + lang)
    assert.ok(html.includes('CC BY-SA 4.0'), 'the image license is credited for ' + lang)
    assert.ok(html.includes('46.863360'), 'the map deep link uses the Ladinger Spitz latitude for ' + lang)
    assert.ok(html.includes('14.642870'), 'the map deep link uses the Ladinger Spitz longitude for ' + lang)
    assert.ok(html.includes('zoom=13'), 'the map deep link uses the mountain overview zoom for ' + lang)
    assert.ok(html.includes('2 079') || html.includes('2,079') || html.includes('2.079'), 'the highest summit elevation is localized for ' + lang)
    const story = html.match(/<p class="story-text">([\s\S]*?)<\/p>/)?.[1]
    assert.ok(story, 'the editorial story is server-rendered for ' + lang)
    assert.ok(story.length >= 700 && story.length <= 800, 'the localized story is 700–800 characters for ' + lang + ': ' + story.length)
  }
})
