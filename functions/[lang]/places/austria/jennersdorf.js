import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/jennersdorf'
const DESTINATION_ID = 'at-jennersdorf'
const CENTER = {"lat":"46.93721","lon":"16.14182","zoom":"17"}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION_PATH = '/places/austria/burgenland'
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Church_Jennersdorf_AT_01.jpg/960px-Church_Jennersdorf_AT_01.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Church_Jennersdorf_AT_01.jpg",
  "author": "Zeitblick",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 1283
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Burgenlandsko",
    "title": "Jennersdorf – pohraniční město v údolí Ráby | Europe Explorer",
    "description": "Poznejte Jennersdorf v jižním Burgenlandsku: kostel sv. Václava, stopy středověkého pohraničí a krajinu na pomezí Rakouska, Maďarska a Slovinska.",
    "kicker": "Město údolí Ráby na trojmezí tří kultur",
    "lead": "Jennersdorf spojuje klidné údolí Ráby s příběhem pohraničního města. Jeho kořeny sahají do 12. století, zatímco dnešní podobu centra připomíná kostel sv. Václava a otevřená krajina jižního Burgenlandska.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum, farní kostel i okolní krajinu jižního Burgenlandska.",
    "cta": "Prozkoumat Jennersdorf na mapě",
    "storyTitle": "Od středověké osady k mladému městu Burgenlandska",
    "factLabel": "Věděli jste?",
    "fact": "Jennersdorf získal městská práva 1. března 1977; jeho název Janafalu je písemně doložen už roku 1187.",
    "imageAlt": "Farní kostel svatého Václava na hlavním náměstí v Jennersdorfu.",
    "story": "Jennersdorf leží v údolí řeky Ráby na jihu Burgenlandska, nedaleko hranic Rakouska, Maďarska a Slovinska. Nejstarší písemná zmínka pochází z roku 1187: v opisu papežské buly Urbana III. se objevuje název Janafalu. Osada patřila k majetkům cisterciáckého kláštera ve Szentgotthárdu, založeného roku 1183, a po staletí sdílela osudy pohraničí mezi habsburským a uherským prostorem. Do roku 1921 zůstávala převážně zemědělskou obcí; po připojení k Rakousku se stala správním střediskem okresu. Roku 1971 se k ní připojily Grieselstein, Henndorf a Rax a 1. března 1977 získala městská práva. V centru stojí kostel sv. Václava, budovaný v letech 1780–1800. Jeho interiér dotvářejí vitráže z roku 1978 a umělecká úprava z roku 1996. Jennersdorf spojuje pohraniční paměť s krajinou údolí Ráby."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Burgenland",
    "title": "Jennersdorf – Grenzstadt im Raabtal | Europe Explorer",
    "description": "Entdecken Sie Jennersdorf im Südburgenland: die Wenzelskirche, die Geschichte des Grenzraums und die Landschaft zwischen Österreich, Ungarn und Slowenien.",
    "kicker": "Eine Stadt im Raabtal am Rand dreier Länder",
    "lead": "Jennersdorf verbindet das ruhige Raabtal mit der Geschichte einer Grenzstadt. Die Wurzeln reichen ins 12. Jahrhundert zurück; im Zentrum prägt die dem heiligen Wenzel geweihte Stadtpfarrkirche das Ortsbild.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das historische Zentrum, die Pfarrkirche und die Landschaft des Südburgenlandes.",
    "cta": "Jennersdorf auf der Karte entdecken",
    "storyTitle": "Vom mittelalterlichen Dorf zur jungen Stadt des Burgenlandes",
    "factLabel": "Schon gewusst?",
    "fact": "Jennersdorf erhielt am 1. März 1977 das Stadtrecht; der Name Janafalu ist bereits 1187 schriftlich belegt.",
    "imageAlt": "Die Stadtpfarrkirche zum heiligen Wenzel am Hauptplatz von Jennersdorf.",
    "story": "Jennersdorf liegt im Tal der Raab im südlichen Burgenland, nahe Ungarn und Slowenien. Die erste schriftliche Erwähnung stammt aus dem Jahr 1187: In einer Abschrift der Papstbulle Urbans III. erscheint der Name Janafalu. Der Ort gehörte zum Besitz des 1183 gegründeten Zisterzienserklosters St. Gotthard und lag im historischen Grenzraum. Bis 1921 blieb Jennersdorf bäuerlich; nach dem Anschluss an Österreich wurde es Bezirkshauptort. 1971 kamen Grieselstein, Henndorf und Rax hinzu. Am 1. März 1977 erhielt Jennersdorf das Stadtrecht. Im Zentrum steht die dem heiligen Wenzel geweihte Stadtpfarrkirche, erbaut zwischen 1780 und 1800. Glasfenster von 1978 und die künstlerische Neugestaltung von 1996 prägen den Innenraum. Die Stadt verbindet Grenzgeschichte mit der Landschaft des Raabtals."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Jennersdorf – a borderland town in the Raab valley | Europe Explorer",
    "description": "Discover Jennersdorf in southern Burgenland: its Saint Wenceslaus parish church, medieval borderland history and setting between Austria, Hungary and Slovenia.",
    "kicker": "A Raab valley town near three national borders",
    "lead": "Jennersdorf brings together the quiet Raab valley and the layered story of a border town. Its roots reach back to the twelfth century, while the parish church of Saint Wenceslaus gives the town centre a distinctive landmark.",
    "support": "Explore the historic centre, parish church and surrounding landscapes of southern Burgenland on the Europe Explorer map.",
    "cta": "Explore Jennersdorf on the map",
    "storyTitle": "From a medieval settlement to a young Burgenland town",
    "factLabel": "Did you know?",
    "fact": "Jennersdorf received town status on 1 March 1977; its earlier name, Janafalu, is documented as far back as 1187.",
    "imageAlt": "The parish church of Saint Wenceslaus on Jennersdorf’s main square.",
    "story": "Jennersdorf lies in the Raab valley in southern Burgenland, close to Hungary and Slovenia. Its earliest documented mention dates to 1187, when the name Janafalu appeared in a copy of a papal bull issued by Urban III. The settlement belonged to the Cistercian Abbey of St Gotthard, founded in 1183, in a borderland shaped by Habsburg and Hungarian rule. Until 1921 Jennersdorf remained agricultural; after joining Austria, it became the district centre. Grieselstein, Henndorf and Rax were incorporated in 1971. Jennersdorf received town status on 1 March 1977. At its centre stands the parish church dedicated to Saint Wenceslaus, built between 1780 and 1800. Stained glass from 1978 and an artistic redesign in 1996 shape its interior. The town connects borderland history with the Raab valley."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Jennersdorf – ciudad fronteriza en el valle del Raab | Europe Explorer",
    "description": "Descubre Jennersdorf, en el sur de Burgenland: la iglesia de San Wenceslao, la historia de la frontera y el paisaje entre Austria, Hungría y Eslovenia.",
    "kicker": "Una ciudad del valle del Raab junto a tres países",
    "lead": "Jennersdorf reúne la calma del valle del Raab y la historia de una localidad fronteriza. Sus raíces llegan al siglo XII y la iglesia parroquial de San Wenceslao destaca en el centro actual.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, la iglesia parroquial y los paisajes del sur de Burgenland.",
    "cta": "Explorar Jennersdorf en el mapa",
    "storyTitle": "De asentamiento medieval a joven ciudad de Burgenland",
    "factLabel": "¿Sabías que…?",
    "fact": "Jennersdorf obtuvo el título de ciudad el 1 de marzo de 1977; el nombre Janafalu ya aparece documentado en 1187.",
    "imageAlt": "La iglesia parroquial de San Wenceslao en la plaza principal de Jennersdorf.",
    "story": "Jennersdorf se encuentra en el valle del río Raab, en el sur de Burgenland, cerca de Hungría y Eslovenia. Su primera mención escrita data de 1187: el nombre Janafalu aparece en una copia de una bula del papa Urbano III. La localidad perteneció a la abadía cisterciense de San Gotardo, fundada en 1183, en una frontera entre los Habsburgo y Hungría. Hasta 1921 fue agrícola; tras su incorporación a Austria se convirtió en cabecera del distrito. En 1971 se integraron Grieselstein, Henndorf y Rax. Jennersdorf obtuvo el título de ciudad el 1 de marzo de 1977. En el centro se alza la iglesia parroquial dedicada a san Wenceslao, construida entre 1780 y 1800. Sus vidrieras de 1978 y la renovación de 1996 definen el interior. La ciudad une historia fronteriza y paisaje del valle del Raab."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Burgenland",
    "title": "Jennersdorf – ville frontalière dans la vallée de la Raab | Europe Explorer",
    "description": "Découvrez Jennersdorf, au sud du Burgenland : son église Saint-Venceslas, son histoire frontalière et les paysages entre Autriche, Hongrie et Slovénie.",
    "kicker": "Une ville de la vallée de la Raab aux confins de trois pays",
    "lead": "Jennersdorf associe la tranquillité de la vallée de la Raab à l’histoire d’une ville frontalière. Ses origines remontent au XIIe siècle et l’église paroissiale Saint-Venceslas marque le centre-ville.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, l’église paroissiale et les paysages du sud du Burgenland.",
    "cta": "Explorer Jennersdorf sur la carte",
    "storyTitle": "D’un village médiéval à une jeune ville du Burgenland",
    "factLabel": "Le saviez-vous ?",
    "fact": "Jennersdorf a reçu le statut de ville le 1er mars 1977 ; le nom Janafalu est attesté dès 1187.",
    "imageAlt": "L’église paroissiale Saint-Venceslas sur la place principale de Jennersdorf.",
    "story": "Jennersdorf se situe dans la vallée de la Raab, au sud du Burgenland, près de la Hongrie et de la Slovénie. Sa première mention remonte à 1187 : le nom Janafalu figure dans une copie d’une bulle du pape Urbain III. Le village appartenait à l’abbaye cistercienne de Saint-Gothard, fondée en 1183, dans une région frontalière. Jusqu’en 1921, Jennersdorf resta agricole ; après son rattachement à l’Autriche, elle devint chef-lieu du district. Grieselstein, Henndorf et Rax furent intégrés en 1971. Jennersdorf obtint le statut de ville le 1er mars 1977. Au centre se trouve l’église paroissiale dédiée à saint Venceslas, construite entre 1780 et 1800. Ses vitraux de 1978 et son réaménagement de 1996 caractérisent l’intérieur. La ville relie mémoire frontalière et paysage de la vallée de la Raab."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Jennersdorf – città di confine nella valle della Raab | Europe Explorer",
    "description": "Scopri Jennersdorf, nel Burgenland meridionale: la chiesa di San Venceslao, la storia di frontiera e il paesaggio tra Austria, Ungheria e Slovenia.",
    "kicker": "Una città nella valle della Raab tra tre paesi",
    "lead": "Jennersdorf unisce la quiete della valle della Raab alla storia di una città di confine. Le sue origini risalgono al XII secolo e la chiesa parrocchiale di San Venceslao caratterizza il centro.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, la chiesa parrocchiale e i paesaggi del Burgenland meridionale.",
    "cta": "Esplora Jennersdorf sulla mappa",
    "storyTitle": "Da insediamento medievale a giovane città del Burgenland",
    "factLabel": "Lo sapevi?",
    "fact": "Jennersdorf ottenne lo status di città il 1º marzo 1977; il nome Janafalu è attestato già nel 1187.",
    "imageAlt": "La chiesa parrocchiale di San Venceslao nella piazza principale di Jennersdorf.",
    "story": "Jennersdorf si trova nella valle della Raab, nel Burgenland meridionale, vicino a Ungheria e Slovenia. La prima attestazione scritta risale al 1187: il nome Janafalu compare in una copia di una bolla di papa Urbano III. Il villaggio apparteneva all’abbazia cistercense di San Gottardo, fondata nel 1183, in una regione di confine. Fino al 1921 rimase agricolo; dopo l’annessione all’Austria divenne capoluogo distrettuale. Nel 1971 furono incorporati Grieselstein, Henndorf e Rax. Il 1º marzo 1977 Jennersdorf ottenne il titolo di città. Nel centro sorge la chiesa parrocchiale dedicata a san Venceslao, costruita tra il 1780 e il 1800. Le vetrate del 1978 e il rinnovo del 1996 caratterizzano l’interno. La città unisce memoria di frontiera e paesaggio della valle della Raab."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Burgenland",
    "title": "Jennersdorf – grensstad in het dal van de Raab | Europe Explorer",
    "description": "Ontdek Jennersdorf in Zuid-Burgenland: de Sint-Wenceslauskerk, de geschiedenis van het grensland en het landschap tussen Oostenrijk, Hongarije en Slovenië.",
    "kicker": "Een stad in het Raabdal bij drie landsgrenzen",
    "lead": "Jennersdorf verbindt het rustige Raabdal met het verhaal van een grensstad. De wortels reiken tot de twaalfde eeuw; de parochiekerk van Sint-Wenceslaus geeft het centrum een herkenbaar middelpunt.",
    "support": "Ontdek op de Europe Explorer-kaart het historische centrum, de parochiekerk en het landschap van Zuid-Burgenland.",
    "cta": "Ontdek Jennersdorf op de kaart",
    "storyTitle": "Van middeleeuwse nederzetting tot jonge stad in Burgenland",
    "factLabel": "Wist je dat?",
    "fact": "Jennersdorf kreeg op 1 maart 1977 stadsrechten; de oudere naam Janafalu is al in 1187 schriftelijk vermeld.",
    "imageAlt": "De parochiekerk van Sint-Wenceslaus aan het centrale plein van Jennersdorf.",
    "story": "Jennersdorf ligt in het dal van de Raab in Zuid-Burgenland, dicht bij Hongarije en Slovenië. De oudste schriftelijke vermelding dateert uit 1187: de naam Janafalu staat in een afschrift van een pauselijke bul van Urbanus III. De plaats behoorde tot de cisterciënzerabdij van Szentgotthárd, gesticht in 1183, in een grensgebied. Tot 1921 bleef Jennersdorf agrarisch; na de aansluiting bij Oostenrijk werd het districtshoofdstad. In 1971 werden Grieselstein, Henndorf en Rax toegevoegd. Op 1 maart 1977 kreeg Jennersdorf stadsrechten. In het centrum staat de aan Sint-Wenceslaus gewijde parochiekerk, gebouwd tussen 1780 en 1800. De glas-in-loodramen uit 1978 en de herinrichting van 1996 bepalen het interieur. De stad verbindt grensgeschiedenis met het landschap van het Raabdal."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Jennersdorf</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Jennersdorf', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Jennersdorf', item: canonical }
    ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Jennersdorf</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="1283" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
