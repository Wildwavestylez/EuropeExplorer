import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

// The map viewport is anchored to the verified Anton Bruckner birthplace coordinates.

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/leonding'
const DESTINATION_ID = 'at-leonding'
const CENTER = { lat: '48.2796', lon: '14.2487', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Linzer_Turmlinie_Turm_9.jpg?width=960",
  "filePage": "https://commons.wikimedia.org/wiki/File:Linzer_Turmlinie_Turm_9.jpg",
  "author": "Dralon",
  "license": "CC BY-SA 2.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
  "width": 960,
  "height": 491
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "story": "Leonding leží na západním okraji Lince, přesto si uchovalo vlastní příběh mezi městem a zelenou krajinou. Jeho název se v pramenech objevuje už na počátku 11. století a archeologické nálezy připomínají osídlení od pravěku po římskou dobu. Centrum tvoří kostel sv. Michaela, radnice a dům číslo 44. Budova 44er Haus, dokončená roku 1832 jako škola, sehrála důležitou roli při vzniku obce: 8. července 1850 se v ní ustavila první obecní správa. Dnes tu sídlí galerie současného umění. Jinou kapitolu vypráví Turm 9, jedna z maximiliánských pevnostních věží vybudovaných kolem Lince ve 30. letech 19. století. Na území Leondingu jich původně stálo devět; čtyři se dochovaly a Turm 9 od roku 1999 hostí městské muzeum. Kulturní stezky odtud vedou historickými místy až do lesnatého Kürnbergu.",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Leonding – historické město na zeleném okraji Lince | Europe Explorer",
    "description": "Objevte Leonding: kostel sv. Michaela, historický 44er Haus, muzeum v pevnostní věži Turm 9 a lesnatý Kürnberg.",
    "kicker": "Město mezi historií a zelenou krajinou",
    "lead": "Na západním okraji Lince spojuje Leonding staré vesnické kořeny, architekturu městského centra a pozoruhodné pozůstatky někdejšího pevnostního systému.",
    "support": "Prozkoumejte Stadtplatz, kostel sv. Michaela, Turm 9 i zelené okolí na mapě Europe Exploreru.",
    "cta": "Prozkoumat Leonding na mapě",
    "storyTitle": "Od staré školy k pevnostním věžím",
    "factLabel": "Věděli jste?",
    "fact": "Z devíti maximiliánských pevnostních věží, které kdysi stály na území Leondingu, se dochovaly čtyři.",
    "imageAlt": "Turm 9, historická maximiliánská pevnostní věž v Leondingu, v níž sídlí městské muzeum",
    "back": "Zpět na průvodce Horním Rakouskem",
    "storyLink": "Objevte oficiální kulturní stezky města Leonding"
  },
  "de": {
    "locale": "de_AT",
    "story": "Leonding liegt am westlichen Rand von Linz und verbindet Stadtleben mit grüner Umgebung. Der Ortsname ist aus dem frühen 11. Jahrhundert überliefert; Funde belegen Siedlungsspuren von der Stein- und Bronzezeit bis in die Römerzeit. Das Zentrum prägen die Pfarrkirche St. Michael, das Rathaus und das 44er Haus. Das 1832 als Schule fertiggestellte Gebäude wurde zum Schauplatz eines wichtigen Schritts: Am 8. Juli 1850 konstituierte sich dort die erste Gemeindeverwaltung. Heute zeigt die Galerie im Haus zeitgenössische Kunst. Eine andere Epoche erzählt Turm 9, Teil der Maximilianischen Befestigung rund um Linz aus den 1830er-Jahren. Auf Leondinger Gebiet standen einst neun Türme; vier sind erhalten. Turm 9 beherbergt seit 1999 das Stadtmuseum. Kulturwanderwege führen zum Kürnberg.",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Leonding – historische Stadt im Grünen bei Linz | Europe Explorer",
    "description": "Entdecken Sie Leonding mit der Pfarrkirche St. Michael, dem 44er Haus, dem Stadtmuseum im Turm 9 und dem Kürnberg.",
    "kicker": "Eine Stadt zwischen Geschichte und grüner Landschaft",
    "lead": "Am westlichen Rand von Linz verbindet Leonding dörfliche Wurzeln, ein markantes Stadtzentrum und die Spuren einer außergewöhnlichen Festungsanlage.",
    "support": "Entdecken Sie Stadtplatz, Pfarrkirche St. Michael, Turm 9 und die grüne Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Leonding auf der Karte entdecken",
    "storyTitle": "Vom alten Schulhaus zu den Festungstürmen",
    "factLabel": "Schon gewusst?",
    "fact": "Von den einst neun Maximilianischen Befestigungstürmen auf Leondinger Gebiet sind vier erhalten.",
    "imageAlt": "Turm 9, ein historischer Maximilianischer Befestigungsturm in Leonding mit dem Stadtmuseum",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "storyLink": "Entdecken Sie die offiziellen Kulturwanderwege der Stadt Leonding"
  },
  "en": {
    "locale": "en_AT",
    "story": "Leonding lies on the western edge of Linz, between urban life and green countryside. Its name appears in records from the early eleventh century; finds trace settlement from the Stone Age to Roman times. The centre brings together St Michael’s parish church, the town hall and the 44er Haus. Completed as a school in 1832, the former schoolhouse became the setting for a defining civic moment: Leonding’s first municipal administration was established here on 8 July 1850. Today it houses a gallery for contemporary art. Another chapter survives at Turm 9, part of the Maximilian fortifications built around Linz in the 1830s. Nine towers once stood in Leonding; four remain, and Turm 9 has housed the town museum since 1999. Cultural trails lead towards Kürnberg.",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Leonding – historic town and green escape beside Linz | Europe Explorer",
    "description": "Explore Leonding’s St Michael’s Church, the historic 44er Haus, the Turm 9 city museum and the wooded Kürnberg.",
    "kicker": "A town shaped by history and green landscapes",
    "lead": "On the western edge of Linz, Leonding brings together old village roots, a distinctive civic centre and remarkable traces of a nineteenth-century fortification system.",
    "support": "Explore Stadtplatz, St Michael’s Church, Turm 9 and the surrounding green spaces on the Europe Explorer map.",
    "cta": "Explore Leonding on the map",
    "storyTitle": "From a former schoolhouse to fortress towers",
    "factLabel": "Did you know?",
    "fact": "Four of the nine Maximilian fortification towers once located in Leonding have survived.",
    "imageAlt": "Turm 9, a historic Maximilian fortification tower in Leonding that houses the town museum",
    "back": "Back to the Upper Austria guide",
    "storyLink": "Explore the official cultural walking trails of Leonding"
  },
  "es": {
    "locale": "es_AT",
    "story": "Leonding, al oeste de Linz, conserva identidad entre la vida urbana y el paisaje verde. Su nombre aparece a comienzos del siglo XI; los hallazgos atestiguan asentamientos desde la Edad de Piedra y del Bronce hasta la época romana. El centro reúne la iglesia de San Miguel, el ayuntamiento y la casa número 44. Terminada en 1832 como escuela, la 44er Haus fue escenario de un momento decisivo: el 8 de julio de 1850 se estableció allí la primera administración municipal. Hoy alberga una galería de arte contemporáneo. Otro capítulo se conserva en Turm 9, parte de las fortificaciones de Maximiliano construidas alrededor de Linz en la década de 1830. De las nueve torres de Leonding quedan cuatro; Turm 9 acoge el museo municipal desde 1999. Los senderos culturales conducen al bosque de Kürnberg.",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Leonding – historia y naturaleza junto a Linz | Europe Explorer",
    "description": "Descubre Leonding, la iglesia de San Miguel, la antigua escuela 44er Haus, el museo Turm 9 y el bosque de Kürnberg.",
    "kicker": "Una ciudad entre historia y naturaleza",
    "lead": "En el extremo occidental de Linz, Leonding combina raíces rurales, un centro urbano singular y los vestigios de un sistema de fortificaciones del siglo XIX.",
    "support": "Explora Stadtplatz, la iglesia de San Miguel, Turm 9 y los espacios verdes en el mapa de Europe Explorer.",
    "cta": "Explorar Leonding en el mapa",
    "storyTitle": "De la antigua escuela a las torres defensivas",
    "factLabel": "¿Sabías que…?",
    "fact": "De las nueve torres de fortificación de Maximiliano que hubo en Leonding, se conservan cuatro.",
    "imageAlt": "Turm 9, torre histórica de las fortificaciones de Maximiliano en Leonding y sede del museo municipal",
    "back": "Volver a la guía de Alta Austria",
    "storyLink": "Descubre las rutas culturales oficiales de Leonding"
  },
  "fr": {
    "locale": "fr_AT",
    "story": "À l’ouest de Linz, Leonding possède une identité entre vie urbaine et espaces verts. Son nom apparaît au début du XIe siècle ; des découvertes attestent une occupation de l’âge de pierre et du bronze jusqu’à l’époque romaine. Le centre réunit l’église Saint-Michel, l’hôtel de ville et la maison numéro 44. Achevée en 1832 comme école, la 44er Haus fut le théâtre d’un tournant : le 8 juillet 1850, la première administration communale y fut constituée. Le bâtiment accueille aujourd’hui une galerie d’art contemporain. Une autre page se lit à la tour 9, dans les fortifications de Maximilien construites autour de Linz dans les années 1830. Neuf tours se trouvaient à Leonding ; quatre subsistent et la tour 9 abrite le musée municipal depuis 1999. Des sentiers culturels mènent au bois du Kürnberg.",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Leonding – patrimoine et nature aux portes de Linz | Europe Explorer",
    "description": "Découvrez Leonding, l’église Saint-Michel, l’ancienne école 44er Haus, le musée de la tour 9 et le bois du Kürnberg.",
    "kicker": "Une ville entre histoire et paysages verts",
    "lead": "À l’ouest de Linz, Leonding associe des origines rurales, un centre urbain singulier et les vestiges d’un système de fortifications du XIXe siècle.",
    "support": "Explorez Stadtplatz, l’église Saint-Michel, la tour 9 et les espaces verts sur la carte Europe Explorer.",
    "cta": "Explorer Leonding sur la carte",
    "storyTitle": "De l’ancienne école aux tours fortifiées",
    "factLabel": "Le saviez-vous ?",
    "fact": "Quatre des neuf tours de fortification de Maximilien autrefois présentes à Leonding sont encore conservées.",
    "imageAlt": "La tour 9, vestige des fortifications de Maximilien à Leonding, qui abrite le musée municipal",
    "back": "Retour au guide de Haute-Autriche",
    "storyLink": "Découvrez les sentiers culturels officiels de Leonding"
  },
  "it": {
    "locale": "it_AT",
    "story": "A ovest di Linz, Leonding conserva identità tra vita urbana e paesaggi verdi. Il nome compare in documenti dell’inizio dell’XI secolo; i reperti attestano insediamenti dall’età della pietra e del bronzo fino all’epoca romana. Il centro riunisce la chiesa parrocchiale di San Michele, il municipio e la casa numero 44. Completata nel 1832 come scuola, la 44er Haus fu teatro di un passaggio decisivo: l’8 luglio 1850 vi si insediò la prima amministrazione comunale. Oggi ospita una galleria d’arte contemporanea. Un’altra pagina si scopre al Turm 9, parte delle fortificazioni di Massimiliano costruite intorno a Linz negli anni Trenta dell’Ottocento. Delle nove torri di Leonding ne restano quattro; il Turm 9 ospita il museo cittadino dal 1999. I sentieri culturali conducono al Kürnberg.",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Leonding – storia e natura alle porte di Linz | Europe Explorer",
    "description": "Scopri Leonding, la chiesa di San Michele, l’antica scuola 44er Haus, il museo Turm 9 e il boscoso Kürnberg.",
    "kicker": "Una città tra storia e paesaggi verdi",
    "lead": "A ovest di Linz, Leonding unisce antiche radici rurali, un centro urbano caratteristico e le tracce di un sistema fortificato ottocentesco.",
    "support": "Esplora Stadtplatz, la chiesa di San Michele, Turm 9 e il verde circostante sulla mappa di Europe Explorer.",
    "cta": "Esplora Leonding sulla mappa",
    "storyTitle": "Dall’antica scuola alle torri fortificate",
    "factLabel": "Lo sapevi?",
    "fact": "A Leonding si sono conservate quattro delle nove torri fortificate di Massimiliano un tempo presenti nel territorio.",
    "imageAlt": "Turm 9, storica torre delle fortificazioni di Massimiliano a Leonding, sede del museo cittadino",
    "back": "Torna alla guida dell’Alta Austria",
    "storyLink": "Scopri i percorsi culturali ufficiali di Leonding"
  },
  "nl": {
    "locale": "nl_AT",
    "story": "Leonding ligt aan de westelijke rand van Linz en heeft karakter tussen stedelijk leven en groen landschap. De plaatsnaam komt voor in bronnen uit het begin van de elfde eeuw; vondsten wijzen op bewoning vanaf de steentijd tot in de Romeinse periode. In het centrum staan de kerk van Sint-Michaël, het stadhuis en huisnummer 44. Het 44er Haus werd in 1832 als school voltooid en kreeg een bijzondere rol: op 8 juli 1850 werd hier het eerste gemeentebestuur gevormd. Tegenwoordig is er een galerie voor hedendaagse kunst gevestigd. Een ander tijdperk leeft voort in Turm 9, deel van de Maximiliaanse vestinglinie rond Linz uit de jaren 1830. Van de negen torens van Leonding zijn er vier bewaard; Turm 9 huisvest sinds 1999 het stadsmuseum. Cultuurwandelroutes voeren naar het bosrijke Kürnberg.",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Leonding – geschiedenis en groen naast Linz | Europe Explorer",
    "description": "Ontdek Leonding met de Sint-Michaëlskerk, het historische 44er Haus, stadsmuseum Turm 9 en het bosrijke Kürnberg.",
    "kicker": "Een stad tussen geschiedenis en groene natuur",
    "lead": "Aan de westkant van Linz brengt Leonding oude dorpswortels, een karakteristiek stadscentrum en sporen van een negentiende-eeuwse vestinglinie samen.",
    "support": "Ontdek Stadtplatz, de Sint-Michaëlskerk, Turm 9 en de groene omgeving op de kaart van Europe Explorer.",
    "cta": "Ontdek Leonding op de kaart",
    "storyTitle": "Van oude school tot vestingtorens",
    "factLabel": "Wist je dat?",
    "fact": "Van de negen Maximiliaanse vestingtorens die ooit in Leonding stonden, zijn er vier bewaard gebleven.",
    "imageAlt": "Turm 9, een historische Maximiliaanse vestingtoren in Leonding waarin het stadsmuseum is gevestigd",
    "back": "Terug naar de gids voor Opper-Oostenrijk",
    "storyLink": "Ontdek de officiële culturele wandelroutes van Leonding"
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
    '<span aria-hidden="true">›</span><span aria-current="page">Leonding</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Leonding',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.2796, longitude: 14.2487 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Leonding', item: canonical }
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.story-link{margin:0 0 20px;font-size:14px;line-height:1.7}.story-link a{color:#f2a65a;text-decoration:none;border-bottom:1px solid #f2a65a66}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Leonding</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="491" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><p class="story-link"><a href="https://www.leonding.at/kultur-events/kulturwanderwege" target="_blank" rel="noopener noreferrer">${escapeHtml(t.storyLink)} ↗</a></p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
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
