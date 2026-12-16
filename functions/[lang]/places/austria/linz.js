import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/linz'
const DESTINATION_ID = 'at-linz'
const CENTER = { lat: '48.305539', lon: '14.287057', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/e/e8/Hauptplatz_in_Linz_%282025%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Hauptplatz_in_Linz_(2025).jpg',
  author: 'Brataffe',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  width: 1642,
  height: 1231
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Linz – historické srdce Horního Rakouska na Dunaji | Europe Explorer",
    "description": "Objevte Linec: historické náměstí Hauptplatz, sloup Nejsvětější Trojice, zámek, římské kořeny a současnou kulturní scénu na Dunaji.",
    "kicker": "Město na Dunaji mezi římskou minulostí a současnou kulturou",
    "lead": "Linz, česky Linec, spojuje historické centrum kolem rozlehlého Hauptplatzu s římskými kořeny, výhledem od městského zámku a živou kulturní scénou na Dunaji.",
    "support": "Prozkoumejte Hauptplatz, staré město, zámek i kulturní nábřeží na mapě Europe Exploreru.",
    "cta": "Prozkoumat Linz na mapě",
    "storyTitle": "Na dunajském ohybu od římské pevnosti k městu kultury",
    "factLabel": "Věděli jste?",
    "fact": "Sloup Nejsvětější Trojice na Hauptplatzu měří přibližně 20 metrů a byl dokončen roku 1723.",
    "imageAlt": "Hlavní náměstí Hauptplatz v Linci se sloupem Nejsvětější Trojice a historickými domy",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Linz vyrostl na dunajském ohybu, který už v římské době střežila pevnost Lentia. Jméno města se v písemných pramenech objevuje roku 799; městské centrum se rozvíjelo hlavně ve 13. století kolem dnešního Hauptplatzu. Ten má přibližně 13 200 m² a patří k největším uzavřeným městským náměstím v Rakousku. Jeho barokní dominantou je dvacet metrů vysoký sloup Nejsvětější Trojice, dokončený roku 1723 jako poděkování za překonané pohromy. Nedaleký Landhaus připomíná renesanční období i Johannesa Keplera, který zde v letech 1612–1626 vyučoval matematiku. Nad starým městem se zvedá zámek; nábřeží Dunaje dnes spojuje muzea, umění a digitální kulturu. Linz propojuje římské stopy, historické obchodní centrum a současnou kulturní scénu."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Linz – historische Donaustadt und Kulturzentrum Oberösterreichs | Europe Explorer",
    "description": "Entdecken Sie Linz: den Hauptplatz mit Dreifaltigkeitssäule, die Altstadt, das Schloss, römische Spuren und die heutige Kulturszene an der Donau.",
    "kicker": "Eine Donaustadt zwischen römischer Geschichte und Gegenwartskultur",
    "lead": "Linz verbindet die historische Altstadt rund um den weiten Hauptplatz mit römischen Wurzeln, dem Schloss über der Stadt und einer lebendigen Kulturszene an der Donau.",
    "support": "Entdecken Sie Hauptplatz, Altstadt, Schloss und das Kulturleben am Donauufer auf der Europe-Explorer-Karte.",
    "cta": "Linz auf der Karte entdecken",
    "storyTitle": "An der Donau: vom römischen Kastell zur Kulturstadt",
    "factLabel": "Schon gewusst?",
    "fact": "Die Dreifaltigkeitssäule am Hauptplatz ist rund 20 Meter hoch und wurde 1723 vollendet.",
    "imageAlt": "Der Linzer Hauptplatz mit der Dreifaltigkeitssäule und historischen Bürgerhäusern",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "Linz entstand an einer Biegung der Donau, die in römischer Zeit vom Kastell Lentia bewacht wurde. Der Name erscheint 799 erstmals in einer schriftlichen Quelle; das Zentrum entwickelte sich vor allem im 13. Jahrhundert rund um den Hauptplatz. Mit etwa 13.200 Quadratmetern zählt er zu Österreichs größten geschlossenen Stadtplätzen. Sein barocker Mittelpunkt ist die zwanzig Meter hohe Dreifaltigkeitssäule, 1723 als Dank für das Überstehen von Katastrophen vollendet. Das nahe Landhaus erinnert an die Renaissance und Johannes Kepler, der hier von 1612 bis 1626 Mathematik unterrichtete. Über der Altstadt erhebt sich das Schloss; am Donauufer prägen Museen, Kunst und digitale Kultur das Stadtbild. Römische Spuren, Handelsgeschichte und eine lebendige Kulturszene verleihen Linz seinen Charakter."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Linz – historic Danube city and cultural heart of Upper Austria | Europe Explorer",
    "description": "Discover Linz: Hauptplatz and its Trinity Column, the old town, Linz Castle, Roman roots and the city’s contemporary culture on the Danube.",
    "kicker": "A Danube city shaped by Roman history and contemporary culture",
    "lead": "Linz brings together a historic centre around the spacious Hauptplatz, traces of its Roman past, a castle above the old town and a lively cultural scene along the Danube.",
    "support": "Explore Hauptplatz, the old town, Linz Castle and the cultural waterfront on the Europe Explorer map.",
    "cta": "Explore Linz on the map",
    "storyTitle": "From Roman fort to cultural city on the Danube",
    "factLabel": "Did you know?",
    "fact": "The Trinity Column on Hauptplatz is about 20 metres high and was completed in 1723.",
    "imageAlt": "Linz Main Square with the Trinity Column and historic buildings",
    "back": "Back to the Upper Austria guide",
    "story": "Linz grew around a bend in the Danube, a strategic crossing watched by the Roman fort of Lentia. The city’s name appears in a written record in 799; its urban centre took shape mainly in the thirteenth century around today’s Hauptplatz. Covering about 13,200 square metres, the square is among Austria’s largest enclosed urban squares. Its Baroque centrepiece is the twenty-metre-high Trinity Column, completed in 1723 in gratitude for deliverance from disaster. Nearby, the Renaissance Landhaus recalls Johannes Kepler, who taught mathematics here from 1612 to 1626. Linz Castle rises above the old town, while museums, art and digital culture animate the Danube waterfront. Its identity lies in the meeting of Roman traces, trade and contemporary culture."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Linz – ciudad histórica del Danubio y corazón cultural de Alta Austria | Europe Explorer",
    "description": "Descubre Linz: la Hauptplatz y su columna de la Trinidad, el casco antiguo, el castillo, las huellas romanas y la cultura actual junto al Danubio.",
    "kicker": "Una ciudad del Danubio entre la historia romana y la cultura actual",
    "lead": "Linz reúne un centro histórico en torno a la amplia Hauptplatz, vestigios de su pasado romano, un castillo sobre el casco antiguo y una escena cultural junto al Danubio.",
    "support": "Explora la Hauptplatz, el casco antiguo, el castillo y la ribera cultural en el mapa de Europe Explorer.",
    "cta": "Explorar Linz en el mapa",
    "storyTitle": "Del fuerte romano a la ciudad cultural del Danubio",
    "factLabel": "¿Sabías que…?",
    "fact": "La columna de la Santísima Trinidad de la Hauptplatz mide unos 20 metros y se terminó en 1723.",
    "imageAlt": "La plaza principal Hauptplatz de Linz con la columna de la Trinidad y edificios históricos",
    "back": "Volver a la guía de Alta Austria",
    "story": "Linz creció junto a un meandro del Danubio, un paso estratégico que ya vigilaba el fuerte romano de Lentia. El nombre aparece en un documento del año 799; su centro urbano tomó forma sobre todo en el siglo XIII alrededor de la actual Hauptplatz. Con unos 13.200 metros cuadrados, es una de las plazas cerradas más grandes de Austria. Su centro barroco es la columna de la Santísima Trinidad, de veinte metros, terminada en 1723 como agradecimiento por superar calamidades. El cercano Landhaus recuerda el Renacimiento y a Johannes Kepler, que enseñó matemáticas allí entre 1612 y 1626. El castillo domina el casco antiguo; la ribera del Danubio reúne hoy museos, arte y cultura digital. Linz combina huellas romanas, patrimonio comercial y creatividad contemporánea."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Linz – ville historique du Danube et cœur culturel de Haute-Autriche | Europe Explorer",
    "description": "Découvrez Linz : la Hauptplatz et sa colonne de la Trinité, la vieille ville, le château, les traces romaines et la culture contemporaine au bord du Danube.",
    "kicker": "Une ville du Danube entre héritage romain et culture contemporaine",
    "lead": "Linz associe un centre historique autour de la vaste Hauptplatz, des traces de son passé romain, un château dominant la vieille ville et une scène culturelle vivante sur le Danube.",
    "support": "Explorez la Hauptplatz, la vieille ville, le château et les quais culturels sur la carte Europe Explorer.",
    "cta": "Explorer Linz sur la carte",
    "storyTitle": "Du fort romain à la ville culturelle du Danube",
    "factLabel": "Le saviez-vous ?",
    "fact": "La colonne de la Sainte-Trinité sur la Hauptplatz mesure environ 20 mètres et fut achevée en 1723.",
    "imageAlt": "La place principale de Linz avec la colonne de la Trinité et les façades historiques",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Linz s’est développée au bord d’un méandre du Danube, passage stratégique déjà surveillé par le fort romain de Lentia. Le nom de la ville apparaît dans un document en 799 ; son centre s’est structuré au XIIIe siècle autour de l’actuelle Hauptplatz. Avec environ 13 200 m², cette place compte parmi les plus grandes places fermées d’Autriche. Son cœur baroque est la colonne de la Sainte-Trinité, haute de vingt mètres et achevée en 1723 après plusieurs catastrophes. Le Landhaus voisin rappelle la Renaissance et Johannes Kepler, qui y enseigna les mathématiques de 1612 à 1626. Le château domine la vieille ville ; les rives du Danube accueillent musées, art et culture numérique. Linz associe traces romaines, héritage marchand et création contemporaine."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Linz – città storica sul Danubio e cuore culturale dell’Alta Austria | Europe Explorer",
    "description": "Scopri Linz: Hauptplatz e la colonna della Trinità, il centro storico, il castello, le tracce romane e la cultura contemporanea sul Danubio.",
    "kicker": "Una città sul Danubio tra eredità romana e cultura contemporanea",
    "lead": "Linz unisce il centro storico attorno alla vasta Hauptplatz, le tracce del passato romano, il castello che domina la città e una vivace scena culturale lungo il Danubio.",
    "support": "Esplora Hauptplatz, il centro storico, il castello e il lungofiume culturale sulla mappa di Europe Explorer.",
    "cta": "Esplora Linz sulla mappa",
    "storyTitle": "Dal forte romano alla città culturale sul Danubio",
    "factLabel": "Lo sapevi?",
    "fact": "La colonna barocca della Santissima Trinità in Hauptplatz è alta circa 20 metri e fu completata nel 1723.",
    "imageAlt": "La piazza principale Hauptplatz di Linz con la colonna della Trinità e gli edifici storici",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Linz si è sviluppata presso un’ansa del Danubio, passaggio strategico già sorvegliato dal forte romano di Lentia. Il nome della città compare in un documento dell’anno 799; il centro prese forma soprattutto nel XIII secolo attorno all’attuale Hauptplatz. Con circa 13.200 metri quadrati, la piazza è una delle più grandi piazze chiuse dell’Austria. Al centro si innalza la colonna barocca della Santissima Trinità, alta venti metri e completata nel 1723 dopo varie calamità. Il vicino Landhaus ricorda il Rinascimento e Johannes Kepler, che vi insegnò matematica dal 1612 al 1626. Il castello domina il centro storico; lungo il Danubio musei, arte e cultura digitale raccontano la Linz contemporanea. La città unisce tracce romane, memoria commerciale e creatività attuale."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Linz – historische Donau-stad en cultureel hart van Opper-Oostenrijk | Europe Explorer",
    "description": "Ontdek Linz: het Hauptplatz met de Drievuldigheidszuil, de oude stad, het kasteel, Romeinse sporen en hedendaagse cultuur aan de Donau.",
    "kicker": "Een Donau-stad tussen Romeins verleden en hedendaagse cultuur",
    "lead": "Linz verbindt een historisch centrum rond het ruime Hauptplatz met Romeinse sporen, een kasteel boven de oude stad en een levendige culturele scène langs de Donau.",
    "support": "Ontdek het Hauptplatz, de oude stad, het kasteel en de culturele Donau-oever op de Europe Explorer-kaart.",
    "cta": "Ontdek Linz op de kaart",
    "storyTitle": "Van Romeins fort tot culturele stad aan de Donau",
    "factLabel": "Wist je dat?",
    "fact": "De Drievuldigheidszuil op het Hauptplatz is ongeveer 20 meter hoog en werd in 1723 voltooid.",
    "imageAlt": "Het centrale plein Hauptplatz in Linz met de Drievuldigheidszuil en historische gevels",
    "back": "Terug naar de gids van Opper-Oostenrijk",
    "story": "Linz groeide aan een bocht van de Donau, een doorgang die in de Romeinse tijd al werd bewaakt door het fort Lentia. De stadsnaam staat voor het eerst in een bron uit 799; het centrum kreeg vooral in de dertiende eeuw vorm rond het huidige Hauptplatz. Met ongeveer 13.200 vierkante meter behoort dit plein tot de grootste omsloten stadspleinen van Oostenrijk. Het barokke middelpunt is de twintig meter hoge Drievuldigheidszuil, voltooid in 1723 uit dankbaarheid na rampen. Het nabijgelegen Landhaus herinnert aan de renaissance en Johannes Kepler, die hier van 1612 tot 1626 wiskunde doceerde. Boven de oude stad ligt het kasteel; langs de Donau bepalen musea, kunst en digitale cultuur het hedendaagse Linz. Romeinse sporen, handel en creativiteit geven de stad haar karakter."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Linz</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Linz',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.305539, longitude: 14.287057 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Linz', item: canonical }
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Linz</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1642" height="1231" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
