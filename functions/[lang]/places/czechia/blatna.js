import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/blatna'
const NAME = 'Blatná'
const CENTER = { lat: '49.42472', lon: '13.88194', zoom: '16' }
const DESTINATION = { lat: 49.42472, lon: 13.88194 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Z%C3%A1mek_Blatn%C3%A1_s_l%C3%A1vkou_p%C5%99es_vodn%C3%AD_p%C5%99%C3%ADkop.jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:Z%C3%A1mek_Blatn%C3%A1_s_l%C3%A1vkou_p%C5%99es_vodn%C3%AD_p%C5%99%C3%ADkop.jpg',
  author: 'Ludmila Zellner Rotbauerová',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-south-bohemia')
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Blatná – vodní zámek, poselstvo za mírem a město růží | Europe Explorer",
    "description": "Objevte Blatnou: vodní zámek s goticko-renesančními prvky, cestu Jaroslava Lva z Rožmitálu z roku 1465, kostel Nanebevzetí i park s daňky.",
    "kicker": "Město, z jehož vodního hradu vyjela cesta za evropským mírem",
    "lead": "Blatná spojuje romantický vodní zámek, příběh odvážné diplomatické výpravy a jihočeskou krajinu rybníků. Její historické jádro, gotický kostel i zámecký park vyprávějí příběh, který sahá hluboko do středověku.",
    "support": "Prozkoumejte vodní zámek, historické náměstí, kostel i další místa Blatenska na mapě Europe Exploreru.",
    "cta": "Prozkoumat Blatnou na mapě",
    "storyTitle": "Z nádvoří Blatné až na evropské dvory",
    "story": "Blatná se připomíná už roku 1235, kdy tu stál vodní hrádek na skalnatém pahorku mezi mokřinami, podle nichž město získalo jméno. Ve 14. století panství drželi Bavorové ze Strakonic, později se stalo sídlem pánů z Rožmitálu. Za Jaroslava Lva z Rožmitálu se hrad proměnil v reprezentativní rezidenci a 25. listopadu 1465 odtud vyrazilo poselstvo krále Jiřího z Poděbrad. Na evropských dvorech mělo získat podporu pro mírovou unii; jeho cestu až na Pyrenejský poloostrov zachycují dva dobové cestopisy. S Blatnou je spojena také Johanka z Rožmitálu, která se po sňatku s Jiřím stala českou královnou. Zámek dodnes spojuje gotické a renesanční vrstvy. V centru stojí kostel Nanebevzetí Panny Marie, vysvěcený roku 1515. K areálu patří anglický park o rozloze 42 hektarů, kde volně žijí daňci i pávi.",
    "factLabel": "Věděli jste?",
    "fact": "Z Blatné vyrazilo roku 1465 poselstvo Jaroslava Lva z Rožmitálu, které projelo řadu evropských zemí a hledalo podporu pro mírovou unii krále Jiřího z Poděbrad.",
    "imageAlt": "Vodní zámek Blatná s lávkou přes vodní příkop",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Blatná – Wasserschloss, Friedensgesandtschaft und Rosengeschichte | Europe Explorer",
    "description": "Entdecken Sie Blatná: das Wasserschloss mit gotischen und Renaissance-Elementen, die diplomatische Reise von 1465, die Marienkirche und den Park mit Damhirschen.",
    "kicker": "Eine Stadt, von deren Wasserschloss eine Reise für den Frieden ausging",
    "lead": "Blatná verbindet ein romantisches Wasserschloss mit der Geschichte einer außergewöhnlichen diplomatischen Mission und der Teichlandschaft Südböhmens. Altstadt, gotische Kirche und Schlosspark erzählen von einer Vergangenheit, die bis ins Mittelalter reicht.",
    "support": "Entdecken Sie das Wasserschloss, den historischen Platz, die Kirche und weitere Orte der Region auf der Europe-Explorer-Karte.",
    "cta": "Blatná auf der Karte entdecken",
    "storyTitle": "Vom Schlosshof an die europäischen Höfe",
    "story": "Blatná wird bereits 1235 erwähnt: Damals stand hier eine Wasserburg auf einem Felsen zwischen Sümpfen, von denen sich der Ortsname ableitet. Im 14. Jahrhundert gehörte das Gebiet den Bavor von Strakonitz; später wurde es Sitz der Herren von Rožmitál. Unter Jaroslav Lev von Rožmitál entwickelte sich die Burg zu einer repräsentativen Residenz. Am 25. November 1465 brach von hier eine Gesandtschaft König Georgs von Podiebrad auf, um an europäischen Höfen Unterstützung für eine Friedensunion zu gewinnen; zwei Reiseberichte schildern den Weg bis zur Iberischen Halbinsel. Mit Blatná verbunden ist auch Johanka von Rožmitál, die nach ihrer Heirat mit König Georg böhmische Königin wurde. Das Schloss vereint gotische und Renaissance-Elemente. Im Zentrum steht die 1515 geweihte Marienkirche. Zum Anwesen gehört ein 42 Hektar großer Landschaftspark im englischen Stil, in dem Damhirsche und Pfauen frei leben.",
    "factLabel": "Schon gewusst?",
    "fact": "1465 brach von Blatná eine Gesandtschaft Jaroslav Lev von Rožmitáls auf, die mehrere europäische Höfe besuchte und für König Georgs Friedensprojekt warb.",
    "imageAlt": "Wasserschloss Blatná mit Fußgängerbrücke über dem Wassergraben",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Blatná – a water castle, a journey for peace and a town of roses | Europe Explorer",
    "description": "Discover Blatná: its Gothic-Renaissance water castle, the 1465 diplomatic journey of Jaroslav Lev of Rožmitál, the Church of the Assumption and its deer park.",
    "kicker": "The town whose water castle sent an embassy in search of peace",
    "lead": "Blatná brings together a romantic water castle, the story of an ambitious medieval diplomatic mission and the pond-dotted landscape of South Bohemia. Its historic centre, Gothic church and castle park reveal a past reaching deep into the Middle Ages.",
    "support": "Explore the water castle, historic square, church and other places around Blatná on the Europe Explorer map.",
    "cta": "Explore Blatná on the map",
    "storyTitle": "From a castle courtyard to the courts of Europe",
    "story": "Blatná is first mentioned in 1235, when a water stronghold stood on a rocky rise among wetlands that gave the town its name. In the fourteenth century the estate belonged to the Bavors of Strakonice and later became the seat of the Lords of Rožmitál. Under Jaroslav Lev of Rožmitál, the castle became a distinguished residence. On 25 November 1465, an embassy of King George of Poděbrady departed to seek support for a European peace union; two contemporary travel accounts describe its journey as far as the Iberian Peninsula. Blatná is also linked with Johanka of Rožmitál, who became Queen of Bohemia after marrying King George. The castle preserves Gothic and Renaissance layers. The town centre is marked by the Church of the Assumption, consecrated in 1515. The estate includes a 42-hectare English-style park where fallow deer and peacocks roam freely.",
    "factLabel": "Did you know?",
    "fact": "In 1465, Jaroslav Lev of Rožmitál led an embassy from Blatná across Europe to seek support for King George of Poděbrady’s peace initiative.",
    "imageAlt": "Blatná water castle with the footbridge over its moat",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Blatná – castillo de agua, misión diplomática y ciudad de las rosas | Europe Explorer",
    "description": "Descubre Blatná: su castillo de agua gótico-renacentista, la misión diplomática de 1465, la iglesia de la Asunción y el parque con gamos.",
    "kicker": "La ciudad cuyo castillo envió una embajada en busca de la paz europea",
    "lead": "Blatná reúne un romántico castillo rodeado de agua, la historia de una singular misión diplomática medieval y el paisaje de estanques de Bohemia del Sur. Su centro histórico, la iglesia gótica y el parque del castillo conservan huellas de un pasado medieval.",
    "support": "Explora el castillo, la plaza histórica, la iglesia y otros lugares de la región en el mapa de Europe Explorer.",
    "cta": "Explorar Blatná en el mapa",
    "storyTitle": "Del patio del castillo a las cortes de Europa",
    "story": "Blatná aparece por primera vez en 1235, cuando existía una fortaleza rodeada de agua sobre un promontorio entre terrenos pantanosos, origen de su nombre. En el siglo XIV perteneció a los Bavor de Strakonice y después fue residencia de los señores de Rožmitál. Bajo Jaroslav Lev de Rožmitál, el castillo se convirtió en una sede nobiliaria. El 25 de noviembre de 1465 partió de allí una embajada del rey Jorge de Poděbrady para buscar apoyo a una unión de paz; dos relatos de la época describen su viaje hasta la península ibérica. Blatná también está ligada a Johanka de Rožmitál, reina de Bohemia tras casarse con el rey Jorge. El castillo conserva elementos góticos y renacentistas. En el centro destaca la iglesia de la Asunción, consagrada en 1515. La finca incluye un parque inglés de 42 hectáreas, donde viven gamos y pavos reales.",
    "factLabel": "¿Sabías que…?",
    "fact": "En 1465, Jaroslav Lev de Rožmitál encabezó desde Blatná una embajada que recorrió Europa para promover el proyecto de paz del rey Jorge de Poděbrady.",
    "imageAlt": "Castillo de agua de Blatná con la pasarela sobre el foso",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Blatná – château d’eau, ambassade pour la paix et ville des roses | Europe Explorer",
    "description": "Découvrez Blatná : son château d’eau gothique et Renaissance, la mission diplomatique de 1465, l’église de l’Assomption et le parc aux daims.",
    "kicker": "La ville dont le château vit partir une ambassade pour la paix en Europe",
    "lead": "Blatná associe un château romantique entouré d’eau, le récit d’une mission diplomatique médiévale hors du commun et les étangs de Bohême du Sud. Son centre historique, son église gothique et son parc témoignent d’un passé profondément médiéval.",
    "support": "Explorez le château, la place historique, l’église et les environs de Blatná sur la carte Europe Explorer.",
    "cta": "Explorer Blatná sur la carte",
    "storyTitle": "De la cour du château aux cours d’Europe",
    "story": "Blatná est mentionnée dès 1235, lorsqu’une forteresse entourée d’eau se dressait sur un rocher au milieu des marécages, à l’origine du nom de la ville. Au XIVe siècle, le domaine appartient aux Bavor de Strakonice, puis devient la résidence des seigneurs de Rožmitál. Sous Jaroslav Lev de Rožmitál, le château devient une demeure aristocratique prestigieuse. Le 25 novembre 1465, une ambassade du roi Georges de Poděbrady part chercher un soutien à un projet d’union pacifique ; deux récits contemporains retracent son voyage jusqu’à la péninsule Ibérique. Blatná est aussi liée à Johanka de Rožmitál, devenue reine de Bohême après son mariage avec le roi Georges. Le château conserve des éléments gothiques et Renaissance. Au centre, l’église de l’Assomption fut consacrée en 1515. Le domaine comprend un parc anglais de 42 hectares où vivent des daims et des paons.",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 1465, Jaroslav Lev de Rožmitál conduisit depuis Blatná une ambassade à travers l’Europe pour défendre le projet de paix du roi Georges de Poděbrady.",
    "imageAlt": "Château d’eau de Blatná et passerelle au-dessus des douves",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Blatná – castello d’acqua, missione di pace e città delle rose | Europe Explorer",
    "description": "Scopri Blatná: il castello d’acqua gotico-rinascimentale, la missione diplomatica del 1465, la chiesa dell’Assunzione e il parco con i daini.",
    "kicker": "La città da cui partì un’ambasceria per la pace europea",
    "lead": "Blatná unisce un romantico castello circondato dall’acqua, la storia di una singolare missione diplomatica medievale e il paesaggio di stagni della Boemia meridionale. Il centro storico, la chiesa gotica e il parco raccontano un passato che affonda nel Medioevo.",
    "support": "Esplora il castello, la piazza storica, la chiesa e i dintorni di Blatná sulla mappa di Europe Explorer.",
    "cta": "Esplora Blatná sulla mappa",
    "storyTitle": "Dal cortile del castello alle corti d’Europa",
    "story": "Blatná è citata dal 1235, quando una fortezza d’acqua sorgeva su un’altura rocciosa tra le paludi, da cui deriva il nome della città. Nel XIV secolo appartenne ai Bavor di Strakonice e in seguito divenne residenza dei signori di Rožmitál. Sotto Jaroslav Lev di Rožmitál, il castello si trasformò in una dimora aristocratica. Il 25 novembre 1465 partì da qui una delegazione del re Giorgio di Poděbrady per cercare sostegno a un’unione di pace; due resoconti raccontano il viaggio fino alla penisola iberica. Blatná è legata anche a Johanka di Rožmitál, regina di Boemia dopo il matrimonio con re Giorgio. Il castello conserva elementi gotici e rinascimentali. Nel centro spicca la chiesa dell’Assunzione, consacrata nel 1515. La tenuta comprende un parco all’inglese di 42 ettari, dove vivono daini e pavoni.",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1465 Jaroslav Lev di Rožmitál guidò da Blatná un’ambasceria attraverso l’Europa per promuovere il progetto di pace del re Giorgio di Poděbrady.",
    "imageAlt": "Castello d’acqua di Blatná con la passerella sul fossato",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Blatná – waterkasteel, vredesgezantschap en stad van de rozen | Europe Explorer",
    "description": "Ontdek Blatná: het gotisch-renaissancistische waterkasteel, de diplomatieke reis van 1465, de Maria-Hemelvaartkerk en het park met damherten.",
    "kicker": "De stad waarvandaan een gezantschap vertrok voor Europese vrede",
    "lead": "Blatná combineert een romantisch waterkasteel met het verhaal van een bijzondere middeleeuwse diplomatieke missie en het vijverlandschap van Zuid-Bohemen. De historische kern, gotische kerk en kasteeltuin dragen sporen van een lange middeleeuwse geschiedenis.",
    "support": "Ontdek het waterkasteel, het historische plein, de kerk en andere plekken rond Blatná op de Europe Explorer-kaart.",
    "cta": "Ontdek Blatná op de kaart",
    "storyTitle": "Van de kasteelhof naar de Europese hoven",
    "story": "Blatná wordt al in 1235 genoemd, toen een waterburcht op een rotsachtige verhoging tussen moerassen stond; daaraan dankt de plaats haar naam. In de veertiende eeuw was het landgoed van de Bavoren van Strakonice en later werd het de residentie van de heren van Rožmitál. Onder Jaroslav Lev van Rožmitál groeide het kasteel uit tot een voorname residentie. Op 25 november 1465 vertrok een gezantschap van koning George van Poděbrady om steun te zoeken voor een vredesunie; twee verslagen beschrijven de reis tot het Iberisch Schiereiland. Blatná is ook verbonden met Johanka van Rožmitál, die na haar huwelijk met koning George koningin van Bohemen werd. Het kasteel toont gotische en renaissance-elementen. In het centrum staat de in 1515 gewijde Maria-Hemelvaartkerk. Het landgoed omvat een Engels park van 42 hectare, waar damherten en pauwen vrij rondlopen.",
    "factLabel": "Wist je dat?",
    "fact": "In 1465 leidde Jaroslav Lev van Rožmitál vanuit Blatná een gezantschap door Europa om steun te winnen voor het vredesplan van koning George van Poděbrady.",
    "imageAlt": "Waterkasteel Blatná met de voetbrug over de slotgracht",
    "back": "Terug naar Europe Explorer"
  }
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>\"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = region?.route ? SITE + '/' + lang + region.route : SITE + '/' + lang + '/places/czechia'
  const regionName = region?.localized_names?.[lang] || 'South Bohemia'
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
    { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Blatna'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-blatna')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="721">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}',
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER / DISCOVER</span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + (region?.route || '/places/czechia/south-bohemia') + '">' + escapeHtml(regionName) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + NAME + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>' + NAME + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="721" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}