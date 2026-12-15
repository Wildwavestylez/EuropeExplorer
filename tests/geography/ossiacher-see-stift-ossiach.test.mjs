import { installRelationAssetFetch } from './helpers/mock-relation-assets.mjs'
installRelationAssetFetch()
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'
import { onRequestGet } from '../../functions/[lang]/places/austria/ossiacher-see-stift-ossiach.js'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations/at-ossiacher-see-stift-ossiach.json', import.meta.url), 'utf8'))
const photoIndex = JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json', import.meta.url), 'utf8'))
const slug = '/places/austria/ossiacher-see-stift-ossiach'
const id = 'at-ossiacher-see-stift-ossiach'
const name = 'Ossiacher See & Stift Ossiach'
const destination = registry.destinations.find(item => item.id === id)
const contract = CURRENT_DESTINATION_PAGES.find(item => item.slug === slug)
const photo = 'https://commons.wikimedia.org/wiki/File:Ossiacher_See,_K%C3%A4rnten_mit_Blick_zum_Stift_Ossiach.jpg'

test('Ossiacher See and Stift Ossiach are one independent global destination cluster', () => {
  assert.ok(destination)
  assert.equal(destination.name, 'Ossiacher See a Stift Ossiach – společná destinace')
  assert.equal(destination.type, 'destination_cluster')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.route, slug)
  assert.equal(destination.source_file, 'functions/[lang]/places/austria/ossiacher-see-stift-ossiach.js')
  assert.deepEqual(destination.coordinates, { lat: 46.668702, lon: 13.960528 })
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
      locale, slug, name, lat: '46.668702', lon: '13.960528',
      mapLat: '46.668702', mapLon: '13.960528', entityType: 'Place',
      storyMinLength: 700, storyMaxLength: 800
    }), [], locale + ': shared destination page contract')
    assert.ok(html.includes('country=AT&amp;lat=46.668702&amp;lon=13.960528&amp;zoom=12&amp;lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes(photo), locale + ': Wikimedia Commons source')
    assert.ok(html.includes('Naturpuur') && html.includes('CC BY 4.0'), locale + ': photo attribution and licence')
    assert.ok(html.includes('"latitude":46.668702,"longitude":13.960528'), locale + ': structured coordinates')
    const festivalName = { cs: 'Carinthischer Sommer', de: 'Carinthischen Sommer', en: 'Carinthian Summer', es: 'Carinthischer Sommer', fr: 'Carinthischer Sommer', it: 'Carinthischer Sommer', nl: 'Carinthischer Sommer' }[locale]
    assert.ok(html.includes(festivalName), locale + ': festival history')
    const story = html.match(/<p class="story-text">([\s\S]*?)<\/p>/)?.[1]
    assert.ok(story, locale + ': editorial story')
    const decoded = story.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(decoded.length >= 700 && decoded.length <= 800, locale + ': story length ' + decoded.length)
    assert.ok(html.includes('width="1280" height="836"'), locale + ': uncropped natural photo dimensions')
    assert.ok(html.includes('href="/' + locale + '/places/austria"'), locale + ': implemented country breadcrumb')
    assert.ok(html.includes('href="/' + locale + '/places/austria/kaernten"'), locale + ': implemented Carinthia breadcrumb')
  }
})

test('Ossiacher See and Stift Ossiach participate in the Europe-wide nearest-eight network', async () => {
  assert.deepEqual(Object.keys(relations.locales), SUPPORTED_DESTINATION_LOCALES)
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.equal(relations.locales[locale].length, 8, locale + ': eight global neighbours')
    const html = await destinationDiscoveryHtml(locale, id)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ': rendered nearest eight')
  }
})

test('The verified lake-and-abbey photograph is present in the generated destination photo index', () => {
  assert.deepEqual(photoIndex.photos[id], {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Ossiacher_See%2C_K%C3%A4rnten_mit_Blick_zum_Stift_Ossiach.jpg/1280px-Ossiacher_See%2C_K%C3%A4rnten_mit_Blick_zum_Stift_Ossiach.jpg',
    filePage: photo,
    author: 'Naturpuur',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'
  })
})

test('Ossiacher See and Stift Ossiach have all seven localized sitemap URLs', () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale)
  }
})

test('Unsupported locales are rejected', async () => {
  assert.equal((await onRequestGet({ params: { lang: 'pl' } })).status, 404)
})
