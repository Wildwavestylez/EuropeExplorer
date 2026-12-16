import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/austria/geopark-karnische-alpen.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const destination = registry.destinations.find(item => item.id === 'at-geopark-karnische-alpen')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const photo = 'https://upload.wikimedia.org/wikipedia/commons/4/46/Zollnersee.jpg'

test('Carnic Alps Geopark is a standalone seven-language natural destination', async () => {
  assert.ok(destination)
  assert.equal(destination.type, 'natural_place')
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.deepEqual(destination.coordinates, { lat: 46.662504, lon: 13.079027 })
  assert.equal(destination.route, '/places/austria/geopark-karnische-alpen')
  assert.deepEqual(destination.supported_languages, locales)

  for (const lang of locales) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, lang)
    const html = await response.text()
    assert.ok(html.includes('/' + lang + destination.route), 'localized canonical route is present for ' + lang)
    assert.ok(html.includes(photo), 'verified Zollnersee hero photo is present for ' + lang)
    assert.ok(html.includes('GeKo15 (Gerald Köstl)'), 'photographer is credited for ' + lang)
    assert.ok(html.includes('CC BY-SA 3.0 AT'), 'image license is credited for ' + lang)
    assert.ok(html.includes('creativecommons.org/licenses/by-sa/3.0/at/'), 'license link is present for ' + lang)
    assert.ok(html.includes('country=AT'), 'map deep link targets Austria for ' + lang)
    assert.ok(html.includes('lat=46.662504') && html.includes('lon=13.079027') && html.includes('zoom=9'), 'map deep link focuses the geopark visitor centre for ' + lang)
    assert.ok(html.includes('Periadriatic') || html.includes('periadriat'), 'distinctive geological content is present for ' + lang)
    const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p[^>]*>([\s\S]*?)<\/p>/)
    assert.ok(storyMatch, 'editorial story is rendered for ' + lang)
    const story = storyMatch[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, lang + ' story length is ' + story.length)
    assert.ok(sitemap.includes('https://europe-explorer.org/' + lang + destination.route), 'localized sitemap URL is present for ' + lang)
  }
})
