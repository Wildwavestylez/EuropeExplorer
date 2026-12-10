import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/roudnice-nad-labem.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Roudnice nad Labem is registered as a North Bohemian city with representative coordinates', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-roudnice-nad-labem')
  assert.ok(destination)
  assert.equal(destination.name, 'Roudnice nad Labem')
  assert.equal(destination.type, 'city')
  assert.equal(destination.route, '/places/czechia/roudnice-nad-labem')
  assert.equal(destination.source_file, 'functions/[lang]/places/czechia/roudnice-nad-labem.js')
  assert.deepEqual(destination.coordinates, { lat: 50.425205, lon: 14.260465 })
  assert.deepEqual(destination.supported_languages, locales)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  const region = regions.regions.find(item => item.id === 'cz-north-bohemia')
  assert.ok(region.destination_ids.includes('cz-roudnice-nad-labem'))
})

test('Roudnice renders seven localized landing pages with its own story, licensed photo and nearest-eight discovery', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'HTTP 200 for ' + locale)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + locale + '">'), 'localized document language')
    assert.ok(html.includes('https://europe-explorer.org/' + locale + '/places/czechia/roudnice-nad-labem'), 'canonical route')
    assert.ok(html.includes('hreflang="' + locale + '"') && html.includes('hreflang="x-default"'), 'localized alternates')
    assert.ok(html.includes('Roudnice_nad_Labem%2C_z%C3%A1mek.jpg'), 'Wikimedia Commons hero photo')
    assert.ok(html.includes('Aktron / Wikimedia Commons') && html.includes('CC BY 3.0'), 'photo attribution and license')
    assert.ok(html.includes('https://creativecommons.org/licenses/by/3.0/'), 'license URL')
    assert.ok(html.includes('Hláska') && html.includes('Říp'), 'distinctive local heritage and geography')
    assert.equal((html.match(/<h1\b/g) || []).length, 1, 'one H1')
    assert.equal((html.match(/class="cta"/g) || []).length, 1, 'one primary CTA')
    const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
    assert.ok(storyMatch, 'editorial story is rendered')
    const story = storyMatch[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    const mapLink = html.match(/<a class="cta" href="([^"]+)"/)
    assert.ok(mapLink, 'map CTA')
    const mapUrl = new URL(mapLink[1], 'https://europe-explorer.org')
    assert.equal(mapUrl.searchParams.get('view'), 'map')
    assert.equal(mapUrl.searchParams.get('country'), 'CZ')
    assert.equal(mapUrl.searchParams.get('lat'), '50.42521')
    assert.equal(mapUrl.searchParams.get('lon'), '14.26047')
    assert.equal(mapUrl.searchParams.get('zoom'), '16')
    assert.equal(mapUrl.searchParams.get('lang'), locale)
    assert.ok(html.includes('href="/' + locale + '/places/czechia/north-bohemia"'), 'North Bohemia breadcrumb')
    assert.ok(html.includes('id="destination-discovery"'), 'generated global nearest-eight section')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'eight nearest destinations')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/roudnice-nad-labem'), 'localized route in sitemap')
  }
})

test('Roudnice rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
