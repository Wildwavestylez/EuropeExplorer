import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/austria/pyramidenkogel.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const destination = registry.destinations.find(item => item.id === 'at-pyramidenkogel')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const photo = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Keutschach_am_See_-_Aussichtsturm_Pyramidenkogel_%28b%29.JPG/3840px-Keutschach_am_See_-_Aussichtsturm_Pyramidenkogel_%28b%29.JPG'

test('Pyramidenkogel is a standalone seven-language landmark destination', async () => {
  assert.ok(destination)
  assert.equal(destination.type, 'landmark')
  assert.equal(destination.discovery_scope, 'local_cluster')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.local_discovery_mode, undefined)
  assert.equal(destination.local_discovery_group, undefined)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.deepEqual(destination.coordinates, { lat: 46.609010, lon: 14.144940 })
  assert.equal(destination.route, '/places/austria/pyramidenkogel')
  assert.deepEqual(destination.supported_languages, locales)

  for (const lang of locales) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, lang)
    const html = await response.text()
    assert.ok(html.includes('/' + lang + destination.route), 'localized canonical route is present for ' + lang)
    assert.ok(html.includes('hreflang="' + lang + '"'), 'localized hreflang is present for ' + lang)
    assert.ok(html.includes(photo), 'verified tower hero photo is present for ' + lang)
    assert.ok(html.includes('C.Stadler/Bwag'), 'photographer is credited for ' + lang)
    assert.ok(html.includes('CC BY-SA 4.0'), 'image license is credited for ' + lang)
    assert.ok(html.includes('creativecommons.org/licenses/by-sa/4.0/'), 'license link is present for ' + lang)
    assert.ok(html.includes('country=AT'), 'map deep link targets Austria for ' + lang)
    assert.ok(html.includes('lat=46.609010') && html.includes('lon=14.144940') && html.includes('zoom=15'), 'map deep link focuses the tower for ' + lang)
    assert.ok(html.includes('100'), 'tower height is present for ' + lang)
    const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p[^>]*>([\s\S]*?)<\/p>/)
    assert.ok(storyMatch, 'editorial story is rendered for ' + lang)
    const story = storyMatch[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, lang + ' story length is ' + story.length)
    assert.ok(sitemap.includes('https://europe-explorer.org/' + lang + destination.route), 'localized sitemap URL is present for ' + lang)
  }
})
