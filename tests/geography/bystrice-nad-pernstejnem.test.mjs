import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regionRegistry from '../../data/geography/regions.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/czechia/bystrice-nad-pernstejnem.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const slug = '/places/czechia/bystrice-nad-pernstejnem'
const lat = '49.523208'
const lon = '16.260633'

test('Bystřice nad Pernštejnem is registered with its verified coordinates and Vysočina region', () => {
  const item = registry.destinations.find(destination => destination.id === 'cz-bystrice-nad-pernstejnem')
  assert.ok(item)
  assert.equal(item.name, 'Bystřice nad Pernštejnem')
  assert.equal(item.route, slug)
  assert.deepEqual(item.coordinates, { lat: 49.523208, lon: 16.260633 })
  assert.equal(item.publication_status, 'source_implemented')
  assert.equal(item.deployment_verified, false)
  assert.deepEqual(item.supported_languages, locales)
  const region = regionRegistry.regions.find(entry => entry.id === 'cz-vysocina')
  assert.ok(region)
  assert.ok(region.destination_ids.includes('cz-bystrice-nad-pernstejnem'))
})

test('Bystřice renders seven localized SSR pages, 700–800 character stories and eight discovery links', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('lat=49.523208&lon=16.260633&zoom=16&lang=' + locale), locale)
    const start = html.indexOf('<section class="story"')
    const storyStart = html.indexOf('<p>', start) + 3
    const storyEnd = html.indexOf('</p>', storyStart)
    const story = html.slice(storyStart, storyEnd)
    assert.ok(story.length >= 700 && story.length <= 800, locale + ': story length ' + story.length)
    for (const alternate of locales) assert.ok(html.includes('hreflang="' + alternate + '"'), locale + ': ' + alternate)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale)
    assert.deepEqual(inspectDestinationHtml(html, { locale, slug, name: 'Bystřice nad Pernštejnem', lat, lon }), [])
    assert.ok(html.indexOf('class="cta"') < html.indexOf('<figure class="photo-wrap">'), locale + ': primary map CTA must precede the hero photograph')
  }
})

test('Bystřice uses the verified St Lawrence Church photograph with complete attribution', async () => {
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(html.includes('MartinVeselka'))
  assert.ok(html.includes('CC BY-SA 4.0'))
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'))
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Byst%C5%99ice_nad_Pern%C5%A1tejnem_-_kostel_sv._Vav%C5%99ince_na_n%C3%A1m%C4%9Bst%C3%AD_%28duben_2023%29_%281%29.jpg'))
  assert.ok(html.includes('https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Byst%C5%99ice_nad_Pern%C5%A1tejnem_-_kostel_sv._Vav%C5%99ince_na_n%C3%A1m%C4%9Bst%C3%AD_%28duben_2023%29_%281%29.jpg/1280px-Byst%C5%99ice_nad_Pern%C5%A1tejnem_-_kostel_sv._Vav%C5%99ince_na_n%C3%A1m%C4%9Bst%C3%AD_%28duben_2023%29_%281%29.jpg'))
  assert.match(html, /class="hero-photo"[^>]+width="1280" height="960" alt=/)
})

test('Bystřice is included in all seven localized sitemap entries', () => {
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of locales) assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale)
})
