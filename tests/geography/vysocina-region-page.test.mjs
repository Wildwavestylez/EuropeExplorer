import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/vysocina.js'
const registry = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const region = registry.regions.find(item => item.id === 'cz-vysocina')
test('Vysočina is registered as a geographic region, not an administrative region', () => {
 assert.ok(region); assert.equal(region.type, 'geographic'); assert.equal(region.name, 'Vysočina')
 assert.ok(['cz-jihlava', 'cz-trebic', 'cz-telc', 'cz-nove-mesto-na-morave', 'cz-pelhrimov', 'cz-humpolec', 'cz-havlickuv-brod', 'cz-zdar-nad-sazavou', 'cz-zelena-hora', 'cz-chotebor'].every(id => region.destination_ids.includes(id)));
 assert.equal(new Set(region.destination_ids).size, region.destination_ids.length); assert.equal(region.route, '/places/czechia/vysocina')
})
test('Vysočina page renders all seven localized variants, map links and existing city guide', async () => {
 for (const lang of ['cs','de','en','es','fr','it','nl']) {
  const response = await onRequestGet({params:{lang}}); assert.equal(response.status,200)
  const html = await response.text()
  assert.ok(html.includes('<html lang="'+lang+'">'))
  assert.ok(html.includes('https://europe-explorer.org/'+lang+'/places/czechia/vysocina'))
  assert.ok(html.includes('href="/'+lang+'/places/czechia/trebic"'))
  assert.ok(html.includes('href="/'+lang+'/places/czechia/telc"'))
  assert.ok(html.includes('href="/'+lang+'/places/czechia/nove-mesto-na-morave"'))
  assert.ok(html.includes('href="/'+lang+'/places/czechia/pelhrimov"'))
  assert.ok(html.includes('href="/'+lang+'/places/czechia/humpolec"'))
  assert.ok(html.includes('href="/'+lang+'/places/czechia/havlickuv-brod"'))
  assert.ok(html.includes('href="/'+lang+'/places/czechia/zdar-nad-sazavou"'))
  assert.ok(html.includes('href="/'+lang+'/places/czechia/zelena-hora"'))
  assert.ok(html.includes(lang === 'de' ? '>Teltsch</a>' : '>Telč</a>'))
  assert.ok(html.includes('href="/'+lang+'/places/czechia/jihlava"'))
  assert.ok(html.includes('href="/'+lang+'/places/czechia"'))
 }
})
test('Vysočina is linked from the Czechia country hub', () => {
 const source = readFileSync(new URL('../../functions/[lang]/places/czechia.js', import.meta.url), 'utf8')
 assert.ok(source.includes("regionCard(t.vysocina, '/' + lang + '/places/czechia/vysocina')"))
})

test('Vysočina, Jihlava and Telč have all seven localized sitemap entries', () => {
 const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
 for (const lang of ['cs','de','en','es','fr','it','nl']) {
  assert.ok(sitemap.includes('https://europe-explorer.org/' + lang + '/places/czechia/vysocina'))
  assert.ok(sitemap.includes('https://europe-explorer.org/' + lang + '/places/czechia/jihlava'))
  assert.ok(sitemap.includes('https://europe-explorer.org/' + lang + '/places/czechia/telc'))
  assert.ok(sitemap.includes('https://europe-explorer.org/' + lang + '/places/czechia/nove-mesto-na-morave'))
  assert.ok(sitemap.includes('https://europe-explorer.org/' + lang + '/places/czechia/pelhrimov'))
  assert.ok(sitemap.includes('https://europe-explorer.org/' + lang + '/places/czechia/humpolec'))
  assert.ok(sitemap.includes('https://europe-explorer.org/' + lang + '/places/czechia/havlickuv-brod'))
  assert.ok(sitemap.includes('https://europe-explorer.org/' + lang + '/places/czechia/zdar-nad-sazavou'))
  assert.ok(sitemap.includes('https://europe-explorer.org/' + lang + '/places/czechia/zelena-hora'))
 }
})
