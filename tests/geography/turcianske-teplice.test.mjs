import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/slovakia/turcianske-teplice.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/slovakia/turcianske-teplice')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Turčianske Teplice is registered in the Žilina Region and all seven sitemap locales', () => {
  const d = registry.destinations.find(item => item.id === 'sk-turcianske-teplice')
  assert.ok(d)
  assert.equal(d.type, 'city')
  assert.equal(d.country_code, 'SK')
  assert.equal(d.route, '/places/slovakia/turcianske-teplice')
  assert.deepEqual(d.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.deepEqual(d.coordinates, { lat: 48.8625, lon: 18.853889 })
  const r = regions.regions.find(item => item.id === 'sk-zilina-region')
  assert.ok(r)
  assert.ok(r.destination_ids.includes('sk-turcianske-teplice'))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const url = 'https://europe-explorer.org/' + locale + '/places/slovakia/turcianske-teplice'
    assert.equal(sitemap.split(url).length - 1, 1, locale + ' sitemap URL')
  }
})

test('Turčianske Teplice renders seven localized SSR pages with verified Blue Bath photo and map discovery', async () => {
  assert.ok(page, 'Turčianske Teplice is included in the shared destination contract')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale + ' destination contract')
    assert.ok(html.includes('Modr%C3%BD_k%C3%BApe%C4%BE.jpg'), locale + ' Blue Bath photograph')
    assert.ok(html.includes('PosoniumAster') && html.includes('CC BY-SA 4.0') && html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), locale + ' photo attribution and license')
    assert.ok(html.includes('width="3452" height="2302"'), locale + ' natural image dimensions')
    assert.ok(html.includes('country=SK') && html.includes('lat=48.859748') && html.includes('lon=18.859773') && html.includes('zoom=16'), locale + ' map deep link')
    const story = (html.split('<section class="story"')[1] || '').split('<p>')[1]?.split('</p>')[0] || ''
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length: ' + story.length)
    assert.ok(html.includes('id="destination-discovery"'), locale + ' global nearest-eight section')
    assert.ok(html.includes('/' + locale + '/places/slovakia/zilina-region'), locale + ' regional breadcrumb')
  }
})

test('Turčianske Teplice rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
