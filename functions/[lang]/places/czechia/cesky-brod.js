import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/cesky-brod'
const NAME = 'Český Brod'
const CENTER = { lat: '50.07376', lon: '14.86074', zoom: '16' }
const DESTINATION = { lat: 50.07376, lon: 14.86074 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/e/e3/%C4%8Cesk%C3%BD_Brod_-_kostel.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:%C4%8Cesk%C3%BD_Brod_-_kostel.jpg',
  author: 'Prazak',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-central-bohemia')
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Český Brod – gotické město, kostel sv. Gotharda a středověké podzemí | Europe Explorer',
    description: 'Poznejte Český Brod: kostel sv. Gotharda, pozdně gotickou zvonici, starou radnici, městské hradby i příběh bitvy u Lipan.',
    kicker: 'Starobylý Brod na cestě mezi Prahou a východem',
    lead: 'Český Brod vyrostl na významné obchodní stezce, kde kdysi cesta překonávala potok Šemberu. Jeho gotické jádro dodnes připomíná dobu biskupského města, středověkých hradeb a rušného tržiště.',
    support: 'Na mapě Europe Exploreru můžete prozkoumat historické centrum, památky i zajímavá místa v okolní krajině.',
    cta: 'Prozkoumat Český Brod na mapě',
    storyTitle: 'Město, které vyrostlo u starého brodu',
    story: 'Český Brod vznikl ve 12. století jako tržní osada na Trstenické stezce, důležité cestě spojující Prahu s jižní a východní Evropou. Podle městských historických materiálů ji založil pražský biskup Jan I.; osada se rozvíjela u přechodu přes Šemberu a u románského kostelíka sv. Gotharda. Kolem roku 1268 povýšil biskup Jan III. z Dražic Biskupský Brod na město a udělil mu městská práva. Jméno Český Brod se v pramenech objevuje od roku 1315. Město získalo hradby a stalo se důležitým tržištěm i zastávkou na dálkové cestě. Roku 1437 je král Zikmund povýšil na královské město. Jeho dějiny připomíná kostel sv. Gotharda, samostatná zvonice, stará radnice i zbytky opevnění. Nedaleké Lipany pak spojují zdejší kraj s rozhodující bitvou husitských válek roku 1434.',
    factLabel: 'Věděli jste?',
    fact: 'Podlipanské muzeum v Českém Brodě uchovává expozici věnovanou bitvě u Lipan a ohlasům husitství ve středních Čechách.',
    imageAlt: 'Kostel svatého Gotharda v historickém centru Českého Brodu',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Böhmisch Brod – gotische Stadt, St.-Gotthard-Kirche und mittelalterliches Erbe | Europe Explorer',
    description: 'Entdecken Sie Böhmisch Brod mit der St.-Gotthard-Kirche, dem spätgotischen Glockenturm, dem alten Rathaus und den Spuren der Hussitenzeit.',
    kicker: 'Eine alte Stadt an der Handelsstraße östlich von Prag',
    lead: 'Böhmisch Brod entstand an einer bedeutenden Handelsroute, an der Reisende einst den Bach Šembera überquerten. Der gotische Stadtkern erinnert bis heute an das ehemalige Bischofsstädtchen, seine Mauern und den mittelalterlichen Markt.',
    support: 'Auf der Europe-Explorer-Karte können Sie die Altstadt, ihre Denkmäler und die Umgebung erkunden.',
    cta: 'Böhmisch Brod auf der Karte entdecken',
    storyTitle: 'Eine Stadt an einer alten Furt',
    story: 'Böhmisch Brod entstand im 12. Jahrhundert als Marktsiedlung an der Trstenitzer Straße, einer wichtigen Verbindung von Prag nach Süd- und Osteuropa. Nach den historischen Angaben der Stadt geht die Gründung auf den Prager Bischof Jan I. zurück. Die Siedlung entwickelte sich an einer Furt durch den Bach Šembera und bei der romanischen St.-Gotthard-Kirche. Um 1268 erhob Bischof Jan III. von Dražice den Bischofsbrod zur Stadt und verlieh ihr Stadtrechte. Der Name Český Brod ist seit 1315 belegt. Mauern und ein bedeutender Markt prägten den Ort, der Reisenden und Händlern als Station diente. 1437 erhob König Sigismund die Stadt zur königlichen Stadt. An diese Geschichte erinnern die St.-Gotthard-Kirche, der freistehende Glockenturm, das alte Rathaus und Reste der Befestigung. Das nahe Lipany verbindet die Gegend zudem mit der entscheidenden Schlacht der Hussitenkriege von 1434.',
    factLabel: 'Schon gewusst?',
    fact: 'Das Podlipanské-Museum in Böhmisch Brod zeigt eine Ausstellung zur Schlacht bei Lipany und zum Nachwirken der Hussitenbewegung in Mittelböhmen.',
    imageAlt: 'St.-Gotthard-Kirche in der historischen Altstadt von Böhmisch Brod',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Český Brod – a Gothic market town, St Gotthard’s Church and medieval heritage | Europe Explorer',
    description: 'Explore Český Brod, its Church of St Gotthard, late-Gothic bell tower, historic town hall, medieval walls and links to the Battle of Lipany.',
    kicker: 'An old market town on the road east from Prague',
    lead: 'Český Brod grew along an important trade route, at a crossing of the Šembera stream. Its Gothic centre still recalls the era of the bishop’s town, medieval fortifications and a busy market.',
    support: 'Explore the historic centre, its landmarks and the surrounding landscape on the Europe Explorer map.',
    cta: 'Explore Český Brod on the map',
    storyTitle: 'A town shaped by an ancient crossing',
    story: 'Český Brod began in the twelfth century as a market settlement on the Trstenice route, an important road linking Prague with southern and eastern Europe. According to the town’s historical account, its foundation is associated with Prague Bishop Jan I. The settlement grew beside a crossing of the Šembera stream and a Romanesque church dedicated to St Gotthard. Around 1268, Bishop Jan III of Dražice raised Biskupský Brod to town status and granted it municipal rights. The name Český Brod appears in records from 1315. Walls, trade and a busy market shaped a place that served merchants and travellers. In 1437, King Sigismund elevated it to the status of a royal town. Its layered past is still visible in St Gotthard’s Church, the separate bell tower, the old town hall and surviving sections of the medieval defences. Nearby Lipany connects the region with the decisive battle of the Hussite Wars in 1434.',
    factLabel: 'Did you know?',
    fact: 'The Podlipanské Museum in Český Brod has an exhibition devoted to the Battle of Lipany and the legacy of the Hussite movement in Central Bohemia.',
    imageAlt: 'Church of St Gotthard in the historic centre of Český Brod',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Český Brod – ciudad gótica, iglesia de San Gotardo y legado medieval | Europe Explorer',
    description: 'Descubre Český Brod: la iglesia de San Gotardo, el campanario gótico tardío, el antiguo ayuntamiento, las murallas y la historia de Lipany.',
    kicker: 'Una antigua ciudad mercantil en la ruta al este de Praga',
    lead: 'Český Brod nació junto a una importante ruta comercial, en un vado sobre el arroyo Šembera. Su núcleo gótico conserva la memoria de la antigua ciudad episcopal, sus murallas y su animado mercado medieval.',
    support: 'Explora el centro histórico, sus monumentos y el paisaje de los alrededores en el mapa de Europe Explorer.',
    cta: 'Explorar Český Brod en el mapa',
    storyTitle: 'Una ciudad nacida junto a un antiguo vado',
    story: 'Český Brod surgió en el siglo XII como mercado en la ruta de Trstenice, una vía importante que unía Praga con el sur y el este de Europa. Según la historia municipal, su fundación se atribuye al obispo de Praga Jan I. El asentamiento creció junto al paso sobre el arroyo Šembera y una iglesia románica dedicada a san Gotardo. Hacia 1268, el obispo Jan III de Dražice elevó Biskupský Brod a la categoría de ciudad y le concedió derechos municipales. El nombre Český Brod aparece en documentos desde 1315. Sus murallas y su mercado convirtieron el lugar en una parada importante para comerciantes y viajeros. En 1437, el rey Segismundo lo elevó a ciudad real. Su pasado se reconoce en la iglesia de San Gotardo, el campanario exento, el antiguo ayuntamiento y los restos de las fortificaciones medievales. La cercana localidad de Lipany vincula la región con la batalla decisiva de las guerras husitas de 1434.',
    factLabel: '¿Sabías que…?',
    fact: 'El Museo Podlipanské de Český Brod cuenta con una exposición dedicada a la batalla de Lipany y al legado del movimiento husita en Bohemia Central.',
    imageAlt: 'Iglesia de San Gotardo en el centro histórico de Český Brod',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Český Brod – ville gothique, église Saint-Gothard et héritage médiéval | Europe Explorer',
    description: 'Découvrez Český Brod, son église Saint-Gothard, son clocher gothique tardif, son ancien hôtel de ville et son lien avec Lipany.',
    kicker: 'Une ancienne ville marchande sur la route à l’est de Prague',
    lead: 'Český Brod s’est développé sur une importante route commerciale, à un gué de la rivière Šembera. Son centre gothique évoque encore l’ancienne ville épiscopale, ses remparts et son marché médiéval.',
    support: 'Explorez le centre historique, ses monuments et les paysages environnants sur la carte Europe Explorer.',
    cta: 'Explorer Český Brod sur la carte',
    storyTitle: 'Une ville née près d’un ancien gué',
    story: 'Český Brod est né au XIIe siècle comme bourg marchand sur la route de Trstenice, un axe important reliant Prague au sud et à l’est de l’Europe. Selon l’histoire publiée par la ville, sa fondation est attribuée à l’évêque de Prague Jan Ier. Le bourg se développa près d’un gué sur la Šembera et d’une église romane dédiée à saint Gothard. Vers 1268, l’évêque Jan III de Dražice éleva Biskupský Brod au rang de ville et lui accorda des privilèges municipaux. Le nom Český Brod apparaît dans les sources à partir de 1315. Ses remparts et son marché en firent une étape importante pour les marchands et les voyageurs. En 1437, le roi Sigismond lui accorda le statut de ville royale. Son histoire se lit encore dans l’église Saint-Gothard, le clocher indépendant, l’ancien hôtel de ville et les vestiges des fortifications. Tout près, Lipany rattache la région à la bataille décisive des guerres hussites en 1434.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Le musée Podlipanské de Český Brod présente une exposition consacrée à la bataille de Lipany et à l’héritage du mouvement hussite en Bohême centrale.',
    imageAlt: 'Église Saint-Gothard dans le centre historique de Český Brod',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Český Brod – città gotica, chiesa di San Gottardo e storia medievale | Europe Explorer',
    description: 'Scopri Český Brod: la chiesa di San Gottardo, il campanile tardogotico, il vecchio municipio, le mura e il legame con Lipany.',
    kicker: 'Un’antica città di mercato sulla strada a est di Praga',
    lead: 'Český Brod nacque lungo un’importante via commerciale, presso un guado sul torrente Šembera. Il suo centro gotico conserva la memoria dell’antica città vescovile, delle mura e del mercato medievale.',
    support: 'Esplora il centro storico, i monumenti e il paesaggio circostante sulla mappa di Europe Explorer.',
    cta: 'Esplora Český Brod sulla mappa',
    storyTitle: 'Una città nata presso un antico guado',
    story: 'Český Brod nacque nel XII secolo come insediamento di mercato sulla via di Trstenice, un’importante strada che collegava Praga con l’Europa meridionale e orientale. Secondo la storia pubblicata dal comune, la fondazione è legata al vescovo di Praga Jan I. L’abitato si sviluppò presso un guado sul torrente Šembera e una chiesa romanica dedicata a san Gottardo. Intorno al 1268 il vescovo Jan III di Dražice elevò Biskupský Brod al rango di città e gli concesse diritti municipali. Il nome Český Brod compare nei documenti dal 1315. Le mura e il mercato ne fecero una tappa importante per mercanti e viaggiatori. Nel 1437 il re Sigismondo la elevò a città regia. La sua storia è ancora leggibile nella chiesa di San Gottardo, nel campanile isolato, nel vecchio municipio e nei resti delle fortificazioni medievali. La vicina Lipany lega inoltre la regione alla battaglia decisiva delle guerre hussite del 1434.',
    factLabel: 'Lo sapevi?',
    fact: 'Il Museo Podlipanské di Český Brod ospita una mostra dedicata alla battaglia di Lipany e all’eredità del movimento hussita nella Boemia centrale.',
    imageAlt: 'Chiesa di San Gottardo nel centro storico di Český Brod',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Český Brod – gotische stad, Sint-Gotthardkerk en middeleeuws erfgoed | Europe Explorer',
    description: 'Ontdek Český Brod met de Sint-Gotthardkerk, laatgotische klokkentoren, het oude stadhuis, de stadsmuren en de geschiedenis van Lipany.',
    kicker: 'Een oude marktstad aan de handelsroute ten oosten van Praag',
    lead: 'Český Brod groeide langs een belangrijke handelsroute, bij een doorwaadbare plaats in de Šembera. De gotische binnenstad herinnert nog altijd aan de vroegere bisschopsstad, haar verdedigingswerken en middeleeuwse markt.',
    support: 'Verken de historische binnenstad, monumenten en het omliggende landschap op de kaart van Europe Explorer.',
    cta: 'Ontdek Český Brod op de kaart',
    storyTitle: 'Een stad bij een oude doorwaadbare plaats',
    story: 'Český Brod ontstond in de twaalfde eeuw als marktnederzetting aan de route van Trstenice, een belangrijke verbinding tussen Praag en Zuid- en Oost-Europa. Volgens de historische informatie van de gemeente wordt de stichting toegeschreven aan de Praagse bisschop Jan I. De nederzetting groeide bij een doorwaadbare plaats in de Šembera en een romaanse kerk gewijd aan Sint-Gotthard. Rond 1268 verhief bisschop Jan III van Dražice Biskupský Brod tot stad en verleende hij stadsrechten. De naam Český Brod komt vanaf 1315 in bronnen voor. Stadsmuren en een levendige markt maakten de plaats tot een belangrijke halte voor handelaren en reizigers. In 1437 verhief koning Sigismund haar tot koninklijke stad. Het verleden is nog zichtbaar in de Sint-Gotthardkerk, de vrijstaande klokkentoren, het oude stadhuis en de resten van de middeleeuwse verdedigingswerken. Het nabijgelegen Lipany verbindt de streek met de beslissende veldslag uit de Hussietenoorlogen in 1434.',
    factLabel: 'Wist je dat?',
    fact: 'Het Podlipanské Museum in Český Brod heeft een tentoonstelling over de Slag bij Lipany en de erfenis van de Hussietenbeweging in Midden-Bohemen.',
    imageAlt: 'Sint-Gotthardkerk in het historische centrum van Český Brod',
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
  const regionName = region?.localized_names?.[lang] || 'Central Bohemia'
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
    { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Böhmisch Brod', 'Bohemian Brod'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-cesky-brod')
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="1500"><meta property="og:image:height" content="1000">',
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1500" height="1000" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml, '</main>', '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
