import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/nauders'
const DESTINATION_ID = 'at-nauders'
const CENTER = { lat: '46.891223', lon: '10.501921', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/tirol-region'
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Schloss_Naudersberg_16.9.2012.JPG?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:Schloss_Naudersberg_16.9.2012.JPG',
  author: 'Stefan (Citylights)',
  license: 'CC BY-SA 3.0 AT',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0/at/',
  width: 1280,
  height: 852
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Tyrolsko",
    "title": "Nauders – horská obec u Reschenpassu a hrad Naudersberg | Europe Explorer",
    "description": "Poznejte Nauders v Tyrolsku: horskou obec na historické Via Claudia Augusta, hrad Schloss Naudersberg a pevnost střežící Reschenpass.",
    "kicker": "Horská obec na staré římské cestě přes Alpy",
    "lead": "Nauders leží na slunném tyrolském plató nad údolím Innu, kousek od Reschenpassu a trojmezí Rakouska, Itálie a Švýcarska. Nad historickou obcí se zvedá hrad Naudersberg, někdejší sídlo zemského soudu.",
    "support": "Prozkoumejte hrad, historické cesty přes Reschenpass i alpskou krajinu kolem Nauders na mapě Europe Exploreru.",
    "cta": "Prozkoumat Nauders na mapě",
    "storyTitle": "Místo, kde se po staletí překračovaly Alpy",
    "factLabel": "Věděli jste?",
    "fact": "Schloss Naudersberg bylo do roku 1919 sídlem zemského soudu; první písemná zmínka o hradu pochází z roku 1325.",
    "imageAlt": "Schloss Naudersberg, historický hrad na kopci nad tyrolskou obcí Nauders",
    "back": "Zpět na průvodce Rakouskem",
    "story": "Nauders leží ve výšce přibližně 1 394 metrů na strategickém plató severně od Reschenpassu. Už římská Via Claudia Augusta spojovala přes tento průsmyk severní Itálii s oblastí dnešního Augsburgu a po staletí tudy proudili obchodníci, poutníci i vojska. Obec je písemně doložena roku 1150 a její poloha mezi Tyrolskem, Engadinem a Vinschgau jí vtiskla osobitý pohraniční charakter. Nad střechami se tyčí Schloss Naudersberg, zemská soudní pevnost vybudovaná na počátku 14. století a poprvé zmíněná roku 1325. Do roku 1919 sloužila jako sídlo soudu a dalších úřadů; v jejích historických místnostech dnes návštěvníci poznávají soudní kanceláře, kapli i někdejší vězeňské prostory. Nedaleko leží také Festung Nauders, obranná stavba z 19. století, která kontrolovala úzký průchod do údolí."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Tirol",
    "title": "Nauders – Bergort am Reschenpass und Schloss Naudersberg | Europe Explorer",
    "description": "Entdecken Sie Nauders in Tirol: den Bergort an der historischen Via Claudia Augusta, Schloss Naudersberg und die Festung am Reschenpass.",
    "kicker": "Ein Tiroler Bergort an der alten Römerstraße über die Alpen",
    "lead": "Nauders liegt auf einem sonnigen Hochplateau über dem Inntal, nahe dem Reschenpass und dem Dreiländereck Österreich–Italien–Schweiz. Über dem historischen Ort erhebt sich Schloss Naudersberg, einst Sitz des Landgerichts.",
    "support": "Entdecken Sie Schloss, historische Alpenwege und die Berglandschaft rund um Nauders auf der Europe-Explorer-Karte.",
    "cta": "Nauders auf der Karte entdecken",
    "storyTitle": "Ein Ort an einer jahrhundertealten Alpenroute",
    "factLabel": "Schon gewusst?",
    "fact": "Schloss Naudersberg war bis 1919 Sitz des Landgerichts; erstmals urkundlich erwähnt wurde die Burg 1325.",
    "imageAlt": "Schloss Naudersberg, die historische Burg auf einem Hügel über dem Tiroler Ort Nauders",
    "back": "Zurück zum Österreich-Reiseführer",
    "story": "Nauders liegt auf rund 1.394 Metern Höhe auf einem strategisch gelegenen Hochplateau nördlich des Reschenpasses. Schon die römische Via Claudia Augusta verband über diesen Alpenübergang Norditalien mit dem Gebiet des heutigen Augsburg. Jahrhundertelang zogen Händler, Reisende und Heere durch die Region. Der Ort ist 1150 erstmals urkundlich erwähnt; seine Lage zwischen Tirol, Engadin und Vinschgau prägte seinen besonderen Grenzcharakter. Über den Häusern thront Schloss Naudersberg, eine landesfürstliche Gerichtsburg, die Anfang des 14. Jahrhunderts errichtet und 1325 erstmals schriftlich genannt wurde. Bis 1919 diente sie als Sitz des Gerichts und weiterer Behörden. Heute erzählen historische Räume von Gerichtskanzleien, Burgkapelle und einstigen Arrestzellen."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Tyrol",
    "title": "Nauders – Alpine village by the Reschen Pass and Naudersberg Castle | Europe Explorer",
    "description": "Discover Nauders in Tyrol: an Alpine village on the historic Via Claudia Augusta, Naudersberg Castle and the fortress guarding the Reschen Pass.",
    "kicker": "An Alpine village on the old Roman route across the mountains",
    "lead": "Nauders sits on a sunny Tyrolean plateau above the Inn Valley, close to the Reschen Pass and the Austria–Italy–Switzerland tripoint. Naudersberg Castle, once the seat of a regional court, rises above the historic village.",
    "support": "Explore the castle, historic Alpine routes and mountain scenery around Nauders on the Europe Explorer map.",
    "cta": "Explore Nauders on the map",
    "storyTitle": "A place shaped by centuries of Alpine crossings",
    "factLabel": "Did you know?",
    "fact": "Naudersberg Castle served as the district court until 1919 and is first documented in 1325.",
    "imageAlt": "Naudersberg Castle, the historic fortress on a hill above the Tyrolean village of Nauders",
    "back": "Back to the Austria guide",
    "story": "Nauders stands at about 1,394 metres on a strategic plateau north of the Reschen Pass. The Roman Via Claudia Augusta once crossed this route, linking northern Italy with the region of present-day Augsburg. For centuries, merchants, travellers and armies moved through this Alpine corridor. The village was first recorded in 1150, and its position between Tyrol, the Engadine and the Vinschgau gave it a distinctive frontier character. Above the rooftops stands Naudersberg Castle, a princely court fortress built in the early fourteenth century and first documented in 1325. Until 1919 it served as the seat of the district court and other public offices. Its historic rooms now recall court chambers, a chapel and former detention cells."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Tirol",
    "title": "Nauders – pueblo alpino junto al paso de Reschen y castillo Naudersberg | Europe Explorer",
    "description": "Descubre Nauders, en Tirol: un pueblo alpino junto a la histórica Via Claudia Augusta, el castillo Naudersberg y la fortaleza del paso de Reschen.",
    "kicker": "Un pueblo alpino en la antigua ruta romana a través de los Alpes",
    "lead": "Nauders se encuentra en una soleada meseta tirolesa sobre el valle del Inn, cerca del paso de Reschen y del trifinio entre Austria, Italia y Suiza. Sobre el casco histórico se alza el castillo Naudersberg, antigua sede judicial.",
    "support": "Explora el castillo, las rutas históricas alpinas y el paisaje montañoso de Nauders en el mapa de Europe Explorer.",
    "cta": "Explorar Nauders en el mapa",
    "storyTitle": "Un lugar marcado por siglos de pasos alpinos",
    "factLabel": "¿Sabías que…?",
    "fact": "El castillo Naudersberg fue sede del tribunal de distrito hasta 1919 y aparece documentado por primera vez en 1325.",
    "imageAlt": "Castillo Naudersberg, fortaleza histórica sobre una colina junto al pueblo tirolés de Nauders",
    "back": "Volver a la guía de Austria",
    "story": "Nauders se encuentra a unos 1.394 metros de altitud, en una meseta estratégica al norte del paso de Reschen. La Via Claudia Augusta romana atravesaba esta ruta alpina y conectaba el norte de Italia con la región de la actual Augsburgo. Durante siglos pasaron por aquí comerciantes, viajeros y ejércitos. El pueblo aparece documentado por primera vez en 1150 y su posición entre Tirol, Engadina y Vinschgau le dio un carácter fronterizo singular. Sobre sus casas se alza el castillo Naudersberg, una fortaleza judicial de los soberanos construida a comienzos del siglo XIV y mencionada por primera vez en 1325. Hasta 1919 fue sede del tribunal de distrito y de otras oficinas públicas. Sus salas históricas recuerdan despachos judiciales, una capilla y antiguas celdas."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Tyrol",
    "title": "Nauders – village alpin au col de Reschen et château de Naudersberg | Europe Explorer",
    "description": "Découvrez Nauders au Tyrol : un village alpin sur l’ancienne Via Claudia Augusta, le château de Naudersberg et le fort du col de Reschen.",
    "kicker": "Un village alpin sur l’ancienne voie romaine à travers les montagnes",
    "lead": "Nauders s’étend sur un plateau tyrolien ensoleillé au-dessus de la vallée de l’Inn, près du col de Reschen et du tripoint Autriche–Italie–Suisse. Le château de Naudersberg, ancien siège judiciaire, domine le village historique.",
    "support": "Explorez le château, les anciennes routes alpines et les paysages montagneux de Nauders sur la carte Europe Explorer.",
    "cta": "Explorer Nauders sur la carte",
    "storyTitle": "Un lieu façonné par des siècles de passages alpins",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le château de Naudersberg abrita le tribunal de district jusqu’en 1919 et est mentionné pour la première fois en 1325.",
    "imageAlt": "Château de Naudersberg, forteresse historique sur une colline au-dessus du village tyrolien de Nauders",
    "back": "Retour au guide de l’Autriche",
    "story": "Nauders se situe à environ 1 394 mètres d’altitude, sur un plateau stratégique au nord du col de Reschen. La Via Claudia Augusta romaine franchissait autrefois les Alpes par cet itinéraire et reliait le nord de l’Italie à la région de l’actuelle Augsbourg. Pendant des siècles, marchands, voyageurs et armées traversèrent ce corridor montagnard. Le village est mentionné pour la première fois en 1150 ; sa position entre le Tyrol, l’Engadine et le Vinschgau lui confère un caractère frontalier singulier. Au-dessus des maisons se dresse le château de Naudersberg, forteresse judiciaire des princes construite au début du XIVe siècle et attestée en 1325. Jusqu’en 1919, il abrita le tribunal de district et d’autres administrations."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Tirolo",
    "title": "Nauders – borgo alpino al Passo di Resia e castello Naudersberg | Europe Explorer",
    "description": "Scopri Nauders in Tirolo: un borgo alpino sulla storica Via Claudia Augusta, il castello Naudersberg e la fortezza del Passo di Resia.",
    "kicker": "Un borgo alpino sull’antica strada romana attraverso le montagne",
    "lead": "Nauders sorge su un soleggiato altopiano tirolese sopra la valle dell’Inn, vicino al Passo di Resia e al triplice confine tra Austria, Italia e Svizzera. Il castello Naudersberg, antica sede giudiziaria, domina il paese storico.",
    "support": "Esplora il castello, le antiche vie alpine e il paesaggio montano intorno a Nauders sulla mappa Europe Explorer.",
    "cta": "Esplora Nauders sulla mappa",
    "storyTitle": "Un luogo segnato da secoli di attraversamenti alpini",
    "factLabel": "Lo sapevi?",
    "fact": "Il castello Naudersberg fu sede del tribunale distrettuale fino al 1919 ed è citato per la prima volta nel 1325.",
    "imageAlt": "Castello Naudersberg, fortezza storica su una collina sopra il villaggio tirolese di Nauders",
    "back": "Torna alla guida dell’Austria",
    "story": "Nauders si trova a circa 1.394 metri su un altopiano strategico a nord del Passo di Resia. La romana Via Claudia Augusta attraversava questo itinerario alpino collegando l’Italia settentrionale alla regione dell’odierna Augusta. Per secoli mercanti, viaggiatori ed eserciti percorsero questo corridoio montano. Il paese è documentato per la prima volta nel 1150 e la sua posizione tra Tirolo, Engadina e Val Venosta gli ha conferito un carattere di frontiera particolare. Sopra le case si erge il castello Naudersberg, fortezza giudiziaria principesca costruita all’inizio del XIV secolo e citata per la prima volta nel 1325. Fino al 1919 fu sede del tribunale distrettuale e di altri uffici pubblici. Le sale storiche ricordano oggi gli uffici giudiziari, una cappella e le antiche celle."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Tirol",
    "title": "Nauders – Alpen dorp bij de Reschenpas en Schloss Naudersberg | Europe Explorer",
    "description": "Ontdek Nauders in Tirol: een Alpen dorp aan de historische Via Claudia Augusta, Schloss Naudersberg en het fort bij de Reschenpas.",
    "kicker": "Een Alpen dorp aan de oude Romeinse route over de bergen",
    "lead": "Nauders ligt op een zonnig Tirools hoogplateau boven het Inndal, dicht bij de Reschenpas en het drielandenpunt Oostenrijk–Italië–Zwitserland. Schloss Naudersberg, ooit de zetel van een rechtbank, torent boven het historische dorp uit.",
    "support": "Ontdek het kasteel, historische Alpenroutes en het berglandschap rond Nauders op de kaart van Europe Explorer.",
    "cta": "Ontdek Nauders op de kaart",
    "storyTitle": "Een plaats gevormd door eeuwen van Alpenovergangen",
    "factLabel": "Wist je dat?",
    "fact": "Schloss Naudersberg was tot 1919 de zetel van de rechtbank en wordt voor het eerst vermeld in 1325.",
    "imageAlt": "Schloss Naudersberg, het historische kasteel op een heuvel boven het Tiroolse dorp Nauders",
    "back": "Terug naar de Oostenrijk-gids",
    "story": "Nauders ligt op ongeveer 1.394 meter hoogte op een strategisch plateau ten noorden van de Reschenpas. De Romeinse Via Claudia Augusta liep ooit over deze Alpenroute en verbond Noord-Italië met de streek van het huidige Augsburg. Eeuwenlang trokken handelaren, reizigers en legers door deze bergcorridor. Het dorp wordt voor het eerst schriftelijk vermeld in 1150; de ligging tussen Tirol, Engadin en Vinschgau gaf het een uitgesproken grenskarakter. Boven de huizen staat Schloss Naudersberg, een vorstelijke gerechtsburcht die aan het begin van de veertiende eeuw werd gebouwd en in 1325 voor het eerst wordt genoemd. Tot 1919 was het de zetel van de rechtbank en andere overheidsdiensten. De historische vertrekken herinneren aan gerechtskamers, een kapel en voormalige cellen."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Nauders</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristDestination',
      name: 'Nauders',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 46.891223, longitude: 10.501921 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Nauders', item: canonical }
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Nauders</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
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
