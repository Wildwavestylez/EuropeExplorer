import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/czechia/zamek-milotice.js'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const slug = '/places/czechia/zamek-milotice'
const lat = '48.9547708'
const lon = '17.1429634'
const filePage = 'https://commons.wikimedia.org/wiki/File:Z%C3%A1mek_Milotice.JPG'
const imageSrc = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Z%C3%A1mek_Milotice.JPG/1280px-Z%C3%A1mek_Milotice.JPG'

test('Milotice is an independent global landmark, not a town child page', () => {
  const matches = registry.destinations.filter(item => item.id === 'cz-zamek-milotice' || item.route === slug)
  assert.equal(matches.length, 1)
  const destination = matches[0]
  assert.equal(destination.name, 'Zámek Milotice')
  assert.equal(destination.type, 'landmark')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.route, slug)
  assert.equal(destination.source_file, 'functions/[lang]/places/czechia/zamek-milotice.js')
  assert.deepEqual(destination.coordinates, { lat: Number(lat), lon: Number(lon) })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
})

test('Milotice photo attribution and map coordinates are consistent in all locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes(imageSrc), locale + ': exact Wikimedia image')
    assert.ok(html.includes(filePage), locale + ': original Commons file page')
    assert.ok(html.includes('Jan Vykopal'), locale + ': author attribution')
    assert.ok(html.includes('CC BY-SA 3.0'), locale + ': licence attribution')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/3.0/'), locale + ': licence URL')
    assert.ok(html.includes('<title>') && html.includes('name="description"'), locale + ': localized SEO metadata')
    assert.ok(html.includes('property="og:image:alt"'), locale + ': accessible Open Graph image metadata')
    assert.ok(html.includes('aria-label="Breadcrumb"'), locale + ': accessible breadcrumb')
    assert.ok(html.includes('application/ld+json') && html.includes('"@type":"TouristAttraction"'), locale + ': structured landmark data')
    assert.ok(html.includes('view=map&country=CZ&lat=' + lat + '&lon=' + lon + '&zoom=16&lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes('"latitude":48.9547708,"longitude":17.1429634'), locale + ': structured coordinates')
    assert.ok(!html.includes('/places/czechia/milotice'), locale + ': no small-town parent page')
  }
})

test('Milotice participates in the Europe-wide nearest-eight network', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const html = await destinationDiscoveryHtml(locale, 'cz-zamek-milotice')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale)
  }
})
