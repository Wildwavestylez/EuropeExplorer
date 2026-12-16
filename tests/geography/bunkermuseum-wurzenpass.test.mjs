import { installRelationAssetFetch } from './helpers/mock-relation-assets.mjs'
installRelationAssetFetch()
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'
import { onRequestGet } from '../../functions/[lang]/places/austria/bunkermuseum-wurzenpass.js'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations/at-bunkermuseum-wurzenpass.json', import.meta.url), 'utf8'))
const photoIndex = JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json', import.meta.url), 'utf8'))
const slug = '/places/austria/bunkermuseum-wurzenpass'
const id = 'at-bunkermuseum-wurzenpass'
const destination = registry.destinations.find(item => item.id === id)
const contract = CURRENT_DESTINATION_PAGES.find(item => item.slug === slug)
const region = regions.regions.find(item => item.id === 'at-kaernten')
const photo = 'https://commons.wikimedia.org/wiki/File:Anlage_Sperrstellung_Wurzenpass.jpg'
const photoSrc = 'https://upload.wikimedia.org/wikipedia/commons/5/5d/Anlage_Sperrstellung_Wurzenpass.jpg'

test('Bunkermuseum Wurzenpass is a standalone global museum destination in Carinthia', () => {
  assert.ok(destination)
  assert.equal(destination.name, 'Bunkermuseum Wurzenpass')
  assert.equal(destination.type, 'museum')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.route, slug)
  assert.equal(destination.source_file, 'functions/[lang]/places/austria/bunkermuseum-wurzenpass.js')
  assert.deepEqual(destination.coordinates, { lat: 46.53523, lon: 13.74665 })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.ok(region.destination_ids.includes(id))
  assert.ok(contract)
})

test('All seven localized pages satisfy the shared SSR contract and editorial story length', async () => {
  const names = Object.fromEntries(SUPPORTED_DESTINATION_LOCALES.map(locale => [locale, 'Bunkermuseum Wurzenpass']))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, {
      locale, slug, name: names[locale], lat: '46.53523', lon: '13.74665',
      mapLat: '46.53523', mapLon: '13.74665', entityType: 'Museum',
      storyMinLength: 700, storyMaxLength: 800
    }), [], locale + ': shared destination page contract')
    assert.ok(html.includes('country=AT&amp;lat=46.53523&amp;lon=13.74665&amp;zoom=16&amp;lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes(photoSrc), locale + ': verified Wikimedia Commons source')
    assert.ok(html.includes('Naturpuur') && html.includes('CC BY-SA 4.0'), locale + ': photo attribution and licence')
    assert.ok(html.includes('"latitude":46.53523,"longitude":13.74665'), locale + ': structured coordinates')
    assert.ok(html.includes('width="1500" height="875"'), locale + ': natural photo dimensions')
    assert.ok(html.includes('href="/' + locale + '/places/austria"'), locale + ': country breadcrumb')
    assert.ok(html.includes('href="/' + locale + '/places/austria/kaernten"'), locale + ': Carinthia breadcrumb')
    assert.ok(html.includes('href="https://bunkermuseum.at/"'), locale + ': official visitor-information link')
    assert.ok(html.includes('Krainberg 73, 9587 Riegersdorf, Austria'), locale + ': verified visitor address')
  }
})

test('The destination has exactly eight nearest eligible European destinations in every locale', async () => {
  assert.deepEqual(Object.keys(relations.locales), SUPPORTED_DESTINATION_LOCALES)
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.equal(relations.locales[locale].length, 8, locale + ': eight global neighbours')
    const html = await destinationDiscoveryHtml(locale, id)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ': rendered nearest eight')
  }
})

test('The verified Wurzenpass hero photograph is present in the generated destination photo index', () => {
  assert.deepEqual(photoIndex.photos[id], {
    src: photoSrc,
    filePage: photo,
    author: 'Naturpuur',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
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
