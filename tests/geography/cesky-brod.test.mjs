import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { onRequestGet } from '../../functions/[lang]/places/czechia/cesky-brod.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const id = 'cz-cesky-brod'
const slug = '/places/czechia/cesky-brod'
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations/cz-cesky-brod.json', import.meta.url), 'utf8'))
const photos = JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const regionSource = readFileSync(new URL('../../functions/[lang]/places/czechia/central-bohemia.js', import.meta.url), 'utf8')

function story(html) {
  const sectionStart = html.indexOf('<section class="story"')
  const headingEnd = html.indexOf('</h2>', sectionStart)
  const paragraphStart = html.indexOf('<p>', headingEnd) + 3
  const paragraphEnd = html.indexOf('</p>', paragraphStart)
  assert.ok(sectionStart >= 0 && headingEnd >= 0 && paragraphEnd > paragraphStart)
  return html.slice(paragraphStart, paragraphEnd).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Český Brod is registered as a seven-language Central Bohemian city', () => {
  const destination = registry.destinations.find(item => item.id === id)
  assert.ok(destination)
  assert.equal(destination.type, 'city')
  assert.equal(destination.route, slug)
  assert.deepEqual(destination.coordinates, { lat: 50.07376, lon: 14.86074 })
  assert.deepEqual(destination.supported_languages, locales)
  assert.ok(['source_implemented', 'published'].includes(destination.publication_status))
})

test('all seven localized SSR pages render valid SEO, map deep links and 700–800 character stories', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + locale + '">'), locale)
    assert.ok(html.includes('rel="canonical"'), locale)
    assert.ok(html.includes('hreflang="' + locale + '"'), locale)
    assert.ok(html.includes('class="map-support"'), locale)
    assert.ok(html.includes('class="cta"'), locale)
    assert.ok(html.includes('view=map'), locale)
    assert.ok(html.includes('lat=50.07376'), locale)
    assert.ok(html.includes('lon=14.86074'), locale)
    assert.ok(html.includes('zoom=16'), locale)
    assert.ok(story(html).length >= 700 && story(html).length <= 800, locale + ': ' + story(html).length)
  }
})

test('Český Brod has eight nearest destinations in every supported locale', () => {
  assert.equal(relations.destination_id, id)
  for (const locale of locales) {
    assert.equal(relations.locales[locale].length, 8, locale)
    assert.equal(new Set(relations.locales[locale].map(item => item.id)).size, 8, locale)
    assert.ok(relations.locales[locale].every(item => item.id !== id && item.route))
  }
})

test('hero image has verified attribution and appears in the shared photo index', async () => {
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(html.includes('Special:FilePath/%C4%8Cesk%C3%BD_Brod_-_kostel.jpg?width=1500'))
  assert.ok(html.includes('Photo: Prazak'))
  assert.ok(html.includes('CC BY-SA 3.0'))
  assert.ok(html.includes('width="1500" height="1000"'))
  assert.equal(photos.photos[id].author, 'Prazak')
  assert.equal(photos.photos[id].license, 'CC BY-SA 3.0')
  assert.equal(photos.photos[id].licenseUrl, 'https://creativecommons.org/licenses/by-sa/3.0/')
})

test('all localized URLs are included in the sitemap and Central Bohemia guide', () => {
  for (const locale of locales) assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale)
  assert.equal(regionSource.split(slug).length - 1, 7)
})
