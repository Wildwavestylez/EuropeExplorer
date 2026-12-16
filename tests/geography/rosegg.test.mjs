import { installRelationAssetFetch } from './helpers/mock-relation-assets.mjs'
installRelationAssetFetch()
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'
import { onRequestGet } from '../../functions/[lang]/places/austria/rosegg.js'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const photoIndex = JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json', import.meta.url), 'utf8'))
const relationShard = JSON.parse(readFileSync(new URL('../../data/geography/relations/at-rosegg.json', import.meta.url), 'utf8'))
const slug = '/places/austria/rosegg'
const id = 'at-rosegg'
const destination = registry.destinations.find(item => item.id === id)
const region = regions.regions.find(item => item.id === 'at-kaernten')
const photoSrc = 'https://upload.wikimedia.org/wikipedia/commons/5/5b/Schloss_Rosegg%2C_Lukretia%2C_Anwesen_der_Familie_von_und_zu_Liechtenstein%2C_mit_einem_begehbaren_Labyrinth%2C_K%C3%A4rnten.jpg'
const photoPage = 'https://commons.wikimedia.org/wiki/File:Schloss_Rosegg,_Lukretia,_Anwesen_der_Familie_von_und_zu_Liechtenstein,_mit_einem_begehbaren_Labyrinth,_Kärnten.jpg'

setRelationAssets({
  fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } })
})

test('Rosegg is one standalone combined destination, not a town hub or three duplicate pages', () => {
  assert.ok(destination)
  assert.equal(destination.name, 'Rosegg')
  assert.equal(destination.type, 'destination_cluster')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.route, slug)
  assert.equal(destination.source_file, 'functions/[lang]/places/austria/rosegg.js')
  assert.deepEqual(destination.coordinates, { lat: 46.591494, lon: 14.024287 })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.ok(region.destination_ids.includes(id))
  assert.equal(registry.destinations.filter(item => item.route === slug).length, 1)
})

test('All seven localized server responses satisfy the shared page contract and photo attribution', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, {
      locale, slug, name: 'Rosegg',
      lat: '46.591494', lon: '14.024287',
      mapLat: '46.591494', mapLon: '14.024287',
      entityType: 'TouristDestination',
      storyMinLength: 700, storyMaxLength: 800
    }), [], locale + ': destination-page contract')
    assert.ok(html.includes(photoSrc), locale + ': verified Wikimedia Commons hero image')
    assert.ok(html.includes(photoPage), locale + ': source file attribution')
    assert.ok(html.includes('Naturpuur') && html.includes('CC BY-SA 4.0'), locale + ': author and licence')
    assert.ok(html.includes('width="4319" height="2479"'), locale + ': original image dimensions')
    assert.ok(html.includes('country=AT&amp;lat=46.591494&amp;lon=14.024287&amp;zoom=16&amp;lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes('id="destination-discovery"'), locale + ': Europe-wide discovery section')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ': exactly eight nearest destinations')
    assert.ok(html.includes('https://www.rosegg.at/oeffnungszeiten-preise/'), locale + ': official visitor information')
  }
})

test('Generated geography and image indexes include Rosegg consistently', () => {
  assert.equal(relationShard.destination_id, id)
  for (const locale of SUPPORTED_DESTINATION_LOCALES) assert.equal(relationShard.locales[locale].length, 8, locale)
  assert.deepEqual(photoIndex.photos[id], {
    src: photoSrc,
    filePage: photoPage,
    author: 'Naturpuur',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
  })
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale + ': sitemap URL')
  }
})

test('Unsupported locales are rejected', async () => {
  assert.equal((await onRequestGet({ params: { lang: 'pl' } })).status, 404)
})
