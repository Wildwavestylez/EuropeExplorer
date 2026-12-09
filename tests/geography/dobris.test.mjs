import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { onRequestGet } from '../../functions/[lang]/places/czechia/dobris.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const id = 'cz-dobris'
const slug = '/places/czechia/dobris'
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations/cz-dobris.json', import.meta.url), 'utf8'))
const photos = JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const centralBohemiaSource = readFileSync(new URL('../../functions/[lang]/places/czechia/central-bohemia.js', import.meta.url), 'utf8')

function story(html) {
  const sectionStart = html.indexOf('<section class="story"')
  const paragraphStart = html.indexOf('<p>', sectionStart) + 3
  const paragraphEnd = html.indexOf('</p>', paragraphStart)
  assert.ok(sectionStart >= 0 && paragraphStart >= 3 && paragraphEnd > paragraphStart, 'editorial story must be rendered')
  return html.slice(paragraphStart, paragraphEnd).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Dobříš is registered as a seven-language city in Central Bohemia', () => {
  const destination = registry.destinations.find(item => item.id === id)
  assert.ok(destination)
  assert.equal(destination.type, 'city')
  assert.equal(destination.route, slug)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.deepEqual(destination.supported_languages, locales)
  assert.deepEqual(destination.coordinates, { lat: 49.78135, lon: 14.17875 })
  const centralBohemia = regions.regions.find(item => item.id === 'cz-central-bohemia')
  assert.ok(centralBohemia)
  assert.ok(centralBohemia.destination_ids.includes(id))
})

test('Dobříš renders seven localized SSR pages, map links and 700–800 character stories', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + locale + '">'), locale + ': document language')
    assert.ok(html.includes('rel="canonical" href="https://europe-explorer.org/' + locale + slug + '"'), locale + ': canonical')
    assert.ok(html.includes('lat=49.78135&lon=14.17875&zoom=16&lang=' + locale), locale + ': map deep link')
    assert.equal((html.match(/class="cta"/g) || []).length, 1, locale + ': one primary CTA')
    for (const alternate of locales) assert.ok(html.includes('hreflang="' + alternate + '"'), locale + ': alternate ' + alternate)
    const length = story(html).length
    assert.ok(length >= 700 && length <= 800, locale + ': story length ' + length)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ': nearest eight')
  }
})

test('Dobříš hero image attribution and seven public URLs are complete', async () => {
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(html.includes('Dob%C5%99%C3%AD%C5%A1_-_z%C3%A1mek.jpg'))
  assert.ok(html.includes('Photo: P.matel'))
  assert.ok(html.includes('Public domain'))
  assert.ok(html.includes('width="1280" height="720"'))
  assert.ok(html.includes('alt="Rokokový zámek Dobříš s výraznou hlavní fasádou"'))
  assert.ok(html.includes('og:image:width" content="1280"'))
  assert.ok(html.includes('og:image:height" content="720"'))
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/Commons:Licensing'))
  assert.ok(photos.photos[id])
  assert.equal(photos.photos[id].author, 'P.matel')
  assert.equal(photos.photos[id].license, 'Public domain')
  for (const locale of locales) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale + ': sitemap entry')
    assert.equal(relations.locales[locale].length, 8, locale + ': exactly eight nearest destinations')
  }
})

test('Central Bohemia regional guide includes Dobříš in all seven locales', () => {
  assert.equal(centralBohemiaSource.split('/places/czechia/dobris').length - 1, 7, 'one regional card per locale')
})
