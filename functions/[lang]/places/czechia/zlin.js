import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/zlin'
const CENTER = { lat: '49.222775', lon: '17.659306', zoom: '16' }
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Ba%C5%A5a%27s_Skyscraper%2C_a.k.a._Building_No._21_in_Zl%C3%ADn%2C_Czech_Republic.jpg/1280px-Ba%C5%A5a%27s_Skyscraper%2C_a.k.a._Building_No._21_in_Zl%C3%ADn%2C_Czech_Republic.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Ba%C5%A5a%27s_Skyscraper,_a.k.a._Building_No._21_in_Zl%C3%ADn,_Czech_Republic.jpg",
  "author": "NearEMPTiness",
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
    "title": "Zlín – Baťovo město funkcionalismu a průmyslové modernity | Europe Explorer",
    "description": "Objevte Zlín: město Tomáše Bati, funkcionalistické architektury, červených cihel a slavného Baťova mrakodrapu.",
    "kicker": "Baťův příběh, funkcionalistická architektura a město proměněné odvahou",
    "lead": "Zlín je město, jehož podobu během jediné generace změnil obuvnický podnik. Baťovská architektura, tovární areál a zahradní čtvrti dodnes vyprávějí příběh průmyslové modernity.",
    "support": "Na mapě Europe Exploreru objevujte Baťův mrakodrap, tovární areál, Památník Tomáše Bati i další místa Zlína a okolí.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Město, které vyrostlo z obuvnické dílny",
    "story": "První písemná zmínka o Zlíně pochází z roku 1322. Zásadní obrat nastal 21. září 1894, kdy sourozenci Tomáš, Antonín a Anna Baťovi založili obuvnickou dílnu. Z podniku vyrostla továrna a s ní nové město. Když se Tomáš Baťa roku 1923 stal starostou, spojil průmyslový růst s promyšleným urbanismem. Architekti František Lýdie Gahura, Jan Kotěra, Miroslav Lorenc a Vladimír Karfík utvářeli Zlín jako moderní průmyslové i zahradní město. Červené cihly, železobetonové konstrukce, ploché střechy a pravidelné obytné čtvrti dodnes dávají centru osobitý výraz. Symbolem této éry je správní budova č. 21, dokončená v letech 1937–1938 podle návrhu Vladimíra Karfíka. Baťův mrakodrap vysoký 77,5 metru měl dokonce pojízdnou kancelář umístěnou ve výtahu.",
    "factLabel": "Věděli jste?",
    "fact": "Baťův mrakodrap, správní budova č. 21, dosahuje výšky 77,5 metru. Navrhl jej architekt Vladimír Karfík a dokončen byl v roce 1938.",
    "imageAlt": "Baťův mrakodrap, funkcionalistická budova číslo 21 ve Zlíně",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Zlín – die Baťa-Stadt der Moderne und des Funktionalismus | Europe Explorer",
    "description": "Entdecken Sie Zlín: die Stadt von Tomáš Baťa, funktionalistischer Architektur, roten Ziegeln und dem berühmten Baťa-Wolkenkratzer.",
    "kicker": "Die Geschichte der Baťa-Werke und eine Stadt der modernen Architektur",
    "lead": "Zlín ist eine Stadt, deren Erscheinungsbild innerhalb einer Generation von einer Schuhfabrik geprägt wurde. Baťa-Architektur, ehemaliges Werksgelände und Gartenstadtviertel erzählen bis heute von industrieller Moderne.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den Baťa-Wolkenkratzer, das ehemalige Fabrikgelände, die Tomáš-Baťa-Gedenkstätte und weitere Orte in Zlín.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Eine Stadt, die aus einer Schuhmacherwerkstatt entstand",
    "story": "Die erste schriftliche Erwähnung von Zlín stammt aus dem Jahr 1322. Der entscheidende Wandel begann am 21. September 1894, als die Geschwister Tomáš, Antonín und Anna Baťa hier eine Schuhmacherwerkstatt gründeten. Daraus entstand eine Fabrik – und mit ihr eine neue Stadt. Als Tomáš Baťa 1923 Bürgermeister wurde, verband er industrielles Wachstum mit konsequenter Stadtplanung. Architekten wie František Lýdie Gahura, Jan Kotěra, Miroslav Lorenc und Vladimír Karfík gestalteten Zlín als moderne Industrie- und Gartenstadt. Rote Ziegel, Stahlbeton, Flachdächer und planmäßig angelegte Wohnviertel prägen das Stadtbild bis heute. Das bekannteste Zeichen dieser Epoche ist das Verwaltungsgebäude Nr. 21, das 1937–1938 nach Plänen von Vladimír Karfík entstand.",
    "factLabel": "Schon gewusst?",
    "fact": "Der 77,5 Meter hohe Baťa-Wolkenkratzer ist das Verwaltungsgebäude Nr. 21. Entworfen wurde er von Vladimír Karfík; fertiggestellt wurde er 1938.",
    "imageAlt": "Baťa-Wolkenkratzer, das funktionalistische Verwaltungsgebäude Nr. 21 in Zlín",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Zlín – the Baťa city of functionalist architecture | Europe Explorer",
    "description": "Discover Zlín, the city shaped by Tomáš Baťa, red-brick functionalism and the landmark Baťa skyscraper.",
    "kicker": "The Baťa story and a city built around modern design",
    "lead": "Zlín is a city transformed within a generation by a shoemaking business. Its Baťa-era architecture, former factory district and garden-city neighbourhoods still tell a remarkable story of industrial modernity.",
    "support": "Explore the Baťa skyscraper, the former factory district, the Tomáš Baťa Memorial and more places in Zlín on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "A city that grew from a shoemaking workshop",
    "story": "Zlín was first mentioned in writing in 1322. Its decisive turning point came on 21 September 1894, when siblings Tomáš, Antonín and Anna Baťa founded a shoemaking workshop here. The workshop grew into a factory, and the factory reshaped the town. When Tomáš Baťa became mayor in 1923, industrial expansion went hand in hand with ambitious urban planning. Architects including František Lýdie Gahura, Jan Kotěra, Miroslav Lorenc and Vladimír Karfík shaped Zlín into a modern industrial and garden city. Red brick, reinforced-concrete frames, flat roofs and carefully planned residential districts still define its centre. The best-known symbol of this era is Administrative Building No. 21, designed by Vladimír Karfík and completed in 1937–1938. The 77.",
    "factLabel": "Did you know?",
    "fact": "The 77.5-metre Baťa skyscraper is Administrative Building No. 21. Designed by Vladimír Karfík, it was completed in 1938.",
    "imageAlt": "Baťa skyscraper, the functionalist Administrative Building No. 21 in Zlín",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Zlín – la ciudad Baťa y la arquitectura funcionalista | Europe Explorer",
    "description": "Descubre Zlín, la ciudad transformada por Tomáš Baťa, la arquitectura funcionalista de ladrillo rojo y su emblemático rascacielos.",
    "kicker": "La historia de Baťa y una ciudad diseñada para la modernidad",
    "lead": "Zlín es una ciudad cuya imagen cambió en una sola generación gracias a una fábrica de calzado. La arquitectura Baťa, el antiguo recinto industrial y los barrios-jardín conservan la huella de aquella modernidad.",
    "support": "Explora en el mapa de Europe Explorer el rascacielos Baťa, el antiguo recinto fabril, el Memorial Tomáš Baťa y otros lugares de Zlín.",
    "cta": "Explorar en el mapa",
    "storyTitle": "La ciudad que nació de un taller de calzado",
    "story": "La primera mención escrita de Zlín data de 1322. El cambio decisivo llegó el 21 de septiembre de 1894, cuando los hermanos Tomáš y Antonín y su hermana Anna Baťa fundaron aquí un taller de calzado. El taller creció hasta convertirse en una fábrica que transformó la ciudad. Cuando Tomáš Baťa fue elegido alcalde en 1923, vinculó el crecimiento industrial con una ambiciosa planificación urbana. Arquitectos como František Lýdie Gahura, Jan Kotěra, Miroslav Lorenc y Vladimír Karfík dieron forma a una ciudad industrial moderna y ajardinada. El ladrillo rojo, el hormigón armado, las cubiertas planas y los barrios planificados siguen definiendo su centro. El símbolo más conocido de aquella época es el edificio administrativo número 21, diseñado por Vladimír Karfík y terminado en 1937–1938.",
    "factLabel": "¿Sabías que…?",
    "fact": "El rascacielos Baťa, edificio administrativo número 21, mide 77,5 metros. Fue diseñado por Vladimír Karfík y terminado en 1938.",
    "imageAlt": "Rascacielos Baťa, edificio administrativo funcionalista número 21 en Zlín",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Zlín – la ville Baťa et l’architecture fonctionnaliste | Europe Explorer",
    "description": "Découvrez Zlín, la ville façonnée par Tomáš Baťa, son architecture fonctionnaliste en brique rouge et son célèbre gratte-ciel.",
    "kicker": "L’histoire de Baťa et une ville façonnée par la modernité",
    "lead": "Zlín est une ville dont l’aspect a été transformé en une génération par une entreprise de chaussures. Architecture Baťa, ancien quartier industriel et cités-jardins témoignent encore de cette modernité.",
    "support": "Explorez sur la carte Europe Explorer le gratte-ciel Baťa, l’ancien quartier des usines, le mémorial Tomáš Baťa et d’autres lieux de Zlín.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Une ville née d’un atelier de chaussures",
    "story": "La première mention écrite de Zlín remonte à 1322. Le tournant décisif survient le 21 septembre 1894, lorsque Tomáš, Antonín et Anna Baťa y fondent un atelier de chaussures. Celui-ci devient une usine qui transforme profondément la ville. Élu maire en 1923, Tomáš Baťa associe l’expansion industrielle à un projet urbain ambitieux. Des architectes comme František Lýdie Gahura, Jan Kotěra, Miroslav Lorenc et Vladimír Karfík façonnent une ville industrielle moderne, pensée aussi comme une cité-jardin. La brique rouge, le béton armé, les toits plats et les quartiers planifiés donnent encore son caractère au centre. Le symbole le plus connu de cette époque est le bâtiment administratif n° 21, conçu par Vladimír Karfík et achevé en 1937–1938.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le gratte-ciel Baťa, bâtiment administratif n° 21, mesure 77,5 mètres. Conçu par Vladimír Karfík, il fut achevé en 1938.",
    "imageAlt": "Gratte-ciel Baťa, bâtiment administratif fonctionnaliste n° 21 à Zlín",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Zlín – la città Baťa e l’architettura funzionalista | Europe Explorer",
    "description": "Scopri Zlín, la città trasformata da Tomáš Baťa, l’architettura funzionalista in mattoni rossi e il celebre grattacielo Baťa.",
    "kicker": "La storia di Baťa e una città costruita intorno alla modernità",
    "lead": "Zlín è una città trasformata in una generazione da un’azienda calzaturiera. L’architettura Baťa, l’ex area industriale e i quartieri-giardino raccontano ancora la sua modernità.",
    "support": "Esplora sulla mappa di Europe Explorer il grattacielo Baťa, l’ex area industriale, il Memoriale Tomáš Baťa e altri luoghi di Zlín.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "La città nata da un laboratorio di calzature",
    "story": "La prima menzione scritta di Zlín risale al 1322. La svolta decisiva arrivò il 21 settembre 1894, quando i fratelli Tomáš e Antonín e la sorella Anna Baťa fondarono qui un laboratorio di calzature. L’attività crebbe fino a diventare una fabbrica che trasformò la città. Eletto sindaco nel 1923, Tomáš Baťa legò lo sviluppo industriale a un ambizioso progetto urbanistico. Architetti come František Lýdie Gahura, Jan Kotěra, Miroslav Lorenc e Vladimír Karfík contribuirono a creare una moderna città industriale e giardino. Mattoni rossi, cemento armato, tetti piani e quartieri pianificati definiscono ancora il centro. Il simbolo più noto di quell’epoca è l’edificio amministrativo n. 21, progettato da Vladimír Karfík e completato nel 1937–1938.",
    "factLabel": "Lo sapevi?",
    "fact": "Il grattacielo Baťa, edificio amministrativo n. 21, è alto 77,5 metri. Progettato da Vladimír Karfík, fu completato nel 1938.",
    "imageAlt": "Grattacielo Baťa, edificio amministrativo funzionalista numero 21 a Zlín",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Zlín – de Baťa-stad van het functionalisme | Europe Explorer",
    "description": "Ontdek Zlín, de stad gevormd door Tomáš Baťa, functionalistische architectuur van rode baksteen en de beroemde Baťa-wolkenkrabber.",
    "kicker": "Het verhaal van Baťa en een stad gebouwd op moderniteit",
    "lead": "Zlín is een stad die in één generatie veranderde door een schoenenbedrijf. De Baťa-architectuur, het voormalige fabrieksterrein en de tuinstadswijken vertellen nog altijd het verhaal van industriële moderniteit.",
    "support": "Ontdek op de Europe Explorer-kaart de Baťa-wolkenkrabber, het voormalige fabrieksterrein, het Tomáš Baťa-monument en andere plekken in Zlín.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Een stad die uit een schoenmakerij groeide",
    "story": "De eerste schriftelijke vermelding van Zlín dateert uit 1322. De beslissende ommekeer begon op 21 september 1894, toen de broer en zussen Tomáš, Antonín en Anna Baťa hier een schoenmakerij oprichtten. Die groeide uit tot een fabriek die de stad ingrijpend veranderde. Toen Tomáš Baťa in 1923 burgemeester werd, koppelde hij industriële groei aan ambitieuze stedenbouw. Architecten als František Lýdie Gahura, Jan Kotěra, Miroslav Lorenc en Vladimír Karfík vormden Zlín tot een moderne industrie- én tuinstad. Rode baksteen, gewapend beton, platte daken en planmatig aangelegde woonwijken bepalen nog altijd het centrum. Het bekendste symbool van deze periode is bestuursgebouw nr. 21, ontworpen door Vladimír Karfík en voltooid in 1937–1938.",
    "factLabel": "Wist je dat?",
    "fact": "De 77,5 meter hoge Baťa-wolkenkrabber is bestuursgebouw nr. 21. Het ontwerp is van Vladimír Karfík en het gebouw werd in 1938 voltooid.",
    "imageAlt": "Baťa-wolkenkrabber, het functionalistische bestuursgebouw nummer 21 in Zlín",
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
    '<span aria-current="page">Zlín</span></nav>'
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
      name: 'Zlín',
      alternateName: ['Zlin', 'Gottwaldov'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Zlín District, Zlín Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.222775, longitude: 17.659306 },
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
        { '@type': 'ListItem', position: 3, name: 'Zlín', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-zlin')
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Zlín</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="5184" height="3888" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
