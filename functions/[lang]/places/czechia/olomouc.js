import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/olomouc'
const CENTER = { lat: '49.593933', lon: '17.250458', zoom: '16' }
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Holy_Trinity_Column-2.jpg/960px-Holy_Trinity_Column-2.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Holy_Trinity_Column-2.jpg',
  author: 'Michal Maňas',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'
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
    "title": "Olomouc – barokní srdce Moravy a sloup UNESCO | Europe Explorer",
    "description": "Objevte Olomouc, historické centrum Moravy s barokním Sloupem Nejsvětější Trojice UNESCO, starobylou univerzitou a jedinečným radničním orlojem.",
    "kicker": "Město, kde se moravské dějiny potkávají pod barokním sloupem",
    "lead": "Olomouc spojuje dávné moravské knížecí centrum, univerzitní tradici a barokní architekturu. Její historické jádro korunuje Sloup Nejsvětější Trojice, památka UNESCO.",
    "support": "Mapové zajímavosti z Olomouce a okolí pro vás připravujeme.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od přemyslovského hradu k baroknímu městu",
    "story": "Olomouc patřila už v raném středověku k hlavním centrům Moravy. Roku 1055 se připomíná zdejší knížecí hrad a v roce 1063 bylo obnoveno moravské biskupství, které městu dalo trvalý duchovní význam. Roku 1306 tu byl zavražděn Václav III., poslední mužský Přemyslovec na českém trůně. Význam města posílila univerzita založená roku 1573, druhá nejstarší v českých zemích. Barokní podobu historického jádra dotvářely chrámy, kašny a Sloup Nejsvětější Trojice. Monument vznikal v letech 1716–1754 a na seznam UNESCO byl zapsán roku 2000. Olomouc ale není jen městem barokních památek: její radniční orloj získal po druhé světové válce neobvyklou podobu socialistického realismu. Ve městě se tak potkávají středověká moc, univerzitní tradice, barokní umění i moderní dějiny.",
    "factLabel": "Věděli jste?",
    "fact": "Sloup Nejsvětější Trojice měří přibližně 35 metrů. Stavěl se v letech 1716–1754 a jeho vysvěcení se roku 1754 osobně zúčastnila Marie Terezie s manželem Františkem Štěpánem Lotrinským.",
    "imageAlt": "Barokní Sloup Nejsvětější Trojice na Horním náměstí v Olomouci",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Olomouc – barockes Herz Mährens und UNESCO-Dreifaltigkeitssäule | Europe Explorer",
    "description": "Entdecken Sie Olomouc mit der UNESCO-Dreifaltigkeitssäule, einer der ältesten Universitäten Mitteleuropas und einer außergewöhnlichen astronomischen Uhr.",
    "kicker": "Eine Stadt, in der Mährens Geschichte barocke Gestalt annimmt",
    "lead": "Olomouc vereint ein altes mährisches Machtzentrum, akademische Tradition und barocke Architektur. Das historische Zentrum wird von der UNESCO-Dreifaltigkeitssäule geprägt.",
    "support": "Die Karteninhalte zu Olomouc und seiner Umgebung bereiten wir derzeit vor.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Von der Přemyslidenburg zur Barockstadt",
    "story": "Olomouc gehörte schon im frühen Mittelalter zu den wichtigsten Zentren Mährens. 1055 wird hier eine Fürstenburg erwähnt, 1063 wurde das mährische Bistum erneuert. 1306 wurde hier Wenzel III. ermordet, der letzte männliche Přemyslide auf dem böhmischen Thron. Die 1573 gegründete Universität, die zweitälteste in den böhmischen Ländern, stärkte die Stadt. Kirchen, Brunnen und die Dreifaltigkeitssäule formten das barocke Stadtbild. Das Denkmal entstand von 1716 bis 1754 und gehört seit 2000 zum UNESCO-Welterbe. Doch Olomouc ist mehr als Barock: Nach dem Zweiten Weltkrieg erhielt die astronomische Uhr am Rathaus eine ungewöhnliche Gestaltung im Stil des sozialistischen Realismus. Mittelalterliche Macht, akademische Tradition und moderne Geschichte begegnen sich hier.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Dreifaltigkeitssäule ist etwa 35 Meter hoch. Ihr Bau dauerte von 1716 bis 1754; an der Weihe nahmen Kaiserin Maria Theresia und ihr Gemahl Franz Stephan von Lothringen persönlich teil.",
    "imageAlt": "Die barocke Dreifaltigkeitssäule auf dem Oberen Platz in Olomouc",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Olomouc – Moravia’s Baroque heart and UNESCO landmark | Europe Explorer",
    "description": "Discover Olomouc, a historic Moravian centre with the UNESCO-listed Holy Trinity Column, an ancient university and a remarkable astronomical clock.",
    "kicker": "A city where Moravian history takes Baroque form",
    "lead": "Olomouc brings together an early Moravian power centre, a long university tradition and Baroque architecture. Its historic heart is crowned by the UNESCO-listed Holy Trinity Column.",
    "support": "We are preparing map highlights for Olomouc and its surroundings.",
    "cta": "Explore on the map",
    "storyTitle": "From a Přemyslid stronghold to a Baroque city",
    "story": "Olomouc was one of Moravia’s leading centres in the early Middle Ages. A princely castle is recorded here in 1055, and the Moravian bishopric was re-established in 1063, shaping the city for centuries. In 1306, Wenceslas III, the last male Přemyslid ruler of Bohemia, was murdered here. The university founded in 1573, the second oldest in the Czech lands, strengthened Olomouc’s standing. Churches, fountains and the Holy Trinity Column gave the centre its Baroque character. Built between 1716 and 1754, the monument joined the UNESCO World Heritage List in 2000. Yet Olomouc is not only a Baroque city: after the Second World War, its town-hall astronomical clock was rebuilt in the distinctive style of Socialist Realism. Medieval power, academic tradition and modern history meet here.",
    "factLabel": "Did you know?",
    "fact": "The Holy Trinity Column rises about 35 metres. Built from 1716 to 1754, it was consecrated in the presence of Empress Maria Theresa and her husband Francis Stephen of Lorraine.",
    "imageAlt": "The Baroque Holy Trinity Column in Olomouc’s Upper Square",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Olomouc – corazón barroco de Moravia y monumento UNESCO | Europe Explorer",
    "description": "Descubre Olomouc, centro histórico de Moravia con la Columna de la Santísima Trinidad de la UNESCO, una antigua universidad y un singular reloj astronómico.",
    "kicker": "Una ciudad donde la historia de Moravia tomó forma barroca",
    "lead": "Olomouc reúne un antiguo centro de poder moravo, una larga tradición universitaria y arquitectura barroca. La Columna de la Santísima Trinidad, patrimonio de la UNESCO, domina su casco histórico.",
    "support": "Estamos preparando los puntos de interés del mapa de Olomouc y sus alrededores.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De fortaleza de los Přemyslidas a ciudad barroca",
    "story": "Olomouc fue uno de los principales centros de Moravia en la Alta Edad Media. En 1055 se menciona aquí un castillo principesco y en 1063 se restableció el obispado moravo. En 1306 fue asesinado aquí Wenceslao III, último varón de los Přemyslidas en el trono de Bohemia. La universidad fundada en 1573, la segunda más antigua de las tierras checas, reforzó su importancia. Iglesias, fuentes y la Columna de la Santísima Trinidad dieron al centro su carácter barroco. Construida entre 1716 y 1754, la columna entró en la lista UNESCO en 2000. Pero Olomouc no es solo barroca: tras la Segunda Guerra Mundial, el reloj astronómico del ayuntamiento adoptó una estética de realismo socialista. Aquí conviven poder medieval, tradición académica e historia moderna.",
    "factLabel": "¿Sabías que…?",
    "fact": "La Columna de la Santísima Trinidad mide unos 35 metros. Se construyó entre 1716 y 1754 y fue consagrada en presencia de la emperatriz María Teresa y su esposo Francisco Esteban de Lorena.",
    "imageAlt": "La columna barroca de la Santísima Trinidad en la plaza Alta de Olomouc",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Olomouc – cœur baroque de la Moravie et monument UNESCO | Europe Explorer",
    "description": "Découvrez Olomouc, centre historique de Moravie avec la colonne de la Sainte-Trinité inscrite à l’UNESCO, une ancienne université et une horloge astronomique singulière.",
    "kicker": "Une ville où l’histoire de la Moravie prend forme baroque",
    "lead": "Olomouc associe un ancien centre du pouvoir morave, une longue tradition universitaire et une architecture baroque. La colonne de la Sainte-Trinité, inscrite à l’UNESCO, domine son cœur historique.",
    "support": "Nous préparons actuellement les points d’intérêt cartographiques d’Olomouc et de ses environs.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Du château des Přemyslides à la ville baroque",
    "story": "Olomouc comptait parmi les principaux centres de Moravie au haut Moyen Âge. Un château princier y est mentionné en 1055 et l’évêché morave y fut rétabli en 1063. En 1306, Venceslas III, dernier Přemyslide mâle sur le trône de Bohême, y fut assassiné. L’université fondée en 1573, la deuxième plus ancienne des pays tchèques, renforça son rayonnement. Églises, fontaines et colonne de la Sainte-Trinité façonnèrent le centre baroque. Édifiée de 1716 à 1754, cette colonne fut inscrite au patrimoine mondial de l’UNESCO en 2000. Mais Olomouc ne se résume pas au baroque : après la Seconde Guerre mondiale, son horloge astronomique fut reconstruite dans le style du réalisme socialiste. Pouvoir médiéval, tradition universitaire et histoire moderne s’y rencontrent.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La colonne de la Sainte-Trinité mesure environ 35 mètres. Construite de 1716 à 1754, elle fut consacrée en présence de l’impératrice Marie-Thérèse et de son époux François-Étienne de Lorraine.",
    "imageAlt": "La colonne baroque de la Sainte-Trinité sur la place Haute d’Olomouc",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Olomouc – cuore barocco della Moravia e monumento UNESCO | Europe Explorer",
    "description": "Scopri Olomouc, centro storico della Moravia con la Colonna della Santissima Trinità UNESCO, un’antica università e un singolare orologio astronomico.",
    "kicker": "Una città in cui la storia della Moravia assume forme barocche",
    "lead": "Olomouc unisce un antico centro del potere moravo, una lunga tradizione universitaria e l’architettura barocca. Il centro storico è dominato dalla Colonna della Santissima Trinità, patrimonio UNESCO.",
    "support": "Stiamo preparando i contenuti cartografici dedicati a Olomouc e ai suoi dintorni.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Dal castello dei Přemyslidi alla città barocca",
    "story": "Olomouc fu uno dei principali centri della Moravia nell’alto Medioevo. Nel 1055 è attestato qui un castello principesco e nel 1063 fu ristabilita la diocesi morava. Nel 1306 vi fu assassinato Venceslao III, ultimo Přemyslide maschio sul trono di Boemia. L’università fondata nel 1573, la seconda più antica delle terre ceche, ne rafforzò il prestigio. Chiese, fontane e la Colonna della Santissima Trinità definirono il volto barocco del centro. Costruita tra il 1716 e il 1754, la colonna è entrata nella lista UNESCO nel 2000. Olomouc però non è soltanto barocca: dopo la Seconda guerra mondiale, l’orologio astronomico del municipio fu ricostruito nello stile del realismo socialista. Qui si incontrano potere medievale, tradizione accademica e storia moderna.",
    "factLabel": "Lo sapevi?",
    "fact": "La Colonna della Santissima Trinità è alta circa 35 metri. Costruita tra il 1716 e il 1754, fu consacrata alla presenza dell’imperatrice Maria Teresa e del marito Francesco Stefano di Lorena.",
    "imageAlt": "La colonna barocca della Santissima Trinità nella Piazza Alta di Olomouc",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Olomouc – barok hart van Moravië en UNESCO-monument | Europe Explorer",
    "description": "Ontdek Olomouc, het historische centrum van Moravië met de UNESCO-Zuil van de Heilige Drie-eenheid, een eeuwenoude universiteit en een bijzondere astronomische klok.",
    "kicker": "Een stad waar de geschiedenis van Moravië barokke vormen kreeg",
    "lead": "Olomouc verenigt een oud Moravisch machtscentrum, een lange academische traditie en barokke architectuur. De historische binnenstad wordt bekroond door de UNESCO-Zuil van de Heilige Drie-eenheid.",
    "support": "We bereiden de kaartpunten voor Olomouc en omgeving momenteel voor.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van Přemyslidenburcht tot barokstad",
    "story": "Olomouc was in de vroege middeleeuwen een belangrijk centrum van Moravië. In 1055 wordt hier een vorstenburcht vermeld en in 1063 werd het bisdom Moravië hersteld. In 1306 werd Wenceslaus III hier vermoord, de laatste mannelijke Přemyslide op de Boheemse troon. De universiteit uit 1573, de op één na oudste in de Tsjechische landen, versterkte haar positie. Kerken, fonteinen en de Zuil van de Heilige Drie-eenheid gaven het centrum zijn barokke karakter. De zuil werd tussen 1716 en 1754 gebouwd en staat sinds 2000 op de UNESCO-Werelderfgoedlijst. Toch is Olomouc meer dan barok: na de Tweede Wereldoorlog kreeg de astronomische klok aan het stadhuis een opvallende vorm in de stijl van het socialistisch realisme. Middeleeuwse macht, academische traditie en moderne geschiedenis komen hier samen.",
    "factLabel": "Wist je dat?",
    "fact": "De Zuil van de Heilige Drie-eenheid is ongeveer 35 meter hoog. De bouw duurde van 1716 tot 1754; keizerin Maria Theresia en haar echtgenoot Frans Stefan van Lotharingen woonden de wijding persoonlijk bij.",
    "imageAlt": "De barokke Zuil van de Heilige Drie-eenheid op het Bovenplein in Olomouc",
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
    '<span aria-current="page">Olomouc</span></nav>'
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
      name: 'Olomouc',
      alternateName: ['Olomouc', 'Olmütz'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Olomouc Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.593933, longitude: 17.250458 },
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
        { '@type': 'ListItem', position: 3, name: 'Olomouc', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-olomouc')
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Olomouc</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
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
