import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/zamberk.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Žamberk renders a complete localized destination page in all seven locales', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, { locale, slug: '/places/czechia/zamberk', name: 'Žamberk', lat: '50.0872', lon: '16.4659' })
    assert.deepEqual(failures, [], locale + ': shared destination page contract')
    assert.ok(html.includes('Petr1888'), locale + ': image attribution')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ': image license')
    assert.ok(html.includes('Masarykovo náměstí s kostelem sv. Václava'), locale + ': hero image alt text')
    assert.ok(html.includes('Prokop Diviš'), locale + ': localized editorial story')
    assert.ok(!html.includes('PSČ'), locale + ': no internal postal data')
    const story = html.match(/<section class="story"[^>]*>[\s\S]*?<p>([\s\S]*?)<\/p>/)
    assert.ok(story, locale + ': editorial story')
    assert.ok(story[1].length >= 700 && story[1].length <= 800, locale + ': story length was ' + (story?.[1]?.length ?? 'missing'))
  }
})

test('Žamberk is registered in East Bohemia and all seven localized URLs are in the sitemap', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-zamberk')
  assert.ok(destination)
  assert.equal(destination.route, '/places/czechia/zamberk')
  assert.deepEqual(destination.coordinates, { lat: 50.0860106, lon: 16.4673761 })
  assert.equal(destination.publication_status, 'published')
  assert.equal(destination.deployment_verified, true)
  assert.deepEqual(destination.supported_languages, locales)
  const east = regions.regions.find(item => item.id === 'cz-east-bohemia')
  assert.ok(east.destination_ids.includes('cz-zamberk'))
  for (const locale of locales) assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/zamberk'), locale + ': sitemap URL')
})
