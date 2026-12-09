import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { onRequestGet } from '../../functions/[lang]/places/czechia/sedlcany.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const id = 'cz-sedlcany'
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const photos = JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json', import.meta.url), 'utf8'))

function story(html) {
  const sectionStart = html.indexOf('<section class="story"')
  const headingEnd = html.indexOf('</h2>', sectionStart)
  const paragraphStart = html.indexOf('<p>', headingEnd) + 3
  const paragraphEnd = html.indexOf('</p>', paragraphStart)
  assert.ok(sectionStart >= 0 && headingEnd >= 0 && paragraphEnd > paragraphStart, 'editorial story must be rendered')
  return html.slice(paragraphStart, paragraphEnd).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Sedlčany has verified city coordinates and seven supported locales', () => {
  const destination = registry.destinations.find(item => item.id === id)
  assert.ok(destination)
  assert.equal(destination.type, 'city')
  assert.deepEqual(destination.coordinates, { lat: 49.66065, lon: 14.426686 })
  assert.deepEqual(destination.supported_languages, locales)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
})

test('Sedlčany editorial stories meet the 700–800 character target in all locales', async () => {
  for (const locale of locales) {
    const html = await (await onRequestGet({ params: { lang: locale } })).text()
    const length = story(html).length
    assert.ok(length >= 700 && length <= 800, locale + ': story length ' + length)
    assert.ok(html.includes('lat=49.6589&lon=14.4260&zoom=16'), locale + ': historic-centre map framing')
  }
})

test('Sedlčany hero image has verified attribution, license and natural dimensions', async () => {
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(html.includes('1280px-Sedl%C4%8Dany%2C_kostel_svat%C3%A9ho_Martina_a_zvonice_%2801%29.jpg'))
  assert.ok(html.includes('Photo: ŠJů'))
  assert.ok(html.includes('CC BY 4.0'))
  assert.ok(html.includes('https://creativecommons.org/licenses/by/4.0/'))
  assert.ok(html.includes('width="1280" height="960"'))
  assert.ok(html.includes('alt="Gotický kostel svatého Martina a zvonice v Sedlčanech"'))
  assert.ok(photos.photos[id])
  assert.equal(photos.photos[id].author, 'ŠJů')
  assert.equal(photos.photos[id].license, 'CC BY 4.0')
  assert.equal(photos.photos[id].licenseUrl, 'https://creativecommons.org/licenses/by/4.0/')
})
