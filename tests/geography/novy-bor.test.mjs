import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/novy-bor.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))

test('Nový Bor is registered once in the Northern Bohemia city network with verified representative coordinates', () => {
  const matches = registry.destinations.filter(item => item.id === 'cz-novy-bor' || item.route === '/places/czechia/novy-bor')
  assert.equal(matches.length, 1)
  const destination = matches[0]
  assert.equal(destination.name, 'Nový Bor')
  assert.equal(destination.type, 'city')
  assert.equal(destination.route, '/places/czechia/novy-bor')
  assert.equal(destination.source_file, 'functions/[lang]/places/czechia/novy-bor.js')
  assert.deepEqual(destination.coordinates, { lat: 50.759731, lon: 14.557217 })
  assert.deepEqual(destination.supported_languages, locales)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  const region = regions.regions.find(item => item.id === 'cz-north-bohemia')
  assert.ok(region.destination_ids.includes('cz-novy-bor'))
})

test('All seven stories meet the editorial length target and use the verified Church of the Assumption photograph', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'HTTP 200 for ' + locale)
    const html = await response.text()
    assert.ok(html.includes('https://upload.wikimedia.org/wikipedia/commons/7/70/Kostel_Nanebevzet%C3%AD_P._Marie%2C_Nov%C3%BD_Bor%2C_N%C3%A1m%C4%9Bst%C3%AD_M%C3%ADru_05.JPG'), 'correct hero image for ' + locale)
    assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Kostel_Nanebevzet%C3%AD_P._Marie,_Nov%C3%BD_Bor,_N%C3%A1m%C4%9Bst%C3%AD_M%C3%ADru_05.JPG'), 'Commons source page for ' + locale)
    assert.ok(html.includes('Petr1888') && html.includes('CC BY-SA 3.0 Unported'), 'verified photo author and license for ' + locale)
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/3.0/'), 'Creative Commons license URL for ' + locale)
    assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Kostel_Nanebevzet%C3%AD_P._Marie,_Nov%C3%BD_Bor,_N%C3%A1m%C4%9Bst%C3%AD_M%C3%ADru_05.JPG'), 'license URL for ' + locale)
    const match = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
    assert.ok(match, 'editorial story for ' + locale)
    const story = match[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
  }
  const response = await onRequestGet({ params: { lang: 'cs' } })
  const html = await response.text()
  assert.ok(html.includes('Sklářské muzeum sídlí v empírové budově z roku 1804'), 'verified museum fact appears in Czech')
  assert.ok(html.includes('založil sklářský spolek roku 1893'), 'verified museum foundation date appears in Czech')
  assert.ok(html.includes('lat=50.75973&lon=14.55722&zoom=17'), 'map opens over Míru Square')
})

test('Nový Bor rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
