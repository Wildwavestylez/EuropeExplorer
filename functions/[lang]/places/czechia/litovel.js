import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/litovel'
const CENTER = { lat: '49.701600', lon: '17.075200', zoom: '16' }
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Litovel_-_radnice.JPG/800px-Litovel_-_radnice.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Litovel_-_radnice.JPG",
  "author": "Marzper",
  "license": "Public domain",
  "licenseUrl": "https://commons.wikimedia.org/wiki/File:Litovel_-_radnice.JPG"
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
    "title": "Litovel – Hanácké Benátky na šesti ramenech Moravy | Europe Explorer",
    "description": "Poznejte Litovel, Hanácké Benátky s historickou radnicí nad ramenem Nečízu, Svatojánským mostem a krajinou Litovelského Pomoraví.",
    "kicker": "Město, kterým protéká šest ramen Moravy",
    "lead": "Litovel spojuje hanáckou historii s řekou, která vstupuje přímo do ulic. Šest ramen Moravy, historická radnice nad Nečízem a blízké Litovelské Pomoraví dávají městu jeho nezaměnitelný charakter.",
    "support": "Mapové zajímavosti z Litovle a okolí pro vás připravujeme.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Hanácké Benátky, které utváří řeka",
    "story": "Litovel vyrostla u řeky Moravy, která se zde rozděluje do několika ramen. Král Přemysl Otakar II. zde založil nové město; archeologické výzkumy kladou jeho vznik do let 1252–1256. Šest ramen řeky dalo Litovli přezdívku Hanácké Benátky a dodnes určuje její osobitý ráz. Mlýnský náhon Nečíz protéká náměstím Přemysla Otakara a radniční věž stojí přímo nad jeho korytem. K památkám patří kostel svatého Marka, barokní morový sloup připomínající epidemii roku 1714 a Svatojánský most postavený před rokem 1592, považovaný za nejstarší dochovaný kamenný most přes Moravu. Za historickým centrem začíná Litovelské Pomoraví, chráněná krajina lužních lesů, mokřadů a říčních meandrů. Litovel tak spojuje hanácké městské dědictví s krajinou, kterou po staletí utváří voda.",
    "factLabel": "Věděli jste?",
    "fact": "Svatojánský most v Litovli byl postaven před rokem 1592 a patří k nejstarším dochovaným kamenným mostům přes řeku Moravu.",
    "imageAlt": "Historická radnice na náměstí Přemysla Otakara v Litovli",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Litovel – das Venedig der Hanna an sechs Marcharmen | Europe Explorer",
    "description": "Entdecken Sie Litovel mit seinem historischen Rathaus am Nečíz-Kanal, der St.-Johannes-Brücke und dem Landschaftsschutzgebiet Litovelské Pomoraví.",
    "kicker": "Eine Stadt, die von sechs Armen der March geprägt wird",
    "lead": "Litovel verbindet die Geschichte der Hanna mit einem Fluss, der mitten durch die Straßen fließt. Sechs Marcharme, das historische Rathaus über dem Nečíz-Kanal und das nahe Litovelské Pomoraví verleihen der Stadt ihren besonderen Charakter.",
    "support": "Die Karteninhalte zu Litovel und seiner Umgebung bereiten wir derzeit vor.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Das Venedig der Hanna und sein Fluss",
    "story": "Litovel liegt dort, wo sich die March in mehrere Flussarme teilt. König Přemysl Otakar II. gründete hier eine neue Stadt; archäologische Forschungen datieren ihre Entstehung auf 1252 bis 1256. Die sechs Flussarme gaben Litovel den Beinamen „Venedig der Hanna“ und prägen bis heute seinen besonderen Charakter. Der Mühlgraben Nečíz fließt über den Přemysl-Otakar-Platz, und der Rathausturm steht direkt über seinem Lauf. Zu den Sehenswürdigkeiten gehören die Markuskirche, eine barocke Pestsäule zur Erinnerung an die Epidemie von 1714 und die vor 1592 errichtete St.-Johannes-Brücke, die als älteste erhaltene steinerne Brücke über die March gilt. Jenseits der Altstadt beginnt das Landschaftsschutzgebiet Litovelské Pomoraví mit Auwäldern, Feuchtgebieten und Flussschlingen.",
    "factLabel": "Schon gewusst?",
    "fact": "Die St.-Johannes-Brücke in Litovel wurde vor 1592 errichtet und zählt zu den ältesten erhaltenen steinernen Brücken über die March.",
    "imageAlt": "Das historische Rathaus am Přemysl-Otakar-Platz in Litovel",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Litovel – the Venice of Haná on six branches of the Morava | Europe Explorer",
    "description": "Discover Litovel, the Venice of Haná, with its historic town hall above the Nečíz channel, St John’s Bridge and Litovelské Pomoraví.",
    "kicker": "A town shaped by six branches of the Morava",
    "lead": "Litovel brings Haná’s history together with a river that flows through its streets. Six branches of the Morava, a historic town hall above the Nečíz channel and nearby Litovelské Pomoraví give the town its distinctive character.",
    "support": "We are preparing map highlights for Litovel and its surroundings.",
    "cta": "Explore on the map",
    "storyTitle": "The Venice of Haná and its river",
    "story": "Litovel stands where the Morava River divides into several channels. King Přemysl Otakar II founded a new town here; archaeological research dates its beginnings to 1252–1256. The six river branches gave Litovel its nickname, the Venice of Haná, and still shape its distinctive character. The Nečíz mill race crosses Přemysl Otakar Square, with the town hall tower rising above its channel. Landmarks include St Mark’s Church, a Baroque plague column recalling the epidemic of 1714, and St John’s Bridge, built before 1592 and considered the oldest preserved stone bridge over the Morava. Beyond the historic centre begins the Litovelské Pomoraví Protected Landscape Area, with floodplain forests, wetlands and winding river channels.",
    "factLabel": "Did you know?",
    "fact": "St John’s Bridge in Litovel was built before 1592 and is considered one of the oldest preserved stone bridges over the Morava.",
    "imageAlt": "The historic town hall on Přemysl Otakar Square in Litovel",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Litovel – la Venecia de Haná entre seis brazos del Morava | Europe Explorer",
    "description": "Descubre Litovel, la Venecia de Haná, con su ayuntamiento histórico sobre el canal Nečíz, el puente de San Juan y Litovelské Pomoraví.",
    "kicker": "Una ciudad marcada por seis brazos del río Morava",
    "lead": "Litovel une la historia de Haná con un río que atraviesa sus calles. Los seis brazos del Morava, el ayuntamiento histórico sobre el canal Nečíz y el cercano Litovelské Pomoraví definen su carácter.",
    "support": "Estamos preparando los puntos de interés del mapa de Litovel y sus alrededores.",
    "cta": "Explorar en el mapa",
    "storyTitle": "La Venecia de Haná y su río",
    "story": "Litovel se encuentra donde el río Morava se divide en varios brazos. El rey Přemysl Otakar II fundó aquí una nueva ciudad; las investigaciones arqueológicas sitúan su origen entre 1252 y 1256. Los seis brazos del río dieron a Litovel el apodo de Venecia de Haná y todavía definen su carácter. El canal del molino Nečíz cruza la plaza Přemysl Otakar y la torre del ayuntamiento se eleva sobre su cauce. Entre los monumentos destacan la iglesia de San Marcos, una columna barroca que recuerda la epidemia de peste de 1714 y el puente de San Juan, construido antes de 1592 y considerado el puente de piedra más antiguo conservado sobre el Morava. Más allá del centro histórico comienza el espacio protegido de Litovelské Pomoraví, con bosques de ribera, humedales y meandros.",
    "factLabel": "¿Sabías que…?",
    "fact": "El puente de San Juan de Litovel se construyó antes de 1592 y está considerado uno de los puentes de piedra más antiguos conservados sobre el Morava.",
    "imageAlt": "El ayuntamiento histórico en la plaza Přemysl Otakar de Litovel",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Litovel – la Venise de Haná aux six bras de la Morava | Europe Explorer",
    "description": "Découvrez Litovel, la Venise de Haná, son hôtel de ville au-dessus du canal Nečíz, le pont Saint-Jean et le paysage protégé de Litovelské Pomoraví.",
    "kicker": "Une ville façonnée par les six bras de la Morava",
    "lead": "Litovel associe l’histoire de Haná à une rivière qui traverse ses rues. Les six bras de la Morava, l’hôtel de ville historique au-dessus du canal Nečíz et Litovelské Pomoraví donnent à la ville son caractère unique.",
    "support": "Nous préparons actuellement les points d’intérêt cartographiques de Litovel et de ses environs.",
    "cta": "Explorer sur la carte",
    "storyTitle": "La Venise de Haná et sa rivière",
    "story": "Litovel se trouve là où la rivière Morava se divise en plusieurs bras. Le roi Přemysl Otakar II y fonda une nouvelle ville ; les recherches archéologiques situent sa création entre 1252 et 1256. Les six bras de la rivière ont valu à Litovel le surnom de « Venise de Haná » et façonnent encore son caractère. Le canal du moulin Nečíz traverse la place Přemysl Otakar, tandis que la tour de l’hôtel de ville s’élève au-dessus de son cours. Parmi les monuments figurent l’église Saint-Marc, une colonne baroque rappelant l’épidémie de peste de 1714 et le pont Saint-Jean, construit avant 1592 et considéré comme le plus ancien pont de pierre conservé sur la Morava. Au-delà du centre historique commence l’aire protégée de Litovelské Pomoraví, avec ses forêts alluviales, ses zones humides et ses méandres.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le pont Saint-Jean de Litovel fut construit avant 1592 et compte parmi les plus anciens ponts de pierre conservés sur la Morava.",
    "imageAlt": "L’hôtel de ville historique sur la place Přemysl Otakar à Litovel",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Litovel – la Venezia di Haná sui sei rami della Morava | Europe Explorer",
    "description": "Scopri Litovel, la Venezia di Haná, con il municipio storico sul canale Nečíz, il ponte di San Giovanni e l’area protetta di Litovelské Pomoraví.",
    "kicker": "Una città modellata dai sei rami della Morava",
    "lead": "Litovel unisce la storia di Haná a un fiume che attraversa le sue strade. I sei rami della Morava, il municipio storico sopra il canale Nečíz e la vicina Litovelské Pomoraví ne definiscono il carattere.",
    "support": "Stiamo preparando i contenuti cartografici dedicati a Litovel e ai suoi dintorni.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "La Venezia di Haná e il suo fiume",
    "story": "Litovel si trova dove il fiume Morava si divide in diversi rami. Il re Přemysl Otakar II fondò qui una nuova città; le ricerche archeologiche ne collocano le origini tra il 1252 e il 1256. I sei rami del fiume hanno dato a Litovel il soprannome di Venezia di Haná e ne definiscono ancora il carattere. Il canale del mulino Nečíz attraversa piazza Přemysl Otakar e la torre del municipio sorge sopra il suo corso. Tra i monumenti figurano la chiesa di San Marco, una colonna barocca in ricordo dell’epidemia del 1714 e il ponte di San Giovanni, costruito prima del 1592 e considerato il più antico ponte in pietra conservato sulla Morava. Oltre il centro storico inizia l’area protetta di Litovelské Pomoraví, con foreste alluvionali, zone umide e anse fluviali.",
    "factLabel": "Lo sapevi?",
    "fact": "Il ponte di San Giovanni a Litovel fu costruito prima del 1592 ed è considerato uno dei più antichi ponti in pietra conservati sulla Morava.",
    "imageAlt": "Il municipio storico in piazza Přemysl Otakar a Litovel",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Litovel – het Venetië van Haná aan zes armen van de Morava | Europe Explorer",
    "description": "Ontdek Litovel, het Venetië van Haná, met het historische stadhuis boven de Nečíz, de Sint-Jansbrug en het natuurgebied Litovelské Pomoraví.",
    "kicker": "Een stad gevormd door zes armen van de Morava",
    "lead": "Litovel verbindt de geschiedenis van Haná met een rivier die dwars door de straten stroomt. Zes armen van de Morava, het historische stadhuis boven de Nečíz en het nabijgelegen Litovelské Pomoraví geven de stad haar eigen karakter.",
    "support": "We bereiden de kaartpunten voor Litovel en omgeving momenteel voor.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Het Venetië van Haná en zijn rivier",
    "story": "Litovel ligt waar de rivier de Morava zich in verschillende armen splitst. Koning Přemysl Otakar II stichtte hier een nieuwe stad; archeologisch onderzoek dateert het ontstaan tussen 1252 en 1256. De zes rivierarmen bezorgden Litovel de bijnaam Venetië van Haná en bepalen nog altijd het bijzondere karakter. De molenbeek Nečíz loopt over het Přemysl Otakarplein en de stadhuistoren staat boven de waterloop. Bezienswaardigheden zijn de Sint-Marcuskerk, een barokke pestzuil ter herinnering aan de epidemie van 1714 en de Sint-Jansbrug, gebouwd vóór 1592 en beschouwd als de oudste bewaard gebleven stenen brug over de Morava. Buiten het historische centrum begint het beschermde natuurgebied Litovelské Pomoraví, met ooibossen, moerassen en kronkelende rivierarmen.",
    "factLabel": "Wist je dat?",
    "fact": "De Sint-Jansbrug in Litovel werd vóór 1592 gebouwd en geldt als een van de oudste bewaard gebleven stenen bruggen over de Morava.",
    "imageAlt": "Het historische stadhuis aan het Přemysl Otakarplein in Litovel",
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
    '<span aria-current="page">Litovel</span></nav>'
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
      name: 'Litovel',
      alternateName: ['Litovel', 'Littau'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Litovel Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.7016, longitude: 17.0752 },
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
        { '@type': 'ListItem', position: 3, name: 'Litovel', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-litovel')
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Litovel</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="960" height="1280" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
