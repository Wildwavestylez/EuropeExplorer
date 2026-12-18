import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import regionRegistry from '../../data/geography/regions.json' with { type: 'json' }
import { onRequestGet } from '../../seo-pages/places/switzerland/kanton-appenzell-innerrhoden.js'

const REGION_ID = 'ch-kanton-appenzell-innerrhoden'
const SLUG = '/places/switzerland/kanton-appenzell-innerrhoden'
const SITE = 'https://europe-explorer.org'
const LANGUAGES = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Appenzell Innerrhoden region registry has the correct active canton record', () => {
  const region = regionRegistry.regions.find(item => item.id === REGION_ID)
  assert.ok(region, 'Appenzell Innerrhoden region record exists')
  assert.equal(region.name, 'Kanton Appenzell Innerrhoden')
  assert.equal(region.route, SLUG)
  assert.equal(region.source_file, 'seo-pages/places/switzerland/kanton-appenzell-innerrhoden.js')
  assert.equal(region.type, 'administrative')
  assert.equal(region.record_status, 'active')
  assert.equal(region.publication_status, 'source_implemented')
  assert.deepEqual(region.supported_languages, LANGUAGES)
  assert.equal(region.destination_ids.length, 0)
  assert.deepEqual(region.map_scope.country_codes, ['CH'])
  assert.deepEqual(region.map_scope.bbox, [9.25, 47.23, 9.55, 47.43])
})

test('Appenzell Innerrhoden server-renders localized SEO, map CTA, photo and structured data in all seven locales', async () => {
  const names = {
    cs: 'Kanton Appenzell Innerrhoden',
    de: 'Kanton Appenzell Innerrhoden',
    en: 'Canton of Appenzell Innerrhoden',
    es: 'Cantón de Appenzell Innerrhoden',
    fr: 'Canton d’Appenzell Rhodes-Intérieures',
    it: 'Canton Appenzello Interno',
    nl: 'Kanton Appenzell Innerrhoden'
  }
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
    assert.ok(html.includes('hauptgasse-13-christof-sonderegger'), lang + ': representative image')
    assert.ok(html.includes('Kanton Appenzell Innerrhoden') && html.includes('Official tourism image'), lang + ': photo attribution')
    assert.ok(html.includes('aria-label="Breadcrumb"'), lang + ': breadcrumb')
    assert.ok(html.includes('country=CH&amp;lat=47.308&amp;lon=9.407&amp;zoom=13&amp;lang=' + lang), lang + ': map deep link')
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
    assert.equal((html.match(/<h1\\b/g) || []).length, 1, lang + ': one H1')
    assert.equal((html.match(/class="cta"/g) || []).length, 1, lang + ': one primary map CTA')
    assert.ok(html.indexOf('class="hero-action"') < html.indexOf('<figure class="hero-photo">'), lang + ': CTA before hero image')
  }
})

test('Appenzell Innerrhoden rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pt' } })
  assert.equal(response.status, 404)
})

test('Appenzell Innerrhoden has canonical sitemap URLs in every supported locale', () => {
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const lang of LANGUAGES) assert.ok(sitemap.includes('<loc>' + SITE + '/' + lang + SLUG + '</loc>'), lang + ': sitemap URL')
})
