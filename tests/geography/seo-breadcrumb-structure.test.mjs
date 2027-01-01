import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequest } from '../../seo-pages/places/_middleware.js'

test('nested legacy crumb wrapper cannot close the shell or empty the main landmark', async () => {
  const source = `<!doctype html><html lang="cs"><head><title>Karlsruhe – old title</title><meta name="description" content="A full destination page."></head><body>
  <div class="shell"><header class="topbar"><a class="brand" href="/">EUROPE EXPLORER / DISCOVER</a></header>
  <main><section class="hero"><div class="crumb"><div class="eyebrow"><a href="/cs/places/germany">Německo</a> · <a href="/cs/places/germany/baden-wuerttemberg">Bádensko-Württembersko</a> · <span aria-current="page">Karlsruhe</span></div></div>
  <div class="hero-grid"><div class="copy"><div class="kicker">Bádensko-Württembersko · město vějířovitých ulic</div><h1>Karlsruhe</h1><p class="lead">Karlsruhe vzniklo jako barokní město s palácem uprostřed a 32 ulicemi rozbíhajícími se do okolí jako vějíř. Dnes propojuje neobvyklý urbanismus, kulturní scénu ZKM a významnou roli ve vědě i německém právním systému.</p><p class="map-support">Prozkoumejte palác, historické náměstí, kulturní instituce i zelené plochy Karlsruhe.</p></div></div></section>
  <section class="story"><h2>Historie města</h2><p>Karlsruhe patří k mladším historickým městům regionu. Jeho příběh začal roku 1715, kdy vznikla nová rezidence v Hardtwaldském lese. Zámek se stal středem města a ulice se rozbíhají do okolí v charakteristickém vějířovitém půdorysu. Město dnes propojuje kulturní instituce, vědu, historickou architekturu a rozsáhlé parky.</p></section></main>
  <footer class="foot">Europe Explorer</footer></div></body></html>`
  const response = await onRequest({
    request: new Request('https://europe-explorer.org/cs/places/germany/karlsruhe'),
    async next() { return new Response(source, { headers: { 'content-type': 'text/html; charset=utf-8' } }) }
  })
  const html = await response.text()
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || ''
  assert.match(main, /<h1>Karlsruhe<\/h1>/)
  assert.match(main, /class="hero-grid"/)
  assert.match(main, /class="story"/)
  assert.match(main, /aria-label="Breadcrumb"/)
  assert.ok(main.indexOf('aria-label="Breadcrumb"') < main.indexOf('class="hero-grid"'))
  const visibleText = main.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
  assert.ok(visibleText.length > 250, 'main must contain substantive visible page content')
  assert.doesNotMatch(html, /<\/main>\s*<\/div>\s*<div class="crumb">/)
})
