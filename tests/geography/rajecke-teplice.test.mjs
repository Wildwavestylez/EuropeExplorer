import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/slovakia/rajecke-teplice.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/slovakia/rajecke-teplice')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const pageData = JSON.parse(readFileSync(new URL('../../functions/_data/rajecke-teplice-page.json', import.meta.url), 'utf8'))

test('Rajecké Teplice is registered in the Žilina Region and all seven sitemap locales', () => {
  const destination = registry.destinations.find(item => item.id === 'sk-rajecke-teplice')
  assert.ok(destination)
  assert.equal(destination.type, 'city')
  assert.equal(destination.country_code, 'SK')
  assert.equal(destination.route, '/places/slovakia/rajecke-teplice')
  assert.equal(destination.discovery_scope, 'global')
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.deepEqual(destination.coordinates, { lat: 49.12833, lon: 18.68278 })
  const region = regions.regions.find(item => item.id === 'sk-zilina-region')
  assert.ok(region)
  assert.ok(region.destination_ids.includes('sk-rajecke-teplice'))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const url = 'https://europe-explorer.org/' + locale + '/places/slovakia/rajecke-teplice'
    assert.equal(sitemap.split(url).length - 1, 1, locale + ' sitemap URL')
  }
})

test('Rajecké Teplice renders seven localized SSR pages with Spa Aphrodite and map discovery', async () => {
  assert.ok(page, 'Rajecké Teplice is included in the shared destination contract')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale + ' destination contract')
    assert.ok(html.includes('L%C3%A1ze%C5%88sk%C3%BD_d%C5%AFm_Aphrodite_Rajeck%C3%A9_Teplice.jpg'), locale + ' Spa Aphrodite photograph')
    assert.ok(html.includes('Vlach Pavel') && html.includes('CC BY-SA 4.0') && html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), locale + ' photo attribution and license')
    assert.ok(html.includes('width="2736" height="1824"'), locale + ' uncropped image dimensions')
    assert.ok(html.includes('country=SK') && html.includes('lat=49.129442') && html.includes('lon=18.682132') && html.includes('zoom=16'), locale + ' map deep link')
    const storySection = html.split('<section class="story"')[1] || ''
    const story = storySection.split('<p>')[1]?.split('</p>')[0] || ''
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length: ' + story.length)
    assert.ok(html.includes('id="destination-discovery"'), locale + ' global nearest-eight section')
    assert.ok(html.includes('/' + locale + '/places/slovakia/zilina-region'), locale + ' regional breadcrumb')
  }
})

test('Rajecké Teplice rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})

test('Rajecké Teplice source data contains seven complete stories and licensed hero photo metadata', () => {
  assert.deepEqual(Object.keys(pageData.stories).sort(), [...SUPPORTED_DESTINATION_LOCALES].sort())
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(pageData.stories[locale].length >= 700 && pageData.stories[locale].length <= 800, locale + ' source story length')
  }
  assert.equal(pageData.photo.author, 'Vlach Pavel')
  assert.equal(pageData.photo.license, 'CC BY-SA 4.0')
  assert.equal(pageData.photo.width, 2736)
  assert.equal(pageData.photo.height, 1824)
  assert.equal(Number(pageData.lat), 49.12833)
  assert.equal(Number(pageData.lon), 18.68278)
})
