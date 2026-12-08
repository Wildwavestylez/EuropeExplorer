import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/vodnany'
const NAME = 'Vodňany'
// The map frame keeps the historic square, church and old millrace in one visitor-friendly view.
const CENTER = { lat: '49.148164', lon: '14.175874', zoom: '16' }
const DESTINATION = { lat: 49.148164, lon: 14.175874 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Vod%C5%88any_N%C3%A1m%C4%9Bst%C3%AD_Svobody_s_kostelem.jpg?width=960',
  filePage: 'https://commons.wikimedia.org/wiki/File:Vod%C5%88any_N%C3%A1m%C4%9Bst%C3%AD_Svobody_s_kostelem.jpg',
  author: 'Dobroš',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-south-bohemia')
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Vodňany – České Benátky, rybníkářská tradice a středověké hradby | Europe Explorer",
    "description": "Objevte Vodňany: historické náměstí, kostel Narození Panny Marie, zbytky hradeb, mlýnský náhon a staletou tradici jihočeského rybníkářství.",
    "kicker": "České Benátky, kde se historie odráží v hladinách rybníků",
    "lead": "Vodňany spojují středověké královské město s krajinou rybníků a řekou Blanicí. Za pravidelným náměstím, dochovanými baštami a kamenným mostem se skrývá příběh rybářského města, jehož tradice sahá hluboko do minulosti.",
    "support": "Prozkoumejte historické centrum, městské opevnění i vodní krajinu kolem Vodňan na mapě Europe Exploreru.",
    "cta": "Prozkoumat Vodňany na mapě",
    "storyTitle": "Město, které vyrostlo z vody a rybníků",
    "story": "Vodňany vyrostly ve druhé polovině 13. století v mokřinaté rovině kolem řeky Blanice, na obchodní cestě z Prachatic do Prahy. Jméno souvisí se starým označením Vodná – místem, kde byla voda po celý rok. Král Jan Lucemburský udělil městu privilegia roku 1336 a kolem roku 1400 už patřilo mezi královská města. Jeho skutečnou zvláštností se stalo rybníkářství: od druhé poloviny 15. do 16. století spravovaly Vodňany až třicet rybníků. Dochované knihy o násadách, výlovech a prodeji ryb z let 1589–1615 dnes uchovává městské muzeum. Historické jádro si zachovalo pravidelný půdorys i části hradeb s baštami z 15. století. Nad náměstím se zvedá kostel Narození Panny Marie a nedaleký kamenný most přes mlýnský náhon dal místu přezdívku Vodňanské Benátky.",
    "factLabel": "Věděli jste?",
    "fact": "V době největšího rozmachu rybníkářství spravovaly Vodňany až třicet rybníků. Městské muzeum uchovává historické záznamy o výlovech a prodeji ryb z let 1589–1615.",
    "imageAlt": "Náměstí Svobody s kostelem Narození Panny Marie ve Vodňanech",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Vodňany – das böhmische Venedig, Fischteiche und mittelalterliche Mauern | Europe Explorer",
    "description": "Entdecken Sie Vodňany: den historischen Marktplatz, die Marienkirche, mittelalterliche Befestigungen und die jahrhundertealte südböhmische Teichwirtschaft.",
    "kicker": "Das böhmische Venedig zwischen Teichen und Geschichte",
    "lead": "Vodňany verbindet eine mittelalterliche Königsstadt mit der Teichlandschaft und dem Fluss Blanice. Hinter dem regelmäßigen Marktplatz, erhaltenen Bastionen und einer alten Steinbrücke verbirgt sich die Geschichte eines traditionsreichen Fischereizentrums.",
    "support": "Entdecken Sie die Altstadt, die Befestigungsreste und die Wasserlandschaft rund um Vodňany auf der Europe-Explorer-Karte.",
    "cta": "Vodňany auf der Karte entdecken",
    "storyTitle": "Eine Stadt, geprägt von Wasser und Fischteichen",
    "story": "Vodňany entstand in der zweiten Hälfte des 13. Jahrhunderts in der feuchten Niederung der Blanice, an einer Handelsstraße von Prachatice nach Prag. König Johann von Luxemburg verlieh der Stadt 1336 wichtige Privilegien. Ihre besondere Identität prägte die Teichwirtschaft: Vom späten 15. bis ins 16. Jahrhundert verwaltete die Stadt bis zu dreißig Fischteiche. Erhaltene Bücher über Besatz, Abfischung und Fischverkauf aus den Jahren 1589 bis 1615 bewahrt heute das Stadtmuseum. Die Altstadt hat ihren regelmäßigen Grundriss sowie Reste der Stadtmauer und Bastionen aus dem 15. Jahrhundert bewahrt. Über dem Platz erhebt sich die Marienkirche; unweit davon führt eine steinerne Brücke über den Mühlgraben – ein Winkel, der als „Venedig von Vodňany“ bekannt ist.",
    "factLabel": "Schon gewusst?",
    "fact": "In der Blütezeit der Teichwirtschaft verwaltete Vodňany bis zu dreißig Fischteiche. Das Stadtmuseum bewahrt historische Aufzeichnungen über Abfischung und Fischverkauf aus den Jahren 1589 bis 1615.",
    "imageAlt": "Der Freiheitsplatz mit der Marienkirche in Vodňany",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Vodňany – Bohemian Venice, historic fishponds and medieval walls | Europe Explorer",
    "description": "Discover Vodňany: its historic square, Church of the Nativity, medieval fortifications, old millrace and centuries-old South Bohemian fish-farming heritage.",
    "kicker": "Bohemian Venice, where water shaped the town",
    "lead": "Vodňany brings together a medieval royal town, the Blanice River and a landscape of fishponds. Beyond its regular market square, surviving bastions and old stone bridge lies the story of a community shaped by fishing and water for centuries.",
    "support": "Explore the historic centre, remnants of the town walls and the pond landscape around Vodňany on the Europe Explorer map.",
    "cta": "Explore Vodňany on the map",
    "storyTitle": "A town shaped by water and fishponds",
    "story": "Vodňany grew in the second half of the 13th century in the wetlands of the Blanice River, beside a trade route from Prachatice towards Prague. King John of Luxembourg granted the town privileges in 1336. Its lasting identity came from fish farming. From the late 15th through the 16th century, the town managed as many as thirty fishponds. Surviving registers recording fish stocking, harvests and sales from 1589 to 1615 are now preserved by the Town Museum. The old centre retains its regular medieval plan and fragments of town walls with square bastions from the 15th century. The Church of the Nativity of the Virgin Mary rises above the square, while a nearby stone bridge crosses the old millrace at a picturesque spot known as the Venice of Vodňany.",
    "factLabel": "Did you know?",
    "fact": "At the height of its fish-farming era, Vodňany managed as many as thirty ponds. The Town Museum preserves historic registers of fish harvests and sales dating from 1589 to 1615.",
    "imageAlt": "Freedom Square and the Church of the Nativity in Vodňany",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Vodňany – la Venecia de Bohemia, estanques y murallas medievales | Europe Explorer",
    "description": "Descubre Vodňany: su plaza histórica, la iglesia de la Natividad, las fortificaciones medievales y la tradición piscícola de Bohemia del Sur.",
    "kicker": "La Venecia de Bohemia, entre estanques e historia",
    "lead": "Vodňany reúne una antigua ciudad real medieval, el río Blanice y un paisaje de estanques. Tras su plaza regular, los bastiones conservados y un viejo puente de piedra se descubre la historia de una localidad marcada durante siglos por la pesca.",
    "support": "Explora el centro histórico, los restos de las murallas y el paisaje de estanques de Vodňany en el mapa de Europe Explorer.",
    "cta": "Explorar Vodňany en el mapa",
    "storyTitle": "Una ciudad marcada por el agua y los estanques",
    "story": "Vodňany nació en la segunda mitad del siglo XIII, entre los humedales del río Blanice y junto a una ruta comercial que unía Prachatice con Praga. El rey Juan de Luxemburgo concedió privilegios a la población en 1336. Su identidad procede sobre todo de la piscicultura. Desde finales del siglo XV hasta el XVI, la ciudad llegó a administrar hasta treinta estanques. El museo conserva registros de siembra, capturas y venta de pescado de 1589–1615. El centro histórico mantiene su trazado regular y restos de murallas y bastiones del siglo XV. Sobre la plaza destaca la iglesia de la Natividad de la Virgen María; cerca, un puente de piedra cruza el antiguo canal del molino en un rincón conocido como la Venecia de Vodňany. La pesca marcó tanto su economía como el paisaje cotidiano.",
    "factLabel": "¿Sabías que…?",
    "fact": "En su época de mayor auge piscícola, Vodňany llegó a administrar hasta treinta estanques. El museo municipal conserva registros históricos de capturas y ventas de pescado de 1589 a 1615.",
    "imageAlt": "La plaza de la Libertad y la iglesia de la Natividad en Vodňany",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Vodňany – la Venise de Bohême, étangs et remparts médiévaux | Europe Explorer",
    "description": "Découvrez Vodňany : sa place historique, l’église de la Nativité, les fortifications médiévales et la tradition piscicole de Bohême du Sud.",
    "kicker": "La Venise de Bohême, entre étangs et mémoire",
    "lead": "Vodňany associe une ancienne ville royale médiévale, la rivière Blanice et un paysage d’étangs. Derrière sa grande place régulière, ses bastions conservés et son vieux pont de pierre se raconte l’histoire d’une ville façonnée par la pêche.",
    "support": "Explorez le centre historique, les vestiges des remparts et les étangs autour de Vodňany sur la carte Europe Explorer.",
    "cta": "Explorer Vodňany sur la carte",
    "storyTitle": "Une ville façonnée par l’eau et les étangs",
    "story": "Vodňany s’est développée dans la seconde moitié du XIIIe siècle au milieu des zones humides de la Blanice, sur une route commerciale reliant Prachatice à Prague. Le roi Jean de Luxembourg accorda à la ville des privilèges en 1336. Son identité s’est surtout construite autour de la pisciculture. De la fin du XVe au XVIe siècle, la ville gérait jusqu’à trente étangs. Des registres sur les alevins, les pêches et les ventes de poissons entre 1589 et 1615 sont aujourd’hui conservés par le musée municipal. Le centre ancien a gardé son plan régulier ainsi que des vestiges de remparts et des bastions carrés du XVe siècle. L’église de la Nativité de la Vierge domine la place ; tout près, un pont de pierre franchit l’ancien canal du moulin, dans un lieu surnommé la Venise de Vodňany.",
    "factLabel": "Le saviez-vous ?",
    "fact": "À l’apogée de la pisciculture, Vodňany gérait jusqu’à trente étangs. Le musée municipal conserve des registres historiques sur les pêches et les ventes de poissons datant de 1589 à 1615.",
    "imageAlt": "La place de la Liberté et l’église de la Nativité à Vodňany",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Vodňany – la Venezia di Boemia, stagni e mura medievali | Europe Explorer",
    "description": "Scopri Vodňany: la piazza storica, la chiesa della Natività, le fortificazioni medievali e la tradizione della piscicoltura della Boemia meridionale.",
    "kicker": "La Venezia di Boemia, tra acqua e storia",
    "lead": "Vodňany unisce un’antica città regia medievale, il fiume Blanice e un paesaggio di stagni. Dietro la piazza regolare, i bastioni conservati e il vecchio ponte in pietra si cela la storia di una comunità legata da secoli alla pesca.",
    "support": "Esplora il centro storico, i resti delle mura e il paesaggio degli stagni intorno a Vodňany sulla mappa di Europe Explorer.",
    "cta": "Esplora Vodňany sulla mappa",
    "storyTitle": "Una città plasmata dall’acqua e dagli stagni",
    "story": "Vodňany si sviluppò nella seconda metà del XIII secolo tra le zone umide della Blanice, lungo una via commerciale che collegava Prachatice a Praga. Nel 1336 il re Giovanni di Lussemburgo concesse alla città importanti privilegi. La sua identità nacque però dalla piscicoltura. Dalla fine del XV al XVI secolo, la città amministrava fino a trenta stagni. I registri sull’immissione degli avannotti, le catture e la vendita del pesce tra il 1589 e il 1615 sono oggi custoditi dal museo cittadino. Il centro storico conserva l’impianto regolare medievale e resti delle mura e dei bastioni quadrati del XV secolo. Sulla piazza domina la chiesa della Natività della Vergine; poco lontano, un ponte in pietra attraversa il vecchio canale del mulino, in un angolo chiamato la Venezia di Vodňany.",
    "factLabel": "Lo sapevi?",
    "fact": "Nel periodo di massimo splendore della piscicoltura, Vodňany amministrava fino a trenta stagni. Il museo cittadino conserva registri storici delle catture e della vendita del pesce risalenti al 1589–1615.",
    "imageAlt": "Piazza della Libertà e la chiesa della Natività a Vodňany",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Vodňany – het Venetië van Bohemen, visvijvers en middeleeuwse muren | Europe Explorer",
    "description": "Ontdek Vodňany: het historische plein, de Mariakerk, middeleeuwse vestingwerken en de eeuwenoude Zuid-Boheemse viskweektraditie.",
    "kicker": "Het Venetië van Bohemen, gevormd door water",
    "lead": "Vodňany verbindt een middeleeuwse koningsstad met de Blanice en een landschap vol visvijvers. Achter het regelmatige marktplein, de bewaarde bastions en de oude stenen brug schuilt het verhaal van een plaats die eeuwenlang door de visserij werd gevormd.",
    "support": "Ontdek de historische binnenstad, de resten van de stadsmuur en de vijverlandschappen rond Vodňany op de Europe Explorer-kaart.",
    "cta": "Ontdek Vodňany op de kaart",
    "storyTitle": "Een stad gevormd door water en visvijvers",
    "story": "Vodňany ontstond in de tweede helft van de 13e eeuw in het waterrijke dal van de Blanice, langs een handelsroute van Prachatice naar Praag. Koning Jan van Luxemburg verleende de stad in 1336 privileges; rond 1400 hoorde zij al bij de koninklijke steden. Haar karakter werd vooral gevormd door de viskweek. Vanaf het einde van de 15e tot en met de 16e eeuw beheerde de stad tot dertig visvijvers. Registers over visuitzet, vangsten en verkoop uit 1589–1615 worden nu bewaard door het stadsmuseum. De oude kern heeft haar regelmatige middeleeuwse stratenplan behouden, evenals resten van de stadsmuur en vierkante bastions uit de 15e eeuw. Boven het plein staat de Geboortekerk van Maria; vlakbij overspant een stenen brug de oude molenbeek, op een plek die het Venetië van Vodňany wordt genoemd.",
    "factLabel": "Wist je dat?",
    "fact": "Op het hoogtepunt van de viskweek beheerde Vodňany tot dertig vijvers. Het stadsmuseum bewaart historische registers over visvangst en verkoop uit de jaren 1589–1615.",
    "imageAlt": "Het Vrijheidsplein met de Geboortekerk van Maria in Vodňany",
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
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Vodnany', 'Aquileia Bohemorum'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-vodnany')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="960"><meta property="og:image:height" content="1280">',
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="960" height="1280" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}