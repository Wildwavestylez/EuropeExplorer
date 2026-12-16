import { installRelationAssetFetch } from './helpers/mock-relation-assets.mjs'
installRelationAssetFetch()
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'
import { onRequestGet } from '../../functions/[lang]/places/austria/dreilaendereck.js'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations/at-dreilaendereck.json', import.meta.url), 'utf8'))
const photoIndex = JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json', import.meta.url), 'utf8'))
const slug = '/places/austria/dreilaendereck'
const id = 'at-dreilaendereck'
const destination = registry.destinations.find(item => item.id === id)
const contract = CURRENT_DESTINATION_PAGES.find(item => item.slug === slug)
const region = regions.regions.find(item => item.id === 'at-kaernten')
const photo = 'https://commons.wikimedia.org/wiki/File:Monument_Dreiländereck_20250831.jpg'

test('Dreiländereck is an independent global natural destination at the Austria–Italy–Slovenia tripoint', () => {
  assert.ok(destination)
  assert.equal(destination.name, 'Dreiländereck')
  assert.equal(destination.type, 'natural_place')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.route, slug)
  assert.equal(destination.source_file, 'functions/[lang]/places/austria/dreilaendereck.js')
  assert.deepEqual(destination.coordinates, { lat: 46.523031, lon: 13.714192 })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.ok(region.destination_ids.includes(id))
  assert.ok(contract)
})

test('All seven localized pages satisfy the shared SSR contract and editorial story length', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, {
      locale, slug, name: 'Dreiländereck', lat: '46.523031', lon: '13.714192',
      mapLat: '46.523031', mapLon: '13.714192', entityType: 'TouristDestination',
      storyMinLength: 700, storyMaxLength: 800
    }), [], locale + ': shared destination page contract')
    assert.ok(html.includes('country=AT&amp;lat=46.523031&amp;lon=13.714192&amp;zoom=15&amp;lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes(photo), locale + ': Wikimedia Commons source')
    assert.ok(html.includes('Marie-Lan Taÿ Pamart') && html.includes('CC BY 4.0'), locale + ': photo attribution and licence')
    assert.ok(html.includes('"latitude":46.523031,"longitude":13.714192'), locale + ': structured coordinates')
    const story = html.match(/<p class="story-text">([\s\S]*?)<\/p>/)?.[1]
    assert.ok(story, locale + ': editorial story')
    const decoded = story.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(decoded.length >= 700 && decoded.length <= 800, locale + ': story length ' + decoded.length)
    assert.ok(html.includes('width="960" height="1280"'), locale + ': uncropped natural photo dimensions')
    assert.ok(html.includes('href="/' + locale + '/places/austria"'), locale + ': country breadcrumb')
    assert.ok(html.includes('href="/' + locale + '/places/austria/kaernten"'), locale + ': Carinthia breadcrumb')
  }
})

test('Dreiländereck has exactly eight nearest eligible European destinations in every locale', async () => {
  assert.deepEqual(Object.keys(relations.locales), SUPPORTED_DESTINATION_LOCALES)
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.equal(relations.locales[locale].length, 8, locale + ': eight global neighbours')
    const html = await destinationDiscoveryHtml(locale, id)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ': rendered nearest eight')
  }
})

test('The verified Dreiländereck photograph is present in the generated destination photo index', () => {
  assert.deepEqual(photoIndex.photos[id], {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Monument_Dreil%C3%A4ndereck_20250831.jpg/960px-Monument_Dreil%C3%A4ndereck_20250831.jpg',
    filePage: photo,
    author: 'Marie-Lan Taÿ Pamart',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'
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
