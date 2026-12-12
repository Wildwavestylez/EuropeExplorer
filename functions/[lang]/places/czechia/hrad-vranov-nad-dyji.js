import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'cz-hrad-vranov-nad-dyji'
const SLUG = '/places/czechia/hrad-vranov-nad-dyji'
const CENTER = { lat: '48.892451', lon: '15.810755', zoom: '17' }
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Vranov_nad_Dyj%C3%AD_Castle_01.jpg/1280px-Vranov_nad_Dyj%C3%AD_Castle_01.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Vranov_nad_Dyj%C3%AD_Castle_01.jpg",
  "author": "Nxr-at",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {"cs":"Jižní Morava","de":"Südmähren","en":"South Moravia","es":"Moravia del Sur","fr":"Moravie du Sud","it":"Moravia meridionale","nl":"Zuid-Moravië"}

const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "name": "Hrad Vranov nad Dyjí",
    "title": "Hrad Vranov nad Dyjí – od středověké pevnosti k baroknímu zámku | Europe Explorer",
    "description": "Objevte Vranov nad Dyjí: někdejší pohraniční hrad, barokní Sál předků, kapli Nejsvětější Trojice a dílo Fischera z Erlachu.",
    "kicker": "Pohraniční hrad proměněný v barokní klenot nad Dyjí",
    "lead": "Na vysokém skalním ostrohu nad řekou Dyjí se tyčí Vranov – místo, kde středověká pohraniční pevnost získala podobu jedné z nejpůsobivějších barokních rezidencí Moravy.",
    "support": "Na mapě Europe Exploreru prozkoumejte zámecký areál, Sál předků, kapli Nejsvětější Trojice i krajinu Národního parku Podyjí.",
    "cta": "Prozkoumat Vranov na mapě",
    "storyTitle": "Od středověké pevnosti k barokní rezidenci",
    "factLabel": "Věděli jste?",
    "fact": "Monumentální Sál předků vznikal v letech 1687–1695 podle návrhu Johanna Bernharda Fischera z Erlachu; kupolovou fresku vytvořil Johann Michael Rottmayr.",
    "imageAlt": "Barokní zámek Vranov nad Dyjí s červenými střechami na zalesněném skalním ostrohu",
    "back": "Zpět na Jižní Moravu",
    "story": "Na skalním ostrohu nad Dyjí stál Vranov jako pohraniční pevnost už v 11. století; Kosmova kronika jej připomíná k roku 1100. Hrad odolal švédskému obléhání roku 1645, ale o dvacet let později jej zničil požár. Roku 1680 získali panství Althannové a Michal Jan II. pověřil přestavbou mladého dvorního architekta Johanna Bernharda Fischera z Erlachu. Místo středověké obranné stavby vznikla výrazná barokní rezidence, jejímž srdcem je oválný Sál předků s kupolí a freskou Johanna Michaela Rottmayra, dokončený v letech 1687–1695. Nedaleko stojí kaple Nejsvětější Trojice z let 1699–1700. V 19. století patřil Vranov polským rodům Mniszků a Stadnických; panství proslavila také kamenina vyráběná v podzámčí. Dnešní zámek tak uchovává několik vrstev dějin na jednom skalním výběžku nad řekou."
  },
  "de": {
    "locale": "de_DE",
    "name": "Schloss Vranov nad Dyjí",
    "title": "Schloss Vranov nad Dyjí – von der Grenzburg zur Barockresidenz | Europe Explorer",
    "description": "Entdecken Sie Schloss Vranov nad Dyjí: die mittelalterliche Grenzburg, den Ahnensaal, die Dreifaltigkeitskapelle und Fischer von Erlachs Barockkunst.",
    "kicker": "Eine Grenzburg wird zum barocken Juwel über der Thaya",
    "lead": "Hoch auf einem Felsvorsprung über der Thaya erhebt sich Vranov. Aus der mittelalterlichen Grenzfestung entstand eine der eindrucksvollsten Barockresidenzen Mährens.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Schlossanlage, den Ahnensaal, die Dreifaltigkeitskapelle und die Landschaft des Nationalparks Thayatal.",
    "cta": "Schloss Vranov auf der Karte entdecken",
    "storyTitle": "Von der mittelalterlichen Burg zur Barockresidenz",
    "factLabel": "Schon gewusst?",
    "fact": "Der monumentale Ahnensaal entstand 1687–1695 nach Plänen von Johann Bernhard Fischer von Erlach; das Kuppelfresko schuf Johann Michael Rottmayr.",
    "imageAlt": "Barockes Schloss Vranov nad Dyjí mit roten Dächern auf einem bewaldeten Felsvorsprung",
    "back": "Zurück nach Südmähren",
    "story": "Auf einem Felsvorsprung über der Thaya entstand Vranov im 11. Jahrhundert als Grenzburg; Cosmas erwähnte sie um 1100. Die Burg widerstand 1645 einer schwedischen Belagerung, wurde aber 1665 durch einen Brand schwer beschädigt. 1680 übernahmen die Althanns die Herrschaft. Michael Johann II. beauftragte Johann Bernhard Fischer von Erlach mit dem Umbau. Aus der mittelalterlichen Festung wurde eine Barockresidenz. Ihr Mittelpunkt ist der ovale Ahnensaal mit Kuppel und Deckenfresko von Johann Michael Rottmayr, vollendet 1695. Die Dreifaltigkeitskapelle entstand 1699–1700. Im 19. Jahrhundert gehörte Vranov den polnischen Familien Mniszech und Stadnicki; bekannt wurde das Gut auch durch seine Steingutmanufaktur. Das heutige Schloss vereint mehrere Epochen auf einem Felsen hoch über dem Fluss."
  },
  "en": {
    "locale": "en_GB",
    "name": "Vranov nad Dyjí Castle",
    "title": "Vranov nad Dyjí Castle – a medieval fortress transformed into a Baroque chateau | Europe Explorer",
    "description": "Discover Vranov nad Dyjí Castle: its frontier origins, Baroque Hall of the Ancestors, Trinity Chapel and architecture by Fischer von Erlach.",
    "kicker": "A frontier fortress transformed into a Baroque landmark above the Dyje",
    "lead": "Perched on a high rocky spur above the Dyje River, Vranov is where a medieval frontier fortress became one of Moravia’s most striking Baroque residences.",
    "support": "Explore the chateau grounds, Hall of the Ancestors, Chapel of the Holy Trinity and Podyjí National Park landscape on the Europe Explorer map.",
    "cta": "Explore Vranov on the map",
    "storyTitle": "From medieval stronghold to Baroque residence",
    "factLabel": "Did you know?",
    "fact": "The monumental Hall of the Ancestors was built in 1687–1695 to Fischer von Erlach’s design, with a dome fresco by Johann Michael Rottmayr.",
    "imageAlt": "Baroque Vranov nad Dyjí Chateau with red roofs on a wooded rocky promontory",
    "back": "Back to South Moravia",
    "story": "Vranov began as a frontier stronghold on a rocky spur above the Dyje in the 11th century; Cosmas mentioned it around 1100. The castle withstood a Swedish siege in 1645, but a major fire devastated it in 1665. In 1680 the Althanns regained the estate. Michael Johann II commissioned Johann Bernhard Fischer von Erlach to transform the medieval fortress into a Baroque residence. Its centrepiece is the oval Hall of the Ancestors, crowned by a dome and a fresco by Johann Michael Rottmayr, completed in 1695. The nearby Chapel of the Holy Trinity followed in 1699–1700. In the 19th century the estate passed to the Polish Mniszech and Stadnicki families and became known for its earthenware works. Today the chateau preserves these layers of history on a rocky promontory above the river."
  },
  "es": {
    "locale": "es_ES",
    "name": "Castillo de Vranov nad Dyjí",
    "title": "Castillo de Vranov nad Dyjí – de fortaleza medieval a palacio barroco | Europe Explorer",
    "description": "Descubre Vranov nad Dyjí: su origen fronterizo, la Sala de los Antepasados, la capilla de la Trinidad y la arquitectura barroca.",
    "kicker": "Una fortaleza fronteriza convertida en joya barroca sobre el Dyje",
    "lead": "Sobre un alto espolón rocoso del río Dyje se alza Vranov, donde una fortaleza medieval se transformó en una de las residencias barrocas más notables de Moravia.",
    "support": "Explora en el mapa el recinto, la Sala de los Antepasados, la capilla de la Santísima Trinidad y el paisaje del parque nacional de Podyjí.",
    "cta": "Explorar Vranov en el mapa",
    "storyTitle": "De fortaleza medieval a residencia barroca",
    "factLabel": "¿Sabías que…?",
    "fact": "La monumental Sala de los Antepasados se construyó entre 1687 y 1695 según el diseño de Fischer von Erlach; Johann Michael Rottmayr pintó el fresco de la cúpula.",
    "imageAlt": "Palacio barroco de Vranov nad Dyjí con tejados rojos sobre un promontorio rocoso y boscoso",
    "back": "Volver a Moravia del Sur",
    "story": "Vranov nació como fortaleza fronteriza sobre un espolón rocoso del río Dyje en el siglo XI; Cosmas ya la menciona hacia 1100. El castillo resistió un asedio sueco en 1645, pero un incendio lo devastó en 1665. En 1680 la familia Althann recuperó el dominio y Miguel Juan II encargó a Johann Bernhard Fischer von Erlach su transformación en residencia barroca. Su corazón es la Sala de los Antepasados, ovalada y coronada por una cúpula con un fresco de Johann Michael Rottmayr, terminada en 1695. Cerca se construyó la capilla de la Santísima Trinidad en 1699–1700. En el siglo XIX la propiedad pasó a las familias polacas Mniszech y Stadnicki y destacó por su fábrica de loza. El palacio actual reúne varias épocas sobre un promontorio que domina el río."
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Château de Vranov nad Dyjí",
    "title": "Château de Vranov nad Dyjí – forteresse médiévale et résidence baroque | Europe Explorer",
    "description": "Découvrez Vranov nad Dyjí : forteresse frontalière, salle des Ancêtres, chapelle de la Sainte-Trinité et architecture baroque.",
    "kicker": "Une forteresse frontalière devenue joyau baroque au-dessus de la Dyje",
    "lead": "Dressé sur un haut éperon rocheux au-dessus de la Dyje, Vranov est le lieu où une forteresse médiévale est devenue l’une des plus belles résidences baroques de Moravie.",
    "support": "Explorez sur la carte le château, la salle des Ancêtres, la chapelle de la Sainte-Trinité et les paysages du parc national de Podyjí.",
    "cta": "Explorer Vranov sur la carte",
    "storyTitle": "De la forteresse médiévale à la résidence baroque",
    "factLabel": "Le saviez-vous ?",
    "fact": "La monumentale salle des Ancêtres fut construite de 1687 à 1695 sur les plans de Fischer von Erlach ; Johann Michael Rottmayr réalisa la fresque de la coupole.",
    "imageAlt": "Château baroque de Vranov nad Dyjí aux toits rouges sur un éperon rocheux et boisé",
    "back": "Retour en Moravie du Sud",
    "story": "Vranov fut une forteresse frontalière sur un éperon rocheux au-dessus de la Dyje dès le XIe siècle ; Cosmas la mentionne vers 1100. Le château résista au siège suédois de 1645, mais un incendie le ravagea en 1665. En 1680, les Althann reprirent le domaine et Michel-Jean II confia sa transformation en résidence baroque à Johann Bernhard Fischer von Erlach. Son cœur est la salle des Ancêtres, de plan ovale, coiffée d’une coupole ornée d’une fresque de Johann Michael Rottmayr, achevée en 1695. La chapelle de la Sainte-Trinité fut construite à proximité en 1699–1700. Au XIXe siècle, le domaine passa aux familles polonaises Mniszech et Stadnicki et se fit connaître pour sa faïencerie. Le château actuel rassemble plusieurs époques sur un promontoire dominant la rivière."
  },
  "it": {
    "locale": "it_IT",
    "name": "Castello di Vranov nad Dyjí",
    "title": "Castello di Vranov nad Dyjí – dalla fortezza medievale alla residenza barocca | Europe Explorer",
    "description": "Scopri Vranov nad Dyjí: la fortezza di confine, la Sala degli Antenati, la cappella della Santissima Trinità e il barocco di Fischer von Erlach.",
    "kicker": "Una fortezza di confine trasformata in gioiello barocco sopra la Dyje",
    "lead": "Su un alto sperone roccioso sopra il fiume Dyje sorge Vranov, dove una fortezza medievale divenne una delle più notevoli residenze barocche della Moravia.",
    "support": "Esplora sulla mappa il complesso, la Sala degli Antenati, la cappella della Santissima Trinità e il paesaggio del Parco nazionale di Podyjí.",
    "cta": "Esplora Vranov sulla mappa",
    "storyTitle": "Dalla fortezza medievale alla residenza barocca",
    "factLabel": "Lo sapevi?",
    "fact": "La monumentale Sala degli Antenati fu realizzata tra il 1687 e il 1695 su progetto di Fischer von Erlach; l’affresco della cupola è di Johann Michael Rottmayr.",
    "imageAlt": "Castello barocco di Vranov nad Dyjí con tetti rossi su uno sperone roccioso e boscoso",
    "back": "Torna in Moravia meridionale",
    "story": "Vranov nacque come fortezza di confine su uno sperone roccioso sopra la Dyje nell’XI secolo; Cosma la ricorda intorno al 1100. Il castello resistette all’assedio svedese del 1645, ma un incendio lo devastò nel 1665. Nel 1680 gli Althann riottennero il dominio e Michele Giovanni II affidò a Johann Bernhard Fischer von Erlach la trasformazione in residenza barocca. Il fulcro è la Sala degli Antenati, ovale e sormontata da una cupola con affresco di Johann Michael Rottmayr, completata nel 1695. La cappella della Santissima Trinità fu costruita nel 1699–1700. Nell’Ottocento la tenuta passò alle famiglie polacche Mniszech e Stadnicki e divenne nota per la produzione di terraglia. Il castello attuale conserva più epoche su uno sperone che domina il fiume."
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Kasteel Vranov nad Dyjí",
    "title": "Kasteel Vranov nad Dyjí – van middeleeuwse burcht tot barok paleis | Europe Explorer",
    "description": "Ontdek Vranov nad Dyjí: de grensburcht, de Voorouderzaal, de Drievuldigheidskapel en de barokarchitectuur van Fischer von Erlach.",
    "kicker": "Een grensburcht werd een barok juweel boven de Dyje",
    "lead": "Hoog op een rotsrichel boven de Dyje ligt Vranov, waar een middeleeuws grensfort veranderde in een van de opvallendste barokke residenties van Moravië.",
    "support": "Ontdek op de kaart het kasteelcomplex, de Voorouderzaal, de Drievuldigheidskapel en het landschap van Nationaal Park Podyjí.",
    "cta": "Ontdek Vranov op de kaart",
    "storyTitle": "Van middeleeuwse vesting tot barokke residentie",
    "factLabel": "Wist je dat?",
    "fact": "De monumentale Voorouderzaal werd in 1687–1695 gebouwd naar ontwerp van Fischer von Erlach; Johann Michael Rottmayr schilderde de koepelfresco.",
    "imageAlt": "Barok kasteel Vranov nad Dyjí met rode daken op een beboste rotsrichel",
    "back": "Terug naar Zuid-Moravië",
    "story": "Vranov ontstond in de elfde eeuw als grensburcht op een rotsrichel boven de Dyje; Cosmas vermeldde haar rond 1100. De burcht doorstond een Zweedse belegering in 1645, maar werd in 1665 door brand zwaar beschadigd. In 1680 kregen de Althanns het domein terug. Michael Johann II liet hofarchitect Johann Bernhard Fischer von Erlach het middeleeuwse fort verbouwen tot een barok paleis. Het middelpunt is de ovale Voorouderzaal met koepel en plafondfresco van Johann Michael Rottmayr, voltooid in 1695. De Drievuldigheidskapel verrees in 1699–1700. In de negentiende eeuw bezaten de Poolse families Mniszech en Stadnicki het landgoed; ook de aardewerkfabriek maakte Vranov bekend. Het huidige kasteel verenigt verschillende tijdlagen op een rots hoog boven de rivier."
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
    '<a href="/' + lang + '/places/czechia/south-moravia">' + escapeHtml(REGION[lang]) + '</a>' +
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
      name: 'Hrad Vranov nad Dyjí',
      alternateName: ['Zámek Vranov nad Dyjí', 'Státní zámek Vranov nad Dyjí', 'Vranov nad Dyjí Castle', 'Schloss Frain'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'South Moravian Region, Czechia' },
      geo: { '@type': 'GeoCoordinates', latitude: 48.892451, longitude: 15.810755 },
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
        { '@type': 'ListItem', position: 3, name: LANGS[lang].name, item: canonical }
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="5108" height="3406" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
