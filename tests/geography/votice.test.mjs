import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { onRequestGet } from '../../functions/[lang]/places/czechia/votice.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const slug = '/places/czechia/votice'
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations/cz-votice.json', import.meta.url), 'utf8'))
const photos = JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json', import.meta.url), 'utf8'))
const source = readFileSync(new URL('../../functions/[lang]/places/czechia/votice.js', import.meta.url), 'utf8')

function story(html) {
  const sectionStart = html.indexOf('<section class="story"')
  const paragraphStart = html.indexOf('<p>', sectionStart) + 3
  const paragraphEnd = html.indexOf('</p>', paragraphStart)
  assert.ok(sectionStart >= 0 && paragraphStart >= 3 && paragraphEnd > paragraphStart)
  return html.slice(paragraphStart, paragraphEnd).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Votice is registered as a seven-language city in Central Bohemia', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-votice')
  assert.ok(destination)
  assert.equal(destination.type, 'city')
  assert.equal(destination.route, slug)
  assert.equal(destination.publication_status, 'published')
  assert.equal(destination.deployment_verified, true)
  assert.deepEqual(destination.supported_languages, locales)
  assert.deepEqual(destination.coordinates, { lat: 49.639014, lon: 14.641851 })
  const centralBohemia = regions.regions.find(item => item.id === 'cz-central-bohemia')
  assert.ok(centralBohemia.destination_ids.includes('cz-votice'))
})

test('Votice renders complete localized SSR pages and 700–800 character stories', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + locale + '">'), locale + ': document language')
    assert.ok(html.includes('rel="canonical"'), locale + ': canonical')
    assert.ok(html.includes('hreflang="' + locale + '"'), locale + ': hreflang')
    assert.ok(html.includes('class="map-support"'), locale + ': map support')
    assert.ok(html.includes('class="cta"'), locale + ': primary map CTA')
    const length = story(html).length
    assert.ok(length >= 700 && length <= 800, locale + ': story length ' + length)
  }
})

test('Votice hero photo has verified attribution and all seven URLs are in sitemap', async () => {
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(source.includes('Standa Sojka'))
  assert.ok(source.includes('CC BY-SA 3.0'))
  assert.ok(html.includes('Franti%C5%A1k%C3%A1nsk%C3%BD_kl%C3%A1%C5%A1ter_ve_Votic%C3%ADch'))
  assert.ok(html.includes('width="1280" height="583"'))
  assert.ok(html.includes('og:image:width" content="1280"'))
  assert.ok(html.includes('og:image:height" content="583"'))
  for (const locale of locales) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale + ': sitemap entry')
  }
})


test('Votice belongs to the generated global nearest-eight network in all locales', () => {
  for (const locale of locales) {
    const neighbours = relations.locales[locale]
    assert.equal(neighbours.length, 8, locale + ': exactly eight nearest destinations')
    assert.ok(neighbours.every(item => item.id !== 'cz-votice'), locale + ': self excluded')
    const distances = neighbours.map(item => item.distance_km)
    assert.deepEqual(distances, [...distances].sort((a, b) => a - b), locale + ': nearest-first order')
  }
})

test('Votice photo is present in the generated destination photo index', () => {
  assert.deepEqual(photos.photos['cz-votice'], {
    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Franti%C5%A1k%C3%A1nsk%C3%BD_kl%C3%A1%C5%A1ter_ve_Votic%C3%ADch.JPG?width=1280',
    filePage: 'https://commons.wikimedia.org/wiki/File:Franti%C5%A1k%C3%A1nsk%C3%BD_kl%C3%A1%C5%A1ter_ve_Votic%C3%ADch.JPG',
    author: 'Standa Sojka',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
  })
})


test('Votice publication state is backed by the production deployment', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-votice')
  assert.equal(destination.publication_status, 'published')
  assert.equal(destination.deployment_verified, true)
  assert.equal(destination.indexing_status, 'unknown')
  assert.equal(registry.registry_version, 221)
})

test('unsupported locales return 404', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
