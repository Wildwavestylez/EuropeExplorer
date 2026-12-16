// Focused city-specific checks; shared SSR requirements live in destination-page-contract.mjs.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const route = await import('../../functions/[lang]/places/austria/ansfelden.js')

test('Ansfelden page links to Anton Bruckner and renders a localized map deep link in all seven languages', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Ansfelden returns HTTP 200 for ' + locale)
    const html = await response.text()
    assert.ok(html.includes('https://www.ansfelden.at/freizeit-sport-und-kultur/anton-bruckner'), 'official Anton Bruckner link exists for ' + locale)
    assert.ok(html.includes('Anton-Bruckner-Geburtshaus'), 'birthplace image metadata is present for ' + locale)
    assert.ok(html.includes('lat=48.209443') && html.includes('lon=14.291004'), 'map deep link points to the Bruckner birthplace for ' + locale)
    const marker = '<p class="story-text">'
    const start = html.indexOf(marker)
    const end = html.indexOf('</p>', start + marker.length)
    assert.ok(start >= 0 && end > start, 'editorial story is rendered for ' + locale)
    const story = html.slice(start + marker.length, end)
      .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
  }
})


test('Ansfelden nearest-eight changes preserve SSR and relation data for every affected destination', async () => {
  const affectedIds = new Set([
    'at-ansfelden', 'at-enns', 'at-haag', 'at-kremsmuenster', 'at-linz',
    'at-perg', 'at-pregarten', 'at-schloss-hartheim', 'at-st-valentin',
    'at-steyr', 'at-wels'
  ])
  const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
  const destinations = registry.destinations.filter(destination => affectedIds.has(destination.id))
  assert.equal(destinations.length, affectedIds.size, 'all destinations with regenerated relation shards exist in the registry')
  setRelationAssets({
    fetch: async request => {
      const filename = new URL(request.url).pathname.split('/').at(-1)
      const id = filename.endsWith('.json') ? filename.slice(0, -5) : filename
      const file = new URL('../../data/geography/relations/' + id + '.json', import.meta.url)
      return new Response(readFileSync(file, 'utf8'), { status: 200, headers: { 'content-type': 'application/json' } })
    }
  })
  for (const destination of destinations) {
    const shard = JSON.parse(readFileSync(new URL('../../data/geography/relations/' + destination.id + '.json', import.meta.url), 'utf8'))
    assert.equal(shard.destination_id, destination.id, destination.id + ' relation shard identifies its destination')
    const routePath = destination.route.slice('/places/'.length) + '.js'
    const route = await import(new URL('../../functions/[lang]/places/' + routePath, import.meta.url))
    const page = CURRENT_DESTINATION_PAGES.find(candidate => candidate.slug === destination.route)
    for (const locale of SUPPORTED_DESTINATION_LOCALES) {
      assert.equal(shard.locales[locale]?.length, 8, destination.name + ' has eight generated neighbours for ' + locale)
      const response = await route.onRequestGet({ params: { lang: locale } })
      assert.equal(response.status, 200, destination.name + ' returns HTTP 200 for ' + locale)
      const html = await response.text()
      if (html.includes('id="destination-discovery"')) {
        const discoveryCards = html.split('class="destination-discovery-card"').length - 1
        assert.equal(discoveryCards, 8, destination.name + ' renders eight discovery cards for ' + locale)
      }
      if (page) {
        const failures = inspectDestinationHtml(html, { ...page, locale })
        assert.deepEqual(failures, [], page.name + ' (' + locale + ') violates the shared contract: ' + failures.join(', '))
      } else {
        assert.ok(html.includes('<link rel="canonical"'), destination.name + ' has canonical metadata for ' + locale)
      }
    }
  }
})
