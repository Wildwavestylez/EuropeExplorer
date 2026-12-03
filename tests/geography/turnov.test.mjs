import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/turnov.js'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Turnov renders its credited square photograph and localized story in all seven locales', async () => {
  for (const locale of ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('Turnov_n%C3%A1m._%C4%8Cesk%C3%A9ho_r%C3%A1je_1.jpg'), locale + ': square photograph')
    assert.ok(html.includes('Photo: VitVit'), locale + ': attribution')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ': license')
    assert.ok(html.includes('class="story"'), locale + ': editorial story')
    assert.ok(html.includes('class="cta"'), locale + ': map CTA')
    assert.ok(html.includes('class="photo-credit"'), locale + ': visible image credit')
    assert.ok(html.includes('class="fact"'), locale + ': city fact')
    assert.ok(html.includes('hreflang="nl"'), locale + ': language alternates')
    assert.ok(html.includes('view=map&country=CZ&lat=50.5874406&lon=15.1581&zoom=16&lang=' + locale), locale + ': map focus')
  }
})

test('Turnov is registered in Northern Bohemia, sitemap and global nearest-eight network', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-turnov')
  assert.ok(destination)
  assert.equal(destination.route, '/places/czechia/turnov')
  assert.deepEqual(destination.coordinates, { lat: 50.5874406, lon: 15.1581 })
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  const region = regions.regions.find(item => item.id === 'cz-north-bohemia')
  assert.ok(region.destination_ids.includes('cz-turnov'))
  for (const locale of ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/turnov'), locale + ': sitemap')
    assert.equal(relations.relations['cz-turnov'][locale].length, 8, locale + ': exactly eight nearest')
  }
  assert.equal(relations.source_registry_version, registry.registry_version)
  assert.equal(relations.destination_count, Object.keys(relations.relations).length)
})
