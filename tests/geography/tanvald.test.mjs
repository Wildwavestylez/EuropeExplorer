import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/tanvald.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Tanvald is registered once as a Northern Bohemia city with verified representative coordinates', () => {
  const matches = registry.destinations.filter(item => item.id === 'cz-tanvald' || item.route === '/places/czechia/tanvald')
  assert.equal(matches.length, 1)
  const destination = matches[0]
  assert.equal(destination.name, 'Tanvald')
  assert.equal(destination.type, 'city')
  assert.equal(destination.route, '/places/czechia/tanvald')
  assert.equal(destination.source_file, 'functions/[lang]/places/czechia/tanvald.js')
  assert.deepEqual(destination.coordinates, { lat: 50.7375, lon: 15.30583 })
  assert.deepEqual(destination.supported_languages, locales)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  for (const locale of locales) assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/tanvald'), locale + ': sitemap entry')
  const region = regions.regions.find(item => item.id === 'cz-north-bohemia')
  assert.ok(region.destination_ids.includes('cz-tanvald'))
})

test('All seven Tanvald stories meet the editorial length target and use the credited town-view photograph', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'HTTP 200 for ' + locale)
    const html = await response.text()
    assert.equal(html.includes('\\n'), false, 'HTML must not expose escaped newline sequences for ' + locale)
    assert.ok(html.includes('https://upload.wikimedia.org/wikipedia/commons/3/3a/Tanvald%2C_Radni%C4%8Dn%C3%AD%2C_ze_%C5%A0ul%C3%ADkovy_sk%C3%A1ly.jpg'), 'correct hero image for ' + locale)
    assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Tanvald,_Radni%C4%8Dn%C3%AD,_ze_%C5%A0ul%C3%ADkovy_sk%C3%A1ly.jpg'), 'Commons source page for ' + locale)
    assert.ok(html.includes('ŠJů') && html.includes('CC BY-SA 3.0 Unported'), 'photo author and license for ' + locale)
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/3.0/'), 'Creative Commons license URL for ' + locale)
    const match = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
    assert.ok(match, 'editorial story for ' + locale)
    const story = match[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
  }
  const response = await onRequestGet({ params: { lang: 'cs' } })
  const html = await response.text()
  assert.ok(html.includes('První písemná zmínka pochází z roku 1611'), 'verified foundation-era fact appears in Czech')
  assert.ok(html.includes('Tanvald získal městská práva v roce 1905'), 'verified town-status fact appears in Czech')
  assert.ok(html.includes('lat=50.7375&lon=15.30583&zoom=16'), 'map opens over Tanvald centre')
})

test('Tanvald rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
