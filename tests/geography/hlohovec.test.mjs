import test from 'node:test'
import assert from 'node:assert/strict'

const LOCALES = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Hlohovec renders its localized story, castle photo and generated Nearest 8 in all seven locales', async () => {
  const route = await import(new URL('../../functions/[lang]/places/slovakia/hlohovec.js', import.meta.url))
  const { onRequest } = await import(new URL('../../functions/[lang]/places/_middleware.js', import.meta.url))
  for (const locale of LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Hlohovec returns HTTP 200 for ' + locale)
    const html = await response.text()
    assert.ok(html.includes('Hlohovec_z%C3%A1mok_18_03.jpg'), 'castle photo is present for ' + locale)
    assert.ok(html.includes('Ľuboš Repta'), 'photo author is credited for ' + locale)
    assert.ok(html.includes('CC BY-SA 4.0'), 'photo license is credited for ' + locale)
    assert.ok(html.includes('country=SK'), 'map deep link targets Slovakia for ' + locale)
    assert.ok(html.includes('lat=48.4191') && html.includes('lon=17.7882') && html.includes('zoom=16'), 'map focuses the castle for ' + locale)
    const rendered = await onRequest({
      request: new Request('https://europe-explorer.org/' + locale + '/places/slovakia/hlohovec'),
      next: async () => new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } })
    })
    const page = await rendered.text()
    assert.ok(page.includes('id="destination-discovery"'), 'discovery section is rendered for ' + locale)
    assert.equal((page.match(/class="destination-discovery-card"/g) || []).length, 8, 'exactly eight nearest destinations render for ' + locale)
    const hero = html.slice(html.indexOf('<section class="hero"'), html.indexOf('</section>'))
    assert.ok(hero.indexOf('class="cta"') >= 0 && hero.indexOf('class="cta"') < hero.indexOf('class="photo-wrap"'), 'CTA precedes the hero image for ' + locale)
    const match = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
    assert.ok(match, 'editorial story is rendered for ' + locale)
    const story = match[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
  }
})
