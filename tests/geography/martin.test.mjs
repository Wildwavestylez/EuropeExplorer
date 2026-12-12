import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/slovakia/martin.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/slovakia/martin')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Martin is registered in the Žilina Region and all seven sitemap locales', () => {
  const destination = registry.destinations.find(item => item.id === 'sk-martin')
  assert.ok(destination)
  assert.equal(destination.type, 'city')
  assert.equal(destination.country_code, 'SK')
  assert.equal(destination.route, '/places/slovakia/martin')
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.deepEqual(destination.coordinates, { lat: 49.065278, lon: 18.921944 })
  const region = regions.regions.find(item => item.id === 'sk-zilina-region')
  assert.ok(region)
  assert.ok(region.destination_ids.includes('sk-martin'))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const url = 'https://europe-explorer.org/' + locale + '/places/slovakia/martin'
    assert.equal(sitemap.split(url).length - 1, 1, locale + ' sitemap URL')
  }
})

test('Martin renders seven localized SSR pages with SNP Square photo and map discovery', async () => {
  assert.ok(page, 'Martin is included in the shared destination contract')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale + ' destination contract')
    assert.ok(html.includes('Martin%2C_n%C3%A1m%C4%9Bst%C3%AD_SNP.jpg'), locale + ' SNP Square photograph')
    assert.ok(html.includes('Aktron') && html.includes('CC BY-SA 4.0') && html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), locale + ' photo attribution and license')
    assert.ok(html.includes('width="4770" height="3178"'), locale + ' uncropped landscape image dimensions')
    assert.ok(html.includes('country=SK') && html.includes('lat=49.0631') && html.includes('lon=18.9214') && html.includes('zoom=17'), locale + ' map deep link')
    const storySection = html.split('<section class="story"')[1] || ''
    const story = storySection.split('<p>')[1]?.split('</p>')[0] || ''
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length: ' + story.length)
    assert.ok(html.includes('id="destination-discovery"'), locale + ' global nearest-eight section')
    assert.ok(html.includes('/' + locale + '/places/slovakia/zilina-region'), locale + ' regional breadcrumb')
  }
})

test('Martin rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
