import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/bohumin'
const CENTER = { lat: '49.903203', lon: '18.357958', zoom: '16' }
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/N%C3%A1dra%C5%BE%C3%AD_Bohum%C3%ADn%2C_l%C3%A1vka.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:N%C3%A1dra%C5%BE%C3%AD_Bohum%C3%ADn,_l%C3%A1vka.jpg',
  author: 'ŠJů',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia',
  fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  cs: 'Severní Morava a Slezsko',
  de: 'Nordmähren und Schlesien',
  en: 'North Moravia and Silesia',
  es: 'Moravia del Norte y Silesia',
  fr: 'Moravie du Nord et Silésie',
  it: 'Moravia settentrionale e Slesia',
  nl: 'Noord-Moravië en Silezië'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Bohumín – železniční brána Slezska mezi Odrou a Olší | Europe Explorer",
    "description": "Poznejte Bohumín: významný železniční uzel, historický Starý Bohumín, 170metrovou ocelovou lávku i Hraniční meandry Odry.",
    "kicker": "Město, kde se potkává železnice, hranice a říční krajina",
    "lead": "Bohumín leží na česko-polském pomezí, u soutoku Odry a Olše. Jeho příběh formovaly obchodní stezky, železniční uzel i krajina řek, která si dodnes uchovala překvapivě divokou podobu.",
    "support": "Na mapě Europe Exploreru můžete prozkoumat historická místa Bohumína, nádražní okolí i přírodní zákoutí podél Odry.",
    "cta": "Prozkoumat Bohumín na mapě",
    "storyTitle": "Od staré obchodní osady k železniční křižovatce",
    "story": "Bohumín vyrostl na místě, kde se křížily obchodní cesty a kde bylo možné překročit Odru. První písemná zmínka o osadě Bogun se obvykle klade do roku 1256, text ve sbírce královny Kunhuty však není datován. Ze Starého Bohumína se později rozvinul Nový Bohumín kolem železnice. První vlak sem přijel 1. května 1847 a nádraží proměnilo město v důležitý dopravní uzel. Jeho příběh připomíná 170 metrů dlouhá ocelová lávka nad kolejištěm: nejstarší část vznikla roku 1870, prodloužení následovalo v letech 1901–1902. Jinou tvář města odhalují Hraniční meandry Odry, chráněná krajina na česko-polské hranici s lužními lesy a přirozenými zákruty řeky. Bohumín tak spojuje železniční ruch, slezské dědictví a překvapivě divokou říční přírodu.",
    "factLabel": "Věděli jste?",
    "fact": "První vlak přijel do Bohumína 1. května 1847. Ocelová pěší lávka nad kolejištěm má 170 metrů a její nejstarší část pochází z roku 1870.",
    "imageAlt": "Ocelová pěší lávka nad kolejištěm železniční stanice v Bohumíně",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Bohumín (Oderberg) – Eisenbahnknoten zwischen Oder und Olsa | Europe Explorer",
    "description": "Entdecken Sie Bohumín: einen bedeutenden Eisenbahnknoten, das historische Starý Bohumín, eine 170 Meter lange Stahlbrücke und die Oder-Grenzmäander.",
    "kicker": "Eine Stadt zwischen Bahnlinien, Grenze und Flusslandschaft",
    "lead": "Bohumín liegt an der tschechisch-polnischen Grenze, am Zusammenfluss von Oder und Olsa. Handelswege, Eisenbahn und eine bis heute überraschend wilde Flusslandschaft prägen die Stadt.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte historische Orte, das Bahnhofsviertel und die Naturlandschaft entlang der Oder.",
    "cta": "Bohumín auf der Karte entdecken",
    "storyTitle": "Von der alten Handelssiedlung zum Eisenbahnknoten",
    "story": "Bohumín entstand dort, wo Handelswege zusammentrafen und die Oder überquert werden konnte. Die erste schriftliche Erwähnung der Siedlung Bogun wird meist auf 1256 datiert; der Text in Königin Kunigundes Sammlung ist jedoch undatiert. Aus Starý Bohumín entwickelte sich später Nový Bohumín rund um die Eisenbahn. Der erste Zug traf am 1. Mai 1847 ein und machte den Bahnhof zu einem wichtigen Verkehrsknoten. Daran erinnert eine 170 Meter lange Stahlbrücke über den Gleisen: Ihr ältester Teil entstand 1870, 1901–1902 wurde sie verlängert. Einen anderen Charakter zeigen die Oder-Grenzmäander an der tschechisch-polnischen Grenze, wo Auwälder und natürliche Flussschleifen geschützt werden. Bohumín verbindet Eisenbahngeschichte, schlesisches Erbe und wilde Flussnatur.",
    "factLabel": "Schon gewusst?",
    "fact": "Der erste Zug erreichte Bohumín am 1. Mai 1847. Die 170 Meter lange Stahlbrücke über den Gleisen besitzt einen ältesten Bauteil aus dem Jahr 1870.",
    "imageAlt": "Stählerne Fußgängerbrücke über den Gleisen des Bahnhofs Bohumín",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Bohumín – a railway gateway to Silesia between the Oder and Olza | Europe Explorer",
    "description": "Discover Bohumín, a major railway junction on the Polish border, with historic Starý Bohumín, its 170-metre footbridge and the Oder meanders.",
    "kicker": "Where railways, borders and river landscapes meet",
    "lead": "Bohumín stands on the Czech–Polish border, where the Oder and Olza meet. Its story has been shaped by trading routes, a major railway junction and a river landscape that remains surprisingly wild.",
    "support": "Explore Bohumín’s historic places, railway quarter and riverside nature on the Europe Explorer map.",
    "cta": "Explore Bohumín on the map",
    "storyTitle": "From a trading settlement to a railway crossroads",
    "story": "Bohumín grew where trading routes met and travellers could cross the River Oder. The settlement called Bogun is usually linked to a first written reference from 1256, although Queen Kunigunde’s collection is undated. Starý Bohumín was later joined by Nový Bohumín, built around the railway. The first train arrived on 1 May 1847, making the station a major regional junction. Its story remains visible in a 170-metre steel footbridge above the tracks: the oldest section dates from 1870 and it was extended in 1901–1902. A different side of the town appears along the Border Meanders of the Oder, where floodplain woodland and natural river bends are protected on the Czech–Polish frontier. Bohumín brings together railway heritage, Silesian history and wild riverside nature.",
    "factLabel": "Did you know?",
    "fact": "The first train reached Bohumín on 1 May 1847. The steel footbridge above the railway tracks is 170 metres long and its oldest section dates from 1870.",
    "imageAlt": "Steel pedestrian footbridge crossing the railway tracks at Bohumín station",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Bohumín – puerta ferroviaria de Silesia entre el Óder y el Olza | Europe Explorer",
    "description": "Descubre Bohumín, importante nudo ferroviario junto a Polonia, con el histórico Starý Bohumín, su pasarela de 170 metros y los meandros del Óder.",
    "kicker": "Una ciudad entre ferrocarriles, frontera y paisaje fluvial",
    "lead": "Bohumín se encuentra en la frontera checo-polaca, donde confluyen los ríos Óder y Olza. Su historia está marcada por las rutas comerciales, el ferrocarril y una naturaleza fluvial sorprendentemente salvaje.",
    "support": "Explora en el mapa de Europe Explorer los lugares históricos, el entorno ferroviario y la naturaleza junto al Óder.",
    "cta": "Explorar Bohumín en el mapa",
    "storyTitle": "De asentamiento comercial a cruce ferroviario",
    "story": "Bohumín creció donde se cruzaban rutas comerciales y era posible atravesar el Óder. La primera referencia escrita a Bogun suele situarse en 1256, aunque la colección de la reina Kunigunda no está fechada. Al antiguo Starý Bohumín se sumó Nový Bohumín, desarrollado alrededor del ferrocarril. El primer tren llegó el 1 de mayo de 1847 y la estación convirtió la localidad en un nudo regional. Su historia sigue visible en una pasarela de acero de 170 metros sobre las vías: el tramo más antiguo data de 1870 y se amplió en 1901–1902. Otro rostro aparece en los Meandros Fronterizos del Óder, donde se protegen bosques aluviales y curvas naturales del río junto a la frontera checo-polaca. Bohumín reúne patrimonio ferroviario, historia silesiana y naturaleza fluvial sorprendentemente salvaje.",
    "factLabel": "¿Sabías que…?",
    "fact": "El primer tren llegó a Bohumín el 1 de mayo de 1847. La pasarela metálica sobre las vías mide 170 metros y su tramo más antiguo data de 1870.",
    "imageAlt": "Pasarela peatonal de acero sobre las vías de la estación de Bohumín",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Bohumín – carrefour ferroviaire de Silésie entre l’Oder et l’Olza | Europe Explorer",
    "description": "Découvrez Bohumín, grand carrefour ferroviaire à la frontière polonaise, son vieux quartier, sa passerelle de 170 mètres et les méandres de l’Oder.",
    "kicker": "Une ville entre voies ferrées, frontière et paysage fluvial",
    "lead": "Bohumín se situe à la frontière tchéco-polonaise, au confluent de l’Oder et de l’Olza. Son histoire mêle routes commerciales, chemin de fer et nature fluviale restée étonnamment sauvage.",
    "support": "Explorez sur la carte Europe Explorer les lieux historiques, le quartier de la gare et les paysages naturels de l’Oder.",
    "cta": "Explorer Bohumín sur la carte",
    "storyTitle": "D’un ancien lieu de commerce à un carrefour ferroviaire",
    "story": "Bohumín s’est développé là où se croisaient des routes commerciales et où l’on pouvait franchir l’Oder. La première mention de Bogun est souvent datée de 1256, mais le texte de la reine Cunégonde est sans date. À l’ancien Starý Bohumín s’est ensuite ajouté Nový Bohumín, développé autour du chemin de fer. Le premier train arriva le 1er mai 1847 et la gare fit de la ville un nœud régional. Son histoire se lit dans une passerelle en acier de 170 mètres au-dessus des voies : la partie la plus ancienne date de 1870 et fut prolongée en 1901–1902. Un autre visage apparaît dans les méandres frontaliers de l’Oder, où des forêts alluviales et les courbes naturelles du fleuve sont protégées. Bohumín associe héritage ferroviaire, histoire silésienne et nature fluviale sauvage.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le premier train arriva à Bohumín le 1er mai 1847. La passerelle métallique au-dessus des voies mesure 170 mètres et sa partie la plus ancienne date de 1870.",
    "imageAlt": "Passerelle piétonne en acier au-dessus des voies de la gare de Bohumín",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Bohumín – crocevia ferroviario della Slesia tra Oder e Olza | Europe Explorer",
    "description": "Scopri Bohumín, importante nodo ferroviario al confine con la Polonia, con Starý Bohumín, la passerella di 170 metri e i meandri dell’Oder.",
    "kicker": "Una città tra ferrovie, confini e paesaggi fluviali",
    "lead": "Bohumín sorge al confine ceco-polacco, dove si incontrano i fiumi Oder e Olza. La sua storia è legata alle rotte commerciali, alla ferrovia e a una natura fluviale ancora sorprendentemente selvaggia.",
    "support": "Esplora sulla mappa di Europe Explorer i luoghi storici, il quartiere della stazione e gli ambienti naturali lungo l’Oder.",
    "cta": "Esplora Bohumín sulla mappa",
    "storyTitle": "Da insediamento commerciale a crocevia ferroviario",
    "story": "Bohumín è cresciuta dove si incrociavano le rotte commerciali e si poteva attraversare l’Oder. La prima menzione scritta di Bogun viene generalmente collocata nel 1256, anche se la raccolta della regina Cunegonda non è datata. All’antico Starý Bohumín si aggiunse Nový Bohumín, sviluppata attorno alla ferrovia. Il primo treno arrivò il 1º maggio 1847 e la stazione trasformò la città in un nodo regionale. La storia è visibile in una passerella d’acciaio di 170 metri sopra i binari: la parte più antica risale al 1870 e fu prolungata nel 1901–1902. Un volto diverso si scopre nei Meandri di confine dell’Oder, dove sono protetti boschi alluvionali e anse naturali lungo il confine ceco-polacco. Bohumín unisce eredità ferroviaria, storia slesiana e natura fluviale selvaggia.",
    "factLabel": "Lo sapevi?",
    "fact": "Il primo treno arrivò a Bohumín il 1º maggio 1847. La passerella d’acciaio sopra i binari è lunga 170 metri e la sua parte più antica risale al 1870.",
    "imageAlt": "Passerella pedonale in acciaio sopra i binari della stazione di Bohumín",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Bohumín – spoorwegknooppunt in Silezië tussen de Oder en Olza | Europe Explorer",
    "description": "Ontdek Bohumín, een belangrijk spoorwegknooppunt aan de Poolse grens, met het historische Starý Bohumín, de 170 meter lange brug en de Oder-meanders.",
    "kicker": "Een stad waar spoorwegen, grenzen en riviernatuur samenkomen",
    "lead": "Bohumín ligt aan de Tsjechisch-Poolse grens, waar de Oder en Olza samenvloeien. Handelsroutes, de spoorweg en een verrassend wild rivierlandschap hebben de stad gevormd.",
    "support": "Ontdek op de Europe Explorer-kaart historische plekken, de stationswijk en de natuur langs de Oder.",
    "cta": "Ontdek Bohumín op de kaart",
    "storyTitle": "Van handelsnederzetting tot spoorwegknooppunt",
    "story": "Bohumín groeide waar handelsroutes elkaar kruisten en reizigers de Oder konden oversteken. De eerste schriftelijke verwijzing naar Bogun wordt meestal in 1256 geplaatst, al is de verzameling van koningin Kunigunde ongedateerd. Naast Starý Bohumín ontstond Nový Bohumín rond de spoorweg. De eerste trein arriveerde op 1 mei 1847 en het station maakte de plaats tot een regionaal knooppunt. De geschiedenis is nog zichtbaar in een 170 meter lange stalen voetgangersbrug boven de sporen: het oudste deel dateert uit 1870 en werd in 1901–1902 verlengd. Een ander gezicht toont Bohumín bij de Grensmeanders van de Oder, waar ooibossen en natuurlijke rivierbochten langs de Tsjechisch-Poolse grens worden beschermd. De stad verbindt spoorwegerfgoed, Silezische geschiedenis en wilde riviernatuur.",
    "factLabel": "Wist je dat?",
    "fact": "De eerste trein kwam op 1 mei 1847 in Bohumín aan. De stalen voetgangersbrug boven de sporen is 170 meter lang; het oudste deel dateert uit 1870.",
    "imageAlt": "Stalen voetgangersbrug over de sporen van station Bohumín",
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
    '<a href="/' + lang + '/places/czechia/north-moravia-silesia">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Bohumín</span></nav>'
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
      name: 'Bohumín',
      alternateName: ['Oderberg'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Moravian-Silesian Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.903203, longitude: 18.357958 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/czechia/north-moravia-silesia' },
        { '@type': 'ListItem', position: 3, name: 'Bohumín', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-bohumin')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Bohumín</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="2954" height="2352" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
