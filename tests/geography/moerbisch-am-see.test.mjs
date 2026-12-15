import { installRelationAssetFetch } from './helpers/mock-relation-assets.mjs'
installRelationAssetFetch()
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations/at-moerbisch-am-see.json', import.meta.url), 'utf8'))
const photoIndex = JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json', import.meta.url), 'utf8'))
const destination = registry.destinations.find(item => item.id === 'at-moerbisch-am-see')
const contract = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/austria/moerbisch-am-see')

function extractStory(html) {
  const match = html.match(/<p class="story-text">([\s\S]*?)<\/p>/)
  assert.ok(match, 'Mörbisch editorial story must be rendered')
  return match[1]
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
}

test('Mörbisch am See renders the seven-language destination contract, lake-stage photo and researched story', async () => {
  assert.ok(destination, 'Mörbisch exists in the canonical destination registry')
  assert.equal(destination.country_code, 'AT')
  assert.equal(destination.route, '/places/austria/moerbisch-am-see')
  assert.equal(destination.source_file, 'functions/[lang]/places/austria/moerbisch-am-see.js')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.discovery_scope, 'global')
  assert.deepEqual(destination.coordinates, { lat: 47.75, lon: 16.66667 })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.ok(contract, 'Mörbisch is included in the shared seven-locale page contract')
  assert.deepEqual(Object.keys(relations.locales), SUPPORTED_DESTINATION_LOCALES, 'global relation shard covers all seven locales')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) assert.equal(relations.locales[locale].length, 8, locale + ' has exactly eight nearest eligible destinations')
  assert.deepEqual(photoIndex.photos['at-moerbisch-am-see'], { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/M%C3%B6rbisch_am_See%2C_Blick_zur_Seeb%C3%BChne.jpg/1280px-M%C3%B6rbisch_am_See%2C_Blick_zur_Seeb%C3%BChne.jpg', filePage: 'https://commons.wikimedia.org/wiki/File:M%C3%B6rbisch_am_See,_Blick_zur_Seeb%C3%BChne.jpg', author: 'Dguendel', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/' }, 'verified hero photo metadata is in the generated image index')

  const route = await import(new URL('../../functions/[lang]/places/austria/moerbisch-am-see.js', import.meta.url))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale + ' route responds successfully')
    const html = await response.text()
    const failures = inspectDestinationHtml(html, { locale, slug: contract.slug, name: contract.name, lat: contract.lat, lon: contract.lon, mapLat: contract.mapLat, mapLon: contract.mapLon, entityType: contract.entityType })
    assert.deepEqual(failures, [], locale + ' shared page contract: ' + failures.join(', '))
    assert.ok(html.includes('M%C3%B6rbisch_am_See%2C_Blick_zur_Seeb%C3%BChne.jpg'), locale + ' verified lake-stage photograph is present')
    assert.ok(html.includes('Dguendel') && html.includes('CC BY 3.0'), locale + ' photo attribution and license are present')
    assert.ok(html.includes('country=AT'), locale + ' map deep link targets Austria')
    assert.ok(html.includes('lat=47.753853') && html.includes('lon=16.698207') && html.includes('zoom=16'), locale + ' map deep link focuses the lake-stage visitor area')
    assert.ok(html.includes('1254') && html.includes('1957') && html.includes('Hofgassen'), locale + ' local history and settlement structure are present')
    assert.ok(html.includes('UNESCO'), locale + ' UNESCO cultural landscape is mentioned')
    const story = extractStory(html)
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    assert.ok(html.includes('width="1280" height="795"'), locale + ' hero image keeps its verified natural aspect ratio')
  }
})

test('Mörbisch and Loretto have all seven localized canonical URLs in the sitemap', () => {
  for (const slug of ['/places/austria/moerbisch-am-see', '/places/austria/loretto']) {
    for (const locale of SUPPORTED_DESTINATION_LOCALES) {
      assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale + ' sitemap URL ' + slug)
    }
  }
})
