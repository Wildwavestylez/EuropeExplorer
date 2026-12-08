import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/bechyne.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Bechyně is registered as a South Bohemian city with verified representative coordinates', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-bechyne')
  assert.ok(destination)
  assert.equal(destination.name, 'Bechyně')
  assert.equal(destination.type, 'city')
  assert.equal(destination.route, '/places/czechia/bechyne')
  assert.equal(destination.source_file, 'functions/[lang]/places/czechia/bechyne.js')
  assert.deepEqual(destination.coordinates, { lat: 49.2953, lon: 14.4687 })
  assert.deepEqual(destination.supported_languages, locales)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  const region = regions.regions.find(item => item.id === 'cz-south-bohemia')
  assert.ok(region.destination_ids.includes('cz-bechyne'))
})

test('Bechyně renders its focused seven-locale landing page contract', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'HTTP 200 for ' + locale)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + locale + '">'), 'localized document language')
    assert.ok(html.includes('https://europe-explorer.org/' + locale + '/places/czechia/bechyne'), 'canonical route')
    assert.ok(html.includes('hreflang="' + locale + '"') && html.includes('hreflang="x-default"'), 'localized alternates')
    assert.ok(html.includes('M%C4%9Bsto_Bechyn%C4%9B.jpg'), 'Bechyně historic-centre and castle hero photo')
    assert.ok(html.includes('JKrutina') && html.includes('CC BY-SA 4.0'), 'photo attribution and license')
    assert.ok(html.includes('width="1280" height="947"'), 'hero image preserves its natural landscape ratio')
    assert.ok(html.includes('og:image:width" content="1280"') && html.includes('og:image:height" content="947"'), 'Open Graph dimensions match the source')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), 'license URL')
    assert.ok(html.includes('og:image:secure_url') && html.includes('twitter:image:alt'), 'social image metadata')
    assert.ok(html.includes('1268') && html.includes('1323') && html.includes('1884'), 'castle, town foundation and ceramics school history')
    assert.ok(html.includes('1903') && html.includes('1928'), 'electric railway and Rainbow Bridge history')
    assert.ok(html.includes('Bechin'), 'historic alternate name is present in structured data')
    assert.equal((html.match(/<h1\\b/g) || []).length, 1, 'one H1')
    assert.equal((html.match(/class="cta"/g) || []).length, 1, 'one primary CTA')
    const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\\s\\S]*?<\\/h2><p>([\\s\\S]*?)<\\/p>/)
    assert.ok(storyMatch, 'editorial story is rendered')
    const story = storyMatch[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    const mapLink = html.match(/<a class="cta" href="([^"]+)"/)
    assert.ok(mapLink, 'map CTA')
    const mapUrl = new URL(mapLink[1], 'https://europe-explorer.org')
    assert.equal(mapUrl.searchParams.get('view'), 'map')
    assert.equal(mapUrl.searchParams.get('country'), 'CZ')
    assert.equal(mapUrl.searchParams.get('lat'), '49.2953')
    assert.equal(mapUrl.searchParams.get('lon'), '14.4687')
    assert.equal(mapUrl.searchParams.get('zoom'), '16')
    assert.equal(mapUrl.searchParams.get('lang'), locale)
    assert.ok(html.includes('href="/' + locale + '/places/czechia/south-bohemia"'), 'South Bohemia breadcrumb')
    assert.ok(html.includes('id="destination-discovery"'), 'generated global nearest-eight section')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'eight nearest destinations')
    const hero = html.slice(html.indexOf('<section class="hero"'), html.indexOf('</section>'))
    assert.ok(hero.indexOf('class="cta"') >= 0 && hero.indexOf('class="cta"') < hero.indexOf('class="photo-wrap"'), 'CTA precedes hero photo on mobile')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/bechyne'), 'localized route in sitemap')
  }
})

// The focused test is intentionally scoped to Bechyně; approved city pages are not re-tested here.
test('Bechyně rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
