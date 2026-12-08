import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/as.js'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Aš renders a localized city page with a verified lookout-tower photograph in all seven locales', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('Rozhledna_H%C3%A1j_u_A%C5%A1e_%281%29.jpg'), locale + ': representative Háj tower photograph')
    assert.ok(html.includes('Photo: Lubor Ferenc'), locale + ': image attribution')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ': image license')
    assert.ok(html.includes('class="story"'), locale + ': editorial story')
    assert.ok(html.includes('class="cta"'), locale + ': map CTA')
    assert.ok(html.includes('Goethe') || html.includes('Goethovo') || html.includes('Goetheplatz') || html.includes('Goethe Square') || html.includes('plaza de Goethe') || html.includes('place Goethe') || html.includes('piazza Goethe') || html.includes('Goetheplein'), locale + ': localized historic identity')
    const story = html.match(/<section class="story"[^>]*>[\s\S]*?<p>([\s\S]*?)<\/p>/)
    assert.ok(story, locale + ': editorial story')
    assert.ok(story[1].length >= 700 && story[1].length <= 800, locale + ': story length')
  }
})

test('Aš is registered as a global city in West Bohemia and all seven URLs are in the sitemap', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-as')
  assert.ok(destination)
  assert.equal(destination.route, '/places/czechia/as')
  assert.deepEqual(destination.coordinates, { lat: 50.2239, lon: 12.1949 })
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.equal(destination.discovery_scope ?? 'global', 'global')
  const region = regions.regions.find(item => item.id === 'cz-west-bohemia')
  assert.ok(region.destination_ids.includes('cz-as'))
  for (const locale of locales) {
    assert.ok(destination.supported_languages.includes(locale), locale + ': registry locale')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/as'), locale + ': sitemap URL')
  }
})
