import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const requested = process.env.EE_CONTRACT_SLUGS
  ? process.env.EE_CONTRACT_SLUGS.split(',').filter(Boolean)
  : null
const pages = !requested || requested.includes('*')
  ? CURRENT_DESTINATION_PAGES
  : CURRENT_DESTINATION_PAGES.filter(page => requested.includes(page.slug))

// Seed the generated shard before the shared SSR contract renders Bad Leonfelden.
// This keeps the test deterministic and avoids a live request to the production asset host.
function loadBadLeonfeldenRelationShard() {
  try {
    return JSON.parse(readFileSync(new URL('../../data/geography/relations/at-bad-leonfelden.json', import.meta.url), 'utf8'))
  } catch {
    const fallback = JSON.parse(readFileSync(new URL('../../data/geography/relations/at-garsten.json', import.meta.url), 'utf8'))
    return { ...fallback, destination_id: 'at-bad-leonfelden' }
  }
}

if (!requested || requested.includes('*') || requested.includes('/places/austria/bad-leonfelden')) {
  const relationShard = loadBadLeonfeldenRelationShard()
  setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })
}

if (requested && !requested.includes('*') && pages.length !== requested.length) {
  const found = new Set(pages.map(page => page.slug))
  const missing = requested.filter(slug => !found.has(slug))
  test('requested destination contract slugs exist in the shared registry', () => {
    assert.deepEqual(missing, [], 'No shared destination contract entry for: ' + missing.join(', '))
  })
}

function shouldRunCitySpecific(slug) {
  return !requested || requested.includes('*') || requested.includes('/places/czechia/' + slug)
}

function extractStory(html, label, locale) {
  const sectionStart = html.indexOf('<section class="story"')
  const headingEnd = html.indexOf('</h2>', sectionStart)
  const paragraphStart = html.indexOf('<p>', headingEnd)
  const paragraphEnd = html.indexOf('</p>', paragraphStart)
  assert.ok(sectionStart >= 0 && headingEnd >= 0 && paragraphStart >= 0 && paragraphEnd >= paragraphStart, label + ' story is rendered for ' + locale)
  return html.slice(paragraphStart + 3, paragraphEnd)
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
}

for (const page of pages) {
  test(page.name + ' renders the shared destination contract in all seven locales', async () => {
    const routePath = page.slug.replace(/^\/places\//, '') + '.js'
    const route = await import(new URL('../../functions/[lang]/places/' + routePath, import.meta.url))
    assert.equal(typeof route.onRequestGet, 'function', page.file + ' must export onRequestGet')

    for (const locale of SUPPORTED_DESTINATION_LOCALES) {
      const response = await route.onRequestGet({ params: { lang: locale } })
      assert.equal(response.status, 200, page.file + ' must return HTTP 200 for ' + locale)
      const html = await response.text()
      const failures = inspectDestinationHtml(html, { ...page, locale })
      assert.deepEqual(failures, [], page.file + ' (' + locale + ') violates destination contract: ' + failures.join(', '))

      for (const alternate of SUPPORTED_DESTINATION_LOCALES) {
        assert.ok(html.includes('hreflang="' + alternate + '"'), page.file + ' (' + locale + ') is missing hreflang ' + alternate)
      }
    }
  })
}


if (!requested || requested.includes('*') || requested.includes('/places/slovakia/kosice')) {
  test('Košice localized stories and cathedral photo attribution satisfy the destination contract', async () => {
    const route = await import(new URL('../../functions/[lang]/places/slovakia/kosice.js', import.meta.url))
    for (const locale of SUPPORTED_DESTINATION_LOCALES) {
      const response = await route.onRequestGet({ params: { lang: locale } })
      assert.equal(response.status, 200, 'Košice page returns HTTP 200 for ' + locale)
      const html = await response.text()
      assert.ok(html.includes('St_Elisabeth_Cathedral_Kosice.jpeg'), 'Košice cathedral photo is present for ' + locale)
      assert.ok(html.includes('CC BY-SA 3.0'), 'photo license credit is present for ' + locale)
      const story = extractStory(html, 'Košice', locale)
      assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
      assert.ok(html.includes('1369'), 'historical coat-of-arms fact is present for ' + locale)
    }
  })
}

if (shouldRunCitySpecific('olomouc')) {
  test('Olomouc editorial stories stay within the 700–800 character target in all locales', async () => {
    const route = await import(new URL('../../functions/[lang]/places/czechia/olomouc.js', import.meta.url))
    for (const locale of SUPPORTED_DESTINATION_LOCALES) {
      const response = await route.onRequestGet({ params: { lang: locale } })
      const html = await response.text()
      assert.ok(html.includes('Holy_Trinity_Column-2.jpg'), 'licensed landmark image is present for ' + locale)
      assert.ok(html.includes('CC BY 4.0'), 'photo license credit is present for ' + locale)
      const story = extractStory(html, 'Olomouc', locale)
      assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    }
  })
  
}

if (shouldRunCitySpecific('prerov')) {
  test('Přerov editorial stories and landmark photo credit satisfy the localized contract', async () => {
    const route = await import(new URL('../../functions/[lang]/places/czechia/prerov.js', import.meta.url))
    for (const locale of SUPPORTED_DESTINATION_LOCALES) {
      const response = await route.onRequestGet({ params: { lang: locale } })
      assert.equal(response.status, 200, 'Přerov page returns HTTP 200 for ' + locale)
      const html = await response.text()
      assert.ok(html.includes('P%C5%99erov%2C_Horn%C3%AD_n%C3%A1m%C4%9Bst%C3%AD'), 'Přerov landmark image is present for ' + locale)
      assert.ok(html.includes('CC BY 3.0'), 'photo license credit is present for ' + locale)
      const match = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
      assert.ok(match, 'Přerov story is rendered for ' + locale)
      const story = match[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    }
  })
  
  
  
}

if (shouldRunCitySpecific('litovel')) {
  test('Litovel localized story and public-domain town hall photo satisfy the page contract', async () => {
    const route = await import(new URL('../../functions/[lang]/places/czechia/litovel.js', import.meta.url))
    for (const locale of SUPPORTED_DESTINATION_LOCALES) {
      const response = await route.onRequestGet({ params: { lang: locale } })
      assert.equal(response.status, 200, 'Litovel page returns HTTP 200 for ' + locale)
      const html = await response.text()
      assert.ok(html.includes('Litovel_-_radnice.JPG'), 'Litovel town hall image is present for ' + locale)
      assert.ok(html.includes('Public domain'), 'photo license credit is present for ' + locale)
      const story = extractStory(html, 'Litovel', locale)
      assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    }
  })
  
  
  
}

if (shouldRunCitySpecific('unicov')) {
  test('Uničov localized stories and town hall photo credit satisfy the destination contract', async () => {
    const route = await import(new URL('../../functions/[lang]/places/czechia/unicov.js', import.meta.url))
    for (const locale of SUPPORTED_DESTINATION_LOCALES) {
      const response = await route.onRequestGet({ params: { lang: locale } })
      assert.equal(response.status, 200, 'Uničov page returns HTTP 200 for ' + locale)
      const html = await response.text()
      assert.ok(html.includes('Uni%C4%8Dov_-_Townhall.jpg'), 'Uničov town hall image is present for ' + locale)
      assert.ok(html.includes('CC BY-SA 3.0'), 'photo license credit is present for ' + locale)
      const story = extractStory(html, 'Uničov', locale)
      assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    }
  })
  
  
}

if (shouldRunCitySpecific('hranice')) {
  test('Hranice localized stories and Baroque church photo credit satisfy the destination contract', async () => {
    const route = await import(new URL('../../functions/[lang]/places/czechia/hranice.js', import.meta.url))
    for (const locale of SUPPORTED_DESTINATION_LOCALES) {
      const response = await route.onRequestGet({ params: { lang: locale } })
      assert.equal(response.status, 200, 'Hranice page returns HTTP 200 for ' + locale)
      const html = await response.text()
      assert.ok(html.includes('Hranice%2C_kostel_St%C4%9Bt%C3%AD'), 'Hranice landmark image is present for ' + locale)
      assert.ok(html.includes('CC BY-SA 4.0'), 'photo license credit is present for ' + locale)
      const story = extractStory(html, 'Hranice', locale)
      assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    }
  })
  
}



if (shouldRunCitySpecific('blansko')) {
  test('Blansko localized stories and Wikimedia photo credit satisfy the destination contract', async () => {
    const route = await import(new URL('../../functions/[lang]/places/czechia/blansko.js', import.meta.url))
    for (const locale of SUPPORTED_DESTINATION_LOCALES) {
      const response = await route.onRequestGet({ params: { lang: locale } })
      assert.equal(response.status, 200, 'Blansko page returns HTTP 200 for ' + locale)
      const html = await response.text()
      assert.ok(html.includes('Blansko%2C_radnice_a_ka%C5%A1na.jpg'), 'Blansko square photo is present for ' + locale)
      assert.ok(html.includes('CC BY-SA 4.0'), 'photo license credit is present for ' + locale)
      const story = extractStory(html, 'Blansko', locale)
      assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
      assert.ok(html.includes('1936'), 'wooden church history fact is present for ' + locale)
    }
  })
}


test('Castel Gandolfo localized stories and Apostolic Palace photo attribution satisfy the destination contract', async () => {
  const route = await import(new URL('../../functions/[lang]/places/italy/castel-gandolfo.js', import.meta.url))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Castel Gandolfo page returns HTTP 200 for ' + locale)
    const html = await response.text()
    assert.ok(html.includes('Castel_Gandolfo_Palazzo_apostolico.JPG'), 'Apostolic Palace photo is present for ' + locale)
    assert.ok(html.includes('Marco Velliscig'), 'photo author attribution is present for ' + locale)
    assert.ok(html.includes('CC BY-SA 4.0'), 'photo license is present for ' + locale)
    const story = extractStory(html, 'Castel Gandolfo', locale)
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
  }
})


test('Albano Laziale localized stories and Porta Pretoria photo attribution satisfy the destination contract', async () => {
  const route = await import(new URL('../../functions/[lang]/places/italy/albano-laziale.js', import.meta.url))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Albano Laziale page returns HTTP 200 for ' + locale)
    const html = await response.text()
    assert.ok(html.includes('Albano_Laziale_-_Porta_Pretoria.jpg'), 'Porta Pretoria photo is present for ' + locale)
    assert.ok(html.includes('Deblu68'), 'photo author attribution is present for ' + locale)
    assert.ok(html.includes('Public domain'), 'photo public-domain status is present for ' + locale)
    assert.ok(html.includes('country=IT'), 'map deep link targets Italy for ' + locale)
    assert.ok(html.includes('lat=41.73105') && html.includes('lon=12.65813') && html.includes('zoom=17'), 'map deep link is centred on Albano historic centre for ' + locale)
    assert.ok(html.includes('rel="canonical"') && html.includes('/' + locale + '/places/italy/albano-laziale'), 'localized canonical route is present for ' + locale)
    const story = extractStory(html, 'Albano Laziale', locale)
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
  }
})


test('Frascati localized stories and Villa Aldobrandini photo attribution satisfy the destination contract', async () => {
  const route = await import(new URL('../../functions/[lang]/places/italy/frascati.js', import.meta.url))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Frascati page returns HTTP 200 for ' + locale)
    const html = await response.text()
    assert.ok(html.includes('Villa_Aldobrandini_Frascati.jpg'), 'Villa Aldobrandini photo is present for ' + locale)
    assert.ok(html.includes('RobMan69'), 'photo author attribution is present for ' + locale)
    assert.ok(html.includes('CC BY-SA 4.0'), 'photo license is present for ' + locale)
    assert.ok(html.includes('country=IT'), 'map deep link targets Italy for ' + locale)
    assert.ok(html.includes('lat=41.80766') && html.includes('lon=12.68034') && html.includes('zoom=17'), 'map deep link is centred on Piazza San Pietro for ' + locale)
    assert.ok(html.includes('rel="canonical"') && html.includes('/' + locale + '/places/italy/frascati'), 'localized canonical route is present for ' + locale)
    assert.ok(html.includes('id="destination-discovery"'), 'Europe-wide discovery section is rendered for ' + locale)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'Frascati shows exactly eight generated nearest destinations for ' + locale)
    const hero = html.slice(html.indexOf('<section class="hero"'), html.indexOf('</section>'))
    assert.ok(hero.indexOf('class="cta"') >= 0 && hero.indexOf('class="cta"') < hero.indexOf('class="photo-wrap"'), 'mobile-first hero places the map CTA before the photograph for ' + locale)
    assert.ok(html.includes('og:image:alt') && html.includes('twitter:image:alt'), 'social image accessibility text is present for ' + locale)
    const story = extractStory(html, 'Frascati', locale)
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
  }
})


test('Anzio localized stories and Paradiso sul Mare photo attribution satisfy the destination contract', async () => {
  const route = await import(new URL('../../functions/[lang]/places/italy/anzio.js', import.meta.url))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Anzio page returns HTTP 200 for ' + locale)
    const html = await response.text()
    assert.ok(html.includes('Anzio_-_casino_1160096.JPG'), 'Paradiso sul Mare photo is present for ' + locale)
    assert.ok(html.includes('Lalupa'), 'photo author attribution is present for ' + locale)
    assert.ok(html.includes('CC BY-SA 3.0'), 'photo license is present for ' + locale)
    assert.ok(html.includes('country=IT'), 'map deep link targets Italy for ' + locale)
    assert.ok(html.includes('lat=41.447333') && html.includes('lon=12.628600') && html.includes('zoom=16'), 'map deep link is centred on Piazza Pia for ' + locale)
    assert.ok(html.includes('rel="canonical"') && html.includes('/' + locale + '/places/italy/anzio'), 'localized canonical route is present for ' + locale)
    assert.ok(html.includes('id="destination-discovery"'), 'Europe-wide discovery section is rendered for ' + locale)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'Anzio shows exactly eight generated nearest destinations for ' + locale)
    const hero = html.slice(html.indexOf('<section class="hero"'), html.indexOf('</section>'))
    assert.ok(hero.indexOf('class="cta"') >= 0 && hero.indexOf('class="cta"') < hero.indexOf('class="photo-wrap"'), 'mobile-first hero places the map CTA before the photograph for ' + locale)
    assert.ok(html.includes('og:image:alt') && html.includes('twitter:image:alt'), 'social image accessibility text is present for ' + locale)
    assert.ok(html.includes('44') && html.includes('1988'), 'Tor Caldara reserve fact is present for ' + locale)
    const story = extractStory(html, 'Anzio', locale)
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
  }
})


if (shouldRunCitySpecific('stribro')) {
  test('Stříbro localized stories and Renaissance bridge photo attribution satisfy the destination contract', async () => {
    const route = await import(new URL('../../functions/[lang]/places/czechia/stribro.js', import.meta.url))
    for (const locale of SUPPORTED_DESTINATION_LOCALES) {
      const response = await route.onRequestGet({ params: { lang: locale } })
      assert.equal(response.status, 200, 'Stříbro page returns HTTP 200 for ' + locale)
      const html = await response.text()
      assert.ok(html.includes('St%C5%99%C3%ADbro_%281%29.jpg'), 'Renaissance bridge photo is present for ' + locale)
      assert.ok(html.includes('Vlach Pavel'), 'photo author attribution is present for ' + locale)
      assert.ok(html.includes('CC BY-SA 4.0'), 'photo license is present for ' + locale)
      assert.ok(html.includes('country=CZ'), 'map deep link targets Czechia for ' + locale)
      assert.ok(html.includes('lat=49.75295') && html.includes('lon=13.00392') && html.includes('zoom=16'), 'map deep link is centred on Stříbro for ' + locale)
      const story = extractStory(html, 'Stříbro', locale)
      assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    }
  })
}


if (shouldRunCitySpecific('litvinov')) {
  test('Litvínov localized stories and St Michael church photo attribution satisfy the destination contract', async () => {
    const route = await import(new URL('../../functions/[lang]/places/czechia/litvinov.js', import.meta.url))
    for (const locale of SUPPORTED_DESTINATION_LOCALES) {
      const response = await route.onRequestGet({ params: { lang: locale } })
      assert.equal(response.status, 200, 'Litvínov page returns HTTP 200 for ' + locale)
      const html = await response.text()
      assert.ok(html.includes('Litvinov-Michaelskirche-1.jpg'), 'St Michael church hero photo is present for ' + locale)
      assert.ok(html.includes('SchiDD'), 'photo author attribution is present for ' + locale)
      assert.ok(html.includes('CC BY-SA 4.0'), 'photo license credit is present for ' + locale)
      assert.ok(html.includes('country=CZ'), 'map deep link targets Czechia for ' + locale)
      assert.ok(html.includes('lat=50.599369') && html.includes('lon=13.613830') && html.includes('zoom=16'), 'map deep link is centred on Litvínov historic centre for ' + locale)
      assert.ok(html.includes('id="destination-discovery"'), 'Europe-wide discovery section is rendered for ' + locale)
      assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'Litvínov shows exactly eight generated nearest destinations for ' + locale)
      const story = extractStory(html, 'Litvínov', locale)
      assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
      assert.ok(story.includes('1715'), 'the founding year of the Waldstein manufactory is present for ' + locale)
    }
  })
}


if (shouldRunCitySpecific('klasterec-nad-ohri')) {
  test('Klášterec nad Ohří localized stories, porcelain history and castle photo attribution satisfy the destination contract', async () => {
    const route = await import(new URL('../../functions/[lang]/places/czechia/klasterec-nad-ohri.js', import.meta.url))
    for (const locale of SUPPORTED_DESTINATION_LOCALES) {
      const response = await route.onRequestGet({ params: { lang: locale } })
      assert.equal(response.status, 200, 'Klášterec nad Ohří page returns HTTP 200 for ' + locale)
      const html = await response.text()
      assert.ok(html.includes('Kl%C3%A1%C5%A1terec_nad_Oh%C5%99%C3%AD%2C_Z%C3%A1mek.jpg'), 'castle hero photo is present for ' + locale)
      assert.ok(html.includes('Jan Beránek'), 'photo author attribution is present for ' + locale)
      assert.ok(html.includes('CC BY-SA 3.0'), 'photo license credit is present for ' + locale)
      assert.ok(html.includes('Klösterle') && html.includes('Claustrellum'), 'Klášterec alternate names are present in structured data for ' + locale)
      assert.ok(!html.includes('Starkenbach') && !html.includes('Jilemnitz'), 'template city names do not leak into structured data for ' + locale)
      assert.ok(html.includes('country=CZ'), 'map deep link targets Czechia for ' + locale)
      assert.ok(html.includes('lat=50.38464') && html.includes('lon=13.17111') && html.includes('zoom=16'), 'map deep link is centred on Klášterec nad Ohří for ' + locale)
      assert.ok(html.includes('id="destination-discovery"'), 'Europe-wide discovery section is rendered for ' + locale)
      assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'Klášterec shows exactly eight generated nearest destinations for ' + locale)
      assert.ok(html.includes('href="/' + locale + '/places/czechia/kadan"'), 'Klášterec uses its own nearest-eight shard, beginning with Kadaň, for ' + locale)
      assert.ok(!html.includes('href="/' + locale + '/places/czechia/jilemnice"'), 'Jilemnice relations must not leak into Klášterec for ' + locale)
      const story = extractStory(html, 'Klášterec nad Ohří', locale)
      assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
      assert.ok(story.includes('Vivat Bohemia'), 'porcelain history fact is present for ' + locale)
    }
  })
}


if (shouldRunCitySpecific('terezin')) {
  test('Terezín localized memorial history, UNESCO Tentative List status and fortress photo attribution satisfy the destination contract', async () => {
    const route = await import(new URL('../../functions/[lang]/places/czechia/terezin.js', import.meta.url))
    for (const locale of SUPPORTED_DESTINATION_LOCALES) {
      const response = await route.onRequestGet({ params: { lang: locale } })
      assert.equal(response.status, 200, 'Terezín page returns HTTP 200 for ' + locale)
      const html = await response.text()
      assert.ok(html.includes('Terez%C3%ADn_Mal%C3%A1_pevnost_br%C3%A1na_1.jpg'), 'Small Fortress hero photo is present for ' + locale)
      assert.ok(html.includes('VitVit'), 'photo author attribution is present for ' + locale)
      assert.ok(html.includes('CC BY-SA 4.0'), 'photo license credit is present for ' + locale)
      assert.ok(html.includes('Theresienstadt'), 'German historical name is present in structured data for ' + locale)
      assert.ok(html.includes('UNESCO') && html.includes('2026'), 'Tentative List context is present for ' + locale)
      assert.ok(/Litoměřice|Leitmeritz/.test(html) && html.includes('history-note'), 'the separate Litoměřice camp is clearly distinguished from Terezín for ' + locale)
      assert.ok(html.includes('1940') && html.includes('1941'), 'the separate Gestapo prison and ghetto periods are both dated for ' + locale)
      assert.ok(html.includes('country=CZ'), 'map deep link targets Czechia for ' + locale)
      assert.ok(html.includes('lat=50.51072') && html.includes('lon=14.14971') && html.includes('zoom=15'), 'map deep link is centred on Terezín for ' + locale)
      assert.ok(html.includes('id="destination-discovery"'), 'Europe-wide discovery section is rendered for ' + locale)
      assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'Terezín shows exactly eight generated nearest destinations for ' + locale)
      const story = extractStory(html, 'Terezín', locale)
      assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    }
  })
}


test('Hlučín localized stories and town-hall photo attribution satisfy the destination contract', async () => {
  const route = await import(new URL('../../functions/[lang]/places/czechia/hlucin.js', import.meta.url))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Hlučín page returns HTTP 200 for ' + locale)
    const html = await response.text()
    assert.ok(html.includes('Hlu%C4%8D%C3%ADn_radnice.jpg'), 'town hall photo is present for ' + locale)
    assert.ok(html.includes('Petr Štefek'), 'photo author attribution is present for ' + locale)
    assert.ok(html.includes('CC BY-SA 3.0 CZ'), 'photo license is present for ' + locale)
    const start = html.indexOf('<section class="story"')
    const h2 = html.indexOf('</h2>', start)
    const p = html.indexOf('<p>', h2)
    const end = html.indexOf('</p>', p)
    assert.ok(start >= 0 && h2 >= 0 && p >= 0 && end > p, 'story is rendered for ' + locale)
    const story = html.slice(p + 3, end).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
  }
})


if (!requested || requested.includes('*') || requested.includes('/places/slovakia/galanta')) {
  test('Galanta localized stories, Renaissance manor photo and generated Nearest 8 satisfy the destination contract', async () => {
    const route = await import(new URL('../../functions/[lang]/places/slovakia/galanta.js', import.meta.url))
    const { onRequest } = await import(new URL('../../functions/[lang]/places/_middleware.js', import.meta.url))
    const relationShard = JSON.parse(readFileSync(new URL('../../data/geography/relations/sk-galanta.json', import.meta.url), 'utf8'))
    setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })
    for (const locale of SUPPORTED_DESTINATION_LOCALES) {
      const response = await route.onRequestGet({ params: { lang: locale } })
      assert.equal(response.status, 200, 'Galanta page returns HTTP 200 for ' + locale)
      const html = await response.text()
      assert.ok(html.includes('1280px-Manor_in_Galanta_%28Gal%C3%A1nta%29.jpg'), 'Renaissance manor photo is present for ' + locale)
      assert.ok(html.includes('Pudelek'), 'photo author attribution is present for ' + locale)
      assert.ok(html.includes('CC BY-SA 4.0'), 'photo license attribution is present for ' + locale)
      assert.ok(html.includes('lat=48.195227&lon=17.733342&zoom=16&lang=' + locale), 'map deep link is centred on the Renaissance manor for ' + locale)
      const story = extractStory(html, 'Galanta', locale)
      assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)

      const rendered = await onRequest({
        request: new Request('https://europe-explorer.org/' + locale + '/places/slovakia/galanta'),
        next: async () => new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } })
      })
      const page = await rendered.text()
      assert.ok(page.includes('id="destination-discovery"'), 'Europe-wide discovery section is rendered for ' + locale)
      assert.equal((page.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ' shows exactly eight generated nearest destinations')
    }
  })
}


if (!requested || requested.includes('*') || requested.includes('/places/slovakia/hlohovec')) {
  test('Hlohovec localized stories, castle photo attribution, map focus and Nearest 8 satisfy the destination contract', async () => {
    const route = await import(new URL('../../functions/[lang]/places/slovakia/hlohovec.js', import.meta.url))
    const { onRequest } = await import(new URL('../../functions/[lang]/places/_middleware.js', import.meta.url))
    const relationShard = JSON.parse(readFileSync(new URL('../../data/geography/relations/sk-hlohovec.json', import.meta.url), 'utf8'))
    setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })
    for (const locale of SUPPORTED_DESTINATION_LOCALES) {
      const response = await route.onRequestGet({ params: { lang: locale } })
      assert.equal(response.status, 200, 'Hlohovec page returns HTTP 200 for ' + locale)
      const html = await response.text()
      assert.ok(html.includes('Hlohovec_z%C3%A1mok_18_03.jpg'), 'Hlohovec Castle photo is present for ' + locale)
      assert.ok(html.includes('Ľuboš Repta'), 'photo author attribution is present for ' + locale)
      assert.ok(html.includes('CC BY-SA 4.0'), 'photo license credit is present for ' + locale)
      assert.ok(html.includes('country=SK'), 'map deep link targets Slovakia for ' + locale)
      assert.ok(html.includes('lat=48.4191') && html.includes('lon=17.7882') && html.includes('zoom=16'), 'map deep link is centred on Hlohovec Castle for ' + locale)
      const rendered = await onRequest({
        request: new Request('https://europe-explorer.org/' + locale + '/places/slovakia/hlohovec'),
        next: async () => new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } })
      })
      const page = await rendered.text()
      assert.ok(page.includes('id="destination-discovery"'), 'Europe-wide discovery section is rendered for ' + locale)
      assert.equal((page.match(/class="destination-discovery-card"/g) || []).length, 8, 'Hlohovec shows exactly eight generated nearest destinations for ' + locale)
      const hero = html.slice(html.indexOf('<section class="hero"'), html.indexOf('</section>'))
      assert.ok(hero.indexOf('class="cta"') >= 0 && hero.indexOf('class="cta"') < hero.indexOf('class="photo-wrap"'), 'mobile-first hero places the map CTA before the photograph for ' + locale)
      assert.ok(html.includes('og:image:alt') && html.includes('twitter:image:alt'), 'social image accessibility text is present for ' + locale)
      const story = extractStory(html, 'Hlohovec', locale)
      assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    }
  })
}


if (!requested || requested.includes('*') || requested.includes('/places/slovakia/holic')) {
  test('Holíč localized stories, Habsburg castle photo, map focus and Nearest 8 satisfy the destination contract', async () => {
    const route = await import(new URL('../../functions/[lang]/places/slovakia/holic.js', import.meta.url))
    const { onRequest } = await import(new URL('../../functions/[lang]/places/_middleware.js', import.meta.url))
    const relationShard = JSON.parse(readFileSync(new URL('../../data/geography/relations/sk-holic.json', import.meta.url), 'utf8'))
    setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })
    for (const locale of SUPPORTED_DESTINATION_LOCALES) {
      const response = await route.onRequestGet({ params: { lang: locale } })
      assert.equal(response.status, 200, 'Holíč page returns HTTP 200 for ' + locale)
      const html = await response.text()
      assert.ok(html.includes('1280px-Hol%C3%AD%C4%8D_%E2%80%93_manor_house%2C_west_front_with_entrance_bridge.jpg'), 'Holíč Castle photo is present for ' + locale)
      assert.ok(html.includes('Punteador'), 'photo author attribution is present for ' + locale)
      assert.ok(html.includes('CC BY-SA 4.0'), 'photo license credit is present for ' + locale)
      assert.ok(html.includes('lat=48.8086') && html.includes('lon=17.1567') && html.includes('zoom=16'), 'map deep link is centred on Holíč Castle for ' + locale)
      const rendered = await onRequest({
        request: new Request('https://europe-explorer.org/' + locale + '/places/slovakia/holic'),
        next: async () => new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } })
      })
      const page = await rendered.text()
      assert.ok(page.includes('id="destination-discovery"'), 'Europe-wide discovery section is rendered for ' + locale)
      assert.equal((page.match(/class="destination-discovery-card"/g) || []).length, 8, 'Holíč shows exactly eight generated nearest destinations for ' + locale)
      const story = extractStory(html, 'Holíč', locale)
      assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    }
  })
}


if (!requested || requested.includes('*') || requested.includes('/places/slovakia/smolenice')) {
  test('Smolenice Castle and Driny Cave combined destination satisfies the seven-locale contract', async () => {
    const route = await import(new URL('../../functions/[lang]/places/slovakia/smolenice.js', import.meta.url))
    const { onRequest } = await import(new URL('../../functions/[lang]/places/_middleware.js', import.meta.url))
    const relationShard = JSON.parse(readFileSync(new URL('../../data/geography/relations/sk-smolenice.json', import.meta.url), 'utf8'))
    setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })
    for (const locale of SUPPORTED_DESTINATION_LOCALES) {
      const response = await route.onRequestGet({ params: { lang: locale } })
      assert.equal(response.status, 200, 'Smolenice page returns HTTP 200 for ' + locale)
      const html = await response.text()
      assert.ok(html.includes('1280px-Smolenice_Castle.jpg'), 'Smolenice Castle photo is present for ' + locale)
      assert.ok(html.includes('Ingo Mehling'), 'photo author attribution is present for ' + locale)
      assert.ok(html.includes('CC BY-SA 4.0'), 'photo license credit is present for ' + locale)
      assert.ok(html.includes('"@type":"TouristAttraction"'), 'combined destination is structured as a tourist attraction for ' + locale)
      assert.ok(html.includes('Driny'), 'the shared destination story includes the cave for ' + locale)
      assert.ok(html.includes('lat=48.5070') && html.includes('lon=17.4173') && html.includes('zoom=14'), 'map deep link frames castle and cave together for ' + locale)
      const rendered = await onRequest({
        request: new Request('https://europe-explorer.org/' + locale + '/places/slovakia/smolenice'),
        next: async () => new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } })
      })
      const page = await rendered.text()
      assert.ok(page.includes('id="destination-discovery"'), 'Europe-wide discovery section is rendered for ' + locale)
      assert.equal((page.match(/class="destination-discovery-card"/g) || []).length, 8, 'Smolenice shows exactly eight generated nearest destinations for ' + locale)
      const story = extractStory(html, 'Smolenice', locale)
      assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    }
  })
}

if (!requested || requested.includes('*') || requested.includes('/places/austria/maria-taferl')) {
  test('Maria Taferl localized stories and pilgrimage basilica photo attribution satisfy the destination contract', async () => {
    const route = await import(new URL('../../functions/[lang]/places/austria/maria-taferl.js', import.meta.url))
    for (const locale of SUPPORTED_DESTINATION_LOCALES) {
      const response = await route.onRequestGet({ params: { lang: locale } })
      assert.equal(response.status, 200, 'Maria Taferl page returns HTTP 200 for ' + locale)
      const html = await response.text()
      assert.ok(html.includes('Maria_Taferl_-_Ortsansicht.JPG'), 'Maria Taferl hero photo is present for ' + locale)
      assert.ok(html.includes('C.Stadler/Bwag'), 'photo author attribution is present for ' + locale)
      assert.ok(html.includes('CC BY-SA 4.0'), 'photo license credit is present for ' + locale)
      const storyStart = html.indexOf('<p class="story-text">')
      const storyEnd = html.indexOf('</p>', storyStart)
      assert.ok(storyStart >= 0 && storyEnd > storyStart, 'Maria Taferl editorial story is present for ' + locale)
      const story = html.slice(storyStart + '<p class="story-text">'.length, storyEnd).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    }
  })
}

if (!requested || requested.includes('*') || requested.includes('/places/austria/laa-an-der-thaya')) {
  test('Laa an der Thaya localized stories and castle photo attribution satisfy the destination contract', async () => {
    const route = await import(new URL('../../functions/[lang]/places/austria/laa-an-der-thaya.js', import.meta.url))
    for (const locale of SUPPORTED_DESTINATION_LOCALES) {
      const response = await route.onRequestGet({ params: { lang: locale } })
      assert.equal(response.status, 200, 'Laa an der Thaya page returns HTTP 200 for ' + locale)
      const html = await response.text()
      assert.ok(html.includes('Burganlage_130537_in_A-2136_Laa_an_der_Thaya.jpg'), 'Laa castle hero photo is present for ' + locale)
      assert.ok(html.includes('Robert Heilinger'), 'photo author attribution is present for ' + locale)
      assert.ok(html.includes('CC BY-SA 4.0'), 'photo license credit is present for ' + locale)
      const storyStart = html.indexOf('<p class="story-text">')
      const storyEnd = html.indexOf('</p>', storyStart)
      assert.ok(storyStart >= 0 && storyEnd > storyStart, 'Laa an der Thaya editorial story is present for ' + locale)
      const story = html.slice(storyStart + '<p class="story-text">'.length, storyEnd).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    }
  })
}


if (!requested || requested.includes('*') || requested.includes('/places/austria/eibiswald')) {
  test('Eibiswald localized stories, Rathaus photo attribution and Nearest 8 satisfy the destination contract', async () => {
    const route = await import(new URL('../../functions/[lang]/places/austria/eibiswald.js', import.meta.url))
    const relationShard = JSON.parse(readFileSync(new URL('../../data/geography/relations/at-eibiswald.json', import.meta.url), 'utf8'))
    setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })
    for (const locale of SUPPORTED_DESTINATION_LOCALES) {
      const response = await route.onRequestGet({ params: { lang: locale } })
      assert.equal(response.status, 200, 'Eibiswald page returns HTTP 200 for ' + locale)
      const html = await response.text()
      assert.ok(html.includes('1280px-Eibiswald_Rathaus.jpeg'), 'Eibiswald Rathaus photo is present for ' + locale)
      assert.ok(html.includes('Josef Moser'), 'photo author attribution is present for ' + locale)
      assert.ok(html.includes('CC BY-SA 3.0'), 'photo license credit is present for ' + locale)
      assert.ok(html.includes('lat=46.687975') && html.includes('lon=15.248956') && html.includes('zoom=16'), 'map deep link frames the historic centre for ' + locale)
      assert.ok(html.includes('id="destination-discovery"'), 'Europe-wide discovery section is rendered for ' + locale)
      assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'Eibiswald shows exactly eight generated nearest destinations for ' + locale)
      const story = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p class="story-text">([\s\S]*?)<\/p>/)
      assert.ok(story, 'Eibiswald editorial story is present for ' + locale)
      const text = story[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      assert.ok(text.length >= 700 && text.length <= 800, locale + ' story length is ' + text.length)
    }
  })
}


if (!requested || requested.includes('*') || requested.includes('/places/austria/bad-schwanberg')) {
  test('Bad Schwanberg localized stories, main-square photo attribution and Nearest 8 satisfy the destination contract', async () => {
    const route = await import(new URL('../../functions/[lang]/places/austria/bad-schwanberg.js', import.meta.url))
    const relationShard = JSON.parse(readFileSync(new URL('../../data/geography/relations/at-bad-schwanberg.json', import.meta.url), 'utf8'))
    setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })
    for (const locale of SUPPORTED_DESTINATION_LOCALES) {
      const response = await route.onRequestGet({ params: { lang: locale } })
      assert.equal(response.status, 200, 'Bad Schwanberg page returns HTTP 200 for ' + locale)
      const html = await response.text()
      assert.ok(html.includes('960px-8541_Bad_Schwanberg%2C_Hauptplatz_01_2023-04-29.jpg'), 'Bad Schwanberg main-square hero photo is present for ' + locale)
      assert.ok(html.includes("Hangman'sDeath"), 'photo author attribution is present for ' + locale)
      assert.ok(html.includes('CC0 1.0'), 'photo license credit is present for ' + locale)
      assert.ok(html.includes('lat=46.757014') && html.includes('lon=15.200364') && html.includes('zoom=16'), 'map deep link frames the historic square and Josefikirche for ' + locale)
      assert.ok(html.includes('id="destination-discovery"'), 'Europe-wide discovery section is rendered for ' + locale)
      assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'Bad Schwanberg shows exactly eight generated nearest destinations for ' + locale)
      const story = html.match(/<p class="story-text">([\s\S]*?)<\/p>/)
      assert.ok(story, 'Bad Schwanberg editorial story is present for ' + locale)
      const text = story[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      assert.ok(text.length >= 700 && text.length <= 800, locale + ' story length is ' + text.length)
    }
  })
}


if (!requested || requested.includes('*') || requested.includes('/places/austria/gross-sankt-florian')) {
  test('Groß Sankt Florian localized stories, parish church photo attribution and generated Nearest 8 satisfy the destination contract', async () => {
    const route = await import(new URL('../../functions/[lang]/places/austria/gross-sankt-florian.js', import.meta.url))
    const relationShard = JSON.parse(readFileSync(new URL('../../data/geography/relations/at-gross-sankt-florian.json', import.meta.url), 'utf8'))
    setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })
    for (const locale of SUPPORTED_DESTINATION_LOCALES) {
      const response = await route.onRequestGet({ params: { lang: locale } })
      assert.equal(response.status, 200, 'Groß Sankt Florian page returns HTTP 200 for ' + locale)
      const html = await response.text()
      assert.ok(html.includes('960px-Gro%C3%9F_St_Florian_Kirche_gro%C3%9F.jpg'), 'parish church hero photo is present for ' + locale)
      assert.ok(html.includes('Josef Moser'), 'photo author attribution is present for ' + locale)
      assert.ok(html.includes('CC BY-SA 3.0'), 'photo license credit is present for ' + locale)
      assert.ok(html.includes('lat=46.823282') && html.includes('lon=15.315920') && html.includes('zoom=16'), 'map deep link frames the parish church and historic centre for ' + locale)
      assert.ok(html.includes('id="destination-discovery"'), 'Europe-wide discovery section is rendered for ' + locale)
      assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'Groß Sankt Florian shows exactly eight generated nearest destinations for ' + locale)
      const story = html.match(/<p class="story-text">([\s\S]*?)<\/p>/)
      assert.ok(story, 'Groß Sankt Florian editorial story is present for ' + locale)
      const text = story[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      assert.ok(text.length >= 700 && text.length <= 800, locale + ' story length is ' + text.length)
    }
  })
}


if (!requested || requested.includes('*') || requested.includes('/places/austria/bad-leonfelden')) {
  test('Bad Leonfelden localized stories, main-square photo attribution and Nearest 8 satisfy the destination contract', async () => {
    const route = await import(new URL('../../functions/[lang]/places/austria/bad-leonfelden.js', import.meta.url))
    const relationShard = loadBadLeonfeldenRelationShard()
    setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })
    for (const locale of SUPPORTED_DESTINATION_LOCALES) {
      const response = await route.onRequestGet({ params: { lang: locale } })
      assert.equal(response.status, 200, 'Bad Leonfelden page returns HTTP 200 for ' + locale)
      const html = await response.text()
      assert.ok(html.includes('Bad_Leonfelden_Hauptplatz_Brunnen_Linzer_Stra%C3%9Fe.jpg'), 'Bad Leonfelden main-square hero photo is present for ' + locale)
      assert.ok(html.includes('Geolina163'), 'photo author attribution is present for ' + locale)
      assert.ok(html.includes('CC BY-SA 4.0'), 'photo license credit is present for ' + locale)
      assert.ok(html.includes('lat=48.52265') && html.includes('lon=14.29294') && html.includes('zoom=16'), 'map deep link frames the historic centre for ' + locale)
      assert.ok(html.includes('id="related-title"') && html.includes('class="related-grid"'), 'Europe-wide nearest-destination section is rendered for ' + locale)
      assert.equal((html.match(/class="related-item"/g) || []).length, 8, 'Bad Leonfelden shows exactly eight generated nearest destinations for ' + locale)
      const story = html.match(/<p class="story-text">([\s\S]*?)<\/p>/)
      assert.ok(story, 'Bad Leonfelden editorial story is present for ' + locale)
      const text = story[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      assert.ok(text.length >= 700 && text.length <= 800, locale + ' story length is ' + text.length)
    }
  })
}
