import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const ID='sk-pieniny-prielom-dunajca'
const SLUG='/places/slovakia/pieniny-prielom-dunajca'
// Standalone global natural destination: the Pieniny and Dunajec Gorge form a cross-border landscape, not a town hub.
const CENTER={lat:'49.3894445',lon:'20.4556945',zoom:'13'}
const PHOTO={src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Widok_z_Sokolicy_w_Pieninach%2C_Dunajec_i_Tatry%2C_20231014_1157_2424.jpg/1280px-Widok_z_Sokolicy_w_Pieninach%2C_Dunajec_i_Tatry%2C_20231014_1157_2424.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Widok_z_Sokolicy_w_Pieninach,_Dunajec_i_Tatry,_20231014_1157_2424.jpg',author:'Jakub Hałun',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Slovensko',de:'Slowakei',en:'Slovakia',es:'Eslovaquia',fr:'Slovaquie',it:'Slovacchia',nl:'Slowakije'}
const REGION={route:'/places/slovakia/presov-region',cs:'Prešovský kraj',de:'Region Prešov',en:'Prešov Region',es:'Región de Prešov',fr:'Région de Prešov',it:'Regione di Prešov',nl:'Regio Prešov'}
const LANGS={
  "cs": {
    "locale": "cs_SK",
    "name": "Pieniny a Prielom Dunajca",
    "title": "Pieniny a Prielom Dunajca – vápencová soutěska Karpat | Europe Explorer",
    "description": "Objevte Pieniny a Prielom Dunajca na slovensko-polské hranici: vápencové skály, tradiční plavení na vorech a krajinu národního parku.",
    "kicker": "Karpatská krajina, kterou si prorazila řeka",
    "lead": "Na hranici Slovenska a Polska se Dunajec zařezává mezi vápencové hřebeny Pienin. Soutěska, skalní vyhlídky a tradiční dřevěné vory vytvářejí jedinečnou krajinu Zamaguria.",
    "support": "Prohlédněte si hlavní úsek Prielomu Dunajca a okolní přírodní zajímavosti na mapě Europe Exploreru.",
    "cta": "Prozkoumat Pieniny na mapě",
    "storyTitle": "Mezi třemi korunami a meandry Dunajce",
    "factLabel": "Věděli jste?",
    "fact": "Tradiční plavení na vorech se v Pieninách stalo turistickou atrakcí už v polovině 19. století.",
    "imageAlt": "Pohled ze Sokolicy na meandrující Dunajec v soutěsce Pienin a vzdálené Tatry",
    "back": "Zpět na Slovensko",
    "story": "Pieniny jsou vápencové pohoří na slovensko-polské hranici, kde Dunajec proráží skalní hřebeny a vytváří jednu z nejpůsobivějších soutěsek Karpat. Slovenský národní park byl vyhlášen roku 1967 a patří k nejmenším chráněným územím země. Nad říčními meandry se zvedají skalní věže: na polské straně silueta Tří korun, na slovenské vápencové stěny a dutiny Haligovských skal. Nejznámějším zážitkem je plavba na tradičních dřevěných vorech z Červeného Kláštora směrem k Lesnici. Pltníctví se zde stalo turistickou tradicí už v 19. století a dodnes propojuje krajinu s goralskou kulturou Zamaguria. Stejnou trasu lze poznávat pěšky či na kole po Pieninské cestě. Pieniny však nejsou jen soutěskou: jejich charakter dotvářejí lesy, louky, vzácné druhy rostlin a živočichů i historické pohraniční osady."
  },
  "de": {
    "locale": "de_SK",
    "name": "Pieninen und Dunajec-Durchbruch",
    "title": "Pieninen und Dunajec-Durchbruch – Karpatenschlucht | Europe Explorer",
    "description": "Entdecken Sie die Pieninen und den Dunajec-Durchbruch an der slowakisch-polnischen Grenze mit Kalkfelsen, Holzflößen und Nationalparklandschaft.",
    "kicker": "Eine Flusslandschaft zwischen zwei Ländern",
    "lead": "An der Grenze zwischen der Slowakei und Polen schneidet sich der Dunajec durch die Kalkrücken der Pieninen. Schlucht, Felsblicke und traditionelle Holzflöße prägen das Zamagurie.",
    "support": "Entdecken Sie den Hauptabschnitt der Dunajec-Schlucht und die Natur der Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Pieninen auf der Karte entdecken",
    "storyTitle": "Zwischen den Drei Kronen und den Flussschleifen",
    "factLabel": "Schon gewusst?",
    "fact": "Das traditionelle Flößen wurde in den Pieninen bereits Mitte des 19. Jahrhunderts zu einer touristischen Attraktion.",
    "imageAlt": "Blick von der Sokolicy auf den mäandrierenden Dunajec in der Pieninenschlucht und die fernen Tatra-Berge",
    "back": "Zurück zur Slowakei",
    "story": "Die Pieninen sind ein Kalksteingebirge an der slowakisch-polnischen Grenze. Hier durchbricht der Dunajec die Felsrücken und formt eine eindrucksvolle Schlucht. Der slowakische Nationalpark wurde 1967 gegründet und zählt zu den kleinsten des Landes. Über dem Fluss erheben sich Felswände: auf polnischer Seite die Drei Kronen, auf slowakischer die Felsen und Höhlen der Haligovské skaly. Bekannt ist die Fahrt auf traditionellen Holzflößen von Červený Kláštor Richtung Lesnica. Das Flößen wurde im 19. Jahrhundert zur touristischen Tradition und ist bis heute mit der Goralenkultur des Zamagurie verbunden. Die Pieniny-Straße lässt sich auch zu Fuß oder mit dem Fahrrad erkunden. Wälder, Wiesen, seltene Arten und historische Grenzdörfer gehören ebenso zu dieser Landschaft wie die berühmte Schlucht."
  },
  "en": {
    "locale": "en_SK",
    "name": "Pieniny and the Dunajec Gorge",
    "title": "Pieniny and the Dunajec Gorge – a Carpathian river landscape | Europe Explorer",
    "description": "Explore the Pieniny and Dunajec Gorge on the Slovak–Polish border, with limestone cliffs, traditional wooden rafts and national park scenery.",
    "kicker": "A river landscape shaped between two countries",
    "lead": "On the Slovak–Polish border, the Dunajec cuts between the limestone ridges of the Pieniny. Its gorge, rocky viewpoints and traditional wooden rafts define this corner of the Carpathians.",
    "support": "Explore the main stretch of the Dunajec Gorge and nearby natural features on the Europe Explorer map.",
    "cta": "Explore the Pieniny on the map",
    "storyTitle": "Between the Three Crowns and the river bends",
    "factLabel": "Did you know?",
    "fact": "Traditional rafting on wooden rafts became a tourist attraction in the Pieniny in the mid-19th century.",
    "imageAlt": "View from Sokolica over the winding Dunajec in the Pieniny Gorge with the distant Tatra Mountains",
    "back": "Back to Slovakia",
    "story": "The Pieniny are a limestone range on the Slovak–Polish border, where the Dunajec cuts through rocky ridges to form a striking Carpathian gorge. The Slovak national park was established in 1967 and is among the country’s smallest. Rock walls rise above the river bends: the Three Crowns mark the Polish side, while the Haligovské skaly cliffs and caves stand on the Slovak side. The best-known experience is a journey on traditional wooden rafts from Červený Kláštor towards Lesnica. Rafting became a tourist tradition here in the 19th century and remains linked with the Goral culture of Zamagurie. The Pieniny Road offers another way to follow the gorge, on foot or by bicycle. Forests, meadows, rare species and historic borderland villages give the landscape its character beyond the canyon."
  },
  "es": {
    "locale": "es_SK",
    "name": "Pieniny y el desfiladero del Dunajec",
    "title": "Pieniny y el desfiladero del Dunajec – paisaje de los Cárpatos | Europe Explorer",
    "description": "Descubre los Pieniny y el desfiladero del Dunajec, en la frontera eslovaco-polaca, con acantilados calizos, balsas tradicionales y naturaleza protegida.",
    "kicker": "Un paisaje fluvial entre dos países",
    "lead": "En la frontera entre Eslovaquia y Polonia, el Dunajec se abre paso entre las crestas calizas de los Pieniny. El desfiladero, los miradores rocosos y las balsas de madera caracterizan esta región.",
    "support": "Explora el tramo principal del desfiladero y los paisajes naturales cercanos en el mapa de Europe Explorer.",
    "cta": "Explorar los Pieniny en el mapa",
    "storyTitle": "Entre las Tres Coronas y los meandros del río",
    "factLabel": "¿Sabías que…?",
    "fact": "El descenso tradicional en balsas de madera se convirtió en una atracción turística en los Pieniny a mediados del siglo XIX.",
    "imageAlt": "Vista desde Sokolica del Dunajec serpenteante en el desfiladero de Pieniny y los lejanos montes Tatras",
    "back": "Volver a Eslovaquia",
    "story": "Los Pieniny son una cordillera caliza en la frontera entre Eslovaquia y Polonia. Allí, el Dunajec atraviesa crestas rocosas y forma un desfiladero espectacular de los Cárpatos. El parque nacional eslovaco se fundó en 1967 y es uno de los más pequeños del país. Sobre el río se elevan paredes: en Polonia destacan las Tres Coronas y, en Eslovaquia, las formaciones de Haligovské skaly. La experiencia más conocida es descender el río en balsas tradicionales de madera desde Červený Kláštor hacia Lesnica. El rafting se convirtió en tradición turística en el siglo XIX y sigue ligado a la cultura gorala de Zamagurie. También se puede recorrer la garganta a pie o en bicicleta por la carretera de Pieniny. Bosques, praderas, especies raras y pueblos históricos completan este paisaje fronterizo."
  },
  "fr": {
    "locale": "fr_SK",
    "name": "Pieniny et les gorges du Dunajec",
    "title": "Pieniny et les gorges du Dunajec – paysage des Carpates | Europe Explorer",
    "description": "Découvrez les Piénines et les gorges du Dunajec à la frontière slovaquo-polonaise : falaises calcaires, radeaux traditionnels et nature protégée.",
    "kicker": "Un paysage fluvial entre deux pays",
    "lead": "À la frontière entre la Slovaquie et la Pologne, le Dunajec s’enfonce entre les crêtes calcaires des Piénines. Gorge, belvédères rocheux et radeaux de bois façonnent ce paysage des Carpates.",
    "support": "Repérez le principal tronçon des gorges du Dunajec et les sites naturels voisins sur la carte Europe Explorer.",
    "cta": "Explorer les Piénines sur la carte",
    "storyTitle": "Entre les Trois Couronnes et les méandres du fleuve",
    "factLabel": "Le saviez-vous ?",
    "fact": "La descente traditionnelle en radeau de bois est devenue une attraction touristique dans les Piénines dès le milieu du XIXe siècle.",
    "imageAlt": "Vue depuis Sokolica sur les méandres du Dunajec dans les gorges des Piénines et les Tatras au loin",
    "back": "Retour en Slovaquie",
    "story": "Les Piénines sont un massif calcaire à la frontière entre la Slovaquie et la Pologne. Le Dunajec y traverse les crêtes rocheuses et creuse une gorge spectaculaire des Carpates. Le parc national slovaque, créé en 1967, est l’un des plus petits du pays. Des parois dominent les méandres : côté polonais se dressent les Trois Couronnes ; côté slovaque, les rochers de Haligovské skaly. La descente en radeau traditionnel en bois, de Červený Kláštor vers Lesnica, reste l’expérience la plus connue. Devenue une attraction touristique au XIXe siècle, cette pratique demeure liée à la culture gorale du Zamagurie. La route des Piénines permet aussi de suivre la gorge à pied ou à vélo. Forêts, prairies, espèces rares et villages historiques complètent ce paysage frontalier."
  },
  "it": {
    "locale": "it_SK",
    "name": "Pieniny e gola del Dunajec",
    "title": "Pieniny e gola del Dunajec – paesaggio dei Carpazi | Europe Explorer",
    "description": "Scopri i Pieniny e la gola del Dunajec al confine tra Slovacchia e Polonia, tra pareti calcaree, zattere tradizionali e natura protetta.",
    "kicker": "Un paesaggio fluviale tra due Paesi",
    "lead": "Al confine tra Slovacchia e Polonia, il Dunajec si fa strada tra le creste calcaree dei Pieniny. La gola, i punti panoramici e le zattere tradizionali caratterizzano questo angolo dei Carpazi.",
    "support": "Esplora il tratto principale della gola del Dunajec e i paesaggi naturali vicini sulla mappa di Europe Explorer.",
    "cta": "Esplora i Pieniny sulla mappa",
    "storyTitle": "Tra le Tre Corone e le anse del fiume",
    "factLabel": "Lo sapevi?",
    "fact": "La navigazione tradizionale su zattere di legno divenne un’attrazione turistica nei Pieniny già a metà Ottocento.",
    "imageAlt": "Veduta da Sokolica sul Dunajec che serpeggia nella gola dei Pieniny con i lontani Monti Tatra",
    "back": "Torna in Slovacchia",
    "story": "I Pieniny sono una catena calcarea al confine tra Slovacchia e Polonia, dove il Dunajec attraversa le creste rocciose formando una delle gole più suggestive dei Carpazi. Il parco nazionale slovacco fu istituito nel 1967 ed è tra i più piccoli del Paese. Pareti e torri rocciose dominano le anse del fiume: sul lato polacco spiccano le Tre Corone, su quello slovacco le formazioni delle Haligovské skaly. L’esperienza più conosciuta è la discesa su zattere tradizionali di legno da Červený Kláštor verso Lesnica. Il rafting divenne un’attrazione turistica nel XIX secolo e resta legato alla cultura gorale dello Zamagurie. La strada dei Pieniny permette di seguire la gola anche a piedi o in bicicletta. Boschi, prati, specie rare e villaggi storici completano il paesaggio."
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Pieniny en de Dunajec-kloof",
    "title": "Pieniny en de Dunajec-kloof – Karpatisch rivierlandschap | Europe Explorer",
    "description": "Ontdek de Pieniny en de Dunajec-kloof op de Slowaaks-Poolse grens, met kalkstenen rotsen, traditionele houten vlotten en beschermde natuur.",
    "kicker": "Een rivierlandschap tussen twee landen",
    "lead": "Op de grens van Slowakije en Polen snijdt de Dunajec door de kalkstenen bergruggen van de Pieniny. De kloof, rotsachtige uitzichtpunten en traditionele houten vlotten bepalen dit landschap.",
    "support": "Bekijk het belangrijkste deel van de Dunajec-kloof en de omliggende natuur op de kaart van Europe Explorer.",
    "cta": "Ontdek de Pieniny op de kaart",
    "storyTitle": "Tussen de Drie Kronen en de rivierbochten",
    "factLabel": "Wist je dat?",
    "fact": "Het traditionele varen op houten vlotten werd in het midden van de negentiende eeuw een toeristische attractie in de Pieniny.",
    "imageAlt": "Uitzicht vanaf Sokolica op de kronkelende Dunajec in de Pieniny-kloof en de verre Tatra",
    "back": "Terug naar Slowakije",
    "story": "De Pieniny zijn een kalkstenen bergketen op de grens van Slowakije en Polen. De Dunajec snijdt door de rotsruggen en vormt een indrukwekkende kloof in de Karpaten. Het Slowaakse nationale park werd in 1967 opgericht en is een van de kleinste van het land. Boven de rivier rijzen rotswanden op: aan Poolse zijde de Drie Kronen, aan Slowaakse zijde de rotsen van Haligovské skaly. De bekendste belevenis is een tocht op traditionele houten vlotten van Červený Kláštor richting Lesnica. Het vlotvaren werd in de negentiende eeuw een toeristische traditie en blijft verbonden met de Goralen-cultuur van Zamagurie. De Pieninyweg kan ook te voet of per fiets worden gevolgd. Bossen, bergweiden, zeldzame soorten en historische grensdorpen maken het landschap compleet."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}
function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/slovakia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION.route + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(LANGS[lang].name) + '</span></nav>'
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'Park', name: t.name, alternateName: ['Pieniny', 'Pieninský národný park', 'Pieniny National Park', 'Prielom Dunajca', 'Dunajec Gorge', 'Dunajec River Gorge'], containedInPlace: { '@type': 'Place', name: 'Slovak–Polish borderland, Pieniny Mountains' }, geo: { '@type': 'GeoCoordinates', latitude: 49.3894445, longitude: 20.4556945 }, description: t.description, url: canonical, image: PHOTO.src },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' }, { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + REGION.route }, { '@type': 'ListItem', position: 3, name: t.name, item: canonical }] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, ID)
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="855"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="' + escapeHtml(t.title) + '"><meta name="twitter:description" content="' + escapeHtml(t.description) + '"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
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
    '</style>', '</head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="855" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,'</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
