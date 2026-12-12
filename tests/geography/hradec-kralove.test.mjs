import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/hradec-kralove.js'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Hradec Králové is registered as an East Bohemia city destination', () => {
  const city = registry.destinations.find(item => item.id === 'cz-hradec-kralove')
  assert.ok(city)
  assert.equal(city.route, '/places/czechia/hradec-kralove')
  assert.equal(city.publication_status, 'source_implemented')
  assert.deepEqual(city.supported_languages, locales)
  const east = regions.regions.find(item => item.id === 'cz-east-bohemia')
  assert.ok(east)
  assert.ok(['cz-ceska-trebova', 'cz-chrudim', 'cz-dvur-kralove-nad-labem', 'cz-hradec-kralove', 'cz-jaromer', 'cz-jicin', 'cz-litomysl', 'cz-nachod', 'cz-pardubice', 'cz-trutnov'].every(id => east.destination_ids.includes(id)))
  assert.equal(new Set(east.destination_ids).size, east.destination_ids.length)
  assert.deepEqual(east.child_region_ids, [])
  assert.equal(regions.regions.some(item => ['cz-kralovehradecky-kraj', 'cz-pardubicky-kraj'].includes(item.id)), false)
})

test('Hradec Králové landing page renders SEO, East Bohemia breadcrumb and map link in all locales', async () => {
  for (const lang of locales) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, `unexpected status for ${lang}`)
    const html = await response.text()
    assert.match(html, new RegExp(`<html lang="${lang}"`))
    assert.ok(html.includes('</title>'))
    assert.match(html, /rel="canonical"/)
    assert.match(html, new RegExp(`hreflang="${lang}"`))
    assert.match(html, /Hradec Králové/)
    assert.match(html, /960px-Hradec_Kr%C3%A1lov%C3%A9/)
    assert.ok(html.includes('href="https://commons.wikimedia.org/wiki/User:Michielverbeek"') && html.includes('>Michielverbeek</a>'))
    assert.match(html, /width="960" height="1371"/)
    assert.match(html, /Wikimedia Commons/)
    assert.match(html, /CC BY-SA 4.0/)
    assert.match(html, /view=map/)
    assert.match(html, /east-bohemia/)
    assert.match(html, /Salon|Königgrätz|Salón|République|Repubblica|Republiek/)
  }
})

test('Hradec Králové landing page rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
