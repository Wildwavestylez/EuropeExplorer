import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regions from '../../data/geography/regions.json' assert { type: 'json' }
import photos from '../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../functions/_lib/relations-loader.js'
import { onRequestGet } from '../../functions/[lang]/places/austria/heidenreichstein.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const id = 'at-heidenreichstein'
const slug = '/places/austria/heidenreichstein'
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

function story(html) {
  const sectionStart = html.indexOf('<section class="story"')
  const paragraphStart = html.indexOf('<p class="story-text">', sectionStart) + '<p class="story-text">'.length
  const paragraphEnd = html.indexOf('</p>', paragraphStart)
  assert.ok(sectionStart >= 0 && paragraphStart >= 0 && paragraphEnd > paragraphStart, 'editorial story must be rendered')
  return html.slice(paragraphStart, paragraphEnd).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Heidenreichstein is registered as an active seven-language Austrian city', () => {
  const destination = registry.destinations.find(item => item.id === id)
  assert.ok(destination)
  assert.equal(destination.name, 'Heidenreichstein')
  assert.equal(destination.type, 'city')
  assert.equal(destination.route, slug)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.deepEqual(destination.supported_languages, locales)
  assert.deepEqual(destination.coordinates, { lat: 48.8658, lon: 15.1224 })
  assert.ok(destination.aliases.includes('Heidenreichstein, Austria'))
  assert.ok(regions.regions.find(item => item.id === 'at-lower-austria').destination_ids.includes(id))
})

test('Heidenreichstein renders localized SSR content, historic-centre map framing and 700–800 character stories', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale + ': SSR response')
    const html = await response.text()
    const length = story(html).length
    assert.ok(length >= 700 && length <= 800, locale + ': story length ' + length)
    assert.ok(html.includes('lat=48.865800&amp;lon=15.122400&amp;zoom=16'), locale + ': historic-centre map framing')
    assert.ok(html.includes('hreflang="' + locale + '"'), locale + ': localized alternate route')
    assert.ok(html.includes('class="map-support"'), locale + ': map support copy')
    assert.equal((html.match(/class="cta"/g) || []).length, 1, locale + ': exactly one primary map CTA')
    assert.ok(html.includes('class="crumb"'), locale + ': visible breadcrumb')
    assert.ok(html.includes('rel="canonical"'), locale + ': canonical URL')
    assert.ok(html.includes('application/ld+json'), locale + ': structured data')
  }
})

test('Heidenreichstein hero photograph has verified attribution and destination metadata', async () => {
  assert.ok(photos.photos[id])
  assert.equal(photos.photos[id].src, 'https://upload.wikimedia.org/wikipedia/commons/6/61/Heidenreichstein_-_Burg_%28b%29.JPG')
  assert.equal(photos.photos[id].filePage, 'https://commons.wikimedia.org/wiki/File:Heidenreichstein_-_Burg_(b).JPG')
  assert.equal(photos.photos[id].author, 'C.Stadler/Bwag')
  assert.equal(photos.photos[id].license, 'CC BY 4.0')
  assert.equal(photos.photos[id].licenseUrl, 'https://creativecommons.org/licenses/by/4.0/')
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(html.includes('Photo: C.Stadler/Bwag'))
  assert.ok(html.includes('CC BY 4.0'))
  assert.ok(html.includes('width="6000" height="4000"'))
})

test('Heidenreichstein has eight generated nearest destinations and seven sitemap routes', async () => {
  const relations = await getDestinationRelations(id)
  assert.ok(relations)
  for (const locale of locales) {
    assert.equal(relations[locale].length, 8, locale + ': exactly eight nearest destinations')
    assert.equal(new Set(relations[locale].map(item => item.id)).size, 8, locale + ': nearest destinations are unique')
    assert.ok(!relations[locale].some(item => item.id === id), locale + ': current city is excluded from its own nearest list')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale + ': sitemap entry')
  }
})
