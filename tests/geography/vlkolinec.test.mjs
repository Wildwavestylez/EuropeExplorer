import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/slovakia/vlkolinec.js'
import { onRequestGet as ruzomberokPage } from '../../functions/[lang]/places/slovakia/ruzomberok.js'
import { onRequest } from '../../functions/[lang]/places/_middleware.js'
import { getLocalLandmarkRelations } from '../../functions/_lib/local-relations-loader.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'
import { readFileSync } from 'node:fs'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const slug = '/places/slovakia/vlkolinec'
const lat = '49.0397'
const lon = '19.2784'
const photo = 'https://upload.wikimedia.org/wikipedia/commons/9/98/Vlkol%C3%ADnec_2020_2.jpg'
const story = html => { const s = html.indexOf('<section class="story"'), p = html.indexOf('<p>', s) + 3; return html.slice(p, html.indexOf('</p>', p)) }

test('Vlkolínec is a local heritage destination attached to Ružomberok', () => {
  const matches = registry.destinations.filter(item => item.id === 'sk-vlkolinec' || item.route === slug)
  assert.equal(matches.length, 1)
  const destination = matches[0]
  assert.equal(destination.name, 'Vlkolínec')
  assert.equal(destination.type, 'historic_area')
  assert.equal(destination.parent_id, 'sk-ruzomberok')
  assert.equal(destination.discovery_scope, 'local_cluster')
  assert.equal(destination.local_discovery_mode, 'nearest_eight')
  assert.equal(destination.local_discovery_group, 'landmarks')
  assert.equal(destination.source_file, 'functions/[lang]/places/slovakia/vlkolinec.js')
  assert.deepEqual(destination.coordinates, { lat: Number(lat), lon: Number(lon) })
  assert.deepEqual(destination.supported_languages, locales)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
})

test('All seven Vlkolínec pages satisfy localized SSR, SEO, map and photo requirements', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { locale, slug, name: 'Vlkolínec', lat, lon, entityType: 'TouristAttraction' }), [], locale)
    assert.ok(html.includes('view=map&country=SK&lat=' + lat + '&lon=' + lon + '&zoom=16&lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes(photo), locale + ': hero photo')
    assert.ok(html.includes('Mineralysk') && html.includes('CC BY-SA 4.0'), locale + ': photo attribution')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), locale + ': license URL')
    assert.ok(html.includes('href="/' + locale + '/places/slovakia/ruzomberok"'), locale + ': parent breadcrumb')
    assert.ok(html.includes('https://europe-explorer.org/' + locale + slug), locale + ': canonical')
    assert.ok(story(html).length >= 700 && story(html).length <= 800, locale + ': story length ' + story(html).length)
    const heroStart = html.indexOf('<section class="hero"')
    const heroEnd = html.indexOf('</section>', heroStart)
    const hero = html.slice(heroStart, heroEnd)
    assert.ok(hero.indexOf('class="cta"') >= 0 && hero.indexOf('class="cta"') < hero.indexOf('class="photo-wrap"'), locale + ': CTA before image')
  }
})

test('Vlkolínec stays out of the global graph and has a separate local parent link', async () => {
  const relations = await getLocalLandmarkRelations('sk-vlkolinec')
  assert.ok(relations, 'generated local relation shard is loaded')
  for (const locale of locales) assert.deepEqual(relations[locale], [], locale + ': no other Ružomberok landmark peers exist yet')
  const html = await onRequestGet({ params: { lang: 'cs' } }).then(response => response.text())
  const response = await onRequest({ request: new Request('https://europe-explorer.org/cs' + slug), next: async () => new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } }) })
  const rendered = await response.text()
  assert.ok(rendered.includes('id="destination-local-landmarks"'))
  assert.ok(rendered.includes('destination-local-parent'))
  assert.ok(rendered.includes('href="/cs/places/slovakia/ruzomberok"'))
  assert.ok(!rendered.includes('id="destination-discovery"'))
})

test('Ružomberok hub lists Vlkolínec with its verified destination photograph', async () => {
  const html = await ruzomberokPage({ params: { lang: 'cs' } }).then(response => response.text())
  const response = await onRequest({ request: new Request('https://europe-explorer.org/cs/places/slovakia/ruzomberok'), next: async () => new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } }) })
  const rendered = await response.text()
  assert.ok(rendered.includes('id="destination-local-landmarks"'))
  assert.ok(rendered.includes('/cs' + slug))
  assert.ok(rendered.includes(photo))
})

test('Vlkolínec is present in all seven sitemap locales exactly once', () => {
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of locales) {
    const url = 'https://europe-explorer.org/' + locale + slug
    assert.ok(sitemap.includes('<loc>' + url + '</loc>'), locale)
    assert.equal(sitemap.split('<loc>' + url + '</loc>').length - 1, 1, locale)
  }
})

test('Unsupported locales are rejected', async () => {
  assert.equal((await onRequestGet({ params: { lang: 'pl' } })).status, 404)
})
