import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/cernosice.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Černošice is registered in Central Bohemia with verified historic-centre coordinates', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-cernosice')
  assert.ok(destination)
  assert.equal(destination.name, 'Černošice')
  assert.equal(destination.type, 'city')
  assert.equal(destination.route, '/places/czechia/cernosice')
  assert.equal(destination.source_file, 'functions/[lang]/places/czechia/cernosice.js')
  assert.deepEqual(destination.coordinates, { lat: 49.9635262, lon: 14.3226802 })
  assert.deepEqual(destination.supported_languages, locales)
  assert.equal(destination.publication_status, 'published')
  assert.equal(destination.deployment_verified, true)
  const region = regions.regions.find(item => item.id === 'cz-central-bohemia')
  assert.ok(region.destination_ids.includes('cz-cernosice'))
})

test('Černošice renders the villa photograph, localized history and map focus in all seven languages', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'HTTP 200 for ' + locale)
    const html = await response.text()
    assert.ok(html.includes('V%C3%BDhled_z_Hladk%C3%A9_sk%C3%A1ly_panoramic.jpg'), 'verified Hladká skála panorama hero photo')
    assert.ok(html.includes('Justass') && html.includes('ŠJů') && html.includes('CC BY-SA 3.0'), 'photo attribution and license')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/3.0/'), 'photo license URL')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/3.0/'), 'license URL')
    assert.ok(html.includes('og:image:secure_url') && html.includes('twitter:image:alt'), 'social image metadata')
    assert.ok(html.includes('1115') && html.includes('1862') && html.includes('1352'), 'verified historical milestones')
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
    assert.equal(mapUrl.searchParams.get('lat'), '49.9635262')
    assert.equal(mapUrl.searchParams.get('lon'), '14.3226802')
    assert.equal(mapUrl.searchParams.get('zoom'), '15')
    assert.equal(mapUrl.searchParams.get('lang'), locale)
    assert.ok(html.includes('id="destination-discovery"'), 'nearest-eight discovery is rendered')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'exactly eight nearest destinations')
    for (const alternate of locales) assert.ok(html.includes('hreflang="' + alternate + '"'), 'hreflang ' + alternate)
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/cernosice'), 'localized sitemap URL')
  }
})
