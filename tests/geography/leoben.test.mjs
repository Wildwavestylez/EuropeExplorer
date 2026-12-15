import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequestGet } from '../../functions/[lang]/places/austria/leoben.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/austria/leoben')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const destinationPhotos = JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json', import.meta.url), 'utf8'))
const relationShard = JSON.parse(readFileSync(new URL('../../data/geography/relations/at-leoben.json', import.meta.url), 'utf8'))
setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })

test('Leoben is a standalone Styria city page with seven localized variants', async () => {
  assert.ok(page, 'Leoben is included in the shared destination page contract')
  const destination = registry.destinations.find(item => item.id === 'at-leoben')
  assert.ok(destination, 'Leoben exists in the destination registry')
  assert.equal(destination.route, '/places/austria/leoben')
  assert.equal(destination.parent_id, null, 'Leoben is a standalone city, not a child page')
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  const region = regions.regions.find(item => item.id === 'at-steiermark')
  assert.ok(region?.destination_ids.includes('at-leoben'), 'Leoben belongs to the implemented Styria regional guide')
  assert.equal(destinationPhotos.photos?.['at-leoben']?.author, 'Andrzej Otrębski')
  assert.equal(destinationPhotos.photos?.['at-leoben']?.license, 'CC BY-SA 4.0')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.equal(relationShard.locales?.[locale]?.length, 8, 'Leoben has eight generated nearest destinations for ' + locale)
    assert.equal(relationShard.locales?.[locale]?.[0]?.id, 'at-bruck-an-der-mur', 'Bruck an der Mur is the nearest city to Leoben for ' + locale)
  }

  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Leoben returns HTTP 200 for ' + locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { locale, ...page }), [], 'shared page contract for ' + locale)
    assert.ok(html.includes('country=AT') && html.includes('zoom=17'), 'map deep link is focused on Leoben for ' + locale)
    assert.ok(html.includes('Leoben_Hauptpl_1.jpg'), 'Leoben-specific hero photograph is present for ' + locale)
    assert.ok(html.includes('Andrzej Otrębski') && html.includes('CC BY-SA 4.0'), 'photo attribution and licence are present for ' + locale)
    assert.ok(html.includes('id="destination-discovery"'), 'Europe-wide discovery section is rendered for ' + locale)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'Leoben shows eight nearest destinations for ' + locale)
    const story = html.match(/<section class="story"[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>/)?.[1] || ''
    const plainStory = story.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(plainStory.length >= 700 && plainStory.length <= 800, locale + ' story length is ' + plainStory.length)
  }
})
