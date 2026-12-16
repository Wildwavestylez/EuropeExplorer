import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/austria/tscheppaschlucht.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const destination = registry.destinations.find(item => item.id === 'at-tscheppaschlucht')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const photo = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Tscheppaschlucht_Loiblbach_gorge_12072008_51.jpg/3840px-Tscheppaschlucht_Loiblbach_gorge_12072008_51.jpg'

test('Tscheppaschlucht is a standalone seven-language natural destination', async () => {
  assert.ok(destination)
  assert.equal(destination.type, 'natural_place')
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.deepEqual(destination.coordinates, { lat: 46.4864, lon: 14.2722 })
  assert.equal(destination.route, '/places/austria/tscheppaschlucht')
  assert.deepEqual(destination.supported_languages, locales)

  for (const lang of locales) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, lang)
    const html = await response.text()
    assert.ok(html.includes('/' + lang + destination.route), 'localized canonical route is present for ' + lang)
    assert.ok(html.includes('application/ld+json') && html.includes('BreadcrumbList'), 'structured data is rendered for ' + lang)
    assert.ok(html.includes('hreflang="' + lang + '"'), 'localized hreflang is present for ' + lang)
    assert.ok(html.includes(photo), 'verified gorge hero photo is present for ' + lang)
    assert.ok(html.includes('Johann Jaritz'), 'photographer is credited for ' + lang)
    assert.ok(html.includes('CC BY-SA 3.0'), 'image license is credited for ' + lang)
    assert.ok(html.includes('creativecommons.org/licenses/by-sa/3.0/'), 'license link is present for ' + lang)
    assert.ok(html.includes('country=AT'), 'map deep link targets Austria for ' + lang)
    assert.ok(html.includes('lat=46.486400') && html.includes('lon=14.272200') && html.includes('zoom=14'), 'map deep link focuses the gorge for ' + lang)
    assert.ok(html.includes('26') && html.includes(lang === 'en' ? '4.4' : '4,4'), 'distinctive gorge facts are present for ' + lang)
    const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p[^>]*>([\s\S]*?)<\/p>/)
    assert.ok(storyMatch, 'editorial story is rendered for ' + lang)
    const story = storyMatch[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, lang + ' story length is ' + story.length)
    assert.ok(sitemap.includes('https://europe-explorer.org/' + lang + destination.route), 'localized sitemap URL is present for ' + lang)
  }
})
