import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/horsovsky-tyn.js'
import { getDestinationRelations } from '../../functions/_lib/relations-loader.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const imageName = 'Hor%C5%A1ovsk%C3%BD_T%C3%BDn_2012-08-05_Z%C3%A1mek_-_pr%C5%AF%C4%8Del%C3%AD.jpg'
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

function story(html, locale) {
  const start = html.indexOf('<section class="story"')
  const headingEnd = html.indexOf('</h2>', start)
  const paragraphStart = html.indexOf('<p>', headingEnd)
  const paragraphEnd = html.indexOf('</p>', paragraphStart)
  assert.ok(start >= 0 && headingEnd >= 0 && paragraphStart >= 0 && paragraphEnd > paragraphStart, locale + ' editorial story')
  return html.slice(paragraphStart + 3, paragraphEnd)
    .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Horšovský Týn is registered in West Bohemia and all seven localized routes are in the sitemap', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-horsovsky-tyn')
  const region = regions.regions.find(item => item.id === 'cz-west-bohemia')
  assert.ok(destination)
  assert.equal(destination.route, '/places/czechia/horsovsky-tyn')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.deepEqual(destination.coordinates, { lat: 49.5294417, lon: 12.9443 })
  assert.ok(region.destination_ids.includes('cz-horsovsky-tyn'))
  for (const locale of locales) assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + destination.route), locale + ' sitemap URL')
})

test('Horšovský Týn renders a credited Renaissance castle photo and localized editorial story in all seven locales', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes(imageName), locale + ' castle façade photo')
    assert.ok(html.includes('Petr Kinšt'), locale + ' photo author')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ' photo license')
    assert.ok(html.includes('country=CZ'), locale + ' Czechia map link')
    assert.ok(html.includes('lat=49.5294417') && html.includes('lon=12.9443') && html.includes('zoom=17'), locale + ' historic-square map framing')
    assert.ok(html.includes('rel="canonical"') && html.includes('/' + locale + '/places/czechia/horsovsky-tyn'), locale + ' canonical URL')
    assert.ok(html.includes('hreflang="x-default"'), locale + ' x-default')
    assert.ok(html.includes('og:image:alt') && html.includes('twitter:image:alt'), locale + ' social image alt text')
    assert.ok(html.includes('id="destination-discovery"'), locale + ' global Nearest 8 section')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ' exactly eight generated nearest destinations')
    const length = story(html, locale).length
    assert.ok(length >= 700 && length <= 800, locale + ' story length is ' + length)
  }
})

test('Horšovský Týn has exactly eight generated global nearest destinations in each locale', async () => {
  const relations = await getDestinationRelations('cz-horsovsky-tyn')
  assert.ok(relations, 'generated destination relation shard is loaded')
  for (const locale of locales) {
    assert.equal(relations[locale].length, 8, locale + ' nearest-eight count')
    assert.equal(new Set(relations[locale].map(item => item.id)).size, 8, locale + ' unique nearest destinations')
    assert.ok(relations[locale].every(item => item.id !== 'cz-horsovsky-tyn'), locale + ' excludes the current destination')
    assert.deepEqual(relations[locale].map(item => item.distance_km), [...relations[locale].map(item => item.distance_km)].sort((a, b) => a - b), locale + ' nearest-first order')
  }
})

test('Horšovský Týn rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pt' } })
  assert.equal(response.status, 404)
})
