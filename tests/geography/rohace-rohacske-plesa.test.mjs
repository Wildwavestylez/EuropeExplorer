import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/slovakia/rohace-rohacske-plesa.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/slovakia/rohace-rohacske-plesa')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const photo = 'https://upload.wikimedia.org/wikipedia/commons/9/93/N%C3%A1dhern%C3%A9_Roh%C3%A1%C4%8De_-_panoramio.jpg'
const storyLengths = { cs: 798, de: 790, en: 763, es: 782, fr: 797, it: 764, nl: 797 }

test('Roháče and Roháč tarns are one global natural destination', () => {
  const matches = registry.destinations.filter(item => item.id === 'sk-rohace-rohacske-plesa' || item.route === '/places/slovakia/rohace-rohacske-plesa')
  assert.equal(matches.length, 1)
  const destination = matches[0]
  assert.equal(destination.name, 'Roháče a Roháčská plesa')
  assert.equal(destination.type, 'natural_place')
  assert.equal(destination.country_code, 'SK')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.route, '/places/slovakia/rohace-rohacske-plesa')
  assert.deepEqual(destination.coordinates, { lat: 49.20658056, lon: 19.74393056 })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
})

test('All seven localized server responses satisfy the shared destination contract', async () => {
  assert.ok(page, 'Roháče is included in the shared destination contract')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale + ' destination contract')
    assert.ok(html.includes(photo), locale + ': representative lake and mountain photograph')
    assert.ok(html.includes('Michal Jakubský') && html.includes('CC BY 3.0'), locale + ': photographer and license')
    assert.ok(html.includes('https://creativecommons.org/licenses/by/3.0/'), locale + ': license URL')
    assert.ok(html.includes('width="3264" height="2448"'), locale + ': full uncropped image dimensions')
    assert.ok(html.includes('view=map&country=SK&lat=49.2200&lon=19.7300&zoom=13&lang=' + locale), locale + ': map framing')
    assert.ok(html.includes('id="destination-discovery"'), locale + ': global nearest-eight discovery')
    const storySection = html.split('<section class="story"')[1] || ''
    const story = storySection.split('<p>')[1]?.split('</p>')[0] || ''
    assert.equal(story.length, storyLengths[locale], locale + ': story length')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ': story contract')
    assert.ok(html.includes('href="/' + locale + '/places/slovakia"'), locale + ': real country breadcrumb')
  }
})

test('All seven language URLs are included once in the sitemap', () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const url = 'https://europe-explorer.org/' + locale + '/places/slovakia/rohace-rohacske-plesa'
    assert.equal(sitemap.split(url).length - 1, 1, locale + ': sitemap URL')
  }
})

test('Unsupported locales are rejected', async () => {
  assert.equal((await onRequestGet({ params: { lang: 'pl' } })).status, 404)
})

test('The map frame keeps the tarn basin and Roháče ridge in one useful view', () => {
  assert.equal(page.mapLat, '49.2200')
  assert.equal(page.mapLon, '19.7300')
  const center = { lat: 49.22, lon: 19.73 }
  const distance = point => {
    const radians = value => value * Math.PI / 180
    const dLat = radians(point.lat - center.lat)
    const dLon = radians(point.lon - center.lon)
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(radians(center.lat)) * Math.cos(radians(point.lat)) * Math.sin(dLon / 2) ** 2
    return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  }
  assert.ok(distance({ lat: 49.20658056, lon: 19.74393056 }) < 2, 'lake group remains close to the map centre')
  assert.ok(distance({ lat: 49.232222, lon: 19.714167 }) < 2, 'Roháče ridge remains close to the map centre')
})
