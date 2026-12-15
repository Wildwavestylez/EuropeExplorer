import { installRelationAssetFetch } from './helpers/mock-relation-assets.mjs'
installRelationAssetFetch()
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
// This test runs after the main-branch geography workflow has generated the destination shard.
const relations = readJson('../../data/geography/relations/at-stegersbach.json')
const photoIndex = readJson('../../data/geography/destination-photos.json')
const destination = registry.destinations.find(item => item.id === 'at-stegersbach')
const contract = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/austria/stegersbach')

function extractStory(html) {
  const match = html.match(/<p class="story-text">([\s\S]*?)<\/p>/)
  assert.ok(match, 'Stegersbach editorial story must be rendered')
  return match[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Stegersbach renders the seven-language destination contract, verified church photograph and researched story', async () => {
  assert.ok(destination, 'Stegersbach exists in the canonical destination registry')
  assert.equal(destination.country_code, 'AT')
  assert.equal(destination.route, '/places/austria/stegersbach')
  assert.equal(destination.source_file, 'functions/[lang]/places/austria/stegersbach.js')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.discovery_scope, 'global')
  assert.deepEqual(destination.coordinates, { lat: 47.15972, lon: 16.16639 })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.ok(contract, 'Stegersbach is included in the shared seven-locale page contract')
  assert.deepEqual(photoIndex.photos['at-stegersbach'], { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Alt_und_Neu_Kirche_Stegersbach.JPG/1280px-Alt_und_Neu_Kirche_Stegersbach.JPG', filePage: 'https://commons.wikimedia.org/wiki/File:Alt_und_Neu_Kirche_Stegersbach.JPG', author: 'Nxr-at', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' }, 'verified hero photo metadata is in the generated image index')
  assert.deepEqual(Object.keys(relations.locales), SUPPORTED_DESTINATION_LOCALES, 'global relation shard covers all seven locales')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) assert.equal(relations.locales[locale].length, 8, locale + ' has exactly eight nearest eligible destinations')

  const route = await import(new URL('../../functions/[lang]/places/austria/stegersbach.js', import.meta.url))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale + ' route responds successfully')
    const html = await response.text()
    const failures = inspectDestinationHtml(html, { locale, slug: contract.slug, name: contract.name, lat: contract.lat, lon: contract.lon, mapLat: contract.mapLat, mapLon: contract.mapLon, entityType: contract.entityType })
    assert.deepEqual(failures, [], locale + ' shared page contract: ' + failures.join(', '))
    assert.ok(html.includes('Alt_und_Neu_Kirche_Stegersbach.JPG'), locale + ' verified church photograph is present')
    assert.ok(html.includes('Nxr-at') && html.includes('CC BY-SA 4.0'), locale + ' photo attribution and license are present')
    assert.ok(html.includes('country=AT'), locale + ' map deep link targets Austria')
    assert.ok(html.includes('lat=47.161486') && html.includes('lon=16.159333') && html.includes('zoom=16'), locale + ' map deep link focuses the two parish churches')
    for (const year of ['1289','1333','1391','1583','1636','1974','1989','1998']) assert.ok(html.includes(year), locale + ' includes researched local history year ' + year)
    const story = extractStory(html)
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    assert.ok(html.includes('width="1280" height="853"'), locale + ' hero image keeps its verified natural aspect ratio')
  }
})

test('Stegersbach has all seven localized canonical URLs in the sitemap', () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/austria/stegersbach'), locale + ' sitemap URL')
})
