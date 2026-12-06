const SITE = 'https://europe-explorer.org'
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

export function renderCountryGuide(config, lang) {
  if (!SUPPORTED.includes(lang) || !config || !config.locales?.[lang]) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }

  const t = config.locales[lang]
  const slug = config.slug
  const canonical = SITE + '/' + lang + slug
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + slug + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + slug + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t.breadcrumb, item: canonical }] }
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'Country', name: config.schemaName, alternateName: config.alternateNames, containedInPlace: { '@type': 'Place', name: config.continent || 'Europe' }, description: t.description, url: canonical },
    breadcrumb
  ]
  const regions = config.regions.map(region => {
    const card = '<span class="card-name">' + escapeHtml(region.names[lang]) + '</span><span class="card-description">' + escapeHtml(region.descriptions[lang]) + '</span>'
    return region.route
      ? '<a class="region-card" href="/' + lang + region.route + '">' + card + '<span class="card-arrow" aria-hidden="true">↗</span></a>'
      : '<article class="region-card">' + card + '</article>'
  }).join('')
  const regionsMarkup = config.regionLayout === 'paired'
    ? '<div class="region-rows">' + Array.from({ length: Math.ceil(config.regions.length / 2) }, (_, index) => '<div class="region-row">' + config.regions.slice(index * 2, index * 2 + 2).map(region => {
      const card = '<span class="card-name">' + escapeHtml(region.names[lang]) + '</span><span class="card-description">' + escapeHtml(region.descriptions[lang]) + '</span>'
      return region.route
        ? '<a class="region-card" href="/' + lang + region.route + '">' + card + '<span class="card-arrow" aria-hidden="true">↗</span></a>'
        : '<article class="region-card">' + card + '</article>'
    }).join('') + '</div>').join('') + '</div>'
    : '<div class="region-grid">' + regions + '</div>'
  const places = (config.places || []).map(place => {
    const name = place.names[lang]
    const description = place.descriptions[lang]
    if (place.route) return '<a class="place-card" href="/' + lang + place.route + '"><span class="place-name">' + escapeHtml(name) + '</span><span class="place-description">' + escapeHtml(description) + '</span><span class="card-arrow" aria-hidden="true">↗</span></a>'
    return '<article class="place-card"><span class="place-name">' + escapeHtml(name) + '</span><span class="place-description">' + escapeHtml(description) + '</span></article>'
  }).join('')
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${slug}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:490px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:850px;position:relative;z-index:2}.breadcrumb{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.breadcrumb:before{content:'';width:25px;height:1px;background:#f2a65a}.breadcrumb [aria-current=page]{color:#aab7c0}.kicker{margin-top:27px;color:#9aabb7;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.support{font-size:14px;color:#9eafb9;margin-top:18px;line-height:1.7}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible,.place-card:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span,.card-arrow{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid-lines{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font:9px 'DM Mono',monospace;letter-spacing:1px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.content{padding:48px clamp(24px,10vw,160px) 74px}.section-heading{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:850px}.region-grid,.place-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.region-card,.place-card{position:relative;display:flex;flex-direction:column;gap:10px;min-height:132px;padding:21px 20px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none}.region-card{border-color:#795c3e;background:linear-gradient(110deg,#1a2c3d,#172638)}.place-card[href]:hover{border-color:#f2a65a;transform:translateY(-2px)}.card-name,.place-name{font:600 16px Manrope,sans-serif;padding-right:24px}.card-description,.place-description{color:#aab7c0;font-size:13px;line-height:1.55}.card-arrow{position:absolute;right:18px;top:18px;color:#f2a65a}.region-rows{display:flex;flex-direction:column;gap:9px;max-width:1080px}.region-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.region-rows .region-card{display:flex;flex-direction:row;align-items:center;gap:0;min-height:50px;padding:11px 38px 11px 15px;border-color:#795c3e;background:linear-gradient(110deg,#1a2c3d,#172638)}.region-rows .card-name{font-size:14px;padding-right:0}.region-rows .card-description{display:none}.region-rows .card-arrow{right:14px;top:50%;transform:translateY(-50%)}.region-rows .region-card[href]:hover{border-color:#f2a65a;transform:translateY(-2px)}.places-section{padding-top:55px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.region-grid,.place-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.art{right:-55px;opacity:.26}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.68}.art{right:-155px;top:52%;opacity:.18}.cta{width:100%;min-width:0}.content{padding:38px 23px 52px}.region-grid,.place-grid{grid-template-columns:1fr}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="breadcrumb" aria-label="Breadcrumb"><span aria-current="page">${escapeHtml(t.breadcrumb)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="/?view=map&amp;country=${config.code}&amp;lat=${config.center.lat}&amp;lon=${config.center.lon}&amp;zoom=${config.center.zoom}&amp;lang=${lang}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">${config.center.lat}° · ${config.center.lon}°</span></div></section>
<section class="content" aria-labelledby="regions-heading"><h2 class="section-heading" id="regions-heading">${escapeHtml(t.regionHeading)}</h2><p class="section-intro">${escapeHtml(t.regionIntro)}</p>${regionsMarkup}
<section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">${escapeHtml(t.placesHeading)}</h2><p class="section-intro">${escapeHtml(t.placesIntro)}</p><div class="place-grid">${places}</div></section>
</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
