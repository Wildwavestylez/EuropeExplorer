import { installRelationAssetFetch } from './helpers/mock-relation-assets.mjs'
installRelationAssetFetch()
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations/at-neufeld-an-der-leitha.json', import.meta.url), 'utf8'))
const photoIndex = JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json', import.meta.url), 'utf8'))
const destination = registry.destinations.find(item => item.id === 'at-neufeld-an-der-leitha')
const contract = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/austria/neufeld-an-der-leitha')

function extractStory(html) {
  const match = html.match(/<p class="story-text">([\s\S]*?)<\/p>/)
  assert.ok(match, 'Neufeld editorial story must be rendered')
  return match[1]
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
}

test('Neufeld am See renders the seven-language destination contract, clock-tower photo and researched story', async () => {
  assert.ok(destination, 'Neufeld exists in the canonical destination registry')
  assert.equal(destination.country_code, 'AT')
  assert.equal(destination.route, '/places/austria/neufeld-an-der-leitha')
  assert.equal(destination.source_file, 'functions/[lang]/places/austria/neufeld-an-der-leitha.js')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.discovery_scope, 'global')
  assert.deepEqual(destination.coordinates, { lat: 47.86778, lon: 16.37667 })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.ok(contract, 'Neufeld is included in the shared seven-locale page contract')
  assert.deepEqual(photoIndex.photos['at-neufeld-an-der-leitha'], { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/20160807_Neufeld_Leitha_Uhrturm.jpg/1280px-20160807_Neufeld_Leitha_Uhrturm.jpg', filePage: 'https://commons.wikimedia.org/wiki/File:20160807_Neufeld_Leitha_Uhrturm.jpg', author: 'Giacomo1970', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' }, 'verified hero photo metadata is in the generated image index')
  assert.deepEqual(Object.keys(relations.locales), SUPPORTED_DESTINATION_LOCALES, 'global relation shard covers all seven locales')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) assert.equal(relations.locales[locale].length, 8, locale + ' has exactly eight nearest eligible destinations')
  assert.deepEqual(photoIndex.photos['at-neufeld-an-der-leitha'], { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/20160807_Neufeld_Leitha_Uhrturm.jpg/1280px-20160807_Neufeld_Leitha_Uhrturm.jpg', filePage: 'https://commons.wikimedia.org/wiki/File:M%C3%B6rbisch_am_See,_Blick_zur_Seeb%C3%BChne.jpg', author: 'Giacomo1970', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/' }, 'verified hero photo metadata is in the generated image index')

  const route = await import(new URL('../../functions/[lang]/places/austria/neufeld-an-der-leitha.js', import.meta.url))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale + ' route responds successfully')
    const html = await response.text()
    const failures = inspectDestinationHtml(html, { locale, slug: contract.slug, name: contract.name, lat: contract.lat, lon: contract.lon, mapLat: contract.mapLat, mapLon: contract.mapLon, entityType: contract.entityType })
    assert.deepEqual(failures, [], locale + ' shared page contract: ' + failures.join(', '))
    assert.ok(html.includes('20160807_Neufeld_Leitha_Uhrturm.jpg'), locale + ' verified clock-tower photograph is present')
    assert.ok(html.includes('Giacomo1970') && html.includes('CC BY-SA 3.0'), locale + ' photo attribution and license are present')
    assert.ok(html.includes('country=AT'), locale + ' map deep link targets Austria')
    assert.ok(html.includes('lat=47.870828') && html.includes('lon=16.378789') && html.includes('zoom=16'), locale + ' map deep link focuses the clock-tower area')
    assert.ok(html.includes('1932') && html.includes('1886') && html.includes('Uhrturm'), locale + ' local history and settlement structure are present')
    assert.ok(html.includes('Neufelder See'), locale + ' Neufelder See cultural landscape is mentioned')
    const story = extractStory(html)
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    assert.ok(html.includes('width="1280" height="1280"'), locale + ' hero image keeps its verified natural aspect ratio')
  }
})

test('Neufeld and Loretto have all seven localized canonical URLs in the sitemap', () => {
  for (const slug of ['/places/austria/neufeld-an-der-leitha', '/places/austria/loretto']) {
    for (const locale of SUPPORTED_DESTINATION_LOCALES) {
      assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale + ' sitemap URL ' + slug)
    }
  }
})
