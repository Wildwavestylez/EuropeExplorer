import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/kaplice.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Kaplice is registered as a South Bohemian city with representative coordinates', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-kaplice')
  assert.ok(destination)
  assert.equal(destination.name, 'Kaplice')
  assert.equal(destination.type, 'city')
  assert.equal(destination.route, '/places/czechia/kaplice')
  assert.equal(destination.source_file, 'functions/[lang]/places/czechia/kaplice.js')
  assert.deepEqual(destination.coordinates, { lat: 48.73836, lon: 14.49628 })
  assert.deepEqual(destination.supported_languages, locales)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  const region = regions.regions.find(item => item.id === 'cz-south-bohemia')
  assert.ok(region.destination_ids.includes('cz-kaplice'))
})

test('Kaplice renders its seven-locale landing page contract', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'HTTP 200 for ' + locale)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + locale + '">'))
    assert.ok(html.includes('https://europe-explorer.org/' + locale + '/places/czechia/kaplice'))
    assert.ok(html.includes('hreflang="' + locale + '"') && html.includes('hreflang="x-default"'))
    assert.ok(html.includes('Kaplice%2C_v%C4%9B%C5%BE_kostela_svat%C3%A9ho_Petra_a_Pavla.jpg'))
    assert.ok(html.includes('Aktron / Wikimedia Commons') && html.includes('CC BY-SA 4.0'))
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'))
    assert.ok(html.includes('og:image:secure_url') && html.includes('twitter:image:alt'))
    assert.ok(html.includes('1257') && html.includes('1382') && html.includes('1646'))
    assert.ok(html.includes('Saint Florian') || locale !== 'en')
    assert.equal((html.match(/<h1\b/g) || []).length, 1)
    assert.equal((html.match(/class="cta"/g) || []).length, 1)
    const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
    assert.ok(storyMatch, 'editorial story is rendered')
    const story = storyMatch[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    const mapLink = html.match(/<a class="cta" href="([^"]+)"/)
    assert.ok(mapLink)
    const mapUrl = new URL(mapLink[1], 'https://europe-explorer.org')
    assert.equal(mapUrl.searchParams.get('view'), 'map')
    assert.equal(mapUrl.searchParams.get('country'), 'CZ')
    assert.equal(mapUrl.searchParams.get('lat'), '48.73836')
    assert.equal(mapUrl.searchParams.get('lon'), '14.49628')
    assert.equal(mapUrl.searchParams.get('zoom'), '16')
    assert.equal(mapUrl.searchParams.get('lang'), locale)
    assert.ok(html.includes('href="/' + locale + '/places/czechia/south-bohemia"'))
    assert.ok(html.includes('id="destination-discovery"'))
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8)
    const hero = html.slice(html.indexOf('<section class="hero"'), html.indexOf('</section>'))
    assert.ok(hero.indexOf('class="cta"') >= 0 && hero.indexOf('class="cta"') < hero.indexOf('class="photo-wrap"'))
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/kaplice'))
  }
})

test('Kaplice rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
