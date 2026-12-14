import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { onRequestGet } from '../../functions/[lang]/places/austria/gross-enzersdorf.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const id = 'at-gross-enzersdorf'
const slug = '/places/austria/gross-enzersdorf'
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations/at-gross-enzersdorf.json', import.meta.url), 'utf8'))
const photos = JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

function story(html) {
  const sectionStart = html.indexOf('<section class="story"')
  const paragraphStart = html.indexOf('<p class="story-text">', sectionStart) + '<p class="story-text">'.length
  const paragraphEnd = html.indexOf('</p>', paragraphStart)
  assert.ok(sectionStart >= 0 && paragraphStart >= 0 && paragraphEnd > paragraphStart, 'editorial story must be rendered')
  return html.slice(paragraphStart, paragraphEnd).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Groß-Enzersdorf is registered as an independent seven-language Austrian city', () => {
  const destination = registry.destinations.find(item => item.id === id)
  assert.ok(destination)
  assert.equal(destination.type, 'city')
  assert.equal(destination.route, slug)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.deepEqual(destination.supported_languages, locales)
  assert.deepEqual(destination.coordinates, { lat: 48.29664, lon: 16.55707 })
})

test('Groß-Enzersdorf has localized SSR content, map framing and editorial stories in all seven locales', async () => {
  for (const locale of locales) {
    const html = await (await onRequestGet({ params: { lang: locale } })).text()
    const length = story(html).length
    assert.ok(length >= 700 && length <= 800, locale + ': story length ' + length)
    assert.ok(html.includes('lat=48.202500&amp;lon=16.550556&amp;zoom=16'), locale + ': historic-centre map framing')
    assert.ok(html.includes('hreflang="' + locale + '"'), locale + ': localized alternate route')
    assert.ok(html.includes('class="map-support"'), locale + ': map support copy')
    assert.ok(html.includes('class="eyebrow"'), locale + ': visible breadcrumb')
    assert.ok(html.includes('rel="canonical"'), locale + ': canonical URL')
  }
})

test('Groß-Enzersdorf hero photograph has reusable attribution and destination metadata', async () => {
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(html.includes('Groß-Enzersdorf_-_Kirche_%282%29.JPG'))
  assert.ok(html.includes('Photo: Clemens Mosch'))
  assert.ok(html.includes('CC BY-SA 4.0'))
  assert.ok(html.includes('width="4000" height="3000"'))
  assert.ok(photos.photos[id])
  assert.equal(photos.photos[id].filePage, 'https://commons.wikimedia.org/wiki/File:Groß-Enzersdorf_-_Kirche_(2).JPG')
  assert.equal(photos.photos[id].author, 'Clemens Mosch')
  assert.equal(photos.photos[id].license, 'CC BY-SA 4.0')
  assert.equal(photos.photos[id].licenseUrl, 'https://creativecommons.org/licenses/by-sa/4.0/')
})

test('Groß-Enzersdorf has eight generated nearest destinations and seven sitemap routes', () => {
  assert.equal(relations.destination_id, id)
  for (const locale of locales) {
    assert.equal(relations.locales[locale].length, 8, locale + ': exactly eight nearest destinations')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale + ': sitemap entry')
  }
})
