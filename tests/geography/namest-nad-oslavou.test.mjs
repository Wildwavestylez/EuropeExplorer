import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regionRegistry from '../../data/geography/regions.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/czechia/namest-nad-oslavou.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const slug = '/places/czechia/namest-nad-oslavou'
const lat = '49.2073'
const lon = '16.1585'

test('Náměšť nad Oslavou is registered with its verified town-centre coordinates and Vysočina region', () => {
  const item = registry.destinations.find(destination => destination.id === 'cz-namest-nad-oslavou')
  assert.ok(item)
  assert.equal(item.name, 'Náměšť nad Oslavou')
  assert.equal(item.route, slug)
  assert.deepEqual(item.coordinates, { lat: 49.2072639, lon: 16.1584861 })
  assert.equal(item.publication_status, 'source_implemented')
  assert.equal(item.deployment_verified, false)
  assert.deepEqual(item.supported_languages, locales)
  const region = regionRegistry.regions.find(entry => entry.id === 'cz-vysocina')
  assert.ok(region)
  assert.ok(region.destination_ids.includes('cz-namest-nad-oslavou'))
})

test('Náměšť nad Oslavou renders seven localized SSR pages, stories and eight discovery links', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('lat=49.2073&lon=16.1585&zoom=16&lang=' + locale), locale)
    const start = html.indexOf('<section class="story"')
    const storyStart = html.indexOf('<p>', start) + 3
    const storyEnd = html.indexOf('</p>', storyStart)
    const story = html.slice(storyStart, storyEnd)
    assert.ok(story.length >= 700 && story.length <= 800, locale + ': story length ' + story.length)
    for (const alternate of locales) assert.ok(html.includes('hreflang="' + alternate + '"'), locale + ': ' + alternate)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale)
    assert.deepEqual(inspectDestinationHtml(html, { locale, slug, name: 'Náměšť nad Oslavou', lat, lon }), [])
    assert.ok(html.indexOf('class="cta"') < html.indexOf('<figure class="photo-wrap">'), locale + ': primary map CTA must precede the hero photograph')
  }
})

test('Náměšť nad Oslavou uses the verified château photograph with complete attribution', async () => {
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(html.includes('Jiří Sedláček'))
  assert.ok(html.includes('CC BY-SA 4.0'))
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'))
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Overview_of_N%C3%A1m%C4%9B%C5%A1%C5%A5_nad_Oslavou_castle_in_N%C3%A1m%C4%9B%C5%A1%C5%A5_nad_Oslavou%2C_T%C5%99eb%C3%AD%C4%8D_District.jpg'))
  assert.ok(html.includes('https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Overview_of_N%C3%A1m%C4%9B%C5%A1%C5%A5_nad_Oslavou_castle_in_N%C3%A1m%C4%9B%C5%A1%C5%A5_nad_Oslavou%2C_T%C5%99eb%C3%AD%C4%8D_District.jpg/1280px-Overview_of_N%C3%A1m%C4%9B%C5%A1%C5%A5_nad_Oslavou_castle_in_N%C3%A1m%C4%9B%C5%A1%C5%A5_nad_Oslavou%2C_T%C5%99eb%C3%AD%C4%8D_District.jpg'))
  assert.match(html, /class="hero-photo"[^>]+width="1280" height="853" alt=/)
})

test('Náměšť nad Oslavou is included in all seven localized sitemap entries', () => {
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of locales) assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale)
})
