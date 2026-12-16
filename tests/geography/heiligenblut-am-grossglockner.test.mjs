import { installRelationAssetFetch } from './helpers/mock-relation-assets.mjs'
installRelationAssetFetch()
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { getDestinationRelations } from '../../functions/_lib/relations-loader.js'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { onRequestGet } from '../../functions/[lang]/places/austria/heiligenblut-am-grossglockner.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const id = 'at-heiligenblut-am-grossglockner'
const slug = '/places/austria/heiligenblut-am-grossglockner'
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations/at-heiligenblut-am-grossglockner.json', import.meta.url), 'utf8'))
const photoIndex = JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json', import.meta.url), 'utf8'))
const destination = registry.destinations.find(item => item.id === id)
const region = regions.regions.find(item => item.id === 'at-kaernten')
const contract = CURRENT_DESTINATION_PAGES.find(item => item.slug === slug)
const photo = 'https://commons.wikimedia.org/wiki/File:Heiligenblut_am_Gro%C3%9Fglockner_(2).JPG'

test('Heiligenblut am Großglockner is a standalone Carinthian city in the global network', () => {
  assert.ok(destination)
  assert.equal(destination.type, 'city')
  assert.equal(destination.significance_tier, 'tier_3')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.route, slug)
  assert.equal(destination.source_file, 'functions/[lang]/places/austria/heiligenblut-am-grossglockner.js')
  assert.deepEqual(destination.coordinates, { lat: 47.03937, lon: 12.84141 })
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
      locale, slug, name: 'Heiligenblut am Großglockner',
      lat: '47.039370', lon: '12.841410',
      mapLat: '47.039370', mapLon: '12.841410',
      entityType: 'City', storyMinLength: 700, storyMaxLength: 800
    }), [], locale + ': shared destination page contract')
    assert.ok(html.includes('country=AT&amp;lat=47.039370&amp;lon=12.841410&amp;zoom=15&amp;lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes(photo), locale + ': Wikimedia Commons source')
    assert.ok(html.includes('C.Stadler/Bwag') && html.includes('CC BY-SA 4.0'), locale + ': photo attribution and licence')
    assert.ok(html.includes('"latitude":47.03937,"longitude":12.84141'), locale + ': structured coordinates')
    const story = html.match(/<p class="story-text">([\s\S]*?)<\/p>/)?.[1]
    assert.ok(story, locale + ': editorial story')
    const decoded = story.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(decoded.length >= 700 && decoded.length <= 800, locale + ': story length ' + decoded.length)
    assert.ok(html.includes('width="3840" height="2560"'), locale + ': uncropped natural photo dimensions')
    assert.ok(html.includes('href="/' + locale + '/places/austria"'), locale + ': country breadcrumb')
    assert.ok(html.includes('href="/' + locale + '/places/austria/kaernten"'), locale + ': Carinthia breadcrumb')
  }
})

test('Heiligenblut am Großglockner has eight nearest eligible European destinations in every locale', async () => {
  assert.deepEqual(Object.keys(relations.locales), SUPPORTED_DESTINATION_LOCALES)
  const resolved = await getDestinationRelations(id)
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.equal(relations.locales[locale].length, 8, locale + ': eight global neighbours')
    assert.equal(resolved?.[locale]?.length, 8, locale + ': loaded nearest eight')
    const html = await destinationDiscoveryHtml(locale, id)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ': rendered nearest eight')
  }
})

test('The verified Heiligenblut photograph is present in the generated destination photo index', () => {
  assert.deepEqual(photoIndex.photos[id], {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Heiligenblut_am_Gro%C3%9Fglockner_%282%29.JPG/3840px-Heiligenblut_am_Gro%C3%9Fglockner_%282%29.JPG',
    filePage: photo,
    author: 'C.Stadler/Bwag',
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
