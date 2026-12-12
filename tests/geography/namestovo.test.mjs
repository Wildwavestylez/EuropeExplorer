import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/slovakia/namestovo.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/slovakia/namestovo')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Námestovo is registered in the Žilina Region and all seven sitemap locales', () => {
  const destination = registry.destinations.find(item => item.id === 'sk-namestovo')
  assert.ok(destination)
  assert.equal(destination.type, 'city')
  assert.equal(destination.country_code, 'SK')
  assert.equal(destination.route, '/places/slovakia/namestovo')
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.deepEqual(destination.coordinates, { lat: 49.408333, lon: 19.483333 })
  const region = regions.regions.find(item => item.id === 'sk-zilina-region')
  assert.ok(region)
  assert.ok(region.destination_ids.includes('sk-namestovo'))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const url = 'https://europe-explorer.org/' + locale + '/places/slovakia/namestovo'
    assert.equal(sitemap.split(url).length - 1, 1, locale + ' sitemap URL')
  }
})

test('Námestovo renders seven localized SSR pages with the Slanický ostrov photo and map discovery', async () => {
  assert.ok(page, 'Námestovo is included in the shared destination contract')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale + ' destination contract')
    assert.ok(html.includes('Slanick%C3%BD_ostrov_umenia%2C_Oravsk%C3%A1_priehrada.jpg'), locale + ' Slanický ostrov photograph')
    assert.ok(html.includes('Oravská galéria v Dolnom Kubíne') && html.includes('CC BY-SA 4.0') && html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), locale + ' photo attribution and license')
    assert.ok(html.includes('width="1536" height="1152"'), locale + ' uncropped landscape image dimensions')
    assert.ok(html.includes('country=SK') && html.includes('lat=49.4051') && html.includes('lon=19.4809') && html.includes('zoom=17'), locale + ' map deep link')
    const storySection = html.split('<section class="story"')[1] || ''
    const story = storySection.split('<p>')[1]?.split('</p>')[0] || ''
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length: ' + story.length)
    assert.ok(html.includes('id="destination-discovery"'), locale + ' global nearest-eight section')
    assert.ok(html.includes('/' + locale + '/places/slovakia/zilina-region'), locale + ' regional breadcrumb')
  }
})

test('Námestovo rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
