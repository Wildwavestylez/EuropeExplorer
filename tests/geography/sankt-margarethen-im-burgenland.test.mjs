import { installRelationAssetFetch } from './helpers/mock-relation-assets.mjs'
installRelationAssetFetch()
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations/at-sankt-margarethen-im-burgenland.json', import.meta.url), 'utf8'))
const photoIndex = JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json', import.meta.url), 'utf8'))
const destination = registry.destinations.find(item => item.id === 'at-sankt-margarethen-im-burgenland')
const contract = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/austria/sankt-margarethen-im-burgenland')

function extractStory(html) {
  const match = html.match(/<p class="story-text">([\s\S]*?)<\/p>/)
  assert.ok(match, 'Sankt Margarethen editorial story must be rendered')
  return match[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Sankt Margarethen renders seven localized pages, verified quarry photo and researched story', async () => {
  assert.ok(destination, 'Sankt Margarethen exists in the canonical destination registry')
  assert.equal(destination.country_code, 'AT')
  assert.equal(destination.route, '/places/austria/sankt-margarethen-im-burgenland')
  assert.equal(destination.source_file, 'functions/[lang]/places/austria/sankt-margarethen-im-burgenland.js')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.discovery_scope, 'global')
  assert.deepEqual(destination.coordinates, { lat: 47.802953, lon: 16.606156 })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.ok(contract, 'Sankt Margarethen is included in the shared seven-locale page contract')
  assert.deepEqual(Object.keys(relations.locales), SUPPORTED_DESTINATION_LOCALES, 'global relation shard covers all seven locales')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) assert.equal(relations.locales[locale].length, 8, locale + ' has exactly eight nearest eligible destinations')
  assert.deepEqual(photoIndex.photos['at-sankt-margarethen-im-burgenland'], { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/St._Margarethen_Quarry%2C_20220425_0853_4933.jpg/1280px-St._Margarethen_Quarry_20220425_0853_4933.jpg', filePage: 'https://commons.wikimedia.org/wiki/File:St._Margarethen_Quarry,_20220425_0853_4933.jpg', author: 'Jakub Hałun', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' }, 'verified hero photo metadata is in the destination photo index')

  const route = await import(new URL('../../functions/[lang]/places/austria/sankt-margarethen-im-burgenland.js', import.meta.url))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale + ' route responds successfully')
    const html = await response.text()
    const failures = inspectDestinationHtml(html, { locale, slug: contract.slug, name: contract.name, lat: contract.lat, lon: contract.lon, mapLat: contract.mapLat, mapLon: contract.mapLon, entityType: contract.entityType })
    assert.deepEqual(failures, [], locale + ' shared page contract: ' + failures.join(', '))
    assert.ok(html.includes('St._Margarethen_Quarry'), locale + ' verified quarry photograph is present')
    assert.ok(html.includes('Jakub Hałun') && html.includes('CC BY-SA 4.0'), locale + ' photo attribution and license are present')
    assert.ok(html.includes('country=AT'), locale + ' map deep link targets Austria')
    assert.ok(html.includes('lat=47.802953') && html.includes('lon=16.606156') && html.includes('zoom=16'), locale + ' map deep link focuses the main square')
    assert.ok(html.includes('1232') && html.includes('1961') && html.includes('1996') && html.includes('Römersteinbruch'), locale + ' local history and quarry story are present')
    assert.ok(html.includes('UNESCO'), locale + ' UNESCO cultural landscape is mentioned')
    if (locale === 'en') assert.ok(html.includes('not securely documented as a Roman quarry'), 'English story avoids presenting the quarry name as proof of Roman-era extraction')
    const story = extractStory(html)
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    assert.ok(html.includes('width="1280" height="854"'), locale + ' hero image keeps its verified natural aspect ratio')
  }
})

test('Sankt Margarethen has all seven localized canonical URLs in the sitemap', () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/austria/sankt-margarethen-im-burgenland'), locale + ' sitemap URL')
  }
})
