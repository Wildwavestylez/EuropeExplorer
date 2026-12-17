import { installRelationAssetFetch } from './helpers/mock-relation-assets.mjs'
installRelationAssetFetch()
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'
const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const relations = readJson('../../data/geography/relations/at-st-anton-am-arlberg.json')
const photoIndex = readJson('../../data/geography/destination-photos.json')
const destination = registry.destinations.find(item => item.id === 'at-st-anton-am-arlberg')
const contract = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/austria/st-anton-am-arlberg')
function extractStory(html) {
  const match = html.match(/<p class="story-text">([\\s\\S]*?)<\\/p>/)
  assert.ok(match, 'St. Anton editorial story must be rendered')
  return match[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}
test('St. Anton am Arlberg renders seven localized SSR pages, photo and map focus', async () => {
  assert.ok(destination)
  assert.equal(destination.country_code, 'AT')
  assert.equal(destination.type, 'city')
  assert.equal(destination.route, '/places/austria/st-anton-am-arlberg')
  assert.equal(destination.source_file, 'seo-pages/places/austria/st-anton-am-arlberg.js')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.discovery_scope, 'global')
  assert.deepEqual(destination.coordinates, { lat: 47.1275, lon: 10.2687 })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.ok(contract)
  assert.deepEqual(photoIndex.photos['at-st-anton-am-arlberg'], { src: "https://commons.wikimedia.org/wiki/Special:FilePath/Pfarrkirche_St._Anton_am_Arlberg.jpg?width=1280", filePage: "https://commons.wikimedia.org/wiki/File:Pfarrkirche_St._Anton_am_Arlberg.jpg", author: "Gemeinde St. Anton am Arlberg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" })
  assert.deepEqual(Object.keys(relations.locales), SUPPORTED_DESTINATION_LOCALES)
  for (const locale of SUPPORTED_DESTINATION_LOCALES) assert.equal(relations.locales[locale].length, 8, locale + ' has eight nearest destinations')
  const route = await import(new URL('../../seo-pages/places/austria/st-anton-am-arlberg.js', import.meta.url))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, { locale, slug: contract.slug, name: contract.name, lat: contract.lat, lon: contract.lon, mapLat: contract.mapLat, mapLon: contract.mapLon, entityType: contract.entityType })
    assert.deepEqual(failures, [], locale + ': ' + failures.join(', '))
    assert.ok(html.includes('country=AT'), locale + ' map deep link targets Austria')
    assert.ok(html.includes('lat=47.1275') && html.includes('lon=10.2687') && html.includes('zoom=15'), locale + ' map deep link focuses St. Anton')
    assert.ok(html.includes('Pfarrkirche_St._Anton_am_Arlberg.jpg'), locale + ' hero photo is present')
    assert.ok(html.includes('Gemeinde St. Anton am Arlberg') && html.includes('CC BY-SA 4.0'), locale + ' photo attribution and license are present')
    for (const year of ['1884','1901','1904','1921']) assert.ok(html.includes(year), locale + ' includes researched history ' + year)
    const story = extractStory(html)
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    assert.ok(html.includes('width="1280" height="852"'), locale + ' photo natural aspect ratio')
  }
})
test('St. Anton am Arlberg has all seven localized canonical URLs in sitemap', () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/austria/st-anton-am-arlberg'), locale)
})
