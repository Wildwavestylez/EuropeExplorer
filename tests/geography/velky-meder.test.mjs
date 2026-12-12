import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/slovakia/velky-meder.js'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Veľký Meder has seven localized stories, licensed Thermal Corvinus photo and correct geographic registration', async () => {
  const destination = registry.destinations.find(item => item.id === 'sk-velky-meder')
  assert.ok(destination)
  assert.deepEqual(destination.coordinates, { lat: 47.85639, lon: 17.77028 })
  assert.equal(destination.route, '/places/slovakia/velky-meder')
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.ok(regions.regions.find(item => item.id === 'sk-trnava-region').destination_ids.includes('sk-velky-meder'))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('1280px-Nagymegyer137.JPG'), locale + ': Thermal Corvinus image')
    assert.ok(html.includes('Thermal Corvinus'), locale + ': destination identity is present')
    assert.ok(html.includes('Szeder László'), locale + ': image author')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ': image licence')
    assert.ok(html.includes('47.846431') && html.includes('17.761395') && html.includes('zoom=16'), locale + ': thermal complex map focus')
    assert.ok(html.includes('/' + locale + '/places/slovakia/trnava-region'), locale + ': localized regional breadcrumb')
    const start = html.indexOf('<section class="story"')
    const h2 = html.indexOf('</h2>', start), p = html.indexOf('<p>', h2), end = html.indexOf('</p>', p)
    const story = html.slice(p + 3, end).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ': story length ' + story.length)
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/slovakia/velky-meder'), locale + ': sitemap entry')
  }
})
