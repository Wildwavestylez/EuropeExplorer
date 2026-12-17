
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/seefeld-in-tirol'
const DESTINATION_ID = 'at-seefeld-in-tirol'
const CENTER = { lat: '47.3300', lon: '11.1870', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/tyrol'
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Seefeld_im_Tirol-Seekirchl.jpg?width=1400',
  filePage: 'https://commons.wikimedia.org/wiki/File:Seefeld_im_Tirol-Seekirchl.jpg',
  author: 'Civvi',
  license: 'Public domain',
  licenseUrl: 'https://commons.wikimedia.org/wiki/File:Seefeld_im_Tirol-Seekirchl.jpg',
  width: 3515,
  height: 2416
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "title": "Seefeld in Tirol – horské poutní středisko, Seekirchl a kostel sv. Oswalda | Europe Explorer",
    "description": "Poznejte Seefeld in Tirol na tyrolské náhorní plošině: poutní kostel sv. Oswalda, barokní Seekirchl a horskou historii.",
    "kicker": "Tyrolská výšina s poutní tradicí a horským kouzlem",
    "lead": "Seefeld spojuje otevřenou horskou krajinu s dlouhou poutní historií. Jeho dvě výrazné sakrální památky – kostel sv. Oswalda a malebné Seekirchl – vyprávějí příběh místa, které po staletí vítalo poutníky i cestující přes Alpy.",
    "support": "Prohlédněte si historické centrum, kostel sv. Oswalda a Seekirchl v mapě Europe Exploreru; záběr se řídí dostupným mapovým pokrytím.",
    "cta": "Prozkoumat Seefeld na mapě",
    "storyTitle": "Poutní místo na cestě přes Alpy",
    "factLabel": "Věděli jste?",
    "fact": "Seekirchl, známý také jako kostel Svatého Kříže, vznikl jako votivní kaple a je nejvýraznější ikonou Seefeldu.",
    "imageAlt": "Barokní kaple Seekirchl v Seefeld in Tirol na horské plošině",
    "back": "Zpět na průvodce Rakouskem",
    "story": "Seefeld leží na tyrolské náhorní plošině mezi Innsbruckem a horskými masivy Karwendel a Wetterstein. Osídlení zdejší oblasti sahá do dávných dob a samotný Seefeld je písemně doložen roku 1077. Jeho poloha na staré trase přes horské průsmyky přivedla do obce obchodníky i poutníky; po staletí byla místní ekonomika úzce spjata s náboženskými cestami. Farní kostel sv. Oswalda, poprvé písemně zmíněný roku 1263, proslul od roku 1384 eucharistickým zázrakem, který proměnil Seefeld ve významné poutní místo. Barokní Seekirchl neboli Heiligkreuzkirche nechal roku 1628 vystavět arcivévoda Leopold V. pro uctívaný kříž. Jeho osmiboká stavba s kupolí se stala symbolem obce. Dnes se zdejší historická atmosféra potkává s celoročním horským cestovním ruchem a tradicí zimních sportů.",
    "country": "Rakousko",
    "region": "Tyrolsko"
  },
  "de": {
    "locale": "de_AT",
    "title": "Seefeld in Tirol – Berg- und Wallfahrtsort mit Seekirchl und St. Oswald | Europe Explorer",
    "description": "Entdecken Sie Seefeld auf Tirols Hochplateau: die Wallfahrtskirche St. Oswald, das barocke Seekirchl und die alpine Geschichte.",
    "kicker": "Tiroler Hochplateau mit Wallfahrtstradition und Bergcharme",
    "lead": "Seefeld verbindet offene alpine Landschaft mit einer langen Wallfahrtstradition. Die Pfarrkirche St. Oswald und das malerische Seekirchl erzählen von einem Ort, der seit Jahrhunderten Pilger und Reisende über die Alpen empfängt.",
    "support": "Entdecken Sie den historischen Ortskern, St. Oswald und das Seekirchl auf der Europe-Explorer-Karte – abhängig von der Kartenabdeckung.",
    "cta": "Seefeld auf der Karte entdecken",
    "storyTitle": "Ein Wallfahrtsort an alten Alpenwegen",
    "factLabel": "Schon gewusst?",
    "fact": "Das Seekirchl, auch Heiligkreuzkirche genannt, gilt als bekanntestes Wahrzeichen Seefelds.",
    "imageAlt": "Barocke Seekirchl-Kapelle in Seefeld in Tirol auf dem alpinen Hochplateau",
    "back": "Zurück zum Österreich-Reiseführer",
    "story": "Seefeld liegt auf Tirols Hochplateau zwischen Innsbruck und den Gebirgszügen von Karwendel und Wetterstein. Die Region war schon früh besiedelt; Seefeld selbst wurde 1077 erstmals urkundlich erwähnt. Seine Lage an alten Alpenrouten brachte Händler und Pilger in den Ort, dessen wirtschaftliche Entwicklung lange eng mit Wallfahrten verbunden war. Die Pfarrkirche St. Oswald wird erstmals 1263 erwähnt und wurde nach dem Hostienwunder von 1384 zu einem bedeutenden Wallfahrtsziel. Das barocke Seekirchl, auch Heiligkreuzkirche genannt, ließ Erzherzog Leopold V. 1628 für das verehrte Kreuz errichten. Sein achteckiger Bau mit Kuppel wurde zum Wahrzeichen des Ortes. Heute verbindet Seefeld die historische religiöse Atmosphäre mit ganzjährigem alpinem Tourismus und seiner bekannten Wintersporttradition.",
    "country": "Österreich",
    "region": "Tirol"
  },
  "en": {
    "locale": "en_AT",
    "title": "Seefeld in Tirol – Alpine pilgrimage town, Seekirchl and St Oswald’s Church | Europe Explorer",
    "description": "Explore Seefeld on Tyrol’s high plateau: the pilgrimage church of St Oswald, baroque Seekirchl and the town’s alpine history.",
    "kicker": "Tyrol’s high plateau with pilgrimage heritage and mountain charm",
    "lead": "Seefeld blends an open alpine landscape with a long pilgrimage tradition. Its two distinctive churches—St Oswald’s and the picturesque Seekirchl—tell the story of a place that has welcomed pilgrims and travellers across the Alps for centuries.",
    "support": "Explore the historic village centre, St Oswald’s Church and Seekirchl on the Europe Explorer map, subject to current coverage.",
    "cta": "Explore Seefeld on the map",
    "storyTitle": "A pilgrimage stop on historic Alpine routes",
    "factLabel": "Did you know?",
    "fact": "Seekirchl, also known as the Holy Cross Church, began as a votive chapel and is Seefeld’s best-known landmark.",
    "imageAlt": "Baroque Seekirchl chapel in Seefeld in Tirol on the alpine plateau",
    "back": "Back to the Austria guide",
    "story": "Seefeld sits on Tyrol’s high plateau between Innsbruck and the mountain ranges of Karwendel and Wetterstein. The wider area has been settled since early times, while Seefeld itself was first documented in 1077. Its position on old routes across the mountain passes brought merchants and pilgrims to the village, whose economy was long closely linked to religious journeys. St Oswald’s parish church is first recorded in 1263 and became a renowned pilgrimage destination after the Eucharistic miracle of 1384. The baroque Seekirchl, also called the Holy Cross Church, was commissioned by Archduke Leopold V in 1628 to house a revered cross. Its octagonal structure and dome became a symbol of Seefeld. Today the historic spiritual character meets year-round alpine tourism and a strong winter-sports tradition.",
    "country": "Austria",
    "region": "Tyrol"
  },
  "es": {
    "locale": "es_AT",
    "title": "Seefeld in Tirol – centro alpino de peregrinación, Seekirchl y San Oswaldo | Europe Explorer",
    "description": "Descubre Seefeld en la meseta tirolesa: la iglesia de peregrinación de San Oswaldo, el barroco Seekirchl y su historia alpina.",
    "kicker": "La meseta tirolesa entre tradición peregrina y paisaje alpino",
    "lead": "Seefeld combina un paisaje alpino abierto con una larga tradición de peregrinación. Sus dos templos emblemáticos, San Oswaldo y el pintoresco Seekirchl, cuentan la historia de un lugar que durante siglos acogió a peregrinos y viajeros que cruzaban los Alpes.",
    "support": "Explora el centro histórico, la iglesia de San Oswaldo y el Seekirchl en el mapa de Europe Explorer, según la cobertura disponible.",
    "cta": "Explorar Seefeld en el mapa",
    "storyTitle": "Un lugar de peregrinación en antiguas rutas alpinas",
    "factLabel": "¿Sabías que…?",
    "fact": "El Seekirchl, también llamado iglesia de la Santa Cruz, nació como capilla votiva y es el símbolo más conocido de Seefeld.",
    "imageAlt": "Capilla barroca Seekirchl en Seefeld in Tirol, en la meseta alpina",
    "back": "Volver a la guía de Austria",
    "story": "Seefeld se encuentra en la meseta tirolesa, entre Innsbruck y las montañas de Karwendel y Wetterstein. La zona está habitada desde tiempos antiguos y Seefeld aparece documentado por primera vez en 1077. Su ubicación en antiguas rutas que atravesaban los pasos alpinos atrajo a comerciantes y peregrinos; durante siglos, la economía local estuvo ligada a los viajes religiosos. La iglesia parroquial de San Oswaldo se menciona por primera vez en 1263 y se convirtió en un destino de peregrinación tras el milagro de la hostia de 1384. El barroco Seekirchl, también conocido como iglesia de la Santa Cruz, fue encargado en 1628 por el archiduque Leopoldo V para albergar una cruz venerada. Su planta octogonal y cúpula se convirtieron en emblema del pueblo. Hoy la historia espiritual se une al turismo alpino durante todo el año y a la tradición de los deportes de invierno.",
    "country": "Austria",
    "region": "Tirol"
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Seefeld in Tirol – station alpine de pèlerinage, Seekirchl et Saint-Oswald | Europe Explorer",
    "description": "Découvrez Seefeld sur le plateau tyrolien : l’église de pèlerinage Saint-Oswald, le Seekirchl baroque et son histoire alpine.",
    "kicker": "Le plateau tyrolien entre tradition de pèlerinage et charme alpin",
    "lead": "Seefeld associe un vaste paysage alpin à une longue tradition de pèlerinage. Ses deux églises remarquables, Saint-Oswald et le pittoresque Seekirchl, racontent l’histoire d’un lieu qui accueille depuis des siècles pèlerins et voyageurs franchissant les Alpes.",
    "support": "Explorez le centre historique, l’église Saint-Oswald et le Seekirchl sur la carte Europe Explorer, selon la couverture disponible.",
    "cta": "Explorer Seefeld sur la carte",
    "storyTitle": "Un lieu de pèlerinage sur les anciennes routes alpines",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Seekirchl, également appelé église de la Sainte-Croix, fut construit comme chapelle votive et demeure le symbole le plus connu de Seefeld.",
    "imageAlt": "Chapelle baroque Seekirchl à Seefeld in Tirol sur le plateau alpin",
    "back": "Retour au guide de l’Autriche",
    "story": "Seefeld se trouve sur le haut plateau tyrolien, entre Innsbruck et les massifs du Karwendel et du Wetterstein. La région est habitée depuis l’Antiquité et Seefeld est mentionné pour la première fois en 1077. Sa situation sur d’anciennes routes franchissant les cols alpins attirait commerçants et pèlerins ; l’économie locale fut longtemps liée aux voyages religieux. L’église paroissiale Saint-Oswald apparaît dans les sources en 1263 et devint un important lieu de pèlerinage après le miracle de l’hostie de 1384. Le Seekirchl baroque, aussi nommé église de la Sainte-Croix, fut commandé en 1628 par l’archiduc Léopold V pour abriter une croix vénérée. Son plan octogonal et sa coupole sont devenus l’emblème du village. Aujourd’hui, cette histoire spirituelle se mêle au tourisme alpin toute l’année et à la tradition des sports d’hiver.",
    "country": "Autriche",
    "region": "Tyrol"
  },
  "it": {
    "locale": "it_AT",
    "title": "Seefeld in Tirol – località alpina di pellegrinaggio, Seekirchl e San Osvaldo | Europe Explorer",
    "description": "Scopri Seefeld sull’altopiano tirolese: la chiesa di pellegrinaggio di San Osvaldo, il barocco Seekirchl e la storia alpina.",
    "kicker": "L’altopiano tirolese tra pellegrinaggi e fascino alpino",
    "lead": "Seefeld unisce un ampio paesaggio alpino a una lunga tradizione di pellegrinaggio. Le sue due chiese emblematiche, San Osvaldo e il pittoresco Seekirchl, raccontano la storia di un luogo che da secoli accoglie pellegrini e viaggiatori diretti attraverso le Alpi.",
    "support": "Esplora il centro storico, la chiesa di San Osvaldo e il Seekirchl sulla mappa Europe Explorer, secondo la copertura disponibile.",
    "cta": "Esplora Seefeld sulla mappa",
    "storyTitle": "Una tappa di pellegrinaggio sulle antiche vie alpine",
    "factLabel": "Lo sapevi?",
    "fact": "Il Seekirchl, chiamato anche chiesa della Santa Croce, nacque come cappella votiva ed è il simbolo più noto di Seefeld.",
    "imageAlt": "Cappella barocca Seekirchl a Seefeld in Tirol sull’altopiano alpino",
    "back": "Torna alla guida dell’Austria",
    "story": "Seefeld si trova sull’altopiano tirolese, tra Innsbruck e i massicci del Karwendel e del Wetterstein. La regione è abitata fin dall’antichità e Seefeld compare per la prima volta nei documenti nel 1077. La posizione lungo antiche vie attraverso i passi alpini attirava mercanti e pellegrini; per secoli l’economia locale fu strettamente legata ai viaggi religiosi. La chiesa parrocchiale di San Osvaldo è citata già nel 1263 e divenne una meta di pellegrinaggio dopo il miracolo dell’ostia del 1384. Il barocco Seekirchl, detto anche chiesa della Santa Croce, fu fatto costruire nel 1628 dall’arciduca Leopoldo V per custodire una croce venerata. La pianta ottagonale e la cupola ne fecero il simbolo del paese. Oggi la storia spirituale si incontra con il turismo alpino tutto l’anno e la tradizione degli sport invernali.",
    "country": "Austria",
    "region": "Tirolo"
  },
  "nl": {
    "locale": "de_AT",
    "title": "Seefeld in Tirol – alpisch bedevaartsoord, Seekirchl en Sint-Oswaldkerk | Europe Explorer",
    "description": "Ontdek Seefeld op het Tiroolse hoogplateau: de bedevaartskerk Sint-Oswald, het barokke Seekirchl en de alpine geschiedenis.",
    "kicker": "Tirools hoogplateau met bedevaartstraditie en bergcharme",
    "lead": "Seefeld combineert een open Alpenlandschap met een lange bedevaartstraditie. De twee bijzondere kerken, Sint-Oswald en het schilderachtige Seekirchl, vertellen het verhaal van een plaats die al eeuwen pelgrims en reizigers over de Alpen verwelkomt.",
    "support": "Verken het historische dorpscentrum, de Sint-Oswaldkerk en Seekirchl op de Europe Explorer-kaart, afhankelijk van de beschikbare dekking.",
    "cta": "Ontdek Seefeld op de kaart",
    "storyTitle": "Een bedevaartplaats langs oude Alpenroutes",
    "factLabel": "Wist je dat?",
    "fact": "Seekirchl, ook bekend als de Heiligkreuzkirche, werd als votiefkapel gebouwd en is het bekendste herkenningsteken van Seefeld.",
    "imageAlt": "Barokke Seekirchl-kapel in Seefeld in Tirol op het alpine hoogplateau",
    "back": "Terug naar de Oostenrijk-gids",
    "story": "Seefeld ligt op het Tiroolse hoogplateau tussen Innsbruck en de bergketens Karwendel en Wetterstein. De streek werd al vroeg bewoond en Seefeld wordt in 1077 voor het eerst schriftelijk vermeld. De ligging aan oude routes over Alpenpassen bracht handelaren en pelgrims naar het dorp; de plaatselijke economie was eeuwenlang nauw verbonden met religieuze reizen. De parochiekerk Sint-Oswald wordt voor het eerst genoemd in 1263 en werd na het hostiewonder van 1384 een belangrijk bedevaartsoord. Het barokke Seekirchl, ook Heiligkreuzkirche genoemd, werd in 1628 gebouwd in opdracht van aartshertog Leopold V om een vereerd kruis te huisvesten. De achthoekige bouw en koepel groeiden uit tot symbool van het dorp. Vandaag gaan de historische spirituele sfeer, jaarrond bergtoerisme en de traditie van wintersport hand in hand.",
    "country": "Oostenrijk",
    "region": "Tirol"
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
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Seefeld in Tirol</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Seefeld in Tirol', containedInPlace: { '@type': 'AdministrativeArea', name: 'Tyrol, Austria' }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.3300, longitude: 11.1870 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH }, { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH }, { '@type': 'ListItem', position: 3, name: 'Seefeld in Tirol', item: canonical } ]
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>


@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}


</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Seefeld in Tirol</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
