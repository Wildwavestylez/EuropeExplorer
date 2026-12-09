import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { onRequestGet } from '../../functions/[lang]/places/czechia/vlasim.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const slug = '/places/czechia/vlasim'
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations/cz-vlasim.json', import.meta.url), 'utf8'))
const source = readFileSync(new URL('../../functions/[lang]/places/czechia/vlasim.js', import.meta.url), 'utf8')

function story(html) {
  const sectionStart = html.indexOf('<section class="story"')
  const paragraphStart = html.indexOf('<p>', sectionStart) + 3
  const paragraphEnd = html.indexOf('</p>', paragraphStart)
  assert.ok(sectionStart >= 0 && paragraphStart >= 3 && paragraphEnd > paragraphStart)
  return html.slice(paragraphStart, paragraphEnd).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Vlašim is registered as a seven-language city in Central Bohemia', () => {
  assert.equal(registry.registry_version, 223)
  const destination = registry.destinations.find(item => item.id === 'cz-vlasim')
  assert.ok(destination)
  assert.equal(destination.type, 'city')
  assert.equal(destination.route, slug)
  assert.equal(destination.publication_status, 'published')
  assert.equal(destination.deployment_verified, true)
  assert.deepEqual(destination.supported_languages, locales)
  assert.deepEqual(destination.coordinates, { lat: 49.7063, lon: 14.8975 })
  const centralBohemia = regions.regions.find(item => item.id === 'cz-central-bohemia')
  assert.ok(centralBohemia.destination_ids.includes('cz-vlasim'))
})

test('Vlašim renders complete localized SSR pages and 700–800 character stories', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + locale + '">'), locale + ': document language')
    assert.ok(html.includes('rel="canonical"'), locale + ': canonical')
    assert.ok(html.includes('hreflang="' + locale + '"'), locale + ': hreflang')
    assert.ok(html.includes('class="map-support"'), locale + ': map support')
    assert.ok(html.includes('class="cta"'), locale + ': primary map CTA')
    assert.ok(html.includes('og:image:width" content="1280"'), locale + ': Open Graph image width')
    assert.ok(html.includes('og:image:height" content="699"'), locale + ': Open Graph image height')
    const length = story(html).length
    assert.ok(length >= 700 && length <= 800, locale + ': story length ' + length)
  }
})

test('Vlašim hero photo has verified attribution and all seven URLs are in sitemap', async () => {
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(source.includes("author: 'VitVit'"))
  assert.ok(source.includes("license: 'CC BY-SA 4.0'"))
  assert.ok(html.includes('Vla%C5%A1im_z%C3%A1mek_celek_2_panorama.jpg'))
  assert.ok(html.includes('width="1280" height="699"'))
  for (const locale of locales) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale + ': sitemap entry')
  }
})

test('Vlašim belongs to the generated global nearest-eight network in all locales', () => {
  for (const locale of locales) {
    const neighbours = relations.locales[locale]
    assert.equal(neighbours.length, 8, locale + ': exactly eight nearest destinations')
    assert.ok(neighbours.every(item => item.id !== 'cz-vlasim'), locale + ': self excluded')
    const distances = neighbours.map(item => item.distance_km)
    assert.deepEqual(distances, [...distances].sort((a, b) => a - b), locale + ': nearest-first order')
  }
})

test('Vlašim production publication state is verified', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-vlasim')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.equal(destination.indexing_status, 'unknown')
})

test('unsupported locales return 404', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
