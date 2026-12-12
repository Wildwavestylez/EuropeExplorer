import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/vrchlabi.js'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const relationShard = JSON.parse(readFileSync(new URL('../../data/geography/relations/cz-vrchlabi.json', import.meta.url), 'utf8'))
const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const id = 'cz-vrchlabi'

test('Vrchlabí is registered as an active seven-language city destination', () => {
  const place = registry.destinations.find(item => item.id === id)
  assert.ok(place)
  assert.equal(place.route, '/places/czechia/vrchlabi')
  assert.equal(place.publication_status, 'source_implemented')
  assert.equal(place.deployment_verified, false)
  assert.deepEqual(place.supported_languages, locales)
})

test('Vrchlabí renders localized SEO, map CTA, licensed castle image and editorial story', async () => {
  for (const lang of locales) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, lang)
    const html = await response.text()
    assert.match(html, new RegExp('<html lang="' + lang + '"'))
    assert.match(html, /rel="canonical"/)
    assert.match(html, new RegExp('hreflang="' + lang + '"'))
    assert.match(html, /property="og:image"/)
    assert.match(html, /view=map/)
    assert.match(html, /50\.62707/)
    assert.match(html, /Vrchlabí/)
    assert.match(html, /Wikimedia Commons/)
    assert.match(html, /CC BY-SA 4\.0/)
    assert.match(html, /aria-label="Breadcrumb"/)
    assert.match(html, /"@type":"BreadcrumbList"/)
    assert.match(html, /Keep exploring Europe|Pokračujte v objevování Evropy|Europa weiter entdecken|Sigue descubriendo Europa|Continuez à explorer l’Europe|Continua a esplorare l’Europa|Ontdek verder in Europa/)
    const story = html.match(/id="story-title"[^>]*>.*?<\/h2><p>(.*?)<\/p>/)
    assert.ok(story, 'editorial story missing for ' + lang)
    assert.ok(story[1].length >= 700 && story[1].length <= 800, 'story length ' + story[1].length + ' for ' + lang)
  }
})

test('Vrchlabí uses exactly eight generated nearest destinations in all locales', async () => {
  for (const lang of locales) {
    const links = relationShard.locales?.[lang] ?? []
    assert.equal(links.length, 8, lang)
    const response = await onRequestGet({ params: { lang } })
    const html = await response.text()
    assert.equal((html.match(/class="related-card"/g) || []).length, 8, lang)
    for (const item of links) assert.ok(html.includes('href="/' + lang + item.route + '"'), item.id + ' missing for ' + lang)
  }
})

test('Vrchlabí rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
