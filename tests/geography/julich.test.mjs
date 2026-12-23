import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { onRequestGet } from '../../seo-pages/places/germany/julich.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

test('Jülich satisfies the shared destination-page contract in all seven locales', async () => {
  const relation = JSON.parse(await readFile(new URL('../../data/geography/relations/de-julich.json', import.meta.url), 'utf8'))
  assert.equal(relation.destination_id, 'de-julich')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.equal(relation.locales[locale]?.length, 8, locale + ' has exactly eight nearest destinations')
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Jülich page returns HTTP 200 for ' + locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      file: 'julich.js',
      slug: '/places/germany/julich',
      name: 'Jülich',
      locale,
      lat: '50.9225',
      lon: '6.3594',
      mapLat: '50.9225',
      mapLon: '6.3594',
      entityType: 'City',
      storyMinLength: 700,
      storyMaxLength: 800
    })
    assert.deepEqual(failures, [], 'Jülich (' + locale + ') violates the shared contract: ' + failures.join(', '))
    assert.ok(html.includes('Zitadelle'), 'representative citadel photo is present for ' + locale)
    assert.ok(html.includes('Johan Bakker'), 'photo author attribution is present for ' + locale)
    assert.ok(html.includes('CC BY-SA 4.0'), 'photo license is credited for ' + locale)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'Jülich shows eight generated nearby destinations for ' + locale)
  }
})

test('Jülich rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
