import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/freistadt'
const DESTINATION_ID = 'at-freistadt'
const CENTER = { lat: '48.5113', lon: '14.5048', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Freistadt_-_Linzertor.JPG/960px-Freistadt_-_Linzertor.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Freistadt_-_Linzertor.JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 1312
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Freistadt – středověké město hradeb a bran v Mühlviertelu | Europe Explorer",
    "description": "Objevte Freistadt v Horním Rakousku: zachovalé městské hradby, dvě historické brány, pětilodní Katharinenmünster a obchodní dějiny Mühlviertelu.",
    "kicker": "Opevněné město na staré obchodní cestě do Čech",
    "lead": "Freistadt si dodnes uchovává sevřené středověké jádro s hradbami, věžemi a dvěma branami. Jeho nejvýraznější symbol, 28 metrů vysoké Linzertor, střeží vstup do historického centra; na Hauptplatzu stojí pětilodní Katharinenmünster.",
    "support": "Prozkoumejte historické centrum Freistadtu, městské brány i krajinu Mühlviertelu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Freistadt na mapě",
    "storyTitle": "Pohraniční město, které vyrostlo z obchodu",
    "factLabel": "Věděli jste?",
    "fact": "Linzertor měří 28 metrů, patří k nejmohutnějším branovým věžím střední Evropy a je symbolem Freistadtu.",
    "imageAlt": "Linzertor ve Freistadtu, 28 metrů vysoká historická městská brána",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Freistadt leželo na obchodní cestě mezi Podunajím a Čechami, blízko dnešní hranice. Na počátku 13. století bylo za Babenberků nově vyměřeno, patrně za vlády Leopolda VI., a získalo městská i tržní práva. Výsady z let 1277 a 1363 upevnily jeho postavení pohraničního obchodního centra. Prosperitu přinášel obchod se solí a železem, později také s pivem a přízí. Po požárech v letech 1507 a 1516 si historické jádro zachovalo středověký půdorys s hradbami, příkopem, věžemi a dvěma výraznými branami. Na Hauptplatzu stojí pětilodní bazilika Katharinenmünster, poprvé písemně doložená roku 1288. Nad střechami se zvedá padesátimetrový bergfried někdejšího hradu, dnes součást Mühlviertler Schlossmuseum. Freistadt tak připomíná město, jehož podobu formoval obchod přes hranici."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Freistadt – mittelalterliche Stadtmauern und Tore im Mühlviertel | Europe Explorer",
    "description": "Entdecken Sie Freistadt in Oberösterreich: mittelalterliche Stadtmauern, historische Stadttore, das fünfschiffige Katharinenmünster und die Handelsgeschichte des Mühlviertels.",
    "kicker": "Eine befestigte Stadt an alten Handelswegen nach Böhmen",
    "lead": "Freistadt bewahrt einen geschlossenen mittelalterlichen Stadtkern mit Mauern, Türmen und zwei Toren. Das 28 Meter hohe Linzertor gilt als Wahrzeichen der Stadt; am Hauptplatz steht das fünfschiffige Katharinenmünster.",
    "support": "Entdecken Sie Freistadts Altstadt, die Stadttore und die Landschaft des Mühlviertels auf der Europe-Explorer-Karte.",
    "cta": "Freistadt auf der Karte entdecken",
    "storyTitle": "Eine Grenzstadt, geprägt von Handel und Befestigung",
    "factLabel": "Schon gewusst?",
    "fact": "Das 28 Meter hohe Linzertor zählt zu den mächtigsten Tortürmen Mitteleuropas und gilt als Wahrzeichen Freistadts.",
    "imageAlt": "Das Linzertor in Freistadt, ein 28 Meter hoher historischer Torturm",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "Freistadt entstand an einer Handelsroute zwischen der Donau und Böhmen. Zu Beginn des 13. Jahrhunderts wurde der Ort unter den Babenbergern erweitert und erhielt Stadt- und Marktrechte. Privilegien von 1277 und 1363 stärkten seine Stellung als Grenzhandelsstadt. Wohlstand brachten Salz und Eisen, später auch Bier und Garn. Nach den Stadtbränden von 1507 und 1516 blieb der mittelalterliche Kern mit Stadtmauer, Graben, Türmen und zwei Stadttoren erhalten. Am Hauptplatz steht das fünfschiffige Katharinenmünster, das 1288 erstmals urkundlich erwähnt wurde. Über den Dächern erhebt sich der rund 50 Meter hohe Bergfried der ehemaligen Burg, heute Teil des Mühlviertler Schlossmuseums. Freistadt erzählt von einer Stadt, deren Geschichte eng mit dem Handel über die böhmische Grenze verbunden ist."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Freistadt – a walled medieval town in the Mühlviertel | Europe Explorer",
    "description": "Discover Freistadt in Upper Austria: its preserved medieval walls, historic gates, five-aisled Katharinenmünster and centuries of cross-border trade.",
    "kicker": "A fortified town on the old trading route to Bohemia",
    "lead": "Freistadt preserves a compact medieval centre enclosed by walls, towers and two gates. Its best-known landmark is the 28-metre Linzertor gate tower; the five-aisled Katharinenmünster stands on the main square.",
    "support": "Explore Freistadt’s historic centre, town gates and the Mühlviertel landscape on the Europe Explorer map.",
    "cta": "Explore Freistadt on the map",
    "storyTitle": "A border town shaped by trade and fortifications",
    "factLabel": "Did you know?",
    "fact": "The 28-metre Linzertor is one of Central Europe’s most imposing gate towers and a defining symbol of Freistadt.",
    "imageAlt": "The Linzertor in Freistadt, a 28-metre historic gate tower",
    "back": "Back to the Upper Austria guide",
    "story": "Freistadt grew along a trading route between the Danube region and Bohemia. In the early thirteenth century, the Babenbergs laid out the settlement, probably under Leopold VI, and granted it town and market rights. Privileges in 1277 and 1363 strengthened its role as a border trading town. Salt and iron brought prosperity, later followed by beer and yarn. Fires in 1507 and 1516 reshaped the town, but its medieval core survived with walls, a moat, towers and two imposing gates. On the Hauptplatz stands the five-aisled Katharinenmünster, first recorded in 1288. Above the rooftops rises the former castle’s keep, about fifty metres high and now part of the Mühlviertler Schlossmuseum. Freistadt’s character remains tied to its fortifications and the trade that crossed the Bohemian frontier."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Freistadt – ciudad medieval amurallada en el Mühlviertel | Europe Explorer",
    "description": "Descubre Freistadt, en Alta Austria: murallas medievales, puertas históricas, la basílica de cinco naves Katharinenmünster y su pasado comercial.",
    "kicker": "Una ciudad fortificada en la antigua ruta hacia Bohemia",
    "lead": "Freistadt conserva un compacto centro medieval rodeado de murallas, torres y dos puertas. Su símbolo más conocido es el Linzertor, una torre-puerta de 28 metros; en la plaza principal se alza el Katharinenmünster, de cinco naves.",
    "support": "Explora el centro histórico de Freistadt, sus puertas y el paisaje del Mühlviertel en el mapa de Europe Explorer.",
    "cta": "Explorar Freistadt en el mapa",
    "storyTitle": "Una ciudad fronteriza marcada por el comercio",
    "factLabel": "¿Sabías que…?",
    "fact": "El Linzertor mide 28 metros, es una de las torres-puerta más imponentes de Europa Central y simboliza Freistadt.",
    "imageAlt": "El Linzertor de Freistadt, una torre-puerta histórica de 28 metros",
    "back": "Volver a la guía de Alta Austria",
    "story": "Freistadt creció junto a una ruta comercial entre el Danubio y Bohemia. A comienzos del siglo XIII, los Babenberg organizaron el asentamiento y le concedieron derechos de ciudad y mercado. Los privilegios de 1277 y 1363 reforzaron su papel fronterizo. La sal y el hierro impulsaron su prosperidad; después destacaron también la cerveza y el hilo. Los incendios de 1507 y 1516 transformaron la ciudad, pero el núcleo medieval conservó murallas, foso, torres y dos puertas monumentales. En la Hauptplatz se alza el Katharinenmünster, basílica de cinco naves documentada en 1288. Sobre los tejados destaca la torre del antiguo castillo, de unos cincuenta metros, hoy vinculada al museo Mühlviertler Schlossmuseum. Freistadt conserva la huella de una ciudad moldeada por el comercio fronterizo."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Freistadt – cité médiévale fortifiée du Mühlviertel | Europe Explorer",
    "description": "Découvrez Freistadt en Haute-Autriche : remparts médiévaux, portes historiques, basilique à cinq nefs Katharinenmünster et histoire commerciale.",
    "kicker": "Une ville fortifiée sur les anciennes routes vers la Bohême",
    "lead": "Freistadt conserve un centre médiéval compact, entouré de remparts, de tours et de deux portes. Son emblème est le Linzertor, une tour-porte de 28 mètres ; le Katharinenmünster à cinq nefs se dresse sur la place principale.",
    "support": "Explorez le centre historique de Freistadt, ses portes et les paysages du Mühlviertel sur la carte Europe Explorer.",
    "cta": "Explorer Freistadt sur la carte",
    "storyTitle": "Une ville frontalière façonnée par le commerce",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Linzertor mesure 28 mètres ; c’est l’une des tours-portes les plus imposantes d’Europe centrale et l’emblème de Freistadt.",
    "imageAlt": "Le Linzertor de Freistadt, une tour-porte historique de 28 mètres",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Freistadt s’est développée sur une route commerciale reliant le Danube à la Bohême. Au début du XIIIe siècle, les Babenberg réorganisèrent la localité et lui accordèrent des droits de ville. Les privilèges de 1277 et de 1363 renforcèrent son rôle de place frontalière. Le sel et le fer, puis la bière, assurèrent sa prospérité. Les incendies de 1507 et 1516 transformèrent la ville, mais le noyau médiéval subsiste avec ses remparts, son fossé, ses tours et deux portes. Sur la Hauptplatz se trouve le Katharinenmünster, basilique à cinq nefs mentionnée en 1288. Au-dessus des toits se dresse le donjon de l’ancien château, haut d’environ cinquante mètres et aujourd’hui associé au musée Mühlviertler Schlossmuseum. Freistadt garde la mémoire d’une ville façonnée par le commerce frontalier."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Freistadt – città medievale fortificata nel Mühlviertel | Europe Explorer",
    "description": "Scopri Freistadt nell’Alta Austria: mura medievali, porte storiche, la basilica a cinque navate Katharinenmünster e la sua storia commerciale.",
    "kicker": "Una città fortificata sulle antiche vie verso la Boemia",
    "lead": "Freistadt conserva un compatto centro medievale circondato da mura, torri e due porte. Il suo simbolo più noto è il Linzertor, una torre-porta alta 28 metri; sulla piazza principale sorge il Katharinenmünster a cinque navate.",
    "support": "Esplora il centro storico di Freistadt, le porte cittadine e il paesaggio del Mühlviertel sulla mappa di Europe Explorer.",
    "cta": "Esplora Freistadt sulla mappa",
    "storyTitle": "Una città di confine plasmata dai commerci",
    "factLabel": "Lo sapevi?",
    "fact": "Il Linzertor è alto 28 metri, è una delle torri-porta più imponenti dell’Europa centrale ed è il simbolo di Freistadt.",
    "imageAlt": "Il Linzertor di Freistadt, una storica torre-porta alta 28 metri",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Freistadt si sviluppò lungo una via commerciale tra il Danubio e la Boemia. All’inizio del XIII secolo i Babenberg ampliarono l’insediamento e gli concessero diritti di città e di mercato. I privilegi del 1277 e del 1363 rafforzarono il suo ruolo di centro di confine. Sale e ferro portarono prosperità; in seguito ebbero rilievo birra e filato. Gli incendi del 1507 e del 1516 cambiarono la città, ma il nucleo medievale conserva mura, fossato, torri e due porte monumentali. Sulla Hauptplatz sorge il Katharinenmünster, basilica a cinque navate citata per la prima volta nel 1288. Sopra i tetti si innalza il mastio dell’antico castello, alto 50 metri e legato al museo Mühlviertler Schlossmuseum. Freistadt conserva l’impronta di una città modellata dai commerci oltre il confine boemo."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Freistadt – middeleeuwse vestingstad in het Mühlviertel | Europe Explorer",
    "description": "Ontdek Freistadt in Opper-Oostenrijk: middeleeuwse stadsmuren, historische poorten, de vijfbeukige Katharinenmünster en een rijk handelsverleden.",
    "kicker": "Een versterkte stad aan de oude handelsroute naar Bohemen",
    "lead": "Freistadt heeft een compact middeleeuws centrum met stadsmuren, torens en twee poorten. Het bekendste symbool is de 28 meter hoge Linzertor; aan het centrale plein staat de vijfbeukige Katharinenmünster.",
    "support": "Verken het historische centrum van Freistadt, de stadspoorten en het landschap van het Mühlviertel op de Europe Explorer-kaart.",
    "cta": "Ontdek Freistadt op de kaart",
    "storyTitle": "Een grensstad gevormd door handel en vestingbouw",
    "factLabel": "Wist je dat?",
    "fact": "De Linzertor is 28 meter hoog, behoort tot de indrukwekkendste poorttorens van Midden-Europa en geldt als hét symbool van Freistadt.",
    "imageAlt": "De Linzertor in Freistadt, een historische poorttoren van 28 meter hoog",
    "back": "Terug naar de gids van Opper-Oostenrijk",
    "story": "Freistadt ontwikkelde zich aan een handelsroute tussen de Donau en Bohemen. Begin dertiende eeuw breidden de Babenbergers de nederzetting planmatig uit en verleenden haar stads- en marktrechten. Privileges uit 1277 en 1363 versterkten haar positie als grensstad. Zout en ijzer brachten welvaart; later werden ook bier en garen belangrijk. Stadsbranden in 1507 en 1516 veranderden het straatbeeld, maar de middeleeuwse kern behield muren, gracht, torens en twee stadspoorten. Aan de Hauptplatz staat het vijfbeukige Katharinenmünster, dat in 1288 voor het eerst werd vermeld. Boven de daken verheft zich de ongeveer vijftig meter hoge donjon van het voormalige kasteel, nu verbonden met het Mühlviertler Schlossmuseum. Freistadt draagt de sporen van een stad die door grenshandel werd gevormd."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon,
    zoom: CENTER.zoom, lang
  }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) {
    return new Response('Not found', {
      status: 404,
      headers: { 'content-type': 'text/plain; charset=utf-8' }
    })
  }
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow">' +
    '<a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a>' +
    '<span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a>' +
    '<span aria-hidden="true">›</span><span aria-current="page">Freistadt</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Freistadt',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.30858, longitude: 14.02339 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Freistadt', item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Freistadt</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="852" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
