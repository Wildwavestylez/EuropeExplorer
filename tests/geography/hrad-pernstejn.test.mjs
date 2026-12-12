import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/czechia/hrad-pernstejn.js'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const slug = '/places/czechia/hrad-pernstejn'
const lat = '49.4513703'
const lon = '16.3178244'
const filePage = 'https://commons.wikimedia.org/wiki/File:Pern%C5%A1tejn_Castle.jpg'
const imageSrc = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Pern%C5%A1tejn_Castle.jpg/1280px-Pern%C5%A1tejn_Castle.jpg'

test('Pernštejn is an independent global landmark, not a town child page', () => {
  const matches = registry.destinations.filter(item => item.id === 'cz-hrad-pernstejn' || item.route === slug)
  assert.equal(matches.length, 1)
  const destination = matches[0]
  assert.equal(destination.name, 'Hrad Pernštejn')
  assert.equal(destination.type, 'landmark')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.route, slug)
  assert.equal(destination.source_file, 'functions/[lang]/places/czechia/hrad-pernstejn.js')
  assert.deepEqual(destination.coordinates, { lat: Number(lat), lon: Number(lon) })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
})

test('Pernštejn photo attribution and map coordinates are consistent in all locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes(imageSrc), locale + ': exact Wikimedia image')
    assert.ok(html.includes(filePage), locale + ': original Commons file page')
    assert.ok(html.includes('Андрей Романенко'), locale + ': author attribution')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ': licence attribution')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), locale + ': licence URL')
    assert.ok(html.includes('view=map&country=CZ&lat=' + lat + '&lon=' + lon + '&zoom=16&lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes('"latitude":49.4513703,"longitude":16.3178244'), locale + ': structured coordinates')
    assert.ok(!html.includes('/places/czechia/nedvedice'), locale + ': no small-town parent page')
  }
})

test('Pernštejn participates in the Europe-wide nearest-eight network', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const html = await destinationDiscoveryHtml(locale, 'cz-hrad-pernstejn')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale)
  }
})
