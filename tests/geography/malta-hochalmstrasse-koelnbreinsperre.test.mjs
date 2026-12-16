import { installRelationAssetFetch } from './helpers/mock-relation-assets.mjs'
installRelationAssetFetch()
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'
import { onRequestGet } from '../../functions/[lang]/places/austria/malta-hochalmstrasse-koelnbreinsperre.js'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations/at-malta-hochalmstrasse-koelnbreinsperre.json', import.meta.url), 'utf8'))
const photoIndex = JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json', import.meta.url), 'utf8'))
const slug = '/places/austria/malta-hochalmstrasse-koelnbreinsperre'
const id = 'at-malta-hochalmstrasse-koelnbreinsperre'
const name = 'Malta High Alpine Road and Kölnbrein Dam'
const destination = registry.destinations.find(item => item.id === id)
const contract = CURRENT_DESTINATION_PAGES.find(item => item.slug === slug)
const photo = 'https://commons.wikimedia.org/wiki/File:K%C3%B6lnbreinsperre.jpg'

test('Malta High Alpine Road and Kölnbrein Dam form one independent global destination cluster', () => {
  assert.ok(destination)
  assert.equal(destination.name, 'Malta Hochalmstraße a Kölnbreinsperre – společná destinace')
  assert.equal(destination.type, 'destination_cluster')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.route, slug)
  assert.equal(destination.source_file, 'functions/[lang]/places/austria/malta-hochalmstrasse-koelnbreinsperre.js')
  assert.deepEqual(destination.coordinates, { lat: 47.079, lon: 13.338 })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.ok(contract)
})

test('All seven localized pages satisfy the shared SSR contract and story length', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, {
      locale, slug, name, lat: '47.0790', lon: '13.3380',
      mapLat: '47.0790', mapLon: '13.3380', entityType: 'TouristDestination',
      storyMinLength: 700, storyMaxLength: 800
    }), [], locale + ': shared destination page contract')
    assert.ok(html.includes('country=AT&amp;lat=47.0790&amp;lon=13.3380&amp;zoom=13&amp;lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes(photo), locale + ': Wikimedia Commons source')
    assert.ok(html.includes('Franz Egger') && html.includes('CC BY-SA 3.0'), locale + ': photo attribution and licence')
    assert.ok(html.includes('"latitude":47.079,"longitude":13.338'), locale + ': structured coordinates')
    const story = html.match(/<p class="story-text">([\s\S]*?)<\/p>/)?.[1]
    assert.ok(story, locale + ': editorial story')
    const decoded = story.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(decoded.length >= 700 && decoded.length <= 800, locale + ': story length ' + decoded.length)
    assert.ok(html.includes('width="1280" height="960"'), locale + ': uncropped natural photo dimensions')
    assert.ok(html.includes('href="/' + locale + '/places/austria"'), locale + ': country breadcrumb')
    assert.ok(html.includes('href="/' + locale + '/places/austria/kaernten"'), locale + ': Carinthia breadcrumb')
  }
})

test('The combined road and dam are present in the global nearest-eight network', async () => {
  assert.deepEqual(Object.keys(relations.locales), SUPPORTED_DESTINATION_LOCALES)
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.equal(relations.locales[locale].length, 8, locale + ': eight global neighbours')
    const html = await destinationDiscoveryHtml(locale, id)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ': rendered nearest eight')
  }
})

test('The verified Kölnbreinsperre photograph is present in the generated destination photo index', () => {
  assert.deepEqual(photoIndex.photos[id], {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/K%C3%B6lnbreinsperre.jpg/1280px-K%C3%B6lnbreinsperre.jpg',
    filePage: photo,
    author: 'Franz Egger',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
  })
})

test('The destination has all seven localized sitemap URLs', () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale)
  }
})

test('Unsupported locales are rejected', async () => {
  assert.equal((await onRequestGet({ params: { lang: 'pl' } })).status, 404)
})
