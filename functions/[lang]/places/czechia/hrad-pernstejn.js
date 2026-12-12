import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'cz-hrad-pernstejn'
const SLUG = '/places/czechia/hrad-pernstejn'
const CENTER = { lat: '49.4513703', lon: '16.3178244', zoom: '16' }
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Pern%C5%A1tejn_Castle.jpg/1280px-Pern%C5%A1tejn_Castle.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Pern%C5%A1tejn_Castle.jpg",
  "author": "Андрей Романенко",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}

const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "name": "Hrad Pernštejn",
    "title": "Hrad Pernštejn – gotická pevnost z bílého mramoru | Europe Explorer",
    "description": "Objevte Hrad Pernštejn: mimořádně zachovalou gotickou pevnost, věž Čtyř ročních období, Rytířský sál a historickou zahradu.",
    "kicker": "Gotická pevnost na skalním hřebeni nad Nedvědičkou",
    "lead": "Na zalesněném skalním hřebeni nad údolím Nedvědičky vyrůstá Pernštejn – hrad, jehož věže, arkýře a hradby uchovávají pozdně gotickou podobu sídla mocného moravského rodu.",
    "support": "Prozkoumejte hradní areál, předhradí i okolní krajinu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Hrad Pernštejn na mapě",
    "storyTitle": "Pevnost, kterou utvářela staletí",
    "factLabel": "Věděli jste?",
    "fact": "Rytířský sál vznikl v letech 1510 až 1522. Jeho sklípková klenba patří k pozoruhodným ukázkám pernštejnského stavitelství.",
    "imageAlt": "Hrad Pernštejn s věžemi a kamenným opevněním nad vstupním nádvořím",
    "back": "Zpět na Europe Explorer",
    "story": "Hrad Pernštejn založili páni z Medlova, pozdější Pernštejnové, mezi lety 1270 a 1285 na dlouhém skalním hřebeni nad údolím Nedvědičky. Z původního jádra s válcovou věží Barborkou se postupně stal složitý obranný celek. Za Viléma z Pernštejna v 15. století přibývaly plášťové hradby, předhradí, brány a věž Čtyř ročních období, která dodnes patří k jeho nejvýraznějším znakům. Pozdně gotickou podobu završila v první polovině 16. století výstavba Rytířského sálu a reprezentativních prostor. Pernštejnové hrad prodali roku 1596, přesto si řada interiérů uchovala gotické a renesanční detaily. Pevnost z bílého nedvědického mramoru nebyla nikdy dobyta a dodnes působí jako výjimečně zachovaný obraz šlechtické moci."
  },
  "de": {
    "locale": "de_DE",
    "name": "Burg Pernštejn",
    "title": "Burg Pernštejn – eine der besterhaltenen gotischen Festungen Mährens | Europe Explorer",
    "description": "Entdecken Sie Burg Pernštejn mit dem Vier-Jahreszeiten-Turm, dem Rittersaal und ihrer spätgotischen Architektur.",
    "kicker": "Eine gotische Festung über dem Tal der Nedvědička",
    "lead": "Auf einem bewaldeten Felsrücken über dem Nedvědička-Tal erhebt sich Burg Pernštejn. Türme, Erker und Wehrmauern bewahren das spätgotische Erscheinungsbild des einstigen Stammsitzes einer mächtigen mährischen Familie.",
    "support": "Entdecken Sie die Burganlage, ihre Vorburgen und die umliegende Landschaft auf der Europe-Explorer-Karte.",
    "cta": "Burg Pernštejn auf der Karte entdecken",
    "storyTitle": "Eine Festung, von Jahrhunderten geprägt",
    "factLabel": "Schon gewusst?",
    "fact": "Der Rittersaal entstand zwischen 1510 und 1522. Sein Diamantgewölbe zählt zu den bemerkenswerten Leistungen der Pernsteiner Baumeister.",
    "imageAlt": "Burg Pernštejn mit Türmen und steinernen Befestigungen über dem Eingangsbereich",
    "back": "Zurück zu Europe Explorer",
    "story": "Burg Pernštejn wurde zwischen 1270 und 1285 von den Herren von Medlov gegründet, die später den Namen Pernštejn annahmen. Sie erhebt sich auf einem langgestreckten Felsrücken über dem Tal der Nedvědička. Aus dem ursprünglichen Kern mit dem Rundturm Barborka entwickelte sich schrittweise eine vielschichtige Festungsanlage. Unter Wilhelm von Pernstein entstanden im 15. Jahrhundert Mantelmauern, Vorburgen, Tore und der markante Vier-Jahreszeiten-Turm. In der ersten Hälfte des 16. Jahrhunderts erhielt die Burg mit dem Rittersaal und repräsentativen Räumen ihre spätgotische und frührenaissancezeitliche Gestalt. 1596 verkauften die Pernsteiner ihren Stammsitz; zahlreiche Innenräume bewahrten dennoch gotische und Renaissanceelemente."
  },
  "en": {
    "locale": "en_GB",
    "name": "Pernštejn Castle",
    "title": "Pernštejn Castle – a remarkably preserved Gothic fortress | Europe Explorer",
    "description": "Discover Pernštejn Castle, its Four Seasons Tower, Knights’ Hall and remarkable late-Gothic architecture.",
    "kicker": "A Gothic stronghold above the Nedvědička valley",
    "lead": "Pernštejn rises from a wooded rocky ridge above the Nedvědička valley. Its towers, bay windows and layered defences preserve the late-Gothic character of a powerful Moravian family seat.",
    "support": "Explore the castle complex, its baileys and the surrounding landscape on the Europe Explorer map.",
    "cta": "Explore Pernštejn Castle on the map",
    "storyTitle": "A fortress shaped across the centuries",
    "factLabel": "Did you know?",
    "fact": "The Knights’ Hall was created between 1510 and 1522. Its diamond vault is one of the remarkable achievements of Pernštejn castle builders.",
    "imageAlt": "Pernštejn Castle with its towers and stone fortifications above the entrance courtyard",
    "back": "Back to Europe Explorer",
    "story": "Pernštejn Castle was founded between 1270 and 1285 by the Lords of Medlov, later known as the Pernštejns. It occupies a long rocky ridge above the Nedvědička valley. The original core, with its round Barborka tower, gradually grew into a complex defensive stronghold. In the fifteenth century, under William of Pernštejn, the castle gained its outer defensive walls, baileys, gates and the distinctive Four Seasons Tower. Its late-Gothic and early-Renaissance character was completed in the first half of the sixteenth century, when the Knights’ Hall and grand reception spaces were created. The Pernštejn family sold the estate in 1596, yet many interiors retained their medieval and Renaissance details."
  },
  "es": {
    "locale": "es_ES",
    "name": "Castillo de Pernštejn",
    "title": "Castillo de Pernštejn – fortaleza gótica excepcionalmente conservada | Europe Explorer",
    "description": "Descubre el castillo de Pernštejn, su Torre de las Cuatro Estaciones, la Sala de los Caballeros y su arquitectura gótica.",
    "kicker": "Una fortaleza gótica sobre el valle del Nedvědička",
    "lead": "El castillo de Pernštejn se alza sobre una cresta rocosa y boscosa que domina el valle del Nedvědička. Sus torres, miradores y murallas conservan el carácter gótico tardío de la antigua residencia de una poderosa familia morava.",
    "support": "Explora el recinto, sus patios exteriores y el paisaje circundante en el mapa de Europe Explorer.",
    "cta": "Explorar el castillo de Pernštejn en el mapa",
    "storyTitle": "Una fortaleza marcada por los siglos",
    "factLabel": "¿Sabías que…?",
    "fact": "La Sala de los Caballeros se construyó entre 1510 y 1522. Su bóveda de diamante es una obra notable de los maestros constructores de Pernštejn.",
    "imageAlt": "Castillo de Pernštejn con torres y fortificaciones de piedra sobre el patio de entrada",
    "back": "Volver a Europe Explorer",
    "story": "El castillo de Pernštejn fue fundado entre 1270 y 1285 por los señores de Medlov, que más tarde adoptaron el nombre de Pernštejn. Se alza sobre una larga cresta rocosa que domina el valle del río Nedvědička. El núcleo original, con la torre cilíndrica Barborka, fue creciendo hasta convertirse en un complejo sistema defensivo. En el siglo XV, bajo Guillermo de Pernštejn, se añadieron murallas envolventes, patios exteriores, puertas y la singular Torre de las Cuatro Estaciones. Su aspecto gótico tardío y renacentista temprano quedó definido en la primera mitad del siglo XVI con la construcción de la Sala de los Caballeros y de espacios representativos. La familia vendió el castillo en 1596, pero numerosos interiores conservaron detalles medievales y renacentistas."
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Château de Pernštejn",
    "title": "Château de Pernštejn – une forteresse gothique remarquablement préservée | Europe Explorer",
    "description": "Découvrez le château de Pernštejn, sa tour des Quatre Saisons, sa salle des Chevaliers et son architecture gothique.",
    "kicker": "Une forteresse gothique au-dessus de la vallée de la Nedvědička",
    "lead": "Le château de Pernštejn domine la vallée de la Nedvědička depuis une crête rocheuse et boisée. Ses tours, ses oriels et ses remparts conservent le caractère gothique tardif de l’ancienne résidence d’une puissante famille morave.",
    "support": "Explorez le domaine fortifié, ses avant-cours et les paysages environnants sur la carte Europe Explorer.",
    "cta": "Explorer le château de Pernštejn sur la carte",
    "storyTitle": "Une forteresse façonnée par les siècles",
    "factLabel": "Le saviez-vous ?",
    "fact": "La salle des Chevaliers fut aménagée entre 1510 et 1522. Sa voûte en diamant témoigne du savoir-faire remarquable des bâtisseurs de Pernštejn.",
    "imageAlt": "Château de Pernštejn avec ses tours et ses fortifications de pierre au-dessus de la cour d’entrée",
    "back": "Retour à Europe Explorer",
    "story": "Le château de Pernštejn fut fondé entre 1270 et 1285 par les seigneurs de Medlov, qui prirent ensuite le nom de Pernštejn. Il occupe une longue crête rocheuse dominant la vallée de la Nedvědička. Le noyau primitif, avec sa tour ronde Barborka, s’est progressivement transformé en un ensemble défensif complexe. Au XVe siècle, sous Guillaume de Pernštejn, furent ajoutés des courtines, des avant-cours, des portes et la remarquable tour des Quatre Saisons. Son caractère gothique tardif et Renaissance précoce s’affirma dans la première moitié du XVIe siècle avec la salle des Chevaliers et les espaces de réception. La famille vendit le château en 1596, mais de nombreux intérieurs ont conservé leurs détails médiévaux et Renaissance."
  },
  "it": {
    "locale": "it_IT",
    "name": "Castello di Pernštejn",
    "title": "Castello di Pernštejn – una fortezza gotica eccezionalmente conservata | Europe Explorer",
    "description": "Scopri il castello di Pernštejn, la Torre delle Quattro Stagioni, la Sala dei Cavalieri e l’architettura tardogotica.",
    "kicker": "Una fortezza gotica sopra la valle della Nedvědička",
    "lead": "Il castello di Pernštejn domina la valle della Nedvědička da una cresta rocciosa e boscosa. Torri, finestre a bovindo e mura difensive conservano il carattere tardogotico dell’antica residenza di una potente famiglia morava.",
    "support": "Esplora il complesso, i cortili esterni e il paesaggio circostante sulla mappa di Europe Explorer.",
    "cta": "Esplora il castello di Pernštejn sulla mappa",
    "storyTitle": "Una fortezza plasmata da secoli di storia",
    "factLabel": "Lo sapevi?",
    "fact": "La Sala dei Cavalieri fu realizzata tra il 1510 e il 1522. La sua volta a diamante è una delle opere notevoli dei costruttori di Pernštejn.",
    "imageAlt": "Castello di Pernštejn con torri e fortificazioni in pietra sopra il cortile d’ingresso",
    "back": "Torna a Europe Explorer",
    "story": "Il castello di Pernštejn fu fondato tra il 1270 e il 1285 dai signori di Medlov, che in seguito assunsero il nome di Pernštejn. Sorge su una lunga cresta rocciosa sopra la valle del fiume Nedvědička. Il nucleo originario, con la torre cilindrica Barborka, si trasformò gradualmente in un complesso sistema difensivo. Nel XV secolo, sotto Guglielmo di Pernštejn, furono aggiunti cortine murarie, cortili esterni, porte e la caratteristica Torre delle Quattro Stagioni. L’aspetto tardogotico e rinascimentale si definì nella prima metà del XVI secolo con la Sala dei Cavalieri e gli ambienti di rappresentanza. La famiglia vendette il castello nel 1596, ma molti interni conservarono dettagli medievali e rinascimentali."
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Kasteel Pernštejn",
    "title": "Kasteel Pernštejn – een uitzonderlijk goed bewaarde gotische burcht | Europe Explorer",
    "description": "Ontdek kasteel Pernštejn met de Vierseizoenentoren, de Ridderzaal en zijn indrukwekkende laatgotische architectuur.",
    "kicker": "Een gotische burcht boven het dal van de Nedvědička",
    "lead": "Kasteel Pernštejn verrijst op een beboste rotsrug boven het dal van de Nedvědička. Torens, erkers en verdedigingsmuren bewaren het laatgotische karakter van het voormalige stamslot van een machtige Moravische familie.",
    "support": "Ontdek het kasteelterrein, de voorburchten en het omliggende landschap op de kaart van Europe Explorer.",
    "cta": "Ontdek kasteel Pernštejn op de kaart",
    "storyTitle": "Een vesting gevormd door eeuwen geschiedenis",
    "factLabel": "Wist je dat?",
    "fact": "De Ridderzaal werd tussen 1510 en 1522 gebouwd. Het diamantgewelf geldt als een bijzonder staaltje vakmanschap van de bouwmeesters van Pernštejn.",
    "imageAlt": "Kasteel Pernštejn met torens en stenen verdedigingsmuren boven de toegangsburcht",
    "back": "Terug naar Europe Explorer",
    "story": "Kasteel Pernštejn werd tussen 1270 en 1285 gesticht door de heren van Medlov, die later de naam Pernštejn aannamen. Het kasteel ligt op een lange rotsrug boven het dal van de Nedvědička. De oorspronkelijke kern met de ronde toren Barborka groeide geleidelijk uit tot een uitgebreid verdedigingscomplex. In de vijftiende eeuw liet Willem van Pernštejn buitenmuren, voorburchten, poorten en de opvallende Vierseizoenentoren toevoegen. In de eerste helft van de zestiende eeuw kreeg het kasteel zijn laatgotische en vroeg-renaissancistische karakter, met de Ridderzaal en representatieve vertrekken. De familie verkocht het bezit in 1596, maar veel interieurs behielden hun middeleeuwse en renaissance-details."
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
    '<span aria-current="page">' + escapeHtml(LANGS[lang].name) + '</span></nav>'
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
      '@type': 'TouristAttraction',
      name: 'Hrad Pernštejn',
      alternateName: ['Pernštejn Castle', 'Burg Pernstein', 'Pernstein Castle', 'Château de Pernštejn'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'South Moravian Region, Czechia' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.4513703, longitude: 16.3178244 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: LANGS[lang].name, item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, ID)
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="2592" height="1944" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
