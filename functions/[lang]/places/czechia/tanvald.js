import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/tanvald'
const NAME = 'Tanvald'
const CENTER = { lat: '50.7375', lon: '15.30583', zoom: '16' }
const DESTINATION = { lat: 50.7375, lon: 15.30583 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/3/3a/Tanvald%2C_Radni%C4%8Dn%C3%AD%2C_ze_%C5%A0ul%C3%ADkovy_sk%C3%A1ly.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Tanvald,_Radni%C4%8Dn%C3%AD,_ze_%C5%A0ul%C3%ADkovy_sk%C3%A1ly.jpg',
  author: 'ŠJů',
  license: 'CC BY-SA 3.0 Unported',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-north-bohemia')
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Tanvald – průmyslové město v údolí Jizerských hor | Europe Explorer",
    "description": "Poznejte Tanvald na soutoku Kamenice a Desné. Objevte secesní radnici, příběh textilního průmyslu, ozubnicovou železnici i horské vyhlídky.",
    "kicker": "Město, které vyrostlo mezi dvěma horskými údolími",
    "lead": "Tanvald nemá velké historické náměstí. Jeho příběh se odvíjí podél řek Kamenice a Desné – od dřevařské osady přes textilní průmysl až k horskému železničnímu uzlu.",
    "support": "Otevřete mapu Europe Exploreru nad centrem Tanvaldu a prozkoumejte město i cesty do Jizerských hor.",
    "cta": "Prozkoumat Tanvald na mapě",
    "storyTitle": "Z dřevařské osady průmyslovým městem",
    "factLabel": "Věděli jste?",
    "fact": "Tanvald získal městská práva v roce 1905. Jeho secesní radnice byla dokončena o čtyři roky později, v roce 1909.",
    "imageAlt": "Pohled na Tanvald a jeho secesní radnici ze Šulíkovy skály",
    "back": "Zpět na Europe Explorer",
    "story": "Tanvald nevznikl kolem velkého náměstí. Jeho podobu určila dvě horská údolí a soutok Kamenice s Desnou, kde se v druhé polovině 16. století usadila dřevařská osada zvaná Tannwald – jedlový les. První písemná zmínka pochází z roku 1611. Z lesnického a zemědělského zázemí se postupně stalo průmyslové město: v roce 1828 tu vznikla strojová přádelna bavlny a roku 1845 první mechanická tkalcovna. Železnice přivedla další rozvoj a roku 1905 získal Tanvald městská práva. Nad údolím dodnes vyniká secesní radnice dokončená roku 1909. K příběhu kraje patří také ozubnicová trať přes Kořenov, která překonává prudké horské stoupání, i vyhlídka Terezínka nad městem. Tanvald tak spojuje industriální minulost s krajinou, která zve k cestám do Jizerských hor i Krkonoš."
  },
  "de": {
    "locale": "de_DE",
    "title": "Tanvald – Industriestadt zwischen Iser- und Riesengebirge | Europe Explorer",
    "description": "Entdecken Sie Tanvald am Zusammenfluss von Kamenice und Desná: Jugendstil-Rathaus, Textilgeschichte, Zahnradbahn und Aussichtspunkte im Gebirge.",
    "kicker": "Eine Stadt zwischen zwei Gebirgstälern",
    "lead": "Tanvald hat keinen großen historischen Marktplatz. Seine Geschichte folgt den Flüssen Kamenice und Desná – von einer Holzfällersiedlung über die Textilindustrie bis zum Gebirgsbahnknoten.",
    "support": "Öffnen Sie die Europe-Explorer-Karte im Zentrum von Tanvald und entdecken Sie die Stadt und die Wege ins Isergebirge.",
    "cta": "Tanvald auf der Karte entdecken",
    "storyTitle": "Vom Holzfällerdorf zum Industriestandort",
    "factLabel": "Schon gewusst?",
    "fact": "Tanvald erhielt 1905 das Stadtrecht. Das Jugendstil-Rathaus wurde vier Jahre später, 1909, fertiggestellt.",
    "imageAlt": "Blick von Šulíkova skála auf Tanvald und das Jugendstil-Rathaus",
    "back": "Zurück zu Europe Explorer",
    "story": "Tanvald entstand nicht rund um einen großen Marktplatz. Seine Gestalt prägen zwei Gebirgstäler und der Zusammenfluss von Kamenice und Desná. In der zweiten Hälfte des 16. Jahrhunderts entstand hier eine Holzfällersiedlung namens Tannwald – Tannenwald. Die erste schriftliche Erwähnung stammt von 1611. Aus Forstwirtschaft und Landwirtschaft wurde allmählich ein Industriestandort: 1828 nahm eine mechanische Baumwollspinnerei den Betrieb auf, 1845 folgte eine Weberei. Die Bahn brachte Aufschwung; 1905 erhielt Tanvald Stadtrecht. Über dem Tal steht das Jugendstil-Rathaus, fertiggestellt 1909. Zur Geschichte der Region gehören auch die Zahnradbahn über Kořenov und der Aussichtsfelsen Terezínka. Tanvald verbindet sein industrielles Erbe mit einer Landschaft zwischen Iser- und Riesengebirge."
  },
  "en": {
    "locale": "en_US",
    "title": "Tanvald – an industrial town in the Jizera Mountains | Europe Explorer",
    "description": "Discover Tanvald where the Kamenice and Desná meet. Explore its Art Nouveau town hall, textile heritage, rack railway and mountain viewpoints.",
    "kicker": "A town shaped by two mountain valleys",
    "lead": "Tanvald has no grand historic square. Its story follows the Kamenice and Desná rivers, from a timber settlement to a textile centre and a mountain railway junction.",
    "support": "Open the Europe Explorer map over central Tanvald and explore the town and routes into the Jizera Mountains.",
    "cta": "Explore Tanvald on the map",
    "storyTitle": "From timber settlement to industrial town",
    "factLabel": "Did you know?",
    "fact": "Tanvald became a town in 1905. Its Art Nouveau town hall was completed four years later, in 1909.",
    "imageAlt": "View of Tanvald and its Art Nouveau town hall from Šulíkova skála",
    "back": "Back to Europe Explorer",
    "story": "Tanvald did not grow around a grand market square. Its shape follows two mountain valleys and the meeting of the Kamenice and Desná rivers. A timber settlement called Tannwald – fir forest – appeared here in the second half of the sixteenth century; the first written record dates from 1611. Forestry and farming gradually gave way to industry. A mechanised cotton mill opened in 1828, followed by a mechanical weaving mill in 1845. The railway brought growth, and Tanvald became a town in 1905. Its Art Nouveau town hall, completed in 1909, still stands above the valley. The area is also known for the rack railway climbing through Kořenov and Terezínka, a rocky viewpoint above town. Tanvald brings together industrial heritage and a landscape between the Jizera and Krkonoše Mountains."
  },
  "es": {
    "locale": "es_ES",
    "title": "Tanvald – ciudad industrial entre montañas | Europe Explorer",
    "description": "Descubre Tanvald, en la confluencia de los ríos Kamenice y Desná: su ayuntamiento modernista, pasado textil, ferrocarril de cremallera y miradores.",
    "kicker": "Una ciudad modelada por dos valles de montaña",
    "lead": "Tanvald no tiene una gran plaza histórica. Su historia sigue los ríos Kamenice y Desná: de asentamiento maderero a centro textil y nudo ferroviario de montaña.",
    "support": "Abre el mapa de Europe Explorer sobre el centro de Tanvald y explora la ciudad y los caminos hacia los montes Jizera.",
    "cta": "Explorar Tanvald en el mapa",
    "storyTitle": "De asentamiento maderero a ciudad industrial",
    "factLabel": "¿Sabías que…?",
    "fact": "Tanvald obtuvo el rango de ciudad en 1905. Su ayuntamiento modernista se terminó cuatro años después, en 1909.",
    "imageAlt": "Vista de Tanvald y su ayuntamiento modernista desde la roca Šulíkova",
    "back": "Volver a Europe Explorer",
    "story": "Tanvald no creció alrededor de una gran plaza. Su forma sigue dos valles de montaña y la confluencia de los ríos Kamenice y Desná. En la segunda mitad del siglo XVI surgió aquí un asentamiento maderero llamado Tannwald, «bosque de abetos»; la primera mención escrita data de 1611. La actividad forestal y agrícola dio paso a la industria. En 1828 comenzó una hilandería mecánica de algodón y, en 1845, abrió una fábrica de tejidos mecanizada. El ferrocarril impulsó el crecimiento y Tanvald obtuvo el rango de ciudad en 1905. Sobre el valle destaca el ayuntamiento modernista, terminado en 1909. La zona también es conocida por el ferrocarril de cremallera hacia Kořenov y el mirador rocoso de Terezínka. Tanvald une su pasado industrial con un paisaje entre los montes Jizera y Krkonoše."
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Tanvald – ville industrielle entre les monts de Jizera et des Géants | Europe Explorer",
    "description": "Découvrez Tanvald au confluent de la Kamenice et de la Desná : hôtel de ville Art nouveau, histoire textile, train à crémaillère et belvédères.",
    "kicker": "Une ville façonnée par deux vallées de montagne",
    "lead": "Tanvald ne possède pas de grande place historique. Son histoire suit la Kamenice et la Desná, d’un hameau forestier à un centre textile et ferroviaire de montagne.",
    "support": "Ouvrez la carte Europe Explorer sur le centre de Tanvald et découvrez la ville ainsi que les chemins vers les monts de Jizera.",
    "cta": "Explorer Tanvald sur la carte",
    "storyTitle": "Du hameau forestier à la ville industrielle",
    "factLabel": "Le saviez-vous ?",
    "fact": "Tanvald a obtenu le statut de ville en 1905. Son hôtel de ville Art nouveau fut achevé quatre ans plus tard, en 1909.",
    "imageAlt": "Vue de Tanvald et de son hôtel de ville Art nouveau depuis le rocher Šulíkova",
    "back": "Retour à Europe Explorer",
    "story": "Tanvald ne s’est pas développé autour d’une grande place. Son paysage épouse deux vallées et la confluence des rivières Kamenice et Desná. Dans la seconde moitié du XVIe siècle, un hameau de bûcherons nommé Tannwald – la forêt de sapins – s’établit ici ; la première mention écrite date de 1611. La forêt et l’agriculture cédèrent peu à peu la place à l’industrie. Une filature mécanique de coton ouvrit en 1828, puis une usine de tissage en 1845. Le chemin de fer accompagna cette croissance et Tanvald obtint le statut de ville en 1905. L’hôtel de ville Art nouveau, achevé en 1909, domine la vallée. La région est aussi connue pour sa ligne à crémaillère vers Kořenov et le belvédère rocheux de Terezínka. Tanvald associe son passé industriel à un paysage entre monts de Jizera et des Géants."
  },
  "it": {
    "locale": "it_IT",
    "title": "Tanvald – città industriale tra i Monti Iser e i Krkonoše | Europe Explorer",
    "description": "Scopri Tanvald alla confluenza dei fiumi Kamenice e Desná: municipio Art Nouveau, storia tessile, ferrovia a cremagliera e panorami montani.",
    "kicker": "Una città modellata da due valli montane",
    "lead": "Tanvald non ha una grande piazza storica. La sua storia segue i fiumi Kamenice e Desná, da insediamento di boscaioli a centro tessile e nodo ferroviario di montagna.",
    "support": "Apri la mappa di Europe Explorer sul centro di Tanvald e scopri la città e i sentieri verso i Monti Iser.",
    "cta": "Esplora Tanvald sulla mappa",
    "storyTitle": "Da insediamento di boscaioli a città industriale",
    "factLabel": "Lo sapevi?",
    "fact": "Tanvald ottenne lo status di città nel 1905. Il municipio Art Nouveau fu completato quattro anni dopo, nel 1909.",
    "imageAlt": "Veduta di Tanvald e del municipio Art Nouveau dalla roccia Šulíkova",
    "back": "Torna a Europe Explorer",
    "story": "Tanvald non si è sviluppata attorno a una grande piazza. La sua forma segue due valli montane e la confluenza dei fiumi Kamenice e Desná. Nella seconda metà del Cinquecento nacque qui un insediamento di boscaioli chiamato Tannwald, «foresta di abeti»; la prima menzione scritta risale al 1611. Le attività forestali e agricole lasciarono spazio all’industria. Nel 1828 entrò in funzione una filanda meccanica di cotone e nel 1845 aprì una tessitura meccanica. La ferrovia favorì la crescita e Tanvald ottenne lo status di città nel 1905. Sopra la valle spicca il municipio Art Nouveau, completato nel 1909. La zona è legata anche alla ferrovia a cremagliera verso Kořenov e al punto panoramico di Terezínka. Tanvald unisce il passato industriale a un paesaggio tra i Monti Iser e i Krkonoše."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Tanvald – industriestad tussen het IJzergebergte en het Reuzengebergte | Europe Explorer",
    "description": "Ontdek Tanvald aan de samenvloeiing van Kamenice en Desná: het jugendstil-stadhuis, textielverleden, tandradspoorlijn en berguitzichten.",
    "kicker": "Een stad gevormd door twee bergdalen",
    "lead": "Tanvald heeft geen groot historisch marktplein. Het verhaal volgt de rivieren Kamenice en Desná: van houthakkersnederzetting tot textielstad en spoorwegknooppunt in de bergen.",
    "support": "Open de Europe Explorer-kaart boven het centrum van Tanvald en ontdek de stad en routes naar het IJzergebergte.",
    "cta": "Ontdek Tanvald op de kaart",
    "storyTitle": "Van houthakkersnederzetting tot industriestad",
    "factLabel": "Wist je dat?",
    "fact": "Tanvald kreeg in 1905 stadsrechten. Het jugendstil-stadhuis werd vier jaar later, in 1909, voltooid.",
    "imageAlt": "Uitzicht op Tanvald en het jugendstil-stadhuis vanaf de rots Šulíkova",
    "back": "Terug naar Europe Explorer",
    "story": "Tanvald groeide niet rond een groot marktplein. De stad volgt twee bergdalen en de samenvloeiing van de rivieren Kamenice en Desná. In de tweede helft van de zestiende eeuw ontstond hier een nederzetting van houthakkers met de naam Tannwald – dennenbos. De eerste schriftelijke vermelding dateert uit 1611. Bosbouw en landbouw maakten geleidelijk plaats voor industrie. In 1828 begon een gemechaniseerde katoenspinnerij te werken; in 1845 volgde een weverij. De spoorweg bracht groei en in 1905 kreeg Tanvald stadsrechten. Boven het dal staat het jugendstil-stadhuis, voltooid in 1909. Ook de tandradspoorlijn via Kořenov en het rotsuitzicht Terezínka horen bij de streek. Tanvald verbindt zijn industriële verleden met een landschap tussen het IJzergebergte en het Reuzengebergte."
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
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Tannwald'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-tanvald')
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="3264"><meta property="og:image:height" content="2448">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\\\u003c') + '</script>',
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
    '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + (region?.route || '/places/czechia/north-bohemia') + '">' + escapeHtml(region?.localized_names?.[lang] || COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + NAME + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>' + NAME + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="3264" height="2448" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml, '</main>', '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
