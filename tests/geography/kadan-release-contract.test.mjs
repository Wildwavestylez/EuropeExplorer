import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const route = await import('../../functions/[lang]/places/czechia/kadan.js')
const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Kadaň is a complete localized server-rendered destination with its verified Commons image', async () => {
  for (const lang of locales) {
    const response = await route.onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, lang)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + lang + '">'), lang + ': document language')
    assert.ok(html.includes('Kadaň') || lang === 'de', lang + ': destination identity')
    assert.ok(html.includes('Kaaden-Ringplatz-2.jpg'), lang + ': hero image')
    assert.ok(html.includes('/thumb/b/b3/'), lang + ': verified thumbnail path')
    assert.ok(html.includes('Photo: SchiDD'), lang + ': attribution')
    assert.ok(html.includes('CC BY-SA 4.0'), lang + ': license')
    assert.ok(html.includes('class="photo-credit"'), lang + ': visible credit')
    assert.ok(html.includes('class="story"'), lang + ': editorial story')
    assert.ok(html.includes('class="cta"'), lang + ': map CTA')
  }
})

test('Kadaň is registered in Northern Bohemia and all seven canonical routes are in the sitemap', () => {
  const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
  const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  const destination = registry.destinations.find(item => item.id === 'cz-kadan')
  const region = regions.regions.find(item => item.id === 'cz-north-bohemia')
  assert.ok(destination)
  assert.deepEqual(destination.coordinates, { lat: 50.375918, lon: 13.270654 })
  assert.ok(region.destination_ids.includes('cz-kadan'))
  for (const lang of locales) assert.ok(sitemap.includes('https://europe-explorer.org/' + lang + '/places/czechia/kadan'), lang)
})
