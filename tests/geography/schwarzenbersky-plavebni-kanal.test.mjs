import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regions from '../../data/geography/regions.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/czechia/schwarzenbersky-plavebni-kanal.js'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { installRelationAssetFetch } from './helpers/mock-relation-assets.mjs'

installRelationAssetFetch()
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const id = 'cz-schwarzenbersky-plavebni-kanal'
const slug = '/places/czechia/schwarzenbersky-plavebni-kanal'
const lat = '48.8190775'
const lon = '13.8729061'
const photo = 'https://upload.wikimedia.org/wikipedia/commons/9/93/GuentherZ_2005-04-24_0194_Jeleni_Vrchy_Schwarzenbergkanal_Tunneleingang.jpg'
const filePage = 'https://commons.wikimedia.org/wiki/File:GuentherZ_2005-04-24_0194_Jeleni_Vrchy_Schwarzenbergkanal_Tunneleingang.jpg'

test('Schwarzenberg Canal is an independent global Czech landmark destination', () => {
  const matches = registry.destinations.filter(item => item.id === id || item.route === slug)
  assert.equal(matches.length, 1)
  const item = matches[0]
  assert.equal(item.name, 'Schwarzenberský plavební kanál')
  assert.equal(item.type, 'landmark')
  assert.equal(item.route, slug)
  assert.equal(item.source_file, 'functions/[lang]/places/czechia/schwarzenbersky-plavebni-kanal.js')
  assert.deepEqual(item.coordinates, { lat:Number(lat), lon:Number(lon) })
  assert.equal(item.parent_id, null)
  assert.equal(item.discovery_scope, 'global')
  assert.equal(item.publication_status, 'source_implemented')
  assert.equal(item.deployment_verified, false)
  assert.deepEqual(item.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  const southBohemia = regions.regions.find(region => region.id === 'cz-south-bohemia')
  assert.ok(southBohemia.destination_ids.includes(id))
})

test('Schwarzenberg Canal map framing, regional return link and Commons attribution are correct', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params:{lang:locale} })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('view=map&country=CZ&lat=' + lat + '&lon=' + lon + '&zoom=16&lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes('href="/' + locale + '/places/czechia/south-bohemia"'), locale + ': South Bohemia navigation')
    assert.ok(html.includes(photo), locale + ': verified tunnel photograph')
    assert.ok(html.includes(filePage), locale + ': Commons file page')
    assert.ok(html.includes('GuentherZ'), locale + ': photographer attribution')
    assert.ok(html.includes('Public domain (author release)'), locale + ': public-domain credit')
    assert.ok(html.includes('https://commons.wikimedia.org/wiki/Template:PD-self'), locale + ': license information')
    assert.ok(html.includes('"latitude":48.8190775,"longitude":13.8729061'), locale + ': structured coordinates')
  }
})

test('Schwarzenberg Canal receives eight global nearest destinations in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const html = await destinationDiscoveryHtml(locale, id)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale)
  }
})

test('Schwarzenberg Canal is included in all seven sitemap locales', () => {
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale)
  }
})
