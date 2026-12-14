import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import photos from '../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../functions/_lib/relations-loader.js'
import { onRequestGet } from '../../functions/[lang]/places/austria/basilika-sonntagberg.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const id = 'at-basilika-sonntagberg'
const slug = '/places/austria/basilika-sonntagberg'
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

function story(html) {
  const sectionStart = html.indexOf('<section class="story"')
  const paragraphStart = html.indexOf('<p class="story-text">', sectionStart) + '<p class="story-text">'.length
  const paragraphEnd = html.indexOf('</p>', paragraphStart)
  assert.ok(sectionStart >= 0 && paragraphStart >= 0 && paragraphEnd > paragraphStart, 'editorial story must be rendered')
  return html.slice(paragraphStart, paragraphEnd).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Sonntagberg Basilica is an independent landmark with no parent hub', () => {
  const destination = registry.destinations.find(item => item.id === id)
  assert.ok(destination)
  assert.equal(destination.type, 'landmark')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope || 'global', 'global')
  assert.equal(destination.route, slug)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.deepEqual(destination.supported_languages, locales)
  assert.deepEqual(destination.coordinates, { lat: 47.99626, lon: 14.76262 })
  assert.ok(destination.aliases.includes('Wallfahrtsbasilika Sonntagberg'))
  assert.ok(!registry.destinations.some(item => item.id === id && item.parent_id))
})

test('Sonntagberg Basilica has eight global nearest destinations and seven sitemap routes', async () => {
  const relations = await getDestinationRelations(id)
  for (const locale of locales) {
    assert.equal(relations?.[locale]?.length, 8, locale + ': exactly eight nearest destinations')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale + ': sitemap entry')
  }
})

test('Sonntagberg Basilica has seven complete SSR pages, story length and photo attribution', async () => {
  assert.ok(photos.photos[id])
  assert.equal(photos.photos[id].filePage, 'https://commons.wikimedia.org/wiki/File:Wallfahrtsbasilika_zur_Hl._Dreifaltigkeit,_Luftbild.JPG')
  assert.equal(photos.photos[id].author, 'Arcomonte26')
  assert.equal(photos.photos[id].license, 'CC BY-SA 3.0 AT')
  assert.equal(photos.photos[id].licenseUrl, 'https://creativecommons.org/licenses/by-sa/3.0/at/deed.en')
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale + ': SSR response')
    const html = await response.text()
    const length = story(html).length
    assert.ok(length >= 700 && length <= 800, locale + ': story length ' + length)
    assert.ok(html.includes('Arcomonte26'), locale + ': photo author')
    assert.ok(html.includes('CC BY-SA 3.0 AT'), locale + ': photo license')
    assert.ok(html.includes('lat=47.996260&amp;lon=14.762620&amp;zoom=17'), locale + ': basilica map framing')
    const breadcrumb = html.slice(html.indexOf('<nav aria-label="Breadcrumb"'), html.indexOf('</nav>'))
    assert.ok(!breadcrumb.includes('/places/austria/amstetten'), locale + ': no false Amstetten parent link')
  }
})
