import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/east-bohemia.js'

const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const supported = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('East Bohemia is an active geographic hub with the two planned administrative child regions', () => {
  const east = regions.regions.find(region => region.id === 'cz-east-bohemia')
  assert.ok(east)
  assert.equal(east.type, 'geographic')
  assert.equal(east.record_status, 'active')
  assert.equal(east.publication_status, 'source_implemented')
  assert.deepEqual(east.child_region_ids, ['cz-kralovehradecky-kraj', 'cz-pardubicky-kraj'])
  for (const id of east.child_region_ids) {
    const child = regions.regions.find(region => region.id === id)
    assert.ok(child, `Missing child region ${id}`)
    assert.equal(child.type, 'administrative')
    assert.equal(child.record_status, 'candidate')
    assert.equal(child.publication_status, 'not_started')
  }
})

test('East Bohemia hub renders in all seven supported languages without linking to unfinished child pages', async () => {
  for (const lang of supported) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, `unexpected status for ${lang}`)
    const html = await response.text()
    assert.match(html, new RegExp(`<html lang="${lang}"`))
    assert.match(html, /Krkonoše|Riesengebirge|Bohemian Paradise|Krkonoše y sus estribaciones|Monts des Géants|Reuzengebergte/)
    assert.match(html, /Hradec Králové|Königgrätz|Hradec Králové Region/)
    assert.match(html, /Pardubice|Pardubitz/)
    assert.match(html, /rel="canonical"/)
    assert.doesNotMatch(html, /href="[^"]*kralovehradecky-kraj/)
    assert.doesNotMatch(html, /href="[^"]*pardubicky-kraj/)
  }
})

test('East Bohemia hub rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
