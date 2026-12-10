import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/novy-bor'
const NAME = 'Nový Bor'
const CENTER = { lat: '50.75973', lon: '14.55722', zoom: '17' }
const DESTINATION = { lat: 50.759731, lon: 14.557217 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/d/db/Kostel_Nanebevzet%C3%AD_P._Marie%2C_Nov%C3%BD_Bor%2C_N%C3%A1m%C4%9Bst%C3%AD_M%C3%ADru_05.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Kostel_Nanebevzet%C3%AD_P._Marie,_Nov%C3%BD_Bor,_N%C3%A1m%C4%9Bst%C3%AD_M%C3%ADru_05.JPG",
  "author": "Wikimedia Commons (autor viz stránka souboru)",
  "license": "Licence uvedena na Wikimedia Commons",
  "licenseUrl": "https://commons.wikimedia.org/wiki/File:Kostel_Nanebevzet%C3%AD_P._Marie,_Nov%C3%BD_Bor,_N%C3%A1m%C4%9Bst%C3%AD_M%C3%ADru_05.JPG"
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-north-bohemia')
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Nový Bor – město skla a tradice českého sklářství | Europe Explorer",
    "description": "Objevte Nový Bor, město skla pod Lužickými horami. Poznejte Sklářské muzeum, náměstí Míru a příběh řemesla, které proslavilo region.",
    "kicker": "Město skla, kde se řemeslo proměnilo v mezinárodní tradici",
    "lead": "Nový Bor vyrostl z malé osady v jedno z nejznámějších center českého sklářství. Historické náměstí, Sklářské muzeum i zdejší dílny připomínají řemeslo, které město formuje po staletí.",
    "support": "Otevřete mapu Europe Exploreru přímo nad náměstím Míru a prohlédněte si centrum města v podhůří Lužických hor.",
    "cta": "Prozkoumat Nový Bor na mapě",
    "storyTitle": "Jak se z malé osady stalo město skla",
    "factLabel": "Věděli jste?",
    "fact": "Sklářské muzeum sídlí v empírové budově z roku 1804; zdejší muzeum založil sklářský spolek roku 1893.",
    "imageAlt": "Kostel Nanebevzetí Panny Marie na náměstí Míru v Novém Boru",
    "back": "Zpět na Europe Explorer",
    "story": "Nový Bor vyrostl z malé osady, která vznikla roku 1692 rozdělením opuštěného statku. Zlom přišel s rodem Kinských: roku 1710 získal panství a na jeho žádost povýšila Marie Terezie 26. února 1757 Nový Bor na město. Jeho budoucnost však neurčovala jen nová městská práva. V podhůří Lužických hor už mělo sklářství dlouhou tradici a zdejší obchodníci, brusiči, rytci i malíři dokázali proměnit sklo v exportní zboží známé daleko za hranicemi. Sklářské muzeum sídlí v empírové budově z roku 1804; muzeum zde založil sklářský spolek roku 1893. Na náměstí Míru mu dělá společnost pozdně barokní kostel Nanebevzetí Panny Marie s cennými rokokovými varhanami. Nový Bor tak není jen místem, kde se sklo vyrábělo: po generace se tu zušlechťovalo, obchodovalo s ním a předávalo řemeslo dál."
  },
  "de": {
    "locale": "de_DE",
    "title": "Nový Bor – die Glasstadt am Fuß des Lausitzer Gebirges | Europe Explorer",
    "description": "Entdecken Sie Nový Bor, die böhmische Glasstadt mit Glasmuseum, historischem Friedensplatz und einer jahrhundertealten Handwerkstradition.",
    "kicker": "Eine Stadt, deren Geschichte im Glas weiterlebt",
    "lead": "Nový Bor entwickelte sich von einer kleinen Siedlung zu einem der bekanntesten Zentren der böhmischen Glaskunst. Der historische Platz, das Glasmuseum und die Werkstätten erzählen von einem Handwerk, das die Stadt seit Jahrhunderten prägt.",
    "support": "Die Europe-Explorer-Karte öffnet sich direkt am Friedensplatz und zeigt das historische Zentrum am Fuß des Lausitzer Gebirges.",
    "cta": "Nový Bor auf der Karte entdecken",
    "storyTitle": "Wie Glas aus einer kleinen Siedlung eine Stadt machte",
    "factLabel": "Schon gewusst?",
    "fact": "Das Glasmuseum befindet sich in einem Empiregebäude von 1804; gegründet wurde es 1893 von einer Vereinigung der Glasarbeiter.",
    "imageAlt": "Mariä-Himmelfahrt-Kirche am Friedensplatz in Nový Bor",
    "back": "Zurück zu Europe Explorer",
    "story": "Nový Bor entstand 1692 auf dem Gelände eines verlassenen Hofes. Die Familie Kinsky übernahm 1710 die Herrschaft; auf ihre Bitte erhob Maria Theresia den Ort am 26. Februar 1757 zur Stadt. Seine Zukunft prägte vor allem das Glas. In den Ausläufern des Lausitzer Gebirges hatten Glasherstellung und Veredelung lange Tradition. Händler, Schleifer, Graveure und Glasmaler machten daraus ein Gewerbe, dessen Erzeugnisse weit über Böhmen hinaus bekannt wurden. Das Glasmuseum befindet sich in einem Empiregebäude von 1804 und wurde 1893 von einer Vereinigung der Glasarbeiter gegründet. Am Friedensplatz steht auch die spätbarocke Mariä-Himmelfahrt-Kirche mit ihrer Rokokoorgel. Nový Bor war nicht nur ein Ort der Glasproduktion: Hier wurde Glas veredelt, gehandelt und das Wissen weitergegeben."
  },
  "en": {
    "locale": "en_US",
    "title": "Nový Bor – Czechia’s glassmaking town beneath the Lusatian Mountains | Europe Explorer",
    "description": "Explore Nový Bor, a Czech glassmaking town with a historic glass museum, Míru Square and a craft tradition known far beyond the region.",
    "kicker": "A town where glassmaking became a lasting identity",
    "lead": "Nový Bor grew from a small 17th-century settlement into one of the best-known centres of Czech glass craftsmanship. Its historic square, glass museum and workshops reveal a tradition that still shapes the town.",
    "support": "Open the Europe Explorer map centred on Míru Square and explore the town beneath the Lusatian Mountains.",
    "cta": "Explore Nový Bor on the map",
    "storyTitle": "How glass shaped a town",
    "factLabel": "Did you know?",
    "fact": "The Glass Museum occupies an Empire-style building from 1804; it was founded in 1893 by a local glassworkers’ association.",
    "imageAlt": "Church of the Assumption on Míru Square in Nový Bor",
    "back": "Back to Europe Explorer",
    "story": "Nový Bor began in 1692 on the land of an abandoned farm. The Kinsky family acquired the estate in 1710, and at the count’s request Maria Theresa granted the place town status on 26 February 1757. Its future was shaped above all by glass. In the foothills of the Lusatian Mountains, glassmaking and decoration had deep roots. Merchants, cutters, engravers and painters built a trade whose products travelled far beyond Bohemia. The Glass Museum occupies an Empire-style building from 1804; it was founded here in 1893 by a glassworkers’ association. Míru Square is also marked by the late-Baroque Church of the Assumption and its Rococo organ. Nový Bor became more than a place where glass was made: it was refined, traded and its skills passed on."
  },
  "es": {
    "locale": "es_ES",
    "title": "Nový Bor – la ciudad del vidrio en los montes de Lusacia | Europe Explorer",
    "description": "Descubre Nový Bor, ciudad del vidrio en Bohemia, con su museo histórico, la plaza Míru y una tradición artesanal reconocida internacionalmente.",
    "kicker": "Una ciudad cuya identidad se forjó con el vidrio",
    "lead": "Nový Bor pasó de ser un pequeño asentamiento a convertirse en uno de los centros más conocidos del vidrio checo. Su plaza histórica, el museo y los talleres mantienen viva una tradición centenaria.",
    "support": "Abre el mapa de Europe Explorer centrado en la plaza Míru y explora el centro urbano al pie de los montes de Lusacia.",
    "cta": "Explorar Nový Bor en el mapa",
    "storyTitle": "El vidrio que dio forma a una ciudad",
    "factLabel": "¿Sabías que…?",
    "fact": "El Museo del Vidrio ocupa un edificio de estilo Imperio de 1804 y fue fundado en 1893 por una asociación local de trabajadores del vidrio.",
    "imageAlt": "Iglesia de la Asunción en la plaza Míru de Nový Bor",
    "back": "Volver a Europe Explorer",
    "story": "Nový Bor nació en 1692 en los terrenos de una granja abandonada. La familia Kinsky adquirió el señorío en 1710 y, a petición del conde, María Teresa concedió al lugar el título de ciudad el 26 de febrero de 1757. Su futuro lo marcó sobre todo el vidrio. En las estribaciones de los montes de Lusacia, su fabricación y decoración tenían profundas raíces. Comerciantes, talladores, grabadores y pintores desarrollaron un oficio cuyos productos viajaban más allá de Bohemia. El Museo del Vidrio ocupa un edificio de estilo Imperio de 1804 y fue fundado allí en 1893 por una asociación de trabajadores del vidrio. En la plaza Míru se alza también la iglesia tardobarroca de la Asunción. Nový Bor no fue solo un lugar de fabricación: aquí el vidrio se perfeccionó y comercializó."
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Nový Bor – la ville du verre au pied des monts de Lusace | Europe Explorer",
    "description": "Découvrez Nový Bor, ville verrière de Bohême, son musée historique, la place Míru et une tradition artisanale de renommée internationale.",
    "kicker": "Une ville dont l’identité s’est façonnée autour du verre",
    "lead": "Nový Bor est passé d’un petit établissement à l’un des centres les plus connus de l’art verrier tchèque. Sa place historique, son musée du Verre et ses ateliers témoignent d’une tradition toujours vivante.",
    "support": "Ouvrez la carte Europe Explorer centrée sur la place Míru et découvrez le centre-ville au pied des monts de Lusace.",
    "cta": "Explorer Nový Bor sur la carte",
    "storyTitle": "Le verre qui a façonné une ville",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le musée du Verre occupe un bâtiment de style Empire datant de 1804 ; il fut fondé en 1893 par une association locale d’ouvriers verriers.",
    "imageAlt": "Église de l’Assomption sur la place Míru à Nový Bor",
    "back": "Retour à Europe Explorer",
    "story": "Nový Bor naquit en 1692 sur les terres d’une ferme abandonnée. La famille Kinsky acquit le domaine en 1710 et, à la demande du comte, Marie-Thérèse accorda au lieu le statut de ville le 26 février 1757. Mais son avenir fut surtout façonné par le verre. Dans les contreforts des monts de Lusace, sa fabrication et sa décoration avaient de profondes racines. Marchands, tailleurs, graveurs et peintres développèrent un métier dont les produits circulaient au-delà de la Bohême. Le musée du Verre occupe un bâtiment de style Empire de 1804 ; il fut fondé ici en 1893 par une association d’ouvriers verriers. La place Míru accueille aussi l’église de l’Assomption, de style baroque tardif. Nový Bor n’était pas seulement un lieu de fabrication : le verre y était travaillé, commercialisé."
  },
  "it": {
    "locale": "it_IT",
    "title": "Nový Bor – la città del vetro ai piedi dei Monti Lusaziani | Europe Explorer",
    "description": "Scopri Nový Bor, città boema del vetro, il suo museo storico, la piazza Míru e una tradizione artigianale conosciuta in tutto il mondo.",
    "kicker": "Una città la cui identità vive nell’arte del vetro",
    "lead": "Nový Bor è cresciuta da piccolo insediamento fino a diventare uno dei centri più noti della lavorazione del vetro in Boemia. La piazza storica, il museo e le botteghe raccontano una tradizione ancora viva.",
    "support": "Apri la mappa di Europe Explorer centrata sulla piazza Míru e scopri il centro cittadino ai piedi dei Monti Lusaziani.",
    "cta": "Esplora Nový Bor sulla mappa",
    "storyTitle": "Il vetro che ha dato forma a una città",
    "factLabel": "Lo sapevi?",
    "fact": "Il Museo del Vetro ha sede in un edificio in stile Impero del 1804; fu fondato nel 1893 da un’associazione locale di lavoratori del vetro.",
    "imageAlt": "Chiesa dell’Assunzione sulla piazza Míru a Nový Bor",
    "back": "Torna a Europe Explorer",
    "story": "Nový Bor nacque nel 1692 sui terreni di una fattoria abbandonata. La famiglia Kinsky acquisì la tenuta nel 1710 e, su richiesta del conte, Maria Teresa elevò il villaggio al rango di città il 26 febbraio 1757. Il suo futuro fu segnato soprattutto dal vetro. Ai piedi dei Monti Lusaziani la lavorazione e la decorazione del vetro avevano radici profonde. Commercianti, molatori, incisori e pittori svilupparono un’attività i cui prodotti raggiunsero mercati oltre la Boemia. Il Museo del Vetro ha sede in un edificio in stile Impero del 1804; fu fondato nel 1893 da un’associazione di lavoratori del vetro. Sulla piazza Míru sorge anche la chiesa tardobarocca dell’Assunzione. Nový Bor non fu soltanto un luogo di produzione: qui il vetro veniva rifinito, commerciato e il sapere artigiano trasmesso."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Nový Bor – de glasstad aan de voet van het Lausitzer Gebergte | Europe Explorer",
    "description": "Ontdek Nový Bor, de Tsjechische glasstad met een historisch glasmuseum, het Míru-plein en een eeuwenoude ambachtstraditie.",
    "kicker": "Een stad waarvan de identiteit door glas is gevormd",
    "lead": "Nový Bor groeide van een kleine nederzetting uit tot een van de bekendste centra van de Tsjechische glaskunst. Het historische plein, het Glasmuseum en de werkplaatsen houden een eeuwenoude traditie levend.",
    "support": "Open de Europe Explorer-kaart direct bij het Míru-plein en verken het centrum aan de voet van het Lausitzer Gebergte.",
    "cta": "Ontdek Nový Bor op de kaart",
    "storyTitle": "Hoe glas een stad vormgaf",
    "factLabel": "Wist je dat?",
    "fact": "Het Glasmuseum is gevestigd in een Empiregebouw uit 1804 en werd in 1893 opgericht door een plaatselijke vereniging van glasarbeiders.",
    "imageAlt": "Maria-Hemelvaartkerk aan het Míru-plein in Nový Bor",
    "back": "Terug naar Europe Explorer",
    "story": "Nový Bor ontstond in 1692 op het terrein van een verlaten boerderij. De familie Kinsky verwierf het landgoed in 1710 en op verzoek van de graaf verleende Maria Theresia de plaats op 26 februari 1757 stadsrechten. Toch werd de toekomst vooral door glas bepaald. In de uitlopers van het Lausitzer Gebergte hadden glasbewerking en veredeling diepe wortels. Handelaren, slijpers, graveurs en glasschilders maakten er een bedrijfstak van waarvan de producten ver buiten Bohemen bekend werden. Het Glasmuseum is gevestigd in een Empiregebouw uit 1804 en werd in 1893 opgericht door een vereniging van glasarbeiders. Aan het Míru-plein staat de laatbarokke Maria-Hemelvaartkerk. Nový Bor was niet alleen een plaats waar glas werd gemaakt: het werd er verfijnd, verhandeld en het ambacht werd doorgegeven."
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
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Haida'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-novy-bor')
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="2336"><meta property="og:image:height" content="3504">',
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="3648" height="2736" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml, '</main>', '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
