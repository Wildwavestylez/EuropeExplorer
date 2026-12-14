import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { onRequestGet } from '../../functions/[lang]/places/austria/bad-voeslau.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const id = 'at-bad-voeslau'
const slug = '/places/austria/bad-voeslau'
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations/at-bad-voeslau.json', import.meta.url), 'utf8'))
const photos = JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

function story(html) {
  const sectionStart = html.indexOf('<section class="story"')
  const paragraphStart = html.indexOf('<p class="story-text">', sectionStart) + '<p class="story-text">'.length
  const paragraphEnd = html.indexOf('</p>', paragraphStart)
  assert.ok(sectionStart >= 0 && paragraphStart >= 0 && paragraphEnd > paragraphStart, 'editorial story must be rendered')
  return html.slice(paragraphStart, paragraphEnd).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Bad Vöslau is registered as an active seven-language Austrian city', () => {
  const destination = registry.destinations.find(item => item.id === id)
  assert.ok(destination)
  assert.equal(destination.type, 'city')
  assert.equal(destination.route, slug)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.deepEqual(destination.supported_languages, locales)
  assert.deepEqual(destination.coordinates, { lat: 47.965385, lon: 16.215195 })
})

test('Bad Vöslau has localized SSR content, map framing and editorial stories in all seven locales', async () => {
  for (const locale of locales) {
    const html = await (await onRequestGet({ params: { lang: locale } })).text()
    const length = story(html).length
    assert.ok(length >= 700 && length <= 800, locale + ': story length ' + length)
    assert.ok(html.includes('lat=47.965385&amp;lon=16.215195&amp;zoom=16'), locale + ': historic-centre map framing')
    assert.ok(html.includes('hreflang="' + locale + '"'), locale + ': localized alternate route')
    assert.ok(html.includes('class="map-support"'), locale + ': map support copy')
    assert.ok(html.includes('class="crumb"'), locale + ': visible breadcrumb')
    assert.ok(html.includes('rel="canonical"'), locale + ': canonical URL')
  }
})

test('Bad Vöslau hero photograph has verified attribution and reusable destination metadata', async () => {
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(html.includes('Bad_V%C3%B6slau_-_Thermalbad.JPG'))
  assert.ok(html.includes('Photo: C.Stadler/Bwag'))
  assert.ok(html.includes('CC BY-SA 4.0'))
  assert.ok(html.includes('width="5250" height="3660"'))
  assert.ok(photos.photos[id])
  assert.equal(photos.photos[id].filePage, 'https://commons.wikimedia.org/wiki/File:Bad_V%C3%B6slau_-_Thermalbad.JPG')
  assert.equal(photos.photos[id].author, 'C.Stadler/Bwag')
  assert.equal(photos.photos[id].license, 'CC BY-SA 4.0')
  assert.equal(photos.photos[id].licenseUrl, 'https://creativecommons.org/licenses/by-sa/4.0/')
})

test('Bad Vöslau has eight generated nearest destinations and seven sitemap routes', () => {
  assert.equal(relations.destination_id, id)
  for (const locale of locales) {
    assert.equal(relations.locales[locale].length, 8, locale + ': exactly eight nearest destinations')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale + ': sitemap entry')
  }
})
