import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'sk-chopok'
const SLUG = '/places/slovakia/chopok'
const CENTER = { lat: '48.94301', lon: '19.59269', zoom: '14' } // Verified summit coordinates (WGS84).
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Chopok_top.jpg/960px-Chopok_top.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Chopok_top.jpg",
  "author": "Gower",
  "license": "CC BY-SA 2.5",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5/"
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = { cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia', es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije' }
const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "name": "Chopok",
    "title": "Chopok – skalnatý vrchol Nízkých Tater ve výšce 2 024 m | Europe Explorer",
    "description": "Poznejte Chopok, výrazný vrchol Nízkých Tater s výhledy na Tatry a Liptov, horskou chatou pod vrcholem a přístupem z obou stran hřebene.",
    "kicker": "Horský hřeben mezi Liptovem a Horehroním",
    "lead": "Ve výšce 2 024 metrů se Chopok zvedá nad hlavním hřebenem Nízkých Tater. Skalnatý vrchol, horská chata a široké výhledy z něj dělají jedno z nejvýraznějších míst slovenských hor.",
    "support": "Na mapě Europe Exploreru si prohlédněte polohu Chopku a okolní hřeben Nízkých Tater.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Vrchol, který spojuje dvě horské strany",
    "factLabel": "Věděli jste?",
    "fact": "Horní stanice lanovky Jasná leží ve výšce 2 004 m n. m. – skutečný vrchol Chopku je ještě o 20 metrů výše.",
    "imageAlt": "Skalnatý vrchol Chopku s horskou chatou Kamenná chata pod Chopkom.",
    "back": "Zpět na Slovensko",
    "story": "Chopok se zvedá do výšky 2 024 metrů na hlavním hřebeni Nízkých Tater. Jeho skalnatý vrchol leží mezi vrcholy Dereše a Konské a tvoří výraznou vyhlídku nad krajinou Liptova i Horehroní. Za jasného počasí se panorama otevírá k Vysokým Tatrám, Chočským vrchům i vzdálenějším slovenským pohořím. Jen kousek pod vrcholem stojí Kamenná chata pod Chopkom, tradiční horské zázemí pro turisty přecházející hřeben. Chopok je přístupný značenými trasami ze severu od Jasné i z jihu od Krúpové; obě strany propojuje lanovkový systém střediska Jasná. Horní stanice lanovky končí přibližně dvacet výškových metrů pod skutečným vrcholem. Hora tak spojuje vysokohorskou turistiku, zimní sport i jedinečný rozhled nad středním Slovenskem."
  },
  "de": {
    "locale": "de_SK",
    "name": "Chopok",
    "title": "Chopok – Felsgipfel der Niederen Tatra auf 2.024 Metern | Europe Explorer",
    "description": "Entdecken Sie den Chopok in der Niederen Tatra: weite Bergblicke, die Kamenná chata und Zugänge von Liptau und Horehronie.",
    "kicker": "Ein Gipfel zwischen Liptau und Horehronie",
    "lead": "Auf 2.024 Metern erhebt sich der Chopok über dem Hauptkamm der Niederen Tatra. Der felsige Gipfel, eine Berghütte und weite Ausblicke machen ihn zu einem markanten Ziel der slowakischen Berge.",
    "support": "Entdecken Sie die Lage des Chopok und den umliegenden Kamm der Niederen Tatra auf der Europe-Explorer-Karte.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Ein Gipfel verbindet zwei Bergseiten",
    "factLabel": "Schon gewusst?",
    "fact": "Die Bergstation der Jasná-Seilbahn liegt auf 2.004 Metern – der eigentliche Chopok-Gipfel ist noch 20 Meter höher.",
    "imageAlt": "Der felsige Gipfel des Chopok mit der Berghütte Kamenná chata pod Chopkom.",
    "back": "Zurück zur Slowakei",
    "story": "Der Chopok erreicht 2.024 Meter auf dem Hauptkamm der Niederen Tatra. Sein felsiger Gipfel liegt zwischen Dereše und Konské und bietet einen weiten Blick über Liptau und Horehronie. Bei klarer Sicht reicht das Panorama bis zur Hohen Tatra, zum Choč-Gebirge und zu weiteren slowakischen Gebirgszügen. Unterhalb des Gipfels steht die Kamenná chata pod Chopkom, eine traditionelle Berghütte für Wanderer auf dem Kammweg. Der Chopok ist über markierte Wege von Norden aus dem Gebiet Jasná und von Süden bei Krupová erreichbar; beide Seiten verbindet das Seilbahnsystem des Skigebiets Jasná. Die Bergstation endet etwa zwanzig Höhenmeter unter dem eigentlichen Gipfel. So vereint der Berg hochalpine Wanderungen, Wintersport und weite Ausblicke über die Mitte der Slowakei."
  },
  "en": {
    "locale": "en_SK",
    "name": "Chopok",
    "title": "Chopok – a 2,024-metre summit in Slovakia’s Low Tatras | Europe Explorer",
    "description": "Discover Chopok in the Low Tatras, with far-reaching mountain views, a traditional summit hut and routes from both sides of the ridge.",
    "kicker": "A high ridge between Liptov and Horehronie",
    "lead": "At 2,024 metres, Chopok rises above the main ridge of the Low Tatras. Its rocky summit, mountain hut and expansive views make it one of Slovakia’s most distinctive mountain destinations.",
    "support": "Explore Chopok’s position and the surrounding Low Tatras ridge on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "A summit connecting two mountain regions",
    "factLabel": "Did you know?",
    "fact": "The Jasná cable-car station reaches 2,004 metres; the actual summit of Chopok stands another 20 metres higher.",
    "imageAlt": "The rocky summit of Chopok with Kamenná chata pod Chopkom mountain hut.",
    "back": "Back to Slovakia",
    "story": "Chopok rises to 2,024 metres on the main ridge of the Low Tatras. Its rocky summit stands between the peaks of Dereše and Konské, forming a striking viewpoint above the regions of Liptov and Horehronie. On a clear day, the panorama reaches the High Tatras, the Choč Mountains and other distant Slovak ranges. Just below the summit stands Kamenná chata pod Chopkom, a traditional mountain hut used by hikers crossing the ridge. Chopok can be reached on marked trails from Jasná to the north and from Krupová to the south; the two sides are also linked by the Jasná cable-car system. The upper cable-car station stops roughly twenty vertical metres below the true summit. The mountain brings together high-mountain hiking, winter sports and far-reaching views across central Slovakia."
  },
  "es": {
    "locale": "es_SK",
    "name": "Chopok",
    "title": "Chopok – cumbre de 2.024 metros en los Bajos Tatras | Europe Explorer",
    "description": "Descubre Chopok, una cumbre de los Bajos Tatras con amplias vistas, un refugio de montaña y rutas desde ambos lados de la cresta.",
    "kicker": "Una cumbre entre Liptov y Horehronie",
    "lead": "A 2.024 metros, Chopok se eleva sobre la cresta principal de los Bajos Tatras. Su cima rocosa, el refugio de montaña y las vistas abiertas lo convierten en uno de los destinos más destacados de las montañas eslovacas.",
    "support": "Consulta en el mapa de Europe Explorer la ubicación de Chopok y la cresta circundante de los Bajos Tatras.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Una cumbre que une dos vertientes",
    "factLabel": "¿Sabías que…?",
    "fact": "La estación superior del teleférico de Jasná alcanza los 2.004 metros; la cima real de Chopok está 20 metros más arriba.",
    "imageAlt": "La cumbre rocosa de Chopok junto al refugio de montaña Kamenná chata pod Chopkom.",
    "back": "Volver a Eslovaquia",
    "story": "Chopok alcanza los 2.024 metros en la cresta principal de los Bajos Tatras. Su cumbre rocosa se alza entre los picos de Dereše y Konské y ofrece una vista amplia sobre Liptov y Horehronie. En días despejados, el panorama alcanza los Altos Tatras, los montes Choč y otras cordilleras eslovacas. Cerca de la cima se encuentra Kamenná chata pod Chopkom, un refugio tradicional para quienes recorren la cresta. Se puede llegar por senderos señalizados desde Jasná, al norte, y desde Krupová, al sur; ambas vertientes también están conectadas por los teleféricos de Jasná. La estación superior termina unos veinte metros verticales por debajo de la cumbre. La montaña reúne senderismo de alta montaña, deportes de invierno y amplias vistas del centro de Eslovaquia."
  },
  "fr": {
    "locale": "fr_SK",
    "name": "Chopok",
    "title": "Chopok – sommet des Basses Tatras à 2 024 mètres | Europe Explorer",
    "description": "Découvrez le Chopok dans les Basses Tatras : panoramas de montagne, refuge près du sommet et accès depuis les deux versants de la crête.",
    "kicker": "Un sommet entre le Liptov et l’Horehronie",
    "lead": "À 2 024 mètres, le Chopok domine la crête principale des Basses Tatras. Son sommet rocheux, son refuge et ses vastes panoramas en font une destination emblématique des montagnes slovaques.",
    "support": "Repérez le Chopok et la crête environnante des Basses Tatras sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Un sommet entre deux versants",
    "factLabel": "Le saviez-vous ?",
    "fact": "La station supérieure du téléphérique de Jasná atteint 2 004 mètres ; le véritable sommet du Chopok se trouve 20 mètres plus haut.",
    "imageAlt": "Le sommet rocheux du Chopok et le refuge de montagne Kamenná chata pod Chopkom.",
    "back": "Retour en Slovaquie",
    "story": "Le Chopok culmine à 2 024 mètres sur la crête principale des Basses Tatras. Son sommet rocheux se dresse entre Dereše et Konské et offre un panorama remarquable sur le Liptov et l’Horehronie. Par temps clair, la vue s’étend jusqu’aux Hautes Tatras, aux monts Choč et à d’autres massifs slovaques. Près du sommet se trouve la Kamenná chata pod Chopkom, un refuge traditionnel pour les randonneurs de la crête. Le Chopok est accessible par des sentiers balisés depuis Jasná au nord et Krupová au sud ; les deux versants sont aussi reliés par les remontées mécaniques du domaine de Jasná. La station supérieure s’arrête environ vingt mètres de dénivelé sous le sommet. La montagne associe randonnée d’altitude, sports d’hiver et vastes panoramas sur le centre de la Slovaquie."
  },
  "it": {
    "locale": "it_SK",
    "name": "Chopok",
    "title": "Chopok – vetta dei Bassi Tatra a 2.024 metri | Europe Explorer",
    "description": "Scopri il Chopok nei Bassi Tatra: panorami montani, un rifugio vicino alla vetta e sentieri accessibili da entrambi i versanti.",
    "kicker": "Una vetta tra Liptov e Horehronie",
    "lead": "A 2.024 metri, il Chopok domina la cresta principale dei Bassi Tatra. La cima rocciosa, il rifugio alpino e gli ampi panorami ne fanno una delle mete montane più caratteristiche della Slovacchia.",
    "support": "Esplora sulla mappa Europe Explorer la posizione del Chopok e la cresta circostante dei Bassi Tatra.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Una vetta che unisce due versanti",
    "factLabel": "Lo sapevi?",
    "fact": "La stazione superiore della funivia di Jasná raggiunge i 2.004 metri; la vera cima del Chopok è 20 metri più in alto.",
    "imageAlt": "La cima rocciosa del Chopok con il rifugio Kamenná chata pod Chopkom.",
    "back": "Torna alla Slovacchia",
    "story": "Il Chopok raggiunge i 2.024 metri lungo la cresta principale dei Bassi Tatra. La sua cima rocciosa si trova tra Dereše e Konské e offre un panorama sulle regioni di Liptov e Horehronie. Nelle giornate limpide lo sguardo arriva agli Alti Tatra, ai monti Choč e ad altre catene slovacche. Poco sotto la vetta sorge la Kamenná chata pod Chopkom, un tradizionale rifugio per gli escursionisti della cresta. Il Chopok è raggiungibile tramite sentieri segnalati da Jasná a nord e da Krupová a sud; i due versanti sono collegati anche dagli impianti del comprensorio Jasná. La stazione superiore termina circa venti metri di dislivello sotto la cima. La montagna unisce escursionismo d’alta quota, sport invernali e panorami sulla Slovacchia centrale."
  },
  "nl": {
    "locale": "nl_SK",
    "name": "Chopok",
    "title": "Chopok – bergtop van 2.024 meter in de Lage Tatra | Europe Explorer",
    "description": "Ontdek de Chopok in de Lage Tatra, met weidse berguitzichten, een berghut vlak bij de top en routes vanaf beide kanten van de bergkam.",
    "kicker": "Een bergtop tussen Liptov en Horehronie",
    "lead": "Op 2.024 meter steekt de Chopok boven de hoofdkam van de Lage Tatra uit. De rotsachtige top, de berghut en de weidse uitzichten maken dit een van de markantste bergbestemmingen van Slowakije.",
    "support": "Bekijk de ligging van de Chopok en de omliggende bergkam van de Lage Tatra op de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Een top die twee bergzijden verbindt",
    "factLabel": "Wist je dat?",
    "fact": "Het bovenste kabelbaanstation van Jasná ligt op 2.004 meter; de eigenlijke top van de Chopok ligt nog 20 meter hoger.",
    "imageAlt": "De rotsachtige top van de Chopok met berghut Kamenná chata pod Chopkom.",
    "back": "Terug naar Slowakije",
    "story": "De Chopok reikt tot 2.024 meter op de hoofdkam van de Lage Tatra. De rotsachtige top ligt tussen de pieken Dereše en Konské en vormt een markant uitzichtpunt boven de regio’s Liptov en Horehronie. Bij helder weer reikt het panorama tot de Hoge Tatra, het Chočgebergte en andere Slowaakse bergketens in de verte. Vlak onder de top staat Kamenná chata pod Chopkom, een traditionele berghut voor wandelaars die de bergkam volgen. De Chopok is via gemarkeerde paden bereikbaar vanuit Jasná in het noorden en Krupová in het zuiden; beide zijden zijn ook verbonden door het kabelbaansysteem van skigebied Jasná. Het bovenste kabelbaanstation eindigt ongeveer twintig hoogtemeters onder de eigenlijke top. De berg brengt bergwandelen, wintersport en weidse uitzichten over Midden-Slowakije samen."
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
    { '@context': 'https://schema.org', '@type': 'Mountain', name: t.name, alternateName: ['Chopok peak', 'Mount Chopok', 'Chopok (2,024 m)'], containedInPlace: { '@type': 'Place', name: 'Low Tatras National Park, Slovakia' }, geo: { '@type': 'GeoCoordinates', latitude: 48.94301, longitude: 19.59269, elevation: 2024 }, description: t.description, url: canonical, image: PHOTO.src },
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="960" height="1221" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery, '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/slovakia">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
