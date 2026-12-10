import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/podborany.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Podbořany is registered as a North Bohemian city with verified representative coordinates', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-podborany')
  assert.ok(destination)
  assert.equal(destination.name, 'Podbořany')
  assert.equal(destination.type, 'city')
  assert.equal(destination.route, '/places/czechia/podborany')
  assert.equal(destination.source_file, 'functions/[lang]/places/czechia/podborany.js')
  assert.deepEqual(destination.coordinates, { lat: 50.22947, lon: 13.41199 })
  assert.deepEqual(destination.supported_languages, locales)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  const region = regions.regions.find(item => item.id === 'cz-north-bohemia')
  assert.ok(region.destination_ids.includes('cz-podborany'))
})

test('Podbořany renders its seven localized landing pages and nearest-eight discovery', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'HTTP 200 for ' + locale)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + locale + '">'), 'localized document language')
    assert.ok(html.includes('https://europe-explorer.org/' + locale + '/places/czechia/podborany'), 'canonical route')
    assert.ok(html.includes('hreflang="' + locale + '"') && html.includes('hreflang="x-default"'), 'localized alternates')
    assert.ok(html.includes('Rudi84') && html.includes('CC BY-SA 3.0'), 'photo attribution and license')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/3.0/'), 'license URL')
    assert.ok(html.includes('Rubín') || html.includes('Rubin'), 'distinctive local history')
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
    assert.equal(mapUrl.searchParams.get('lat'), '50.22947')
    assert.equal(mapUrl.searchParams.get('lon'), '13.41199')
    assert.equal(mapUrl.searchParams.get('zoom'), '16')
    assert.equal(mapUrl.searchParams.get('lang'), locale)
    assert.ok(html.includes('href="/' + locale + '/places/czechia/north-bohemia"'), 'North Bohemia breadcrumb')
    assert.ok(html.includes('id="destination-discovery"'), 'generated global nearest-eight section')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'eight nearest destinations')
    const hero = html.slice(html.indexOf('<section class="hero"'), html.indexOf('</section>'))
    assert.ok(hero.indexOf('class="cta"') >= 0 && hero.indexOf('class="cta"') < hero.indexOf('class="photo-wrap"'), 'CTA precedes hero photo on mobile')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/podborany'), 'localized route in sitemap')
  }
})

test('Podbořany rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
