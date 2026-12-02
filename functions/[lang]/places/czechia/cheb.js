import { westBohemiaBreadcrumb, westBohemiaRelated, westBohemiaBreadcrumbSchema } from '../../../_lib/west-bohemia-navigation.js'
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/cheb'
const CENTER = { lat: '50.0796', lon: '12.3739', zoom: '16' }
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Cheb – Středověká tvář českého pohraničí | Europe Explorer",
    "description": "Cheb patří k historicky nejvýznamnějším městům západních Čech. Jeho symbolem je Špalíček – soubor jedenácti středověkých kupeckých domů – a nad centrem…",
    "eyebrow": "ZÁPADNÍ ČECHY · ČESKO",
    "kicker": "Středověká tvář českého pohraničí",
    "hook": "Cheb není jen malebné město na samém západě Čech. Jeho poloha na historické hranici českých zemí a říše z něj po staletí dělala místo, kde se střetávaly politické zájmy, obchod i různé kulturní vlivy. Už za Fridricha Barbarossy zde vznikla významná císařská falc a středověké centrum si dodnes uchovalo mimořádně osobitou podobu. Na náměstí Krále Jiřího přitahuje pozornost Špalíček – soubor jedenácti kupeckých domů sevřených do úzkého bloku. Nad městem stojí románský hrad s Černou věží. Cheb se zapsal také do evropských dějin roku 1634, kdy zde byl zavražděn Albrecht z Valdštejna.",
    "support": "Poznejte známá místa i méně objevené zajímavosti a místní příběhy, které dávají tomuto místu jeho jedinečný charakter.",
    "cta": "Prozkoumat na mapě",
    "back": "Zpět na Europe Explorer",
    "tag": "MAPA OBJEVŮ",
    "tagline": "Místa, příběhy a nečekané objevy"
  },
  "de": {
    "locale": "de_DE",
    "title": "Cheb – Mittelalterliches Erbe im böhmischen Grenzland | Europe Explorer",
    "description": "Cheb zählt zu den geschichtsträchtigsten Städten Westböhmens. Sein Wahrzeichen ist der Špalíček, eine Gruppe aus elf mittelalterlichen…",
    "eyebrow": "WESTBÖHMEN · TSCHECHIEN",
    "kicker": "Mittelalterliches Erbe im böhmischen Grenzland",
    "hook": "Cheb ist weit mehr als eine malerische Stadt am westlichen Rand Böhmens. Seine Lage an der historischen Grenze zwischen den böhmischen Ländern und dem Reich machte ihn über Jahrhunderte zu einem Ort, an dem politische Interessen, Handel und unterschiedliche kulturelle Einflüsse aufeinandertrafen. Unter Friedrich Barbarossa entstand hier eine bedeutende Kaiserpfalz; die Altstadt bewahrt bis heute einen unverwechselbaren mittelalterlichen Charakter. Am Georg-von-Podiebrad-Platz fällt besonders der Špalíček auf – elf Kaufmannshäuser, die sich zu einem engen Häuserblock zusammenschließen. Über der Stadt erhebt sich die romanische Burg mit dem Schwarzen Turm. Auch ein dramatisches Kapitel europäischer Geschichte ist mit Cheb verbunden: 1634 wurde hier Albrecht von Wallenstein ermordet.",
    "support": "Entdecke bekannte Sehenswürdigkeiten ebenso wie weniger bekannte Orte und lokale Geschichten, die diesem Ort seinen besonderen Charakter verleihen.",
    "cta": "Auf der Karte entdecken",
    "back": "Zurück zu Europe Explorer",
    "tag": "ENTDECKUNGSKARTE",
    "tagline": "Orte, Geschichten und unerwartete Entdeckungen"
  },
  "en": {
    "locale": "en_US",
    "title": "Cheb – Medieval character on the Bohemian border | Europe Explorer",
    "description": "Cheb is one of the most historically significant towns in western Bohemia. Its emblem is Špalíček, a group of eleven medieval merchants’ houses, while…",
    "eyebrow": "WEST BOHEMIA · CZECHIA",
    "kicker": "Medieval character on the Bohemian border",
    "hook": "Cheb is more than a picturesque town on the western edge of Bohemia. Its position on the historic frontier between the Bohemian lands and the Empire made it a place where political interests, trade and cultural influences met for centuries. Under Frederick Barbarossa, an important imperial palace was established here, and the old town still preserves a distinctive medieval character. On King George of Poděbrady Square, the Špalíček stands out: eleven merchants’ houses pressed into a remarkably narrow block. Above the town rises the Romanesque castle with its Black Tower. Cheb also witnessed a dramatic episode in European history: Albrecht von Wallenstein was assassinated here in 1634.",
    "support": "Explore celebrated landmarks alongside lesser-known places and local stories that reveal the destination’s distinctive character.",
    "cta": "Explore on the map",
    "back": "Back to Europe Explorer",
    "tag": "DISCOVERY MAP",
    "tagline": "Places, stories and unexpected discoveries"
  },
  "es": {
    "locale": "es_ES",
    "title": "Cheb – Herencia medieval en la frontera de Bohemia | Europe Explorer",
    "description": "Cheb es una de las ciudades de mayor importancia histórica de Bohemia occidental. Su símbolo es Špalíček, un conjunto de once casas medievales de…",
    "eyebrow": "BOHEMIA OCCIDENTAL · CHEQUIA",
    "kicker": "Herencia medieval en la frontera de Bohemia",
    "hook": "Cheb es mucho más que una pintoresca ciudad en el extremo occidental de Bohemia. Su posición en la antigua frontera entre las tierras bohemias y el Imperio la convirtió durante siglos en un lugar de encuentro de intereses políticos, comercio e influencias culturales. En tiempos de Federico Barbarroja se estableció aquí una importante residencia imperial, y el casco antiguo conserva todavía un carácter medieval muy singular. En la plaza de Jorge de Poděbrady destaca Špalíček: once casas de mercaderes agrupadas en un bloque extraordinariamente estrecho. Sobre la ciudad se alza el castillo románico con su Torre Negra. Cheb fue también escenario de un episodio dramático de la historia europea: Albrecht von Wallenstein fue asesinado aquí en 1634.",
    "support": "Descubre monumentos conocidos, rincones menos visitados e historias locales que revelan el carácter propio de este destino.",
    "cta": "Explorar en el mapa",
    "back": "Volver a Europe Explorer",
    "tag": "MAPA DE DESCUBRIMIENTOS",
    "tagline": "Lugares, historias y descubrimientos inesperados"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Cheb – Héritage médiéval aux confins de la Bohême | Europe Explorer",
    "description": "Cheb compte parmi les villes les plus chargées d’histoire de Bohême occidentale. Son emblème est le Špalíček, un ensemble de onze maisons médiévales de…",
    "eyebrow": "BOHÊME OCCIDENTALE · TCHÉQUIE",
    "kicker": "Héritage médiéval aux confins de la Bohême",
    "hook": "Cheb est bien plus qu’une jolie ville située à l’extrême ouest de la Bohême. Sa position sur l’ancienne frontière entre les terres de Bohême et l’Empire en fit pendant des siècles un lieu de rencontre entre intérêts politiques, commerce et influences culturelles. Sous Frédéric Barberousse, une importante résidence impériale y fut établie, tandis que la vieille ville conserve encore une identité médiévale singulière. Sur la place Georges-de-Poděbrady, le Špalíček attire le regard : onze maisons de marchands réunies dans un îlot étonnamment étroit. Le château roman et sa Tour noire dominent la ville. Cheb fut également le théâtre d’un épisode dramatique de l’histoire européenne : Albrecht von Wallenstein y fut assassiné en 1634.",
    "support": "Découvrez les monuments célèbres, des lieux moins connus et les histoires locales qui donnent à cette destination son caractère singulier.",
    "cta": "Explorer sur la carte",
    "back": "Retour à Europe Explorer",
    "tag": "CARTE DES DÉCOUVERTES",
    "tagline": "Lieux, histoires et découvertes inattendues"
  },
  "it": {
    "locale": "it_IT",
    "title": "Cheb – Atmosfera medievale al confine della Boemia | Europe Explorer",
    "description": "Cheb è una delle città storicamente più importanti della Boemia occidentale. Il suo simbolo è lo Špalíček, un gruppo di undici case medievali di…",
    "eyebrow": "BOEMIA OCCIDENTALE · CECHIA",
    "kicker": "Atmosfera medievale al confine della Boemia",
    "hook": "Cheb è molto più di una pittoresca città all’estremo ovest della Boemia. La sua posizione sull’antico confine tra le terre boeme e l’Impero la rese per secoli un punto d’incontro di interessi politici, commerci e influenze culturali. Ai tempi di Federico Barbarossa vi fu costruita un’importante residenza imperiale, mentre il centro storico conserva ancora un carattere medievale inconfondibile. Nella piazza dedicata a Giorgio di Poděbrady spicca lo Špalíček: undici case di mercanti raccolte in un isolato insolitamente stretto. Sopra la città si erge il castello romanico con la Torre Nera. Cheb fu anche teatro di un episodio drammatico della storia europea: Albrecht von Wallenstein venne assassinato qui nel 1634.",
    "support": "Scopri i monumenti più noti, angoli meno conosciuti e storie locali che rivelano il carattere unico di questa destinazione.",
    "cta": "Esplora sulla mappa",
    "back": "Torna a Europe Explorer",
    "tag": "MAPPA DELLE SCOPERTE",
    "tagline": "Luoghi, storie e scoperte inaspettate"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Cheb – Middeleeuws erfgoed in het Boheemse grensgebied | Europe Explorer",
    "description": "Cheb behoort tot de historisch belangrijkste steden van West-Bohemen. Het symbool is Špalíček, een groep van elf middeleeuwse koopmanshuizen; boven het…",
    "eyebrow": "WEST-BOHEMEN · TSJECHIË",
    "kicker": "Middeleeuws erfgoed in het Boheemse grensgebied",
    "hook": "Cheb is veel meer dan een schilderachtig stadje aan de westelijke rand van Bohemen. Door zijn ligging aan de historische grens tussen de Boheemse landen en het Rijk kwamen hier eeuwenlang politieke belangen, handel en culturele invloeden samen. Onder Frederik Barbarossa verrees hier een belangrijke keizerlijke palts; de oude stad heeft nog altijd een uitgesproken middeleeuws karakter. Op het plein van koning George van Poděbrady trekt Špalíček de aandacht: elf koopmanshuizen die dicht op elkaar een opvallend smal bouwblok vormen. Boven de stad staat het romaanse kasteel met de Zwarte Toren. Cheb was ook het toneel van een dramatische episode uit de Europese geschiedenis: Albrecht von Wallenstein werd hier in 1634 vermoord.",
    "support": "Ontdek bekende bezienswaardigheden, minder bekende plekken en lokale verhalen die deze bestemming haar bijzondere karakter geven.",
    "cta": "Verken op de kaart",
    "back": "Terug naar Europe Explorer",
    "tag": "ONTDEKKINGSKAART",
    "tagline": "Plekken, verhalen en onverwachte ontdekkingen"
  }
}
const SUPPORTED = Object.keys(LANGS)

const MAP_SUPPORT = {
  "cs": "Zajímavosti z města i okolí na mapě Europe Exploreru průběžně doplňujeme.",
  "de": "Die Einträge zu Stadt und Umgebung in der Europe-Explorer-Karte werden nach und nach ergänzt.",
  "en": "We are gradually adding more places of interest from the town and its surroundings to the Europe Explorer map.",
  "es": "Estamos incorporando progresivamente al mapa de Europe Explorer más lugares de interés de la ciudad y sus alrededores.",
  "fr": "Nous enrichissons progressivement la carte Europe Explorer avec de nouveaux lieux d’intérêt de la ville et de ses environs.",
  "it": "Stiamo arricchendo progressivamente la mappa Europe Explorer con nuovi luoghi d’interesse della città e dei dintorni.",
  "nl": "We voegen geleidelijk meer bezienswaardigheden uit de stad en omgeving toe aan de Europe Explorer-kaart."
}


function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const eyebrowParts = t.eyebrow.split(' · ')
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = { '@context': 'https://schema.org', '@type': 'City', name: 'Cheb', alternateName: ["Eger"], containedInPlace: { '@type': 'AdministrativeArea', name: 'Karlovy Vary Region' }, description: t.description, url: canonical }
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>${westBohemiaBreadcrumbSchema(lang, 'cz-cheb')}
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:510px;padding:clamp(58px,9vw,112px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:790px;position:relative;z-index:2}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66;transition:color .2s,border-color .2s}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.kicker{margin-top:29px;color:#9aabb7}.hero-action{margin-top:24px}.hero-action .cta{width:auto;min-width:230px;max-width:100%}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:750px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.map-support{max-width:720px;color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:28px;display:flex;justify-content:flex-start}.hero-action .cta{min-width:230px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font-size:9px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.recommendations{padding:0 clamp(24px,10vw,160px) 76px}.recommendations h2{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.recommendations-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 28px;max-width:820px}.recommendation-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.recommendation{display:flex;flex-direction:column;justify-content:space-between;min-height:112px;padding:19px 18px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none;transition:border-color .15s,transform .15s}.recommendation:hover{border-color:#f2a65a;transform:translateY(-2px)}.recommendation-name{font:600 15px Manrope,sans-serif}.recommendation-meta{margin-top:16px;color:#9aabb7;font:10px 'DM Mono',monospace}.recommendation-meta span{color:#f2a65a}@media(max-width:850px){.recommendation-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:520px){.recommendations{padding:0 23px 52px}.recommendation-grid{grid-template-columns:1fr}}\n.explore{padding:52px clamp(24px,10vw,160px) 68px;display:grid;grid-template-columns:minmax(0,1.2fr) minmax(260px,.8fr);gap:50px;align-items:center}.explore h2{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.explore p{font-size:15px;line-height:1.8;color:#aab7c0;margin:0;max-width:720px}.action{display:flex;justify-content:flex-end}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.art{right:-55px;opacity:.28}.hero{min-height:450px}.explore{grid-template-columns:1fr;gap:26px}.action{justify-content:flex-start}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:65px 23px 58px}.hero h1{letter-spacing:-1.8px}.art{right:-155px;top:52%;opacity:.2}.explore{padding:38px 23px 52px}.cta{width:100%}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy">${westBohemiaBreadcrumb(lang, 'cz-cheb')}<div class="kicker">${escapeHtml(t.kicker)}</div><h1>Cheb</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="map-support">${escapeHtml(MAP_SUPPORT[lang])}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">${CENTER.lat}° N · ${CENTER.lon}° E</span></div></section>
${westBohemiaRelated(lang, 'cz-cheb')}</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
