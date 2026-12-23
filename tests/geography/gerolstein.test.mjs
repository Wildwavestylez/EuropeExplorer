import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { onRequestGet } from '../../seo-pages/places/germany/gerolstein.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

test('Gerolstein satisfies the shared destination-page contract in all seven locales', async () => {
  const relation = JSON.parse(await readFile(new URL('../../data/geography/relations/de-gerolstein.json', import.meta.url), 'utf8'))
  assert.equal(relation.destination_id, 'de-gerolstein')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.equal(relation.locales[locale]?.length, 8, locale + ' has exactly eight nearest destinations')
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Gerolstein page returns HTTP 200 for ' + locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      file: 'gerolstein.js',
      slug: '/places/germany/gerolstein',
      name: 'Gerolstein',
      locale,
      lat: '50.2228',
      lon: '6.6597',
      mapLat: '50.2228',
      mapLon: '6.6597',
      entityType: 'City',
      storyMinLength: 700,
      storyMaxLength: 800
    })
    assert.deepEqual(failures, [], 'Gerolstein (' + locale + ') violates the shared contract: ' + failures.join(', '))
    assert.ok(html.includes('Gerolstein%2090.jpg') || html.includes('Gerolstein 90.jpg'), 'representative Dolomites photo is present for ' + locale)
    assert.ok(html.includes('Thomas Hummel'), 'photo author attribution is present for ' + locale)
    assert.ok(html.includes('CC BY-SA 4.0'), 'photo license is credited for ' + locale)
    assert.ok(html.includes('/' + locale + '/places/germany/rheinland-pfalz'), 'localized Rhineland-Palatinate breadcrumb is present for ' + locale)
    assert.equal((html.match(/class="related-card"/g) || []).length, 8, 'Gerolstein shows eight generated nearby destinations for ' + locale)
  }
})

test('Gerolstein rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
