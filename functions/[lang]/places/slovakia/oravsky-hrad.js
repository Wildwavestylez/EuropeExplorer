import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'sk-oravsky-hrad'
const SLUG = '/places/slovakia/oravsky-hrad'
const CENTER = { lat: '49.261194', lon: '19.357833', zoom: '16' }
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Orava_Castle.jpg/1280px-Orava_Castle.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File%3AOrava_Castle.jpg",
  "author": "Juraj Bednárik",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = { cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia', es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije' }
const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "title": "Oravský hrad – středověká dominanta Oravy | Europe Explorer",
    "description": "Objevte Oravský hrad nad řekou Oravou: orlí hnízdo s gotickými, renesančními i barokními částmi a muzeem od roku 1868.",
    "kicker": "Kamenné orlí hnízdo nad Oravou",
    "lead": "Na strmém bradle nad řekou se zvedá vrstevnatý hradní komplex. Oravský hrad spojuje středověké počátky, přestavbu Thurzů a muzejní expozice.",
    "storyTitle": "Tři hradní části na jednom skalním bradle",
    "factLabel": "Věděli jste?",
    "fact": "Muzeum na Oravském hradě vzniklo už roku 1868 a patří k nejstarším hradním muzeím na Slovensku.",
    "imageAlt": "Noční pohled na osvětlený Oravský hrad na skalním bradle nad řekou Oravou",
    "back": "Zpět na Slovensko",
    "name": "Oravský hrad",
    "support": "Mapa ukáže hrad nad obcí Oravský Podzámok. Od pokladny vedou k areálu pěší přístupy; vjezd až k hradu není povolen.",
    "cta": "Prozkoumat hrad na mapě",
    "story": "Oravský hrad vyrůstá ze strmého skalního brala nad řekou Oravou a jeho silueta připomíná orlí hnízdo. První písemná zmínka pochází z roku 1267, kdy hrad získal uherský král Béla IV. Z původní středověké pevnosti postupně vznikl rozsáhlý areál, který sleduje tvar skály a dělí se na Dolní, Střední a Horní hrad. Zásadní proměnu přinesli Thurzové: František Thurzo převzal panství roku 1556 a zahájil přestavbu, jejíž výsledná podoba se ustálila kolem roku 1611. Věže, paláce a opevnění dnes spojují románské, gotické, renesanční i barokní vrstvy. Po ničivém požáru roku 1800 hrad dlouho chátral; rozsáhlá obnova začala až po druhé světové válce. Muzeum zde sídlí od roku 1868. Hrad tak není jen působivou dominantou nad řekou, ale také místem, které vypráví dějiny celé Oravy."
  },
  "de": {
    "locale": "de_SK",
    "title": "Burg Orava – das steinerne Adlernest der Slowakei | Europe Explorer",
    "description": "Entdecken Sie die Burg Orava über dem Fluss Orava: eine mittelalterliche Anlage mit romanischen, gotischen, Renaissance- und Barockelementen.",
    "kicker": "Ein steinernes Adlernest über der Orava",
    "lead": "Auf einem steilen Felsen erhebt sich eine Burg aus drei verbundenen Teilen. Ihre Mauern erzählen von mittelalterlicher Macht und dem Umbau durch die Familie Thurzo.",
    "storyTitle": "Drei Burgteile auf einem Felsen",
    "factLabel": "Schon gewusst?",
    "fact": "Das Museum auf Burg Orava wurde bereits 1868 gegründet und gehört zu den ältesten Burgmuseen der Slowakei.",
    "imageAlt": "Nächtlicher Blick auf die beleuchtete Burg Orava auf dem Felsen über dem Fluss",
    "back": "Zurück in die Slowakei",
    "name": "Burg Orava",
    "support": "Die Karte zeigt die Burg oberhalb von Oravský Podzámok. Von den nahegelegenen Parkplätzen geht es zu Fuß weiter; die Zufahrt zur Burg ist gesperrt.",
    "cta": "Burg auf der Karte entdecken",
    "story": "Hoch über dem Fluss Orava erhebt sich die Burg auf einem steilen Felsen. Ihre Silhouette erklärt den Beinamen „Adlernest“: Untere, Mittlere und Obere Burg schmiegen sich an den Fels. Erstmals erwähnt wurde sie 1267, als Béla IV. die Anlage übernahm. Aus einer mittelalterlichen Befestigung entwickelte sich ein weitläufiger Komplex. Die Familie Thurzo prägte den Umbau: Franz Thurzo erhielt die Herrschaft 1556 und leitete Arbeiten ein, die der Burg bis etwa 1611 ihre Gestalt gaben. Türme, Paläste und Wehrgänge vereinen romanische, gotische, Renaissance- und Barockelemente. Ein Brand beschädigte die Anlage 1800 schwer; die Restaurierung begann nach dem Zweiten Weltkrieg. Seit 1868 beherbergt die Burg ein Museum. Sie ist ein Wahrzeichen der Orava und ein steinernes Gedächtnis der Region."
  },
  "en": {
    "locale": "en_SK",
    "title": "Orava Castle – the eagle’s nest above the Orava River | Europe Explorer",
    "description": "Discover Orava Castle in Slovakia, a dramatic medieval stronghold with Romanesque, Gothic, Renaissance and Baroque layers.",
    "kicker": "A stone eagle’s nest above the Orava",
    "lead": "A steep rock above the river carries a remarkable castle of three connected levels. Its silhouette and layered architecture make it one of northern Slovakia’s defining landmarks.",
    "storyTitle": "Three castle levels on a single rock",
    "factLabel": "Did you know?",
    "fact": "The museum at Orava Castle was established in 1868, making the castle a place of public heritage as well as a historic monument.",
    "imageAlt": "Orava Castle illuminated at night on its rocky ridge above the Orava River",
    "back": "Back to Slovakia",
    "name": "Orava Castle",
    "support": "The map locates the castle above Oravský Podzámok. Visitors continue on foot from nearby public parking; vehicles cannot drive up to the castle.",
    "cta": "Explore the castle on the map",
    "story": "Rising from a steep rock above the Orava River, the castle forms a silhouette often compared to an eagle’s nest. Its first written record dates to 1267, when it passed to King Béla IV of Hungary. The medieval stronghold grew into a complex shaped by the ridge, with Lower, Middle and Upper Castle sections linked by gates and towers. The Thurzo family transformed its appearance: Francis Thurzo took over the estate in 1556 and began rebuilding that gave the castle its present form by 1611. Its buildings preserve Romanesque, Gothic, Renaissance and Baroque layers. A fire badly damaged the complex in 1800; restoration followed after the Second World War. A museum has been housed here since 1868. The castle brings together the history of the whole Orava region."
  },
  "es": {
    "locale": "es_SK",
    "title": "Castillo de Orava – el nido del águila sobre el río | Europe Explorer",
    "description": "Descubre el castillo de Orava en Eslovaquia, una fortaleza medieval con arquitectura románica, gótica, renacentista y barroca.",
    "kicker": "Un nido de águila de piedra sobre el Orava",
    "lead": "Sobre un peñasco se alza un conjunto de tres niveles que domina el valle. Su silueta y sus distintas etapas arquitectónicas lo convierten en un símbolo del norte de Eslovaquia.",
    "storyTitle": "Tres recintos unidos por la roca",
    "factLabel": "¿Sabías que…?",
    "fact": "El museo del castillo se fundó en 1868 y conserva colecciones dedicadas a la historia y al patrimonio de la región.",
    "imageAlt": "Castillo de Orava iluminado de noche sobre un peñasco junto al río",
    "back": "Volver a Eslovaquia",
    "name": "Castillo de Orava",
    "support": "El mapa muestra el castillo sobre Oravský Podzámok. Desde los aparcamientos públicos cercanos se continúa a pie; no se permite subir en coche hasta el castillo.",
    "cta": "Explorar el castillo en el mapa",
    "story": "Sobre un peñasco que domina el río Orava, el castillo dibuja una silueta conocida como el «nido del águila». Su primera mención escrita data de 1267, cuando pasó al rey húngaro Béla IV. La fortaleza medieval creció hasta formar un conjunto adaptado a la roca, dividido en castillos Inferior, Medio y Superior. La familia Thurzo marcó una etapa decisiva: Francisco Thurzo recibió el señorío en 1556 e impulsó la reconstrucción que definió su aspecto actual hacia 1611. Torres, palacios y defensas conservan huellas del románico, el gótico, el Renacimiento y el Barroco. Un incendio lo dañó en 1800; la restauración llegó después de la Segunda Guerra Mundial. Desde 1868 alberga un museo. Sus salas reúnen la memoria histórica de Orava."
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Château d’Orava – le nid d’aigle au-dessus de la rivière | Europe Explorer",
    "description": "Découvrez le château d’Orava en Slovaquie, une forteresse médiévale mêlant architectures romane, gothique, Renaissance et baroque.",
    "kicker": "Un nid d’aigle de pierre au-dessus de l’Orava",
    "lead": "Sur un éperon rocheux se déploie un château à trois niveaux qui domine la vallée. Sa silhouette et ses transformations en font un emblème du nord de la Slovaquie.",
    "storyTitle": "Trois ensembles réunis par le rocher",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le musée du château a été fondé dès 1868 et présente des collections consacrées à l’histoire et au patrimoine de l’Orava.",
    "imageAlt": "Le château d’Orava illuminé la nuit sur son éperon rocheux au-dessus de la rivière",
    "back": "Retour en Slovaquie",
    "name": "Château d’Orava",
    "support": "La carte situe le château au-dessus d’Oravský Podzámok. Depuis les parkings publics voisins, l’accès se poursuit à pied ; la montée en voiture est interdite.",
    "cta": "Explorer le château sur la carte",
    "story": "Dressé sur un éperon rocheux au-dessus de la rivière Orava, le château dessine une silhouette comparée à un nid d’aigle. Sa première mention remonte à 1267, lorsqu’il passa au roi de Hongrie Béla IV. D’abord forteresse médiévale, il devint un vaste ensemble épousant le rocher, réparti entre château inférieur, moyen et supérieur. La famille Thurzo transforma le site : François Thurzo reçut le domaine en 1556 et lança la reconstruction qui lui donna, vers 1611, son apparence actuelle. Tours, palais et fortifications témoignent des périodes romane, gothique, Renaissance et baroque. Un incendie l’endommagea en 1800 ; sa restauration commença après la Seconde Guerre mondiale. Un musée y est installé depuis 1868. Le château conserve la mémoire de toute la région d’Orava."
  },
  "it": {
    "locale": "it_SK",
    "title": "Castello di Orava – il nido d’aquila sul fiume | Europe Explorer",
    "description": "Scopri il Castello di Orava in Slovacchia, una fortezza medievale con elementi romanici, gotici, rinascimentali e barocchi.",
    "kicker": "Un nido d’aquila di pietra sopra l’Orava",
    "lead": "Su una rupe si sviluppa un castello articolato su tre livelli, dominante sulla valle. La sua sagoma e le diverse fasi architettoniche lo rendono un simbolo della Slovacchia settentrionale.",
    "storyTitle": "Tre sezioni unite dalla roccia",
    "factLabel": "Lo sapevi?",
    "fact": "Il museo del castello fu fondato nel 1868 e conserva collezioni dedicate alla storia e al patrimonio della regione di Orava.",
    "imageAlt": "Il Castello di Orava illuminato di notte sulla rupe sopra il fiume",
    "back": "Torna in Slovacchia",
    "name": "Castello di Orava",
    "support": "La mappa mostra il castello sopra Oravský Podzámok. Dai parcheggi pubblici vicini si prosegue a piedi; non è consentito salire in auto fino al castello.",
    "cta": "Esplora il castello sulla mappa",
    "story": "Arroccato su una rupe sopra il fiume Orava, il castello disegna una sagoma chiamata «nido dell’aquila». La prima testimonianza scritta risale al 1267, quando passò al re d’Ungheria Béla IV. Da presidio medievale si trasformò in un complesso modellato sulla roccia, suddiviso in castello Inferiore, Medio e Superiore. La famiglia Thurzo ne cambiò l’aspetto: Francesco Thurzo ottenne il dominio nel 1556 e avviò la ricostruzione che entro il 1611 definì la forma attuale. Torri, palazzi e fortificazioni conservano tracce romaniche, gotiche, rinascimentali e barocche. Un incendio danneggiò il castello nel 1800; il restauro arrivò dopo la Seconda guerra mondiale. Dal 1868 ospita un museo. Racconta la storia della regione di Orava."
  },
  "nl": {
    "locale": "nl_SK",
    "title": "Kasteel van Orava – het adelaarsnest boven de rivier | Europe Explorer",
    "description": "Ontdek het Slowaakse kasteel van Orava, een middeleeuwse burcht met romaanse, gotische, renaissance- en barokke bouwlagen.",
    "kicker": "Een stenen adelaarsnest boven de Orava",
    "lead": "Op een steile rots staat een kasteelcomplex met drie niveaus dat over de vallei uitkijkt. De markante vorm en bouwgeschiedenis maken het tot een herkenningspunt van Noord-Slowakije.",
    "storyTitle": "Drie burchtdelen op één rots",
    "factLabel": "Wist je dat?",
    "fact": "Het museum in het kasteel werd al in 1868 opgericht en vertelt de geschiedenis en het erfgoed van de regio Orava.",
    "imageAlt": "Het verlichte kasteel van Orava bij nacht op de rots boven de rivier",
    "back": "Terug naar Slowakije",
    "name": "Kasteel van Orava",
    "support": "De kaart toont het kasteel boven Oravský Podzámok. Vanaf de openbare parkeerplaatsen gaat het te voet verder; auto's mogen niet tot aan het kasteel rijden.",
    "cta": "Ontdek het kasteel op de kaart",
    "story": "Hoog boven de rivier de Orava staat het kasteel op een steile rots, met een vorm die aan een adelaarsnest doet denken. De eerste schriftelijke vermelding dateert uit 1267, toen het in handen kwam van koning Béla IV van Hongarije. De middeleeuwse burcht groeide uit tot een complex dat de rots volgt, met een Beneden-, Midden- en Bovenburcht. De familie Thurzo gaf het kasteel een nieuwe vorm: Franciscus Thurzo verwierf het domein in 1556 en begon aan de verbouwing die rond 1611 het huidige aanzicht bepaalde. Torens, paleizen en verdedigingswerken tonen romaanse, gotische, renaissance- en barokke bouwlagen. Een brand beschadigde het complex in 1800; restauratie volgde na de Tweede Wereldoorlog. Sinds 1868 is er een museum gevestigd. Het kasteel vertelt de geschiedenis van heel Orava."
  }
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}
function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/slovakia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(LANGS[lang].name) + '</span></nav>'
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: 'Oravský hrad', alternateName: ['Orava Castle', 'Burg Orava', 'Castillo de Orava', 'Château d’Orava', 'Castello di Orava', 'Kasteel van Orava'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Oravský Podzámok, Žilina Region, Slovakia' }, geo: { '@type': 'GeoCoordinates', latitude: 49.261194, longitude: 19.357833 }, description: t.description, url: canonical, image: PHOTO.src },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' }, { '@type': 'ListItem', position: 2, name: t.name, item: canonical }] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, ID)
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>', '</head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="847" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery, '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
