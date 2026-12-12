import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regionRegistry from '../../data/geography/regions.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/czechia/velke-mezirici.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const slug = '/places/czechia/velke-mezirici'
const lat = '49.3549'
const lon = '16.0127'

test('Velké Meziříčí is registered with its verified coordinates and Vysočina region', () => {
  const item = registry.destinations.find(destination => destination.id === 'cz-velke-mezirici')
  assert.ok(item)
  assert.equal(item.name, 'Velké Meziříčí')
  assert.equal(item.route, slug)
  assert.deepEqual(item.coordinates, { lat: 49.355, lon: 16.0116667 })
  assert.equal(item.publication_status, 'source_implemented')
  assert.equal(item.deployment_verified, false)
  assert.deepEqual(item.supported_languages, locales)
  const region = regionRegistry.regions.find(entry => entry.id === 'cz-vysocina')
  assert.ok(region)
  assert.ok(region.destination_ids.includes('cz-velke-mezirici'))
})

test('Velké Meziříčí renders seven localized SSR pages, stories and eight discovery links', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('lat=49.3549&lon=16.0127&zoom=16&lang=' + locale), locale)
    const start = html.indexOf('<section class="story"')
    const storyStart = html.indexOf('<p>', start) + 3
    const storyEnd = html.indexOf('</p>', storyStart)
    const story = html.slice(storyStart, storyEnd)
    assert.ok(story.length >= 700 && story.length <= 800, locale + ': story length ' + story.length)
    for (const alternate of locales) assert.ok(html.includes('hreflang="' + alternate + '"'), locale + ': ' + alternate)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale)
    assert.deepEqual(inspectDestinationHtml(html, { locale, slug, name: 'Velké Meziříčí', lat, lon }), [])
    assert.ok(html.indexOf('class="cta"') < html.indexOf('<figure class="photo-wrap">'), locale + ': primary map CTA must precede the hero photograph')
  }
})

test('Velké Meziříčí uses the verified castle photograph with complete attribution', async () => {
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(html.includes('Vlach Pavel'))
  assert.ok(html.includes('CC BY-SA 4.0'))
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'))
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Z%C3%A1mek_Velk%C3%A9_Mezi%C5%99%C3%AD%C4%8D%C3%AD.jpg'))
  assert.ok(html.includes('https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Z%C3%A1mek_Velk%C3%A9_Mezi%C5%99%C3%AD%C4%8D%C3%AD.jpg/1280px-Z%C3%A1mek_Velk%C3%A9_Mezi%C5%99%C3%AD%C4%8D%C3%AD.jpg'))
  assert.match(html, /class="hero-photo"[^>]+width="1280" height="960" alt=/)
})

test('Velké Meziříčí is included in all seven localized sitemap entries', () => {
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of locales) assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale)
})
