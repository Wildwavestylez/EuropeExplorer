import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/geopark-karnische-alpen'
const DESTINATION_ID = 'at-geopark-karnische-alpen'
const CENTER = { lat: '46.662504', lon: '13.079027', zoom: '9' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/4/46/Zollnersee.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Zollnersee.jpg',
  author: 'GeKo15 (Gerald Köstl)',
  license: 'CC BY-SA 3.0 AT',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/at/deed.en',
  width: 4484,
  height: 3000
}
const COUNTRY = {
  cs: 'Rakousko', de: 'Österreich', en: 'Austria',
  es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk'
}
const LANGS = {
  cs: {
    locale: 'cs_AT',
    title: 'Geopark Karnské Alpy – 500 milionů let příběhů v kameni | Europe Explorer',
    description: 'Objevte Geopark Karnské Alpy v Korutanech: geologické stezky, fosilie staré stovky milionů let, soutěsky, horská jezera a návštěvnické centrum v Dellachu.',
    h1: 'Geopark Karnské Alpy',
    kicker: 'Krajina, v níž je čitelná hluboká minulost Země',
    lead: 'Na jihu Korutan, podél italské hranice, se horská krajina mění v otevřenou geologickou kroniku. Vápencové stěny, jezera, soutěsky i fosilie vyprávějí příběh starý stovky milionů let.',
    support: 'Prozkoumejte na mapě Europe Exploreru polohu geoparku, jeho geologická místa i údolí mezi Karnskými a Gailtalskými Alpami.',
    cta: 'Prozkoumat geopark na mapě',
    storyTitle: 'Otevřená učebnice geologie mezi Gailtalem a italskou hranicí',
    story: 'Geopark Karnské Alpy leží na jihozápadě Korutan při hranici s Itálií. Jeho území o rozloze přibližně 827 km² zahrnuje osm obcí a horské skupiny Karnských a Gailtalských Alp i jižní část Lienzských Dolomit. Zdejší horniny uchovávají mimořádně souvislé doklady prvohorního vývoje; některé fosilie a vrstvy připomínají život před téměř 500 miliony let. Geologickou stavbu vysvětlují také výrazné tektonické linie, zejména periadriatická linie a Gailtalské poruchové pásmo. Návštěvníci mohou poznávat přibližně osmdesát geotopů a osm tematických tras, od skalních soutěsek po horská jezera a zkamenělý les u Laasu. Výchozím bodem je návštěvnické centrum v Dellachu im Gailtal, kde sbírky hornin a fosilií doplňují výstavy, filmy a interaktivní stanoviště. Geopark tak propojuje pěší objevování krajiny s vědeckým příběhem Alp.',
    factLabel: 'Věděli jste?',
    fact: 'V geotopu u Laasu se nacházejí zkamenělé kmeny stromů staré přibližně 280 milionů let.',
    imageAlt: 'Horské jezero Zollnersee obklopené alpskými loukami a vrcholy Karnských Alp.',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_AT',
    title: 'Geopark Karnische Alpen – 500 Millionen Jahre Erdgeschichte | Europe Explorer',
    description: 'Entdecken Sie den Geopark Karnische Alpen in Kärnten: Geotrails, uralte Fossilien, Schluchten, Bergseen und das Besucherzentrum in Dellach im Gailtal.',
    h1: 'Geopark Karnische Alpen',
    kicker: 'Eine Landschaft als offenes Archiv der Erdgeschichte',
    lead: 'Im Süden Kärntens, entlang der italienischen Grenze, wird die Bergwelt zu einem geologischen Geschichtsbuch. Felswände, Seen, Schluchten und Fossilien erzählen von einer Vergangenheit, die Hunderte Millionen Jahre zurückreicht.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte die Lage des Geoparks, seine Geotope und die Täler zwischen Karnischen und Gailtaler Alpen.',
    cta: 'Geopark auf der Karte entdecken',
    storyTitle: 'Ein geologisches Freiluftmuseum zwischen Gailtal und Italien',
    story: 'Der Geopark Karnische Alpen liegt im Südwesten Kärntens an der Grenze zu Italien. Sein rund 827 Quadratkilometer großes Gebiet umfasst acht Gemeinden sowie die Karnischen und Gailtaler Alpen und die südlichen Lienzer Dolomiten. Die Gesteine bewahren außergewöhnlich aussagekräftige Zeugnisse des Erdaltertums; manche Fossilien und Schichten erzählen vom Leben vor fast 500 Millionen Jahren. Auch große tektonische Strukturen prägen die Region, darunter die Periadriatische Naht und die Gailtal-Störung. Rund 80 Geotope und acht Geotrails machen diese Erdgeschichte vor Ort erlebbar – an Felsklammen, Bergseen und beim versteinerten Wald von Laas. Ausgangspunkt ist das Geoparkzentrum in Dellach im Gailtal. Seine Gesteins- und Fossiliensammlung wird durch Ausstellungen, Filme und interaktive Stationen ergänzt. So verbindet der Geopark Wandererlebnisse mit wissenschaftlichen Einblicken in die Entstehung der Alpen.',
    factLabel: 'Schon gewusst?',
    fact: 'Beim Geotop in Laas sind versteinerte Baumstämme erhalten, deren Alter auf etwa 280 Millionen Jahre geschätzt wird.',
    imageAlt: 'Der Bergsee Zollnersee, umgeben von alpinen Wiesen und Gipfeln der Karnischen Alpen.',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_AT',
    title: 'Carnic Alps Geopark – 500 million years of Earth history | Europe Explorer',
    description: 'Explore the Carnic Alps Geopark in Carinthia: geological trails, ancient fossils, gorges, mountain lakes and the visitor centre in Dellach.',
    h1: 'Carnic Alps Geopark',
    kicker: 'A mountain landscape that preserves deep time',
    lead: 'In southern Carinthia, beside the Italian border, the mountains read like an open geological archive. Rock walls, lakes, gorges and fossils reveal a story stretching back hundreds of millions of years.',
    support: 'Use the Europe Explorer map to explore the geopark, its geological sites and the valleys between the Carnic and Gailtal Alps.',
    cta: 'Explore the geopark on the map',
    storyTitle: 'An open-air geology museum between the Gail Valley and Italy',
    story: 'The Carnic Alps Geopark lies in south-western Carinthia along the Italian border. Its area of about 827 square kilometres includes eight municipalities, the Carnic and Gailtal Alps, and the southern part of the Lienz Dolomites. The rocks preserve unusually rich evidence of the Palaeozoic world; fossils and strata tell of life almost 500 million years ago. Major tectonic features also shape the region, notably the Periadriatic Lineament and the Gailtal Fault. Around 80 geotopes and eight themed trails make this geological record tangible, leading visitors to gorges, mountain lakes and the petrified forest near Laas. The visitor centre in Dellach im Gailtal is a useful starting point. Its collection of rocks and fossils is complemented by exhibitions, films and interactive displays. The geopark brings outdoor discovery together with a deeper understanding of how the Alps took shape.',
    factLabel: 'Did you know?',
    fact: 'The petrified tree trunks at the Laas geosite are estimated to be around 280 million years old.',
    imageAlt: 'Zollnersee mountain lake surrounded by alpine meadows and peaks of the Carnic Alps.',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_AT',
    title: 'Geoparque de los Alpes Cárnicos – 500 millones de años de historia | Europe Explorer',
    description: 'Descubre el Geoparque de los Alpes Cárnicos, en Carintia: rutas geológicas, fósiles antiguos, gargantas, lagos alpinos y el centro de visitantes de Dellach.',
    h1: 'Geoparque de los Alpes Cárnicos',
    kicker: 'Una cordillera que conserva la memoria profunda de la Tierra',
    lead: 'En el sur de Carintia, junto a la frontera italiana, las montañas forman un archivo geológico al aire libre. Paredes rocosas, lagos, gargantas y fósiles cuentan una historia de cientos de millones de años.',
    support: 'Explora en el mapa de Europe Explorer el geoparque, sus lugares geológicos y los valles entre los Alpes Cárnicos y los Alpes del Gailtal.',
    cta: 'Explorar el geoparque en el mapa',
    storyTitle: 'Un museo geológico al aire libre entre el valle del Gail e Italia',
    story: 'El Geoparque de los Alpes Cárnicos se encuentra en el suroeste de Carintia, junto a la frontera con Italia. Su territorio, de unos 827 kilómetros cuadrados, reúne ocho municipios, los Alpes Cárnicos y del Gailtal y la parte meridional de los Dolomitas de Lienz. Las rocas conservan testimonios excepcionales del Paleozoico: algunos fósiles y estratos hablan de formas de vida de hace casi 500 millones de años. La estructura geológica también está marcada por grandes fracturas tectónicas, como la línea Periadriática y la falla del Gailtal. Cerca de 80 geotopos y ocho rutas temáticas permiten descubrir este patrimonio sobre el terreno, desde gargantas y lagos de montaña hasta el bosque petrificado de Laas. El centro de visitantes de Dellach im Gailtal sirve como punto de partida; su colección de rocas y fósiles se completa con exposiciones, películas y estaciones interactivas. El geoparque une así la exploración a pie con una lectura científica del paisaje alpino.',
    factLabel: '¿Sabías que…?',
    fact: 'Los troncos petrificados del geositio de Laas tienen una antigüedad estimada de unos 280 millones de años.',
    imageAlt: 'El lago alpino Zollnersee rodeado de praderas y cumbres de los Alpes Cárnicos.',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_AT',
    title: 'Géoparc des Alpes carniques – 500 millions d’années d’histoire | Europe Explorer',
    description: 'Découvrez le Géoparc des Alpes carniques en Carinthie : sentiers géologiques, fossiles anciens, gorges, lacs alpins et centre des visiteurs de Dellach.',
    h1: 'Géoparc des Alpes carniques',
    kicker: 'Une montagne qui raconte le temps profond de la Terre',
    lead: 'Dans le sud de la Carinthie, près de la frontière italienne, les montagnes forment une archive géologique à ciel ouvert. Roches, lacs, gorges et fossiles racontent une histoire vieille de centaines de millions d’années.',
    support: 'Explorez sur la carte Europe Explorer le géoparc, ses sites géologiques et les vallées entre les Alpes carniques et les Alpes de la Gail.',
    cta: 'Explorer le géoparc sur la carte',
    storyTitle: 'Un musée géologique à ciel ouvert entre la vallée de la Gail et l’Italie',
    story: 'Le Géoparc des Alpes carniques se situe dans le sud-ouest de la Carinthie, le long de la frontière italienne. Son territoire d’environ 827 km² comprend huit communes, les Alpes carniques et les Alpes de la Gail, ainsi que le sud des Dolomites de Lienz. Les roches conservent des témoignages particulièrement riches du Paléozoïque ; certains fossiles et certaines couches racontent la vie d’il y a près de 500 millions d’années. La région est également marquée par de grandes structures tectoniques, notamment la ligne périadriatique et la faille de la Gail. Environ 80 géotopes et huit itinéraires thématiques permettent de découvrir cette histoire sur le terrain, entre gorges, lacs de montagne et forêt pétrifiée de Laas. Le centre des visiteurs de Dellach im Gailtal constitue un bon point de départ. Sa collection de roches et de fossiles est complétée par des expositions, des films et des dispositifs interactifs. Le géoparc associe ainsi la randonnée à une meilleure compréhension de la formation des Alpes.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Les troncs pétrifiés du géosite de Laas auraient environ 280 millions d’années.',
    imageAlt: 'Le lac de montagne Zollnersee, entouré de prairies alpines et de sommets des Alpes carniques.',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_AT',
    title: 'Geoparco delle Alpi Carniche – 500 milioni di anni di storia | Europe Explorer',
    description: 'Scopri il Geoparco delle Alpi Carniche in Carinzia: sentieri geologici, fossili antichi, gole, laghi alpini e il centro visitatori di Dellach.',
    h1: 'Geoparco delle Alpi Carniche',
    kicker: 'Una montagna che conserva la memoria profonda della Terra',
    lead: 'Nella Carinzia meridionale, lungo il confine italiano, le montagne diventano un archivio geologico a cielo aperto. Pareti rocciose, laghi, gole e fossili raccontano una storia lunga centinaia di milioni di anni.',
    support: 'Esplora sulla mappa di Europe Explorer il geoparco, i suoi siti geologici e le valli tra le Alpi Carniche e le Alpi della Gail.',
    cta: 'Esplora il geoparco sulla mappa',
    storyTitle: 'Un museo geologico all’aperto tra la valle della Gail e l’Italia',
    story: 'Il Geoparco delle Alpi Carniche si trova nella Carinzia sud-occidentale, lungo il confine con l’Italia. Il suo territorio, esteso per circa 827 km², comprende otto comuni, le Alpi Carniche e della Gail e la parte meridionale delle Dolomiti di Lienz. Le rocce conservano testimonianze particolarmente ricche del Paleozoico: fossili e strati raccontano forme di vita di quasi 500 milioni di anni fa. La struttura geologica è segnata anche da grandi linee tettoniche, tra cui la Linea Periadriatica e la faglia della Gail. Circa 80 geotopi e otto itinerari tematici permettono di scoprire questa storia sul territorio, tra gole, laghi alpini e la foresta pietrificata di Laas. Il centro visitatori di Dellach im Gailtal è un punto di partenza ideale. La sua raccolta di rocce e fossili è arricchita da mostre, film e postazioni interattive. Il geoparco unisce così l’esperienza all’aperto alla comprensione scientifica della formazione delle Alpi.',
    factLabel: 'Lo sapevi?',
    fact: 'I tronchi pietrificati del geosito di Laas hanno un’età stimata di circa 280 milioni di anni.',
    imageAlt: 'Il lago alpino Zollnersee circondato da prati e cime delle Alpi Carniche.',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_AT',
    title: 'Geopark Karnische Alpen – 500 miljoen jaar aardgeschiedenis | Europe Explorer',
    description: 'Ontdek de Geopark Karnische Alpen in Karinthië: geologische routes, oeroude fossielen, kloven, bergmeren en het bezoekerscentrum in Dellach.',
    h1: 'Geopark Karnische Alpen',
    kicker: 'Een berglandschap als open archief van de aarde',
    lead: 'In Zuid-Karinthië, langs de Italiaanse grens, vormen de bergen een open geologisch geschiedenisboek. Rotswanden, meren, kloven en fossielen vertellen een verhaal dat honderden miljoenen jaren teruggaat.',
    support: 'Ontdek op de Europe Explorer-kaart het geopark, de geologische locaties en de dalen tussen de Karnische en Gailtaler Alpen.',
    cta: 'Ontdek het geopark op de kaart',
    storyTitle: 'Een geologisch openluchtmuseum tussen het Gailtal en Italië',
    story: 'De Geopark Karnische Alpen ligt in het zuidwesten van Karinthië, langs de grens met Italië. Het gebied beslaat ongeveer 827 km² en omvat acht gemeenten, de Karnische en Gailtaler Alpen en het zuidelijke deel van de Lienzer Dolomieten. De gesteenten bewaren uitzonderlijk rijke sporen uit het Paleozoïcum; fossielen en aardlagen vertellen over leven van bijna 500 miljoen jaar geleden. Ook grote tektonische structuren bepalen het landschap, waaronder de Periadriatische Naad en de Gailtalbreuk. Ongeveer 80 geotopen en acht themaroutes maken deze geschiedenis ter plaatse zichtbaar, van kloven en bergmeren tot het versteende woud bij Laas. Het bezoekerscentrum in Dellach im Gailtal is een goed vertrekpunt. De verzameling gesteenten en fossielen wordt aangevuld met tentoonstellingen, films en interactieve presentaties. Zo verbindt het geopark wandelen in de natuur met inzicht in het ontstaan van de Alpen.',
    factLabel: 'Wist je dat?',
    fact: 'De versteende boomstammen bij de geotoop van Laas zijn naar schatting ongeveer 280 miljoen jaar oud.',
    imageAlt: 'Het bergmeer Zollnersee, omringd door alpenweiden en toppen van de Karnische Alpen.',
    back: 'Terug naar Europe Explorer'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(LANGS[lang].h1) + '</span></nav>'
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
      name: 'Geopark Karnische Alpen',
      alternateName: ['Carnic Alps Geopark', 'Geoparco delle Alpi Carniche', 'Geopark des Alpes carniques'],
      containedInPlace: { '@type': 'Country', name: COUNTRY[lang] },
      geo: { '@type': 'GeoCoordinates', latitude: 46.662504, longitude: 13.079027 },
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      sameAs: [
        'https://www.geopark-karnische-alpen.at/UEberblick.907.0.html',
        'https://www.geopark-karnische-alpen.at/Geotope.2702.0.html',
        'https://www.geopark-karnische-alpen.at/Geoparkzentrum.998.0.html',
        'https://www.geopark-karnische-alpen.at/Anreise.943.0.html',
        'https://www.geoparcoalpicarniche.org/en/the-geopark/the-geotrac-project/geopark-karnische-alpen/',
        PHOTO.filePage
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.h1, item: canonical }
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
