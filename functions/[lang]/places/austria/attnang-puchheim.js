import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

// Map focus: Basilica Maria Puchheim and Schloss Puchheim.

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/attnang-puchheim'
const DESTINATION_ID = 'at-attnang-puchheim'
const CENTER = { lat: '47.99964', lon: '13.71428', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Attnang-Puchheim_-_Basilika_Maria_Puchheim.JPG/960px-Attnang-Puchheim_-_Basilika_Maria_Puchheim.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Attnang-Puchheim_-_Basilika_Maria_Puchheim.JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 720
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Attnang-Puchheim – bazilika Maria Puchheim a železniční město | Europe Explorer",
    "description": "Objevte Attnang-Puchheim: poutní baziliku Maria Puchheim, renesanční Schloss Puchheim a město, které vyrostlo díky železnici.",
    "kicker": "Město dvou příběhů – poutní tradice a železničního uzlu",
    "lead": "Attnang-Puchheim spojuje poutní areál Maria Puchheim s rušným železničním uzlem. Nad Puchheimem se zvedají věže baziliky a renesanční zámek připomíná šlechtické kořeny místa.",
    "support": "Prozkoumejte baziliku, Schloss Puchheim i další místa Horního Rakouska na mapě Europe Exploreru.",
    "cta": "Prozkoumat Attnang-Puchheim na mapě",
    "storyTitle": "Dvě osady, jeden společný příběh",
    "factLabel": "Věděli jste?",
    "fact": "Bazilika Maria Puchheim byla vysvěcena roku 1890 a titul basilica minor získala v roce 1951.",
    "imageAlt": "Bazilika Maria Puchheim s dvojicí věží a přilehlým historickým areálem",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Puchheim a Attnang vyprávějí dva odlišné příběhy, které se postupně spojily v jedno město. Puchheim je písemně doložen už roku 1136 a po staletí jej určovalo šlechtické sídlo Schloss Puchheim. Po požáru roku 1585 získal zámek renesanční podobu. Roku 1851 sem Maxmilián Rakousko-Este pozval redemptoristy; poutní tradice pak vedla ke stavbě baziliky Maria Puchheim, dokončené roku 1890 a povýšené na basilicu minor v roce 1951. Attnang mezitím rostl díky železnici: spojení tratí z něj vytvořilo důležitý uzel a nádraží dalo obci jméno. Válečné zničení roku 1945 přerušilo tento rozvoj, poválečná obnova však vtiskla centru novou podobu. Město dnes připomíná oba kořeny – poutní areál i živý železniční uzel. Městská práva získal Attnang-Puchheim roku 1990."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Attnang-Puchheim – Basilika Maria Puchheim und Eisenbahnstadt | Europe Explorer",
    "description": "Entdecken Sie Attnang-Puchheim mit der Wallfahrtsbasilika Maria Puchheim, Schloss Puchheim und seiner Geschichte als Eisenbahnknoten.",
    "kicker": "Eine Stadt aus zwei Geschichten: Wallfahrt und Eisenbahn",
    "lead": "Attnang-Puchheim verbindet den Wallfahrtsort Maria Puchheim mit einem bedeutenden Eisenbahnknoten. Über Puchheim erheben sich die Türme der Basilika; das Renaissanceschloss erinnert an die adelige Vergangenheit.",
    "support": "Entdecken Sie Basilika, Schloss Puchheim und weitere Orte Oberösterreichs auf der Europe-Explorer-Karte.",
    "cta": "Attnang-Puchheim auf der Karte entdecken",
    "storyTitle": "Zwei Orte wachsen zu einer Stadt",
    "factLabel": "Schon gewusst?",
    "fact": "Die Basilika Maria Puchheim wurde 1890 geweiht und 1951 zur Basilica minor erhoben.",
    "imageAlt": "Basilika Maria Puchheim mit ihren beiden Türmen und dem historischen Gebäudekomplex",
    "back": "Zurück zum Oberösterreich-Guide",
    "story": "Puchheim und Attnang hatten zunächst eigene Geschichten und wuchsen später zu einer Stadt zusammen. Puchheim ist seit 1136 urkundlich belegt; jahrhundertelang prägte das Schloss den Ort. Nach einem Brand 1585 wurde es im Renaissancestil wiederaufgebaut. 1851 holte Maximilian von Österreich-Este die Redemptoristen hierher. Die Marienverehrung machte Puchheim zum Wallfahrtsort: Die Basilika Maria Puchheim wurde 1890 geweiht und 1951 zur Basilica minor erhoben. Attnang entwickelte sich mit der Eisenbahn. Eine Kohlebahn und später der Kreuzungspunkt wichtiger Strecken machten den Bahnhof zum Verkehrsknoten. Seit 1890 vereinte sein Name beide Ortsteile. Krieg und Wiederaufbau prägten das heutige Zentrum. Bis heute treffen hier Wallfahrt und Bahnverkehr aufeinander. 1990 erhielt Attnang-Puchheim das Stadtrecht."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Attnang-Puchheim – Maria Puchheim Basilica and railway town | Europe Explorer",
    "description": "Discover Attnang-Puchheim, from the pilgrimage basilica and Renaissance Schloss Puchheim to its story as a major railway junction.",
    "kicker": "A town shaped by pilgrimage and the railway",
    "lead": "Attnang-Puchheim brings together the pilgrimage centre of Maria Puchheim and a busy railway junction. The basilica towers rise above Puchheim, while the Renaissance castle recalls the town’s aristocratic past.",
    "support": "Explore the basilica, Schloss Puchheim and other places in Upper Austria on the Europe Explorer map.",
    "cta": "Explore Attnang-Puchheim on the map",
    "storyTitle": "Two settlements, one shared story",
    "factLabel": "Did you know?",
    "fact": "Maria Puchheim was consecrated in 1890 and raised to the status of a minor basilica in 1951.",
    "imageAlt": "Maria Puchheim Basilica with its twin towers and adjoining historic complex",
    "back": "Back to the Upper Austria guide",
    "story": "Puchheim and Attnang began as separate places before growing into one town. Puchheim is documented from 1136 and was shaped for centuries by its castle. Rebuilt in Renaissance form after a fire in 1585, Schloss Puchheim became a religious centre when Maximilian of Austria-Este invited the Redemptorists here in 1851. Marian devotion made Puchheim a pilgrimage destination. The church was completed in 1890 and became a minor basilica in 1951. Attnang followed another path: a coal railway and the junction of major lines turned its station into a regional hub. From 1890 the station name joined both settlements. Wartime destruction and reconstruction shaped the centre. Pilgrimage heritage and railway life still define the town. Attnang-Puchheim received city status in 1990."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Attnang-Puchheim – basílica de Maria Puchheim y ciudad ferroviaria | Europe Explorer",
    "description": "Descubre Attnang-Puchheim, su basílica de peregrinación, el castillo renacentista y la historia de su importante nudo ferroviario.",
    "kicker": "Una ciudad entre la peregrinación y el ferrocarril",
    "lead": "Attnang-Puchheim reúne el centro de peregrinación de Maria Puchheim y un importante nudo ferroviario. Las torres de la basílica dominan Puchheim y el castillo renacentista recuerda su pasado señorial.",
    "support": "Explora la basílica, Schloss Puchheim y otros lugares de Alta Austria en el mapa de Europe Explorer.",
    "cta": "Explorar Attnang-Puchheim en el mapa",
    "storyTitle": "Dos localidades, una historia compartida",
    "factLabel": "¿Sabías que…?",
    "fact": "La basílica de Maria Puchheim fue consagrada en 1890 y recibió el título de basílica menor en 1951.",
    "imageAlt": "Basílica de Maria Puchheim con sus dos torres y el conjunto histórico adyacente",
    "back": "Volver a la guía de Alta Austria",
    "story": "Puchheim y Attnang tuvieron historias distintas antes de unirse en una sola ciudad. Puchheim aparece documentado desde 1136. Reconstruido en estilo renacentista tras un incendio en 1585, Schloss Puchheim adquirió una función religiosa. En 1851, Maximiliano de Austria-Este invitó a los redentoristas; la devoción mariana convirtió el lugar en centro de peregrinación. La basílica de Maria Puchheim se terminó en 1890 y recibió el título de basílica menor en 1951. Attnang creció gracias al ferrocarril: una línea minera y después el cruce de grandes rutas hicieron de su estación un nudo regional. Desde 1890 el nombre de la estación unió ambos núcleos. La guerra y la reconstrucción dieron forma al centro actual. La ciudad mantiene su doble carácter ferroviario y religioso. Obtuvo rango de ciudad en 1990."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Attnang-Puchheim – basilique Maria Puchheim et ville ferroviaire | Europe Explorer",
    "description": "Découvrez Attnang-Puchheim, sa basilique de pèlerinage, le château Renaissance et son histoire de carrefour ferroviaire.",
    "kicker": "Une ville entre pèlerinage et chemin de fer",
    "lead": "Attnang-Puchheim réunit le lieu de pèlerinage de Maria Puchheim et un important nœud ferroviaire. Les tours de la basilique dominent Puchheim, tandis que le château Renaissance rappelle son passé seigneurial.",
    "support": "Explorez la basilique, Schloss Puchheim et d’autres lieux de Haute-Autriche sur la carte Europe Explorer.",
    "cta": "Explorer Attnang-Puchheim sur la carte",
    "storyTitle": "Deux localités, une histoire commune",
    "factLabel": "Le saviez-vous ?",
    "fact": "La basilique Maria Puchheim fut consacrée en 1890 et élevée au rang de basilique mineure en 1951.",
    "imageAlt": "Basilique Maria Puchheim et ses deux tours, avec le complexe historique attenant",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Puchheim et Attnang ont d’abord suivi des histoires distinctes avant de former une seule ville. Puchheim est attesté depuis 1136. Reconstruit dans le style Renaissance après un incendie en 1585, Schloss Puchheim devint aussi un centre religieux. En 1851, Maximilien d’Autriche-Este invita les rédemptoristes à s’y installer. Le culte marial fit de Puchheim un lieu de pèlerinage ; la basilique fut achevée en 1890 et élevée au rang de basilique mineure en 1951. Attnang se développa grâce au rail : une ligne minière, puis le croisement de grandes voies ferrées, firent de sa gare un nœud régional. En 1890, le nom de la gare réunit les deux localités. La guerre et la reconstruction façonnèrent le centre actuel. La ville associe toujours pèlerinage et chemin de fer. Attnang-Puchheim devint ville en 1990."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Attnang-Puchheim – basilica Maria Puchheim e città ferroviaria | Europe Explorer",
    "description": "Scopri Attnang-Puchheim: la basilica di pellegrinaggio, il castello rinascimentale e la storia del suo nodo ferroviario.",
    "kicker": "Una città tra pellegrinaggio e ferrovia",
    "lead": "Attnang-Puchheim unisce il centro di pellegrinaggio di Maria Puchheim a un importante nodo ferroviario. Le torri della basilica dominano Puchheim, mentre il castello rinascimentale ricorda il passato signorile.",
    "support": "Esplora la basilica, Schloss Puchheim e altri luoghi dell’Alta Austria sulla mappa di Europe Explorer.",
    "cta": "Esplora Attnang-Puchheim sulla mappa",
    "storyTitle": "Due località, una storia condivisa",
    "factLabel": "Lo sapevi?",
    "fact": "La basilica Maria Puchheim fu consacrata nel 1890 e nel 1951 elevata a basilica minore.",
    "imageAlt": "Basilica Maria Puchheim con le sue due torri e il complesso storico adiacente",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Puchheim e Attnang ebbero storie diverse prima di unirsi in un’unica città. Puchheim è documentata dal 1136 e per secoli fu segnata dal castello. Ricostruito in forme rinascimentali dopo un incendio nel 1585, Schloss Puchheim divenne anche un centro religioso. Nel 1851 Massimiliano d’Austria-Este invitò qui i redentoristi; la devozione mariana trasformò Puchheim in meta di pellegrinaggio. La basilica Maria Puchheim fu completata nel 1890 e nel 1951 elevata a basilica minore. Attnang crebbe grazie alla ferrovia: una linea mineraria e poi l’incrocio di grandi tratte fecero della stazione un nodo regionale. Dal 1890 il nome della stazione unì i due insediamenti. La ricostruzione ridiede forma al centro. Pellegrinaggio e ferrovia ne definiscono il carattere. Ottenne lo status di città nel 1990."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Attnang-Puchheim – basiliek Maria Puchheim en spoorwegstad | Europe Explorer",
    "description": "Ontdek Attnang-Puchheim met de bedevaartbasiliek Maria Puchheim, Schloss Puchheim en zijn geschiedenis als spoorwegknooppunt.",
    "kicker": "Een stad gevormd door bedevaart en spoorwegen",
    "lead": "Attnang-Puchheim verbindt het bedevaartsoord Maria Puchheim met een belangrijk spoorwegknooppunt. De torens van de basiliek steken boven Puchheim uit en het renaissanceslot herinnert aan het adellijke verleden.",
    "support": "Verken de basiliek, Schloss Puchheim en andere plekken in Opper-Oostenrijk op de Europe Explorer-kaart.",
    "cta": "Ontdek Attnang-Puchheim op de kaart",
    "storyTitle": "Twee plaatsen, één gedeelde geschiedenis",
    "factLabel": "Wist je dat?",
    "fact": "De basiliek Maria Puchheim werd in 1890 ingewijd en kreeg in 1951 de titel basilica minor.",
    "imageAlt": "Basiliek Maria Puchheim met de twee torens en het aangrenzende historische complex",
    "back": "Terug naar de gids voor Opper-Oostenrijk",
    "story": "Puchheim en Attnang hadden eerst een eigen geschiedenis en groeiden later samen tot één stad. Puchheim wordt al in 1136 vermeld en werd eeuwenlang bepaald door het kasteel. Na een brand in 1585 kreeg Schloss Puchheim zijn renaissancistische vorm. In 1851 nodigde Maximilian van Oostenrijk-Este de redemptoristen uit; de Mariaverering maakte Puchheim tot bedevaartsoord. De basiliek Maria Puchheim werd in 1890 voltooid en kreeg in 1951 de titel basilica minor. Attnang ontwikkelde zich dankzij de spoorwegen. Een kolenspoorlijn en later het kruispunt van grote lijnen maakten het station tot regionaal knooppunt. In 1890 verenigde de stationsnaam beide plaatsen. De wederopbouw bepaalde het huidige centrum. Bedevaart en spoorwegen kenmerken de stad nog altijd. In 1990 kreeg Attnang-Puchheim stadsrechten."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Attnang-Puchheim</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Attnang-Puchheim',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.05425, longitude: 13.772583 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Attnang-Puchheim', item: canonical }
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Attnang-Puchheim</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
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
