import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import regionRegistry from '../../data/geography/regions.json' with { type: 'json' }
import { onRequestGet } from '../../seo-pages/places/switzerland/kanton-schaffhausen.js'

const REGION_ID = 'ch-kanton-schaffhausen'
const SLUG = '/places/switzerland/kanton-schaffhausen'
const SITE = 'https://europe-explorer.org'
const LANGUAGES = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Schaffhausen region registry has the correct active canton record', () => {
  const region = regionRegistry.regions.find(item => item.id === REGION_ID)
  assert.ok(region, 'Schaffhausen region record exists')
  assert.equal(region.name, 'Kanton Schaffhausen')
  assert.equal(region.route, SLUG)
  assert.equal(region.source_file, 'seo-pages/places/switzerland/kanton-schaffhausen.js')
  assert.equal(region.type, 'administrative')
  assert.equal(region.record_status, 'active')
  assert.equal(region.publication_status, 'source_implemented')
  assert.deepEqual(region.supported_languages, LANGUAGES)
  assert.equal(region.destination_ids.length, 0)
  assert.deepEqual(region.map_scope.country_codes, ['CH'])
  assert.deepEqual(region.map_scope.bbox, [8.45, 47.57, 8.9, 47.82])
})

test('Schaffhausen server-renders localized SEO, map CTA, photo and structured data in all seven locales', async () => {
  const names = {cs:'Kanton Schaffhausen',de:'Kanton Schaffhausen',en:'Canton of Schaffhausen',es:'Cantón de Schaffhausen',fr:'Canton de Schaffhouse',it:'Cantone di Sciaffusa',nl:'Kanton Schaffhausen'}
  for (const lang of LANGUAGES) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, lang + ': status')
    const html = await response.text()
    const canonical = SITE + '/' + lang + SLUG
    assert.match(html, new RegExp('<html lang="' + lang + '">'), lang + ': document language')
    assert.ok(html.includes('<title>') && html.includes('Europe Explorer</title'), lang + ': SEO title')
    assert.ok(html.includes('<meta name="description"'), lang + ': meta description')
    assert.ok(html.includes('<link rel="canonical" href="' + canonical + '">'), lang + ': canonical')
    assert.ok(html.includes('hreflang="' + lang + '"'), lang + ': localized hreflang')
    assert.ok(html.includes('property="og:title"') && html.includes('property="og:description"'), lang + ': Open Graph')
    assert.ok(html.includes('Schaffhausen_-_Munot_01.jpg'), lang + ': representative image')
    assert.ok(html.includes('H. Zell') && html.includes('CC BY-SA 3.0'), lang + ': photo attribution')
    assert.ok(html.includes('aria-label="Breadcrumb"'), lang + ': breadcrumb')
    assert.ok(html.includes('country=CH&amp;lat=47.6965&amp;lon=8.6363&amp;zoom=9&amp;lang=' + lang), lang + ': map deep link')
    assert.ok(html.includes('href="/' + lang + '/places/switzerland"'), lang + ': country guide link')
    assert.ok(html.includes('schema.org'), lang + ': structured data')
    assert.ok(html.includes('hreflang="x-default"'), lang + ': x-default hreflang')
    const jsonLd = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
    assert.ok(jsonLd, lang + ': JSON-LD script exists')
    const structured = JSON.parse(jsonLd[1])
    assert.equal(structured[0]['@type'], 'AdministrativeArea', lang + ': region schema type')
    assert.equal(structured[0].name, names[lang], lang + ': localized region name')
    assert.equal(structured[1]['@type'], 'BreadcrumbList', lang + ': breadcrumb schema')
    assert.equal(structured[1].itemListElement[1].item, canonical, lang + ': breadcrumb canonical')
    assert.equal((html.match(/<h1\b/g) || []).length, 1, lang + ': one H1')
    assert.equal((html.match(/class="cta"/g) || []).length, 1, lang + ': one primary map CTA')
    assert.ok(html.indexOf('class="hero-action"') < html.indexOf('<figure class="hero-photo">'), lang + ': CTA before hero image')
  }
})

test('Schaffhausen rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pt' } })
  assert.equal(response.status, 404)
})

test('Schaffhausen has canonical sitemap URLs in every supported locale', () => {
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const lang of LANGUAGES) assert.ok(sitemap.includes('<loc>' + SITE + '/' + lang + SLUG + '</loc>'), lang + ': sitemap URL')
})
