import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import photos from '../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../functions/_lib/relations-loader.js'
import { onRequestGet } from '../../functions/[lang]/places/austria/schloss-hartheim.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const names = {
  cs: 'Schloss Hartheim',
  de: 'Schloss Hartheim',
  en: 'Hartheim Castle',
  es: 'Castillo de Hartheim',
  fr: 'Château de Hartheim',
  it: 'Castello di Hartheim',
  nl: 'Kasteel Hartheim',
}
const id = 'at-schloss-hartheim'
const slug = '/places/austria/schloss-hartheim'
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

function story(html) {
  const sectionStart = html.indexOf('<section class="story"')
  const paragraphStart = html.indexOf('<p class="story-text">', sectionStart) + '<p class="story-text">'.length
  const paragraphEnd = html.indexOf('</p>', paragraphStart)
  assert.ok(sectionStart >= 0 && paragraphStart >= 0 && paragraphEnd > paragraphStart, 'editorial story must be rendered')
  return html.slice(paragraphStart, paragraphEnd)
    .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

function structuredData(html) {
  const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
  assert.ok(match, 'JSON-LD must be rendered')
  return JSON.parse(match[1])
}

test('Schloss Hartheim is an independent global memorial landmark', () => {
  const destination = registry.destinations.find(item => item.id === id)
  assert.ok(destination)
  assert.equal(destination.type, 'landmark')
  assert.equal(destination.significance_tier, 'tier_1')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.route, slug)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.deepEqual(destination.supported_languages, locales)
  assert.deepEqual(destination.coordinates, { lat: 48.28103, lon: 14.11387 })
  assert.ok(destination.aliases.includes('Hartheim Castle'))
})

test('Schloss Hartheim has eight nearest global destinations in all seven locales', async () => {
  const relations = await getDestinationRelations(id)
  for (const locale of locales) {
    assert.equal(relations?.[locale]?.length, 8, locale + ': exactly eight nearest destinations')
    const url = 'https://europe-explorer.org/' + locale + slug
    assert.ok(sitemap.includes('<loc>' + url + '</loc>'), locale + ': sitemap entry')
    assert.equal(sitemap.split('<loc>' + url + '</loc>').length - 1, 1, locale + ': one sitemap entry')
  }
})

test('Schloss Hartheim renders complete localized SSR, SEO, map, photo and memorial schema', async () => {
  const photo = photos.photos[id]
  assert.ok(photo)
  assert.equal(photo.filePage, 'https://commons.wikimedia.org/wiki/File:Alkoven_Schloss_Hartheim_2005-08-18_3589.jpg')
  assert.equal(photo.author, 'Dralon')
  assert.equal(photo.license, 'CC BY-SA 2.5')
  assert.equal(photo.licenseUrl, 'https://creativecommons.org/licenses/by-sa/2.5/')

  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale + ': SSR response')
    const html = await response.text()
    assert.ok(html.includes('<title>'), locale + ': SEO title')
    assert.ok(html.includes('<h1>' + names[locale] + '</h1>'), locale + ': localized H1')
    assert.ok(html.includes('rel="canonical"'), locale + ': canonical URL')
    assert.ok(html.includes('lat=48.28103&amp;lon=14.11387&amp;zoom=17'), locale + ': correct map centre and zoom')
    assert.ok(html.includes('Dralon'), locale + ': photo attribution')
    assert.ok(html.includes('CC BY-SA 2.5'), locale + ': photo licence')
    assert.ok(html.includes('schloss-hartheim.at'), locale + ': official memorial link')
    assert.equal((html.match(/<article class="related-item">/g) || []).length, 8, locale + ': eight related destinations')
    const length = story(html).length
    assert.ok(length >= 700 && length <= 800, locale + ': editorial story length ' + length)
    const alternates = locales.filter(code => html.includes('hreflang="' + code + '"'))
    assert.deepEqual(alternates, locales, locale + ': seven hreflang alternates')
    const data = structuredData(html)
    assert.equal(data[0]['@type'], 'LandmarksOrHistoricalBuildings', locale + ': memorial landmark JSON-LD')
    assert.equal(data[1]['@type'], 'BreadcrumbList', locale + ': breadcrumb JSON-LD')
    assert.equal(data[0].geo.latitude, 48.28103, locale + ': structured latitude')
    assert.equal(data[0].geo.longitude, 14.11387, locale + ': structured longitude')
  }
})
