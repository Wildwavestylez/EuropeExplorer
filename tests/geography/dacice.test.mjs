import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/dacice.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Dačice is registered with verified historic-centre coordinates', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-dacice')
  assert.ok(destination)
  assert.equal(destination.name, 'Dačice')
  assert.equal(destination.type, 'city')
  assert.equal(destination.route, '/places/czechia/dacice')
  assert.deepEqual(destination.coordinates, { lat: 49.07965, lon: 15.43653 })
  assert.deepEqual(destination.supported_languages, locales)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.ok(regions.regions.find(item => item.id === 'cz-south-bohemia').destination_ids.includes('cz-dacice'))
})

test('Dačice renders seven localized pages with the sugar-cube story and correct map link', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'HTTP 200 for ' + locale)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + locale + '">'))
    assert.ok(html.includes('https://europe-explorer.org/' + locale + '/places/czechia/dacice'))
    assert.ok(html.includes('hreflang="' + locale + '"') && html.includes('hreflang="x-default"'))
    assert.ok(html.includes('Da%C4%8Dice%2C_m%C4%9Bstsk%C3%A1_v%C4%9B%C5%BE_a_kostel_svat%C3%A9ho_Vav%C5%99ince'))
    assert.ok(html.includes('ŠJů') && html.includes('CC BY-SA 3.0'))
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/3.0/'))
    assert.ok(html.includes('og:image:secure_url') && html.includes('twitter:image:alt'))
    assert.ok(html.includes('1183') && html.includes('1377') && html.includes('1841') && html.includes('1843'))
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
    assert.equal(mapUrl.searchParams.get('lat'), '49.07965')
    assert.equal(mapUrl.searchParams.get('lon'), '15.43653')
    assert.equal(mapUrl.searchParams.get('zoom'), '17')
    assert.equal(mapUrl.searchParams.get('lang'), locale)
    assert.ok(html.includes('href="/' + locale + '/places/czechia/south-bohemia"'))
    assert.ok(html.includes('id="destination-discovery"'))
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8)
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/dacice'))
  }
})

test('Dačice rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
