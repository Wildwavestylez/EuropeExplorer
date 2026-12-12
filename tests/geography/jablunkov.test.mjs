import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/jablunkov.js'
import { onRequestGet as regionGet } from '../../functions/[lang]/places/czechia/north-moravia-silesia.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const photo = 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Jablunkov-square2.jpg'
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Jablunkov renders seven localized city pages with verified editorial and map data', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('view=map&country=CZ&lat=49.576883&lon=18.764517&zoom=16&lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes('"latitude":49.576883,"longitude":18.764517'), locale + ': structured coordinates')
    assert.ok(html.includes('href="/' + locale + '/places/czechia/north-moravia-silesia"'), locale + ': regional breadcrumb')
    assert.ok(html.includes(photo), locale + ': Commons hero photograph')
    assert.ok(html.includes('Hugo') && html.includes('Public domain'), locale + ': photo attribution and licence')
    assert.ok(html.includes('hreflang="x-default"'), locale + ': language alternates')
    assert.ok(html.includes('<span aria-current="page">Jablunkov</span>'), locale + ': breadcrumb identity')
    assert.ok(html.includes('property="og:image:type" content="image/jpeg"'), locale + ': Open Graph image type')
    const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
    assert.ok(storyMatch, locale + ': editorial story')
    const story = storyMatch[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ': story length ' + story.length)
    assert.ok(html.includes('id="destination-discovery"'), locale + ': Europe-wide discovery section')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ': exactly eight nearest destinations')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/jablunkov'), locale + ': sitemap entry')
    const regionalResponse = await regionGet({ params: { lang: locale } })
    assert.equal(regionalResponse.status, 200, locale + ': regional hub')
    const regionalHtml = await regionalResponse.text()
    assert.ok(regionalHtml.includes('href="/' + locale + '/places/czechia/jablunkov"'), locale + ': regional hub includes Jablunkov')
  }
})

test('Jablunkov is registered as an independent city, without a generated parent page', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-jablunkov')
  const region = regions.regions.find(item => item.id === 'cz-north-moravia-silesia')
  assert.ok(destination)
  assert.equal(destination.type, 'city')
  assert.equal(destination.route, '/places/czechia/jablunkov')
  assert.deepEqual(destination.coordinates, { lat: 49.576883, lon: 18.764517 })
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.ok(region.destination_ids.includes('cz-jablunkov'))
  for (const locale of locales) assert.ok(destination.supported_languages.includes(locale))
})

test('Jablunkov rejects unsupported locales', async () => {
  assert.equal((await onRequestGet({ params: { lang: 'pl' } })).status, 404)
})
