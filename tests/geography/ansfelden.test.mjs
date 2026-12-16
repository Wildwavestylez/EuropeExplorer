// Focused city-specific checks; shared SSR requirements live in destination-page-contract.mjs.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const route = await import('../../functions/[lang]/places/austria/ansfelden.js')

test('Ansfelden page links to Anton Bruckner and renders a localized map deep link in all seven languages', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Ansfelden returns HTTP 200 for ' + locale)
    const html = await response.text()
    assert.ok(html.includes('https://www.ansfelden.at/freizeit-sport-und-kultur/anton-bruckner'), 'official Anton Bruckner link exists for ' + locale)
    assert.ok(html.includes('Anton-Bruckner-Geburtshaus'), 'birthplace image metadata is present for ' + locale)
    assert.ok(html.includes('lat=48.209443') && html.includes('lon=14.291004'), 'map deep link points to the Bruckner birthplace for ' + locale)
    const marker = '<p class="story-text">'
    const start = html.indexOf(marker)
    const end = html.indexOf('</p>', start + marker.length)
    assert.ok(start >= 0 && end > start, 'editorial story is rendered for ' + locale)
    const story = html.slice(start + marker.length, end)
      .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
  }
})


test('Ansfelden nearest-eight changes preserve the shared page contract for every affected neighbour', async () => {
  const affected = new Set([
    '/places/austria/enns', '/places/austria/haag', '/places/austria/kremsmuenster',
    '/places/austria/linz', '/places/austria/perg', '/places/austria/pregarten',
    '/places/austria/schloss-hartheim', '/places/austria/st-valentin',
    '/places/austria/steyr', '/places/austria/wels'
  ])
  const pages = CURRENT_DESTINATION_PAGES.filter(page => affected.has(page.slug))
  assert.equal(pages.length, affected.size, 'all destinations with regenerated relation shards are in the shared contract')
  setRelationAssets({
    fetch: async request => {
      const filename = new URL(request.url).pathname.split('/').at(-1)
      const id = filename.endsWith('.json') ? filename.slice(0, -5) : filename
      const file = new URL('../../data/geography/relations/' + id + '.json', import.meta.url)
      return new Response(readFileSync(file, 'utf8'), { status: 200, headers: { 'content-type': 'application/json' } })
    }
  })
  for (const page of pages) {
    const route = await import(new URL('../../functions/[lang]/places/' + page.file, import.meta.url))
    for (const locale of SUPPORTED_DESTINATION_LOCALES) {
      const response = await route.onRequestGet({ params: { lang: locale } })
      assert.equal(response.status, 200, page.name + ' returns HTTP 200 for ' + locale)
      const html = await response.text()
      const failures = inspectDestinationHtml(html, { ...page, locale })
      assert.deepEqual(failures, [], page.name + ' (' + locale + ') violates the shared contract: ' + failures.join(', '))
    }
  }
})
