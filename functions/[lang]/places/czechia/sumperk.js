import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/sumperk'
const CENTER = { lat: '49.96537', lon: '16.97058', zoom: '16' }
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/%C5%A0umperk%2C_radnice_a_sloup.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:%C5%A0umperk%2C_radnice_a_sloup.JPG',
  author: 'Palickap',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia',
  fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  "cs": "Střední Morava",
  "de": "Mittelmähren",
  "en": "Central Moravia",
  "es": "Moravia Central",
  "fr": "Moravie centrale",
  "it": "Moravia centrale",
  "nl": "Centraal-Moravië"
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Šumperk – renesanční město pod Jeseníky a jeho příběhy | Europe Explorer",
    "description": "Objevte Šumperk: historické náměstí Míru, renesanční zámek, městské hradby i příběhy textilního města a čarodějnických procesů.",
    "kicker": "Město mezi Jeseníky a starými obchodními cestami",
    "lead": "Šumperk vyrostl z kolonizačního města ve významné centrum severní Moravy. Jeho příběh připomíná renesanční zámek, radnice i stopy někdejších hradeb.",
    "support": "Na mapě objevujte historické centrum Šumperka a jeho okolí podle aktuálního pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Šumperk na mapě",
    "storyTitle": "Od středověkého města k textilnímu centru severní Moravy",
    "story": "Šumperk vznikl ve druhé polovině 13. století při kolonizaci podhůří Šumperků a první písemná zmínka o něm pochází z roku 1278. Německé jméno Mährisch Schönberg připomíná dlouhé soužití české a německé kultury. Město bohatlo na řemeslech a obchodu; roku 1496 se stalo sídlem Žerotínů, kteří přestavěli původní hrad na renesanční zámek. Po požáru roku 1513 získalo opevnění a roku 1562 se vykoupilo z poddanství a stalo svobodným královským městem. Později se Šumperk proslavil textilní výrobou a stal se důležitým centrem severní Moravy. Jeho dějiny však poznamenaly také čarodějnické procesy na Šumpersku a Velkolosinsku v letech 1678–1693. Dnešní centrum s radnicí na náměstí Míru, zámkem a dochovanými stopami hradeb vypráví příběh města, které se opakovaně obnovovalo a proměňovalo.",
    "factLabel": "Věděli jste?",
    "fact": "Roku 1562 se Šumperk vykoupil z poddanství a získal postavení svobodného královského města.",
    "imageAlt": "Radnice a mariánský sloup na náměstí Míru v historickém centru Šumperka",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Šumperk – Renaissance, Stadtgeschichte und Mährisch Schönberg | Europe Explorer",
    "description": "Entdecken Sie Šumperk mit seinem historischen Rathausplatz, dem Renaissanceschloss und der bewegten Geschichte Nordmährens.",
    "kicker": "Eine historische Stadt am Fuß des Altvatergebirges",
    "lead": "Šumperk entwickelte sich von einer mittelalterlichen Siedlung zu einem bedeutenden Zentrum Nordmährens. Rathaus, Schloss und Stadtmauer erzählen seine Geschichte.",
    "support": "Entdecken Sie die Altstadt und die Umgebung auf der Karte – je nach aktueller Datenabdeckung von Europe Explorer.",
    "cta": "Šumperk auf der Karte entdecken",
    "storyTitle": "Vom mittelalterlichen Ort zum Textilzentrum Nordmährens",
    "story": "Šumperk entstand in der zweiten Hälfte des 13. Jahrhunderts am Fuß des Altvatergebirges; erstmals erwähnt wurde es 1278. Der frühere Name Mährisch Schönberg erinnert an das Zusammenleben tschechischer und deutscher Kultur. Handwerk und Handel brachten Wohlstand. 1496 wurde die Stadt Sitz der Herren von Žerotín, die die Burg zum Renaissanceschloss umbauen ließen. Nach dem Brand von 1513 erhielt Šumperk eine Stadtbefestigung. 1562 kaufte es sich frei und wurde königliche Stadt. Später machte die Textilindustrie den Ort zu einem Zentrum Nordmährens. Die Hexenprozesse von 1678 bis 1693 hinterließen eine dunkle Spur in der Regionalgeschichte. Rathaus, Schloss und Reste der Mauern am Friedensplatz erzählen von einer Stadt, die sich immer wieder erneuerte.",
    "factLabel": "Schon gewusst?",
    "fact": "1562 kaufte sich Šumperk aus der Untertänigkeit frei und erhielt den Status einer königlichen Stadt.",
    "imageAlt": "Rathaus und Mariensäule am Friedensplatz in der Altstadt von Šumperk",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Šumperk – Renaissance heritage and the history of northern Moravia | Europe Explorer",
    "description": "Explore Šumperk, from its historic town hall square and Renaissance chateau to the stories that shaped northern Moravia.",
    "kicker": "A historic town beneath the Jeseníky Mountains",
    "lead": "Šumperk grew from a medieval settlement into a major centre of northern Moravia. Its town hall, chateau and surviving walls preserve that layered past.",
    "support": "Explore Šumperk’s historic centre and surroundings on the map, subject to current Europe Explorer coverage.",
    "cta": "Explore Šumperk on the map",
    "storyTitle": "From medieval settlement to a northern Moravian textile town",
    "story": "Šumperk emerged in the second half of the 13th century in the foothills of the Jeseníky Mountains; its first record dates to 1278. Its former German name, Mährisch Schönberg, reflects a long Czech-German history. Craft trades and commerce supported its growth. In 1496 it became a seat of the Žerotín family, who turned the castle into a Renaissance residence. After a major fire in 1513, town walls were built. In 1562 Šumperk gained freedom from feudal rule and became a royal town. Textile manufacturing later made it an important centre of northern Moravia. The witch trials of 1678–1693 left a dark mark on the region. Today, the town hall on Peace Square, the chateau and traces of the fortifications tell of a place shaped by trade, power and renewal.",
    "factLabel": "Did you know?",
    "fact": "In 1562, Šumperk bought its freedom from feudal rule and became a free royal town.",
    "imageAlt": "The town hall and Marian column on Peace Square in Šumperk’s historic centre",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Šumperk – patrimonio renacentista e historia de Moravia del Norte | Europe Explorer",
    "description": "Descubre Šumperk: su plaza histórica, el palacio renacentista y las historias que marcaron el norte de Moravia.",
    "kicker": "Una ciudad histórica al pie de los montes Jeseníky",
    "lead": "Šumperk pasó de ser un asentamiento medieval a un importante centro del norte de Moravia. Su ayuntamiento, palacio y antiguas murallas conservan esa historia.",
    "support": "Explora el centro histórico y los alrededores en el mapa, según la cobertura actual de Europe Explorer.",
    "cta": "Explorar Šumperk en el mapa",
    "storyTitle": "De asentamiento medieval a centro textil de Moravia del Norte",
    "story": "Šumperk surgió en la segunda mitad del siglo XIII, junto a los montes Jeseníky; se menciona por primera vez en 1278. El nombre alemán Mährisch Schönberg recuerda la convivencia checa y alemana. La artesanía y el comercio impulsaron su crecimiento. En 1496 pasó a ser residencia de los señores de Žerotín, que transformaron el castillo en residencia renacentista. Tras el incendio de 1513 se construyeron murallas. En 1562 la ciudad se liberó de la servidumbre y obtuvo el rango de ciudad real. Más tarde, la industria textil convirtió Šumperk en un centro. Los procesos por brujería de 1678–1693 dejaron una huella oscura en la región. Hoy, el ayuntamiento de la plaza de la Paz, el palacio y restos de las murallas cuentan la historia de una ciudad marcada por el comercio y la renovación.",
    "factLabel": "¿Sabías que…?",
    "fact": "En 1562, Šumperk se liberó de la dependencia señorial y obtuvo el rango de ciudad real libre.",
    "imageAlt": "El ayuntamiento y la columna mariana en la plaza de la Paz, en el centro histórico de Šumperk",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Šumperk – héritage Renaissance et histoire de la Moravie du Nord | Europe Explorer",
    "description": "Découvrez Šumperk, sa place historique, son château Renaissance et les épisodes qui ont façonné le nord de la Moravie.",
    "kicker": "Une ville historique au pied des monts Jeseníky",
    "lead": "D’un bourg médiéval, Šumperk est devenu un centre important du nord de la Moravie. Son hôtel de ville, son château et ses anciens remparts racontent ce passé.",
    "support": "Explorez le centre historique et ses environs sur la carte, selon la couverture actuelle d’Europe Explorer.",
    "cta": "Explorer Šumperk sur la carte",
    "storyTitle": "Du bourg médiéval au centre textile de Moravie du Nord",
    "story": "Šumperk se développa dans la seconde moitié du XIIIe siècle, au pied des monts Jeseníky ; sa première mention date de 1278. Son ancien nom allemand, Mährisch Schönberg, rappelle la coexistence de deux cultures. L’artisanat et le commerce assurèrent sa prospérité. En 1496, la ville devint le siège des Žerotín, qui transformèrent le château en résidence Renaissance. Après l’incendie de 1513, des remparts furent construits. En 1562, Šumperk se libéra de la tutelle seigneuriale et devint ville royale. L’industrie textile en fit un centre régional. Les procès de sorcellerie de 1678 à 1693 ont laissé une trace sombre dans la région. Aujourd’hui, l’hôtel de ville de la place de la Paix, le château et les vestiges des remparts racontent une cité façonnée par le commerce et le renouveau.",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 1562, Šumperk s’affranchit de la tutelle seigneuriale et devient une ville royale libre.",
    "imageAlt": "L’hôtel de ville et la colonne mariale sur la place de la Paix, au cœur de Šumperk",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Šumperk – eredità rinascimentale e storia della Moravia settentrionale | Europe Explorer",
    "description": "Scopri Šumperk, la piazza storica, il castello rinascimentale e le vicende che hanno segnato la Moravia settentrionale.",
    "kicker": "Una città storica ai piedi dei monti Jeseníky",
    "lead": "Da insediamento medievale, Šumperk divenne un importante centro della Moravia settentrionale. Municipio, castello e resti delle mura ne raccontano il passato.",
    "support": "Esplora il centro storico e i dintorni sulla mappa, secondo la copertura attuale di Europe Explorer.",
    "cta": "Esplora Šumperk sulla mappa",
    "storyTitle": "Da borgo medievale a centro tessile della Moravia settentrionale",
    "story": "Šumperk nacque nella seconda metà del XIII secolo ai piedi dei monti Jeseníky; la prima menzione risale al 1278. L’antico nome tedesco Mährisch Schönberg ricorda la convivenza tra cultura ceca e tedesca. Artigianato e commercio ne favorirono lo sviluppo. Nel 1496 divenne sede della famiglia Žerotín, che trasformò il castello in una residenza rinascimentale. Dopo l’incendio del 1513 furono costruite fortificazioni. Nel 1562 la città si liberò dai vincoli feudali e divenne città reale. In seguito l’industria tessile rese Šumperk un centro della Moravia settentrionale. I processi alle streghe del 1678–1693 lasciarono una pagina dolorosa nella regione. Oggi il municipio in piazza della Pace, il castello e i resti delle mura raccontano una città segnata dal commercio e dal rinnovamento.",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1562 Šumperk si liberò dai vincoli feudali e ottenne lo status di città reale libera.",
    "imageAlt": "Il municipio e la colonna mariana in piazza della Pace, nel centro storico di Šumperk",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Šumperk – renaissance-erfgoed en de geschiedenis van Noord-Moravië | Europe Explorer",
    "description": "Ontdek Šumperk met het historische plein, het renaissancekasteel en de verhalen die Noord-Moravië vormgaven.",
    "kicker": "Een historische stad aan de voet van het Jeseníkygebergte",
    "lead": "Šumperk groeide van een middeleeuwse nederzetting uit tot een belangrijk centrum van Noord-Moravië. Het stadhuis, kasteel en de oude muren vertellen dat verhaal.",
    "support": "Ontdek het historische centrum en de omgeving op de kaart, afhankelijk van de actuele dekking van Europe Explorer.",
    "cta": "Ontdek Šumperk op de kaart",
    "storyTitle": "Van middeleeuwse nederzetting tot textielstad van Noord-Moravië",
    "story": "Šumperk ontstond in de tweede helft van de 13e eeuw bij het Jeseníkygebergte; de eerste vermelding dateert uit 1278. De vroegere Duitse naam Mährisch Schönberg herinnert aan de Tsjechische en Duitse cultuurgeschiedenis. Ambachten en handel zorgden voor groei. In 1496 werd de stad de residentie van de familie Žerotín, die het kasteel liet verbouwen tot een renaissanceverblijf. Na de brand van 1513 werden stadsmuren gebouwd. In 1562 werd Šumperk vrij van leenheerlijke verplichtingen en een koninklijke stad. Later maakte de textielindustrie het tot een centrum van Noord-Moravië. De heksenprocessen van 1678–1693 lieten een donkere bladzijde achter. Het stadhuis aan het Vredesplein, het kasteel en resten van de vestingwerken vertellen het verhaal van een stad die zich steeds vernieuwde.",
    "factLabel": "Wist je dat?",
    "fact": "In 1562 kocht Šumperk zich vrij van leenheerlijke verplichtingen en werd het een vrije koninklijke stad.",
    "imageAlt": "Het stadhuis en de Mariakolom aan het Vredesplein in het historische centrum van Šumperk",
    "back": "Terug naar Europe Explorer"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<a href="/' + lang + '/places/czechia/central-moravia">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Šumperk</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Šumperk',
      alternateName: ['Frývaldov', 'Freiwaldau', 'Vriwald'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Olomouc Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 50.2297, longitude: 17.2069 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/czechia/central-moravia' },
        { '@type': 'ListItem', position: 3, name: 'Šumperk', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-sumperk')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Šumperk</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1500" height="1014" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
