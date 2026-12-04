import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/east-bohemia.js'

const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const supported = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('East Bohemia remains one geographic hub with city destinations, not administrative child hubs', () => {
  const east = regions.regions.find(region => region.id === 'cz-east-bohemia')
  assert.ok(east)
  assert.equal(east.type, 'geographic')
  assert.equal(east.record_status, 'active')
  assert.equal(east.publication_status, 'source_implemented')
  assert.deepEqual(east.destination_ids, ["cz-ceska-trebova","cz-chrudim","cz-dvur-kralove-nad-labem","cz-hradec-kralove","cz-jaromer","cz-jicin","cz-litomysl","cz-nachod","cz-pardubice","cz-rychnov-nad-kneznou","cz-svitavy","cz-trutnov","cz-usti-nad-orlici"])
  assert.deepEqual(east.child_region_ids, [])
  assert.equal(regions.regions.some(region => ['cz-kralovehradecky-kraj', 'cz-pardubicky-kraj'].includes(region.id)), false)
})

test('East Bohemia hub lists implemented destination pages in all locales', async () => {
  for (const lang of supported) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, `unexpected status for ${lang}`)
    const html = await response.text()
    assert.match(html, new RegExp(`<html lang="${lang}"`))
    assert.match(html, /Krkonoše|Riesengebirge|Bohemian Paradise|Krkonoše y sus estribaciones|Monts des Géants|Reuzengebergte/)
    assert.match(html, /Hradec Králové|Königgrätz/)
    assert.match(html, /Pardubice|Pardubitz/)
    assert.match(html, /Chrudim/)
    assert.match(html, /rel="canonical"/)
    for (const slug of ["hradec-kralove","jicin","nachod","rychnov-nad-kneznou","trutnov","dvur-kralove-nad-labem","jaromer","pardubice","chrudim","svitavy","usti-nad-orlici","ceska-trebova","litomysl"]) {
      assert.ok(html.includes('href="/' + lang + '/places/czechia/' + slug + '"'), 'missing ' + slug + ' in ' + lang)
    }
    assert.doesNotMatch(html, /kralovehradecky-kraj|pardubicky-kraj/)
  }
})

test('East Bohemia hub rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
