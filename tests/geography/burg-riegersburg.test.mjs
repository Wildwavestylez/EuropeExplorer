import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/austria/burg-riegersburg.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const route = '/places/austria/burg-riegersburg'
const destination = registry.destinations.find(item => item.id === 'at-burg-riegersburg')

test('Burg Riegersburg is a standalone global landmark, not an artificial town child', () => {
  assert.ok(destination)
  assert.equal(destination.type, 'landmark')
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.route, route)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.deepEqual(destination.coordinates, { lat: 47.006451, lon: 15.93327 })
  assert.deepEqual(destination.supported_languages, locales)
})

test('Burg Riegersburg renders complete localized SSR pages in all seven languages', async () => {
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
    assert.match(html, /lat=47\.006451/, lang + ' map latitude')
    assert.match(html, /lon=15\.933270/, lang + ' map longitude')
    assert.match(html, /zoom=17/, lang + ' map zoom')
    assert.match(html, /1280px_Burg_Riegersburg\.jpg/, lang + ' hero photo asset')
    assert.match(html, /Haeferl/, lang + ' photo author')
    assert.match(html, /CC BY-SA 4\.0/, lang + ' photo license')
    assert.match(html, /application\/ld\+json/, lang + ' structured data')
    assert.ok(html.includes('/' + lang + '/places/austria/steiermark'), lang + ' Styria breadcrumb')
    assert.ok(!html.includes('/' + lang + '/places/austria/riegersburg'), lang + ' no invented town parent route')
    const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p[^>]*>([\s\S]*?)<\/p>/)
    assert.ok(storyMatch, lang + ' editorial story')
    const story = storyMatch[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, lang + ' story length is ' + story.length)
  }
})

test('all seven localized Riegersburg routes are present in the sitemap', () => {
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const lang of locales) assert.ok(sitemap.includes('https://europe-explorer.org/' + lang + route), lang + ' sitemap URL')
})

test('unsupported locales return 404', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
