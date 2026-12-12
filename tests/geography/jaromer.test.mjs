import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/jaromer.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const relationShard = JSON.parse(readFileSync(new URL('../../data/geography/relations/cz-jaromer.json', import.meta.url), 'utf8'))
const id = 'cz-jaromer'
const page = { slug: '/places/czechia/jaromer', name: 'Jaroměř', lat: '50.356', lon: '15.9213' }

test('Jaroměř is registered as an active seven-language East Bohemia destination', () => {
  const place = registry.destinations.find(item => item.id === id)
  assert.ok(place)
  assert.equal(place.route, page.slug)
  assert.equal(place.publication_status, 'source_implemented')
  assert.equal(place.deployment_verified, false)
  assert.deepEqual(place.coordinates, { lat: 50.356, lon: 15.9213 })
  assert.deepEqual(place.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  const east = regions.regions.find(item => item.id === 'cz-east-bohemia')
  assert.ok(east.destination_ids.includes(id))
})

test('all seven localized SSR pages satisfy the shared destination contract', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale)
    for (const alternate of SUPPORTED_DESTINATION_LOCALES) assert.ok(html.includes('hreflang="' + alternate + '"'), locale + ' missing ' + alternate)
    const story = html.match(/id="story-title"[^>]*>.*?<\/h2><p>(.*?)<\/p>/)
    assert.ok(story, 'editorial story missing for ' + locale)
    assert.ok(story[1].length >= 700 && story[1].length <= 800, 'story length ' + story[1].length + ' for ' + locale)
    assert.ok(html.includes('Karelj'))
    assert.ok(html.includes('Public domain'))
    assert.ok(html.includes('Jarom%C4%9B%C5%99-n%C3%A1m%C4%9Bst%C3%AD.jpg'))
    assert.ok(html.includes('/east-bohemia'))
  }
})

test('the page uses exactly eight generated nearest destinations in every locale', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const links = relationShard.locales?.[locale] ?? []
    assert.equal(links.length, 8, locale)
    const discovery = await destinationDiscoveryHtml(locale, id)
    assert.equal((discovery.match(/class="destination-discovery-card"/g) || []).length, 8, locale)
    for (const item of links) assert.ok(discovery.includes('href="/' + locale + item.route + '"'), item.id + ' missing for ' + locale)
  }
})

test('unsupported locales return 404', async () => {
  assert.equal((await onRequestGet({ params: { lang: 'pl' } })).status, 404)
})
