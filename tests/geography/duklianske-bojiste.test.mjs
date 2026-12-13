import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regions from '../../data/geography/regions.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/slovakia/duklianske-bojiste.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { readFileSync } from 'node:fs'

const slug = '/places/slovakia/duklianske-bojiste'
const lat = '49.414698'
const lon = '21.699983'
const photoPage = 'https://commons.wikimedia.org/wiki/File:Dukelsk%C3%BD_pam%C3%A4tn%C3%ADk_(by_Pudelek).jpg'
const photoSrc = 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Dukelsk%C3%BD_pam%C3%A4tn%C3%ADk_%28by_Pudelek%29.jpg/1280px-Dukelsk%C3%BD_pam%C3%A4tn%C3%ADk_%28by_Pudelek%29.jpg'
const licenseUrl = 'https://creativecommons.org/licenses/by-sa/4.0/'
const destination = registry.destinations.find(item => item.id === 'sk-duklianske-bojiste')
const region = regions.regions.find(item => item.id === 'sk-presov-region')

test('Dukla battlefield is an independent global landmark, not a child of a city', () => {
  assert.ok(destination)
  assert.equal(destination.name, 'Duklianske bojiště a památník')
  assert.equal(destination.type, 'landmark')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.route, slug)
  assert.equal(destination.source_file, 'functions/[lang]/places/slovakia/duklianske-bojiste.js')
  assert.deepEqual(destination.coordinates, { lat: Number(lat), lon: Number(lon) })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.ok(region && region.destination_ids.includes(destination.id))
})

test('All seven Dukla pages satisfy localized SSR, SEO, map, photo and story requirements', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { locale, slug, name: destination.localized_names[locale], lat, lon, entityType: 'TouristAttraction' }), [], locale)
    assert.ok(html.includes('view=map&country=SK&lat=' + lat + '&lon=' + lon + '&zoom=16&lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes(photoPage) && html.includes(photoSrc), locale + ': verified Commons image')
    assert.ok(html.includes('Pudelek') && html.includes('CC BY-SA 4.0'), locale + ': photo attribution and licence')
    assert.ok(html.includes(licenseUrl), locale + ': licence URL')
    assert.ok(html.includes('"latitude":' + lat + ',"longitude":' + lon), locale + ': structured coordinates')
    assert.ok(html.includes('href="/' + locale + '/places/slovakia"'), locale + ': country breadcrumb')
    assert.ok(html.includes('href="/' + locale + region.route + '"'), locale + ': region breadcrumb')
    assert.ok(html.includes('https://www.vhu.sk/dukla/'), locale + ': official source')
    assert.ok(!html.includes('/places/slovakia/vysny-komarnik'), locale + ': no artificial parent village')
    const match = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\\s\\S]*?<\\/h2><p>([\\s\\S]*?)<\\/p>/)
    assert.ok(match, locale + ': editorial story')
    const story = match[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ': story length ' + story.length)
  }
})

test('Dukla participates in the Europe-wide nearest-eight network', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const html = await destinationDiscoveryHtml(locale, 'sk-duklianske-bojiste')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale)
  }
})

test('Dukla is indexed in all seven sitemap locales exactly once and rejects unsupported locales', async () => {
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const url = 'https://europe-explorer.org/' + locale + slug
    assert.ok(sitemap.includes('<loc>' + url + '</loc>'), locale)
    assert.equal(sitemap.split('<loc>' + url + '</loc>').length - 1, 1, locale)
  }
  assert.equal((await onRequestGet({ params: { lang: 'pl' } })).status, 404)
})
