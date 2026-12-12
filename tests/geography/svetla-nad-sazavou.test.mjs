import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regionRegistry from '../../data/geography/regions.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/czechia/svetla-nad-sazavou.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const slug = '/places/czechia/svetla-nad-sazavou'
const stories = {
  cs: 791,
  de: 753,
  en: 765,
  es: 796,
  fr: 798,
  it: 796,
  nl: 794
}

test('Světlá nad Sázavou is registered as a Vysočina city at its verified centre', () => {
  const item = registry.destinations.find(destination => destination.id === 'cz-svetla-nad-sazavou')
  assert.ok(item)
  assert.equal(item.name, 'Světlá nad Sázavou')
  assert.equal(item.route, slug)
  assert.deepEqual(item.coordinates, { lat: 49.6677, lon: 15.4042 })
  assert.equal(item.publication_status, 'source_implemented')
  assert.equal(item.deployment_verified, false)
  assert.deepEqual(item.supported_languages, locales)
  const region = regionRegistry.regions.find(entry => entry.id === 'cz-vysocina')
  assert.ok(region)
  assert.ok(region.destination_ids.includes('cz-svetla-nad-sazavou'))
})

test('Světlá nad Sázavou editorial stories stay within the localized length target', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const start = html.indexOf('<section class="story"')
    const storyStart = html.indexOf('<p>', start) + 3
    const storyEnd = html.indexOf('</p>', storyStart)
    const story = html.slice(storyStart, storyEnd)
    assert.ok(story.length >= 700 && story.length <= 800, locale + ': ' + story.length)
    assert.ok(story.length > 0, locale)
  }
})

test('Světlá nad Sázavou uses its verified château photograph and complete attribution', async () => {
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(html.includes('BíláVrána'))
  assert.ok(html.includes('CC BY-SA 3.0'))
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/3.0/'))
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Sv%C4%9Btl%C3%A1_nad_S%C3%A1zavou_-_z%C3%A1mek.jpg'))
  assert.ok(html.includes('https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Sv%C4%9Btl%C3%A1_nad_S%C3%A1zavou_-_z%C3%A1mek.jpg/1280px-Sv%C4%9Btl%C3%A1_nad_S%C3%A1zavou_-_z%C3%A1mek.jpg'))
  assert.match(html, /class="hero-photo"[^>]+width="1280" height="960" alt=/)
})

test('Světlá nad Sázavou is included in all seven localized sitemap entries', () => {
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of locales) assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale)
})
