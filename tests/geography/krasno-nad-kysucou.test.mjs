import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/slovakia/krasno-nad-kysucou.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/slovakia/krasno-nad-kysucou')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const pageData = JSON.parse(readFileSync(new URL('../../functions/_data/krasno-nad-kysucou-page.json', import.meta.url), 'utf8'))

test('Krásno nad Kysucou is registered in the Žilina Region and all seven sitemap locales', () => {
  const destination = registry.destinations.find(item => item.id === 'sk-krasno-nad-kysucou')
  assert.ok(destination)
  assert.equal(destination.type, 'city')
  assert.equal(destination.country_code, 'SK')
  assert.equal(destination.route, '/places/slovakia/krasno-nad-kysucou')
  assert.equal(destination.discovery_scope, 'global')
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.deepEqual(destination.coordinates, { lat: 49.39572, lon: 18.83431 })
  const region = regions.regions.find(item => item.id === 'sk-zilina-region')
  assert.ok(region)
  assert.ok(region.destination_ids.includes('sk-krasno-nad-kysucou'))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const url = 'https://europe-explorer.org/' + locale + '/places/slovakia/krasno-nad-kysucou'
    assert.equal(sitemap.split(url).length - 1, 1, locale + ' sitemap URL')
  }
})

test('Krásno nad Kysucou renders seven localized SSR pages with its panoramic photo and map discovery', async () => {
  assert.ok(page, 'Krásno nad Kysucou is included in the shared destination contract')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale + ' destination contract')
    assert.ok(html.includes('First_View_on_the_town_Krasno_nad_Kysucou'), locale + ' panoramic town photograph')
    assert.ok(html.includes('Kuc-kuc-Hm') && html.includes('CC BY-SA 4.0') && html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), locale + ' photo attribution and license')
    assert.ok(html.includes('width="4160" height="2336"'), locale + ' uncropped landscape image dimensions')
    assert.ok(html.includes('country=SK') && html.includes('lat=49.39572') && html.includes('lon=18.83431') && html.includes('zoom=16'), locale + ' map deep link')
    const storySection = html.split('<section class="story"')[1] || ''
    const story = storySection.split('<p>')[1]?.split('</p>')[0] || ''
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length: ' + story.length)
    assert.ok(html.includes('id="destination-discovery"'), locale + ' global nearest-eight section')
    assert.ok(html.includes('/' + locale + '/places/slovakia/zilina-region'), locale + ' regional breadcrumb')
  }
})

test('Krásno nad Kysucou rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})

test('Krásno nad Kysucou source data contains seven complete stories and licensed hero photo metadata', () => {
  assert.deepEqual(Object.keys(pageData.stories).sort(), [...SUPPORTED_DESTINATION_LOCALES].sort())
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(pageData.stories[locale].length >= 700 && pageData.stories[locale].length <= 800, locale + ' source story length')
  }
  assert.equal(pageData.photo.author, 'Kuc-kuc-Hm')
  assert.equal(pageData.photo.license, 'CC BY-SA 4.0')
  assert.equal(pageData.photo.width, 4160)
  assert.equal(pageData.photo.height, 2336)
  assert.equal(Number(pageData.lat), 49.39572)
  assert.equal(Number(pageData.lon), 18.83431)
})
