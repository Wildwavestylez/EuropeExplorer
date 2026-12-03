import regionRegistry from '../../../../data/geography/regions.json'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/prague'
const NAME = 'Praha'
const CENTER = { lat: 50.082, lon: 14.421, zoom: 11 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

const LANGS = {
  cs: {
    locale: "cs_CZ",
    title: "Praha – historické čtvrti, památky a příběhy hlavního města | Europe Explorer",
    description: "Objevte Prahu: Staroměstské náměstí, Pražský hrad, Národní divadlo, Václavské náměstí a Karlův most. Pět průvodců otevírá příběhy české metropole.",
    eyebrow: "ČESKO · PRAHA",
    kicker: "Hlavní město s tisíciletou vrstvou příběhů",
    hook: "Praha je město, jehož panorama se skládá z věží, kopulí, mostů a střech, ale její skutečný příběh se odehrává v jednotlivých čtvrtích a památkách. Od středověkých uliček Starého Města přes rozsáhlý areál Pražského hradu až po Národní divadlo na břehu Vltavy se tu potkávají různé podoby českých dějin, architektury i kulturního života.",
    support: "Tato stránka slouží jako regionální rozcestník Prahy. Vyberte si některou z připravených destinací a pokračujte k jejímu vlastnímu příběhu i zajímavostem v okolí.",
    cta: "Prozkoumat Prahu na mapě",
    discoveryHeading: "Pražská místa, která stojí za objevování",
    discoveryIntro: "Vyberte si z pěti samostatných průvodců po nejvýraznějších pražských místech.",
    back: "Zpět na Českou republiku",
    tag: "REGIONÁLNÍ PRŮVODCE",
    cards: [
      [
        "Staroměstské náměstí",
        "/places/czechia/prague/old-town-square"
      ],
      [
        "Pražský hrad",
        "/places/czechia/prague/castle"
      ],
      [
        "Národní divadlo",
        "/places/czechia/prague/national-theatre"
      ],
      [
        "Václavské náměstí",
        "/places/czechia/prague/wenceslas-square"
      ],
      [
        "Karlův most",
        "/places/czechia/prague/charles-bridge"
      ]
    ],
  },
  de: {
    locale: "de_DE",
    title: "Prag – historische Viertel, Sehenswürdigkeiten und Geschichten der Hauptstadt | Europe Explorer",
    description: "Entdecken Sie Prag: den Altstädter Ring, die Prager Burg, das Nationaltheater, den Wenzelsplatz und die Karlsbrücke. Fünf Reiseführer erzählen die Geschichte der tschechischen Hauptstadt.",
    eyebrow: "TSCHECHIEN · PRAG",
    kicker: "Eine Hauptstadt voller Geschichte aus tausend Jahren",
    hook: "Prags Panorama wird von Türmen, Kuppeln, Brücken und Dächern geprägt. Die eigentliche Geschichte der Stadt entfaltet sich jedoch in ihren Vierteln und Sehenswürdigkeiten. Von den mittelalterlichen Gassen der Altstadt über die weitläufige Prager Burg bis zum Nationaltheater an der Moldau begegnen sich hier unterschiedliche Kapitel tschechischer Geschichte, Architektur und Kultur.",
    support: "Diese Seite ist der regionale Einstieg zu Prag. Wählen Sie einen der vorhandenen Reiseführer und entdecken Sie seine eigene Geschichte sowie die Sehenswürdigkeiten der Umgebung.",
    cta: "Prag auf der Karte entdecken",
    discoveryHeading: "Sehenswerte Orte in Prag",
    discoveryIntro: "Entdecken Sie fünf eigenständige Reiseführer zu den prägendsten Orten Prags.",
    back: "Zurück zu Tschechien",
    tag: "REGIONALFÜHRER",
    cards: [
      [
        "Altstädter Ring",
        "/places/czechia/prague/old-town-square"
      ],
      [
        "Prager Burg",
        "/places/czechia/prague/castle"
      ],
      [
        "Nationaltheater",
        "/places/czechia/prague/national-theatre"
      ],
      [
        "Wenzelsplatz",
        "/places/czechia/prague/wenceslas-square"
      ],
      [
        "Karlsbrücke",
        "/places/czechia/prague/charles-bridge"
      ]
    ],
  },
  en: {
    locale: "en_US",
    title: "Prague – historic districts, landmarks and stories of the capital | Europe Explorer",
    description: "Discover Prague through five dedicated guides to Old Town Square, Prague Castle, the National Theatre, Wenceslas Square and Charles Bridge.",
    eyebrow: "CZECHIA · PRAGUE",
    kicker: "A capital shaped by a thousand years of stories",
    hook: "Prague’s skyline is formed by towers, domes, bridges and rooftops, but the city’s deeper story unfolds in its individual districts and landmarks. From the medieval lanes of the Old Town to the vast Prague Castle complex and the National Theatre on the Vltava, different chapters of Czech history, architecture and cultural life meet here.",
    support: "This page is Prague’s regional directory. Choose one of the existing destination guides to explore its own story and the places around it.",
    cta: "Explore Prague on the map",
    discoveryHeading: "Places to discover in Prague",
    discoveryIntro: "Choose from five dedicated guides to some of Prague’s most distinctive places.",
    back: "Back to Czechia",
    tag: "REGIONAL GUIDE",
    cards: [
      [
        "Old Town Square",
        "/places/czechia/prague/old-town-square"
      ],
      [
        "Prague Castle",
        "/places/czechia/prague/castle"
      ],
      [
        "National Theatre",
        "/places/czechia/prague/national-theatre"
      ],
      [
        "Wenceslas Square",
        "/places/czechia/prague/wenceslas-square"
      ],
      [
        "Charles Bridge",
        "/places/czechia/prague/charles-bridge"
      ]
    ],
  },
  es: {
    locale: "es_ES",
    title: "Praga – barrios históricos, monumentos e historias de la capital | Europe Explorer",
    description: "Descubre Praga a través de cinco guías dedicadas a la Plaza de la Ciudad Vieja, el Castillo, el Teatro Nacional, la Plaza de Wenceslao y el Puente de Carlos.",
    eyebrow: "CHEQUIA · PRAGA",
    kicker: "Una capital marcada por mil años de historia",
    hook: "El perfil de Praga está formado por torres, cúpulas, puentes y tejados, pero la historia más profunda de la ciudad se descubre en sus barrios y monumentos. Desde las callejuelas medievales del casco antiguo hasta el extenso Castillo de Praga y el Teatro Nacional junto al Moldava, aquí se encuentran distintas etapas de la historia, la arquitectura y la vida cultural checas.",
    support: "Esta página es el directorio regional de Praga. Elige una de las guías de destinos disponibles y descubre su historia y los lugares de los alrededores.",
    cta: "Explorar Praga en el mapa",
    discoveryHeading: "Lugares de Praga por descubrir",
    discoveryIntro: "Elige entre cinco guías dedicadas a algunos de los lugares más representativos de Praga.",
    back: "Volver a Chequia",
    tag: "GUÍA REGIONAL",
    cards: [
      [
        "Plaza de la Ciudad Vieja",
        "/places/czechia/prague/old-town-square"
      ],
      [
        "Castillo de Praga",
        "/places/czechia/prague/castle"
      ],
      [
        "Teatro Nacional",
        "/places/czechia/prague/national-theatre"
      ],
      [
        "Plaza de Wenceslao",
        "/places/czechia/prague/wenceslas-square"
      ],
      [
        "Puente de Carlos",
        "/places/czechia/prague/charles-bridge"
      ]
    ],
  },
  fr: {
    locale: "fr_FR",
    title: "Prague – quartiers historiques, monuments et récits de la capitale | Europe Explorer",
    description: "Découvrez Prague à travers cinq guides consacrés à la place de la Vieille-Ville, au château, au Théâtre national, à la place Venceslas et au pont Charles.",
    eyebrow: "TCHÉQUIE · PRAGUE",
    kicker: "Une capitale façonnée par mille ans d’histoire",
    hook: "La silhouette de Prague se compose de tours, de coupoles, de ponts et de toits, mais l’histoire profonde de la ville se découvre dans ses quartiers et ses monuments. Des ruelles médiévales de la Vieille Ville au vaste château de Prague et au Théâtre national sur les rives de la Vltava, différentes pages de l’histoire, de l’architecture et de la vie culturelle tchèques se rencontrent.",
    support: "Cette page est le répertoire régional de Prague. Choisissez l’un des guides de destination existants pour découvrir son histoire et les lieux alentour.",
    cta: "Explorer Prague sur la carte",
    discoveryHeading: "Les lieux de Prague à découvrir",
    discoveryIntro: "Choisissez parmi cinq guides consacrés aux lieux les plus emblématiques de Prague.",
    back: "Retour en Tchéquie",
    tag: "GUIDE RÉGIONAL",
    cards: [
      [
        "Place de la Vieille-Ville",
        "/places/czechia/prague/old-town-square"
      ],
      [
        "Château de Prague",
        "/places/czechia/prague/castle"
      ],
      [
        "Théâtre national",
        "/places/czechia/prague/national-theatre"
      ],
      [
        "Place Venceslas",
        "/places/czechia/prague/wenceslas-square"
      ],
      [
        "Pont Charles",
        "/places/czechia/prague/charles-bridge"
      ]
    ],
  },
  it: {
    locale: "it_IT",
    title: "Praga – quartieri storici, monumenti e storie della capitale | Europe Explorer",
    description: "Scopri Praga con cinque guide dedicate alla Piazza della Città Vecchia, al Castello, al Teatro Nazionale, a Piazza San Venceslao e al Ponte Carlo.",
    eyebrow: "CECHIA · PRAGA",
    kicker: "Una capitale plasmata da mille anni di storia",
    hook: "Il profilo di Praga è formato da torri, cupole, ponti e tetti, ma la storia più profonda della città si svela nei suoi quartieri e monumenti. Dai vicoli medievali della Città Vecchia al vasto complesso del Castello di Praga e al Teatro Nazionale sulle rive della Moldava, qui si incontrano diversi capitoli della storia, dell’architettura e della vita culturale ceca.",
    support: "Questa pagina è il punto di accesso regionale a Praga. Scegli una delle guide dedicate alle destinazioni già disponibili e scopri la loro storia e i dintorni.",
    cta: "Esplora Praga sulla mappa",
    discoveryHeading: "Luoghi di Praga da scoprire",
    discoveryIntro: "Scegli tra cinque guide dedicate ad alcuni dei luoghi più rappresentativi di Praga.",
    back: "Torna alla Cechia",
    tag: "GUIDA REGIONALE",
    cards: [
      [
        "Piazza della Città Vecchia",
        "/places/czechia/prague/old-town-square"
      ],
      [
        "Castello di Praga",
        "/places/czechia/prague/castle"
      ],
      [
        "Teatro Nazionale",
        "/places/czechia/prague/national-theatre"
      ],
      [
        "Piazza San Venceslao",
        "/places/czechia/prague/wenceslas-square"
      ],
      [
        "Ponte Carlo",
        "/places/czechia/prague/charles-bridge"
      ]
    ],
  },
  nl: {
    locale: "nl_NL",
    title: "Praag – historische wijken, bezienswaardigheden en verhalen van de hoofdstad | Europe Explorer",
    description: "Ontdek Praag met vijf gidsen over het Oude Stadsplein, de Praagse burcht, het Nationaal Theater, het Wenceslausplein en de Karelsbrug.",
    eyebrow: "TSJECHIË · PRAAG",
    kicker: "Een hoofdstad met duizend jaar aan verhalen",
    hook: "De skyline van Praag bestaat uit torens, koepels, bruggen en daken, maar het diepere verhaal van de stad ontvouwt zich in de afzonderlijke wijken en bezienswaardigheden. Van de middeleeuwse straatjes van de oude binnenstad via het uitgestrekte complex van de Praagse burcht tot het Nationaal Theater aan de Moldau komen hier verschillende hoofdstukken uit de Tsjechische geschiedenis, architectuur en cultuur samen.",
    support: "Deze pagina is de regionale wegwijzer voor Praag. Kies een van de bestaande bestemmingsgidsen en ontdek het eigen verhaal en de bezienswaardigheden in de omgeving.",
    cta: "Ontdek Praag op de kaart",
    discoveryHeading: "Praagse plekken om te ontdekken",
    discoveryIntro: "Kies uit vijf aparte gidsen over enkele van de meest kenmerkende plekken van Praag.",
    back: "Terug naar Tsjechië",
    tag: "REGIONALE GIDS",
    cards: [
      [
        "Oude binnenstad van Praag",
        "/places/czechia/prague/old-town-square"
      ],
      [
        "Praagse burcht",
        "/places/czechia/prague/castle"
      ],
      [
        "Nationaal Theater",
        "/places/czechia/prague/national-theatre"
      ],
      [
        "Wenceslausplein",
        "/places/czechia/prague/wenceslas-square"
      ],
      [
        "Karelsbrug",
        "/places/czechia/prague/charles-bridge"
      ]
    ],
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const region = regionRegistry.regions.find(item => item.id === 'cz-prague')
  if (!region || region.record_status !== 'active' || !['source_implemented', 'published'].includes(region.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristDestination',
      name: NAME,
      alternateName: ['Prague', 'Prag', 'Praga', 'Praha'],
      containedInPlace: { '@type': 'Country', name: 'Czechia' },
      description: t.description,
      url: canonical
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: lang === 'cs' ? 'Česká republika' : ({de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}[lang]), item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: NAME, item: canonical }
      ]
    }
  ]
  const cards = t.cards.map(([name, route]) => '<a class="place-card" href="/' + lang + route + '"><span class="place-name">' + escapeHtml(name) + '</span><span class="place-arrow" aria-hidden="true">↗</span></a>').join('')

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
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:500px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:850px;position:relative;z-index:2}.eyebrow,.kicker,.visual-label{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.kicker{margin-top:27px;color:#9aabb7}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.78;margin:0}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid-lines{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font-size:9px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.discovery{padding:52px clamp(24px,10vw,160px) 76px}.discovery h2{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.discovery-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 28px;max-width:820px}.place-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.place-card{position:relative;display:flex;align-items:center;min-height:50px;padding:11px 38px 11px 15px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none;transition:border-color .15s,transform .15s}.place-card:hover{border-color:#f2a65a;transform:translateY(-2px)}.place-name{font:600 14px Manrope,sans-serif;padding-right:0}.place-description{display:none}.place-arrow{position:absolute;right:14px;top:50%;transform:translateY(-50%);color:#f2a65a;font-size:17px}.parent-link{display:inline-flex;margin-top:30px;color:#f2b36e;text-decoration:none;font-weight:700}.parent-link:hover{text-decoration:underline}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.place-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.art{right:-55px;opacity:.26}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.65}.art{right:-155px;top:52%;opacity:.18}.cta{width:100%;min-width:0}.discovery{padding:38px 23px 52px}.place-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.place-card{min-height:48px;padding:10px 30px 10px 11px}.place-name{font-size:12px}.place-arrow{right:10px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="eyebrow" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(lang === 'cs' ? 'Česká republika' : ({de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}[lang]))}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(t.eyebrow.split(' · ')[1])}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(NAME)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="hook" style="font-size:14px;margin-top:18px;color:#9eafb9">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">50.08° N · 14.42° E</span></div></section>
<section class="discovery" aria-labelledby="discovery-heading"><h2 id="discovery-heading">${escapeHtml(t.discoveryHeading)}</h2><p class="discovery-intro">${escapeHtml(t.discoveryIntro)}</p><div class="place-grid">${cards}</div><a class="parent-link" href="/${lang}/places/czechia">← ${escapeHtml(t.back)}</a></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
