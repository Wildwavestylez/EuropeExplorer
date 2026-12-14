import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/slovakia/spisska-nova-ves.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/slovakia/spisska-nova-ves')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const destinationPhotos = JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const photoSrc = 'https://upload.wikimedia.org/wikipedia/commons/4/47/Spi%C5%A1sk%C3%A1_Nov%C3%A1_Ves_-_centrum.jpg'

test('Spišská Nová Ves is registered as a standalone global city in the Košice Region', () => {
  assert.ok(page, 'destination is included in the shared seven-locale page contract')
  const destination = registry.destinations.find(item => item.id === 'sk-spisska-nova-ves')
  assert.ok(destination)
  assert.equal(destination.type, 'city')
  assert.equal(destination.country_code, 'SK')
  assert.equal(destination.route, '/places/slovakia/spisska-nova-ves')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.equal(destination.indexing_status, 'unknown')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.deepEqual(destination.coordinates, { lat: 48.943689, lon: 20.568331 })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  const region = regions.regions.find(item => item.id === 'sk-kosice-region')
  assert.ok(region && region.destination_ids.includes(destination.id))
  assert.equal(destinationPhotos.photos?.['sk-spisska-nova-ves']?.author, 'Pudelek')
  assert.equal(destinationPhotos.photos?.['sk-spisska-nova-ves']?.license, 'CC BY-SA 3.0')
})

test('All seven localized pages satisfy the shared SSR contract and show the verified landmark photograph', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale + ' destination page contract')
    assert.ok(html.includes(photoSrc), locale + ' uses the verified town-centre photograph')
    assert.ok(html.includes('Pudelek') && html.includes('CC BY-SA 3.0') && html.includes('https://creativecommons.org/licenses/by-sa/3.0/'), locale + ' photo attribution and licence')
    assert.ok(html.includes('width="3104" height="2048"'), locale + ' preserves the full uncropped photograph dimensions')
    assert.ok(html.includes('country=SK') && html.includes('lat=48.943689') && html.includes('lon=20.568331') && html.includes('zoom=16'), locale + ' map deep link is focused on Radničné námestie')
    assert.ok(html.includes('id="destination-discovery"'), locale + ' includes the Europe-wide nearest-eight section')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ' displays eight nearest destinations')
    const storySection = html.split('<section class="story"')[1] || ''
    const story = storySection.split('<p>')[1]?.split('</p>')[0] || ''
    const plainStory = story.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(plainStory.length >= 700 && plainStory.length <= 800, locale + ' story length is ' + plainStory.length)
    for (const fact of ['1268', '87']) assert.ok(plainStory.includes(fact), locale + ' story includes ' + fact)
    assert.equal(sitemap.split('https://europe-explorer.org/' + locale + '/places/slovakia/spisska-nova-ves').length - 1, 1, locale + ' has one sitemap URL')
  }
})

test('Unsupported locales return 404', async () => {
  assert.equal((await onRequestGet({ params: { lang: 'pl' } })).status, 404)
})
