import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/france/hauts-de-france'
const NAME = 'Hauts-de-France'
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Hauts-de-France – Lille, pobřeží a dědictví severní Francie | Europe Explorer",
    "description": "Objevte Hauts-de-France: Lille, vlámská města, pobřeží Lamanšského průlivu, pikardskou krajinu a průmyslové dědictví severní Francie.",
    "eyebrow": "FRANCIE · HAUTS-DE-FRANCE",
    "kicker": "Severní krajina mezi Lamanšským průlivem a vlámskou hranicí",
    "hook": "Hauts-de-France vznikl 1. ledna 2016 sloučením Nord-Pas-de-Calais a Picardie. Region na severu Francie leží na křižovatce cest mezi Paříží, Bruselem a Londýnem. Jeho pět departementů spojuje pobřeží Lamanšského průlivu, nížiny Flander, zemědělská krajina Pikardie i průmyslová údolí. Lille, správní centrum regionu, připomíná vlámské obchodní dědictví, zatímco Roubaix vypráví příběh textilního průmyslu a proměny někdejších továren v kulturní prostory. Krajinu doplňují gotické katedrály v Amiens a Beauvais, zvonice zapsané na seznamu UNESCO, válečná památná místa i písečné pláže a útesy na pobřeží. Hauts-de-France tak nabízí spojení městské energie, historie a otevřené krajiny.",
    "support": "Tento rozcestník představuje administrativní region Hauts-de-France a odkazuje na samostatné průvodce měst. Region sám není samostatnou mapovou destinací.",
    "cta": "Prozkoumat region",
    "discoveryHeading": "Města a místa Hauts-de-France",
    "discoveryIntro": "Začněte v Lille, hlavním městě regionu, a pokračujte do Roubaix, kde průmyslová minulost získala novou kulturní podobu.",
    "back": "Zpět na Francii",
    "tag": "REGIONÁLNÍ PRŮVODCE",
    "cards": [
      [
        "Lille",
        "/places/france/lille"
      ],
      [
        "Roubaix",
        "/places/france/roubaix"
      ]
    ]
  },
  "de": {
    "locale": "de_DE",
    "title": "Hauts-de-France – Lille, Küste und das Erbe Nordfrankreichs | Europe Explorer",
    "description": "Entdecken Sie Hauts-de-France mit Lille, flämischen Städten, der Kanalküste, der Picardie und dem industriellen Erbe Nordfrankreichs.",
    "eyebrow": "FRANKREICH · HAUTS-DE-FRANCE",
    "kicker": "Eine Region zwischen Ärmelkanal und flämischer Grenze",
    "hook": "Hauts-de-France entstand am 1. Januar 2016 durch den Zusammenschluss von Nord-Pas-de-Calais und Picardie. Die Region im Norden Frankreichs liegt an wichtigen Verkehrsachsen zwischen Paris, Brüssel und London. Ihre fünf Départements verbinden die Küste des Ärmelkanals, die Ebenen Flanderns, die Agrarlandschaften der Picardie und industrielle Flusstäler. Lille als Verwaltungssitz erinnert an das flämische Handelserbe, während Roubaix die Geschichte der Textilindustrie und den Wandel ehemaliger Fabriken zu Kulturorten erzählt. Gotische Kathedralen in Amiens und Beauvais, UNESCO-geschützte Belfriede, Erinnerungsorte der Weltkriege sowie Strände und Kreideküsten prägen das vielfältige Bild. Hauts-de-France vereint damit städtische Energie, Geschichte und weite Landschaften.",
    "support": "Dieser regionale Überblick stellt Hauts-de-France als Verwaltungsregion vor und verknüpft eigenständige Stadtführer. Die Region selbst ist kein separates Kartenziel.",
    "cta": "Region entdecken",
    "discoveryHeading": "Städte und Orte in Hauts-de-France",
    "discoveryIntro": "Beginnen Sie in Lille, dem Verwaltungssitz der Region, und entdecken Sie anschließend Roubaix mit seinem industriellen und kulturellen Erbe.",
    "back": "Zurück nach Frankreich",
    "tag": "REGIONALER REISEFÜHRER",
    "cards": [
      [
        "Lille",
        "/places/france/lille"
      ],
      [
        "Roubaix",
        "/places/france/roubaix"
      ]
    ]
  },
  "en": {
    "locale": "en_GB",
    "title": "Hauts-de-France – Lille, the coast and the heritage of northern France | Europe Explorer",
    "description": "Explore Hauts-de-France through Lille, Flemish towns, the Channel coast, Picardy landscapes and the industrial heritage of northern France.",
    "eyebrow": "FRANCE · HAUTS-DE-FRANCE",
    "kicker": "Northern landscapes between the Channel and Flanders",
    "hook": "Hauts-de-France was created on 1 January 2016 by merging Nord-Pas-de-Calais and Picardy. In northern France, the region sits on historic routes linking Paris, Brussels and London. Its five departments bring together the Channel coast, the plains of Flanders, the farmland of Picardy and former industrial valleys. Lille, the regional capital, reflects a strong Flemish trading heritage, while Roubaix tells the story of textile manufacturing and the reuse of former mills as cultural spaces. Gothic cathedrals in Amiens and Beauvais, UNESCO-listed belfries, memorials to the world wars, sandy beaches and chalk cliffs add further layers. Hauts-de-France brings urban energy, deep history and open landscapes together.",
    "support": "This guide presents Hauts-de-France as an administrative region and links to individual city guides. The region itself is not a separate map destination.",
    "cta": "Explore the region",
    "discoveryHeading": "Towns and places in Hauts-de-France",
    "discoveryIntro": "Start in Lille, the regional capital, then continue to Roubaix and its distinctive industrial and cultural heritage.",
    "back": "Back to France",
    "tag": "REGIONAL GUIDE",
    "cards": [
      [
        "Lille",
        "/places/france/lille"
      ],
      [
        "Roubaix",
        "/places/france/roubaix"
      ]
    ]
  },
  "es": {
    "locale": "es_ES",
    "title": "Alta Francia – Lille, la costa y el patrimonio del norte de Francia | Europe Explorer",
    "description": "Explora Alta Francia a través de Lille, las ciudades flamencas, la costa del canal, los paisajes de Picardía y el patrimonio industrial.",
    "eyebrow": "FRANCIA · ALTA FRANCIA",
    "kicker": "Paisajes del norte entre el canal y Flandes",
    "hook": "Hauts-de-France nació el 1 de enero de 2016 de la unión de Nord-Pas-de-Calais y Picardía. Esta región del norte de Francia ocupa una posición estratégica entre París, Bruselas y Londres. Sus cinco departamentos reúnen la costa del canal de la Mancha, las llanuras de Flandes, los campos de Picardía y antiguos valles industriales. Lille, capital regional, conserva una marcada herencia comercial flamenca, mientras que Roubaix cuenta la historia de la industria textil y de la transformación de antiguas fábricas en espacios culturales. Las catedrales góticas de Amiens y Beauvais, los campanarios inscritos en la UNESCO, los memoriales de las guerras mundiales y las playas y acantilados del litoral completan un territorio diverso. Alta Francia combina energía urbana, memoria y grandes paisajes.",
    "support": "Esta guía presenta Alta Francia como región administrativa y enlaza guías independientes de ciudades. La región no es un destino cartográfico separado.",
    "cta": "Explorar la región",
    "discoveryHeading": "Ciudades y lugares de Alta Francia",
    "discoveryIntro": "Comienza en Lille, capital regional, y continúa hacia Roubaix para conocer su patrimonio industrial y cultural.",
    "back": "Volver a Francia",
    "tag": "GUÍA REGIONAL",
    "cards": [
      [
        "Lille",
        "/places/france/lille"
      ],
      [
        "Roubaix",
        "/places/france/roubaix"
      ]
    ]
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Hauts-de-France – Lille, littoral et patrimoine du nord de la France | Europe Explorer",
    "description": "Découvrez les Hauts-de-France avec Lille, les villes flamandes, le littoral de la Manche, la Picardie et le patrimoine industriel.",
    "eyebrow": "FRANCE · HAUTS-DE-FRANCE",
    "kicker": "Paysages du Nord entre Manche et Flandre",
    "hook": "Les Hauts-de-France sont nés le 1er janvier 2016 de la fusion du Nord-Pas-de-Calais et de la Picardie. Au nord de la France, la région se trouve au carrefour des routes entre Paris, Bruxelles et Londres. Ses cinq départements réunissent le littoral de la Manche, les plaines flamandes, les campagnes picardes et d’anciennes vallées industrielles. Lille, chef-lieu régional, témoigne d’un riche héritage commercial flamand, tandis que Roubaix raconte l’histoire du textile et la reconversion d’anciennes usines en lieux culturels. Les cathédrales gothiques d’Amiens et de Beauvais, les beffrois inscrits à l’UNESCO, les mémoriaux des guerres mondiales ainsi que les plages et falaises du littoral composent un territoire contrasté. Les Hauts-de-France associent énergie urbaine, mémoire et grands paysages.",
    "support": "Ce guide présente les Hauts-de-France comme une région administrative et renvoie vers des guides consacrés aux villes. La région n’est pas une destination cartographique distincte.",
    "cta": "Découvrir la région",
    "discoveryHeading": "Villes et lieux des Hauts-de-France",
    "discoveryIntro": "Commencez par Lille, chef-lieu régional, puis découvrez Roubaix et son patrimoine industriel et culturel.",
    "back": "Retour en France",
    "tag": "GUIDE RÉGIONAL",
    "cards": [
      [
        "Lille",
        "/places/france/lille"
      ],
      [
        "Roubaix",
        "/places/france/roubaix"
      ]
    ]
  },
  "it": {
    "locale": "it_IT",
    "title": "Alta Francia – Lille, costa e patrimonio del nord della Francia | Europe Explorer",
    "description": "Scopri l’Alta Francia attraverso Lille, le città fiamminghe, la costa della Manica, la Piccardia e il patrimonio industriale.",
    "eyebrow": "FRANCIA · ALTA FRANCIA",
    "kicker": "Paesaggi settentrionali tra Manica e Fiandre",
    "hook": "L’Alta Francia è nata il 1º gennaio 2016 dall’unione di Nord-Pas-de-Calais e Piccardia. Nel nord della Francia, la regione si trova lungo le storiche direttrici tra Parigi, Bruxelles e Londra. I suoi cinque dipartimenti riuniscono la costa della Manica, le pianure delle Fiandre, le campagne della Piccardia e antiche vallate industriali. Lille, capoluogo regionale, conserva una forte eredità commerciale fiamminga, mentre Roubaix racconta la storia dell’industria tessile e la riconversione delle vecchie fabbriche in spazi culturali. Le cattedrali gotiche di Amiens e Beauvais, i beffroi iscritti dall’UNESCO, i memoriali delle guerre mondiali e le spiagge e falesie della costa completano un territorio vario. L’Alta Francia unisce energia urbana, memoria e paesaggi aperti.",
    "support": "Questa guida presenta l’Alta Francia come regione amministrativa e collega guide dedicate alle singole città. La regione non è una destinazione cartografica separata.",
    "cta": "Esplora la regione",
    "discoveryHeading": "Città e luoghi dell’Alta Francia",
    "discoveryIntro": "Inizia da Lille, capoluogo regionale, e prosegui verso Roubaix per scoprire il suo patrimonio industriale e culturale.",
    "back": "Torna alla Francia",
    "tag": "GUIDA REGIONALE",
    "cards": [
      [
        "Lille",
        "/places/france/lille"
      ],
      [
        "Roubaix",
        "/places/france/roubaix"
      ]
    ]
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Hauts-de-France – Lille, kust en erfgoed van Noord-Frankrijk | Europe Explorer",
    "description": "Ontdek Hauts-de-France met Lille, Vlaamse steden, de Kanaalkust, Picardische landschappen en industrieel erfgoed.",
    "eyebrow": "FRANKRIJK · HAUTS-DE-FRANCE",
    "kicker": "Noordelijke landschappen tussen het Kanaal en Vlaanderen",
    "hook": "Hauts-de-France ontstond op 1 januari 2016 door de samenvoeging van Nord-Pas-de-Calais en Picardië. De regio in Noord-Frankrijk ligt op historische routes tussen Parijs, Brussel en Londen. De vijf departementen omvatten de kust van het Kanaal, de vlakten van Vlaanderen, het landelijke Picardië en voormalige industriële riviergebieden. Lille, de regionale hoofdstad, weerspiegelt een sterk Vlaams handelsverleden; Roubaix vertelt het verhaal van de textielindustrie en de herbestemming van oude fabrieken tot culturele plekken. Gotische kathedralen in Amiens en Beauvais, UNESCO-belforten, herinneringsplaatsen uit de wereldoorlogen en stranden en krijtrotsen aan de kust maken het landschap veelzijdig. Hauts-de-France brengt stedelijke energie, geschiedenis en open ruimte samen.",
    "support": "Deze gids presenteert Hauts-de-France als administratieve regio en verwijst naar afzonderlijke stadsgidsen. De regio zelf is geen afzonderlijke kaartbestemming.",
    "cta": "Ontdek de regio",
    "discoveryHeading": "Steden en plaatsen in Hauts-de-France",
    "discoveryIntro": "Begin in Lille, de regionale hoofdstad, en reis daarna door naar Roubaix en het industriële en culturele erfgoed.",
    "back": "Terug naar Frankrijk",
    "tag": "REGIONALE GIDS",
    "cards": [
      [
        "Lille",
        "/places/france/lille"
      ],
      [
        "Roubaix",
        "/places/france/roubaix"
      ]
    ]
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const region = regionRegistry.regions.find(item => item.id === 'fr-hauts-de-france')
  if (!region || region.record_status !== 'active' || !['source_implemented', 'published'].includes(region.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }

  const t = LANGS[lang]
  const pageName = t.title.split(' – ')[0]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristDestination',
      name: NAME,
      alternateName: ['Hauts-de-France', 'Nord-Pas-de-Calais-Picardie', 'Alta Francia'],
      containedInPlace: { '@type': 'Country', name: 'France' },
      description: t.description,
      url: canonical
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: lang === 'cs' ? 'Francie' : ({de:'Frankreich',en:'France',es:'Francia',fr:'France',it:'Francia',nl:'Frankrijk'}[lang]), item: SITE + '/' + lang + '/places/france' },
        { '@type': 'ListItem', position: 2, name: NAME, item: canonical }
      ]
    }
  ]
  const activeDestinationRoutes = new Set(destinationRegistry.destinations.filter(destination => destination.record_status === 'active' && ['source_implemented', 'published'].includes(destination.publication_status)).map(destination => destination.route))
  const cards = t.cards.map(([name, route]) => {
    const card = '<span class="place-name">' + escapeHtml(name) + '</span>'
    return activeDestinationRoutes.has(route)
      ? '<a class="place-card" href="/' + lang + route + '">' + card + '<span class="place-arrow" aria-hidden="true">↗</span></a>'
      : '<article class="place-card">' + card + '</article>'
  }).join('')

  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:500px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:850px;position:relative;z-index:2}.eyebrow,.kicker{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.kicker{margin-top:27px;color:#9aabb7}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.78;margin:0}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.discovery{padding:52px clamp(24px,10vw,160px) 76px}.discovery h2{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.discovery-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 28px;max-width:820px}.place-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.place-card{position:relative;display:flex;align-items:center;min-height:50px;padding:11px 38px 11px 15px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none;transition:border-color .15s,transform .15s}.place-card:hover{border-color:#f2a65a;transform:translateY(-2px)}.lipno-card{margin-top:10px;max-width:100%}.place-name{font:600 14px Manrope,sans-serif;padding-right:0}.place-description{display:none}.place-arrow{position:absolute;right:14px;top:50%;transform:translateY(-50%);color:#f2a65a;font-size:17px}.parent-link{display:inline-flex;margin-top:30px;color:#f2b36e;text-decoration:none;font-weight:700}.parent-link:hover{text-decoration:underline}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.place-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.65}.cta{width:100%;min-width:0}.discovery{padding:38px 23px 52px}.place-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.place-card{min-height:48px;padding:10px 30px 10px 11px}.place-name{font-size:12px}.place-arrow{right:10px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/${lang}/places/france"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="eyebrow" aria-label="Breadcrumb"><a href="/${lang}/places/france">${escapeHtml(lang === 'cs' ? 'Francie' : ({de:'Frankreich',en:'France',es:'Francia',fr:'France',it:'Francia',nl:'Frankrijk'}[lang]))}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(pageName)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(pageName)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="hook" style="font-size:14px;margin-top:18px;color:#9eafb9">${escapeHtml(t.support)}</p></div></section>
<section class="discovery" aria-labelledby="discovery-heading"><h2 id="discovery-heading">${escapeHtml(t.discoveryHeading)}</h2><p class="discovery-intro">${escapeHtml(t.discoveryIntro)}</p><div class="place-grid">${cards}</div><a class="parent-link" href="/${lang}/places/france">← ${escapeHtml(t.back)}</a></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/france">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
