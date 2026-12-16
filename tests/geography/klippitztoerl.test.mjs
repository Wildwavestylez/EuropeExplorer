import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/austria/klippitztoerl.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const destination = registry.destinations.find(item => item.id === 'at-klippitztoerl')

test('Klippitztörl is a standalone mountain-pass destination across seven locales', async () => {
  assert.ok(destination)
  assert.equal(destination.type, 'natural_place')
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.created_from, 'SEO_SEQUENCE.md item 481')
  assert.deepEqual(destination.coordinates, { lat: 46.936697, lon: 14.674144 })
  assert.equal(destination.coordinates.zoom, undefined, 'map zoom belongs to the page deep link, not registry coordinates')
  assert.equal(destination.route, '/places/austria/klippitztoerl')
  assert.deepEqual(destination.supported_languages, locales)

  for (const lang of locales) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, lang)
    const html = await response.text()
    assert.ok(html.includes('Klippitzt%C3%B6rl_Passh%C3%B6he'), 'the verified pass photograph is present for ' + lang)
    assert.ok(html.includes('Naturpuur'), 'the photographer is credited for ' + lang)
    assert.ok(html.includes('CC BY-SA 4.0'), 'the image license is credited for ' + lang)
    assert.ok(html.includes('46.936697'), 'the map deep link uses the pass latitude for ' + lang)
    assert.ok(html.includes('14.674144'), 'the map deep link uses the pass longitude for ' + lang)
    assert.ok(html.includes('zoom=14'), 'the map deep link uses the pass overview zoom for ' + lang)
    assert.ok(html.includes('1 818') || html.includes('1,818') || html.includes('1.818'), 'the nearby Hohenwart elevation is localized for ' + lang)
  }
})
