import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regions from '../../data/geography/regions.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/czechia/krnov.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const slug = '/places/czechia/krnov'
const lat = '50.08976'
const lon = '17.70350'
const imageUrl = 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Krnov%2C_Cvil%C3%ADn_%282%29.jpg'

test('Krnov is registered as a city in North Moravia and Silesia', () => {
  const item = registry.destinations.find(entry => entry.id === 'cz-krnov')
  const region = regions.regions.find(entry => entry.id === 'cz-north-moravia-silesia')
  assert.ok(item)
  assert.deepEqual(item.coordinates, { lat: Number(lat), lon: Number(lon) })
  assert.equal(item.route, slug)
  assert.equal(item.publication_status, 'source_implemented')
  assert.equal(item.deployment_verified, false)
  assert.deepEqual(item.supported_languages, locales)
  assert.equal(item.localized_names.de, 'Jägerndorf')
  assert.ok(region.destination_ids.includes('cz-krnov'))
})

test('Krnov renders localized map links, regional breadcrumb and 700–800 character stories in all seven locales', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('view=map&country=CZ&lat=' + lat + '&lon=' + lon + '&zoom=16&lang=' + locale))
    assert.ok(html.includes('href="/' + locale + '/places/czechia/north-moravia-silesia"'))
    const storyStart = html.indexOf('<section class="story"')
    const storyTextStart = html.indexOf('<p>', storyStart) + 3
    const storyTextEnd = html.indexOf('</p>', storyTextStart)
    const storyLength = html.slice(storyTextStart, storyTextEnd).length
    assert.ok(storyLength >= 700 && storyLength <= 800, locale + ': story length ' + storyLength)
    assert.ok(html.includes('"latitude":50.08976,"longitude":17.7035'), locale + ': structured coordinates')
    assert.ok(html.includes('"@type":"City"'), locale + ': City structured data')
    assert.ok(html.includes('"@type":"BreadcrumbList"'), locale + ': breadcrumb structured data')
    assert.equal((html.match(/class="cta"/g) || []).length, 1, locale + ': exactly one primary CTA')
    for (const alternate of locales) assert.ok(html.includes('hreflang="' + alternate + '"'), locale + ': alternate ' + alternate)
    assert.deepEqual(inspectDestinationHtml(html, { locale, slug, name: 'Krnov', lat, lon }), [], locale)
  }
})

test('Krnov uses the credited Cvilín pilgrimage church photograph', async () => {
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(html.includes(imageUrl))
  assert.ok(html.includes('Vlach Pavel'))
  assert.ok(html.includes('CC BY-SA 4.0'))
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'))
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Krnov,_Cvil%C3%ADn_(2).jpg'))
  assert.match(html, /class="hero-photo"[^>]+width="3648" height="2432" alt=/)
  assert.match(html, /\.hero-photo\{display:block;width:100%;height:auto;object-fit:contain/)
})

test('Krnov is included in the public sitemap in all seven locales', async () => {
  const { readFileSync } = await import('node:fs')
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of locales) assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale)
})
