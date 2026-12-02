import { westBohemiaBreadcrumb, westBohemiaRelated, westBohemiaBreadcrumbSchema } from '../../../_lib/west-bohemia-navigation.js'
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/marianske-lazne'
const CENTER = { lat: '49.9775', lon: '12.7000', zoom: '16' }
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Mariánské Lázně – Kolonády, prameny a lázeňská elegance | Europe Explorer",
    "description": "Mariánské Lázně se rozvinuly kolem minerálních pramenů v harmonii parků, kolonád a lázeňských budov. Spolu s Karlovými Vary a Františkovými Lázněmi…",
    "eyebrow": "ZÁPADNÍ ČECHY · ČESKO",
    "kicker": "Kolonády, prameny a lázeňská elegance",
    "hook": "Mariánské Lázně patří k nejmladším velkým lázeňským městům v Česku, jejich podoba je však výsledkem mimořádně promyšleného plánu. V údolí, kde místní znali minerální prameny už ve středověku, začal na počátku 19. století vznikat nový lázeňský areál. Lékař Johann Josef Nehr podpořil využití zdejších vod a opat Karel Kašpar Reitenberger pomohl prosadit rozvoj města. Zásadní roli sehráli také zahradník Václav Skalník, architekt Jiří Fischer a stavitel Anton Turner: někdejší mokřad proměnili v soustavu parků, pavilonů a kolonád. Právě spojení léčivých pramenů, architektury a kultivované krajiny přivedlo Mariánské Lázně v roce 2021 na seznam UNESCO.",
    "support": "Poznejte známá místa i méně objevené zajímavosti a místní příběhy, které dávají tomuto místu jeho jedinečný charakter.",
    "cta": "Prozkoumat na mapě",
    "back": "Zpět na Europe Explorer",
    "tag": "MAPA OBJEVŮ",
    "tagline": "Místa, příběhy a nečekané objevy"
  },
  "de": {
    "locale": "de_DE",
    "title": "Mariánské Lázně – Kolonnaden, Quellen und Kurort-Eleganz | Europe Explorer",
    "description": "Mariánské Lázně entwickelte sich rund um Mineralquellen, eingebettet in eine harmonische Landschaft aus Parks, Kolonnaden und Kurgebäuden. Zusammen mit…",
    "eyebrow": "WESTBÖHMEN · TSCHECHIEN",
    "kicker": "Kolonnaden, Quellen und Kurort-Eleganz",
    "hook": "Mariánské Lázně zählt zu den jüngeren großen Kurorten Tschechiens, doch seine Gestalt folgt einem bemerkenswert durchdachten Plan. In einem Tal, dessen Mineralquellen bereits im Mittelalter bekannt waren, entstand zu Beginn des 19. Jahrhunderts ein neues Kurbad. Der Arzt Johann Josef Nehr setzte sich für die Nutzung des Wassers ein, und Abt Karel Kašpar Reitenberger förderte die Entwicklung des Ortes. Eine entscheidende Rolle spielten auch der Gärtner Václav Skalník, der Architekt Jiří Fischer und der Baumeister Anton Turner: Sie verwandelten ein einst sumpfiges Tal in eine Landschaft aus Parks, Pavillons und Kolonnaden. Dieses Zusammenspiel von Quellen, Architektur und gestalteter Natur trug dazu bei, dass Mariánské Lázně 2021 in das UNESCO-Welterbe aufgenommen wurde.",
    "support": "Entdecke bekannte Sehenswürdigkeiten ebenso wie weniger bekannte Orte und lokale Geschichten, die diesem Ort seinen besonderen Charakter verleihen.",
    "cta": "Auf der Karte entdecken",
    "back": "Zurück zu Europe Explorer",
    "tag": "ENTDECKUNGSKARTE",
    "tagline": "Orte, Geschichten und unerwartete Entdeckungen"
  },
  "en": {
    "locale": "en_US",
    "title": "Mariánské Lázně – Colonnades, mineral springs and spa elegance | Europe Explorer",
    "description": "Mariánské Lázně developed around mineral springs, among parks, colonnades and elegant spa buildings. Together with Karlovy Vary and Františkovy Lázně,…",
    "eyebrow": "WEST BOHEMIA · CZECHIA",
    "kicker": "Colonnades, mineral springs and spa elegance",
    "hook": "Mariánské Lázně is one of the younger major spa towns in Czechia, yet its appearance reflects an unusually deliberate plan. In a valley where local people had known the mineral springs since the Middle Ages, a new spa settlement began to take shape in the early 19th century. Physician Johann Josef Nehr advocated the use of the waters, while Abbot Karel Kašpar Reitenberger supported the town’s development. The gardener Václav Skalník, architect Jiří Fischer and builder Anton Turner helped transform what had been marshland into a carefully composed landscape of parks, pavilions and colonnades. This close relationship between mineral springs, architecture and designed nature is central to the town’s inclusion in the UNESCO World Heritage property in 2021.",
    "support": "Explore celebrated landmarks alongside lesser-known places and local stories that reveal the destination’s distinctive character.",
    "cta": "Explore on the map",
    "back": "Back to Europe Explorer",
    "tag": "DISCOVERY MAP",
    "tagline": "Places, stories and unexpected discoveries"
  },
  "es": {
    "locale": "es_ES",
    "title": "Mariánské Lázně – Columnatas, manantiales y elegancia termal | Europe Explorer",
    "description": "Mariánské Lázně se desarrolló alrededor de manantiales minerales, entre parques, columnatas y elegantes edificios termales. Junto con Karlovy Vary y…",
    "eyebrow": "BOHEMIA OCCIDENTAL · CHEQUIA",
    "kicker": "Columnatas, manantiales y elegancia termal",
    "hook": "Mariánské Lázně es una de las grandes ciudades balneario más jóvenes de Chequia, aunque su trazado responde a un proyecto extraordinariamente cuidado. En un valle donde los habitantes conocían los manantiales minerales desde la Edad Media, a comienzos del siglo XIX empezó a tomar forma un nuevo centro termal. El médico Johann Josef Nehr defendió el aprovechamiento de sus aguas y el abad Karel Kašpar Reitenberger impulsó el desarrollo del lugar. El jardinero Václav Skalník, el arquitecto Jiří Fischer y el constructor Anton Turner transformaron antiguos terrenos pantanosos en un paisaje ordenado de parques, pabellones y columnatas. La unión de manantiales, arquitectura y naturaleza diseñada explica buena parte de su inclusión en el conjunto del Patrimonio Mundial de la UNESCO en 2021.",
    "support": "Descubre monumentos conocidos, rincones menos visitados e historias locales que revelan el carácter propio de este destino.",
    "cta": "Explorar en el mapa",
    "back": "Volver a Europe Explorer",
    "tag": "MAPA DE DESCUBRIMIENTOS",
    "tagline": "Lugares, historias y descubrimientos inesperados"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Mariánské Lázně – Colonnades, sources et élégance thermale | Europe Explorer",
    "description": "Mariánské Lázně s’est développée autour de sources minérales, au milieu de parcs, de colonnades et d’élégants édifices thermaux. Avec Karlovy Vary et…",
    "eyebrow": "BOHÊME OCCIDENTALE · TCHÉQUIE",
    "kicker": "Colonnades, sources et élégance thermale",
    "hook": "Mariánské Lázně compte parmi les grandes villes thermales les plus récentes de Tchéquie, mais son paysage urbain est le fruit d’un projet particulièrement réfléchi. Dans une vallée où les habitants connaissaient les sources minérales depuis le Moyen Âge, une nouvelle station thermale prit forme au début du XIXe siècle. Le médecin Johann Josef Nehr défendit l’usage de ces eaux et l’abbé Karel Kašpar Reitenberger soutint le développement de la ville. Le jardinier Václav Skalník, l’architecte Jiří Fischer et le constructeur Anton Turner transformèrent d’anciens terrains marécageux en un ensemble de parcs, pavillons et colonnades. Cette alliance entre sources, architecture et paysage aménagé explique en grande partie l’inscription de la ville au patrimoine mondial de l’UNESCO en 2021.",
    "support": "Découvrez les monuments célèbres, des lieux moins connus et les histoires locales qui donnent à cette destination son caractère singulier.",
    "cta": "Explorer sur la carte",
    "back": "Retour à Europe Explorer",
    "tag": "CARTE DES DÉCOUVERTES",
    "tagline": "Lieux, histoires et découvertes inattendues"
  },
  "it": {
    "locale": "it_IT",
    "title": "Mariánské Lázně – Colonnati, sorgenti ed eleganza termale | Europe Explorer",
    "description": "Mariánské Lázně si è sviluppata attorno alle sorgenti minerali, tra parchi, colonnati ed eleganti edifici termali. Insieme a Karlovy Vary e Františkovy…",
    "eyebrow": "BOEMIA OCCIDENTALE · CECHIA",
    "kicker": "Colonnati, sorgenti ed eleganza termale",
    "hook": "Mariánské Lázně è una delle grandi città termali più giovani della Cechia, ma il suo aspetto nasce da un progetto urbanistico particolarmente attento. In una valle dove le sorgenti minerali erano note agli abitanti già nel Medioevo, all’inizio del XIX secolo prese forma un nuovo centro termale. Il medico Johann Josef Nehr sostenne l’utilizzo delle acque e l’abate Karel Kašpar Reitenberger favorì lo sviluppo della località. Il giardiniere Václav Skalník, l’architetto Jiří Fischer e il costruttore Anton Turner trasformarono un’area un tempo paludosa in un paesaggio ordinato di parchi, padiglioni e colonnati. Il legame tra sorgenti, architettura e natura progettata è uno dei motivi dell’iscrizione della città nel Patrimonio mondiale UNESCO nel 2021.",
    "support": "Scopri i monumenti più noti, angoli meno conosciuti e storie locali che rivelano il carattere unico di questa destinazione.",
    "cta": "Esplora sulla mappa",
    "back": "Torna a Europe Explorer",
    "tag": "MAPPA DELLE SCOPERTE",
    "tagline": "Luoghi, storie e scoperte inaspettate"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Mariánské Lázně – Colonnades, bronnen en kuuroordallure | Europe Explorer",
    "description": "Mariánské Lázně ontwikkelde zich rond mineraalbronnen, te midden van parken, colonnades en elegante kuurgebouwen. Samen met Karlovy Vary en Františkovy…",
    "eyebrow": "WEST-BOHEMEN · TSJECHIË",
    "kicker": "Colonnades, bronnen en kuuroordallure",
    "hook": "Mariánské Lázně is een van de jongere grote kuuroorden van Tsjechië, maar de aanleg ervan getuigt van een opvallend doordacht plan. In een vallei waar de mineraalbronnen al sinds de middeleeuwen bekend waren, ontstond aan het begin van de 19e eeuw een nieuwe kuurplaats. Arts Johann Josef Nehr pleitte voor het gebruik van het bronwater en abt Karel Kašpar Reitenberger stimuleerde de ontwikkeling. Tuinarchitect Václav Skalník, architect Jiří Fischer en bouwmeester Anton Turner veranderden het vroegere moerasgebied in een zorgvuldig ontworpen landschap van parken, paviljoens en colonnades. De samenhang tussen bronnen, architectuur en aangelegd groen vormt een belangrijk onderdeel van de UNESCO-erkenning in 2021.",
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
  const jsonLd = { '@context': 'https://schema.org', '@type': 'City', name: 'Mariánské Lázně', alternateName: ["Marienbad"], containedInPlace: { '@type': 'AdministrativeArea', name: 'Karlovy Vary Region' }, description: t.description, url: canonical }
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>${westBohemiaBreadcrumbSchema(lang, 'cz-marianske-lazne')}
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:510px;padding:clamp(58px,9vw,112px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:790px;position:relative;z-index:2}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66;transition:color .2s,border-color .2s}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.kicker{margin-top:29px;color:#9aabb7}.hero-action{margin-top:24px}.hero-action .cta{width:auto;min-width:230px;max-width:100%}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:750px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.map-support{max-width:720px;color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:28px;display:flex;justify-content:flex-start}.hero-action .cta{min-width:230px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font-size:9px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.recommendations{padding:0 clamp(24px,10vw,160px) 76px}.recommendations h2{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.recommendations-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 28px;max-width:820px}.recommendation-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.recommendation{display:flex;flex-direction:column;justify-content:space-between;min-height:112px;padding:19px 18px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none;transition:border-color .15s,transform .15s}.recommendation:hover{border-color:#f2a65a;transform:translateY(-2px)}.recommendation-name{font:600 15px Manrope,sans-serif}.recommendation-meta{margin-top:16px;color:#9aabb7;font:10px 'DM Mono',monospace}.recommendation-meta span{color:#f2a65a}@media(max-width:850px){.recommendation-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:520px){.recommendations{padding:0 23px 52px}.recommendation-grid{grid-template-columns:1fr}}\n.explore{padding:52px clamp(24px,10vw,160px) 68px;display:grid;grid-template-columns:minmax(0,1.2fr) minmax(260px,.8fr);gap:50px;align-items:center}.explore h2{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.explore p{font-size:15px;line-height:1.8;color:#aab7c0;margin:0;max-width:720px}.action{display:flex;justify-content:flex-end}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.art{right:-55px;opacity:.28}.hero{min-height:450px}.explore{grid-template-columns:1fr;gap:26px}.action{justify-content:flex-start}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:65px 23px 58px}.hero h1{letter-spacing:-1.8px}.art{right:-155px;top:52%;opacity:.2}.explore{padding:38px 23px 52px}.cta{width:100%}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy">${westBohemiaBreadcrumb(lang, 'cz-marianske-lazne')}<div class="kicker">${escapeHtml(t.kicker)}</div><h1>Mariánské Lázně</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="map-support">${escapeHtml(MAP_SUPPORT[lang])}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">${CENTER.lat}° N · ${CENTER.lon}° E</span></div></section>
${westBohemiaRelated(lang, 'cz-marianske-lazne')}</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
