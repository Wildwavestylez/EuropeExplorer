import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/jesenik'
const CENTER = { lat: '50.2297', lon: '17.2069', zoom: '16' }
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Vodn%C3%AD_tvrz_v_Jesen%C3%ADku.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Vodn%C3%AD_tvrz_v_Jesen%C3%ADku.jpg',
  author: 'Tomáš Neuwirth',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia',
  fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  "cs": "Střední Morava",
  "de": "Mittelmähren",
  "en": "Central Moravia",
  "es": "Moravia Central",
  "fr": "Moravie centrale",
  "it": "Moravia centrale",
  "nl": "Centraal-Moravië"
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Jeseník – lázeňské město Priessnitzových pramenů a historie | Europe Explorer",
    "description": "Objevte Jeseník: středověkou Vodní tvrz, příběh Vincenze Priessnitze, slavné lázně Gräfenberk i horskou krajinu Jeseníků.",
    "kicker": "Město pramenů mezi Jeseníky a Rychlebskými horami",
    "lead": "Jeseník spojuje středověkou Vodní tvrz, světový příběh vodoléčby Vincenze Priessnitze a horskou krajinu na severu Moravy.",
    "support": "Na mapě objevujte historické centrum Jeseníku, lázeňské okolí i další místa podle aktuálního pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Jeseník na mapě",
    "storyTitle": "Od hornického města k evropské kolébce vodoléčby",
    "story": "Jeseník leží v horské kotlině, kde se Bělá setkává se Staříčem a na starých cestách mezi Moravou a Slezskem. První písemná zmínka z roku 1267 uvádí sídlo jménem Vriwald. Ve středověku tu vyrostlo hornické město díky těžbě železné rudy. Nejvýraznější památkou je Vodní tvrz, jejíž počátky sahají k opevnění z první poloviny 14. století. Dnes v ní sídlí Vlastivědné muzeum Jesenicka, které připomíná také čarodějnické procesy 17. století. Nad městem leží Gräfenberk, kde Vincenz Priessnitz roku 1822 založil moderní vodoléčebný ústav. Jeho věhlas proměnil Jeseník ve známé lázeňské místo. Někdejší Frývaldov získal dnešní jméno v roce 1947. Jeseník tak spojuje hornickou minulost, slezské dědictví a příběh léčby vodou, který ovlivnil evropské lázeňství.",
    "factLabel": "Věděli jste?",
    "fact": "V roce 1822 založil Vincenz Priessnitz na Gräfenberku první moderní vodoléčebný ústav na světě.",
    "imageAlt": "Středověká Vodní tvrz v Jeseníku, dnes sídlo Vlastivědného muzea Jesenicka",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Jeseník – Kurstadt, Wasserburg und Heimat der Wasserheilkunde | Europe Explorer",
    "description": "Entdecken Sie Jeseník mit seiner mittelalterlichen Wasserburg, der Geschichte von Vincenz Priessnitz und dem berühmten Kurort Gräfenberk.",
    "kicker": "Eine Stadt der Quellen zwischen Altvatergebirge und Reichensteiner Gebirge",
    "lead": "Jeseník verbindet eine mittelalterliche Wasserburg, die europäische Geschichte der Wasserheilkunde und die Berglandschaft Nordmährens.",
    "support": "Entdecken Sie die Altstadt, die Kuranlagen und weitere Orte auf der Karte – je nach aktueller Datenabdeckung von Europe Explorer.",
    "cta": "Jeseník auf der Karte entdecken",
    "storyTitle": "Von der Bergbaustadt zur Wiege der europäischen Wasserheilkunde",
    "story": "Jeseník liegt in einem Bergtal, wo die Bělá und der Staříč zusammenfließen. Eine Urkunde von 1267 nennt den Ort Vriwald. Im Mittelalter entwickelte er sich dank des Eisenerzabbaus zu einer Bergbaustadt. Das markanteste Bauwerk ist die Wasserburg; ihre ersten Befestigungen stammen aus der ersten Hälfte des 14. Jahrhunderts. Heute beherbergt sie das Heimatmuseum der Region Jeseník, das auch an die Hexenprozesse des 17. Jahrhunderts erinnert. Oberhalb der Stadt liegt Gräfenberk. Dort gründete Vincenz Priessnitz 1822 eine moderne Wasserheilanstalt. So wurde Jeseník zu einem bekannten Kurort. Das frühere Freiwaldau erhielt 1947 seinen heutigen Namen. Die Stadt verbindet Bergbaugeschichte, schlesisches Erbe und eine Pioniergeschichte der Wasserheilkunde, die das europäische Kurwesen prägte.",
    "factLabel": "Schon gewusst?",
    "fact": "1822 gründete Vincenz Priessnitz auf dem Gräfenberg die weltweit erste moderne Wasserheilanstalt.",
    "imageAlt": "Die mittelalterliche Wasserburg in Jeseník, heute Sitz des Heimatmuseums der Region",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Jeseník – historic spa town and birthplace of modern hydrotherapy | Europe Explorer",
    "description": "Explore Jeseník, from its medieval Water Fortress to Vincenz Priessnitz’s pioneering hydrotherapy spa at Gräfenberk.",
    "kicker": "A town of springs between the Jeseníky and Rychleby Mountains",
    "lead": "Jeseník brings together a medieval fortress, the pioneering hydrotherapy story of Vincenz Priessnitz and the mountain landscapes of northern Moravia.",
    "support": "Explore Jeseník’s historic centre, its spa surroundings and nearby places on the map, subject to current Europe Explorer coverage.",
    "cta": "Explore Jeseník on the map",
    "storyTitle": "From mining town to a European birthplace of hydrotherapy",
    "story": "Jeseník lies in a mountain valley where the Bělá and Staříč rivers meet. A record from 1267 names the settlement Vriwald. In the Middle Ages it grew as a mining town through nearby iron-ore deposits. Its landmark is the Water Fortress, whose earliest fortifications date to the first half of the 14th century. Today it houses the Jeseník Region Museum, with an exhibition on the 17th-century witch trials. Above the town, at Gräfenberk, Vincenz Priessnitz founded a modern hydrotherapy institute in 1822. Its reputation spread across Europe and made Jeseník a famous spa. The town was known as Frývaldov until 1947, when it received its present name. Jeseník brings together mining heritage, Silesian history and a pioneering spa story that helped shape Europe’s approach to water treatments.",
    "factLabel": "Did you know?",
    "fact": "In 1822, Vincenz Priessnitz founded the world’s first modern hydrotherapy institute at Gräfenberk.",
    "imageAlt": "The medieval Water Fortress in Jeseník, now home to the Jeseník Region Museum",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Jeseník – ciudad termal y cuna de la hidroterapia moderna | Europe Explorer",
    "description": "Descubre Jeseník: su Fortaleza del Agua medieval, la historia de Vincenz Priessnitz y el famoso balneario de Gräfenberk.",
    "kicker": "La ciudad de los manantiales entre los montes Jeseníky y Rychleby",
    "lead": "Jeseník reúne una fortaleza medieval, la historia pionera de la hidroterapia de Vincenz Priessnitz y paisajes de montaña.",
    "support": "Explora el centro histórico, el entorno termal y otros lugares en el mapa, según la cobertura actual de Europe Explorer.",
    "cta": "Explorar Jeseník en el mapa",
    "storyTitle": "De ciudad minera a cuna europea de la hidroterapia",
    "story": "Jeseník se encuentra en un valle montañoso donde confluyen los ríos Bělá y Staříč. Un documento de 1267 menciona el lugar como Vriwald. En la Edad Media creció como ciudad minera gracias al hierro de sus alrededores. Su monumento es la Fortaleza del Agua, cuyas primeras defensas datan de la primera mitad del siglo XIV. Hoy alberga el Museo de Jeseník, que también recuerda los procesos por brujería del siglo XVII. Sobre la ciudad está Gräfenberk, donde Vincenz Priessnitz fundó en 1822 un moderno establecimiento de hidroterapia. Su fama se extendió por Europa y convirtió Jeseník en un destino termal reconocido. La ciudad se llamó Frývaldov hasta 1947, cuando adoptó su nombre actual. Aquí se unen la memoria minera, el legado silesiano y una historia pionera de los tratamientos con agua.",
    "factLabel": "¿Sabías que…?",
    "fact": "En 1822, Vincenz Priessnitz fundó en Gräfenberk el primer establecimiento moderno de hidroterapia del mundo.",
    "imageAlt": "La Fortaleza del Agua medieval de Jeseník, hoy sede del Museo de Jeseník",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Jeseník – ville thermale et berceau de l’hydrothérapie moderne | Europe Explorer",
    "description": "Découvrez Jeseník, sa forteresse médiévale, l’histoire de Vincenz Priessnitz et la célèbre station thermale de Gräfenberk.",
    "kicker": "La ville des sources entre les monts Jeseníky et Rychleby",
    "lead": "Jeseník réunit une forteresse médiévale, l’histoire pionnière de l’hydrothérapie de Vincenz Priessnitz et des paysages de montagne.",
    "support": "Explorez le centre historique, les thermes et les environs sur la carte, selon la couverture actuelle d’Europe Explorer.",
    "cta": "Explorer Jeseník sur la carte",
    "storyTitle": "De ville minière au berceau européen de l’hydrothérapie",
    "story": "Jeseník se trouve dans une vallée montagneuse où se rejoignent les rivières Bělá et Staříč. Un document de 1267 mentionne le lieu sous le nom de Vriwald. Au Moyen Âge, il devient une ville minière grâce aux gisements de fer voisins. Son monument est la forteresse d’eau, datant de la première moitié du XIVe siècle. Elle abrite aujourd’hui le musée de Jeseník, qui évoque aussi les procès de sorcellerie du XVIIe siècle. Au-dessus de la ville, à Gräfenberk, Vincenz Priessnitz fonde en 1822 un établissement moderne d’hydrothérapie. Sa réputation se répand en Europe et fait de Jeseník une station thermale renommée. Autrefois appelée Frývaldov, la ville prend son nom actuel en 1947. Son histoire réunit héritage minier, mémoire silésienne et histoire pionnière des soins par l’eau.",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 1822, Vincenz Priessnitz fonda à Gräfenberk le premier établissement moderne d’hydrothérapie au monde.",
    "imageAlt": "La forteresse médiévale de Jeseník, qui abrite aujourd’hui le musée régional",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Jeseník – città termale e culla dell’idroterapia moderna | Europe Explorer",
    "description": "Scopri Jeseník: la Fortezza sull’acqua medievale, la storia di Vincenz Priessnitz e il celebre centro termale di Gräfenberk.",
    "kicker": "La città delle sorgenti tra i monti Jeseníky e Rychleby",
    "lead": "Jeseník unisce una fortezza medievale, la storia pionieristica dell’idroterapia di Vincenz Priessnitz e paesaggi montani.",
    "support": "Esplora il centro storico, le terme e i dintorni sulla mappa, secondo la copertura attuale di Europe Explorer.",
    "cta": "Esplora Jeseník sulla mappa",
    "storyTitle": "Da città mineraria a culla europea dell’idroterapia",
    "story": "Jeseník sorge in una valle montana dove si incontrano i fiumi Bělá e Staříč. Un documento del 1267 cita l’insediamento come Vriwald. Nel Medioevo divenne una città mineraria grazie ai vicini giacimenti di ferro. Il monumento principale è la Fortezza sull’acqua, le cui prime fortificazioni risalgono alla prima metà del XIV secolo. Oggi ospita il Museo regionale di Jeseník, che racconta anche i processi alle streghe del XVII secolo. Sopra la città, a Gräfenberk, Vincenz Priessnitz fondò nel 1822 un moderno istituto di idroterapia. La sua fama si diffuse in Europa e rese Jeseník una rinomata località termale. La città si chiamò Frývaldov fino al 1947, quando assunse il nome attuale. Qui si incontrano memoria mineraria, eredità slesiana e una storia pionieristica delle cure con l’acqua.",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1822 Vincenz Priessnitz fondò a Gräfenberk il primo moderno istituto di idroterapia al mondo.",
    "imageAlt": "La Fortezza sull’acqua medievale di Jeseník, oggi sede del Museo regionale",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Jeseník – kuuroord en bakermat van moderne hydrotherapie | Europe Explorer",
    "description": "Ontdek Jeseník met de middeleeuwse Waterburcht, het verhaal van Vincenz Priessnitz en het beroemde kuuroord Gräfenberk.",
    "kicker": "De bronnenstad tussen het Jeseníky- en Rychlebygebergte",
    "lead": "Jeseník verbindt een middeleeuwse burcht, het pioniersverhaal van Vincenz Priessnitz en de berglandschappen van Noord-Moravië.",
    "support": "Ontdek het historische centrum, de kuurwijk en andere plekken op de kaart, afhankelijk van de actuele dekking van Europe Explorer.",
    "cta": "Ontdek Jeseník op de kaart",
    "storyTitle": "Van mijnstad tot Europese bakermat van hydrotherapie",
    "story": "Jeseník ligt in een bergdal waar de rivieren Bělá en Staříč samenkomen. Een bron uit 1267 noemt de nederzetting Vriwald. In de middeleeuwen groeide zij dankzij ijzererts uit tot een mijnstad. Het meest kenmerkende monument is de Waterburcht, waarvan de eerste verdedigingswerken uit de eerste helft van de 14e eeuw dateren. Tegenwoordig is hier het Regionaal Museum van Jeseník gevestigd, met ook aandacht voor de heksenprocessen uit de 17e eeuw. Boven de stad ligt Gräfenberk, waar Vincenz Priessnitz in 1822 een modern centrum voor hydrotherapie stichtte. De faam verspreidde zich door Europa en maakte Jeseník tot een bekende kuurplaats. Tot 1947 heette de stad Frývaldov; daarna kreeg zij haar huidige naam. Mijnbouwgeschiedenis, Silezisch erfgoed en een baanbrekend kuurverhaal komen hier samen.",
    "factLabel": "Wist je dat?",
    "fact": "In 1822 stichtte Vincenz Priessnitz in Gräfenberk het eerste moderne hydrotherapie-instituut ter wereld.",
    "imageAlt": "De middeleeuwse Waterburcht in Jeseník, tegenwoordig het Regionaal Museum",
    "back": "Terug naar Europe Explorer"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<a href="/' + lang + '/places/czechia/central-moravia">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Jeseník</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Jeseník',
      alternateName: ['Frývaldov', 'Freiwaldau', 'Vriwald'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Olomouc Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 50.2297, longitude: 17.2069 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/czechia/central-moravia' },
        { '@type': 'ListItem', position: 3, name: 'Jeseník', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-jesenik')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Jeseník</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1500" height="1014" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
