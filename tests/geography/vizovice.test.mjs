import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/vizovice.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Vizovice renders a complete localized destination page in all seven locales', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      locale,
      slug: '/places/czechia/vizovice',
      name: 'Vizovice',
      lat: '49.2199086',
      lon: '17.8506533'
    })
    assert.deepEqual(failures, [], locale + ': shared destination page contract')
    assert.ok(html.includes('Txllxt TxllxT'), locale + ': image attribution')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ': image license')
    assert.ok(html.includes('Smilheim'), locale + ': localized editorial story')
    assert.ok(!html.includes('PSČ'), locale + ': no internal postal data')
    const story = html.match(/<section class="story"[^>]*>[\s\S]*?<p>([\s\S]*?)<\/p>/)
    assert.ok(story, locale + ': editorial story')
    assert.ok(story[1].length >= 700 && story[1].length <= 800, locale + ': story length')
  }
})

test('Vizovice is registered and all seven localized URLs are in the sitemap', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-vizovice')
  assert.ok(destination)
  assert.equal(destination.route, '/places/czechia/vizovice')
  assert.deepEqual(destination.coordinates, { lat: 49.2199086, lon: 17.8506533 })
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  for (const locale of locales) {
    assert.ok(destination.supported_languages.includes(locale), locale + ': registry locale')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/vizovice'), locale + ': sitemap URL')
  }
})
