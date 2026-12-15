import assert from 'node:assert/strict'
import test from 'node:test'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/austria/burg-forchtenstein.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const route = '/places/austria/burg-forchtenstein'
const destination = registry.destinations.find(item => item.id === 'at-burg-forchtenstein')

test('Burg Forchtenstein is a standalone global landmark, not a town child', () => {
  assert.ok(destination)
  assert.equal(destination.type, 'landmark')
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.local_discovery_mode, undefined)
  assert.equal(destination.local_discovery_group, undefined)
  assert.equal(destination.route, route)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.deepEqual(destination.coordinates, { lat: 47.709739, lon: 16.331689 })
  assert.deepEqual(destination.supported_languages, locales)
})

test('Burg Forchtenstein renders complete localized SSR pages in all seven languages', async () => {
  for (const lang of locales) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, lang)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + lang + '">'), lang + ' document language')
    assert.match(html, /<title>[^<]+<\/title>/, lang + ' title')
    assert.match(html, /<meta name="description" content="[^"]+"/, lang + ' description')
    assert.ok(html.includes('rel="canonical" href="https://europe-explorer.org/' + lang + route + '"'), lang + ' canonical')
    assert.equal((html.match(/<h1\b/g) || []).length, 1, lang + ' single H1')
    assert.match(html, /hreflang="x-default"/, lang + ' x-default')
    for (const locale of locales) assert.ok(html.includes('hreflang="' + locale + '"'), lang + ' hreflang ' + locale)
    assert.match(html, /view=map/, lang + ' map deep link')
    assert.match(html, /country=AT/, lang + ' map country')
    assert.match(html, /lat=47\.709739/, lang + ' map latitude')
    assert.match(html, /lon=16\.331689/, lang + ' map longitude')
    assert.match(html, /zoom=17/, lang + ' map zoom')
    assert.match(html, /Forchtenstein_-_Burg_Forchtenstein\.jpg/, lang + ' hero photo asset')
    assert.match(html, /Haeferl/, lang + ' photo author')
    assert.match(html, /CC BY-SA 3\.0 AT/, lang + ' photo license')
    assert.match(html, /application\/ld\+json/, lang + ' structured data')
    assert.ok(html.includes('/' + lang + '/places/austria/burgenland'), lang + ' Burgenland breadcrumb')
    assert.ok(!html.includes('/' + lang + '/places/austria/mattersburg'), lang + ' no Mattersburg parent link')
    assert.ok(!html.includes('/' + lang + '/places/austria/forchtenstein"'), lang + ' no municipality parent link')
    const story = html.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/)?.[1]
    assert.ok(story && story.length >= 700, lang + ' substantive editorial story')
  }
})

test('unsupported locales return 404', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
