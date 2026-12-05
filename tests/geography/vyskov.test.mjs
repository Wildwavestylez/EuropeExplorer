import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/czechia/vyskov.js'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'

const slug = '/places/czechia/vyskov'
const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Vyškov is registered as an active seven-language city destination', () => {
  const item = registry.destinations.find(entry => entry.id === 'cz-vyskov')
  assert.ok(item)
  assert.equal(item.type, 'city')
  assert.equal(item.route, slug)
  assert.deepEqual(item.coordinates, { lat: 49.2775, lon: 16.9989 })
  assert.equal(item.publication_status, 'source_implemented')
  assert.equal(item.deployment_verified, false)
  assert.deepEqual(item.supported_languages, locales)
})

test('Vyškov renders localized SSR, map deep links, SEO and credited landmark photography in all locales', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + locale + '">'), locale + ': document language')
    assert.ok(html.includes('https://europe-explorer.org/' + locale + slug), locale + ': canonical URL')
    assert.ok(html.includes('hreflang="' + locale + '"'), locale + ': hreflang')
    assert.ok(html.includes('view=map&country=CZ&lat=49.2775&lon=16.9989&zoom=16&lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes('class="hero-photo"'), locale + ': hero image')
    assert.ok(html.includes('CC BY 4.0'), locale + ': image license')
    assert.ok(html.includes('https://creativecommons.org/licenses/by/4.0/'), locale + ': license URL')
    assert.ok(html.includes('"latitude":49.2775,"longitude":16.9989'), locale + ': structured coordinates')
    assert.ok(html.includes('class="story"'), locale + ': editorial story')
    assert.ok(html.includes('class="fact"'), locale + ': destination fact')
  }
})

test('Vyškov has eight nearest localized destinations in the Europe discovery network', async () => {
  for (const locale of locales) {
    const html = await destinationDiscoveryHtml(locale, 'cz-vyskov')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale)
  }
})

test('Vyškov is included in all seven sitemap locales', () => {
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of locales) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale)
  }
})
