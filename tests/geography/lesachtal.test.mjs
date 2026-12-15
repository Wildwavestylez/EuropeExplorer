import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/austria/lesachtal.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const destination = registry.destinations.find(item => item.id === 'at-lesachtal')

test('Lesachtal is a standalone global destination across seven locales', async () => {
  assert.ok(destination)
  assert.equal(destination.type, 'city')
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.created_from, 'SEO_SEQUENCE.md item 440; seven-language city landing page')
  assert.deepEqual(destination.coordinates, { lat: 46.6925, lon: 12.8161 })
  assert.equal(destination.route, '/places/austria/lesachtal')
  assert.deepEqual(destination.supported_languages, locales)

  for (const lang of locales) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, lang)
    const html = await response.text()
    assert.ok(html.includes('/' + lang + '/places/austria/lesachtal'), lang + ' localized canonical route')
    assert.ok(html.includes('Gesamtansicht_Lesachtal_mit_StLorenzen-Klebas-Liesing.jpg'), lang + ' representative valley photograph')
    assert.ok(html.includes('Trichterlilie'), lang + ' photo author')
    assert.ok(html.includes('CC BY-SA 4.0'), lang + ' photo license')
    assert.ok(html.includes('country=AT'), lang + ' Austria map deep link')
    assert.ok(html.includes('lat=46.6925') && html.includes('lon=12.8161') && html.includes('zoom=11'), lang + ' map framing')
    assert.ok(html.toLowerCase().includes('unesco'), lang + ' UNESCO breadmaking heritage')
    const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p[^>]*>([\s\S]*?)<\/p>/)
    assert.ok(storyMatch, lang + ' editorial story is rendered')
    const story = storyMatch[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, lang + ' story length is ' + story.length)
  }
})

// CI retrigger: keep the Lesachtal contract covered while rerunning branch validation.
