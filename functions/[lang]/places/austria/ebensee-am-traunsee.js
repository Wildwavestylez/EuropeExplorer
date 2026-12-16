import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/ebensee-am-traunsee'
const DESTINATION_ID = 'at-ebensee-am-traunsee'
const CENTER = { lat: '47.8122', lon: '13.77392', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Ebensee_am_Traunsee.jpg/960px-Ebensee_am_Traunsee.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Ebensee_am_Traunsee.jpg",
  "author": "Tourismusbüro Ebensee",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "width": 960,
  "height": 640
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Ebensee am Traunsee – solná historie pod vrcholem Feuerkogel | Europe Explorer",
    "description": "Objevte Ebensee am Traunsee: místo zrozené ze solného průmyslu, s historickou solnou stezkou, jižním břehem Traunsee a horskou krajinou Feuerkogelu.",
    "kicker": "Město, které vyrostlo díky soli mezi jezerem a horami",
    "lead": "Na jižním konci Traunsee se pod strmými svahy Höllengebirge rozkládá Ebensee. Jeho příběh utvářela solanka přiváděná z Hallstattu, průmyslová minulost i krajina pěti jezer.",
    "support": "Prozkoumejte historické centrum, jižní břeh Traunsee a horské okolí Ebensee na mapě Europe Exploreru.",
    "cta": "Prozkoumat Ebensee na mapě",
    "storyTitle": "Od solanky k městu u pěti jezer",
    "factLabel": "Věděli jste?",
    "fact": "Solankové potrubí z Hallstattu do Ebensee se stavělo v letech 1597–1604 a patří k nejstarším dálkovým potrubním systémům na světě.",
    "imageAlt": "Pohled na Ebensee am Traunsee, jižní břeh jezera a okolní alpské vrcholy",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Ebensee leží na jižním břehu Traunsee, sevřené Höllengebirge a předhůřím Totes Gebirge. První písemná zmínka o osadě pochází z roku 1447, její skutečný rozvoj však začal se solí. V letech 1597 až 1604 vzniklo dřevěné potrubí, které přivádělo solanku z hallstattských dolů přes horskou krajinu až k nové solnici. Solnice byla založena roku 1604 a výroba soli začala v roce 1607; právě tehdy se zrodilo dnešní Ebensee. Dřevěné kmeny potrubí, známého jako Soleleitung či Strähn, připomínají technické umění své doby. Později město formovaly chemický průmysl, železnice a lanovka na Feuerkogel, otevřená roku 1927. Krajinu dnes charakterizují Traunsee, jezera Langbathseen a Offensee, horské stezky i památná místa připomínající oběti nacistického tábora Ebensee."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Ebensee am Traunsee – Salzgeschichte am Fuß des Feuerkogels | Europe Explorer",
    "description": "Entdecken Sie Ebensee am Traunsee: den Ort der Salinenindustrie, die historische Soleleitung, das Südufer des Traunsees und die Bergwelt des Feuerkogels.",
    "kicker": "Eine Stadt, die Salz zwischen See und Bergen geprägt hat",
    "lead": "Am Südende des Traunsees liegt Ebensee unter den steilen Hängen des Höllengebirges. Sole aus Hallstatt, Industriegeschichte und eine Landschaft mit fünf Seen prägen den Ort.",
    "support": "Entdecken Sie den historischen Ortskern, das Südufer des Traunsees und die Berglandschaft von Ebensee auf der Europe-Explorer-Karte.",
    "cta": "Ebensee auf der Karte entdecken",
    "storyTitle": "Von der Sole zur Stadt der fünf Seen",
    "factLabel": "Schon gewusst?",
    "fact": "Die Soleleitung von Hallstatt nach Ebensee wurde 1597 bis 1604 gebaut und zählt zu den ältesten Fernleitungsanlagen der Welt.",
    "imageAlt": "Blick auf Ebensee am Traunsee, das Südufer des Sees und die umliegenden Alpenberge",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "Ebensee liegt am Südufer des Traunsees, eingerahmt vom Höllengebirge und den Ausläufern des Toten Gebirges. Erstmals urkundlich erwähnt wurde der Ort 1447; seine Entwicklung begann jedoch mit der Salzgewinnung. Zwischen 1597 und 1604 entstand eine hölzerne Soleleitung, die Salzlake aus den Bergwerken von Hallstatt über die Berge zur neuen Saline brachte. Die Saline wurde 1604 gegründet, die Salzproduktion begann 1607 – dieses Jahr gilt als Geburtsstunde des heutigen Ebensee. Später prägten chemische Industrie, Eisenbahn und die 1927 eröffnete Feuerkogel-Seilbahn den Ort. Heute bestimmen Traunsee, Langbathseen und Offensee, alpine Wege und die Gedenkstätte des ehemaligen NS-Lagers das Bild einer Gemeinde, in der Natur, Arbeit und Erinnerung eng verbunden sind."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Ebensee am Traunsee – salt heritage beneath the Feuerkogel | Europe Explorer",
    "description": "Discover Ebensee am Traunsee: a town shaped by salt production, the historic brine pipeline, Lake Traunsee’s southern shore and the Feuerkogel mountains.",
    "kicker": "A town shaped by salt between lake and mountains",
    "lead": "At the southern end of Lake Traunsee, Ebensee lies beneath the steep Höllengebirge range. Its story was shaped by brine from Hallstatt, industrial history and a landscape of five lakes.",
    "support": "Explore the historic centre, the southern shore of Lake Traunsee and Ebensee’s mountain setting on the Europe Explorer map.",
    "cta": "Explore Ebensee on the map",
    "storyTitle": "From brine works to a town of five lakes",
    "factLabel": "Did you know?",
    "fact": "The brine pipeline from Hallstatt to Ebensee was built between 1597 and 1604 and is among the world’s oldest long-distance pipeline systems.",
    "imageAlt": "View across Ebensee am Traunsee, the southern lakeshore and the surrounding Alpine peaks",
    "back": "Back to the Upper Austria guide",
    "story": "Ebensee stands on the southern shore of Lake Traunsee, framed by the Höllengebirge and the foothills of the Totes Gebirge. The settlement was first recorded in 1447, but its growth began with salt. Between 1597 and 1604, builders laid a wooden pipeline carrying brine from the Hallstatt mines across the mountains to a new salt works. The Ebensee saltworks was founded in 1604 and production began in 1607, a date regarded as the town’s beginning. Chemical industry and the railway later shaped local life, followed by the Feuerkogel cableway, opened in 1927. Today the setting brings together Traunsee, the Langbath lakes and Offensee, mountain paths and places of remembrance at the former Nazi camp."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Ebensee am Traunsee – historia de la sal al pie del Feuerkogel | Europe Explorer",
    "description": "Descubre Ebensee am Traunsee: una localidad marcada por la producción de sal, la antigua conducción de salmuera, la orilla sur del Traunsee y las montañas del Feuerkogel.",
    "kicker": "Una localidad forjada por la sal entre el lago y la montaña",
    "lead": "En el extremo sur del Traunsee, Ebensee se extiende bajo las laderas escarpadas del Höllengebirge. La salmuera de Hallstatt, la industria y un paisaje de cinco lagos definieron su historia.",
    "support": "Explora el centro histórico, la orilla sur del Traunsee y las montañas de Ebensee en el mapa de Europe Explorer.",
    "cta": "Explorar Ebensee en el mapa",
    "storyTitle": "De la salmuera a la localidad de los cinco lagos",
    "factLabel": "¿Sabías que…?",
    "fact": "La conducción de salmuera entre Hallstatt y Ebensee se construyó entre 1597 y 1604 y figura entre las canalizaciones de larga distancia más antiguas del mundo.",
    "imageAlt": "Vista de Ebensee am Traunsee, la orilla sur del lago y las cumbres alpinas del entorno",
    "back": "Volver a la guía de Alta Austria",
    "story": "Ebensee se encuentra en la orilla sur del Traunsee, entre el macizo del Höllengebirge y las estribaciones del Totes Gebirge. La primera mención escrita del lugar data de 1447, pero su desarrollo comenzó con la sal. Entre 1597 y 1604 se construyó una conducción de madera que llevaba salmuera desde las minas de Hallstatt, atravesando las montañas, hasta una nueva salina. La fábrica se fundó en 1604 y la producción comenzó en 1607; esa fecha se considera el nacimiento del Ebensee actual. Más tarde, la industria química y el ferrocarril transformaron la localidad; en 1927 se inauguró el teleférico del Feuerkogel. Hoy el paisaje reúne el Traunsee, los lagos Langbath y Offensee, senderos alpinos y lugares de memoria del antiguo campo nazi."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Ebensee am Traunsee – l’histoire du sel au pied du Feuerkogel | Europe Explorer",
    "description": "Découvrez Ebensee am Traunsee : une ville façonnée par l’industrie du sel, l’ancienne conduite de saumure, la rive sud du Traunsee et les montagnes du Feuerkogel.",
    "kicker": "Une ville façonnée par le sel entre lac et montagnes",
    "lead": "À l’extrémité sud du Traunsee, Ebensee s’étend au pied des pentes abruptes du Höllengebirge. La saumure venue de Hallstatt, l’industrie et cinq lacs ont marqué son histoire.",
    "support": "Explorez le centre historique, la rive sud du Traunsee et les montagnes d’Ebensee sur la carte Europe Explorer.",
    "cta": "Explorer Ebensee sur la carte",
    "storyTitle": "De la saumure à la ville des cinq lacs",
    "factLabel": "Le saviez-vous ?",
    "fact": "La conduite de saumure reliant Hallstatt à Ebensee fut construite de 1597 à 1604 ; elle compte parmi les plus anciens réseaux de transport par canalisation à longue distance.",
    "imageAlt": "Vue sur Ebensee am Traunsee, la rive sud du lac et les sommets alpins environnants",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Ebensee se trouve sur la rive sud du Traunsee, entre le massif du Höllengebirge et les premiers reliefs du Totes Gebirge. Le lieu est mentionné pour la première fois en 1447, mais son essor est lié au sel. De 1597 à 1604, une conduite en bois fut aménagée pour acheminer la saumure des mines de Hallstatt, à travers les montagnes, jusqu’à une nouvelle saline. Celle-ci fut fondée en 1604 et la production de sel commença en 1607, date considérée comme la naissance de l’Ebensee actuel. L’industrie chimique et le chemin de fer ont ensuite transformé la commune ; le téléphérique du Feuerkogel fut inauguré en 1927. Aujourd’hui, le paysage associe le Traunsee, les lacs Langbath et Offensee, les sentiers alpins et le lieu de mémoire de l’ancien camp nazi."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Ebensee am Traunsee – la storia del sale ai piedi del Feuerkogel | Europe Explorer",
    "description": "Scopri Ebensee am Traunsee: il paese nato dall’industria del sale, la storica condotta della salamoia, la riva meridionale del Traunsee e i monti del Feuerkogel.",
    "kicker": "Un paese plasmato dal sale tra lago e montagne",
    "lead": "All’estremità meridionale del Traunsee, Ebensee sorge ai piedi dei ripidi pendii dell’Höllengebirge. La salamoia di Hallstatt, la storia industriale e cinque laghi ne hanno segnato il carattere.",
    "support": "Esplora il centro storico, la riva meridionale del Traunsee e le montagne di Ebensee sulla mappa di Europe Explorer.",
    "cta": "Esplora Ebensee sulla mappa",
    "storyTitle": "Dalla salamoia al paese dei cinque laghi",
    "factLabel": "Lo sapevi?",
    "fact": "La condotta della salamoia da Hallstatt a Ebensee fu costruita tra il 1597 e il 1604 ed è tra i più antichi sistemi di trasporto a lunga distanza tramite tubazioni.",
    "imageAlt": "Veduta di Ebensee am Traunsee, della riva meridionale del lago e delle cime alpine circostanti",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Ebensee si trova sulla riva meridionale del Traunsee, tra il massiccio dell’Höllengebirge e le pendici del Totes Gebirge. La prima menzione scritta risale al 1447, ma lo sviluppo del paese iniziò con il sale. Tra il 1597 e il 1604 fu costruita una condotta di legno che portava la salamoia dalle miniere di Hallstatt, attraversando le montagne, fino a una nuova salina. La salina nacque nel 1604 e la produzione di sale iniziò nel 1607: una data considerata l’origine dell’Ebensee odierna. In seguito l’industria chimica e la ferrovia trasformarono la località; nel 1927 fu inaugurata la funivia del Feuerkogel. Oggi il paesaggio comprende il Traunsee, i laghi Langbath e Offensee, sentieri alpini e i luoghi della memoria dell’ex campo nazista. Ebensee unisce natura, lavoro e memoria."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Ebensee am Traunsee – zoutgeschiedenis aan de voet van de Feuerkogel | Europe Explorer",
    "description": "Ontdek Ebensee am Traunsee: een plaats gevormd door zoutwinning, de historische pekelleiding, de zuidelijke oever van de Traunsee en het berglandschap van de Feuerkogel.",
    "kicker": "Een plaats gevormd door zout tussen meer en bergen",
    "lead": "Aan het zuidelijke uiteinde van de Traunsee ligt Ebensee onder de steile hellingen van het Höllengebirge. Pekel uit Hallstatt, industriegeschiedenis en een landschap met vijf meren bepaalden de ontwikkeling.",
    "support": "Verken het historische centrum, de zuidelijke oever van de Traunsee en de bergen rond Ebensee op de Europe Explorer-kaart.",
    "cta": "Ontdek Ebensee op de kaart",
    "storyTitle": "Van pekelwinning naar een plaats van vijf meren",
    "factLabel": "Wist je dat?",
    "fact": "De pekelleiding van Hallstatt naar Ebensee werd tussen 1597 en 1604 aangelegd en behoort tot de oudste langeafstandspijpleidingen ter wereld.",
    "imageAlt": "Uitzicht op Ebensee am Traunsee, de zuidelijke oever van het meer en de omliggende Alpentoppen",
    "back": "Terug naar de gids van Opper-Oostenrijk",
    "story": "Ebensee ligt aan de zuidelijke oever van de Traunsee, ingeklemd tussen het Höllengebirge en de uitlopers van het Totes Gebirge. De plaats wordt voor het eerst schriftelijk vermeld in 1447, maar de groei begon met zout. Tussen 1597 en 1604 werd een houten leiding aangelegd die pekel uit de mijnen van Hallstatt door de bergen naar een nieuwe zoutziederij voerde. De zoutziederij werd in 1604 gesticht en de zoutproductie begon in 1607; dat jaar geldt als het begin van het huidige Ebensee. Later veranderden de chemische industrie en de spoorweg het dorp; in 1927 werd de kabelbaan naar de Feuerkogel geopend. Tegenwoordig bepalen de Traunsee, de Langbathmeren en de Offensee, bergpaden en de herdenkingsplaats van het voormalige nazikamp het landschap."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon,
    zoom: CENTER.zoom, lang
  }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) {
    return new Response('Not found', {
      status: 404,
      headers: { 'content-type': 'text/plain; charset=utf-8' }
    })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow">' +
    '<a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a>' +
    '<span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a>' +
    '<span aria-hidden="true">›</span><span aria-current="page">Ebensee am Traunsee</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Ebensee am Traunsee',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 47.711186, longitude: 13.623425 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Ebensee am Traunsee', item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = '<!doctype html><html lang="' + lang + '"><head>' +
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">' +
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates +
    '<meta name="robots" content="index,follow,max-image-preview:large">' +
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '"><meta property="og:image:type" content="image/jpeg">' +
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">' +
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>' +
    '<style>' +
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);' +
    ':root{font-family:"DM Sans",sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}' +
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px "DM Mono",monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}' +
    '.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px "DM Mono",monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}' +
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}' +
    '</style></head><body><div class="shell">' +
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>' +
    '<main><section class="hero">' + breadcrumb + '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>Ebensee am Traunsee</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>' +
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="960" height="640" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>' +
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>' +
    discovery + '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'

  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
