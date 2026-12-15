import { installRelationAssetFetch } from './helpers/mock-relation-assets.mjs'
installRelationAssetFetch()
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const destination = registry.destinations.find(item => item.id === 'at-bad-tatzmannsdorf')
const region = regions.regions.find(item => item.id === 'at-burgenland')

test('Bad Tatzmannsdorf is an independent three-village spa municipality in Burgenland', () => {
  assert.ok(destination)
  assert.equal(destination.route, '/places/austria/bad-tatzmannsdorf')
  assert.equal(destination.type, 'city')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.deepEqual(destination.coordinates, { lat: 47.33489, lon: 16.22915 })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.ok(destination.editorial_notes.includes('Jormannsdorf a Sulzriegel'))
  assert.ok(destination.editorial_notes.includes('1620'))
  assert.ok(region?.destination_ids.includes(destination.id))
})

test('Bad Tatzmannsdorf uses its verified Wetschquelle photo, map focus and local spa history in all locales', async () => {
  const route = await import(new URL('../../functions/[lang]/places/austria/bad-tatzmannsdorf.js', import.meta.url))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale + ' route responds successfully')
    const html = await response.text()
    assert.ok(html.includes('Wetschquelle_-_2.jpg'), locale + ' representative spring photograph is present')
    assert.ok(html.includes('Haeferl') && html.includes('CC BY-SA 4.0'), locale + ' photo attribution and license are present')
    assert.ok(html.includes('country=AT') && html.includes('lat=47.335251') && html.includes('lon=16.229097') && html.includes('zoom=16'), locale + ' map deep link focuses the Kurpark')
    assert.ok(html.includes('1620') && html.includes('1650') && html.includes('1796') && html.includes('1889') && html.includes('1926'), locale + ' historical milestones are present')
    assert.ok(html.includes('class="story-text"'), locale + ' editorial story is present')
    const story = html.match(/<p class="story-text">([\s\S]*?)<\/p>/)?.[1] || ''
    const plainStory = story.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(plainStory.length >= 700 && plainStory.length <= 800, locale + ' story length is ' + plainStory.length)
    assert.equal((html.match(/class="cta"/g) || []).length, 1, locale + ' has one primary map CTA')
    assert.ok(html.indexOf('class="cta"') < html.indexOf('class="hero-photo"'), locale + ' map CTA precedes the hero photograph')
  }
  const unsupported = await route.onRequestGet({ params: { lang: 'pl' } })
  assert.equal(unsupported.status, 404)
})
