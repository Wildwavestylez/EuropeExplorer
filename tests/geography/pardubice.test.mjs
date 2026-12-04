import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import relations from '../../data/geography/relations-data.js'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { onRequestGet } from '../../functions/[lang]/places/czechia/pardubice.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const slug = '/places/czechia/pardubice'
const lat = '50.0383643'
const lon = '15.7790772'

test('Pardubice keeps its verified identity and Pernštejn Square coordinates', async () => {
  const item = registry.destinations.find(entry => entry.id === 'cz-pardubice')
  assert.ok(item)
  assert.deepEqual(item.coordinates, { lat: Number(lat), lon: Number(lon) })
  assert.equal(item.route, slug)
  assert.equal(item.record_status, 'active')
  assert.equal(item.publication_status, 'source_implemented')
  assert.equal(item.deployment_verified, false)
  assert.deepEqual(item.supported_languages, locales)
  assert.equal(item.localized_names.de, 'Pardubitz')
})

test('Pardubice map deep link focuses the historic centre in all locales', async () => {
  for (const lang of locales) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200)
    const html = await response.text()
    assert.ok(html.includes('lat=' + lat + '&lon=' + lon + '&zoom=16&lang=' + lang))
    const storyStart = html.indexOf('<section class="story"')
    const paragraphStart = html.indexOf('<p>', storyStart) + 3
    const paragraphEnd = html.indexOf('</p>', paragraphStart)
    const story = storyStart >= 0 && paragraphStart >= 3 && paragraphEnd > paragraphStart ? html.slice(paragraphStart, paragraphEnd) : ""
    assert.ok(story, lang + ': missing editorial story')
    assert.ok(story.length >= 700 && story.length <= 800, lang + ': editorial story must be 700–800 characters')
  }
})

test('Pardubice uses the verified Renaissance castle photograph with complete attribution', async () => {
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(html.includes('Palickap'))
  assert.ok(html.includes('CC BY-SA 4.0'))
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'))
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Pardubice,_z%C3%A1mek,_hlavn%C3%AD_fas%C3%A1da_a_hodinov%C3%A1_v%C4%9B%C5%BE.jpg'))
  assert.match(html, /class="hero-photo"[^>]+width="960" height="720" alt=/)
  assert.match(html, /\.hero-photo\{display:block;width:100%;height:auto;object-fit:contain/)
})

test('Pardubice has eight localized Europe-wide discovery destinations and sitemap entries', async () => {
  for (const lang of locales) {
    assert.equal(relations.relations['cz-pardubice'][lang].length, 8, lang + ' must have exactly eight destinations')
    const html = await destinationDiscoveryHtml(lang, 'cz-pardubice')
    assert.ok(html.includes('Pokračujte v objevování Evropy') || lang !== 'cs')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, lang)
  }
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const lang of locales) assert.ok(sitemap.includes('https://europe-explorer.org/' + lang + slug))
})

test('Pardubice passes the shared SSR destination contract in all seven locales', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    const html = await response.text()
    const failures = inspectDestinationHtml(html, { locale, slug, name: 'Pardubice', lat, lon })
    assert.deepEqual(failures, [], locale + ': ' + failures.join(', '))
    for (const alternate of locales) assert.ok(html.includes('hreflang="' + alternate + '"'), locale + ': missing ' + alternate)
  }
})
