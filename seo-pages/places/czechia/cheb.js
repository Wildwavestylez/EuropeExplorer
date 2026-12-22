import { westBohemiaBreadcrumb, westBohemiaRelated, westBohemiaBreadcrumbSchema } from '../../_lib/west-bohemia-navigation.js'
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/cheb'
const CENTER = { lat: '50.0796', lon: '12.3739', zoom: '16' }
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "lead": "Na západním okraji Čech se setkávají české a německé dějiny. Cheb si dodnes uchoval středověké náměstí se Špalíčkem a nad městem se zvedá románský hrad s Černou věží.",
    "factLabel": "Věděli jste?",
    "fact": "Špalíček tvoří jedenáct domů, jejichž počátky sahají do 13. století. Při obnově města v 50. letech dokonce hrozilo, že budou zbourány.",
    "imageAlt": "Špalíček, jedenáct středověkých kupeckých domů na náměstí Krále Jiřího z Poděbrad v Chebu",
    "title": "Cheb – Středověká tvář českého pohraničí | Europe Explorer",
    "description": "Poznejte Cheb, historické pohraniční město se Špalíčkem, románským hradem a příběhem Albrechta z Valdštejna.",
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
    "lead": "Am westlichen Rand Böhmens begegnen sich tschechische und deutsche Geschichte. Eger hat seinen mittelalterlichen Marktplatz mit dem Špalíček bewahrt; über der Stadt erhebt sich die romanische Burg mit dem Schwarzen Turm.",
    "factLabel": "Wussten Sie schon?",
    "fact": "Der Špalíček besteht aus elf Häusern, deren Ursprünge bis ins 13. Jahrhundert zurückreichen. Während der Stadterneuerung in den 1950er-Jahren drohte dem Ensemble sogar der Abriss.",
    "imageAlt": "Špalíček, elf mittelalterliche Kaufmannshäuser am Georg-von-Podiebrad-Platz in Cheb",
    "title": "Cheb – Mittelalterliches Erbe im böhmischen Grenzland | Europe Explorer",
    "description": "Entdecke Cheb (Eger), die historische Grenzstadt mit dem Špalíček, der romanischen Burg und der Geschichte Wallensteins.",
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
    "lead": "On the western edge of Bohemia, Czech and German histories meet. Cheb has preserved its medieval square and the cluster of houses known as Špalíček, while a Romanesque castle with its Black Tower rises above the town.",
    "factLabel": "Did you know?",
    "fact": "Špalíček consists of eleven houses whose origins reach back to the 13th century. During the town’s redevelopment in the 1950s, the historic complex was even threatened with demolition.",
    "imageAlt": "Špalíček, eleven medieval merchants’ houses on King George of Poděbrady Square in Cheb",
    "title": "Cheb – Medieval character on the Bohemian border | Europe Explorer",
    "description": "Explore Cheb, a historic border town known for Špalíček, its Romanesque castle and its connection to Albrecht von Wallenstein.",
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
    "lead": "En el extremo occidental de Bohemia se encuentran las historias checa y alemana. Cheb conserva su plaza medieval y el conjunto de casas conocido como Špalíček; sobre la ciudad se alza un castillo románico con la Torre Negra.",
    "factLabel": "¿Sabías que…?",
    "fact": "Špalíček está formado por once casas cuyos orígenes se remontan al siglo XIII. Durante la renovación urbana de los años cincuenta, el conjunto histórico llegó a estar amenazado de demolición.",
    "imageAlt": "Špalíček, once casas medievales de mercaderes en la plaza de Jorge de Poděbrady en Cheb",
    "title": "Cheb – Herencia medieval en la frontera de Bohemia | Europe Explorer",
    "description": "Descubre Cheb, ciudad histórica fronteriza con Špalíček, un castillo románico y la historia de Albrecht von Wallenstein.",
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
    "lead": "À l’extrémité occidentale de la Bohême se rencontrent les histoires tchèque et allemande. Cheb a conservé sa place médiévale et le groupe de maisons appelé Špalíček ; au-dessus de la ville se dresse un château roman avec sa Tour noire.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Špalíček est composé de onze maisons dont les origines remontent au XIIIe siècle. Lors de la rénovation urbaine des années 1950, cet ensemble historique a même été menacé de démolition.",
    "imageAlt": "Špalíček, onze maisons médiévales de marchands sur la place Georges-de-Poděbrady à Cheb",
    "title": "Cheb – Héritage médiéval aux confins de la Bohême | Europe Explorer",
    "description": "Découvrez Cheb, ville historique des confins de la Bohême, son Špalíček, son château roman et l’histoire de Wallenstein.",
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
    "lead": "All’estremità occidentale della Boemia si incontrano la storia ceca e quella tedesca. Cheb conserva la sua piazza medievale e il gruppo di case chiamato Špalíček; sopra la città si erge un castello romanico con la Torre Nera.",
    "factLabel": "Lo sapevi?",
    "fact": "Lo Špalíček è formato da undici case le cui origini risalgono al XIII secolo. Durante la riqualificazione urbana degli anni Cinquanta, il complesso storico rischiò persino la demolizione.",
    "imageAlt": "Špalíček, undici case medievali di mercanti nella piazza di Giorgio di Poděbrady a Cheb",
    "title": "Cheb – Atmosfera medievale al confine della Boemia | Europe Explorer",
    "description": "Scopri Cheb, città storica di confine con lo Špalíček, il castello romanico e la storia di Albrecht von Wallenstein.",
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
    "lead": "Aan de westelijke rand van Bohemen komen de Tsjechische en Duitse geschiedenis samen. Cheb heeft zijn middeleeuwse plein met het huizencomplex Špalíček behouden; boven de stad verrijst een romaans kasteel met de Zwarte Toren.",
    "factLabel": "Wist je dat?",
    "fact": "Špalíček bestaat uit elf huizen waarvan de oorsprong teruggaat tot de 13e eeuw. Tijdens de stadsvernieuwing in de jaren vijftig dreigde het historische complex zelfs te worden gesloopt.",
    "imageAlt": "Špalíček, elf middeleeuwse koopmanshuizen aan het Plein van George van Poděbrady in Cheb",
    "title": "Cheb – Middeleeuws erfgoed in het Boheemse grensgebied | Europe Explorer",
    "description": "Ontdek Cheb, een historische grensstad met Špalíček, een romaans kasteel en het verhaal van Albrecht von Wallenstein.",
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
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/%C5%A0pal%C3%AD%C4%8Dek.JPG/1280px-%C5%A0pal%C3%AD%C4%8Dek.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:%C5%A0pal%C3%AD%C4%8Dek.JPG',
  author: 'Ondřej Žváček', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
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
  const relatedHtml = await westBohemiaRelated(lang, 'cz-cheb')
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
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>${westBohemiaBreadcrumbSchema(lang, 'cz-cheb')}
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="crumb">${westBohemiaBreadcrumb(lang, 'cz-cheb')}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Cheb</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.kicker)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${relatedHtml}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
