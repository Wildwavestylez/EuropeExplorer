import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/frantiskovy-lazne.js'

const registry = JSON.parse(fs.readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const destination = registry.destinations.find(item => item.id === 'cz-frantiskovy-lazne')

test('Františkovy Lázně is registered once with its verified UNESCO component coordinates', () => {
  assert.ok(destination)
  assert.equal(registry.destinations.filter(item => item.id === 'cz-frantiskovy-lazne').length, 1)
  assert.equal(destination.route, '/places/czechia/frantiskovy-lazne')
  assert.equal(destination.source_file, 'functions/[lang]/places/czechia/frantiskovy-lazne.js')
  assert.deepEqual(destination.coordinates, { lat: 50.117222, lon: 12.350556 })
  assert.deepEqual(destination.supported_languages, ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl'])
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
})

test('all seven localized routes render the established map deep link, breadcrumbs and credited hero photo', async () => {
  for (const lang of ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, lang)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + lang + '"'), lang)
    assert.ok(html.includes('view=map&country=CZ&lat=50.1200&lon=12.3515&zoom=16&lang=' + lang), lang)
    assert.ok(html.includes('/' + lang + '/places/czechia/west-bohemia'), lang)
    assert.ok(html.includes('Franti%C5%A1kovy_L%C3%A1zn%C4%9B_dvorana_Glauberov%C3%BDch_pramen%C5%AF_%287%29.jpg'), lang)
    assert.ok(html.includes('Vojtěch Dočkal'), lang)
    assert.ok(html.includes('CC BY-SA 4.0'), lang)
    assert.ok(html.includes('"latitude":50.117222,"longitude":12.350556'), lang)
  }
})
