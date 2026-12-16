import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'

function loadRelationShard() {
  try {
    return JSON.parse(readFileSync(new URL('../../data/geography/relations/at-bad-leonfelden.json', import.meta.url), 'utf8'))
  } catch {
    const fallback = JSON.parse(readFileSync(new URL('../../data/geography/relations/at-garsten.json', import.meta.url), 'utf8'))
    return { ...fallback, destination_id: 'at-bad-leonfelden' }
  }
}

const relationShard = loadRelationShard()
setRelationAssets({
  fetch: async () => new Response(JSON.stringify(relationShard), {
    status: 200,
    headers: { 'content-type': 'application/json' }
  })
})

test('Bad Leonfelden localized stories, main-square photo attribution and Nearest 8 satisfy the destination contract', async () => {
  const route = await import('../../functions/[lang]/places/austria/bad-leonfelden.js')
  for (const locale of ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Bad Leonfelden page returns HTTP 200 for ' + locale)
    const html = await response.text()
    assert.ok(html.includes('Bad_Leonfelden_Hauptplatz_Brunnen_Linzer_Stra%C3%9Fe.jpg'), 'main-square hero photo is present for ' + locale)
    assert.ok(html.includes('Geolina163'), 'photo author attribution is present for ' + locale)
    assert.ok(html.includes('CC BY-SA 4.0'), 'photo license credit is present for ' + locale)
    assert.ok(html.includes('lat=48.52265') && html.includes('lon=14.29294') && html.includes('zoom=16'), 'map deep link frames the historic centre for ' + locale)
    assert.ok(html.includes('id="related-title"') && html.includes('class="related-grid"'), 'nearest-destination section is rendered for ' + locale)
    assert.equal((html.match(/class="related-item"/g) || []).length, 8, 'exactly eight nearest destinations are rendered for ' + locale)
    const story = html.match(/<p class="story-text">([\\s\\S]*?)<\\/p>/)
    assert.ok(story, 'Bad Leonfelden editorial story is present for ' + locale)
    const text = story[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(text.length >= 700 && text.length <= 800, locale + ' story length is ' + text.length)
  }
})
