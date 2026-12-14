import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/slovakia/michalovce'
const CITY = { lat: '48.755833', lon: '21.918333' }
const CENTER = { lat: '48.757222', lon: '21.925278', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/9/9d/Szt%C3%A1ray_mansion%2C_Michalovce_-_view_from_the_south%2C_from_the_open_main_gate%2C_after_the_2010s_reconstruction%2C_autumn_%28November_2022%29.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Szt%C3%A1ray_mansion,_Michalovce_-_view_from_the_south,_from_the_open_main_gate,_after_the_2010s_reconstruction,_autumn_(November_2022).jpg",
  "author": "ZemplinTemplar",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
}
const COUNTRY = {
  "cs": "Slovensko",
  "de": "Slowakei",
  "en": "Slovakia",
  "es": "Eslovaquia",
  "fr": "Slovaquie",
  "it": "Slovacchia",
  "nl": "Slowakije"
}
const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "title": "Michalovce – historické srdce Dolního Zemplína | Europe Explorer",
    "description": "Objevte Michalovce na řece Laborec: kaštieľ Sztárayů, Zemplínské muzeum, středověké tržní dějiny a krajinu Zemplínské šíravy.",
    "kicker": "Historické město na prahu Zemplínské šíravy",
    "lead": "Michalovce spojují příběh středověkého obchodního centra, šlechtického sídla a živého města na řece Laborec. Kaštieľ Sztárayů dnes ukrývá Zemplínské muzeum a připomíná proměny celého regionu.",
    "support": "Na mapě Europe Exploreru si otevřete historické centrum Michalovců a prohlédnete si město v krajině dolního Zemplína.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od středověkého trhu k sídlu Zemplínského muzea",
    "factLabel": "Věděli jste?",
    "fact": "Kaštieľ Sztárayů stojí na místě někdejšího vodního hradu a od roku 1957 v něm sídlí Zemplínské muzeum.",
    "imageAlt": "Kaštieľ Sztárayů v Michalovcích, dnes sídlo Zemplínského muzea",
    "back": "Zpět na Slovensko",
    "story": "Michalovce leží na řece Laborec v srdci Dolního Zemplína. Nejstarší známá písemná zmínka pochází z roku 1244, ale město tehdy nebylo nově založeno: listina zachytila již existující sídlo a centrum šlechtického panství. V 15. století se Michalovce staly nejvýznamnějším tržním střediskem východoslovenské nížiny. Jejich dějiny jsou úzce spojené s rodem Sztárayů a kaštieľem, který vznikl přestavbou někdejšího vodního hradu. Gotické jádro postupně proměnily renesanční, barokní a klasicistní úpravy; od roku 1957 zde sídlí Zemplínske múzeum. Roku 1865 se tu sešlo šestnáct ortodoxních rabínů a osm jejich zástupců na takzvané Michalovské synodě, významné události dějin uherského židovstva. Nedaleko města se otevírá krajina Zemplínské šíravy a Vihorlatu."
  },
  "de": {
    "locale": "de_SK",
    "title": "Michalovce – das historische Herz von Unter-Zemplín | Europe Explorer",
    "description": "Entdecken Sie Michalovce am Laborec: das Sztáray-Schloss mit dem Zemplín-Museum, die Marktgeschichte und die Landschaft der Zemplínska šírava.",
    "kicker": "Historische Stadt am Tor zum Stausee Zemplínska šírava",
    "lead": "Michalovce verbindet die Geschichte eines mittelalterlichen Handelszentrums mit einem Adelssitz und einer lebendigen Stadt am Laborec. Das Schloss der Familie Sztáray beherbergt heute das Zemplín-Museum.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das historische Zentrum von Michalovce und seine Lage in der Landschaft von Unter-Zemplín.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Vom mittelalterlichen Markt zum Zemplín-Museum",
    "factLabel": "Schon gewusst?",
    "fact": "Das Schloss der Sztáray steht auf dem Gelände einer früheren Wasserburg und beherbergt seit 1957 das Zemplín-Museum.",
    "imageAlt": "Das Sztáray-Schloss in Michalovce, heute Sitz des Zemplín-Museums",
    "back": "Zurück zur Slowakei",
    "story": "Michalovce liegt am Laborec im Herzen des Unteren Zemplín. Die erste schriftliche Erwähnung von 1244 belegt einen bestehenden Ort, keine Neugründung. Im 15. Jahrhundert wurde Michalovce zum bedeutendsten Marktzentrum des Ostslowakischen Tieflands. Eng verbunden ist die Stadt mit der Familie Sztáray und ihrem Schloss, das aus einer früheren Wasserburg hervorging. Auf den gotischen Ursprung folgten Umgestaltungen in Renaissance, Barock und Klassizismus. Seit 1957 beherbergt das Gebäude das Zemplín-Museum. Auch in der Geschichte des ungarischen Judentums hat die Stadt einen besonderen Platz: 1865 kamen hier sechzehn orthodoxe Rabbiner und acht Vertreter zur sogenannten Michalovcer Synode zusammen. In der Umgebung liegen der Stausee Zemplínska šírava und das Vihorlat-Gebirge."
  },
  "en": {
    "locale": "en_SK",
    "title": "Michalovce – the historic heart of Lower Zemplín | Europe Explorer",
    "description": "Explore Michalovce on the Laborec: the Sztáray manor and Zemplín Museum, its medieval market past and the nearby Zemplínska šírava landscape.",
    "kicker": "A historic town at the gateway to Zemplínska šírava",
    "lead": "Michalovce brings together the story of a medieval market centre, an aristocratic manor and a lively town on the Laborec River. The Sztáray manor now houses the Zemplín Museum and reflects the region’s layered past.",
    "support": "Open Michalovce on the Europe Explorer map to explore its historic centre and setting in the Lower Zemplín landscape.",
    "cta": "Explore on the map",
    "storyTitle": "From medieval market town to the Zemplín Museum",
    "factLabel": "Did you know?",
    "fact": "The Sztáray manor stands on the site of an earlier water castle and has housed the Zemplín Museum since 1957.",
    "imageAlt": "The Sztáray manor house in Michalovce, now home to the Zemplín Museum",
    "back": "Back to Slovakia",
    "story": "Michalovce stands on the Laborec River in the heart of Lower Zemplín. A record from 1244 documents an existing settlement, not the town’s foundation. In the fifteenth century, it became the leading market centre of the East Slovak Lowland. The town’s story is closely linked to the Sztáray family and their manor house, developed from an earlier water castle. Its Gothic origins were reshaped by Renaissance, Baroque and Neoclassical alterations. Since 1957, the building has housed the Zemplín Museum. Michalovce also holds a distinctive place in the history of Hungarian Jewry: in 1865, sixteen Orthodox rabbis and eight representatives gathered here for the meeting known as the Michalovce Synod. Nearby, the landscape opens towards the Zemplínska šírava reservoir and the Vihorlat hills."
  },
  "es": {
    "locale": "es_SK",
    "title": "Michalovce – corazón histórico del Bajo Zemplín | Europe Explorer",
    "description": "Descubre Michalovce junto al Laborec: la mansión Sztáray y el Museo de Zemplín, su pasado comercial medieval y Zemplínska šírava.",
    "kicker": "Ciudad histórica a las puertas de Zemplínska šírava",
    "lead": "Michalovce reúne la historia de un mercado medieval, una residencia nobiliaria y una ciudad activa junto al río Laborec. La mansión Sztáray alberga hoy el Museo de Zemplín y conserva la memoria de la región.",
    "support": "Abre Michalovce en el mapa de Europe Explorer para explorar su centro histórico y el paisaje del Bajo Zemplín.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De mercado medieval a sede del Museo de Zemplín",
    "factLabel": "¿Sabías que…?",
    "fact": "La mansión Sztáray se levanta sobre el emplazamiento de un antiguo castillo de agua y alberga el Museo de Zemplín desde 1957.",
    "imageAlt": "Mansión Sztáray en Michalovce, hoy sede del Museo de Zemplín",
    "back": "Volver a Eslovaquia",
    "story": "Michalovce se encuentra junto al Laborec, en el corazón del Bajo Zemplín. Su primera referencia escrita conocida data de 1244 y documenta un asentamiento ya existente, no su fundación. En el siglo XV se convirtió en el principal mercado de la llanura oriental eslovaca. Su historia está ligada a la familia Sztáray y a su mansión, levantada sobre un antiguo castillo de agua. El edificio, de origen gótico, recibió después reformas renacentistas, barrocas y neoclásicas. Desde 1957 alberga el Museo de Zemplín. La ciudad ocupa también un lugar singular en la historia del judaísmo húngaro: en 1865 se reunieron aquí dieciséis rabinos ortodoxos y ocho representantes en la llamada Sinod de Michalovce. En los alrededores se extienden el embalse de Zemplínska šírava y las colinas de Vihorlat."
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Michalovce – le cœur historique du Bas-Zemplín | Europe Explorer",
    "description": "Découvrez Michalovce sur le Laborec : le manoir Sztáray et le musée de Zemplín, son passé marchand médiéval et le paysage de Zemplínska šírava.",
    "kicker": "Une ville historique aux portes du réservoir de Zemplínska šírava",
    "lead": "Michalovce réunit l’histoire d’un marché médiéval, d’une résidence noble et d’une ville vivante au bord du Laborec. Le manoir Sztáray abrite aujourd’hui le musée de Zemplín et raconte les transformations de la région.",
    "support": "Ouvrez Michalovce sur la carte Europe Explorer pour découvrir son centre historique et le paysage du Bas-Zemplín.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Du marché médiéval au musée de Zemplín",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le manoir Sztáray occupe le site d’un ancien château d’eau et abrite le musée de Zemplín depuis 1957.",
    "imageAlt": "Le manoir Sztáray à Michalovce, aujourd’hui siège du musée de Zemplín",
    "back": "Retour en Slovaquie",
    "story": "Michalovce s’étend au bord du Laborec, au cœur du Bas-Zemplín. Sa plus ancienne mention écrite connue date de 1244 et atteste un établissement déjà existant, non la fondation de la ville. Au XVe siècle, Michalovce devint le principal centre de marché de la plaine orientale slovaque. Son histoire est liée à la famille Sztáray et à son manoir, aménagé sur le site d’un ancien château d’eau. D’origine gothique, l’édifice fut remanié aux époques Renaissance, baroque et néoclassique. Il accueille le musée de Zemplín depuis 1957. La ville occupe aussi une place particulière dans l’histoire du judaïsme hongrois : en 1865, seize rabbins orthodoxes et huit représentants s’y réunirent lors du synode de Michalovce. À proximité s’étendent le réservoir de Zemplínska šírava et les collines du Vihorlat."
  },
  "it": {
    "locale": "it_SK",
    "title": "Michalovce – il cuore storico dello Zemplín inferiore | Europe Explorer",
    "description": "Scopri Michalovce sul Laborec: il castello Sztáray con il Museo dello Zemplín, il passato mercantile medievale e il paesaggio di Zemplínska šírava.",
    "kicker": "Una città storica alle porte di Zemplínska šírava",
    "lead": "Michalovce unisce la storia di un mercato medievale, di una residenza nobiliare e di una città vivace sulle rive del Laborec. Il castello Sztáray ospita oggi il Museo dello Zemplín e racconta le trasformazioni della regione.",
    "support": "Apri Michalovce sulla mappa di Europe Explorer per esplorare il centro storico e il paesaggio dello Zemplín inferiore.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Dal mercato medievale al Museo dello Zemplín",
    "factLabel": "Lo sapevi?",
    "fact": "Il castello Sztáray sorge sul sito di una precedente fortezza d’acqua e ospita il Museo dello Zemplín dal 1957.",
    "imageAlt": "Il castello Sztáray a Michalovce, oggi sede del Museo dello Zemplín",
    "back": "Torna in Slovacchia",
    "story": "Michalovce sorge sul Laborec, nel cuore dello Zemplín inferiore. La prima attestazione scritta conosciuta risale al 1244 e documenta un insediamento già esistente, non la fondazione della città. Nel XV secolo divenne il principale mercato della pianura slovacca orientale. La sua storia è legata alla famiglia Sztáray e al loro castello, sorto sul sito di una precedente fortezza d’acqua. Alla struttura gotica si aggiunsero trasformazioni rinascimentali, barocche e neoclassiche. Dal 1957 l’edificio ospita il Museo dello Zemplín. La città ha anche un posto particolare nella storia dell’ebraismo ungherese: nel 1865 vi si riunirono sedici rabbini ortodossi e otto rappresentanti nella cosiddetta Sinodo di Michalovce. Nei dintorni si aprono il bacino di Zemplínska šírava e i rilievi del Vihorlat."
  },
  "nl": {
    "locale": "nl_SK",
    "title": "Michalovce – het historische hart van Neder-Zemplín | Europe Explorer",
    "description": "Ontdek Michalovce aan de Laborec: het Sztáray-landhuis met het Zemplínmuseum, het middeleeuwse marktverleden en Zemplínska šírava.",
    "kicker": "Historische stad aan de poort van Zemplínska šírava",
    "lead": "Michalovce verbindt het verhaal van een middeleeuws marktcentrum met een adellijk landhuis en een levendige stad aan de Laborec. Het Sztáray-landhuis huisvest nu het Zemplínmuseum en vertelt over de geschiedenis van de streek.",
    "support": "Open Michalovce op de Europe Explorer-kaart en ontdek het historische centrum en het landschap van Neder-Zemplín.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van middeleeuwse marktstad tot Zemplínmuseum",
    "factLabel": "Wist je dat?",
    "fact": "Het Sztáray-landhuis staat op de plek van een voormalig waterkasteel en huisvest sinds 1957 het Zemplínmuseum.",
    "imageAlt": "Het Sztáray-landhuis in Michalovce, nu het Zemplínmuseum",
    "back": "Terug naar Slowakije",
    "story": "Michalovce ligt aan de Laborec, in het hart van Neder-Zemplín. Een vermelding uit 1244 bewijst dat de nederzetting al bestond; het is geen stichtingsdatum. In de vijftiende eeuw werd Michalovce het belangrijkste marktcentrum van de Oost-Slowaakse Laagvlakte. De stad is nauw verbonden met de familie Sztáray en hun landhuis, gebouwd op de plek van een voormalig waterkasteel. Het gotische gebouw kreeg later renaissance-, barokke en neoclassicistische aanpassingen. Sinds 1957 is het Zemplínmuseum er gevestigd. Ook in het Hongaarse jodendom speelt de stad een rol: in 1865 kwamen hier zestien orthodoxe rabbijnen en acht vertegenwoordigers bijeen voor de Synode van Michalovce. Vlakbij liggen het stuwmeer Zemplínska šírava en de heuvels van het Vihorlatgebergte."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const region = regionRegistry.regions.find(item => item.id === 'sk-kosice-region')
  if (!region || region.record_status !== 'active' || !['source_implemented', 'published'].includes(region.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }
  const t = LANGS[lang]
  const regionName = region.localized_names?.[lang] || region.name
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = SITE + '/' + lang + region.route
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' },
    { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
    { '@type': 'ListItem', position: 3, name: 'Michalovce', item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Michalovce', alternateName: ['Nagymihály'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: Number(CITY.lat), longitude: Number(CITY.lon) }, containedInPlace: { '@type': 'AdministrativeArea', name: regionName } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/slovakia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region.route}">${escapeHtml(regionName)}</a><span aria-hidden="true">›</span><span aria-current="page">Michalovce</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Michalovce</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1600" height="1200" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/slovakia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
