import { installRelationAssetFetch } from './helpers/mock-relation-assets.mjs'
installRelationAssetFetch()
import test from 'node:test'
import assert from 'node:assert/strict'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'
import { readFileSync } from 'node:fs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const registryRecord = registry.destinations.find(item => item.id === 'at-loretto')
const contractRecord = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/austria/loretto')

test('Loretto page uses its verified basilica photograph, map focus and pilgrimage history', async () => {
  assert.ok(registryRecord, 'Loretto exists in the canonical destination registry')
  assert.equal(registryRecord.route, '/places/austria/loretto')
  assert.deepEqual(registryRecord.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.ok(contractRecord, 'Loretto is included in the shared seven-locale page contract')
  const route = await import(new URL('../../functions/[lang]/places/austria/loretto.js', import.meta.url))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale + ' route responds successfully')
    const html = await response.text()
    const failures = inspectDestinationHtml(html, { locale, slug: contractRecord.slug, name: contractRecord.name, lat: contractRecord.lat, lon: contractRecord.lon, mapLat: contractRecord.mapLat, mapLon: contractRecord.mapLon, entityType: contractRecord.entityType })
    assert.deepEqual(failures, [], locale + ' shared page contract: ' + failures.join(', '))
    assert.ok(html.includes('Basilika_Loretto1.JPG'), locale + ' verified basilica photograph is present')
    assert.ok(html.includes('C.Stadler/Bwag') && html.includes('CC BY-SA 3.0 AT'), locale + ' photo attribution and license are present')
    assert.ok(html.includes('country=AT'), locale + ' map deep link targets Austria')
    assert.ok(html.includes('lat=47.914381') && html.includes('lon=16.516171') && html.includes('zoom=17'), locale + ' map deep link focuses the basilica and historic centre')
    assert.ok(html.includes('1644') && html.includes('1651') && html.includes('1997'), locale + ' local pilgrimage history is present')
    const start = html.indexOf('<p class="story-text">')
    const end = html.indexOf('</p>', start)
    assert.ok(start >= 0 && end > start, locale + ' editorial story is present')
    const story = html.slice(start + '<p class="story-text">'.length, end).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    assert.ok(html.includes('width="1280" height="905"'), locale + ' hero image keeps its verified natural aspect ratio')
  }
})
