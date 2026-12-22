import { installRelationAssetFetch } from './helpers/mock-relation-assets.mjs'
installRelationAssetFetch()
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'
const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const relations = readJson('../../data/geography/relations/at-nauders.json')
const photoIndex = readJson('../../data/geography/destination-photos.json')
const destination = registry.destinations.find(item => item.id === 'at-nauders')
const contract = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/austria/nauders')
function extractStory(html) {
  const match = html.match(/<p class="story-text">([\s\S]*?)<\/p>/)
  assert.ok(match, 'Nauders editorial story must be rendered')
  return match[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}
test('Nauders renders the seven-language destination contract, castle photograph and map focus', async () => {
  // The main-branch geography workflow creates the destination relation shard before this focused test runs.
  assert.ok(destination)
  assert.equal(destination.country_code, 'AT')
  assert.equal(destination.type, 'city')
  assert.equal(destination.route, '/places/austria/nauders')
  assert.equal(destination.source_file, 'seo-pages/places/austria/nauders.js')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.discovery_scope, 'global')
  assert.deepEqual(destination.coordinates, { lat: 46.891223, lon: 10.501921 })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.ok(contract)
  assert.deepEqual(photoIndex.photos['at-nauders'], { src: "https://commons.wikimedia.org/wiki/Special:FilePath/Schloss_Naudersberg_16.9.2012.JPG?width=1280", filePage: "https://commons.wikimedia.org/wiki/File:Schloss_Naudersberg_16.9.2012.JPG", author: "Stefan (Citylights)", license: "CC BY-SA 3.0 AT", licenseUrl: "https://creativecommons.org/licenses/by/3.0/at/" })
  assert.deepEqual(Object.keys(relations.locales), SUPPORTED_DESTINATION_LOCALES)
  for (const locale of SUPPORTED_DESTINATION_LOCALES) assert.equal(relations.locales[locale].length, 8, locale + ' has eight nearest destinations')
  const route = await import(new URL('../../seo-pages/places/austria/nauders.js', import.meta.url))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, { locale, slug: contract.slug, name: contract.name, lat: contract.lat, lon: contract.lon, mapLat: contract.mapLat, mapLon: contract.mapLon, entityType: contract.entityType })
    assert.deepEqual(failures, [], locale + ': ' + failures.join(', '))
    assert.ok(html.includes('country=AT'), locale + ' map deep link targets Austria')
    assert.ok(html.includes('lat=46.891223') && html.includes('lon=10.501921') && html.includes('zoom=16'), locale + ' map deep link focuses Nauders')
    assert.ok(html.includes('Schloss_Naudersberg_16.9.2012.JPG'), locale + ' hero photo is present')
    assert.ok(html.includes('Stefan (Citylights)') && html.includes('CC BY-SA 3.0 AT'), locale + ' photo attribution and license are present')
    for (const year of ['1150','1325','1919']) assert.ok(html.includes(year), locale + ' includes researched history ' + year)
    const story = extractStory(html)
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    assert.ok(html.includes('width="1280" height="852"'), locale + ' photo natural aspect ratio')
  }
})
test('Nauders has all seven localized canonical URLs in sitemap', () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/austria/nauders'), locale)
})
