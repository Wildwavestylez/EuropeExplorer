import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import regionRegistry from '../../data/geography/regions.json' with { type: 'json' }
import { onRequestGet } from '../../seo-pages/places/switzerland/kanton-st-gallen.js'

const REGION_ID = 'ch-kanton-st-gallen'
const SLUG = '/places/switzerland/kanton-st-gallen'
const SITE = 'https://europe-explorer.org'
const LANGUAGES = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('St. Gallen region registry has the correct active canton record', () => {
  const item = regionRegistry.regions.find(region => region.id === REGION_ID)
  assert.ok(item, 'St. Gallen region record exists')
  assert.equal(item.name, 'Kanton St. Gallen')
  assert.equal(item.route, SLUG)
  assert.equal(item.source_file, 'seo-pages/places/switzerland/kanton-st-gallen.js')
  assert.equal(item.type, 'administrative')
  assert.equal(item.record_status, 'active')
  assert.equal(item.publication_status, 'source_implemented')
  assert.deepEqual(item.supported_languages, LANGUAGES)
  assert.deepEqual(item.destination_ids, [])
  assert.deepEqual(item.map_scope.country_codes, ['CH'])
  assert.deepEqual(item.map_scope.bbox, [8.85, 46.85, 9.7, 47.55])
})

test('St. Gallen server-renders localized SEO, map CTA, photo and structured data in all seven locales', async () => {
  const names = {cs:'Kanton St. Gallen',de:'Kanton St. Gallen',en:'Canton of St. Gallen',es:'Cantón de San Galo',fr:'Canton de Saint-Gall',it:'Cantone di San Gallo',nl:'Kanton Sankt Gallen'}
  for (const lang of LANGUAGES) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, lang + ': status')
    const html = await response.text()
    const canonical = SITE + '/' + lang + SLUG
    assert.match(html, new RegExp('<html lang="' + lang + '">'), lang + ': document language')
    assert.ok(html.includes('<title>') && html.includes('Europe Explorer</title>'), lang + ': SEO title')
    assert.ok(html.includes('<meta name="description"'), lang + ': meta description')
    assert.ok(html.includes('<link rel="canonical" href="' + canonical + '">'), lang + ': canonical')
    assert.ok(html.includes('hreflang="' + lang + '"'), lang + ': localized hreflang')
    assert.ok(html.includes('property="og:title"') && html.includes('property="og:description"'), lang + ': Open Graph')
    assert.ok(html.includes('Abbey_of_Saint_Gall'), lang + ': representative image')
    assert.ok(html.includes('Jakub Hałun') && html.includes('CC BY 4.0'), lang + ': photo attribution')
    assert.ok(html.includes('aria-label="Breadcrumb"'), lang + ': breadcrumb')
    assert.ok(html.includes('country=CH&amp;lat=47.423547&amp;lon=9.375987&amp;zoom=13&amp;lang=' + lang), lang + ': map deep link')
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

test('St. Gallen rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pt' } })
  assert.equal(response.status, 404)
})

test('St. Gallen has canonical sitemap URLs in every supported locale', () => {
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const lang of LANGUAGES) assert.ok(sitemap.includes('<loc>' + SITE + '/' + lang + SLUG + '</loc>'), lang + ': sitemap URL')
})
