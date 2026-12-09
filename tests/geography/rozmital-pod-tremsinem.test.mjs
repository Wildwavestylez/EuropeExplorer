import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { onRequestGet } from '../../functions/[lang]/places/czechia/rozmital-pod-tremsinem.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const id = 'cz-rozmital-pod-tremsinem'
const slug = '/places/czechia/rozmital-pod-tremsinem'
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations/cz-rozmital-pod-tremsinem.json', import.meta.url), 'utf8'))
const photos = JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json', import.meta.url), 'utf8'))

function story(html) {
  const match = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
  assert.ok(match, 'editorial story must be rendered')
  return match[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Rožmitál is registered as a seven-language global city in Central Bohemia', () => {
  const destination = registry.destinations.find(item => item.id === id)
  assert.ok(destination)
  assert.equal(destination.type, 'city')
  assert.equal(destination.route, slug)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.deepEqual(destination.supported_languages, locales)
  assert.deepEqual(destination.coordinates, { lat: 49.6018, lon: 13.8648 })
  const centralBohemia = regions.regions.find(item => item.id === 'cz-central-bohemia')
  assert.ok(centralBohemia)
  assert.equal(centralBohemia.route, '/places/czechia/central-bohemia')
  assert.ok(centralBohemia.country_codes.includes('CZ'))
})

test('Rožmitál renders seven localized SSR pages, map links and 700–800 character stories', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + locale + '">'), locale + ': document language')
    assert.ok(html.includes('rel="canonical" href="https://europe-explorer.org/' + locale + slug + '"'), locale + ': canonical')
    assert.ok(html.includes('lat=49.6018&lon=13.8648&zoom=16&lang=' + locale), locale + ': map deep link')
    assert.equal((html.match(/class="cta"/g) || []).length, 1, locale + ': one primary CTA')
    for (const alternate of locales) assert.ok(html.includes('hreflang="' + alternate + '"'), locale + ': alternate ' + alternate)
    assert.ok(story(html).length >= 700 && story(html).length <= 800, locale + ': story length ' + story(html).length)
    assert.ok(html.includes('Jakub Jan Ryba') || html.includes('Jakub Jan Ryba'), locale + ': Ryba context')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ': nearest eight')
  }
})

test('Rožmitál hero image has complete Wikimedia attribution and is indexed for discovery cards', async () => {
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(html.includes('Kostel_nepomuckeho_rozmital_ptr.jpg'))
  assert.ok(html.includes('Lucie Voříšková'))
  assert.ok(html.includes('CC BY-SA 4.0'))
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'))
  assert.ok(photos.photos[id])
  assert.equal(photos.photos[id].author, 'Lucie Voříšková')
  for (const locale of locales) assert.equal(relations.locales[locale].length, 8, locale + ': exactly eight nearest destinations')
})
