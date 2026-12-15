import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/lesachtal'
const DESTINATION_ID = 'at-lesachtal'
const CENTER = { lat: '46.6925', lon: '12.8161', zoom: '11' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/kaernten'
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/d/db/Gesamtansicht_Lesachtal_mit_StLorenzen-Klebas-Liesing.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Gesamtansicht_Lesachtal_mit_StLorenzen-Klebas-Liesing.jpg",
  "author": "Trichterlilie",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 5184,
  "height": 3888
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Korutany",
    "title": "Lesachtal – horské údolí živých tradic a alpské kulturní krajiny | Europe Explorer",
    "description": "Poznejte Lesachtal v Korutanech: údolí mezi Karnskými Alpami a Lienzskými Dolomity, poutní Maria Luggau a tradici chleba zapsanou na seznamu UNESCO.",
    "kicker": "Údolí mezi Dolomity a Karnskými Alpami",
    "lead": "Lesachtal není jen horská obec, ale celý svět rozptýlených osad, horských luk a starých mlýnů. V sevřeném údolí horní Gail se tu po staletí potkává život horských zemědělců s krajinou, která si uchovala neobyčejně silný kulturní charakter.",
    "support": "Na mapě Europe Exploreru prozkoumáte Liesing, Maria Luggau, horské osady i krajinu podél horní Gail.",
    "cta": "Prozkoumat Lesachtal na mapě",
    "storyTitle": "Údolí, kde se tradice stále předává dál",
    "story": "Lesachtal leží na horním toku Gailu mezi Karnskými Alpami a Lienzskými Dolomity. Strmé svahy dovolily vzniknout menším sídlům na slunných terasách; louky, statky a horské osady dodnes utvářejí zdejší kulturní krajinu. Dnešní obec vznikla 1. ledna 1973 sloučením čtyř dříve samostatných obcí: Maria Luggau, St. Lorenzen, Liesing a Birnbaum. Správním centrem je Liesing, zatímco Maria Luggau přitahuje poutníky bazilikou Bolestné Matky Boží. Výjimečným dědictvím je tradiční výroba chleba: od pěstování obilí přes mletí v historických mlýnech až po pečení v domácích pecích. Rakouská komise UNESCO ji roku 2010 zapsala na seznam nehmotného kulturního dědictví. Lesachtal tak uchovává nejen horské panorama, ale i znalosti, které po staletí formovaly každodenní život údolí.",
    "factLabel": "Věděli jste?",
    "fact": "Tradiční výroba chleba v Lesachtalu je od roku 2010 zapsána v rakouském seznamu nehmotného kulturního dědictví UNESCO.",
    "imageAlt": "Panoramatický pohled na horské osady St. Lorenzen, Klebas a Liesing v údolí Lesachtal.",
    "back": "Zpět do Korutan"
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Kärnten",
    "title": "Lesachtal – alpines Hochtal mit lebendiger Tradition | Europe Explorer",
    "description": "Entdecken Sie das Lesachtal in Kärnten: ein Hochtal zwischen Karnischen Alpen und Lienzer Dolomiten, Maria Luggau und die UNESCO-anerkannte Brottradition.",
    "kicker": "Ein Hochtal zwischen Dolomiten und Karnischen Alpen",
    "lead": "Das Lesachtal ist mehr als eine Berggemeinde: Es ist eine Landschaft aus verstreuten Weilern, steilen Wiesenhängen und alten Mühlen. Im abgeschiedenen oberen Gailtal prägen bäuerliches Wissen und eine außergewöhnlich lebendige Kulturlandschaft bis heute den Alltag.",
    "support": "Entdecken Sie Liesing, Maria Luggau, die Bergweiler und die Landschaft entlang der oberen Gail auf der Europe-Explorer-Karte.",
    "cta": "Lesachtal auf der Karte entdecken",
    "storyTitle": "Ein Tal, in dem überlieferte Kenntnisse weiterleben",
    "story": "Das Lesachtal liegt am Oberlauf der Gail zwischen Karnischen Alpen und Lienzer Dolomiten. Die steilen Hänge begünstigten kleine Siedlungen auf sonnigen Terrassen; Wiesen, Höfe und Weiler prägen die alpine Kulturlandschaft. Die heutige Gemeinde entstand am 1. Jänner 1973 aus vier selbstständigen Gemeinden: Maria Luggau, St. Lorenzen, Liesing und Birnbaum. Verwaltungssitz ist Liesing; Maria Luggau zieht Pilger zu seiner Wallfahrtsbasilika. Ein besonderes Erbe ist die Brotherstellung: Sie verbindet Getreideanbau, das Mahlen in alten Mühlen und das Backen in hauseigenen Öfen. Die Österreichische UNESCO-Kommission nahm dieses Wissen 2010 in ihr Verzeichnis des immateriellen Kulturerbes auf. Das Lesachtal bewahrt so ein eindrucksvolles Bergbild und das damit verbundene ländliche Handwerk.",
    "factLabel": "Schon gewusst?",
    "fact": "Die traditionelle Brotherstellung im Lesachtal gehört seit 2010 zum österreichischen Verzeichnis des immateriellen Kulturerbes der UNESCO.",
    "imageAlt": "Panoramablick auf die Bergdörfer St. Lorenzen, Klebas und Liesing im Lesachtal.",
    "back": "Zurück nach Kärnten"
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Carinthia",
    "title": "Lesachtal – an Alpine valley shaped by living traditions | Europe Explorer",
    "description": "Discover Lesachtal in Carinthia: an Alpine valley between the Carnic Alps and Lienz Dolomites, the pilgrimage village of Maria Luggau and UNESCO-recognised breadmaking.",
    "kicker": "A high Alpine valley between the Dolomites and Carnic Alps",
    "lead": "Lesachtal is more than a mountain municipality: it is a landscape of scattered hamlets, steep meadow slopes and historic mills. In the secluded upper Gail Valley, generations of mountain farming have shaped a cultural landscape that remains remarkably alive.",
    "support": "Explore Liesing, Maria Luggau, mountain hamlets and the upper Gail Valley on the Europe Explorer map.",
    "cta": "Explore Lesachtal on the map",
    "storyTitle": "A valley where traditional knowledge is still passed on",
    "story": "Lesachtal follows the upper Gail River between the Carnic Alps and the Lienz Dolomites. Steep slopes favoured small settlements on sunny terraces, where farms, meadows and hamlets formed a distinctive Alpine landscape. The municipality was established on 1 January 1973 by merging four former communities: Maria Luggau, St Lorenzen, Liesing and Birnbaum. Liesing is the administrative centre; Maria Luggau has drawn pilgrims to its basilica for centuries. Another legacy is traditional breadmaking, linking grain cultivation, milling in historic watermills and baking in home ovens. In 2010, the Austrian UNESCO Commission added this knowledge to its national inventory of intangible cultural heritage. Lesachtal preserves a striking mountain setting and the rural skills shaped by it.",
    "factLabel": "Did you know?",
    "fact": "Traditional breadmaking in Lesachtal was included in Austria’s UNESCO inventory of intangible cultural heritage in 2010.",
    "imageAlt": "Panoramic view of the mountain settlements of St Lorenzen, Klebas and Liesing in Lesachtal.",
    "back": "Back to Carinthia"
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Carintia",
    "title": "Lesachtal – un valle alpino de tradiciones vivas | Europe Explorer",
    "description": "Descubre Lesachtal, en Carintia: un valle entre los Alpes Cárnicos y los Dolomitas de Lienz, el santuario de Maria Luggau y la tradición panadera reconocida por la UNESCO.",
    "kicker": "Un valle alpino entre los Dolomitas y los Alpes Cárnicos",
    "lead": "Lesachtal es mucho más que un municipio de montaña: es un paisaje de aldeas dispersas, prados en fuertes pendientes y antiguos molinos. En el aislado valle alto del Gail, la agricultura de montaña ha creado una cultura rural que sigue muy presente.",
    "support": "Explora Liesing, Maria Luggau, las aldeas de montaña y el curso alto del Gail en el mapa de Europe Explorer.",
    "cta": "Explorar Lesachtal en el mapa",
    "storyTitle": "Un valle que mantiene vivos sus conocimientos tradicionales",
    "story": "Lesachtal sigue el curso alto del Gail, entre los Alpes Cárnicos y los Dolomitas de Lienz. Las laderas favorecieron pequeños pueblos en terrazas soleadas, donde granjas y prados forman un paisaje alpino singular. El municipio nació el 1 de enero de 1973 al unir cuatro comunidades: Maria Luggau, St. Lorenzen, Liesing y Birnbaum. Liesing es la sede administrativa; Maria Luggau atrae peregrinos a su basílica desde hace siglos. Otro legado es la elaboración tradicional del pan: cultivo del cereal, molienda en molinos históricos y cocción en hornos domésticos. En 2010, la Comisión Austriaca de la UNESCO incorporó estos conocimientos a su inventario del patrimonio cultural inmaterial. Lesachtal conserva así su paisaje montañoso y los saberes rurales ligados a él.",
    "factLabel": "¿Sabías que…?",
    "fact": "La elaboración tradicional del pan de Lesachtal forma parte desde 2010 del inventario austriaco del patrimonio cultural inmaterial de la UNESCO.",
    "imageAlt": "Vista panorámica de los pueblos de montaña de St. Lorenzen, Klebas y Liesing en Lesachtal.",
    "back": "Volver a Carintia"
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Carinthie",
    "title": "Lesachtal – une vallée alpine aux traditions vivantes | Europe Explorer",
    "description": "Découvrez le Lesachtal en Carinthie : une haute vallée entre les Alpes carniques et les Dolomites de Lienz, Maria Luggau et une tradition boulangère reconnue par l’UNESCO.",
    "kicker": "Une haute vallée entre Dolomites et Alpes carniques",
    "lead": "Le Lesachtal est bien plus qu’une commune de montagne : c’est un paysage de hameaux dispersés, de prairies en pente et de vieux moulins. Dans la haute vallée isolée de la Gail, l’agriculture de montagne a façonné une culture rurale toujours bien vivante.",
    "support": "Explorez Liesing, Maria Luggau, les hameaux d’altitude et la haute vallée de la Gail sur la carte Europe Explorer.",
    "cta": "Explorer le Lesachtal sur la carte",
    "storyTitle": "Une vallée où les savoir-faire se transmettent encore",
    "story": "Le Lesachtal suit le cours supérieur de la Gail, entre les Alpes carniques et les Dolomites de Lienz. Les pentes abruptes ont favorisé de petits villages sur des terrasses ensoleillées, où fermes et prairies composent un paysage alpin singulier. La commune fut créée le 1er janvier 1973 par la fusion de quatre communes : Maria Luggau, St. Lorenzen, Liesing et Birnbaum. Liesing en est le centre administratif ; Maria Luggau attire les pèlerins vers sa basilique. La fabrication traditionnelle du pain constitue un autre héritage : culture des céréales, mouture dans les moulins et cuisson dans les fours domestiques. En 2010, la Commission autrichienne de l’UNESCO a inscrit ces savoirs à son inventaire du patrimoine immatériel. Le Lesachtal préserve son paysage et les gestes qui l’ont façonné.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La fabrication traditionnelle du pain du Lesachtal figure depuis 2010 dans l’inventaire autrichien du patrimoine culturel immatériel de l’UNESCO.",
    "imageAlt": "Vue panoramique des villages de montagne de St. Lorenzen, Klebas et Liesing dans le Lesachtal.",
    "back": "Retour en Carinthie"
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Carinzia",
    "title": "Lesachtal – una valle alpina dalle tradizioni vive | Europe Explorer",
    "description": "Scopri il Lesachtal in Carinzia: una valle tra le Alpi Carniche e le Dolomiti di Lienz, il santuario di Maria Luggau e la tradizione del pane riconosciuta dall’UNESCO.",
    "kicker": "Una valle alpina tra Dolomiti e Alpi Carniche",
    "lead": "Lesachtal è molto più di un comune di montagna: è un paesaggio di borghi sparsi, prati ripidi e antichi mulini. Nell’isolata alta valle della Gail, l’agricoltura alpina ha creato una cultura rurale che continua a vivere.",
    "support": "Esplora Liesing, Maria Luggau, i borghi montani e l’alta valle della Gail sulla mappa Europe Explorer.",
    "cta": "Esplora Lesachtal sulla mappa",
    "storyTitle": "Una valle che continua a tramandare i propri saperi",
    "story": "Lesachtal segue il corso superiore del Gail, tra le Alpi Carniche e le Dolomiti di Lienz. I pendii ripidi favorirono piccoli insediamenti sulle terrazze soleggiate, dove masi e prati compongono un paesaggio alpino particolare. Il comune nacque il 1º gennaio 1973 dall’unione di quattro comuni: Maria Luggau, St. Lorenzen, Liesing e Birnbaum. Liesing è la sede amministrativa; Maria Luggau richiama pellegrini alla sua basilica da secoli. Un’altra eredità è la produzione tradizionale del pane: coltivazione dei cereali, macinazione nei mulini storici e cottura nei forni domestici. Nel 2010 la Commissione austriaca dell’UNESCO ha inserito questi saperi nell’inventario del patrimonio culturale immateriale. Lesachtal conserva il paesaggio montano e le conoscenze rurali che lo hanno plasmato.",
    "factLabel": "Lo sapevi?",
    "fact": "Dal 2010 la produzione tradizionale del pane di Lesachtal è iscritta nell’inventario austriaco del patrimonio culturale immateriale dell’UNESCO.",
    "imageAlt": "Veduta panoramica dei borghi montani di St. Lorenzen, Klebas e Liesing nel Lesachtal.",
    "back": "Torna in Carinzia"
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Karinthië",
    "title": "Lesachtal – een alpien dal met levende tradities | Europe Explorer",
    "description": "Ontdek Lesachtal in Karinthië: een hoogdal tussen de Karnische Alpen en de Lienzer Dolomieten, Maria Luggau en de door UNESCO erkende broodtraditie.",
    "kicker": "Een hooggelegen dal tussen de Dolomieten en de Karnische Alpen",
    "lead": "Lesachtal is meer dan een berggemeente: het is een landschap van verspreide gehuchten, steile weidehellingen en oude molens. In het afgelegen bovenste Gailtal hebben generaties bergboeren een cultuurgebied gevormd dat nog altijd springlevend is.",
    "support": "Ontdek Liesing, Maria Luggau, berggehuchten en het bovenste Gailtal op de kaart van Europe Explorer.",
    "cta": "Ontdek Lesachtal op de kaart",
    "storyTitle": "Een dal waar oude kennis wordt doorgegeven",
    "story": "Lesachtal volgt de bovenloop van de Gail tussen de Karnische Alpen en de Lienzer Dolomieten. Steile hellingen leidden tot kleine nederzettingen op zonnige terrassen, waar boerderijen en weiden samen een bijzonder alpien landschap vormen. De gemeente ontstond op 1 januari 1973 uit vier zelfstandige gemeenten: Maria Luggau, St. Lorenzen, Liesing en Birnbaum. Liesing is het bestuurlijke centrum; Maria Luggau trekt al eeuwen pelgrims naar zijn basiliek. Een bijzonder erfgoed is het traditionele broodmaken: graan verbouwen, malen in historische molens en bakken in eigen ovens. In 2010 nam de Oostenrijkse UNESCO-Commissie deze kennis op in de nationale inventaris van immaterieel cultureel erfgoed. Lesachtal bewaart zo het berglandschap en het vakmanschap dat ermee verbonden is.",
    "factLabel": "Wist je dat?",
    "fact": "Het traditionele broodmaken in Lesachtal staat sinds 2010 op de Oostenrijkse UNESCO-inventaris van immaterieel cultureel erfgoed.",
    "imageAlt": "Panoramisch uitzicht op de bergdorpen St. Lorenzen, Klebas en Liesing in Lesachtal.",
    "back": "Terug naar Karinthië"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  return '/' + '?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

function breadcrumbHtml(lang) {
  const t = LANGS[lang]
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Lesachtal</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'Place', name: 'Lesachtal', alternateName: ['Gemeinde Lesachtal', 'Lesachtal Valley', 'Lesach Valley'], containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, geo: { '@type': 'GeoCoordinates', latitude: 46.6925, longitude: 12.8161 }, description: t.description, url: canonical, image: PHOTO.src, sameAs: ['https://lesachtal.gv.at/unser-lesachtal/ueber-die-gemeinde', 'https://www.lesachtal.com/de/Unterkunft-finden/Reise-planen/Orte', 'https://www.unesco.at/en/culture/intangible-cultural-heritage/inventory/element/article/bread-making-in-the-lesach-valley', PHOTO.filePage] },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH }, { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH }, { '@type': 'ListItem', position: 3, name: 'Lesachtal', item: canonical }] }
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
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style></head>',
    '<body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid"><div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Lesachtal</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,'</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
