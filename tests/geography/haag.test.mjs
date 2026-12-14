import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { onRequestGet } from '../../functions/[lang]/places/austria/haag.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const id = 'at-haag'
const slug = '/places/austria/haag'
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations/at-haag.json', import.meta.url), 'utf8'))
const photos = JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

function story(html) {
  const sectionStart = html.indexOf('<section class="story"')
  const paragraphStart = html.indexOf('<p class="story-text">', sectionStart) + '<p class="story-text">'.length
  const paragraphEnd = html.indexOf('</p>', paragraphStart)
  assert.ok(sectionStart >= 0 && paragraphStart >= 0 && paragraphEnd > paragraphStart, 'editorial story must be rendered')
  return html.slice(paragraphStart, paragraphEnd).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Haag is registered as an active seven-language Austrian city', () => {
  const destination = registry.destinations.find(item => item.id === id)
  assert.ok(destination)
  assert.equal(destination.type, 'city')
  assert.equal(destination.route, slug)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.deepEqual(destination.supported_languages, locales)
  assert.deepEqual(destination.coordinates, { lat: 48.1122, lon: 14.56502 })
  assert.ok(destination.aliases.includes('Stadt Haag'))
  assert.ok(regions.regions.find(item => item.id === 'at-lower-austria').destination_ids.includes(id))
})

test('Haag has localized SSR content, map framing and editorial stories in all seven locales', async () => {
  for (const locale of locales) {
    const html = await (await onRequestGet({ params: { lang: locale } })).text()
    const length = story(html).length
    assert.ok(length >= 700 && length <= 800, locale + ': story length ' + length)
    assert.ok(html.includes('lat=48.112200&amp;lon=14.565020&amp;zoom=17'), locale + ': historic-centre map framing')
    assert.ok(html.includes('hreflang="' + locale + '"'), locale + ': localized alternate route')
    assert.ok(html.includes('class="map-support"'), locale + ': map support copy')
    assert.ok(html.includes('class="crumb"'), locale + ': visible breadcrumb')
    assert.ok(html.includes('rel="canonical"'), locale + ': canonical URL')
  }
})

test('Haag hero photograph has verified attribution and reusable destination metadata', async () => {
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(html.includes('Haag%20(Nieder%C3%B6sterreich)%20-%20Kirche.JPG'))
  assert.ok(html.includes('Photo: C.Stadler/Bwag'))
  assert.ok(html.includes('CC BY-SA 4.0'))
  assert.ok(html.includes('width="3032" height="4488"'))
  assert.ok(photos.photos[id])
  assert.equal(photos.photos[id].filePage, 'https://commons.wikimedia.org/wiki/File:Haag_(Nieder%C3%B6sterreich)_-_Kirche.JPG')
  assert.equal(photos.photos[id].author, 'C.Stadler/Bwag')
  assert.equal(photos.photos[id].license, 'CC BY-SA 4.0')
  assert.equal(photos.photos[id].licenseUrl, 'https://creativecommons.org/licenses/by-sa/4.0/')
})

test('Haag has eight generated nearest destinations and seven sitemap routes', () => {
  assert.equal(relations.destination_id, id)
  for (const locale of locales) {
    assert.equal(relations.locales[locale].length, 8, locale + ': exactly eight nearest destinations')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale + ': sitemap entry')
  }
})
