import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/trhove-sviny.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Trhové Sviny is registered as a South Bohemian city with representative coordinates', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-trhove-sviny')
  assert.ok(destination)
  assert.equal(destination.name, 'Trhové Sviny')
  assert.equal(destination.type, 'city')
  assert.equal(destination.route, '/places/czechia/trhove-sviny')
  assert.equal(destination.source_file, 'functions/[lang]/places/czechia/trhove-sviny.js')
  assert.deepEqual(destination.coordinates, { lat: 48.84185, lon: 14.63912 })
  assert.deepEqual(destination.supported_languages, locales)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  const region = regions.regions.find(item => item.id === 'cz-south-bohemia')
  assert.ok(region.destination_ids.includes('cz-trhove-sviny'))
})

test('Trhové Sviny renders its seven-locale landing page contract', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'HTTP 200 for ' + locale)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + locale + '">'))
    assert.ok(html.includes('https://europe-explorer.org/' + locale + '/places/czechia/trhove-sviny'))
    assert.ok(html.includes('hreflang="' + locale + '"') && html.includes('hreflang="x-default"'))
    assert.ok(html.includes('Trhov%C3%A9_Sviny_-_v%C3%BDchodn%C3%AD_konec'))
    assert.ok(html.includes('MartinVeselka / Wikimedia Commons') && html.includes('CC BY-SA 4.0'))
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'))
    assert.ok(html.includes('og:image:secure_url') && html.includes('twitter:image:alt'))
    assert.ok(html.includes('1481') && html.includes('1378') && html.includes('1864'))
    assert.equal((html.match(/<h1\\b/g) || []).length, 1)
    assert.equal((html.match(/class="cta"/g) || []).length, 1)
    const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\\s\\S]*?<\\/h2><p>([\\s\\S]*?)<\\/p>/)
    assert.ok(storyMatch, 'editorial story is rendered')
    const story = storyMatch[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    const mapLink = html.match(/<a class="cta" href="([^"]+)"/)
    assert.ok(mapLink)
    const mapUrl = new URL(mapLink[1], 'https://europe-explorer.org')
    assert.equal(mapUrl.searchParams.get('view'), 'map')
    assert.equal(mapUrl.searchParams.get('country'), 'CZ')
    assert.equal(mapUrl.searchParams.get('lat'), '48.84185')
    assert.equal(mapUrl.searchParams.get('lon'), '14.63912')
    assert.equal(mapUrl.searchParams.get('zoom'), '17')
    assert.equal(mapUrl.searchParams.get('lang'), locale)
    assert.ok(html.includes('href="/' + locale + '/places/czechia/south-bohemia"'))
    assert.ok(html.includes('id="destination-discovery"'))
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8)
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/trhove-sviny'))
  }
})

test('Trhové Sviny rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
