import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/rosegg'
const DESTINATION_ID = 'at-rosegg'
const CENTER = { lat: '46.591494', lon: '14.024287', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/kaernten'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/5/5b/Schloss_Rosegg%2C_Lukretia%2C_Anwesen_der_Familie_von_und_zu_Liechtenstein%2C_mit_einem_begehbaren_Labyrinth%2C_K%C3%A4rnten.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Schloss_Rosegg,_Lukretia,_Anwesen_der_Familie_von_und_zu_Liechtenstein,_mit_einem_begehbaren_Labyrinth,_Kärnten.jpg',
  author: 'Naturpuur',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 4319,
  height: 2479
}
const REGION = { cs: 'Korutany', de: 'Kärnten', en: 'Carinthia', es: 'Carintia', fr: 'Carinthie', it: 'Carinzia', nl: 'Karinthië' }
const COUNTRY = { cs: 'Rakousko', de: 'Österreich', en: 'Austria', es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk' }
const LANGS = {
  cs: {
    locale: 'cs_AT', name: 'Rosegg',
    title: 'Rosegg – zámek, Tierpark a labyrint v Korutanech | Europe Explorer',
    description: 'Objevte zámek Rosegg, historický Tierpark a habrové bludiště v údolí Rosental mezi jezery Wörthersee a Faaker See.',
    kicker: 'Zámek, Tierpark a labyrint v jedné historické krajině',
    lead: 'V Roseggu se potkává šlechtická architektura, rozlehlý zvířecí park a zahradní bludiště. Tři části jednoho výletu spojuje zelená krajina údolí Rosental.',
    support: 'Mapa Europe Exploreru ukazuje areál Roseggu i další místa v Korutanech a sousedních alpských regionech.',
    cta: 'Objevit Rosegg na mapě',
    storyTitle: 'Od šlechtického sídla k výletní krajině',
    story: "V údolí Rosental, mezi jezery Wörthersee a Faaker See, se v Roseggu potkávají tři zážitky. Zámek vznikl roku 1772 jako letní sídlo hraběte Franze Xavera Wolfganga von Orsini-Rosenberg. Jeho raně klasicistní podoba připomíná dobu šlechtických slavností. Od roku 1831 patří rodu Liechtensteinů a dnes hostí kulturní akce i kavárnu. Sousední Tierpark byl založen roku 1970 v areálu někdejšího knížecího loveckého parku. Cesty vedou přes louky a lesní partie kolem výběhů s domácími i volně žijícími druhy. Mezi zámkem a parkem otevřeli roku 2001 zahradní bludiště. Více než tři tisíce habrů vytvářejí na ploše 2 400 metrů čtverečních asi kilometr dlouhou síť cest. Ve středu stojí věž, která pomáhá s orientací. Rosegg spojuje architekturu, živou krajinu a hravé objevování do jednoho výletu.",
    factLabel: 'Věděli jste?', fact: 'Bludiště otevřelo v roce 2001. Přes 3 000 habrů vytváří na ploše 2 400 m² cestu dlouhou přibližně jeden kilometr.',
    imageAlt: 'Zámek Rosegg a okolní zahradní areál s bludištěm v zelené krajině údolí Rosental.',
    visitTitle: 'Plánování návštěvy',
    visitText: 'Zámek, Tierpark i labyrint mají sezónní provoz a vlastní otevírací dobu. Před cestou si ověřte aktuální termíny, vstupné a případná omezení přímo u provozovatele.',
    officialLabel: 'Oficiální otevírací doba a ceny', back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_AT', name: 'Rosegg',
    title: 'Rosegg – Schloss, Tierpark und Labyrinth in Kärnten | Europe Explorer',
    description: 'Entdecken Sie Schloss Rosegg, den historischen Tierpark und das Hainbuchenlabyrinth im Rosental zwischen Wörthersee und Faaker See.',
    kicker: 'Schloss, Tierpark und Labyrinth in einer historischen Landschaft',
    lead: 'In Rosegg treffen adelige Architektur, ein weitläufiger Tierpark und ein Gartenlabyrinth aufeinander. Die grüne Landschaft des Rosentals verbindet diese drei Teile eines Ausflugs.',
    support: 'Die Europe-Explorer-Karte zeigt das Areal von Rosegg und weitere Ziele in Kärnten und den benachbarten Alpenregionen.',
    cta: 'Rosegg auf der Karte entdecken',
    storyTitle: 'Vom Adelssitz zur Erlebnislandschaft',
    story: "Im Rosental, zwischen Wörthersee und Faaker See, vereint Rosegg drei Erlebnisse. Schloss Rosegg entstand 1772 als Sommersitz des Grafen Franz Xaver Wolfgang von Orsini-Rosenberg. Seit 1831 gehört das Schloss der Familie von und zu Liechtenstein; heute finden hier Kulturveranstaltungen statt und ein Café lädt zur Pause ein. Der benachbarte Tierpark wurde 1970 auf dem früheren fürstlichen Jagdgebiet eröffnet. Wege führen über Wiesen und durch Waldstücke vorbei an Gehegen mit Haus- und Wildtieren. Zwischen Schloss und Tierpark kam 2001 ein Gartenlabyrinth hinzu. Mehr als 3.000 Hainbuchen bilden auf 2.400 Quadratmetern einen rund einen Kilometer langen Weg. Ein Turm in der Mitte hilft bei der Orientierung. Rosegg verbindet Architektur, Natur und spielerisches Entdecken.",
    factLabel: 'Schon gewusst?', fact: 'Das Labyrinth wurde 2001 eröffnet. Mehr als 3.000 Hainbuchen bilden auf 2.400 m² einen etwa einen Kilometer langen Weg.',
    imageAlt: 'Schloss Rosegg und die umgebende Gartenanlage mit Labyrinth in der grünen Landschaft des Rosentals.',
    visitTitle: 'Besuch planen',
    visitText: 'Schloss, Tierpark und Labyrinth haben saisonale Öffnungszeiten. Bitte prüfen Sie aktuelle Termine, Eintrittspreise und mögliche Einschränkungen vor der Anreise direkt beim Betreiber.',
    officialLabel: 'Offizielle Öffnungszeiten und Preise', back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_AT', name: 'Rosegg',
    title: 'Rosegg – Castle, Wildlife Park and Maze in Carinthia | Europe Explorer',
    description: 'Explore Schloss Rosegg, its historic wildlife park and hornbeam maze in the Rosental valley between Lakes Wörthersee and Faak.',
    kicker: 'A castle, wildlife park and maze in one historic landscape',
    lead: 'Rosegg brings together aristocratic architecture, an expansive wildlife park and a garden maze. The green Rosental valley connects these three parts of one memorable visit.',
    support: 'The Europe Explorer map places Rosegg among the destinations of Carinthia and the neighbouring Alpine regions.',
    cta: 'Explore Rosegg on the map',
    storyTitle: 'From aristocratic estate to a place to explore',
    story: "In the Rosental valley, between Lakes Wörthersee and Faak, Rosegg brings three experiences together. Schloss Rosegg was built in 1772 as a summer residence for Count Franz Xaver Wolfgang von Orsini-Rosenberg. The castle has belonged to the House of Liechtenstein since 1831 and now hosts cultural events and a café. Next door, Tierpark Rosegg opened in 1970 on the former princely hunting grounds. Paths cross meadows and wooded areas, passing enclosures for domestic and wild animals. A garden maze opened between the castle and wildlife park in 2001. More than 3,000 hornbeams form hedges across 2,400 square metres, creating a route about one kilometre long. A tower at the centre helps visitors find their bearings. Rosegg combines architecture, nature and playful discovery.",
    factLabel: 'Did you know?', fact: 'The maze opened in 2001. More than 3,000 hornbeams create a route about one kilometre long across 2,400 m².',
    imageAlt: 'Schloss Rosegg and its landscaped grounds with the maze, set in the green Rosental valley.',
    visitTitle: 'Plan your visit',
    visitText: 'The castle, wildlife park and maze operate seasonally and have separate opening times. Check current dates, admission and visitor conditions with the operator before travelling.',
    officialLabel: 'Official opening times and prices', back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_AT', name: 'Rosegg',
    title: 'Rosegg – castillo, parque de fauna y laberinto en Carintia | Europe Explorer',
    description: 'Descubre el castillo de Rosegg, su parque de fauna histórico y el laberinto de carpes en el valle de Rosental.',
    kicker: 'Castillo, parque de fauna y laberinto en un paisaje histórico',
    lead: 'Rosegg reúne arquitectura aristocrática, un amplio parque de fauna y un laberinto vegetal. El paisaje verde del valle de Rosental enlaza estas tres partes de una misma visita.',
    support: 'El mapa de Europe Explorer sitúa Rosegg junto a otros destinos de Carintia y de las regiones alpinas vecinas.',
    cta: 'Descubrir Rosegg en el mapa',
    storyTitle: 'De residencia aristocrática a paisaje para descubrir',
    story: "En el valle de Rosental, entre los lagos Wörthersee y Faaker See, Rosegg reúne tres experiencias. El castillo se construyó en 1772 como residencia de verano del conde Franz Xaver Wolfgang von Orsini-Rosenberg. Desde 1831 pertenece a la familia de Liechtenstein y hoy acoge actos culturales y una cafetería. A su lado, Tierpark Rosegg abrió en 1970 en el antiguo coto de caza principesco. Los senderos atraviesan praderas y zonas arboladas junto a recintos de animales domésticos y salvajes. Entre el castillo y el parque se inauguró en 2001 un laberinto vegetal. Más de 3.000 carpes forman setos en 2.400 metros cuadrados y crean un recorrido de un kilómetro. Una torre central ayuda a orientarse. Rosegg combina patrimonio, naturaleza viva y descubrimiento lúdico.",
    factLabel: '¿Sabías que…?', fact: 'El laberinto abrió en 2001. Más de 3.000 carpes forman un recorrido de cerca de un kilómetro en 2.400 m².',
    imageAlt: 'Castillo de Rosegg y jardines circundantes con el laberinto, en el paisaje verde del valle de Rosental.',
    visitTitle: 'Planifica la visita',
    visitText: 'El castillo, el parque de fauna y el laberinto tienen apertura estacional y horarios propios. Consulta las fechas, tarifas y condiciones actuales directamente con el operador antes de viajar.',
    officialLabel: 'Horarios y precios oficiales', back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_AT', name: 'Rosegg',
    title: 'Rosegg – château, parc animalier et labyrinthe en Carinthie | Europe Explorer',
    description: 'Découvrez le château de Rosegg, son parc animalier historique et son labyrinthe de charmes dans la vallée du Rosental.',
    kicker: 'Château, parc animalier et labyrinthe dans un paysage historique',
    lead: 'Rosegg associe architecture aristocratique, vaste parc animalier et labyrinthe végétal. Le paysage verdoyant du Rosental relie ces trois facettes d’une même visite.',
    support: 'La carte Europe Explorer situe Rosegg parmi les destinations de Carinthie et des régions alpines voisines.',
    cta: 'Découvrir Rosegg sur la carte',
    storyTitle: 'D’une demeure aristocratique à un lieu de découverte',
    story: "Dans la vallée du Rosental, entre les lacs Wörthersee et Faaker See, Rosegg réunit trois expériences. Le château fut construit en 1772 comme résidence d’été du comte Franz Xaver Wolfgang von Orsini-Rosenberg. Depuis 1831, il appartient à la famille princière de Liechtenstein ; il accueille aujourd’hui des événements culturels et un café. À côté, le parc animalier Tierpark Rosegg a ouvert en 1970 sur l’ancien territoire de chasse princier. Les chemins traversent prairies et zones boisées, le long d’enclos d’animaux domestiques et sauvages. Entre le château et le parc, un labyrinthe végétal a été créé en 2001. Plus de 3 000 charmes forment des haies sur 2 400 mètres carrés et dessinent un parcours d’environ un kilomètre. Une tour centrale aide à s’orienter.",
    factLabel: 'Le saviez-vous ?', fact: 'Le labyrinthe a ouvert en 2001. Plus de 3 000 charmes composent un parcours d’environ un kilomètre sur 2 400 m².',
    imageAlt: 'Château de Rosegg et son jardin avec le labyrinthe, dans le paysage verdoyant de la vallée du Rosental.',
    visitTitle: 'Préparer la visite',
    visitText: 'Le château, le parc animalier et le labyrinthe ont des périodes d’ouverture saisonnières et des horaires distincts. Vérifiez les dates, tarifs et conditions actuels auprès de l’exploitant avant votre venue.',
    officialLabel: 'Horaires et tarifs officiels', back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_AT', name: 'Rosegg',
    title: 'Rosegg – castello, parco faunistico e labirinto in Carinzia | Europe Explorer',
    description: 'Scopri il castello di Rosegg, il suo parco faunistico storico e il labirinto di carpini nella valle del Rosental.',
    kicker: 'Castello, parco faunistico e labirinto in un paesaggio storico',
    lead: 'Rosegg riunisce architettura aristocratica, un ampio parco faunistico e un labirinto-giardino. Il paesaggio verde del Rosental collega queste tre esperienze in un’unica visita.',
    support: 'La mappa di Europe Explorer colloca Rosegg tra le destinazioni della Carinzia e delle vicine regioni alpine.',
    cta: 'Scopri Rosegg sulla mappa',
    storyTitle: 'Da residenza aristocratica a luogo da esplorare',
    story: "Nella valle del Rosental, tra i laghi Wörthersee e Faaker See, Rosegg riunisce tre esperienze. Il castello fu costruito nel 1772 come residenza estiva del conte Franz Xaver Wolfgang von Orsini-Rosenberg. Dal 1831 appartiene alla famiglia principesca del Liechtenstein; oggi ospita eventi culturali e un caffè. Accanto si trova il Tierpark Rosegg, aperto nel 1970 nell’antica riserva di caccia principesca. I sentieri attraversano prati e boschi, costeggiando recinti con animali domestici e selvatici. Tra castello e parco, nel 2001 è stato inaugurato un labirinto-giardino. Oltre 3.000 carpini formano siepi su 2.400 metri quadrati e disegnano un percorso di circa un chilometro. Una torre centrale aiuta a orientarsi. Rosegg unisce architettura, paesaggio e scoperta.",
    factLabel: 'Lo sapevi?', fact: 'Il labirinto è stato inaugurato nel 2001. Oltre 3.000 carpini formano un percorso di circa un chilometro su 2.400 m².',
    imageAlt: 'Castello di Rosegg e giardini circostanti con il labirinto, nel paesaggio verde della valle del Rosental.',
    visitTitle: 'Pianifica la visita',
    visitText: 'Il castello, il parco faunistico e il labirinto hanno aperture stagionali e orari distinti. Prima di partire verifica date, prezzi e condizioni aggiornati direttamente con il gestore.',
    officialLabel: 'Orari e prezzi ufficiali', back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_AT', name: 'Rosegg',
    title: 'Rosegg – kasteel, dierenpark en doolhof in Karinthië | Europe Explorer',
    description: 'Ontdek Schloss Rosegg, het historische dierenpark en het haagbeukendoolhof in het Rosental tussen de Wörthersee en de Faaker See.',
    kicker: 'Kasteel, dierenpark en doolhof in één historisch landschap',
    lead: 'Rosegg brengt adellijke architectuur, een uitgestrekt dierenpark en een tuindoolhof samen. Het groene Rosental verbindt deze drie onderdelen van één uitstapje.',
    support: 'De Europe Explorer-kaart toont Rosegg tussen de bestemmingen van Karinthië en de omliggende Alpenregio’s.',
    cta: 'Ontdek Rosegg op de kaart',
    storyTitle: 'Van adellijk landgoed tot ontdekkingsplek',
    story: "In het Rosental, tussen de Wörthersee en de Faaker See, brengt Rosegg drie belevenissen samen. Schloss Rosegg werd in 1772 gebouwd als zomerverblijf voor graaf Franz Xaver Wolfgang von Orsini-Rosenberg. Sinds 1831 is het kasteel eigendom van de familie Liechtenstein; tegenwoordig vinden er culturele evenementen plaats en is er een slotcafé. Vlak daarnaast opende Tierpark Rosegg in 1970 op het voormalige vorstelijke jachtgebied. Wandelpaden voeren over weiden en door bosrijke delen langs verblijven met tamme en wilde dieren. Tussen kasteel en dierenpark werd in 2001 een tuindoolhof aangelegd. Meer dan 3.000 haagbeuken vormen op 2.400 vierkante meter een route van ongeveer één kilometer. Een toren in het midden helpt bezoekers hun weg te vinden.",
    factLabel: 'Wist je dat?', fact: 'Het doolhof opende in 2001. Meer dan 3.000 haagbeuken vormen op 2.400 m² een route van ongeveer één kilometer.',
    imageAlt: 'Schloss Rosegg en de omliggende tuinen met het doolhof, in het groene landschap van het Rosental.',
    visitTitle: 'Plan je bezoek',
    visitText: 'Het kasteel, dierenpark en doolhof zijn seizoensgebonden geopend en hebben eigen openingstijden. Controleer actuele data, prijzen en bezoekersvoorwaarden vooraf bij de beheerder.',
    officialLabel: 'Officiële openingstijden en prijzen', back: 'Terug naar Europe Explorer'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character])
}
function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}
function breadcrumbHtml(lang) {
  return '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">Rosegg</span></nav>'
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
      '@context': 'https://schema.org', '@type': 'TouristDestination', name: t.name,
      description: t.description, url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 46.591494, longitude: 14.024287 },
      address: { '@type': 'PostalAddress', streetAddress: 'Wildparkweg 1', postalCode: '9232', addressLocality: 'Rosegg', addressCountry: 'AT' },
      containedInPlace: { '@type': 'AdministrativeArea', name: REGION[lang] + ', ' + COUNTRY[lang] },
      image: PHOTO.src,
      sameAs: ['https://www.rosegg.at/', 'https://rosegg.gv.at/de_de/tourismus/']
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: t.name, item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '"><meta property="og:image:type" content="image/jpeg">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}',
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(48px,6vw,78px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.visit{padding:34px clamp(24px,12vw,190px) 48px;background:#142437;border-top:1px solid #293b4c}.visit-inner{max-width:900px;margin:auto}.visit h2{font:700 26px Manrope,sans-serif;color:#f4f1e9}.visit p{color:#b8c5cd;line-height:1.8}.visit a{color:#f1c08d;text-decoration:none}.visit a:hover{text-decoration:underline}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style></head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero">' + breadcrumbHtml(lang) + '<div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Rosegg</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + escapeHtml(PHOTO.author) + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(PHOTO.license) + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '<section class="visit"><div class="visit-inner"><h2>' + escapeHtml(t.visitTitle) + '</h2><p>' + escapeHtml(t.visitText) + '</p><p><a href="https://www.rosegg.at/oeffnungszeiten-preise/" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.officialLabel) + ' ↗</a></p><p>Wildparkweg, 9232 Rosegg · Schloss Rosegg 1, 9232 Rosegg · +43 4274 52357</p></div></section>',
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
