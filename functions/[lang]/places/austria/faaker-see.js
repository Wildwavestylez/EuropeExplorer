import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/faaker-see'
const DESTINATION_ID = 'at-faaker-see'
const CENTER = { lat: '46.57778', lon: '13.925', zoom: '13' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const COUNTRY = { cs: 'Rakousko', de: 'Österreich', en: 'Austria', es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk' }
const REGION = { cs: 'Korutany', de: 'Kärnten', en: 'Carinthia', es: 'Carintia', fr: 'Carinthie', it: 'Carinzia', nl: 'Karinthië' }
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/001_Faaker_See_lake_and_Karawanks_mountains_in_Carinthia%2C_Austria.jpg/1280px-001_Faaker_See_lake_and_Karawanks_mountains_in_Carinthia%2C_Austria.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:001_Faaker_See_lake_and_Karawanks_mountains_in_Carinthia,_Austria.jpg',
  author: 'Marek Ślusarczyk (Tupungato)',
  license: 'CC BY 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
  width: 1280,
  height: 959
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "name": "Faaker See",
    "title": "Faaker See – tyrkysové jezero pod Karavankami | Europe Explorer",
    "description": "Objevte Faaker See v Korutanech: tyrkysovou hladinu, zalesněný ostrov, výhled na Mittagskogel a jezerní obce.",
    "kicker": "Tyrkysové jezero v jižních Korutanech",
    "lead": "Pod hřebenem Karavanek se rozprostírá jezero, jehož tyrkysová hladina a zalesněný ostrov vytvářejí jednu z nejvýraznějších krajin jižních Korutan.",
    "support": "Prozkoumejte jezero, jeho ostrov, pobřežní obce i okolní hory na mapě Europe Explorer.",
    "cta": "Objevte Faaker See na mapě",
    "storyTitle": "Jezero s tyrkysovou hladinou a ostrovem uprostřed",
    "factLabel": "Věděli jste, že…?",
    "fact": "Faaker See má rozlohu přibližně 2,2 km² a v nejhlubším místě dosahuje zhruba 30 metrů.",
    "imageAlt": "Tyrkysové jezero Faaker See s ostrovem a horským panoramatem Karavanek.",
    "back": "Zpět na Europe Explorer",
    "story": "Faaker See leží v jižních Korutanech nedaleko Villachu, v krajině mezi jezerními břehy a hřebenem Karavanek. Jeho tyrkysová barva patří k nejvýraznějším znakům zdejší přírody; za jasných dnů se na hladině odráží Mittagskogel, výrazný vrchol na jihu. Jezero má rozlohu přibližně 2,2 km², délku kolem 2,3 kilometru a v nejhlubším místě dosahuje zhruba 30 metrů. Uprostřed leží zalesněný ostrov, který vodní ploše dodává nezaměnitelnou siluetu. Pobřeží sdílejí obce Finkenstein am Faaker See a Villach; Faak am See, Egg a Drobollach tvoří řetězec míst u vody. Region je známý koupáním, šetrnými vodními sporty a pěšími i cyklistickými trasami. Faaker See spojuje průzračnou vodu, živou jezerní krajinu a blízkost hor."
  },
  "de": {
    "locale": "de_AT",
    "name": "Faaker See",
    "title": "Faaker See – türkisblauer See am Fuß der Karawanken | Europe Explorer",
    "description": "Entdecken Sie den Faaker See in Kärnten: türkisfarbenes Wasser, bewaldete Insel, Mittagskogel und Seeorte.",
    "kicker": "Türkisblauer See im südlichen Kärnten",
    "lead": "Am Fuß der Karawanken liegt ein See, dessen türkisfarbenes Wasser und bewaldete Insel zu den markantesten Landschaftsbildern Südkärntens gehören.",
    "support": "Entdecken Sie den See, seine Insel, die Uferorte und die umliegenden Berge auf der Europe Explorer-Karte.",
    "cta": "Faaker See auf der Karte entdecken",
    "storyTitle": "Ein See mit türkisfarbenem Wasser und einer Insel",
    "factLabel": "Schon gewusst?",
    "fact": "Der Faaker See ist rund 2,2 Quadratkilometer groß und an seiner tiefsten Stelle etwa 30 Meter tief.",
    "imageAlt": "Der türkisfarbene Faaker See mit seiner Insel und dem Bergpanorama der Karawanken.",
    "back": "Zurück zu Europe Explorer",
    "story": "Der Faaker See liegt im Süden Kärntens unweit von Villach, zwischen sanften Ufern und dem Kamm der Karawanken. Sein türkisfarbenes Wasser prägt das Landschaftsbild; an klaren Tagen spiegelt sich darin der Mittagskogel, ein markanter Gipfel im Süden. Der See ist rund 2,2 Quadratkilometer groß, etwa 2,3 Kilometer lang und an seiner tiefsten Stelle ungefähr 30 Meter tief. Eine bewaldete Insel liegt mitten im Wasser und verleiht ihm eine unverwechselbare Silhouette. Die Ufer gehören zu Finkenstein am Faaker See und Villach; Orte wie Faak am See, Egg und Drobollach bilden eine abwechslungsreiche Reihe von Siedlungen am Wasser. Die Region ist für Baden, sanften Wassersport sowie Wander- und Radwege bekannt. Der Faaker See verbindet klares Wasser, lebendige Uferorte und die Nähe zu den Bergen."
  },
  "en": {
    "locale": "en_AT",
    "name": "Lake Faak",
    "title": "Lake Faak – Carinthia’s turquoise lake beneath the Karawanks | Europe Explorer",
    "description": "Discover Lake Faak in Carinthia: turquoise water, a wooded island, views of Mittagskogel and lakeside villages.",
    "kicker": "A turquoise lake in southern Carinthia",
    "lead": "Beneath the Karawanks lies a lake whose vivid turquoise water and wooded island create one of southern Carinthia’s most distinctive scenes.",
    "support": "Explore the lake, its island, lakeside villages and surrounding mountains on the Europe Explorer map.",
    "cta": "Explore Lake Faak on the map",
    "storyTitle": "A lake of turquoise water and a wooded island",
    "factLabel": "Did you know?",
    "fact": "Lake Faak covers about 2.2 square kilometres and reaches around 30 metres at its deepest point.",
    "imageAlt": "Turquoise Lake Faak, its wooded island and the mountain panorama of the Karawanks.",
    "back": "Back to Europe Explorer",
    "story": "Lake Faak lies in southern Carinthia, close to Villach, where gentle shores meet the ridge of the Karawanks. Its turquoise water defines the landscape; on clear days, the surface reflects the Mittagskogel, a prominent summit to the south. The lake covers about 2.2 square kilometres, is roughly 2.3 kilometres long and reaches around 30 metres at its deepest point. A wooded island sits in the middle and gives the lake a distinctive outline. The shoreline belongs to Finkenstein am Faaker See and Villach, with Faak am See, Egg and Drobollach forming a varied chain of lakeside settlements. The area is known for swimming, gentle water sports, walking and cycling routes. Lake Faak brings together clear water, welcoming communities and nearby mountains."
  },
  "es": {
    "locale": "es_AT",
    "name": "Lago Faak",
    "title": "Lago Faak – aguas turquesas al pie de las Karawanken | Europe Explorer",
    "description": "Descubra el lago Faak en Carintia: aguas turquesas, una isla boscosa, el Mittagskogel y pueblos junto al lago.",
    "kicker": "Un lago turquesa en el sur de Carintia",
    "lead": "A los pies de las Karawanken se extiende un lago cuya agua turquesa y su isla boscosa forman una de las imágenes más características del sur de Carintia.",
    "support": "Explore el lago, su isla, las localidades ribereñas y las montañas cercanas en el mapa de Europe Explorer.",
    "cta": "Explorar el lago Faak en el mapa",
    "storyTitle": "Un lago de aguas turquesas y una isla boscosa",
    "factLabel": "¿Sabía que…?",
    "fact": "El lago Faak ocupa unos 2,2 kilómetros cuadrados y alcanza cerca de 30 metros de profundidad.",
    "imageAlt": "El lago Faak de aguas turquesas, su isla boscosa y las montañas de las Karawanken.",
    "back": "Volver a Europe Explorer",
    "story": "El lago Faak se encuentra en el sur de Carintia, cerca de Villach, entre orillas suaves y las montañas de las Karawanken. Su intenso tono turquesa define el paisaje; en días despejados, la superficie refleja el Mittagskogel, una cumbre destacada al sur. El lago ocupa unos 2,2 km², mide aproximadamente 2,3 kilómetros de largo y alcanza cerca de 30 metros de profundidad. Una isla boscosa se alza en medio del agua y dibuja una silueta inconfundible. La ribera pertenece a Finkenstein am Faaker See y Villach; Faak am See, Egg y Drobollach forman una sucesión de localidades junto al lago. La zona es conocida por el baño, los deportes acuáticos tranquilos y las rutas para caminar y pedalear. El lago Faak reúne aguas claras, vida local y montañas cercanas."
  },
  "fr": {
    "locale": "fr_AT",
    "name": "Lac de Faak",
    "title": "Lac de Faak – eaux turquoise au pied des Karawanken | Europe Explorer",
    "description": "Découvrez le lac de Faak en Carinthie : eaux turquoise, île boisée, Mittagskogel et villages riverains.",
    "kicker": "Un lac turquoise dans le sud de la Carinthie",
    "lead": "Au pied des Karawanken s’étend un lac dont l’eau turquoise et l’île boisée composent l’un des paysages les plus reconnaissables du sud de la Carinthie.",
    "support": "Explorez le lac, son île, les villages des rives et les montagnes voisines sur la carte Europe Explorer.",
    "cta": "Explorer le lac de Faak sur la carte",
    "storyTitle": "Un lac turquoise et son île couverte de bois",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le lac de Faak couvre environ 2,2 kilomètres carrés et atteint près de 30 mètres de profondeur.",
    "imageAlt": "Le lac de Faak aux eaux turquoise, son île boisée et les montagnes des Karawanken.",
    "back": "Retour à Europe Explorer",
    "story": "Le lac de Faak se trouve dans le sud de la Carinthie, près de Villach, entre des rives douces et les reliefs des Karawanken. Sa couleur turquoise caractérise le paysage ; par temps clair, la surface reflète le Mittagskogel, un sommet emblématique au sud. Le lac couvre environ 2,2 km², mesure près de 2,3 kilomètres de long et atteint quelque 30 mètres à son point le plus profond. Une île boisée occupe son centre et lui donne une silhouette reconnaissable. Les rives relèvent de Finkenstein am Faaker See et de Villach ; Faak am See, Egg et Drobollach forment une suite de villages au bord de l’eau. La région est appréciée pour la baignade, les sports nautiques doux et les itinéraires de randonnée et de vélo. Le lac de Faak associe eau limpide, vie locale et proximité des montagnes."
  },
  "it": {
    "locale": "it_AT",
    "name": "Lago di Faak",
    "title": "Lago di Faak – acque turchesi ai piedi delle Caravanche | Europe Explorer",
    "description": "Scoprite il lago di Faak in Carinzia: acque turchesi, isola boscosa, Mittagskogel e paesi sul lago.",
    "kicker": "Un lago turchese nella Carinzia meridionale",
    "lead": "Ai piedi delle Caravanche si apre un lago la cui acqua turchese e l’isola boscosa creano uno dei paesaggi più riconoscibili della Carinzia meridionale.",
    "support": "Esplorate il lago, la sua isola, i paesi sulle rive e le montagne vicine sulla mappa di Europe Explorer.",
    "cta": "Esplora il lago di Faak sulla mappa",
    "storyTitle": "Un lago turchese con un’isola nel mezzo",
    "factLabel": "Lo sapevate?",
    "fact": "Il lago di Faak copre circa 2,2 chilometri quadrati e raggiunge una profondità massima di circa 30 metri.",
    "imageAlt": "Il lago di Faak dalle acque turchesi, la sua isola boscosa e le montagne delle Caravanche.",
    "back": "Torna a Europe Explorer",
    "story": "Il lago di Faak si trova nella Carinzia meridionale, vicino a Villach, tra rive dolci e il profilo delle Caravanche. Il suo colore turchese caratterizza il paesaggio; nelle giornate limpide, la superficie riflette il Mittagskogel, una vetta a sud. Il lago copre circa 2,2 km², misura 2,3 chilometri in lunghezza e raggiunge una profondità massima di circa 30 metri. Al centro si trova un’isola boscosa che gli conferisce una sagoma inconfondibile. Le rive appartengono ai comuni di Finkenstein am Faaker See e Villach; Faak am See, Egg e Drobollach sono piccoli centri affacciati sull’acqua. La zona è nota per il nuoto, gli sport acquatici non motorizzati e i percorsi a piedi e in bicicletta. Il lago di Faak unisce acque limpide, paesi vivaci e montagne vicine."
  },
  "nl": {
    "locale": "nl_AT",
    "name": "Faaker See",
    "title": "Faaker See – turquoise meer aan de voet van de Karawanken | Europe Explorer",
    "description": "Ontdek de Faaker See in Karinthië: turquoise water, een bebost eiland, uitzicht op de Mittagskogel en dorpen aan het meer.",
    "kicker": "Een turquoise meer in Zuid-Karinthië",
    "lead": "Aan de voet van de Karawanken ligt een meer waarvan het turquoise water en het beboste eiland tot de herkenbaarste landschappen van Zuid-Karinthië behoren.",
    "support": "Verken het meer, het eiland, de dorpen aan de oever en de omliggende bergen op de Europe Explorer-kaart.",
    "cta": "Ontdek de Faaker See op de kaart",
    "storyTitle": "Een meer met turquoise water en een bebost eiland",
    "factLabel": "Wist je dat?",
    "fact": "De Faaker See beslaat ongeveer 2,2 vierkante kilometer en is op het diepste punt circa 30 meter diep.",
    "imageAlt": "De turquoise Faaker See met het beboste eiland en het bergpanorama van de Karawanken.",
    "back": "Terug naar Europe Explorer",
    "story": "De Faaker See ligt in het zuiden van Karinthië, dicht bij Villach, tussen glooiende oevers en de bergkam van de Karawanken. Het turquoise water bepaalt het karakter van het landschap; op heldere dagen weerspiegelt het de Mittagskogel, een markante top ten zuiden van het meer. Het meer beslaat ongeveer 2,2 km², is circa 2,3 kilometer lang en op het diepste punt ongeveer 30 meter diep. Midden in het water ligt een bebost eiland dat het meer een herkenbare vorm geeft. De oevers behoren tot Finkenstein am Faaker See en Villach; Faak am See, Egg en Drobollach liggen als dorpen rond het water. De streek staat bekend om zwemmen, rustige watersporten en wandel- en fietsroutes. De Faaker See brengt helder water, levendige oeverplaatsen en bergen dichtbij samen."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const region = (regionRegistry.regions || []).find(item => item.id === 'at-kaernten' && item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status) && item.route && item.supported_languages?.includes(lang))
  const regionName = region?.localized_names?.[lang] || REGION[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbHtml = '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span>' + (region ? '<a href="/' + lang + region.route + '">' + escapeHtml(regionName) + '</a>' : '<span>' + escapeHtml(regionName) + '</span>') + '<span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(t.name) + '</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'BodyOfWater', name: t.name, alternateName: ['Faaker See', 'Lake Faak', 'Lago di Faak', 'Baško jezero'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 46.57778, longitude: 13.925 }, containedInPlace: { '@type': 'AdministrativeArea', name: regionName + ', ' + COUNTRY[lang] }, image: PHOTO.src, sameAs: ['https://www.kaernten.at/seen/faaker-see/', 'https://www.visitvillach.at/de/faaker-see.html', PHOTO.filePage] },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH }, ...(region ? [{ '@type': 'ListItem', position: 2, name: regionName, item: SITE + '/' + lang + region.route }] : []), { '@type': 'ListItem', position: region ? 3 : 2, name: t.name, item: canonical } ] }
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
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}',
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style></head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero">' + breadcrumbHtml + '<div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}