import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import page from '../../functions/_data/spissky-hrad-spisska-kapitula-page.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/slovakia/spissky-hrad-spisska-kapitula.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'

const id = 'sk-spissky-hrad-spisska-kapitula'
const slug = '/places/slovakia/spissky-hrad-spisska-kapitula'
const lat = '49.0000'
const lon = '20.7590'

test('Spiš Castle and Spiš Chapter is an independent global natural destination, not a town page', () => {
  const matches = registry.destinations.filter(item => item.id === id || item.route === slug)
  assert.equal(matches.length, 1)
  const destination = matches[0]
  assert.equal(destination.name, 'Spišský hrad a Spišská Kapitula')
  assert.equal(destination.type, 'historic_area')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.deepEqual(destination.coordinates, { lat: Number(lat), lon: Number(lon) })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.ok(destination.aliases.includes('Spiš Castle and Spiš Chapter'))
})

test('All seven localized pages satisfy SSR, SEO, map, attraction schema and photo requirements', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { locale, slug, name:page.translations[locale].name, lat, lon, mapLat:lat, mapLon:lon, entityType:'TouristAttraction' }), [], locale)
    assert.ok(html.includes('view=map&country=SK&lat='+lat+'&lon='+lon+'&zoom=13&lang='+locale), locale+': map deep link')
    assert.ok(html.includes('Spis_Castle_112.jpg') && html.includes('Scotch') && html.includes('Mist'), locale+': representative Commons photo')
    assert.ok(html.includes('CC BY-SA 4.0') && html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), locale+': photo licence')
    assert.ok(html.includes('"latitude":49.0000,"longitude":20.7590,"elevation":890'), locale+': structured elevation')
    assert.ok(page.stories[locale].length>=700 && page.stories[locale].length<=800, locale+': story length '+page.stories[locale].length)
  }
})

test('Spiš Castle and Spiš Chapter participates in the Europe-wide nearest-eight network', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const html=await destinationDiscoveryHtml(locale,id)
    assert.equal((html.match(/class="destination-discovery-card"/g)||[]).length,8,locale)
  }
})

test('The destination is present in all seven sitemap locales exactly once', async () => {
  const {readFileSync}=await import('node:fs')
  const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const url='https://europe-explorer.org/'+locale+slug
    assert.ok(sitemap.includes('<loc>'+url+'</loc>'),locale)
    assert.equal(sitemap.split('<loc>'+url+'</loc>').length-1,1,locale)
  }
})

test('Unsupported locales are rejected', async () => {
  assert.equal((await onRequestGet({params:{lang:'pl'}})).status,404)
})
