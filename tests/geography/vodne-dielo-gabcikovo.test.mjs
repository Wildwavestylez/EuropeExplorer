import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/slovakia/vodne-dielo-gabcikovo.js'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Vodní dílo Gabčíkovo has seven localized stories, licensed landmark photo and global geographic registration', async () => {
  const destination = registry.destinations.find(item => item.id === 'sk-vodne-dielo-gabcikovo')
  assert.ok(destination)
  assert.equal(destination.type, 'landmark')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.deepEqual(destination.coordinates, { lat: 47.88115, lon: 17.53964 })
  assert.equal(destination.route, '/places/slovakia/vodne-dielo-gabcikovo')
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.ok(regions.regions.find(item => item.id === 'sk-trnava-region').destination_ids.includes('sk-vodne-dielo-gabcikovo'))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('1280px-Gab%C4%8D%C3%ADkovo_-_Vodn%C3%A9_dielo.jpg'), locale + ': representative aerial photo')
    assert.ok(html.includes('Maksym Kozlenko'), locale + ': image author')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ': image licence')
    assert.ok(html.includes('47.88115') && html.includes('17.53964') && html.includes('zoom=14'), locale + ': power station map focus')
    assert.ok(html.includes('/' + locale + '/places/slovakia/trnava-region'), locale + ': localized regional breadcrumb')
    const start = html.indexOf('<section class="story"')
    const h2 = html.indexOf('</h2>', start), p = html.indexOf('<p>', h2), end = html.indexOf('</p>', p)
    const story = html.slice(p + 3, end).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ': story length ' + story.length)
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/slovakia/vodne-dielo-gabcikovo'), locale + ': sitemap entry')
  }
})
