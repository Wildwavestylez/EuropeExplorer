import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/slovakia/ruzomberok.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'
const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/slovakia/ruzomberok')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
test('Ružomberok is registered in the Žilina Region and all seven sitemap locales', () => {
  const d = registry.destinations.find(item => item.id === 'sk-ruzomberok')
  assert.ok(d); assert.equal(d.type, 'city'); assert.equal(d.country_code, 'SK'); assert.equal(d.route, '/places/slovakia/ruzomberok')
  assert.deepEqual(d.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.deepEqual(d.coordinates, { lat: 49.0815, lon: 19.30345 })
  const r = regions.regions.find(item => item.id === 'sk-zilina-region')
  assert.ok(r); assert.ok(r.destination_ids.includes('sk-ruzomberok'))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) assert.equal(sitemap.split('https://europe-explorer.org/' + locale + '/places/slovakia/ruzomberok').length - 1, 1, locale)
})
test('Ružomberok renders seven localized SSR pages with town hall photo and map discovery', async () => {
  assert.ok(page)
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } }); assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale)
    assert.ok(html.includes('Radnica_Ru%C5%BEomberok_1.jpg'), locale)
    assert.ok(html.includes('xabeldiz') && html.includes('CC BY 2.0') && html.includes('https://creativecommons.org/licenses/by/2.0/'), locale)
    assert.ok(html.includes('width="2848" height="2136"'), locale)
    assert.ok(html.includes('country=SK') && html.includes('lat=49.0813') && html.includes('lon=19.3034') && html.includes('zoom=17'), locale)
    const story = (html.split('<section class="story"')[1] || '').split('<p>')[1]?.split('</p>')[0] || ''
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length: ' + story.length)
    assert.ok(html.includes('id="destination-discovery"'), locale)
    assert.ok(html.includes('/' + locale + '/places/slovakia/zilina-region'), locale)
  }
})
test('Ružomberok rejects unsupported locales', async () => { const response = await onRequestGet({ params: { lang: 'pl' } }); assert.equal(response.status, 404) })
