import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import relations from './relation-shard-fixture.mjs'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { onRequestGet } from '../../functions/[lang]/places/czechia/usti-nad-orlici.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const slug = '/places/czechia/usti-nad-orlici'
const lat = '49.97363'
const lon = '16.39391'

test('Ústí nad Orlicí is registered with its verified Mírové Square coordinates', async () => {
  const item = registry.destinations.find(entry => entry.id === 'cz-usti-nad-orlici')
  assert.ok(item)
  assert.deepEqual(item.coordinates, { lat: Number(lat), lon: Number(lon) })
  assert.equal(item.route, slug)
  assert.equal(item.record_status, 'active')
  assert.equal(item.publication_status, 'source_implemented')
  assert.equal(item.deployment_verified, false)
  assert.deepEqual(item.supported_languages, locales)
})

test('all seven localized pages focus Mírové Square and meet the story length standard', async () => {
  for (const lang of locales) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200)
    const html = await response.text()
    assert.ok(html.includes('lat=' + lat + '&lon=' + lon + '&zoom=16&lang=' + lang))
    const storyStart = html.indexOf('<section class="story"')
    const paragraphStart = html.indexOf('<p>', storyStart) + 3
    const paragraphEnd = html.indexOf('</p>', paragraphStart)
    const story = storyStart >= 0 && paragraphStart >= 3 && paragraphEnd > paragraphStart ? html.slice(paragraphStart, paragraphEnd) : ''
    assert.ok(story, lang + ': missing editorial story')
    assert.ok(story.length >= 700 && story.length <= 800, lang + ': story length ' + story.length)
  }
})

test('hero image has Commons attribution and its original aspect ratio', async () => {
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(html.includes('Fojsinek'))
  assert.ok(html.includes('CC BY-SA 4.0'))
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'))
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:%C3%9Ast%C3%AD_nad_Orlic%C3%AD_-_M%C3%ADrov%C3%A9_n%C3%A1m%C4%9Bst%C3%AD.jpg'))
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/Special:FilePath/%C3%9Ast%C3%AD_nad_Orlic%C3%AD_-_M%C3%ADrov%C3%A9_n%C3%A1m%C4%9Bst%C3%AD.jpg?width=1280'))
  assert.ok(!html.includes('thumb.wikimedia.org'))
  assert.match(html, /class="hero-photo"[^>]+width="1280" height="559" alt=/)
  assert.match(html, /\.hero-photo\{display:block;width:100%;height:auto;object-fit:contain/)
})

test('Ústí nad Orlicí has eight localized discovery links and seven sitemap routes', async () => {
  for (const lang of locales) {
    assert.equal(relations.relations['cz-usti-nad-orlici'][lang].length, 8, lang)
    const html = await destinationDiscoveryHtml(lang, 'cz-usti-nad-orlici')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, lang)
  }
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const lang of locales) assert.ok(sitemap.includes('https://europe-explorer.org/' + lang + slug))
})

test('Ústí nad Orlicí passes the shared SSR contract in all seven locales', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    const html = await response.text()
    const failures = inspectDestinationHtml(html, { locale, slug, name: 'Ústí nad Orlicí', lat, lon })
    assert.deepEqual(failures, [], locale + ': ' + failures.join(', '))
    for (const alternate of locales) assert.ok(html.includes('hreflang="' + alternate + '"'), locale + ': missing ' + alternate)
  }
})
