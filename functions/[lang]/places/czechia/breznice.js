import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/breznice'
const NAME = 'Březnice'
// Editorial facts checked against the municipal information centre and Brdy-Podbrdsko tourism portal.
const CENTER = { lat: '49.5574331', lon: '13.9504147', zoom: '16' }
const DESTINATION = { lat: 49.5574331, lon: 13.9504147 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/B%C5%99eznice%2C_z%C3%A1mek.jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:B%C5%99eznice,_z%C3%A1mek.jpg',
  author: 'Aktron',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
// The regional breadcrumb is contextual; Central Bohemia keeps its own curated hub-card selection.
const region = regionRegistry.regions.find(item => item.id === 'cz-central-bohemia')
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Březnice – renesanční zámek, tajná svatba a Lokšanská knihovna | Europe Explorer",
    "description": "Objevte Březnici: renesanční zámek s Lokšanskou knihovnou, příběh Filipíny Welserové, židovskou čtvrť Lokšany i historické centrum.",
    "kicker": "Renesanční příběhy, které zůstaly ve zdech malého města",
    "lead": "Březnice spojuje renesanční zámek, příběh tajné lásky Filipíny Welserové a jedinečnou stopu židovské komunity. Její historické centrum překvapí na každém kroku.",
    "support": "Prozkoumejte zámek, Lokšanskou knihovnu, židovskou čtvrť, historické mosty i další místa Březnice na mapě Europe Exploreru.",
    "cta": "Prozkoumat Březnici na mapě",
    "storyTitle": "Zámek, tajná svatba a příběhy několika komunit",
    "story": "Březnice vyrostla u obchodní cesty mezi středními a jižními Čechami. Ve 13. století zde stála tvrz rodu Buziců a tržní městečko je písemně doloženo roku 1327. Hrad později zažil husitské války; v 16. století jej Lokšanové přestavěli na renesanční zámek. Právě zde se tajně vzali Filipína Welserová a arcivévoda Ferdinand Tyrolský. V zámecké věži se dochovala Lokšanská knihovna z roku 1558, nejstarší zámecký knihovní sál v Čechách zachovaný v původní podobě. Historické centrum doplňuje jezuitský kostel a židovská čtvrť Lokšany se synagogou z 18. století. Kamenný most přes Vlčavu a barokní pivovar připomínají řemeslnou minulost; pivo se tu vařilo už roku 1506. Březnice tak propojuje šlechtické příběhy s dějinami židovské komunity i každodenním životem města.",
    "factLabel": "Věděli jste?",
    "fact": "V zámecké věži se dochovala Lokšanská knihovna z roku 1558, považovaná za nejstarší zámecký knihovní sál v Čechách zachovaný v původní podobě.",
    "imageAlt": "Renesanční zámek Březnice s výraznou věží a sgrafitovou fasádou",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Březnice – Renaissanceschloss, geheime Hochzeit und Lokšanská-Bibliothek | Europe Explorer",
    "description": "Entdecken Sie Březnice mit Renaissance-Schloss, der Geschichte von Philippine Welser, der Lokšanská-Bibliothek und dem jüdischen Viertel Lokšany.",
    "kicker": "Renaissancegeschichten in einer böhmischen Kleinstadt",
    "lead": "Březnice verbindet ein Renaissance-Schloss mit einer geheimen Liebesgeschichte und dem Erbe einer jüdischen Gemeinde. Die historische Altstadt überrascht auf Schritt und Tritt.",
    "support": "Entdecken Sie das Schloss, die Lokšanská-Bibliothek, das jüdische Viertel und weitere historische Orte auf der Europe-Explorer-Karte.",
    "cta": "Březnice auf der Karte entdecken",
    "storyTitle": "Ein Schloss und die Geschichten mehrerer Gemeinschaften",
    "story": "Březnice entstand an einer Handelsstraße zwischen Mittel- und Südböhmen. Eine Burg der Familie Buzic ist im 13. Jahrhundert belegt; 1327 erscheint der Marktort erstmals in den Quellen. Im 16. Jahrhundert bauten die Lokšans die Burg zum Renaissance-Schloss um. Hier heirateten Philippine Welser und Erzherzog Ferdinand von Tirol heimlich. Die Lokšanská-Bibliothek von 1558 blieb im Schlossturm in ihrer ursprünglichen Form erhalten und gilt als ältester Schlossbibliothekssaal Böhmens. Zur Altstadt zählen die Jesuitenkirche und das jüdische Viertel Lokšany mit seiner Synagoge aus dem 18. Jahrhundert. Die steinerne Brücke über die Vlčava und die barocke Brauerei ergänzen das Bild; Bier wurde in Březnice bereits 1506 gebraut. So treffen hier Adelsgeschichte, jüdisches Erbe und altes Handwerk aufeinander.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Lokšanská-Bibliothek im Schlossturm stammt aus dem Jahr 1558 und ist in ihrer ursprünglichen Gestalt erhalten.",
    "imageAlt": "Renaissance-Schloss Březnice mit seinem markanten Turm und der Sgraffitofassade",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Březnice – Renaissance Castle, a Secret Marriage and the Lokšanská Library | Europe Explorer",
    "description": "Explore Březnice, its Renaissance castle, the story of Philippine Welser, the Lokšanská Library and the historic Jewish quarter of Lokšany.",
    "kicker": "Renaissance stories preserved in a small Bohemian town",
    "lead": "Březnice brings together a Renaissance castle, a secret love story and the heritage of a Jewish community. Its historic centre holds surprises at every turn.",
    "support": "Explore the castle, Lokšanská Library, Jewish quarter, historic bridge and other places in Březnice on the Europe Explorer map.",
    "cta": "Explore Březnice on the map",
    "storyTitle": "A castle and the stories of several communities",
    "story": "Březnice grew along a trade route between Central and South Bohemia. A stronghold of the Buzic family stood here in the 13th century, and the market town is documented in 1327. In the 16th century, the Lokšans rebuilt the castle as a Renaissance residence. It was here that Philippine Welser and Archduke Ferdinand of Tyrol secretly married. The tower preserves the Lokšanská Library of 1558, the oldest chateau library hall in Bohemia to survive in its original form. The historic centre also includes the Jesuit church and the Jewish quarter of Lokšany with its 18th-century synagogue. A stone bridge across the Vlčava and a Baroque brewery recall the town’s craft heritage; beer was brewed here as early as 1506. Březnice brings together aristocratic stories, Jewish heritage and the everyday character of a small Bohemian town.",
    "factLabel": "Did you know?",
    "fact": "The Lokšanská Library in the castle tower dates from 1558 and has survived in its original form.",
    "imageAlt": "Renaissance Březnice Castle with its distinctive tower and sgraffito façade",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Březnice – castillo renacentista, una boda secreta y la biblioteca Lokšanská | Europe Explorer",
    "description": "Descubre Březnice: su castillo renacentista, la historia de Filipina Welser, la biblioteca Lokšanská y el barrio judío de Lokšany.",
    "kicker": "Historias renacentistas en una pequeña ciudad de Bohemia",
    "lead": "Březnice reúne un castillo renacentista, una historia de amor secreta y el legado de una comunidad judía. Su centro histórico sorprende a cada paso.",
    "support": "Explora el castillo, la biblioteca Lokšanská, el barrio judío, el puente histórico y otros lugares de Březnice en el mapa de Europe Explorer.",
    "cta": "Explorar Březnice en el mapa",
    "storyTitle": "Un castillo y las historias de varias comunidades",
    "story": "Březnice creció junto a una ruta comercial entre Bohemia Central y Bohemia del Sur. En el siglo XIII existía aquí una fortaleza de la familia Buzic y el mercado aparece documentado en 1327. En el siglo XVI, los Lokšan transformaron el castillo en una residencia renacentista. Aquí se casaron en secreto Filipina Welser y el archiduque Fernando del Tirol. En la torre se conserva la biblioteca Lokšanská de 1558, la sala bibliotecaria palaciega más antigua de Bohemia preservada en su forma original. El centro histórico reúne la iglesia jesuita y el barrio judío de Lokšany con su sinagoga del siglo XVIII. Un puente de piedra sobre el río Vlčava y una cervecería barroca recuerdan la tradición artesanal; aquí se elaboraba cerveza ya en 1506. Březnice enlaza historias nobiliarias, memoria judía y vida cotidiana de una pequeña ciudad bohemia.",
    "factLabel": "¿Sabías que…?",
    "fact": "La biblioteca Lokšanská, situada en la torre del castillo, data de 1558 y conserva su forma original.",
    "imageAlt": "Castillo renacentista de Březnice con su torre y fachada esgrafiada",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Březnice – château Renaissance, mariage secret et bibliothèque Lokšanská | Europe Explorer",
    "description": "Découvrez Březnice, son château Renaissance, l’histoire de Philippine Welser, la bibliothèque Lokšanská et le quartier juif de Lokšany.",
    "kicker": "Des récits de la Renaissance dans une petite ville de Bohême",
    "lead": "Březnice associe un château Renaissance, une histoire d’amour secrète et l’héritage d’une communauté juive. Son centre historique réserve bien des surprises.",
    "support": "Explorez le château, la bibliothèque Lokšanská, le quartier juif, le pont historique et les autres lieux de Březnice sur la carte Europe Explorer.",
    "cta": "Explorer Březnice sur la carte",
    "storyTitle": "Un château et les histoires de plusieurs communautés",
    "story": "Březnice s’est développée le long d’une route commerciale entre la Bohême centrale et la Bohême du Sud. Une forteresse de la famille Buzic existait ici au XIIIe siècle ; le bourg marchand est attesté en 1327. Au XVIe siècle, les Lokšan transformèrent le château en résidence Renaissance. C’est ici que Philippine Welser et l’archiduc Ferdinand de Tyrol se marièrent secrètement. La bibliothèque Lokšanská de 1558 subsiste dans la tour et reste la plus ancienne salle de bibliothèque seigneuriale de Bohême conservée dans son état d’origine. Le centre historique comprend l’église des Jésuites et le quartier juif de Lokšany avec sa synagogue du XVIIIe siècle. Un pont de pierre sur la Vlčava et une brasserie baroque rappellent les traditions artisanales ; on brassait déjà de la bière ici en 1506. Březnice réunit histoire aristocratique, mémoire juive et vie quotidienne d’une petite ville de Bohême.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La bibliothèque Lokšanská, dans la tour du château, date de 1558 et a conservé son aménagement d’origine.",
    "imageAlt": "Château Renaissance de Březnice, sa tour caractéristique et sa façade à sgraffites",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Březnice – castello rinascimentale, matrimonio segreto e biblioteca Lokšanská | Europe Explorer",
    "description": "Scopri Březnice: il castello rinascimentale, la storia di Filipina Welser, la biblioteca Lokšanská e il quartiere ebraico di Lokšany.",
    "kicker": "Storie rinascimentali in una piccola città boema",
    "lead": "Březnice unisce un castello rinascimentale, una storia d’amore segreta e l’eredità di una comunità ebraica. Il centro storico riserva sorprese a ogni passo.",
    "support": "Esplora il castello, la biblioteca Lokšanská, il quartiere ebraico, il ponte storico e gli altri luoghi di Březnice sulla mappa Europe Explorer.",
    "cta": "Esplora Březnice sulla mappa",
    "storyTitle": "Un castello e le storie di diverse comunità",
    "story": "Březnice nacque lungo una via commerciale tra la Boemia centrale e quella meridionale. Nel XIII secolo qui sorgeva una fortezza della famiglia Buzic; il borgo di mercato è documentato dal 1327. Nel XVI secolo i Lokšan trasformarono il castello in una residenza rinascimentale. Qui si sposarono in segreto Filipina Welser e l’arciduca Ferdinando del Tirolo. Nella torre si conserva la biblioteca Lokšanská del 1558, la più antica sala bibliotecaria di un castello boemo giunta fino a noi nella forma originaria. Il centro storico comprende la chiesa dei Gesuiti e il quartiere ebraico di Lokšany con la sinagoga del XVIII secolo. Un ponte in pietra sulla Vlčava e un birrificio barocco ricordano le tradizioni artigiane; qui si produceva birra già nel 1506. Březnice unisce storia nobiliare, memoria ebraica e vita quotidiana di una piccola città boema.",
    "factLabel": "Lo sapevi?",
    "fact": "La biblioteca Lokšanská, nella torre del castello, risale al 1558 e conserva la sua struttura originaria.",
    "imageAlt": "Castello rinascimentale di Březnice con la sua torre e la facciata a sgraffito",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Březnice – renaissancekasteel, geheim huwelijk en de Lokšanská-bibliotheek | Europe Explorer",
    "description": "Ontdek Březnice met het renaissancekasteel, het verhaal van Philippine Welser, de Lokšanská-bibliotheek en de historische Joodse wijk Lokšany.",
    "kicker": "Renaissanceverhalen in een kleine Boheemse stad",
    "lead": "Březnice verbindt een renaissancekasteel met een geheime liefdesgeschiedenis en het erfgoed van een Joodse gemeenschap. Het historische centrum verrast op elke hoek.",
    "support": "Ontdek het kasteel, de Lokšanská-bibliotheek, de Joodse wijk, de historische brug en andere plekken in Březnice op de Europe Explorer-kaart.",
    "cta": "Ontdek Březnice op de kaart",
    "storyTitle": "Een kasteel en de verhalen van verschillende gemeenschappen",
    "story": "Březnice ontstond langs een handelsroute tussen Midden- en Zuid-Bohemen. In de 13e eeuw stond hier een burcht van de familie Buzic; de marktplaats wordt vanaf 1327 schriftelijk vermeld. In de 16e eeuw verbouwde de familie Lokšan het kasteel tot een renaissanceverblijf. Hier trouwden Philippine Welser en aartshertog Ferdinand van Tirol in het geheim. In de kasteeltoren bleef de Lokšanská-bibliotheek uit 1558 bewaard, de oudste kasteelbibliotheekzaal in Bohemen die haar oorspronkelijke vorm heeft behouden. Het historische centrum omvat de jezuïetenkerk en de Joodse wijk Lokšany met haar synagoge uit de 18e eeuw. Een stenen brug over de Vlčava en een barokke brouwerij herinneren aan het ambachtelijke verleden; hier werd al in 1506 bier gebrouwen. Březnice verbindt adellijke verhalen, Joods erfgoed en het dagelijks leven van een kleine Boheemse stad.",
    "factLabel": "Wist je dat?",
    "fact": "De Lokšanská-bibliotheek in de kasteeltoren dateert uit 1558 en is in haar oorspronkelijke vorm bewaard gebleven.",
    "imageAlt": "Renaissancekasteel Březnice met de karakteristieke toren en sgrafitto-gevel",
    "back": "Terug naar Europe Explorer"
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
  const regionName = region?.localized_names?.[lang] || 'Central Bohemia'
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
    { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Bresnitz', 'Breznice'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-breznice')
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="853"><meta property="og:image:height" content="1280">',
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
    '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + (region?.route || '/places/czechia/central-bohemia') + '">' + escapeHtml(regionName) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + NAME + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>' + NAME + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="853" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml, '</main>', '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
