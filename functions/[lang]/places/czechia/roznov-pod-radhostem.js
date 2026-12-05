import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/roznov-pod-radhostem'
const CENTER = { lat: '49.45811369127332', lon: '18.142359272300606', zoom: '15' }
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Jurkovi%C4%8Dova_rozhledna%2C_Karl%C5%AFv_kopec%2C_Ro%C5%BEnov_pod_Radho%C5%A1t%C4%9Bm.jpg/960px-Jurkovi%C4%8Dova_rozhledna%2C_Karl%C5%AFv_kopec%2C_Ro%C5%BEnov_pod_Radho%C5%A1t%C4%9Bm.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Jurkovi%C4%8Dova_rozhledna,_Karl%C5%AFv_kopec,_Ro%C5%BEnov_pod_Radho%C5%A1t%C4%9Bm.jpg",
  "author": "Fry72, Karel Frydrýšek",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
}
const SUPPORTED = ["cs","de","en","es","fr","it","nl"]
const COUNTRY = {
  "cs": "Česká republika",
  "de": "Tschechien",
  "en": "Czechia",
  "es": "Chequia",
  "fr": "Tchéquie",
  "it": "Cechia",
  "nl": "Tsjechië"
}
const REGION = {
  cs: 'Střední Morava', de: 'Mittelmähren', en: 'Central Moravia',
  es: 'Moravia Central', fr: 'Moravie centrale',
  it: 'Moravia centrale', nl: 'Centraal-Moravië'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Rožnov pod Radhoštěm – Valašské muzeum a Jurkovičova rozhledna | Europe Explorer",
    "description": "Objevte Rožnov pod Radhoštěm: Valašské muzeum v přírodě, dřevěné městečko, lázeňskou minulost a rozhlednu podle návrhu Dušana Jurkoviče.",
    "kicker": "Valašské příběhy pod horou Radhošť",
    "lead": "Rožnov pod Radhoštěm proměnil své dřevěné městečko v živé muzeum Valašska. Mezi roubenými domy, starými řemesly a Jurkovičovou rozhlednou tu minulost zůstává součástí každodenní krajiny.",
    "support": "Na mapě Europe Exploreru můžete objevovat historické centrum, Valašské muzeum v přírodě i místa v podhůří Beskyd.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Město, které přeneslo Valašsko do parku",
    "story": "První pravděpodobná písemná zmínka o Rožnově pochází z roku 1267. Město pod Radhoštěm bývalo po staletí převážně dřevěné; už roku 1687 se tu připomíná papírna a roku 1712 pivovar. Od konce 18. století přitahovalo návštěvníky také klimatické lázeňství. Nejslavnější kapitola však začala roku 1925. Při přípravách slavností Valašský rok přenesli členové muzejního spolku, zejména bratři Jaroňkové, dva dřevěné domy z náměstí do městského parku. Vzniklo jádro Dřevěného městečka a později Valašské muzeum v přírodě se třemi areály: Dřevěným městečkem, Valašskou dědinou a Mlýnskou dolinou. Nad muzeem stojí Jurkovičova rozhledna podle návrhu z roku 1896, dokončená až roku 2012. Rožnov tak uchovává valašskou minulost v živých stavbách, řemeslech a slavnostech.",
    "factLabel": "Věděli jste?",
    "fact": "Jurkovičova rozhledna byla postavena až v roce 2012 podle více než sto let starého návrhu architekta Dušana Samo Jurkoviče z roku 1896.",
    "imageAlt": "Jurkovičova rozhledna, dřevěná věž na Karlově kopci nad Rožnovem pod Radhoštěm",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Rožnov pod Radhoštěm – Walachisches Freilichtmuseum und Jurkovič-Turm | Europe Explorer",
    "description": "Entdecken Sie Rožnov pod Radhoštěm mit dem Walachischen Freilichtmuseum, dem Holzstädtchen, seiner Kurgeschichte und dem Aussichtsturm nach Jurkovič.",
    "kicker": "Walachische Geschichten am Fuß des Radhošť",
    "lead": "Rožnov pod Radhoštěm hat sein hölzernes Erbe in ein lebendiges Museum der Walachei verwandelt. Zwischen Blockhäusern, alten Handwerken und dem Aussichtsturm von Jurkovič bleibt Geschichte Teil der Landschaft.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, das Walachische Freilichtmuseum und Orte am Fuß der Beskiden.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Eine Stadt, die die Walachei in den Park holte",
    "story": "Rožnov wird erstmals 1267 vermutlich schriftlich erwähnt. Die Stadt war lange ein hölzernes Städtchen; 1687 ist eine Papiermühle belegt, 1712 eine Brauerei. Seit dem späten 18. Jahrhundert kamen Gäste auch wegen des Klimakurorts. Das bekannteste Kapitel begann 1925: Zur Vorbereitung des Volksfestes Walachisches Jahr versetzten Mitglieder des Museumsvereins, besonders die Brüder Jaroňek, zwei Holzhäuser vom Marktplatz in den Stadtpark. Daraus entstand das Holzstädtchen und später das Walachische Freilichtmuseum mit drei Bereichen: Holzstädtchen, Walachisches Dorf und Mühlental. Oberhalb des Museums steht der Aussichtsturm von Jurkovič. Er folgt einem Entwurf von 1896, wurde aber erst 2012 vollendet. Rožnov bewahrt die walachische Vergangenheit in lebendigen Gebäuden, Handwerken und Festen.",
    "factLabel": "Schon gewusst?",
    "fact": "Der 2012 eröffnete Aussichtsturm wurde nach einem mehr als hundert Jahre alten Entwurf des Architekten Dušan Samo Jurkovič von 1896 gebaut.",
    "imageAlt": "Jurkovič-Aussichtsturm, ein hölzerner Turm auf dem Karlův kopec oberhalb von Rožnov",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Rožnov pod Radhoštěm – Wallachian Open-Air Museum and Jurkovič Tower | Europe Explorer",
    "description": "Explore Rožnov pod Radhoštěm, home to the Wallachian Open-Air Museum, its wooden town, a historic spa tradition and Jurkovič’s lookout tower.",
    "kicker": "Wallachian stories beneath Mount Radhošť",
    "lead": "Rožnov pod Radhoštěm turned its wooden heritage into a living museum of Wallachia. Among timber houses, traditional crafts and the Jurkovič Lookout Tower, the past remains part of the landscape.",
    "support": "Explore the historic centre, Wallachian Open-Air Museum and the foothills of the Beskids on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "The town that brought Wallachia into the park",
    "story": "Rožnov’s earliest probable written mention dates to 1267. A paper mill is recorded here in 1687 and a brewery in 1712. From the late eighteenth century, visitors also came for its climate spa. The best-known chapter began in 1925. Preparing the Wallachian Year folk festival, members of the museum society, especially brothers Alois and Bohumír Jaroňek, moved two wooden houses from the square into the town park. This became the seed of the Little Wooden Town and later the Wallachian Open-Air Museum, now arranged in three areas: the Wooden Town, Wallachian Village and Mill Valley. Above the museum rises the Jurkovič Lookout Tower, based on an 1896 design but completed only in 2012. Rožnov keeps Wallachian heritage alive through its buildings, crafts and celebrations.",
    "factLabel": "Did you know?",
    "fact": "The 31-metre Jurkovič Lookout Tower was finally built in 2012, following Dušan Samo Jurkovič’s original 1896 design.",
    "imageAlt": "Jurkovič Lookout Tower, a distinctive wooden observation tower above Rožnov pod Radhoštěm",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Rožnov pod Radhoštěm – museo al aire libre valaco y torre Jurkovič | Europe Explorer",
    "description": "Descubre Rožnov pod Radhoštěm: el Museo Valaco al Aire Libre, sus casas de madera, su pasado termal y la torre mirador de Jurkovič.",
    "kicker": "Historias valacas al pie del monte Radhošť",
    "lead": "Rožnov pod Radhoštěm convirtió su legado de madera en un museo vivo de la cultura valaca. Entre casas tradicionales, antiguos oficios y la torre de Jurkovič, el pasado sigue formando parte del paisaje.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, el Museo Valaco al Aire Libre y las estribaciones de los Beskides.",
    "cta": "Explorar en el mapa",
    "storyTitle": "La ciudad que trasladó Valaquia al parque",
    "story": "La primera mención escrita probable de Rožnov data de 1267. Rožnov fue durante siglos un pueblo de madera; ya en 1687 se documenta una fábrica de papel y en 1712 una cervecería. Su capítulo más conocido comenzó en 1925. Durante los preparativos de la fiesta folclórica Año Valaco, miembros de la asociación del museo, especialmente los hermanos Alois y Bohumír Jaroňek, trasladaron dos casas de madera desde la plaza al parque municipal. Así nació la Pequeña Ciudad de Madera y, más tarde, el Museo Valaco al Aire Libre, hoy dividido en tres espacios: Ciudad de Madera, Aldea Valaca y Valle de los Molinos. Sobre el museo se alza la torre mirador de Jurkovič, basada en un diseño de 1896 y construida finalmente en 2012. Rožnov mantiene vivo su patrimonio mediante edificios, oficios y celebraciones.",
    "factLabel": "¿Sabías que…?",
    "fact": "La torre mirador de Jurkovič se terminó en 2012 siguiendo un diseño original de 1896 del arquitecto Dušan Samo Jurkovič.",
    "imageAlt": "Torre mirador de Jurkovič, torre de madera sobre Rožnov pod Radhoštěm",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Rožnov pod Radhoštěm – musée valaque en plein air et tour Jurkovič | Europe Explorer",
    "description": "Découvrez Rožnov pod Radhoštěm, son musée valaque en plein air, ses maisons en bois, son passé thermal et la tour panoramique Jurkovič.",
    "kicker": "Histoires valaques au pied du mont Radhošť",
    "lead": "Rožnov pod Radhoštěm a transformé son patrimoine de bois en un musée vivant de la culture valaque. Entre maisons à colombages, métiers anciens et tour Jurkovič, le passé reste présent dans le paysage.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, le musée valaque en plein air et les contreforts des Beskides.",
    "cta": "Explorer sur la carte",
    "storyTitle": "La ville qui a installé la Valachie dans son parc",
    "story": "La première mention écrite probable de Rožnov date de 1267. Pendant des siècles, la ville au pied du Radhošť fut surtout bâtie en bois ; un moulin à papier est attesté dès 1687 et une brasserie en 1712. Son chapitre le plus célèbre commence en 1925. Pour la fête folklorique Valašský rok, des membres de l’association du musée, notamment les frères Alois et Bohumír Jaroňek, déplacèrent deux maisons en bois de la place vers le parc municipal. Ce fut le noyau de la Petite Ville de bois, devenue le Musée valaque en plein air, aujourd’hui organisé en trois espaces : Ville de bois, Village valaque et Vallée des moulins. Au-dessus se dresse la tour Jurkovič, inspirée d’un projet de 1896 et construite en 2012. Rožnov fait vivre son héritage dans ses bâtiments, ses métiers et ses fêtes.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La tour Jurkovič, haute de 31 mètres, a été construite en 2012 d’après un projet de l’architecte Dušan Samo Jurkovič datant de 1896.",
    "imageAlt": "Tour panoramique Jurkovič, tour en bois surplombant Rožnov pod Radhoštěm",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Rožnov pod Radhoštěm – museo valacco all’aperto e torre Jurkovič | Europe Explorer",
    "description": "Scopri Rožnov pod Radhoštěm, il Museo valacco all’aperto, le case di legno, la tradizione termale e la torre panoramica Jurkovič.",
    "kicker": "Storie valacche ai piedi del monte Radhošť",
    "lead": "Rožnov pod Radhoštěm ha trasformato il proprio patrimonio ligneo in un museo vivo della cultura valacca. Tra case in legno, antichi mestieri e la torre Jurkovič, il passato continua a vivere nel paesaggio.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico, il Museo valacco all’aperto e i contrafforti dei Beschidi.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "La città che ha portato la Valacchia nel parco",
    "story": "La prima probabile menzione scritta di Rožnov risale al 1267. Per secoli la città ai piedi del Radhošť fu costruita soprattutto in legno; nel 1687 è documentata una cartiera e nel 1712 un birrificio. Il capitolo più celebre iniziò nel 1925. Per la festa folkloristica Valašský rok, membri dell’associazione museale, soprattutto i fratelli Alois e Bohumír Jaroňek, trasferirono due case di legno dalla piazza al parco cittadino. Nacque così il nucleo della Piccola città di legno e, in seguito, il Museo valacco all’aperto, oggi articolato in tre aree: Città di legno, Villaggio valacco e Valle dei mulini. Sopra il museo si erge la torre panoramica Jurkovič, ispirata a un progetto del 1896 e realizzata nel 2012. Rožnov mantiene viva la memoria valacca con edifici, mestieri e feste.",
    "factLabel": "Lo sapevi?",
    "fact": "La torre panoramica Jurkovič, alta 31 metri, fu completata nel 2012 seguendo il progetto del 1896 dell’architetto Dušan Samo Jurkovič.",
    "imageAlt": "Torre panoramica Jurkovič, struttura lignea sopra Rožnov pod Radhoštěm",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Rožnov pod Radhoštěm – Walachijs openluchtmuseum en Jurkovič-uitkijktoren | Europe Explorer",
    "description": "Ontdek Rožnov pod Radhoštěm: het Walachijse Openluchtmuseum, houten huizen, een kuurverleden en de uitkijktoren van Jurkovič.",
    "kicker": "Walachijse verhalen aan de voet van de Radhošť",
    "lead": "Rožnov pod Radhoštěm maakte van zijn houten erfgoed een levend museum van de Walachijse cultuur. Tussen houten huizen, oude ambachten en de uitkijktoren van Jurkovič blijft het verleden zichtbaar in het landschap.",
    "support": "Ontdek op de kaart van Europe Explorer het historische centrum, het Walachijse Openluchtmuseum en de uitlopers van het Beskidgebergte.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "De stad die Walachije naar het park bracht",
    "story": "De eerste waarschijnlijke schriftelijke vermelding van Rožnov dateert uit 1267. Eeuwenlang bestond de stad aan de voet van de Radhošť grotendeels uit houten gebouwen; in 1687 wordt een papiermolen genoemd en in 1712 een brouwerij. Het bekendste hoofdstuk begon in 1925. Voor het volksfeest Walachijse Jaar verplaatsten leden van de museumvereniging, vooral de broers Alois en Bohumír Jaroňek, twee houten huizen van het plein naar het stadspark. Dat werd de basis van het Houten Stadje en later van het Walachijse Openluchtmuseum, met drie delen: het Houten Stadje, het Walachijse Dorp en de Molenvallei. Boven het museum staat de uitkijktoren van Jurkovič, gebaseerd op een ontwerp uit 1896 en gebouwd in 2012. Rožnov houdt het Walachijse erfgoed levend met gebouwen, ambachten en feesten.",
    "factLabel": "Wist je dat?",
    "fact": "De 31 meter hoge uitkijktoren van Jurkovič werd pas in 2012 gebouwd naar een ontwerp uit 1896 van architect Dušan Samo Jurkovič.",
    "imageAlt": "Jurkovič-uitkijktoren, een houten toren boven Rožnov pod Radhoštěm",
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
    '<span aria-current="page">Rožnov pod Radhoštěm</span></nav>'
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
      name: 'Rožnov pod Radhoštěm',
      alternateName: ['Rožnov', 'Rosenau unter dem Radhoscht'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Rožnov pod Radhoštěm District, Zlín Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.45811369127332, longitude: 18.142359272300606 },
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
        { '@type': 'ListItem', position: 3, name: 'Rožnov pod Radhoštěm', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-roznov-pod-radhostem')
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Rožnov pod Radhoštěm</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="3472" height="4624" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
