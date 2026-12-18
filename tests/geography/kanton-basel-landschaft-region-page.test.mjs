import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import regionRegistry from '../../data/geography/regions.json' with { type: 'json' }
import { onRequestGet } from '../../seo-pages/places/switzerland/kanton-basel-landschaft.js'

const REGION_ID = 'ch-kanton-basel-landschaft'
const SLUG = '/places/switzerland/kanton-basel-landschaft'
const SITE = 'https://europe-explorer.org'
const LANGUAGES = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Basel-Landschaft region registry has the correct active canton record', () => {
  const region = regionRegistry.regions.find(item => item.id === REGION_ID)
  assert.ok(region, 'Basel-Landschaft region record exists')
  assert.equal(region.name, 'Kanton Basel-Landschaft')
  assert.equal(region.route, SLUG)
  assert.equal(region.source_file, 'seo-pages/places/switzerland/kanton-basel-landschaft.js')
  assert.equal(region.type, 'administrative')
  assert.equal(region.record_status, 'active')
  assert.equal(region.publication_status, 'source_implemented')
  assert.deepEqual(region.supported_languages, LANGUAGES)
  assert.equal(region.destination_ids.length, 0, 'unimplemented city pages are not linked')
  assert.deepEqual(region.map_scope.country_codes, ['CH'])
})

test('Basel-Landschaft server-renders localized SEO, map CTA, photo and structured data in all seven locales', async () => {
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
    assert.ok(html.includes('property="og:title"'), lang + ': Open Graph title')
    assert.ok(html.includes('property="og:description"'), lang + ': Open Graph description')
    assert.ok(html.includes('Augst_Augusta_Raurica.jpg'), lang + ': representative image')
    assert.ok(html.includes('Uwelino') && html.includes('CC BY-SA 4.0'), lang + ': photo attribution')
    assert.ok(html.includes('aria-label="Breadcrumb"'), lang + ': breadcrumb')
    assert.ok(html.includes('country=CH&amp;lat=47.45&amp;lon=7.72&amp;zoom=9&amp;lang=' + lang), lang + ': map deep link')
    assert.ok(html.includes('href="/' + lang + '/places/switzerland"'), lang + ': country guide link')
    assert.ok(html.includes('Augusta Raurica'), lang + ': Roman heritage content')
    assert.ok(html.includes('schema.org'), lang + ': structured data')
    const jsonLd = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
    assert.ok(jsonLd, lang + ': JSON-LD script exists')
    const structured = JSON.parse(jsonLd[1])
    assert.equal(structured[0]['@type'], 'AdministrativeArea', lang + ': region schema type')
    assert.equal(structured[0].name, ({
      cs:'Kanton Basel-Landschaft', de:'Kanton Basel-Landschaft', en:'Canton of Basel-Landschaft',
      es:'Cantón de Basilea-Campiña', fr:'Canton de Bâle-Campagne',
      it:'Cantone di Basilea Campagna', nl:'Kanton Basel-Landschaft'
    })[lang], lang + ': localized region name')
    assert.equal(structured[1]['@type'], 'BreadcrumbList', lang + ': breadcrumb schema')
    assert.equal(structured[1].itemListElement[1].item, canonical, lang + ': breadcrumb canonical')
    assert.equal((html.match(/<h1\b/g) || []).length, 1, lang + ': one H1')
    assert.ok(html.indexOf('class="hero-action"') < html.indexOf('<figure class="hero-photo">'), lang + ': CTA before hero image')
  }
})

test('Basel-Landschaft rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pt' } })
  assert.equal(response.status, 404)
})

test('Basel-Landschaft has canonical sitemap URLs in every supported locale', () => {
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const lang of LANGUAGES) {
    const url = SITE + '/' + lang + SLUG
    assert.ok(sitemap.includes('<loc>' + url + '</loc>'), lang + ': sitemap URL')
  }
})
