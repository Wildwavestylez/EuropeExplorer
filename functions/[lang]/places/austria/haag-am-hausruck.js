import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/haag-am-hausruck'
const DESTINATION_ID = 'at-haag-am-hausruck'
const CENTER = { lat: '48.18445', lon: '13.63956', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Luftaufnahme_Haag_am_Hausruck.jpg/960px-Luftaufnahme_Haag_am_Hausruck.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Luftaufnahme_Haag_am_Hausruck.jpg",
  "author": "Klaus Zeugner",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 640
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "region": "Horní Rakousko",
    "country": "Rakousko",
    "title": "Haag am Hausruck – historické městečko pod hradem Starhemberg | Europe Explorer",
    "description": "Objevte Haag am Hausruck v Horním Rakousku: Schloss Starhemberg, lesní vrch Luisenhöhe, rozhlednu a historické náměstí.",
    "kicker": "Středověký trh na okraji Hausruckwaldu",
    "lead": "Haag am Hausruck spojuje strmé historické náměstí, hradní příběh Schloss Starhemberg a zalesněnou Luisenhöhe s rozhlednou a stezkou smyslů.",
    "support": "Mapa Europe Exploreru vás zavede do historického centra a pomůže objevit také Schloss Starhemberg a krajinu Luisenhöhe.",
    "cta": "Prozkoumat Haag am Hausruck na mapě",
    "storyTitle": "Mezi středověkým trhem a lesní vyhlídkou",
    "factLabel": "Věděli jste?",
    "fact": "Schloss Starhemberg je v kamenné podobě písemně doložen od roku 1230; Napoleon zde měl roku 1805 hlavní stan.",
    "imageAlt": "Letecký pohled na historické náměstí a střechy Haag am Hausruck",
    "back": "Zpět na Europe Explorer",
    "story": "Haag am Hausruck se připomíná už více než osm století a jeho jméno odkazuje ke slovu „hage“ – lesu či živému plotu. Tržní osada ležela kdysi u hranice s tehdy bavorským Innviertelem; označení „am Hausruck“ získala roku 1910, aby se nepletla s jiným Haag v Dolním Rakousku. Dějiny městečka formoval příkrý Marktplatz i opakované požáry v letech 1616, 1873 a 1880. Nad střechami stojí Schloss Starhemberg, jehož kamenná podoba je doložena od roku 1230. Roku 1805 zde měl Napoleon Bonaparte hlavní stan. Druhým výrazným bodem je Luisenhöhe, pojmenovaná po Louise Seyrl, někdejší majitelce zámku. Na zalesněný vrch vede lesní cesta smyslů a stojí tu 32 metrů vysoká rozhledna z roku 2005. Haag tak spojuje středověké dědictví s krajinou Hausruckwaldu."
  },
  "de": {
    "locale": "de_AT",
    "region": "Oberösterreich",
    "country": "Österreich",
    "title": "Haag am Hausruck – Markt, Schloss Starhemberg und Luisenhöhe | Europe Explorer",
    "description": "Entdecken Sie Haag am Hausruck in Oberösterreich: den historischen Marktplatz, Schloss Starhemberg und die Luisenhöhe im Hausruckwald.",
    "kicker": "Historischer Markt am Rand des Hausruckwaldes",
    "lead": "Haag am Hausruck verbindet einen steilen historischen Marktplatz mit Schloss Starhemberg und der bewaldeten Luisenhöhe samt Aussichtsturm und Weg der Sinne.",
    "support": "Die Europe-Explorer-Karte führt Sie ins historische Zentrum und weiter zum Schloss Starhemberg sowie in die Landschaft der Luisenhöhe.",
    "cta": "Haag am Hausruck auf der Karte entdecken",
    "storyTitle": "Zwischen mittelalterlichem Markt und Waldhöhe",
    "factLabel": "Schon gewusst?",
    "fact": "Schloss Starhemberg ist als Steinbau seit 1230 belegt. 1805 richtete Napoleon hier sein Hauptquartier ein.",
    "imageAlt": "Luftaufnahme des historischen Marktplatzes und der Dächer von Haag am Hausruck",
    "back": "Zurück zu Europe Explorer",
    "story": "Haag am Hausruck blickt auf acht Jahrhunderte Geschichte zurück. Der Name stammt von „hage“, einem Wort für Wald oder Hecke. Der Markt lag an der Grenze zum bayerischen Innviertel; den Zusatz „am Hausruck“ erhielt er 1910, um Verwechslungen mit der Stadt Haag in Niederösterreich zu vermeiden. Der Marktplatz und Brände von 1616, 1873 und 1880 prägten das Ortsbild. Über dem Ort erhebt sich Schloss Starhemberg, dessen steinerner Bau 1230 erstmals erwähnt wird. 1805 richtete Napoleon Bonaparte hier sein Hauptquartier ein. Die Luisenhöhe ist nach Louise Seyrl, einer früheren Schlossherrin, benannt. Durch den Hausruckwald führt der Weg der Sinne; auf dem Höhenzug steht ein 32 Meter hoher Aussichtsturm aus dem Jahr 2005. Haag verbindet mittelalterliches Erbe mit der Landschaft des Hausrucks."
  },
  "en": {
    "locale": "en_AT",
    "region": "Upper Austria",
    "country": "Austria",
    "title": "Haag am Hausruck – a historic market beneath Starhemberg Castle | Europe Explorer",
    "description": "Discover Haag am Hausruck in Upper Austria: its historic market square, Schloss Starhemberg and the forested Luisenhöhe ridge.",
    "kicker": "A historic market on the edge of the Hausruck forest",
    "lead": "Haag am Hausruck brings together a steep historic market square, the story of Schloss Starhemberg and the wooded Luisenhöhe with its lookout tower and trail of the senses.",
    "support": "Use the Europe Explorer map to explore the historic centre, Schloss Starhemberg and the wooded Luisenhöhe ridge.",
    "cta": "Explore Haag am Hausruck on the map",
    "storyTitle": "Between a medieval market and a forest lookout",
    "factLabel": "Did you know?",
    "fact": "The stone structure of Schloss Starhemberg is documented from 1230; Napoleon used the castle as his headquarters in 1805.",
    "imageAlt": "Aerial view of the historic market square and rooftops of Haag am Hausruck",
    "back": "Back to Europe Explorer",
    "story": "Haag am Hausruck has more than eight centuries of recorded history. Its name is linked to “hage”, an old word for woodland or hedge. The market once stood near the border with the Innviertel, then part of Bavaria; “am Hausruck” was added in 1910 to distinguish it from another Haag in Lower Austria. The steep market square and fires in 1616, 1873 and 1880 shaped the town. Above it stands Schloss Starhemberg, whose stone structure is documented from 1230. In 1805 Napoleon Bonaparte used the castle as his headquarters. The Luisenhöhe takes its name from Louise Seyrl, a former castle owner. A trail of the senses winds through the Hausruck forest, and a 32-metre observation tower, built in 2005, rises above the wooded ridge. Haag joins medieval heritage with the Hausruck landscape."
  },
  "es": {
    "locale": "es_AT",
    "region": "Alta Austria",
    "country": "Austria",
    "title": "Haag am Hausruck – mercado histórico, castillo y Luisenhöhe | Europe Explorer",
    "description": "Descubre Haag am Hausruck, en Alta Austria: su plaza histórica, el castillo de Starhemberg y los bosques de Luisenhöhe.",
    "kicker": "Un mercado histórico junto al bosque de Hausruck",
    "lead": "Haag am Hausruck reúne una plaza histórica en pendiente, la historia del castillo de Starhemberg y la colina boscosa de Luisenhöhe, con mirador y sendero sensorial.",
    "support": "Explora el centro histórico, el castillo de Starhemberg y los bosques de Luisenhöhe con el mapa de Europe Explorer.",
    "cta": "Explorar Haag am Hausruck en el mapa",
    "storyTitle": "Entre un mercado medieval y un mirador forestal",
    "factLabel": "¿Sabías que…?",
    "fact": "La construcción de piedra del castillo de Starhemberg está documentada desde 1230; Napoleón estableció allí su cuartel general en 1805.",
    "imageAlt": "Vista aérea de la plaza histórica y los tejados de Haag am Hausruck",
    "back": "Volver a Europe Explorer",
    "story": "Haag am Hausruck cuenta con más de ocho siglos de historia. Su nombre procede de «hage», antigua palabra relacionada con el bosque o el seto. El mercado estaba junto a la frontera del Innviertel, entonces bávaro; «am Hausruck» se adoptó en 1910 para distinguirlo de otro Haag en la Baja Austria. La plaza del mercado y los incendios de 1616, 1873 y 1880 marcaron el pueblo. Sobre él se alza el castillo de Starhemberg, cuya construcción de piedra está documentada desde 1230. En 1805 Napoleón Bonaparte instaló allí su cuartel general. Luisenhöhe debe su nombre a Louise Seyrl, antigua propietaria del castillo. El Camino de los Sentidos atraviesa el bosque de Hausruck, donde se eleva una torre panorámica de madera de 32 metros, construida en 2005. Haag une patrimonio medieval y paisaje forestal."
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Haute-Autriche",
    "country": "Autriche",
    "title": "Haag am Hausruck – bourg historique, château et Luisenhöhe | Europe Explorer",
    "description": "Découvrez Haag am Hausruck en Haute-Autriche : sa place historique, le château de Starhemberg et les forêts de la Luisenhöhe.",
    "kicker": "Un bourg historique aux portes de la forêt du Hausruck",
    "lead": "Haag am Hausruck associe une place historique en pente, l’histoire du château de Starhemberg et la colline boisée de la Luisenhöhe, avec sa tour panoramique et son sentier des sens.",
    "support": "La carte Europe Explorer vous guide dans le centre historique, vers le château de Starhemberg et les bois de la Luisenhöhe.",
    "cta": "Explorer Haag am Hausruck sur la carte",
    "storyTitle": "Entre marché médiéval et belvédère forestier",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le château de Starhemberg est attesté sous forme de construction en pierre dès 1230 ; Napoléon y établit son quartier général en 1805.",
    "imageAlt": "Vue aérienne de la place historique et des toits de Haag am Hausruck",
    "back": "Retour à Europe Explorer",
    "story": "Haag am Hausruck possède plus de huit siècles d’histoire. Son nom vient de l’ancien terme « hage », associé au bois ou à la haie. Le bourg se trouvait près de la frontière de l’Innviertel, alors bavarois ; « am Hausruck » fut adopté en 1910 pour le distinguer d’un autre Haag en Basse-Autriche. La place du marché, en forte pente, et les incendies de 1616, 1873 et 1880 ont façonné le village. Le château de Starhemberg domine les toits ; son édifice en pierre est attesté dès 1230. En 1805, Napoléon Bonaparte y établit son quartier général. La Luisenhöhe doit son nom à Louise Seyrl, ancienne propriétaire du château. Le sentier des sens traverse la forêt du Hausruck, où se dresse une tour panoramique en bois de 32 mètres, construite en 2005. Haag unit héritage médiéval et paysages forestiers."
  },
  "it": {
    "locale": "it_AT",
    "region": "Alta Austria",
    "country": "Austria",
    "title": "Haag am Hausruck – borgo storico, castello e Luisenhöhe | Europe Explorer",
    "description": "Scopri Haag am Hausruck, in Alta Austria: la piazza storica, il castello di Starhemberg e i boschi della Luisenhöhe.",
    "kicker": "Un borgo storico ai margini del bosco dell’Hausruck",
    "lead": "Haag am Hausruck unisce una piazza storica in forte pendenza, la storia del castello di Starhemberg e la collina boscosa della Luisenhöhe, con torre panoramica e Sentiero dei Sensi.",
    "support": "Con la mappa di Europe Explorer puoi esplorare il centro storico, il castello di Starhemberg e i boschi della Luisenhöhe.",
    "cta": "Esplora Haag am Hausruck sulla mappa",
    "storyTitle": "Tra mercato medievale e belvedere nel bosco",
    "factLabel": "Lo sapevi?",
    "fact": "La struttura in pietra del castello di Starhemberg è documentata dal 1230; nel 1805 Napoleone vi stabilì il quartier generale.",
    "imageAlt": "Veduta aerea della piazza storica e dei tetti di Haag am Hausruck",
    "back": "Torna a Europe Explorer",
    "story": "Haag am Hausruck vanta oltre otto secoli di storia. Il nome deriva dall’antico termine “hage”, legato al bosco o alla siepe. Il borgo sorgeva vicino al confine dell’Innviertel, allora bavarese; “am Hausruck” fu adottato nel 1910 per distinguerlo da un’altra Haag nella Bassa Austria. La ripida piazza del mercato e gli incendi del 1616, 1873 e 1880 ne hanno segnato l’aspetto. Sopra il paese si erge il castello di Starhemberg, documentato in pietra dal 1230. Nel 1805 Napoleone Bonaparte vi stabilì il quartier generale. La Luisenhöhe prende il nome da Louise Seyrl, antica proprietaria del castello. Il Sentiero dei Sensi attraversa il bosco dell’Hausruck, dove sorge una torre panoramica in legno alta 32 metri, costruita nel 2005. Haag unisce memoria medievale e paesaggio boschivo."
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Opper-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Haag am Hausruck – historische markt, kasteel en Luisenhöhe | Europe Explorer",
    "description": "Ontdek Haag am Hausruck in Opper-Oostenrijk: het historische marktplein, Schloss Starhemberg en de bosrijke Luisenhöhe.",
    "kicker": "Een historische markt aan de rand van het Hausruckwald",
    "lead": "Haag am Hausruck verenigt een steil historisch marktplein, het verhaal van Schloss Starhemberg en de beboste Luisenhöhe met uitkijktoren en zintuigenpad.",
    "support": "Verken het historische centrum, Schloss Starhemberg en de bossen van de Luisenhöhe met de Europe Explorer-kaart.",
    "cta": "Ontdek Haag am Hausruck op de kaart",
    "storyTitle": "Tussen middeleeuwse markt en uitzicht boven het bos",
    "factLabel": "Wist je dat?",
    "fact": "De stenen bouw van Schloss Starhemberg wordt al in 1230 vermeld; Napoleon gebruikte het kasteel in 1805 als hoofdkwartier.",
    "imageAlt": "Luchtfoto van het historische marktplein en de daken van Haag am Hausruck",
    "back": "Terug naar Europe Explorer",
    "story": "Haag am Hausruck heeft meer dan acht eeuwen geschiedenis. De plaatsnaam is verwant aan ‘hage’, een oud woord voor bos of haag. De markt lag vroeger bij de grens met het toen Beierse Innviertel; ‘am Hausruck’ werd in 1910 toegevoegd om verwarring met een andere plaats Haag in Neder-Oostenrijk te voorkomen. Het steile marktplein en branden in 1616, 1873 en 1880 bepaalden het dorpsbeeld. Boven het dorp ligt Schloss Starhemberg, waarvan het stenen gebouw vanaf 1230 wordt vermeld. In 1805 gebruikte Napoleon Bonaparte het kasteel als hoofdkwartier. De Luisenhöhe is genoemd naar Louise Seyrl, een vroegere kasteeleigenares. Het Bospad van de Zintuigen voert door het Hausruckwald; op de heuvelrug staat een 32 meter hoge uitkijktoren uit 2005. Haag verbindt middeleeuws erfgoed met bosrijke natuur."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

function breadcrumbHtml(lang) {
  const t = LANGS[lang]
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Haag am Hausruck</span></nav>'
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
      name: 'Haag am Hausruck',
      alternateName: ['Schönau', 'Schallerbach'],
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region, containedInPlace: { '@type': 'Country', name: t.country } },
      geo: { '@type': 'GeoCoordinates', latitude: 48.18445, longitude: 13.63956 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Haag am Hausruck', item: canonical }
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
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '">',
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Haag am Hausruck</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="960" height="640" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
