import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequestGet } from '../../functions/[lang]/places/austria/liezen.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/austria/liezen')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const destinationPhotos = JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json', import.meta.url), 'utf8'))
const relationShard = JSON.parse(readFileSync(new URL('../../data/geography/relations/at-liezen.json', import.meta.url), 'utf8'))
setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })

test('Liezen is a standalone Styria city page with seven localized variants', async () => {
  assert.ok(page, 'Liezen is included in the shared destination page contract')
  const destination = registry.destinations.find(item => item.id === 'at-liezen')
  assert.ok(destination, 'Liezen exists in the destination registry')
  assert.equal(destination.route, '/places/austria/liezen')
  assert.equal(destination.parent_id, null, 'Liezen is a standalone city, not a child page')
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  const region = regions.regions.find(item => item.id === 'at-steiermark')
  assert.ok(region?.destination_ids.includes('at-liezen'), 'Liezen belongs to the implemented Styria regional guide')
  assert.equal(destinationPhotos.photos?.['at-liezen']?.author, 'Isiwal')
  assert.equal(destinationPhotos.photos?.['at-liezen']?.license, 'CC BY-SA 3.0 AT')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const neighbours = relationShard.locales?.[locale]
    assert.equal(neighbours?.length, 8, 'Liezen has eight generated nearest destinations for ' + locale)
    assert.equal(new Set(neighbours.map(item => item.id)).size, 8, 'Liezen neighbours are unique for ' + locale)
    assert.ok(neighbours.every(item => item.id !== 'at-liezen'), 'Liezen does not link to itself for ' + locale)
  }
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Liezen returns HTTP 200 for ' + locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { locale, ...page }), [], 'shared page contract for ' + locale)
    assert.ok(html.includes('country=AT') && html.includes('zoom=16'), 'map deep link is focused on Liezen for ' + locale)
    assert.ok(html.includes('Liezen_Kath_Pfarrkirche.JPG'), 'Liezen-specific hero photograph is present for ' + locale)
    assert.ok(html.includes('Isiwal') && html.includes('CC BY-SA 3.0 AT'), 'photo attribution and licence are present for ' + locale)
    assert.ok(html.includes('id="destination-discovery"'), 'Europe-wide discovery section is rendered for ' + locale)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'Liezen shows eight nearest destinations for ' + locale)
    const story = html.match(/<section class="story"[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>/)?.[1] || ''
    const plainStory = story.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(plainStory.length >= 700 && plainStory.length <= 800, locale + ' story length is ' + plainStory.length)
  }
})
