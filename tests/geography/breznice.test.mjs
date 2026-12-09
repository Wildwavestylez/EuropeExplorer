import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { onRequestGet } from '../../functions/[lang]/places/czechia/breznice.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const id = 'cz-breznice'
const slug = '/places/czechia/breznice'
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations/cz-breznice.json', import.meta.url), 'utf8'))
const photos = JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const centralBohemiaSource = readFileSync(new URL('../../functions/[lang]/places/czechia/central-bohemia.js', import.meta.url), 'utf8')

function story(html) {
  const match = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
  assert.ok(match, 'editorial story must be rendered')
  return match[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Březnice is registered as a seven-language global city in Central Bohemia', () => {
  const destination = registry.destinations.find(item => item.id === id)
  assert.ok(destination)
  assert.equal(destination.type, 'city')
  assert.equal(destination.route, slug)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.deepEqual(destination.supported_languages, locales)
  assert.deepEqual(destination.coordinates, { lat: 49.5574331, lon: 13.9504147 })
  const centralBohemia = regions.regions.find(item => item.id === 'cz-central-bohemia')
  assert.ok(centralBohemia)
  assert.ok(centralBohemia.destination_ids.includes(id))
})

test('Březnice renders seven localized SSR pages, map links and 700–800 character stories', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + locale + '">'), locale + ': document language')
    assert.ok(html.includes('rel="canonical" href="https://europe-explorer.org/' + locale + slug + '"'), locale + ': canonical')
    assert.ok(html.includes('lat=49.5574331&lon=13.9504147&zoom=16&lang=' + locale), locale + ': map deep link')
    assert.equal((html.match(/class="cta"/g) || []).length, 1, locale + ': one primary CTA')
    for (const alternate of locales) assert.ok(html.includes('hreflang="' + alternate + '"'), locale + ': alternate ' + alternate)
    const length = story(html).length
    assert.ok(length >= 700 && length <= 800, locale + ': story length ' + length)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ': nearest eight')
  }
})

test('Březnice hero image attribution and all seven public URLs are complete', async () => {
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(html.includes('B%C5%99eznice_%2C_renesan%C4%8Dn%C3%AD_z%C3%A1mek.jpg'))
  assert.ok(html.includes('Photo: Stanislav Dusík'))
  assert.ok(html.includes('CC BY-SA 4.0'))
  assert.ok(html.includes('width="1280" height="853"'))
  assert.ok(html.includes('alt="Renesanční zámek Březnice s výraznou věží a sgrafitovou fasádou"'))
  assert.ok(html.includes('og:image:width" content="1280"'))
  assert.ok(html.includes('og:image:height" content="853"'))
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'))
  assert.ok(photos.photos[id])
  assert.equal(photos.photos[id].author, 'Stanislav Dusík')
  assert.equal(photos.photos[id].license, 'CC BY-SA 4.0')
  for (const locale of locales) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale + ': sitemap entry')
    assert.equal(relations.locales[locale].length, 8, locale + ': exactly eight nearest destinations')
  }
})

test('Central Bohemia regional guide includes a localized Březnice card and intro in all seven locales', () => {
  assert.equal((centralBohemiaSource.match(/\\/places\\/czechia\\/breznice/g) || []).length, 7, 'one regional card per locale')
  assert.equal((centralBohemiaSource.match(/Březnice/g) || []).length >= 14, true, 'localized regional cards and introductions')
})
