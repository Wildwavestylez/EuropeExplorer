import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/uhersky-brod.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Uherský Brod renders a complete localized destination page in all seven locales', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      locale,
      slug: '/places/czechia/uhersky-brod',
      name: 'Uherský Brod',
      lat: '49.024923',
      lon: '17.647382',
      mapLat: '49.024923',
      mapLon: '17.647382'
    })
    assert.deepEqual(failures, [], locale + ': shared destination page contract')
    assert.ok(html.includes('Vojtěch Dočkal'), locale + ': image attribution')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ': image license')
    assert.ok(!html.includes('PSČ'), locale + ': no internal postal data')
    const story = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
    assert.ok(story, locale + ': editorial story')
    const storyText = story[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(storyText.length >= 700 && storyText.length <= 800, locale + ': story length ' + storyText.length)
  }
})

test('Uherský Brod is registered and all seven localized URLs are in the sitemap', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-uhersky-brod')
  assert.ok(destination)
  assert.equal(destination.route, '/places/czechia/uhersky-brod')
  assert.deepEqual(destination.coordinates, { lat: 49.024923, lon: 17.647382 })
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  for (const locale of locales) {
    assert.ok(destination.supported_languages.includes(locale), locale + ': registry locale')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/uhersky-brod'), locale + ': sitemap URL')
  }
})
