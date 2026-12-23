import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { onRequestGet } from '../../seo-pages/places/germany/montabaur.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

test('Montabaur satisfies the shared destination-page contract in all seven locales', async () => {
  const relation = JSON.parse(await readFile(new URL('../../data/geography/relations/de-montabaur.json', import.meta.url), 'utf8'))
  assert.equal(relation.destination_id, 'de-montabaur')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.equal(relation.locales[locale]?.length, 8, locale + ' has exactly eight nearest destinations')
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Montabaur page returns HTTP 200 for ' + locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      file: 'montabaur.js',
      slug: '/places/germany/montabaur',
      name: 'Montabaur',
      locale,
      lat: '50.4390',
      lon: '7.8270',
      mapLat: '50.4390',
      mapLon: '7.8270',
      entityType: 'City',
      storyMinLength: 700,
      storyMaxLength: 800
    })
    assert.deepEqual(failures, [], 'Montabaur (' + locale + ') violates the shared contract: ' + failures.join(', '))
    assert.ok(html.includes('Schloss_Montabaur_010.jpg'), 'representative castle photo is present for ' + locale)
    assert.ok(html.includes('Wolkenkratzer'), 'photo author attribution is present for ' + locale)
    assert.ok(html.includes('CC BY-SA 4.0'), 'photo license is credited for ' + locale)
    assert.ok(html.includes('/' + locale + '/places/germany/rheinland-pfalz'), 'localized Rhineland-Palatinate breadcrumb is present for ' + locale)
    assert.equal((html.match(/class="related-card"/g) || []).length, 8, 'Montabaur shows eight generated nearby destinations for ' + locale)
  }
})

test('Montabaur rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
