import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regionRegistry from '../../data/geography/regions.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/czechia/chotebor.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const slug = '/places/czechia/chotebor'
const lat = '49.72'
const lon = '15.67'

test('Chotěboř is registered at the verified town-centre coordinates and belongs to Vysočina', () => {
  const item = registry.destinations.find(destination => destination.id === 'cz-chotebor')
  assert.ok(item)
  assert.equal(item.name, 'Chotěboř')
  assert.equal(item.route, slug)
  assert.deepEqual(item.coordinates, { lat: Number(lat), lon: Number(lon) })
  assert.equal(item.publication_status, 'source_implemented')
  assert.equal(item.deployment_verified, false)
  assert.ok(!item.editorial_notes.includes('městským muzeem'))
  assert.deepEqual(item.supported_languages, locales)
  const region = regionRegistry.regions.find(entry => entry.id === 'cz-vysocina')
  assert.ok(region)
  assert.ok(region.destination_ids.includes('cz-chotebor'))
})

test('Chotěboř renders seven localized SSR pages, map links, stories and eight discovery links', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('lat=49.72&lon=15.67&zoom=16&lang=' + locale), locale)
    const start = html.indexOf('<section class="story"')
    const storyStart = html.indexOf('<p>', start) + 3
    const storyEnd = html.indexOf('</p>', storyStart)
    const story = html.slice(storyStart, storyEnd)
    assert.ok(story.length >= 700 && story.length <= 800, locale + ': story length ' + story.length)
    for (const alternate of locales) assert.ok(html.includes('hreflang="' + alternate + '"'), locale + ': ' + alternate)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale)
    assert.deepEqual(inspectDestinationHtml(html, { locale, slug, name: 'Chotěboř', lat, lon }), [])
  }
})

test('Chotěboř uses the verified castle photograph with complete attribution', async () => {
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(html.includes('MartinVeselka'))
  assert.ok(html.includes('veřejnosti nepřístupný'))
  assert.ok(!html.includes('městské muzeum'))
  assert.ok(html.includes('CC BY-SA 4.0'))
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'))
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Chot%C4%9Bbo%C5%99_-_z%C3%A1mek_%281%29.JPG'))
  assert.ok(html.includes('https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Chot%C4%9Bbo%C5%99_-_z%C3%A1mek_%281%29.JPG/1280px-Chot%C4%9Bbo%C5%99_-_z%C3%A1mek_%281%29.JPG'))
  assert.match(html, /class="hero-photo"[^>]+width="1280" height="960" alt=/)
})

test('Chotěboř is included in all seven localized sitemap entries', () => {
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of locales) assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale)
})
