import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/italy/modica'
const CENTER = { lat: '36.8627', lon: '14.7604', zoom: '16' }
const LANGS = {
  "cs": {
    "locale": "cs_IT",
    "title": "Modica – sicilské baroko, UNESCO a slavná čokoláda | Europe Explorer",
    "description": "Poznejte Modicu na Sicílii: monumentální katedrálu sv. Jiří, historické uličky Val di Noto a tradiční čokoládu zpracovanou za studena.",
    "eyebrow": "ITÁLIE · SICÍLIE",
    "kicker": "Modica – město, kde se barokní schodiště potkávají s čokoládovou tradicí",
    "lead": "V údolích jihovýchodní Sicílie se Modica skládá z horního a dolního města, jejichž domy stoupají po svazích a uličky se proplétají mezi skalami. Barokní kostely i čokoláda dávají tomuto členitému městu osobitou tvář.",
    "storyTitle": "Město vystavěné z kamene, schodišť a příběhů",
    "hook": "Modica leží v členitém údolí Hyblejských vrchů, kde se domy vrství po svazích a historické ulice tvoří síť schodišť, průchodů a malých náměstí. Po zemětřesení roku 1693 byla jihovýchodní Sicílie obnovena v pozdně barokním stylu; Modica se spolu s dalšími městy Val di Noto dostala roku 2002 na seznam UNESCO. Nad horním městem se tyčí katedrála sv. Jiří, jejíž monumentální průčelí a schodiště tvoří výraznou scenérii sicilského baroka. V dolní části vede Corso Umberto kolem kostela sv. Petra a paláců. Modica je známá také čokoládou vyráběnou tradičním způsobem za nízkých teplot, který zachovává její zrnitou strukturu. Architektura, historie a místní chuť tu vytvářejí osobitý sicilský celek, plný živých uliček a výhledů.",
    "factLabel": "Věděli jste?",
    "fact": "Modica je jedním z osmi měst zahrnutých do památky UNESCO Pozdně barokní města Val di Noto, zapsané roku 2002.",
    "support": "Na mapě Europe Exploreru prozkoumejte katedrálu sv. Jiří, historické uličky, památky i další místa v okolí Modicy.",
    "cta": "Prozkoumat město na mapě",
    "back": "Zpět na Europe Explorer",
    "tag": "MAPA OBJEVŮ",
    "tagline": "Místa, příběhy a nečekané objevy",
    "imageAlt": "Barokní katedrála svatého Jiří v Modice s monumentálním schodištěm"
  },
  "de": {
    "locale": "de_IT",
    "title": "Modica – sizilianischer Barock, UNESCO und berühmte Schokolade | Europe Explorer",
    "description": "Entdecken Sie Modica auf Sizilien: den Dom San Giorgio, historische Gassen im Val di Noto und traditionell kalt verarbeitete Schokolade.",
    "eyebrow": "ITALIEN · SIZILIEN",
    "kicker": "Modica – Barocktreppen und eine besondere Schokoladentradition",
    "lead": "Im Südosten Siziliens besteht Modica aus Ober- und Unterstadt, deren Häuser die Hänge hinaufklettern und deren Gassen sich zwischen Felsen verzweigen. Barockkirchen und Schokolade prägen den eigenständigen Charakter der Stadt.",
    "storyTitle": "Eine Stadt aus Stein, Treppen und Geschichten",
    "hook": "Modica liegt in einem zerklüfteten Tal der Hybläischen Berge. Häuser staffeln sich an den Hängen, historische Straßen bilden ein Netz aus Treppen, Durchgängen und kleinen Plätzen. Nach dem Erdbeben von 1693 wurde Südostsizilien im spätbarocken Stil wiederaufgebaut. Modica und weitere Städte des Val di Noto gehören seit 2002 zum UNESCO-Welterbe. Über der Oberstadt erhebt sich der Dom San Giorgio: Seine monumentale Fassade und Freitreppe bilden eine eindrucksvolle Kulisse des sizilianischen Barock. In der Unterstadt führt der Corso Umberto an der Kirche San Pietro und Palästen vorbei. Modica ist außerdem für Schokolade bekannt, die nach traditioneller Methode bei niedrigen Temperaturen verarbeitet wird und ihre körnige Textur bewahrt. Geschichte und Geschmack prägen das Stadtbild.",
    "factLabel": "Schon gewusst?",
    "fact": "Modica gehört zu den acht Städten des UNESCO-Welterbes Spätbarocke Städte des Val di Noto, das 2002 aufgenommen wurde.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den Dom San Giorgio, historische Gassen, Sehenswürdigkeiten und weitere Orte rund um Modica.",
    "cta": "Stadt auf der Karte erkunden",
    "back": "Zurück zu Europe Explorer",
    "tag": "ENTDECKUNGSKARTE",
    "tagline": "Orte, Geschichten und unerwartete Entdeckungen",
    "imageAlt": "Barocke Kathedrale San Giorgio in Modica mit monumentaler Freitreppe"
  },
  "en": {
    "locale": "en_IT",
    "title": "Modica – Sicilian Baroque, UNESCO heritage and famous chocolate | Europe Explorer",
    "description": "Discover Modica in Sicily: the Cathedral of San Giorgio, historic Val di Noto lanes and traditional cold-processed chocolate.",
    "eyebrow": "ITALY · SICILY",
    "kicker": "Modica – where Baroque stairways meet a distinctive chocolate tradition",
    "lead": "In southeastern Sicily, Modica unfolds as an upper and lower town, with houses climbing the slopes and lanes threading between rocky ridges. Baroque churches and its celebrated chocolate give this layered town a character of its own.",
    "storyTitle": "A town shaped by stone, stairways and stories",
    "hook": "Modica occupies a rugged valley in the Hyblaean Mountains, where houses rise in tiers and historic streets form a maze of stairways, passages and small squares. After the earthquake of 1693, much of southeastern Sicily was rebuilt in the Late Baroque style. Modica and other towns of the Val di Noto joined the UNESCO World Heritage List in 2002. Above the upper town stands the Cathedral of San Giorgio, whose monumental façade and staircase create a memorable Baroque scene. Down in Modica Bassa, Corso Umberto passes the Church of San Pietro and historic palaces. Modica is renowned for chocolate made through a traditional low-temperature process, preserving its distinctive grainy texture. Architecture, history and a singular taste come together in a lively Sicilian setting.",
    "factLabel": "Did you know?",
    "fact": "Modica is one of the eight towns included in the UNESCO World Heritage site Late Baroque Towns of the Val di Noto, inscribed in 2002.",
    "support": "Explore the Cathedral of San Giorgio, historic lanes, landmarks and nearby places around Modica on the Europe Explorer map.",
    "cta": "Explore the town on the map",
    "back": "Back to Europe Explorer",
    "tag": "DISCOVERY MAP",
    "tagline": "Places, stories and unexpected discoveries",
    "imageAlt": "Baroque Cathedral of San Giorgio in Modica with its monumental staircase"
  },
  "es": {
    "locale": "es_IT",
    "title": "Modica – barroco siciliano, UNESCO y su célebre chocolate | Europe Explorer",
    "description": "Descubre Modica, en Sicilia: la catedral de San Giorgio, las calles históricas del Val di Noto y el chocolate tradicional elaborado en frío.",
    "eyebrow": "ITALIA · SICILIA",
    "kicker": "Modica – escalinatas barrocas y una singular tradición chocolatera",
    "lead": "En el sureste de Sicilia, Modica se divide en ciudad alta y baja, con casas que trepan por las laderas y callejuelas que serpentean entre las rocas. Sus iglesias barrocas y su famoso chocolate le dan una personalidad propia.",
    "storyTitle": "Una ciudad de piedra, escalinatas e historias",
    "hook": "Modica ocupa un valle escarpado de los montes Hibleos, donde las casas se escalonan por las laderas y las calles forman un laberinto de escaleras, pasajes y pequeñas plazas. Tras el terremoto de 1693, gran parte del sureste de Sicilia se reconstruyó en estilo barroco tardío. Modica y otras ciudades del Val di Noto fueron inscritas en el Patrimonio Mundial de la UNESCO en 2002. Sobre la ciudad alta se alza la catedral de San Giorgio, cuya fachada y escalinata crean una escena barroca impresionante. En la parte baja, Corso Umberto pasa junto a la iglesia de San Pietro y palacios. Modica es célebre por un chocolate elaborado a baja temperatura, que conserva su característica textura granulada. Arquitectura, historia y sabor se reúnen en una ciudad siciliana llena de vida.",
    "factLabel": "¿Sabías que…?",
    "fact": "Modica es una de las ocho ciudades incluidas en el sitio UNESCO Ciudades del barroco tardío del Val di Noto, inscrito en 2002.",
    "support": "Explora en el mapa de Europe Explorer la catedral de San Giorgio, las calles históricas, los monumentos y otros lugares cercanos a Modica.",
    "cta": "Explorar la ciudad en el mapa",
    "back": "Volver a Europe Explorer",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "tagline": "Lugares, historias y descubrimientos inesperados",
    "imageAlt": "Catedral barroca de San Giorgio en Modica con su monumental escalinata"
  },
  "fr": {
    "locale": "fr_IT",
    "title": "Modica – baroque sicilien, UNESCO et célèbre chocolat | Europe Explorer",
    "description": "Découvrez Modica en Sicile : la cathédrale San Giorgio, les ruelles historiques du Val di Noto et le chocolat traditionnel travaillé à froid.",
    "eyebrow": "ITALIE · SICILE",
    "kicker": "Modica – escaliers baroques et tradition chocolatée singulière",
    "lead": "Dans le sud-est de la Sicile, Modica se déploie entre ville haute et ville basse, avec des maisons qui grimpent sur les pentes et des ruelles qui serpentent entre les rochers. Églises baroques et chocolat renommé lui donnent une identité bien à elle.",
    "storyTitle": "Une ville de pierre, d’escaliers et d’histoires",
    "hook": "Modica occupe une vallée escarpée des monts Hybléens, où les maisons s’étagent sur les versants et les rues forment un labyrinthe d’escaliers, de passages et de petites places. Après le séisme de 1693, le sud-est sicilien fut largement reconstruit dans le style baroque tardif. Modica et plusieurs villes du Val di Noto ont rejoint le patrimoine mondial de l’UNESCO en 2002. Au-dessus de la ville haute se dresse la cathédrale San Giorgio, dont la façade et le grand escalier composent un décor baroque saisissant. Dans la ville basse, le Corso Umberto longe l’église San Pietro et des palais. Modica est aussi célèbre pour son chocolat élaboré à basse température, qui conserve sa texture granuleuse. Architecture, histoire et saveur se réunissent dans une ville sicilienne vivante.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Modica fait partie des huit villes inscrites au patrimoine mondial UNESCO des Villes du baroque tardif du Val di Noto depuis 2002.",
    "support": "Explorez sur la carte Europe Explorer la cathédrale San Giorgio, les ruelles historiques, les monuments et les environs de Modica.",
    "cta": "Explorer la ville sur la carte",
    "back": "Retour à Europe Explorer",
    "tag": "CARTE DE DÉCOUVERTE",
    "tagline": "Lieux, histoires et découvertes inattendues",
    "imageAlt": "Cathédrale baroque San Giorgio à Modica et son escalier monumental"
  },
  "it": {
    "locale": "it_IT",
    "title": "Modica – barocco siciliano, UNESCO e la celebre cioccolata | Europe Explorer",
    "description": "Scopri Modica in Sicilia: il Duomo di San Giorgio, le vie storiche del Val di Noto e il cioccolato tradizionale lavorato a freddo.",
    "eyebrow": "ITALIA · SICILIA",
    "kicker": "Modica – scalinate barocche e una particolare tradizione del cioccolato",
    "lead": "Nelle valli della Sicilia sud-orientale, Modica si divide tra città alta e bassa, con case che salgono lungo i pendii e vicoli che si insinuano tra le rocce. Chiese barocche e cioccolato famoso le danno un carattere inconfondibile.",
    "storyTitle": "Una città di pietra, scale e storie",
    "hook": "Modica si trova in una valle accidentata dei monti Iblei, dove le case si dispongono a gradoni e le strade storiche diventano un intreccio di scale, passaggi e piccole piazze. Dopo il terremoto del 1693, la Sicilia sud-orientale fu ricostruita in stile tardo barocco. Modica e altre città del Val di Noto sono entrate nel Patrimonio Mondiale UNESCO nel 2002. Sopra la città alta si innalza il Duomo di San Giorgio, la cui facciata e scalinata formano una scenografia barocca suggestiva. Nella parte bassa, Corso Umberto passa accanto alla chiesa di San Pietro e a palazzi storici. Modica è famosa anche per il cioccolato prodotto a bassa temperatura, che ne conserva la consistenza granulosa. Architettura, storia e sapori si uniscono in un vivace scenario siciliano.",
    "factLabel": "Lo sapevi?",
    "fact": "Modica è una delle otto città incluse nel sito UNESCO Città tardo barocche del Val di Noto, iscritto nel 2002.",
    "support": "Esplora sulla mappa Europe Explorer il Duomo di San Giorgio, le vie storiche, i monumenti e i luoghi vicini a Modica.",
    "cta": "Esplora la città sulla mappa",
    "back": "Torna a Europe Explorer",
    "tag": "MAPPA DELLE SCOPERTE",
    "tagline": "Luoghi, storie e scoperte inattese",
    "imageAlt": "Duomo barocco di San Giorgio a Modica con la sua monumentale scalinata"
  },
  "nl": {
    "locale": "nl_IT",
    "title": "Modica – Siciliaanse barok, UNESCO en beroemde chocolade | Europe Explorer",
    "description": "Ontdek Modica op Sicilië: de kathedraal San Giorgio, historische straatjes in de Val di Noto en traditioneel koud verwerkte chocolade.",
    "eyebrow": "ITALIË · SICILIË",
    "kicker": "Modica – barokke trappen en een bijzondere chocoladetraditie",
    "lead": "In Zuidoost-Sicilië bestaat Modica uit een boven- en benedenstad, met huizen die tegen de hellingen opklimmen en straatjes die tussen rotsen slingeren. Barokke kerken en de beroemde chocolade geven de stad een heel eigen karakter.",
    "storyTitle": "Een stad van steen, trappen en verhalen",
    "hook": "Modica ligt in een ruig dal van de Hybleïsche bergen, waar huizen trapsgewijs tegen de hellingen staan en straten een doolhof vormen van trappen en doorgangen. Na de aardbeving van 1693 werd Zuidoost-Sicilië in laatbarokke stijl herbouwd. Modica en andere steden van de Val di Noto werden in 2002 opgenomen op de UNESCO-Werelderfgoedlijst. Boven de bovenstad verheft zich de kathedraal San Giorgio, waarvan de monumentale gevel en lange trap een indrukwekkend barok tafereel vormen. In de benedenstad loopt Corso Umberto langs de kerk San Pietro en paleizen. Modica staat ook bekend om chocolade die traditioneel bij lage temperatuur wordt verwerkt, waardoor de korrelige structuur behouden blijft. Architectuur, geschiedenis en smaak komen samen in het Siciliaanse stadsleven.",
    "factLabel": "Wist je dat?",
    "fact": "Modica is een van de acht steden die sinds 2002 deel uitmaken van UNESCO-werelderfgoed Laatbarokke steden van de Val di Noto.",
    "support": "Ontdek op de Europe Explorer-kaart de kathedraal San Giorgio, historische straatjes, monumenten en andere plekken rond Modica.",
    "cta": "Ontdek de stad op de kaart",
    "back": "Terug naar Europe Explorer",
    "tag": "ONTDEKKINGSKAART",
    "tagline": "Plekken, verhalen en onverwachte ontdekkingen",
    "imageAlt": "Barokke kathedraal San Giorgio in Modica met de monumentale trap"
  }
}
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/San_Giorgio%2C_Modica.JPG?width=1280",
  "filePage": "https://commons.wikimedia.org/wiki/File:San_Giorgio,_Modica.JPG",
  "author": "Karmakolle",
  "license": "CC0 1.0",
  "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
}
const SUPPORTED = Object.keys(LANGS)

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function modicaBreadcrumb(lang) {
  const region = lang === 'cs' ? 'Sicílie' : lang === 'de' ? 'Sizilien' : lang === 'en' ? 'Sicily' : lang === 'es' ? 'Sicilia' : lang === 'fr' ? 'Sicile' : lang === 'it' ? 'Sicilia' : 'Sicilië'
  return '<a href="/">Europe Explorer</a> / <a href="/places/italy/sicilia">' + region + '</a> / <span aria-current="page">Modica</span>'
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'IT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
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
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Modica', alternateName: ['Modica, Sicily', 'Modica, Italy'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Sicily' }, description: t.description, url: canonical },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: eyebrowParts[0], item: SITE + '/' + lang + '/places/italy' },
        { '@type': 'ListItem', position: 2, name: eyebrowParts[1], item: SITE + '/' + lang + '/places/italy/sicilia' },
        { '@type': 'ListItem', position: 3, name: 'Modica', item: canonical }
      ]
    }
  ]
  const relatedHtml = destinationDiscoveryHtml('it-modica', lang)
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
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
<section class="hero"><div class="crumb">${'<a href="/">Europe Explorer</a> / <a href="/places/italy/sicilia">' + (lang==='cs'?'Sicílie':lang==='de'?'Sizilien':lang==='en'?'Sicily':lang==='es'?'Sicilia':lang==='fr'?'Sicile':lang==='it'?'Sicilia':'Sicilië') + '</a> / <span aria-current="page">Modica</span>'}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Modica</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${relatedHtml}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}