import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { onRequestGet } from '../../functions/[lang]/places/czechia/kralupy-nad-vltavou.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const id = 'cz-kralupy-nad-vltavou'
const slug = '/places/czechia/kralupy-nad-vltavou'
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations/cz-kralupy-nad-vltavou.json', import.meta.url), 'utf8'))
const photos = JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const centralBohemiaSource = readFileSync(new URL('../../functions/[lang]/places/czechia/central-bohemia.js', import.meta.url), 'utf8')

function story(html) {
  const sectionStart = html.indexOf('<section class="story"')
  const paragraphStart = html.indexOf('<p>', sectionStart) + 3
  const paragraphEnd = html.indexOf('</p>', paragraphStart)
  assert.ok(sectionStart >= 0 && paragraphStart >= 3 && paragraphEnd > paragraphStart, 'editorial story must be rendered')
  return html.slice(paragraphStart, paragraphEnd).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Kralupy nad Vltavou is registered as a seven-language Central Bohemian city', () => {
  const destination = registry.destinations.find(item => item.id === id)
  assert.ok(destination)
  assert.equal(destination.type, 'city')
  assert.equal(destination.route, slug)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.deepEqual(destination.supported_languages, locales)
  assert.deepEqual(destination.coordinates, { lat: 50.239722, lon: 14.310944 })
  const centralBohemia = regions.regions.find(item => item.id === 'cz-central-bohemia')
  assert.ok(centralBohemia)
  assert.ok(centralBohemia.destination_ids.includes(id))
})

test('Kralupy editorial stories meet the 700–800 character target in all locales', async () => {
  for (const locale of locales) {
    const html = await (await onRequestGet({ params: { lang: locale } })).text()
    const length = story(html).length
    assert.ok(length >= 700 && length <= 800, locale + ': story length ' + length)
    assert.ok(html.includes('lat=50.239722&lon=14.310944&zoom=16'), locale + ': historic-centre map framing')
    assert.ok(html.includes('hreflang="' + locale + '"'), locale + ': localized alternate route')
    assert.ok(html.includes('class="map-support"'), locale + ': map support copy')
  }
})

test('Kralupy hero photo attribution and reusable destination metadata are complete', async () => {
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(html.includes('1280px-Kralupy_nad_Vltavou%2C_Palack%C3%A9ho_n%C3%A1m%C4%9Bst%C3%AD_a_kostel.jpg'))
  assert.ok(html.includes('Photo: ŠJů'))
  assert.ok(html.includes('Palack%C3%A9ho_n%C3%A1m%C4%9Bst%C3%AD_a_kostel.jpg'))
  assert.ok(html.includes('File:Kralupy_nad_Vltavou,_Palack%C3%A9ho_n%C3%A1m%C4%9Bst%C3%AD_a_kostel.jpg'))
  assert.ok(html.includes('CC BY-SA 3.0'))
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/3.0/'))
  assert.ok(html.includes('width="1280" height="960"'))
  assert.ok(html.includes('alt="Palackého náměstí a kostel Nanebevzetí Panny Marie a svatého Václava v Kralupech nad Vltavou"'))
  assert.ok(photos.photos[id])
  assert.equal(photos.photos[id].filePage, 'https://commons.wikimedia.org/wiki/File:Kralupy_nad_Vltavou,_Palack%C3%A9ho_n%C3%A1m%C4%9Bst%C3%AD_a_kostel.jpg')
  assert.equal(photos.photos[id].author, 'ŠJů')
  assert.equal(photos.photos[id].license, 'CC BY-SA 3.0')
  assert.equal(photos.photos[id].licenseUrl, 'https://creativecommons.org/licenses/by-sa/3.0/')
})

test('Kralupy has eight generated nearest destinations and seven sitemap routes', () => {
  assert.equal(relations.destination_id, id)
  for (const locale of locales) {
    assert.equal(relations.locales[locale].length, 8, locale + ': exactly eight nearest destinations')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale + ': sitemap entry')
  }
})

test('Central Bohemia regional guide links to Kralupy in all seven locales', () => {
  assert.equal(centralBohemiaSource.split(slug).length - 1, 7, 'one regional card per locale')
})
