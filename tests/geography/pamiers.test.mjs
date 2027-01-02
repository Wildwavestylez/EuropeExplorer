import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const relationShard = JSON.parse(readFileSync(new URL('../../data/geography/relations/fr-pamiers.json', import.meta.url), 'utf8'))
setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })
const page = await import('../../seo-pages/places/france/pamiers.js')

test('Pamiers has seven localized stories, licensed cathedral photography, map and exactly eight nearest destinations', async () => {
  assert.deepEqual(Object.keys(relationShard.locales).sort(), [...SUPPORTED_DESTINATION_LOCALES].sort())
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.equal(relationShard.locales[locale].length, 8, locale + ' relation shard has exactly eight destinations')
    const response = await page.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale + ' SSR response')
    const html = await response.text()
    assert.equal((html.match(/<h1>Pamiers<\\/h1>/g) || []).length, 1, locale + ' has one canonical H1')
    assert.ok(html.includes('/places/france/occitanie'), locale + ' links to Occitanie')
    assert.ok(html.includes('Pamiers_-_Cath%C3%A9drale_Saint-Antonin_-_01.jpg'), locale + ' uses the Saint-Antonin cathedral photograph')
    assert.ok(html.includes('Cantepien') && html.includes('CC BY 4.0'), locale + ' credits author and license')
    assert.ok(html.includes('lat=43.114083&amp;lon=1.608833&amp;zoom=16'), locale + ' map deep link targets the cathedral and old town')
    assert.ok(html.includes('id="destination-discovery"'), locale + ' renders global discovery')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ' renders exactly eight nearest cards')
    const hero = html.slice(html.indexOf('<section class="hero"'), html.indexOf('</section>'))
    assert.ok(hero.indexOf('class="cta"') >= 0 && hero.indexOf('class="cta"') < hero.indexOf('class="photo-wrap"'), locale + ' places map CTA before the hero photo')
    const match = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\\s\\S]*?<\\/h2><p>([\\s\\S]*?)<\\/p>/)
    assert.ok(match, locale + ' has an editorial story')
    const story = match[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
  }
})
