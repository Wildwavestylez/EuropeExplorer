import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/zabreh'
const CENTER = { lat: '49.8819', lon: '16.8720', zoom: '16' }
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Castle_in_Zabreh.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Castle_in_Zabreh.jpg',
  author: 'Michal Maňas',
  license: 'Public domain',
  licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-self'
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
    "title": "Zábřeh – hrad Tunklů, železnice a Jan Eskymo Welzl | Europe Explorer",
    "description": "Objevte Zábřeh: středověký hrad přestavěný na zámek, Masarykovo náměstí, rybník Oborník a příběh polárníka Jana Eskymo Welzla.",
    "kicker": "Město, odkud se vypravil rodák až na daleký sever",
    "lead": "Zábřeh spojuje středověké šlechtické sídlo, železniční historii a mimořádný příběh cestovatele Jana Eskymo Welzla. Jeho historické jádro leží nad údolím Moravské Sázavy.",
    "support": "Na mapě objevujte historické centrum Zábřehu a jeho okolí podle aktuálního pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Zábřeh na mapě",
    "storyTitle": "Od hradu Tunklů k příběhům z polárního severu",
    "story": "První písemná zmínka o Zábřehu pochází z roku 1254; už roku 1278 je doložen jako město na cestě podél Moravské Sázavy. Nejvýraznější vzestup přinesli Tunklové, kteří si zde vybudovali rodové sídlo a z města učinili centrum rozsáhlého panství. Jiří starší Tunkl proslul zakládáním rybníků – z někdejší soustavy zůstal ve městě Oborník. Hrad, jehož počátky sahají do středověku, připomíná pozdně gotická přestavba datovaná erbovní deskou do roku 1478; později získal renesanční i barokní podobu. Zábřeh se proměnil také s příchodem železnice v polovině 19. století a roku 1871 získal odbočku směrem na Zábřeh a Sobotín. Město je navíc rodištěm Jana Eskymo Welzla, který se vydal přes Sibiř až k arktickým ostrovům. Jeho neobyčejné vyprávění se stalo součástí české cestopisné literatury.",
    "factLabel": "Věděli jste?",
    "fact": "Jan Eskymo Welzl se narodil v Zábřehu 15. srpna 1868.",
    "imageAlt": "Zábřežský zámek, někdejší středověký hrad přestavěný na renesanční a barokní sídlo",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Zábřeh – Tunkl-Burg, Eisenbahngeschichte und Jan Eskymo Welzl | Europe Explorer",
    "description": "Entdecken Sie Zábřeh mit seiner Burg, dem Masaryk-Platz, dem Oborník-Teich und der Geschichte des Polarreisenden Jan Eskymo Welzl.",
    "kicker": "Eine mährische Stadt mit einer Geschichte bis in die Arktis",
    "lead": "Zábřeh verbindet einen mittelalterlichen Herrensitz, die Geschichte der Eisenbahn und das außergewöhnliche Leben des Reisenden Jan Eskymo Welzl.",
    "support": "Entdecken Sie die Altstadt und ihre Umgebung auf der Karte – je nach aktueller Datenabdeckung von Europe Explorer.",
    "cta": "Zábřeh auf der Karte entdecken",
    "storyTitle": "Von der Burg der Tunkl bis zu Geschichten aus dem hohen Norden",
    "story": "Zábřeh wurde 1254 erstmals erwähnt und 1278 bereits als Stadt bezeichnet. Die Tunkl machten es zum Zentrum ihres Herrschaftsgebiets. Jiří Tunkl legte Teiche an; der Oborník-Teich ist der letzte Rest im Stadtgebiet. Die mittelalterliche Burg wurde um 1478 spätgotisch umgestaltet, wie eine Wappentafel belegt, und erhielt später Renaissance- und Barockelemente. Im 19. Jahrhundert machte die Eisenbahn Zábřeh zum Verkehrsknoten: Die Strecke Olmütz–Prag stärkte Handel und Industrie, 1871 kam die Verbindung Richtung Zábřeh und Sobotín hinzu. Zábřeh ist die Geburtsstadt des Abenteurers Jan Eskymo Welzl. Seine Reisen durch Sibirien bis zu den arktischen Inseln und seine später veröffentlichten Erzählungen machten ihn weit über Mähren hinaus bekannt.",
    "factLabel": "Schon gewusst?",
    "fact": "Jan Eskymo Welzl wurde am 15. August 1868 in Zábřeh geboren.",
    "imageAlt": "Schloss Zábřeh, die ehemalige mittelalterliche Burg mit Renaissance- und Barockumbauten",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Zábřeh – a Tunkl castle, railway heritage and Jan Eskymo Welzl | Europe Explorer",
    "description": "Discover Zábřeh, its medieval castle, Masaryk Square, Oborník pond and the remarkable story of Arctic traveller Jan Eskymo Welzl.",
    "kicker": "A Moravian town with a story that reaches the Arctic",
    "lead": "Zábřeh brings together a medieval castle, a railway crossroads and the remarkable life of explorer Jan Eskymo Welzl, born here before setting out for the far north.",
    "support": "Explore Zábřeh’s historic centre and surroundings on the map, subject to current Europe Explorer coverage.",
    "cta": "Explore Zábřeh on the map",
    "storyTitle": "From the Tunkl castle to stories of the Arctic",
    "story": "Zábřeh was first recorded in 1254 and was a town by 1278, beside the Moravská Sázava on an important regional route. Its medieval rise came under the Tunkl family, who made it the centre of a large estate. Jiří the Elder Tunkl created fishponds; Oborník is the last surviving pond in town. The castle was rebuilt in late Gothic style around 1478, a date preserved on a heraldic stone, and later gained Renaissance and Baroque features. Railways reshaped Zábřeh in the 19th century: the Olomouc–Prague line made it an important transport centre, followed by a branch towards Zábřeh and Sobotín in 1871. The town is also the birthplace of Jan Eskymo Welzl, whose travels across Siberia and the Arctic islands inspired books that made his adventures known far beyond Moravia.",
    "factLabel": "Did you know?",
    "fact": "Jan Eskymo Welzl was born in Zábřeh on 15 August 1868.",
    "imageAlt": "Zábřeh Chateau, the former medieval castle rebuilt with Renaissance and Baroque features",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Zábřeh – el castillo de los Tunkl y la historia de Jan Eskymo Welzl | Europe Explorer",
    "description": "Descubre Zábřeh, su castillo medieval, la plaza Masaryk, el estanque Oborník y la vida del viajero polar Jan Eskymo Welzl.",
    "kicker": "Una ciudad morava con una historia que llega hasta el Ártico",
    "lead": "Zábřeh reúne un antiguo castillo señorial, una historia ferroviaria y la extraordinaria vida del viajero Jan Eskymo Welzl, nacido aquí antes de partir hacia el norte.",
    "support": "Explora el centro histórico y los alrededores en el mapa, según la cobertura actual de Europe Explorer.",
    "cta": "Explorar Zábřeh en el mapa",
    "storyTitle": "Del castillo de los Tunkl a las historias del Ártico",
    "story": "La primera mención de Zábřeh data de 1254 y en 1278 ya era ciudad junto al río Moravská Sázava. Su auge llegó con los Tunkl, que la convirtieron en centro de un señorío. Jiří Tunkl el Viejo impulsó la creación de estanques; el de Oborník es el único que permanece en la ciudad. El castillo fue reconstruido en estilo gótico tardío hacia 1478, fecha que recuerda una placa heráldica, y más tarde recibió elementos renacentistas y barrocos. En el siglo XIX, el ferrocarril convirtió Zábřeh en un centro de transporte en la línea Olomouc–Praga; en 1871 se añadió un ramal hacia Zábřeh y Sobotín. La ciudad natal del aventurero Jan Eskymo Welzl conserva su memoria: sus viajes por Siberia y las islas árticas inspiraron libros que difundieron sus relatos mucho más allá de Moravia.",
    "factLabel": "¿Sabías que…?",
    "fact": "Jan Eskymo Welzl nació en Zábřeh el 15 de agosto de 1868.",
    "imageAlt": "El castillo de Zábřeh, antigua fortaleza medieval transformada con elementos renacentistas y barrocos",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Zábřeh – château des Tunkl et aventures de Jan Eskymo Welzl | Europe Explorer",
    "description": "Découvrez Zábřeh, son château médiéval, la place Masaryk, l’étang d’Oborník et le destin de l’explorateur Jan Eskymo Welzl.",
    "kicker": "Une ville morave dont l’histoire rejoint le Grand Nord",
    "lead": "Zábřeh associe un ancien château seigneurial, un passé ferroviaire et le destin remarquable de Jan Eskymo Welzl, explorateur né ici avant de partir vers le Nord.",
    "support": "Explorez le centre historique et ses environs sur la carte, selon la couverture actuelle d’Europe Explorer.",
    "cta": "Explorer Zábřeh sur la carte",
    "storyTitle": "Du château des Tunkl aux récits de l’Arctique",
    "story": "La première mention écrite de Zábřeh date de 1254 ; en 1278, le lieu est déjà une ville, au bord de la Moravská Sázava et d’un ancien itinéraire régional. Son essor médiéval est lié à la famille Tunkl, qui en fit le centre d’un vaste domaine. Jiří Tunkl l’Ancien fit aménager des étangs ; celui d’Oborník est le seul vestige de ce réseau dans la ville. Le château médiéval fut remanié dans le style gothique tardif vers 1478, date rappelée par une plaque armoriée, puis reçut des éléments Renaissance et baroques. Au XIXe siècle, le chemin de fer transforma Zábřeh en carrefour sur la ligne Olomouc–Prague ; une liaison vers Zábřeh et Sobotín suivit en 1871. La ville est aussi le berceau de Jan Eskymo Welzl, aventurier dont les voyages en Sibérie et dans les îles arctiques inspirèrent des livres.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Jan Eskymo Welzl est né à Zábřeh le 15 août 1868.",
    "imageAlt": "Le château de Zábřeh, ancien château médiéval remanié aux époques Renaissance et baroque",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Zábřeh – il castello dei Tunkl e le avventure di Jan Eskymo Welzl | Europe Explorer",
    "description": "Scopri Zábřeh, il castello medievale, piazza Masaryk, lo stagno di Oborník e la storia dell’esploratore polare Jan Eskymo Welzl.",
    "kicker": "Una città morava con una storia che arriva fino all’Artico",
    "lead": "Zábřeh unisce un antico castello signorile, la storia delle ferrovie e la vita straordinaria dell’esploratore Jan Eskymo Welzl, nato qui prima di partire verso il Nord.",
    "support": "Esplora il centro storico e i dintorni sulla mappa, secondo la copertura attuale di Europe Explorer.",
    "cta": "Esplora Zábřeh sulla mappa",
    "storyTitle": "Dal castello dei Tunkl ai racconti dell’Artico",
    "story": "La prima attestazione di Zábřeh risale al 1254 e nel 1278 il luogo è già città, lungo il fiume Moravská Sázava e un’antica via regionale. Il suo sviluppo medievale si legò alla famiglia Tunkl, che ne fece il centro di un vasto dominio. Jiří Tunkl il Vecchio è ricordato per la creazione di stagni; quello di Oborník è l’unico rimasto in città. Il castello medievale fu ricostruito in forme tardogotiche intorno al 1478, data ricordata da una lastra araldica, e in seguito acquisì elementi rinascimentali e barocchi. Nell’Ottocento la ferrovia trasformò Zábřeh in un nodo sulla linea Olomouc–Praga; nel 1871 si aggiunse il collegamento verso Zábřeh e Sobotín. La città diede i natali all’avventuriero Jan Eskymo Welzl, i cui viaggi in Siberia e nelle isole artiche ispirarono libri e racconti.",
    "factLabel": "Lo sapevi?",
    "fact": "Jan Eskymo Welzl nacque a Zábřeh il 15 agosto 1868.",
    "imageAlt": "Il castello di Zábřeh, antica fortezza medievale trasformata con elementi rinascimentali e barocchi",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Zábřeh – het kasteel van de Tunkls en Jan Eskymo Welzl | Europe Explorer",
    "description": "Ontdek Zábřeh met het middeleeuwse kasteel, het Masarykplein, de vijver Oborník en het verhaal van poolreiziger Jan Eskymo Welzl.",
    "kicker": "Een Moravische stad met een verhaal tot in het poolgebied",
    "lead": "Zábřeh verbindt een middeleeuws kasteel, spoorweggeschiedenis en het bijzondere leven van ontdekkingsreiziger Jan Eskymo Welzl, die hier werd geboren.",
    "support": "Ontdek het historische centrum en de omgeving op de kaart, afhankelijk van de actuele dekking van Europe Explorer.",
    "cta": "Ontdek Zábřeh op de kaart",
    "storyTitle": "Van het kasteel van de Tunkls tot verhalen uit het poolgebied",
    "story": "De eerste vermelding van Zábřeh dateert uit 1254; in 1278 wordt het al een stad genoemd. De middeleeuwse bloei kwam onder de familie Tunkl, die er het centrum van een groot landgoed van maakte. Jiří Tunkl de Oudere liet visvijvers aanleggen; de Oborník-vijver is het enige overblijfsel in de stad. Het middeleeuwse kasteel werd rond 1478 in laatgotische stijl verbouwd, zoals een gedateerd wapenschild herinnert, en kreeg later renaissance- en barokke elementen. In de 19e eeuw maakte de spoorweg Zábřeh tot een belangrijk knooppunt op de lijn Olomouc–Praag. In 1871 volgde een aftakking richting Zábřeh en Sobotín. Zábřeh is de geboorteplaats van avonturier Jan Eskymo Welzl. Zijn reizen door Siberië en naar de Arctische eilanden werden later in boeken beschreven en maakten zijn verhalen bekend.",
    "factLabel": "Wist je dat?",
    "fact": "Jan Eskymo Welzl werd op 15 augustus 1868 in Zábřeh geboren.",
    "imageAlt": "Kasteel Zábřeh, het voormalige middeleeuwse kasteel met renaissance- en barokke verbouwingen",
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
    '<span aria-current="page">Zábřeh</span></nav>'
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
      name: 'Zábřeh',
      alternateName: ['Zábřeh na Moravě', 'Zabreh'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Olomouc Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.8819, longitude: 16.872 },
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
        { '@type': 'ListItem', position: 3, name: 'Zábřeh', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-zabreh')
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Zábřeh</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="2304" height="1728" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
