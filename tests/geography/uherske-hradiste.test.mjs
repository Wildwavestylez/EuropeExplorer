import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/uherske-hradiste.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Uherské Hradiště renders a complete localized destination page in all seven locales', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      locale,
      slug: '/places/czechia/uherske-hradiste',
      name: 'Uherské Hradiště',
      lat: '49.06975',
      lon: '17.45969',
      mapLat: '49.068600',
      mapLon: '17.460200'
    })
    assert.deepEqual(failures, [], locale + ': shared destination page contract')
    assert.ok(html.includes('Palickap'), locale + ': image attribution')
    assert.ok(html.includes('CC BY 3.0'), locale + ': image license')
    assert.ok(!html.includes('PSČ'), locale + ': no internal postal data')
    const story = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
    assert.ok(story, locale + ': editorial story')
    const storyText = story[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(storyText.length >= 700 && storyText.length <= 800, locale + ': story length ' + storyText.length)
  }
})

test('Uherské Hradiště is registered and all seven localized URLs are in the sitemap', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-uherske-hradiste')
  assert.ok(destination)
  assert.equal(destination.route, '/places/czechia/uherske-hradiste')
  assert.deepEqual(destination.coordinates, { lat: 49.06975, lon: 17.45969 })
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  for (const locale of locales) {
    assert.ok(destination.supported_languages.includes(locale), locale + ': registry locale')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/uherske-hradiste'), locale + ': sitemap URL')
  }
})
