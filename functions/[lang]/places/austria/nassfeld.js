import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/nassfeld'
const DESTINATION_ID = 'at-nassfeld'
const CENTER = { lat: '46.5844', lon: '13.2708', zoom: '13' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/5/57/Panorama_Skigebiet_Nassfeld_Hermagor.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Panorama_Skigebiet_Nassfeld_Hermagor.jpg',
  author: 'Danuschka (Wikivoyage Shared)',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  width: 1405,
  height: 703
}
const COUNTRY = {
  cs: 'Rakousko', de: 'Österreich', en: 'Austria',
  es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk'
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "title": "Nassfeld – horský průsmyk a alpská krajina na hranici Itálie | Europe Explorer",
    "description": "Poznejte Nassfeld v Korutanech: horské sedlo Karnských Alp, lyžařskou oblast, letní stezky i příběh pohraničí mezi Rakouskem a Itálií.",
    "h1": "Nassfeld",
    "kicker": "Karnské Alpy, kde se Rakousko potkává s Itálií",
    "lead": "Vysoko nad údolím Gailtal se otevírá horská krajina Nassfeldu, kde se lyžařské svahy, alpské pastviny a hraniční hřeben Karnských Alp setkávají s italskou stranou hor.",
    "support": "Na mapě Europe Exploreru prozkoumáte horské sedlo, okolní vrcholy i cesty přes rakousko-italskou hranici.",
    "cta": "Prozkoumat Nassfeld na mapě",
    "storyTitle": "Pohraniční hory, které se proměnily v celoroční cíl",
    "story": "Nassfeld leží v Karnských Alpách na rozhraní Korutan a italského Furlanska-Julského Benátska. Samotné sedlo ve výšce přibližně 1 530 metrů spojuje údolí Gailtal s italským Val Canale a po staletí tvořilo přirozený průchod přes horský hřeben. Turistický rozvoj se výrazně zrychlil až po založení správního sdružení Nassfeld v roce 1959; ještě téhož roku zde vznikl první lyžařský vlek. Hraniční přechod se od roku 1976 otevřel celoročně a oblast postupně přestala být pouze odlehlým letním cílem horalů. Dnes ji v zimě charakterizuje rozsáhlé lyžařské středisko, zatímco v létě lanovky zpřístupňují túry, cyklotrasy a alpské pastviny. Zdejší příroda má i botanickou zvláštnost: vzácná wulfenie korutanská roste ve volné přírodě právě u úpatí Gartnerkofelu. Nassfeld tak spojuje horskou rekreaci s živou pamětí hranice i mimořádnou přírodou.",
    "factLabel": "Věděli jste?",
    "fact": "Wulfenie korutanská je ve volné přírodě celosvětově známá právě z úpatí Gartnerkofelu na Nassfeldu.",
    "imageAlt": "Zimní panorama lyžařské oblasti Nassfeld s vrcholy Karnských Alp.",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_AT",
    "title": "Nassfeld – Alpenpass und Bergwelt an der Grenze zu Italien | Europe Explorer",
    "description": "Entdecken Sie das Nassfeld in Kärnten: einen Pass in den Karnischen Alpen, ein großes Skigebiet, Sommerwege und die Geschichte einer Grenzlandschaft.",
    "h1": "Nassfeld",
    "kicker": "Die Karnischen Alpen, wo Österreich auf Italien trifft",
    "lead": "Hoch über dem Gailtal öffnet sich die Bergwelt des Nassfelds: Skihänge, Almen und der Grenzkamm der Karnischen Alpen gehen hier in die italienische Berglandschaft über.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den Pass, die umliegenden Gipfel und Wege über die österreichisch-italienische Grenze.",
    "cta": "Nassfeld auf der Karte entdecken",
    "storyTitle": "Ein Grenzgebiet wird zum ganzjährigen Bergziel",
    "story": "Das Nassfeld liegt in den Karnischen Alpen an der Grenze zwischen Kärnten und dem italienischen Friaul-Julisch Venetien. Der Pass auf etwa 1.530 Metern verbindet das Gailtal mit dem italienischen Val Canale und bildet seit Jahrhunderten einen natürlichen Übergang über den Gebirgskamm. Der touristische Ausbau begann in größerem Maßstab 1959 mit der Gründung der Verwaltungsgemeinschaft Nassfeld; noch im selben Jahr nahm der erste Skilift seinen Betrieb auf. Seit 1976 ist der Grenzübergang ganzjährig geöffnet. Aus einem abgelegenen Ziel für Bergsteiger entwickelte sich schrittweise ein vielseitiges Urlaubsgebiet. Im Winter prägt das große Skigebiet die Landschaft, im Sommer erschließen Bergbahnen Wanderwege, Bike-Routen und Almen. Auch botanisch ist die Region bemerkenswert: Die seltene Kärntner Wulfenie wächst wild am Fuß des Gartnerkofels und ist eng mit diesem Gebirgsraum verbunden. So vereint das Nassfeld Freizeit, Grenzgeschichte und eine außergewöhnliche alpine Natur.",
    "factLabel": "Schon gewusst?",
    "fact": "Die seltene Kärntner Wulfenie wächst wild am Fuß des Gartnerkofels im Nassfeldgebiet.",
    "imageAlt": "Winterpanorama des Skigebiets Nassfeld mit den Gipfeln der Karnischen Alpen.",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_AT",
    "title": "Nassfeld – an Alpine pass and mountain landscape on the Italian border | Europe Explorer",
    "description": "Discover Nassfeld in Carinthia: a Carnic Alps pass, a major ski area, summer trails and the story of a mountain frontier between Austria and Italy.",
    "h1": "Nassfeld",
    "kicker": "The Carnic Alps, where Austria meets Italy",
    "lead": "High above the Gail Valley, Nassfeld opens into a mountain landscape of ski slopes, alpine pastures and the border ridge of the Carnic Alps, stretching towards Italy.",
    "support": "Explore the mountain pass, surrounding peaks and cross-border routes on the Europe Explorer map.",
    "cta": "Explore Nassfeld on the map",
    "storyTitle": "A mountain frontier transformed into a year-round destination",
    "story": "Nassfeld lies in the Carnic Alps, on the border between Carinthia and Italy’s Friuli Venezia Giulia. The pass, at about 1,530 metres, connects the Gail Valley with the Italian Val Canale and has long served as a natural crossing through the mountain ridge. Its modern tourism story gathered pace in 1959, when the Nassfeld administrative association was founded and the first ski lift was built. The border crossing became accessible all year round in 1976, helping the area move beyond its earlier role as a remote summer destination for mountaineers. Today, a large ski area shapes the winter season, while summer lifts open access to hiking routes, cycling trails and alpine pastures. Nassfeld also has a remarkable botanical identity: the rare Carinthian wulfenia grows naturally at the foot of the Gartnerkofel. The region therefore brings together mountain recreation, a living history of the border and distinctive alpine nature.",
    "factLabel": "Did you know?",
    "fact": "The rare Carinthian wulfenia grows naturally at the foot of the Gartnerkofel in the Nassfeld area.",
    "imageAlt": "Winter panorama of the Nassfeld ski area and the peaks of the Carnic Alps.",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_AT",
    "title": "Nassfeld – paso alpino y montañas junto a la frontera italiana | Europe Explorer",
    "description": "Descubre Nassfeld, en Carintia: un puerto de los Alpes Cárnicos, una gran estación de esquí, rutas de verano y la historia de la frontera entre Austria e Italia.",
    "h1": "Nassfeld",
    "kicker": "Los Alpes Cárnicos, donde Austria se encuentra con Italia",
    "lead": "Sobre el valle del Gail, Nassfeld despliega un paisaje de pistas, pastos alpinos y crestas fronterizas de los Alpes Cárnicos que continúan hacia Italia.",
    "support": "Explora en el mapa de Europe Explorer el puerto de montaña, las cumbres cercanas y los caminos entre Austria e Italia.",
    "cta": "Explorar Nassfeld en el mapa",
    "storyTitle": "Una frontera de montaña convertida en destino para todo el año",
    "story": "Nassfeld se encuentra en los Alpes Cárnicos, junto a la frontera entre Carintia y la región italiana de Friuli-Venecia Julia. El puerto, situado a unos 1.530 metros, conecta el valle del Gail con el Val Canale italiano y ha sido durante siglos un paso natural a través de la montaña. El desarrollo turístico moderno tomó impulso en 1959, cuando se fundó la comunidad administrativa de Nassfeld y se instaló el primer remonte de esquí. Desde 1976, el paso fronterizo permanece abierto durante todo el año. Así, la zona dejó de ser únicamente un lugar remoto para excursionistas y se convirtió poco a poco en un destino de montaña para distintas estaciones. En invierno destaca su amplio dominio esquiable; en verano, los remontes facilitan el acceso a senderos, rutas ciclistas y pastos alpinos. La naturaleza también guarda una rareza botánica: la wulfenia de Carintia crece de forma silvestre al pie del Gartnerkofel. Nassfeld reúne ocio de montaña, memoria fronteriza y un paisaje alpino singular.",
    "factLabel": "¿Sabías que…?",
    "fact": "La rara wulfenia de Carintia crece de forma silvestre al pie del Gartnerkofel, en Nassfeld.",
    "imageAlt": "Panorama invernal de la estación de esquí de Nassfeld y las cumbres de los Alpes Cárnicos.",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Nassfeld – col alpin et montagnes à la frontière italienne | Europe Explorer",
    "description": "Découvrez Nassfeld en Carinthie : un col des Alpes carniques, un vaste domaine skiable, des sentiers d’été et l’histoire d’une frontière entre l’Autriche et l’Italie.",
    "h1": "Nassfeld",
    "kicker": "Les Alpes carniques, à la rencontre de l’Autriche et de l’Italie",
    "lead": "Au-dessus de la vallée de la Gail, Nassfeld dévoile un paysage de pistes, d’alpages et de crêtes frontalières des Alpes carniques qui se prolongent vers l’Italie.",
    "support": "Explorez sur la carte Europe Explorer le col, les sommets voisins et les itinéraires entre l’Autriche et l’Italie.",
    "cta": "Explorer Nassfeld sur la carte",
    "storyTitle": "Une frontière de montagne devenue destination toute l’année",
    "story": "Nassfeld se trouve dans les Alpes carniques, à la frontière entre la Carinthie et le Frioul-Vénétie Julienne italien. Le col, situé vers 1 530 mètres d’altitude, relie la vallée de la Gail au Val Canale italien et constitue depuis longtemps un passage naturel à travers la montagne. Le développement touristique moderne s’accélère en 1959 avec la création de la communauté administrative de Nassfeld et l’installation du premier téléski. Depuis 1976, le passage frontalier est ouvert toute l’année. La région a ainsi dépassé son ancien rôle de lieu isolé fréquenté surtout par les alpinistes en été. En hiver, un vaste domaine skiable structure l’activité ; en été, les remontées donnent accès aux sentiers, aux itinéraires cyclables et aux alpages. Nassfeld possède aussi une singularité botanique : la rare wulfenie de Carinthie pousse à l’état sauvage au pied du Gartnerkofel. Le site associe ainsi loisirs de montagne, mémoire des frontières et nature alpine remarquable.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La rare wulfenie de Carinthie pousse à l’état sauvage au pied du Gartnerkofel, dans la région de Nassfeld.",
    "imageAlt": "Panorama hivernal du domaine skiable de Nassfeld et des sommets des Alpes carniques.",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_AT",
    "title": "Nassfeld – passo alpino e montagne al confine con l’Italia | Europe Explorer",
    "description": "Scopri Nassfeld in Carinzia: un passo delle Alpi Carniche, un grande comprensorio sciistico, sentieri estivi e la storia del confine tra Austria e Italia.",
    "h1": "Nassfeld",
    "kicker": "Le Alpi Carniche, dove Austria e Italia si incontrano",
    "lead": "Sopra la valle della Gail, Nassfeld apre un paesaggio di piste, pascoli alpini e creste di confine delle Alpi Carniche che proseguono verso l’Italia.",
    "support": "Esplora sulla mappa Europe Explorer il passo, le cime circostanti e i percorsi tra Austria e Italia.",
    "cta": "Esplora Nassfeld sulla mappa",
    "storyTitle": "Una frontiera alpina diventata meta per tutte le stagioni",
    "story": "Nassfeld si trova nelle Alpi Carniche, al confine tra la Carinzia e il Friuli-Venezia Giulia italiano. Il passo, a circa 1.530 metri, collega la valle della Gail con la Val Canale e da secoli rappresenta un passaggio naturale attraverso la catena montuosa. Lo sviluppo turistico moderno accelerò nel 1959, quando fu fondata la comunità amministrativa di Nassfeld e venne costruito il primo skilift. Dal 1976 il valico è aperto tutto l’anno. L’area ha così superato il ruolo di località remota frequentata soprattutto dagli alpinisti durante l’estate, trasformandosi gradualmente in una destinazione per più stagioni. In inverno domina il vasto comprensorio sciistico; in estate gli impianti facilitano l’accesso a sentieri, itinerari ciclabili e malghe. Nassfeld custodisce anche una particolarità botanica: la rara wulfenia carinziana cresce spontaneamente ai piedi del Gartnerkofel. Qui si incontrano quindi attività di montagna, memoria del confine e una natura alpina singolare.",
    "factLabel": "Lo sapevi?",
    "fact": "La rara wulfenia carinziana cresce spontaneamente ai piedi del Gartnerkofel, nella zona di Nassfeld.",
    "imageAlt": "Panorama invernale del comprensorio sciistico di Nassfeld e delle cime delle Alpi Carniche.",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Nassfeld – Alpenpas en berglandschap aan de Italiaanse grens | Europe Explorer",
    "description": "Ontdek Nassfeld in Karinthië: een pas in de Karnische Alpen, een groot skigebied, zomerroutes en de geschiedenis van de grens tussen Oostenrijk en Italië.",
    "h1": "Nassfeld",
    "kicker": "De Karnische Alpen, waar Oostenrijk en Italië elkaar ontmoeten",
    "lead": "Hoog boven het Gailtal ontvouwt Nassfeld een berglandschap van skipistes, alpenweiden en de grensrug van de Karnische Alpen, die doorloopt richting Italië.",
    "support": "Verken op de Europe Explorer-kaart de bergpas, omliggende toppen en routes over de Oostenrijks-Italiaanse grens.",
    "cta": "Ontdek Nassfeld op de kaart",
    "storyTitle": "Een berggrensgebied groeit uit tot bestemming voor elk seizoen",
    "story": "Nassfeld ligt in de Karnische Alpen, op de grens van Karinthië en de Italiaanse regio Friuli-Venezia Giulia. De pas ligt op ongeveer 1.530 meter en verbindt het Gailtal met het Italiaanse Val Canale; al eeuwenlang vormt hij een natuurlijke doorgang door de bergkam. De moderne toeristische ontwikkeling kwam op gang in 1959, toen de bestuurlijke gemeenschap Nassfeld werd opgericht en de eerste skilift werd gebouwd. Sinds 1976 is de grensovergang het hele jaar geopend. Daarmee groeide het afgelegen zomergebied voor bergbeklimmers uit tot een bestemming met meerdere seizoenen. In de winter staat het uitgestrekte skigebied centraal; in de zomer brengen bergliften wandelaars en fietsers naar routes en alpenweiden. Ook botanisch is Nassfeld bijzonder: de zeldzame Kärntner Wulfenie groeit in het wild aan de voet van de Gartnerkofel. Zo komen bergsport, grensgeschiedenis en een uitzonderlijke alpiene natuur samen.",
    "factLabel": "Wist je dat?",
    "fact": "De zeldzame Kärntner Wulfenie groeit in het wild aan de voet van de Gartnerkofel bij Nassfeld.",
    "imageAlt": "Winterpanorama van het skigebied Nassfeld met de toppen van de Karnische Alpen.",
    "back": "Terug naar Europe Explorer"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">Nassfeld</span></nav>'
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
      '@type': 'Place',
      name: 'Nassfeld',
      alternateName: ['Turracherhöhe', 'Nassfeld Pass', 'Turracher Pass', 'Turracher See'],
      containedInPlace: { '@type': 'Country', name: COUNTRY[lang] },
      geo: { '@type': 'GeoCoordinates', latitude: 46.5844, longitude: 13.2708 },
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      sameAs: [
        'https://www.nassfeld.at/en',
        'https://www.nassfeld.at/en/Service/Nassfeld-A-Z/Skigebiet-Nassfeld_az_30249',
        'https://www.nassfeld.at/en/Tour/Historical-Mile-Nassfeld-TW_N8_t_35023',
        'https://www.nassfeld.at/en/Summer-World/Hike-World/Sommerbergbahnen',
        'https://www.nassfeld.at/PDFs/NPS/Nachhaltigkeit/passo%20a%20passo%20Fauna%20und%20Flora%20II%20von%20Dr.%20H.%20Verderber_EN.pdf',
        'https://commons.wikimedia.org/wiki/File:Panorama_Skigebiet_Nassfeld_Hermagor.jpg'
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: 'Nassfeld', item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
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
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style></head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.h1) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1405" height="703" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
