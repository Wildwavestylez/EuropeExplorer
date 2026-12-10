import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/roudnice-nad-labem'
const NAME = 'Roudnice nad Labem'
const CENTER = { lat: '50.42521', lon: '14.26047', zoom: '16' }
const DESTINATION = { lat: 50.425205, lon: 14.260465 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/7/79/Roudnice_nad_Labem%2C_z%C3%A1mek.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Roudnice_nad_Labem,_z%C3%A1mek.jpg",
  "author": "Aktron / Wikimedia Commons",
  "license": "CC BY 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/3.0/"
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-north-bohemia')
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Roudnice nad Labem – barokní zámek nad Labem a cesta k hoře Říp | Europe Explorer",
    "description": "Objevte Roudnici nad Labem: zámek Lobkowicz, románské kořeny města, věž Hlásku i blízkou horu Říp.",
    "kicker": "Město, kde se nad Labem potkává šlechtická historie s českou legendou",
    "lead": "Nad pravým břehem Labe se zvedá rozlehlý zámek Lobkowicz. Roudnice spojuje středověké kořeny, barokní architekturu, dochovanou Hlásku a krajinu Podřipska.",
    "support": "Na mapě Europe Exploreru prozkoumejte zámecký areál, historické centrum, labské nábřeží i místa spojená s horou Říp.",
    "cta": "Prozkoumat Roudnici na mapě",
    "storyTitle": "Od biskupského hradu k baroknímu sídlu Lobkowiczů",
    "factLabel": "Věděli jste?",
    "fact": "Zámek stojí na místě románského hradu z konce 12. století a jeho dnešní barokní přestavba proběhla v letech 1652–1684.",
    "imageAlt": "Barokní zámek Lobkowicz v Roudnici nad Labem při večerním světle",
    "back": "Zpět na Europe Explorer",
    "story": "Roudnice nad Labem patří k nejstarším českým městům. První písemná zmínka pochází z roku 1167, ale její význam začal růst už ve chvíli, kdy pražští biskupové nechali na skalním ostrohu nad Labem vybudovat románský hrad. Ve 14. století se o rozvoj města zasloužil biskup Jan IV. z Dražic, který zde založil augustiniánský klášter. Hrad se postupně proměnil v rozsáhlé sídlo a po převzetí panství rodem Lobkowiczů roku 1603 získal dnešní barokní podobu. Čtyři zámecká křídla, nádvoří a věž připomínají dobu, kdy Roudnice patřila k významným šlechtickým centrům. Nedaleko stojí Hláska, poslední dochovaný pozůstatek někdejšího městského opevnění. Nad krajinou se zvedá hora Říp, opředená pověstí o příchodu praotce Čecha, a město tak propojuje skutečné dějiny s jedním z nejsilnějších českých mýtů."
  },
  "de": {
    "locale": "de_DE",
    "title": "Roudnice nad Labem – das Barockschloss über der Elbe | Europe Explorer",
    "description": "Entdecken Sie Roudnice nad Labem mit dem Schloss Lobkowicz, dem mittelalterlichen Hláska-Turm und dem sagenumwobenen Berg Říp.",
    "kicker": "Eine Elbestadt zwischen Adelsgeschichte und böhmischer Legende",
    "lead": "Hoch über der Elbe erhebt sich das Schloss Lobkowicz. Roudnice verbindet mittelalterliche Wurzeln, Barockarchitektur, den alten Wehrturm Hláska und die Landschaft rund um den Berg Říp.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das Schloss, die Altstadt, das Elbufer und die Orte rund um den sagenumwobenen Berg Říp.",
    "cta": "Roudnice auf der Karte entdecken",
    "storyTitle": "Von der Bischofsburg zum Barockschloss der Lobkowicz",
    "factLabel": "Schon gewusst?",
    "fact": "Das Schloss steht auf den Fundamenten einer romanischen Burg aus dem späten 12. Jahrhundert und wurde zwischen 1652 und 1684 barock umgebaut.",
    "imageAlt": "Barockes Schloss Lobkowicz in Roudnice nad Labem im Abendlicht",
    "back": "Zurück zu Europe Explorer",
    "story": "Roudnice nad Labem gehört zu Böhmens ältesten Städten; erstmals erwähnt wurde es 1167. Die Prager Bischöfe ließen hier auf einem Felsvorsprung über der Elbe eine romanische Burg errichten. Im 14. Jahrhundert förderte Bischof Jan IV. von Dražice die Stadt und gründete ein Augustinerkloster. Nach der Übernahme des Gutes durch die Familie Lobkowicz im Jahr 1603 erhielt das Schloss seine barocke Gestalt. Vier Flügel und der Turm prägen bis heute das Stadtbild. In der Nähe steht die Hláska, der letzte erhaltene Teil der alten Stadtbefestigung. Über der Elbniederung erhebt sich der Berg Říp, der mit der Sage vom Urvater Čech verbunden ist. So begegnen sich hier mittelalterliche Geschichte, adelige Kultur und ein Mythos, der zur tschechischen Identität gehört."
  },
  "en": {
    "locale": "en_US",
    "title": "Roudnice nad Labem – the Lobkowicz Baroque Castle above the Elbe | Europe Explorer",
    "description": "Explore Roudnice nad Labem, from Lobkowicz Castle and the medieval Hláska tower to the legendary Mount Říp.",
    "kicker": "An Elbe town shaped by noble history and Czech legend",
    "lead": "Lobkowicz Castle rises above the Elbe, giving Roudnice its distinctive skyline. The town brings together medieval origins, Baroque architecture, the old Hláska tower and the landscapes around Mount Říp.",
    "support": "Explore the castle quarter, historic streets, Elbe waterfront and places connected with Mount Říp on the Europe Explorer map.",
    "cta": "Explore Roudnice on the map",
    "storyTitle": "From a bishop’s castle to the Baroque seat of the Lobkowicz family",
    "factLabel": "Did you know?",
    "fact": "The palace stands on the site of a late-12th-century Romanesque castle and was rebuilt in Baroque style between 1652 and 1684.",
    "imageAlt": "Lobkowicz Baroque Castle in Roudnice nad Labem in the evening light",
    "back": "Back to Europe Explorer",
    "story": "Roudnice nad Labem is one of Bohemia’s oldest towns, first recorded in 1167. The bishops of Prague built a Romanesque castle on a rocky rise above the Elbe. In the 14th century, Bishop Jan IV of Dražice helped the town flourish and founded an Augustinian monastery. After the Lobkowicz family acquired the estate in 1603, the castle was transformed into the Baroque palace that still defines the skyline. Its four wings and tower recall Roudnice’s time as an important aristocratic seat. Nearby stands Hláska, the last surviving part of the old town fortifications. Beyond the Elbe plain rises Mount Říp, linked to the legend of Forefather Čech and the origins of the Czech nation. Medieval history, noble heritage and national mythology meet in this riverside town."
  },
  "es": {
    "locale": "es_ES",
    "title": "Roudnice nad Labem – el palacio barroco de Lobkowicz junto al Elba | Europe Explorer",
    "description": "Descubre Roudnice nad Labem: el palacio Lobkowicz, la torre medieval Hláska y la legendaria montaña Říp.",
    "kicker": "Una ciudad del Elba entre la historia nobiliaria y la leyenda checa",
    "lead": "El palacio Lobkowicz se alza sobre el Elba y define el perfil de Roudnice. La ciudad reúne orígenes medievales, arquitectura barroca, la antigua torre Hláska y el paisaje del monte Říp.",
    "support": "Explora en el mapa de Europe Explorer el palacio, las calles históricas, la ribera del Elba y los lugares vinculados al monte Říp.",
    "cta": "Explorar Roudnice en el mapa",
    "storyTitle": "De castillo episcopal a residencia barroca de los Lobkowicz",
    "factLabel": "¿Sabías que…?",
    "fact": "El palacio ocupa el lugar de un castillo románico de finales del siglo XII y fue reconstruido en estilo barroco entre 1652 y 1684.",
    "imageAlt": "Palacio barroco Lobkowicz en Roudnice nad Labem al anochecer",
    "back": "Volver a Europe Explorer",
    "story": "Roudnice nad Labem es una de las ciudades más antiguas de Bohemia; aparece por primera vez en documentos en 1167. Los obispos de Praga construyeron aquí un castillo románico sobre un promontorio junto al Elba. En el siglo XIV, el obispo Jan IV de Dražice impulsó la ciudad y fundó un monasterio agustino. Tras la llegada de la familia Lobkowicz en 1603, el castillo adquirió la forma barroca que hoy domina el perfil urbano. Sus cuatro alas y su torre recuerdan la época en que Roudnice fue un importante centro aristocrático. Cerca se alza Hláska, el último resto de las antiguas fortificaciones. Más allá de la llanura del Elba aparece el monte Říp, ligado a la leyenda del antepasado Čech y los orígenes del pueblo checo. Historia medieval, legado nobiliario y memoria mítica se unen aquí."
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Roudnice nad Labem – le château baroque des Lobkowicz au-dessus de l’Elbe | Europe Explorer",
    "description": "Découvrez Roudnice nad Labem, son château Lobkowicz, la tour médiévale Hláska et le mont Říp chargé de légendes.",
    "kicker": "Une ville de l’Elbe entre histoire aristocratique et légende tchèque",
    "lead": "Le château Lobkowicz domine l’Elbe et dessine la silhouette de Roudnice. La ville réunit des origines médiévales, une architecture baroque, la tour Hláska et les paysages du mont Říp.",
    "support": "Explorez sur la carte Europe Explorer le château, les rues anciennes, les berges de l’Elbe et les lieux liés au mont Říp.",
    "cta": "Explorer Roudnice sur la carte",
    "storyTitle": "Du château épiscopal à la résidence baroque des Lobkowicz",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le château occupe l’emplacement d’une forteresse romane de la fin du XIIe siècle et fut reconstruit dans le style baroque entre 1652 et 1684.",
    "imageAlt": "Château baroque des Lobkowicz à Roudnice nad Labem au crépuscule",
    "back": "Retour à Europe Explorer",
    "story": "Roudnice nad Labem compte parmi les plus anciennes villes de Bohême ; sa première mention écrite date de 1167. Les évêques de Prague firent bâtir un château roman sur un promontoire dominant l’Elbe. Au XIVe siècle, l’évêque Jan IV de Dražice favorisa l’essor de la ville et y fonda un monastère augustin. Après l’acquisition du domaine par la famille Lobkowicz en 1603, le château prit l’allure baroque. Ses quatre ailes et sa tour rappellent l’époque où Roudnice était un important siège aristocratique. À proximité se dresse Hláska, dernier vestige des anciennes fortifications. Au-delà de la plaine de l’Elbe apparaît le mont Říp, associé à la légende de l’ancêtre Čech et aux origines du peuple tchèque. Histoire médiévale, patrimoine nobiliaire et mémoire mythique s’y rencontrent."
  },
  "it": {
    "locale": "it_IT",
    "title": "Roudnice nad Labem – il castello barocco dei Lobkowicz sopra l’Elba | Europe Explorer",
    "description": "Scopri Roudnice nad Labem, il castello Lobkowicz, la torre medievale Hláska e il leggendario monte Říp.",
    "kicker": "Una città sull’Elba tra storia nobiliare e leggenda boema",
    "lead": "Il castello Lobkowicz domina l’Elba e caratterizza il profilo di Roudnice. La città unisce origini medievali, architettura barocca, l’antica torre Hláska e il paesaggio del monte Říp.",
    "support": "Esplora sulla mappa di Europe Explorer il castello, le vie storiche, le rive dell’Elba e i luoghi legati al monte Říp.",
    "cta": "Esplora Roudnice sulla mappa",
    "storyTitle": "Da castello vescovile a residenza barocca dei Lobkowicz",
    "factLabel": "Lo sapevi?",
    "fact": "Il castello sorge sul sito di una fortezza romanica della fine del XII secolo e fu ricostruito in stile barocco tra il 1652 e il 1684.",
    "imageAlt": "Castello barocco Lobkowicz a Roudnice nad Labem nella luce della sera",
    "back": "Torna a Europe Explorer",
    "story": "Roudnice nad Labem è una delle città più antiche della Boemia; la prima menzione scritta risale al 1167. I vescovi di Praga fecero costruire un castello romanico su uno sperone sopra l’Elba. Nel XIV secolo il vescovo Jan IV di Dražice favorì lo sviluppo della città e vi fondò un monastero agostiniano. Dopo l’arrivo della famiglia Lobkowicz nel 1603, il castello assunse l’aspetto barocco che ancora oggi domina il centro. Le quattro ali e la torre ricordano il periodo in cui Roudnice era un importante centro aristocratico. Poco distante si trova Hláska, l’ultimo resto delle antiche fortificazioni. Oltre la pianura dell’Elba si alza il monte Říp, legato alla leggenda del capostipite Čech e alle origini del popolo ceco. Qui si incontrano storia medievale, patrimonio nobiliare e memoria mitica."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Roudnice nad Labem – het barokke Lobkowicz-kasteel boven de Elbe | Europe Explorer",
    "description": "Ontdek Roudnice nad Labem met het Lobkowicz-kasteel, de middeleeuwse Hláska-toren en de legendarische berg Říp.",
    "kicker": "Een Elbestad vol adellijke geschiedenis en Tsjechische legenden",
    "lead": "Het Lobkowicz-kasteel torent boven de Elbe uit en bepaalt het silhouet van Roudnice. De stad verbindt middeleeuwse wortels, barokke architectuur, de oude Hláska-toren en het landschap rond de berg Říp.",
    "support": "Ontdek op de Europe Explorer-kaart het kasteel, de historische straten, de Elbe-oever en plekken die met de berg Říp verbonden zijn.",
    "cta": "Ontdek Roudnice op de kaart",
    "storyTitle": "Van bisschoppelijk kasteel tot barok residentie van de familie Lobkowicz",
    "factLabel": "Wist je dat?",
    "fact": "Het kasteel staat op de plek van een romaans fort uit de late twaalfde eeuw en werd tussen 1652 en 1684 in barokstijl herbouwd.",
    "imageAlt": "Barok Lobkowicz-kasteel in Roudnice nad Labem bij avondlicht",
    "back": "Terug naar Europe Explorer",
    "story": "Roudnice nad Labem is een van de oudste steden van Bohemen en wordt voor het eerst genoemd in 1167. De bisschoppen van Praag lieten een romaans kasteel bouwen op een rots boven de Elbe. In de veertiende eeuw stimuleerde bisschop Jan IV van Dražice de stad en stichtte hij een augustijnenklooster. Nadat de familie Lobkowicz het domein in 1603 had verworven, kreeg het kasteel een barokke vorm. De vier vleugels en de toren herinneren aan de tijd waarin Roudnice een belangrijk adellijk centrum was. Vlakbij staat Hláska, het laatst bewaarde deel van de vroegere stadsverdediging. Boven het Elbedal rijst de berg Říp op, verbonden met de legende van stamvader Čech en het ontstaan van het Tsjechische volk. Middeleeuwse geschiedenis, adellijk erfgoed en nationale mythe komen hier samen."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = region?.route ? SITE + '/' + lang + region.route : SITE + '/' + lang + '/places/czechia'
  const regionName = region?.localized_names?.[lang] || COUNTRY[lang]
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
    { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Raudnitz an der Elbe'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-roudnice-nad-labem')
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="4770"><meta property="og:image:height" content="3178">',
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
    '</style>', '</head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER / DISCOVER</span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + (region?.route || '/places/czechia/north-bohemia') + '">' + escapeHtml(regionName) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + NAME + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>' + NAME + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="4770" height="3178" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml, '</main>', '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
