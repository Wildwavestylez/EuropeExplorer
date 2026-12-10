import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/podborany'
const NAME = 'Podbořany'
const CENTER = { lat: '50.22947', lon: '13.41199', zoom: '16' }
const DESTINATION = { lat: 50.22947, lon: 13.41199 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kostel_sv._Petra_a_Pavla_v_Podbo%C5%99anech.JPG?width=1500',
  filePage: 'https://commons.wikimedia.org/wiki/File:Kostel_sv._Petra_a_Pavla_v_Podbo%C5%99anech.JPG',
  author: 'Rudi84',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-north-bohemia')
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Podbořany – město obchodních cest, barokních památek a vrchu Rubín | Europe Explorer',
    description: 'Objevte Podbořany: kostel sv. Petra a Pavla, barokní radnici, příběh obchodní cesty do Saska i pravěké naleziště na vrchu Rubín.',
    kicker: 'Město na staré cestě do Saska',
    lead: 'Podbořany vyrostly na obchodní cestě do Saska. Jejich příběh spojuje městská privilegia, barokní památky, porcelánovou tradici a dávnou minulost vrchu Rubín.',
    support: 'Na mapě Europe Exploreru prozkoumejte historické Podbořany, jejich památky i zajímavá místa v okolní krajině.',
    cta: 'Prozkoumat Podbořany na mapě',
    storyTitle: 'Od solné cesty k porcelánové tradici',
    story: 'Podbořany se v písemných pramenech objevují ve 14. století. Ležely na obchodní cestě přes Přísečnický průsmyk do Saska, a proto páni z Gutštejna udělili městečku právo pořádat středeční trhy, obchodovat se solí a užívat znak s parožím ze svého erbu. Roku 1575 Kryštof Šlik privilegia rozšířil; jednání městského soudu se měla konat v češtině. Starší podobu města připomíná barokní bývalá radnice z roku 1751, dnes muzeum, a kostel sv. Petra a Pavla vystavěný roku 1781. V 19. století přinesla železnice nové spojení, těžba kaolinu a výroba porcelánu zahájená roku 1895 průmyslový rozvoj. Nad městem se zvedá vrch Rubín, archeologicky významné místo s osídlením sahajícím hluboko do pravěku. Podbořany tak spojují obchodní minulost, pohraniční identitu a krajinu s mnohem staršími dějinami.',
    factLabel: 'Věděli jste?',
    fact: 'Městský znak s parožím připomíná pány z Gutštejna, kteří Podbořanům udělili tržní práva.',
    imageAlt: 'Pozdně barokní kostel svatého Petra a Pavla v Podbořanech',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Podbořany (Podersam) – Handelsgeschichte, Barock und der Berg Rubín | Europe Explorer',
    description: 'Entdecken Sie Podbořany mit der St.-Peter-und-Paul-Kirche, dem barocken Rathaus, seiner Handelsgeschichte und dem archäologischen Berg Rubín.',
    kicker: 'Eine Stadt an der alten Handelsstraße nach Sachsen',
    lead: 'Podbořany, historisch auch Podersam genannt, entstand an einer Handelsstraße nach Sachsen. Stadtprivilegien, barocke Bauwerke und die Porzellantradition prägen seine Geschichte.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte die historischen Orte von Podbořany und die Landschaft der Umgebung.',
    cta: 'Podbořany auf der Karte entdecken',
    storyTitle: 'Von der Salzstraße zur Porzellantradition',
    story: 'Podersam erscheint im 14. Jahrhundert in schriftlichen Quellen. Die Herren von Guttenstein verliehen dem Ort an der Handelsstraße nach Sachsen das Recht auf einen Mittwochsmarkt und den Salzhandel. 1575 erweiterte Christoph Schlick die Privilegien; Verhandlungen vor dem Stadtgericht sollten auf Tschechisch stattfinden. An die ältere Stadt erinnern das barocke Rathaus von 1751, heute ein Museum, und die 1781 errichtete St.-Peter-und-Paul-Kirche. Im 19. Jahrhundert brachte die Eisenbahn neue Verbindungen; Kaolinabbau und die 1895 begonnene Porzellanherstellung förderten die Industrie. Über der Stadt erhebt sich der Berg Rubín, ein archäologisch bedeutender Ort mit Spuren vorgeschichtlicher Besiedlung. Podersam erzählt von Handel, Grenzidentität und einer Landschaft mit viel älterer Geschichte.',
    factLabel: 'Schon gewusst?',
    fact: 'Das Stadtwappen mit dem Hirschgeweih erinnert an die Herren von Guttenstein, die Podersam wichtige Marktprivilegien verliehen.',
    imageAlt: 'Die spätbarocke St.-Peter-und-Paul-Kirche in Podbořany',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Podbořany – a Bohemian market town, Baroque heritage and Rubín Hill | Europe Explorer',
    description: 'Explore Podbořany, its Church of Saints Peter and Paul, Baroque town hall, historic trade links with Saxony and prehistoric Rubín Hill.',
    kicker: 'A market town on the old road to Saxony',
    lead: 'Podbořany grew along a historic trade route towards Saxony. Its story brings together medieval market rights, Baroque landmarks, porcelain-making and the ancient hill of Rubín.',
    support: 'Explore Podbořany’s historic places, landmarks and surrounding landscape on the Europe Explorer map.',
    cta: 'Explore Podbořany on the map',
    storyTitle: 'From a salt-trading route to porcelain',
    story: 'Podbořany appears in written sources in the fourteenth century. The lords of Gutštejn encouraged the town on the trade route towards Saxony, granting it a Wednesday market and the right to trade in salt. In 1575, Kryštof Šlik extended its privileges; proceedings before the town court were to be conducted in Czech. The past is recalled by the Baroque former town hall of 1751, now a museum, and the Church of Saints Peter and Paul, built in 1781. In the nineteenth century, the railway brought new connections, while kaolin mining and porcelain production, begun in 1895, encouraged industry. Above the town rises Rubín Hill, an archaeological site with traces of prehistoric settlement. Podbořany brings together trade, borderland identity and a landscape with a much older past.',
    factLabel: 'Did you know?',
    fact: 'The town’s antler emblem recalls the Gutštejn family, whose privileges included the right to hold regular markets.',
    imageAlt: 'The late Baroque Church of Saints Peter and Paul in Podbořany',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Podbořany – historia comercial, patrimonio barroco y la colina Rubín | Europe Explorer',
    description: 'Descubre Podbořany, su iglesia de San Pedro y San Pablo, el antiguo ayuntamiento barroco, la ruta hacia Sajonia y la colina arqueológica Rubín.',
    kicker: 'Una ciudad en la antigua ruta comercial hacia Sajonia',
    lead: 'Podbořany creció junto a una ruta comercial hacia Sajonia. Sus privilegios de mercado, edificios barrocos, tradición de porcelana y la antigua colina Rubín definen su carácter.',
    support: 'Explora en el mapa de Europe Explorer los lugares históricos de Podbořany y el paisaje de sus alrededores.',
    cta: 'Explorar Podbořany en el mapa',
    storyTitle: 'De la ruta de la sal a la porcelana',
    story: 'Podbořany aparece en las fuentes escritas en el siglo XIV. Los señores de Gutštejn le concedieron mercado los miércoles y el derecho a comerciar con sal. En 1575, Kryštof Šlik amplió los privilegios y estableció que los procesos del tribunal municipal se celebraran en checo. El pasado se conserva en el antiguo ayuntamiento barroco de 1751, hoy museo, y en la iglesia de San Pedro y San Pablo, construida en 1781. En el siglo XIX llegó el ferrocarril; la extracción de caolín y la producción de porcelana, iniciada en 1895, impulsaron la industria. Sobre la ciudad se alza la colina Rubín, un lugar arqueológico con huellas de asentamientos prehistóricos. Podbořany reúne comercio, identidad fronteriza y una historia mucho más antigua que la propia ciudad.',
    factLabel: '¿Sabías que…?',
    fact: 'El escudo de la ciudad conserva las astas de ciervo del blasón de los señores de Gutštejn, vinculados a sus antiguos privilegios comerciales.',
    imageAlt: 'La iglesia tardobarroca de San Pedro y San Pablo en Podbořany',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Podbořany – ville marchande, patrimoine baroque et colline de Rubín | Europe Explorer',
    description: 'Découvrez Podbořany, son église Saint-Pierre-et-Saint-Paul, son ancien hôtel de ville baroque, son passé commercial et la colline archéologique de Rubín.',
    kicker: 'Une ville sur l’ancienne route commerciale vers la Saxe',
    lead: 'Podbořany s’est développée sur une route commerciale vers la Saxe. Ses privilèges de marché, ses monuments baroques et son passé industriel côtoient l’histoire ancienne de la colline de Rubín.',
    support: 'Explorez sur la carte Europe Explorer les lieux historiques de Podbořany et les paysages environnants.',
    cta: 'Explorer Podbořany sur la carte',
    storyTitle: 'De la route du sel à la porcelaine',
    story: 'Podbořany apparaît au XIVe siècle. Les seigneurs de Gutštejn favorisèrent cette localité sur la route commerciale vers la Saxe, en lui accordant un marché le mercredi et le droit de commercer le sel. En 1575, Kryštof Šlik élargit ces privilèges ; les audiences du tribunal municipal devaient se dérouler en tchèque. Le passé se lit dans l’ancien hôtel de ville baroque de 1751, aujourd’hui musée, et dans l’église Saint-Pierre-et-Saint-Paul, construite en 1781. Au XIXe siècle, le chemin de fer apporta de nouvelles liaisons ; l’extraction du kaolin et la production de porcelaine, lancée en 1895, favorisèrent l’industrie. Au-dessus de la ville se dresse la colline de Rubín, site archéologique occupé dès la préhistoire. Podbořany raconte le commerce, une identité de frontière et une histoire plus ancienne que la ville elle-même.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Les bois de cerf des armoiries de la ville rappellent les seigneurs de Gutštejn, qui lui accordèrent ses anciens privilèges de marché.',
    imageAlt: 'L’église baroque tardive Saint-Pierre-et-Saint-Paul à Podbořany',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Podbořany – città di mercanti, patrimonio barocco e colle Rubín | Europe Explorer',
    description: 'Scopri Podbořany, la chiesa dei Santi Pietro e Paolo, l’antico municipio barocco, le rotte commerciali verso la Sassonia e il colle archeologico Rubín.',
    kicker: 'Una città lungo l’antica via commerciale per la Sassonia',
    lead: 'Podbořany nacque lungo una via commerciale verso la Sassonia. Privilegi di mercato, architettura barocca, tradizione della porcellana e il colle Rubín ne raccontano la storia.',
    support: 'Esplora sulla mappa di Europe Explorer i luoghi storici di Podbořany e il paesaggio circostante.',
    cta: 'Esplora Podbořany sulla mappa',
    storyTitle: 'Dalla via del sale alla porcellana',
    story: 'Podbořany compare nelle fonti scritte nel XIV secolo. I signori di Gutštejn favorirono il centro, situato sulla via commerciale verso la Sassonia, concedendo il mercato del mercoledì e il diritto di commerciare il sale. Nel 1575 Kryštof Šlik ampliò i privilegi e stabilì che i procedimenti del tribunale cittadino si svolgessero in lingua ceca. Il passato è ricordato dall’ex municipio barocco del 1751, oggi museo, e dalla chiesa dei Santi Pietro e Paolo, costruita nel 1781. Nel XIX secolo arrivò la ferrovia; l’estrazione del caolino e la produzione di porcellana, avviata nel 1895, favorirono l’industria. Sopra la città si eleva il colle Rubín, sito archeologico con tracce di insediamenti preistorici. Podbořany unisce commercio, identità di confine e una storia molto più antica.',
    factLabel: 'Lo sapevi?',
    fact: 'Le corna di cervo nello stemma cittadino ricordano i signori di Gutštejn, che concessero a Podbořany gli antichi privilegi di mercato.',
    imageAlt: 'La chiesa tardo-barocca dei Santi Pietro e Paolo a Podbořany',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Podbořany – handelsstad, barok erfgoed en de archeologische heuvel Rubín | Europe Explorer',
    description: 'Ontdek Podbořany met de Sint-Petrus-en-Pauluskerk, het barokke stadhuis, de handelsgeschiedenis richting Saksen en de prehistorische heuvel Rubín.',
    kicker: 'Een stad aan de oude handelsroute naar Saksen',
    lead: 'Podbořany groeide aan een handelsroute naar Saksen. Marktprivileges, barokke monumenten, porseleinproductie en de oude heuvel Rubín geven de stad haar eigen verhaal.',
    support: 'Verken de historische plekken van Podbořany en het omliggende landschap op de Europe Explorer-kaart.',
    cta: 'Ontdek Podbořany op de kaart',
    storyTitle: 'Van zoutroute naar porseleintraditie',
    story: 'Podbořany duikt in schriftelijke bronnen op in de veertiende eeuw. De heren van Gutštejn stimuleerden de plaats aan de handelsroute naar Saksen met het recht op een woensdagmarkt en zouthandel. In 1575 breidde Kryštof Šlik de privileges uit; rechtszaken voor de stedelijke rechtbank moesten in het Tsjechisch plaatsvinden. Het verleden leeft voort in het barokke voormalige stadhuis uit 1751, nu een museum, en de Sint-Petrus-en-Pauluskerk uit 1781. In de negentiende eeuw bracht de spoorweg nieuwe verbindingen; kaolienwinning en porseleinproductie, gestart in 1895, stimuleerden de industrie. Boven de stad ligt de heuvel Rubín, een archeologische plek met sporen van prehistorische bewoning. Podbořany vertelt over handel, grensidentiteit en een veel oudere geschiedenis.',
    factLabel: 'Wist je dat?',
    fact: 'Het hertengewei in het stadswapen verwijst naar de heren van Gutštejn, die Podbořany oude marktrechten verleenden.',
    imageAlt: 'De laatbarokke Sint-Petrus-en-Pauluskerk in Podbořany',
    back: 'Terug naar Europe Explorer'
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
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Podersam', 'Podbořany'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-podborany')
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="1500"><meta property="og:image:height" content="1125">',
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1500" height="1125" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml, '</main>', '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
