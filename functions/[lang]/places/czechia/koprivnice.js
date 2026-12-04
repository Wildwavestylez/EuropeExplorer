import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/koprivnice'
const CENTER = { lat: '49.59323', lon: '18.14439', zoom: '16' }
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Kop%C5%99ivnice%2C_Technick%C3%A9_muzeum_Tatra%2C_vstup.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Kop%C5%99ivnice,_Technick%C3%A9_muzeum_Tatra,_vstup.jpg",
  "author": "Jan Polák",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  "cs": "Česká republika",
  "de": "Tschechien",
  "en": "Czechia",
  "es": "Chequia",
  "fr": "Tchéquie",
  "it": "Cechia",
  "nl": "Tsjechië"
}
const LANGS ={
  "cs": {
    "locale": "cs_CZ",
    "title": "Kopřivnice – město Tatry, automobilových legend a podhůří Beskyd | Europe Explorer",
    "description": "Objevte Kopřivnici: rodiště automobilové značky Tatra, příběh vozu Präsident, Slovenskou strelu i výhledy na Beskydy.",
    "kicker": "Město, kde se z kočárů zrodila automobilová legenda",
    "lead": "Kopřivnice spojuje příběh slavné Tatry, technické unikáty včetně Slovenské strely a zelenou krajinu pod Beskydami.",
    "support": "Na mapě objevujte Kopřivnici a okolí; dostupná místa se zobrazují podle aktuálního pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Kopřivnici na mapě",
    "storyTitle": "Od kočárů k legendě jménem Tatra",
    "factLabel": "Věděli jste?",
    "fact": "V roce 1897 vznikl v Kopřivnici automobil Präsident. Slovenská strela, vyrobená v Tatře roku 1936, je dnes národní kulturní památkou.",
    "imageAlt": "Vstup do Technického muzea Tatra v Kopřivnici",
    "back": "Zpět na Europe Explorer",
    "story": "Kopřivnice leží v podhůří Beskyd, kde se průmyslová odvaha potkává s lašskou tradicí. Její počátky sahají do 13. století, kdy pod hradem Šostýnem vznikla osada. Zásadní obrat přišel roku 1850: Ignác Šustala zde začal vyrábět kočáry a položil základ podniku, z něhož vyrostla Tatra. V roce 1897 opustil kopřivnickou továrnu automobil Präsident, průkopnický vůz své doby. Technická muzea dnes připomínají cestu od kočárů k osobním automobilům a nákladním speciálům. K místnímu příběhu patří také Slovenská strela, motorový vůz z roku 1936, i rodáci Emil Zátopek a malíř Zdeněk Burian. Nad městem zůstávají ruiny Šostýna a stezky stoupají k Bílé hoře. Kopřivnice tak není jen městem automobilů: její technické dědictví přirozeně doplňuje krajina Podbeskydí."
  },
  "de": {
    "locale": "de_DE",
    "title": "Kopřivnice (Nesselsdorf) – Heimat von Tatra und Automobilgeschichte | Europe Explorer",
    "description": "Entdecke Kopřivnice: die Wurzeln von Tatra, den Wagen Präsident, den Schnelltriebwagen Slovenská strela und die Beskidenlandschaft.",
    "kicker": "Wo aus Kutschen eine Automobillegende wurde",
    "lead": "Kopřivnice verbindet die Geschichte von Tatra, technische Raritäten wie die Slovenská strela und die grüne Landschaft am Fuß der Beskiden.",
    "support": "Entdecke Kopřivnice und Umgebung auf der Karte; sichtbare Orte richten sich nach der aktuellen Datenabdeckung.",
    "cta": "Kopřivnice auf der Karte entdecken",
    "storyTitle": "Von der Kutsche zur Legende Tatra",
    "factLabel": "Schon gewusst?",
    "fact": "1897 entstand in Kopřivnice das Automobil Präsident. Der 1936 bei Tatra gebaute Schnelltriebwagen Slovenská strela ist heute ein nationales Kulturdenkmal.",
    "imageAlt": "Eingang des Technischen Tatra-Museums in Kopřivnice",
    "back": "Zurück zu Europe Explorer",
    "story": "Kopřivnice liegt am Fuß der Beskiden und verbindet Technik mit der Lachischen Region. Die Anfänge reichen ins 13. Jahrhundert zurück: Unterhalb der Burg Šostýn entstand eine Siedlung. 1850 begann Ignác Šustala hier mit der Kutschenherstellung und legte den Grundstein für Tatra. 1897 verließ der Wagen Präsident die örtliche Fabrik – ein Pionier der Automobilgeschichte Österreich-Ungarns. Die Museen erzählen den Weg von den Kutschen zu den legendären Pkw und Lastwagen. Ein weiteres Kapitel schreibt die 1936 gebaute Slovenská strela, von der ein Triebwagen erhalten blieb. Hier wurden auch Emil Zátopek und Zdeněk Burian geboren. Die Ruinen von Šostýn erinnern ans Mittelalter; Wege führen hinauf zum Weißen Berg. So treffen Technik und die Landschaft des Beskidenvorlands aufeinander."
  },
  "en": {
    "locale": "en_US",
    "title": "Kopřivnice – birthplace of Tatra and a story of motoring innovation | Europe Explorer",
    "description": "Explore Kopřivnice, home of Tatra, the pioneering Präsident car, the Slovenská strela railcar and the Beskydy foothills.",
    "kicker": "Where a carriage workshop became an automotive legend",
    "lead": "Kopřivnice brings together Tatra’s remarkable story, engineering treasures such as the Slovenská strela and the green Beskydy foothills.",
    "support": "Explore Kopřivnice and its surroundings on the map; available places reflect Europe Explorer’s current coverage.",
    "cta": "Explore Kopřivnice on the map",
    "storyTitle": "From carriages to the Tatra legend",
    "factLabel": "Did you know?",
    "fact": "The Präsident automobile was built in Kopřivnice in 1897. The Slovenská strela railcar, made by Tatra in 1936, is now a Czech national cultural monument.",
    "imageAlt": "Entrance to the Tatra Technical Museum in Kopřivnice",
    "back": "Back to Europe Explorer",
    "story": "Kopřivnice lies in the foothills of the Beskydy Mountains, where industrial heritage meets the traditions of the Lachian region. Its beginnings reach back to the 13th century, when a settlement grew below Šostýn Castle. In 1850, Ignác Šustala began making carriages here, laying the foundations for Tatra. In 1897, the factory produced the Präsident, a pioneering automobile of the Austro-Hungarian era. The museums trace the journey from horse-drawn vehicles to cars and heavy trucks. Another icon is the Slovenská strela, a railcar built here in 1936, with one example preserved nearby. Kopřivnice is also the birthplace of Olympic runner Emil Zátopek and illustrator Zdeněk Burian. The ruins of Šostýn recall the town’s medieval roots; paths climb towards Bílá hora and views of the Beskydy."
  },
  "es": {
    "locale": "es_ES",
    "title": "Kopřivnice – cuna de Tatra y de una gran historia del automóvil | Europe Explorer",
    "description": "Descubre Kopřivnice, ciudad ligada a Tatra, al automóvil Präsident, al tren Slovenská strela y a las estribaciones de los Beskydy.",
    "kicker": "Donde un taller de carruajes dio origen a una leyenda",
    "lead": "Kopřivnice reúne la historia de Tatra, tesoros técnicos como la Slovenská strela y los paisajes verdes al pie de los Beskydy.",
    "support": "Explora Kopřivnice y sus alrededores en el mapa; los lugares disponibles reflejan la cobertura actual de Europe Explorer.",
    "cta": "Explorar Kopřivnice en el mapa",
    "storyTitle": "De los carruajes a la leyenda Tatra",
    "factLabel": "¿Sabías que…?",
    "fact": "El automóvil Präsident se fabricó en Kopřivnice en 1897. La Slovenská strela, construida por Tatra en 1936, es hoy monumento cultural nacional checo.",
    "imageAlt": "Entrada del Museo Técnico Tatra en Kopřivnice",
    "back": "Volver a Europe Explorer",
    "story": "Kopřivnice se encuentra en las estribaciones de los Beskydy, donde la industria convive con la cultura tradicional de Laquia. Sus orígenes se remontan al siglo XIII, cuando surgió un asentamiento bajo el castillo de Šostýn. En 1850, Ignác Šustala comenzó a fabricar carruajes y sentó las bases de Tatra. En 1897 salió de la fábrica el automóvil Präsident, pionero de la época austrohúngara. Los museos cuentan la evolución desde los carruajes hasta los automóviles y camiones legendarios. Otro símbolo es la Slovenská strela, un automotor construido aquí en 1936, del que se conserva un ejemplar. Las ruinas de Šostýn recuerdan el pasado medieval y los senderos suben hacia Bílá hora, con vistas a los Beskydy. Kopřivnice une historia técnica y naturaleza."
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Kopřivnice – berceau de Tatra et de l’innovation automobile | Europe Explorer",
    "description": "Découvrez Kopřivnice, liée à Tatra, à l’automobile Präsident, à l’autorail Slovenská strela et aux paysages des Beskides.",
    "kicker": "Là où un atelier de carrossier devint une légende automobile",
    "lead": "Kopřivnice réunit l’histoire de Tatra, des trésors techniques comme la Slovenská strela et les paysages verdoyants au pied des Beskides.",
    "support": "Explorez Kopřivnice et ses environs sur la carte ; les lieux visibles reflètent la couverture actuelle d’Europe Explorer.",
    "cta": "Explorer Kopřivnice sur la carte",
    "storyTitle": "Des calèches à la légende Tatra",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’automobile Präsident fut construite à Kopřivnice en 1897. La Slovenská strela, fabriquée par Tatra en 1936, est aujourd’hui un monument culturel national tchèque.",
    "imageAlt": "Entrée du musée technique Tatra à Kopřivnice",
    "back": "Retour à Europe Explorer",
    "story": "Kopřivnice se situe au pied des Beskides, où l’industrie rencontre les traditions de la Lachie morave. Ses origines remontent au XIIIe siècle : un village s’est développé sous le château de Šostýn. En 1850, Ignác Šustala commence à fabriquer des voitures hippomobiles et pose les bases de Tatra. En 1897, l’usine produit la Präsident, automobile pionnière de l’époque austro-hongroise. Les musées retracent le passage des calèches aux voitures et camions emblématiques. Autre symbole : la Slovenská strela, autorail construit ici en 1936, dont un exemplaire a été conservé. Les ruines de Šostýn rappellent le passé médiéval ; les sentiers montent vers Bílá hora et les panoramas des Beskides. Kopřivnice associe patrimoine technique et nature."
  },
  "it": {
    "locale": "it_IT",
    "title": "Kopřivnice – la città di Tatra e delle grandi innovazioni automobilistiche | Europe Explorer",
    "description": "Scopri Kopřivnice, legata a Tatra, all’auto Präsident, all’automotrice Slovenská strela e ai paesaggi dei Beskydy.",
    "kicker": "Dove una bottega di carrozze diede vita a una leggenda",
    "lead": "Kopřivnice unisce la storia di Tatra, tesori tecnici come la Slovenská strela e il verde paesaggio ai piedi dei Beskydy.",
    "support": "Esplora Kopřivnice e i dintorni sulla mappa; i luoghi disponibili riflettono la copertura attuale di Europe Explorer.",
    "cta": "Esplora Kopřivnice sulla mappa",
    "storyTitle": "Dalle carrozze alla leggenda Tatra",
    "factLabel": "Lo sapevi?",
    "fact": "L’automobile Präsident fu costruita a Kopřivnice nel 1897. La Slovenská strela, realizzata da Tatra nel 1936, è oggi un monumento culturale nazionale ceco.",
    "imageAlt": "Ingresso del Museo tecnico Tatra a Kopřivnice",
    "back": "Torna a Europe Explorer",
    "story": "Kopřivnice sorge ai piedi dei Beskydy, dove l’industria incontra le tradizioni della Lachia morava. Le sue origini risalgono al XIII secolo, quando sotto il castello di Šostýn nacque un insediamento. Nel 1850 Ignác Šustala iniziò a costruire carrozze, ponendo le basi di Tatra. Nel 1897 dalla fabbrica uscì la Präsident, automobile pionieristica dell’epoca austro-ungarica. I musei raccontano il passaggio dalle carrozze ai celebri modelli e ai grandi camion. Un altro simbolo è la Slovenská strela, automotrice costruita qui nel 1936, di cui si è conservato un esemplare. Le rovine di Šostýn ricordano le origini medievali; i sentieri salgono verso Bílá hora e i panorami dei Beskydy. Kopřivnice unisce tecnica e natura."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Kopřivnice – de bakermat van Tatra en automobielgeschiedenis | Europe Explorer",
    "description": "Ontdek Kopřivnice, de stad van Tatra, de pioniersauto Präsident, de Slovenská strela en de uitlopers van het Beskidengebergte.",
    "kicker": "Waar een koetsenmakerij een automobiellegende werd",
    "lead": "Kopřivnice verbindt het verhaal van Tatra met technische bijzonderheden zoals de Slovenská strela en het groene landschap van de Beskiden.",
    "support": "Verken Kopřivnice en omgeving op de kaart; beschikbare plaatsen volgen de actuele dekking van Europe Explorer.",
    "cta": "Ontdek Kopřivnice op de kaart",
    "storyTitle": "Van koetsen tot de Tatra-legende",
    "factLabel": "Wist je dat?",
    "fact": "De auto Präsident werd in 1897 in Kopřivnice gebouwd. De Slovenská strela, in 1936 door Tatra gemaakt, is nu een Tsjechisch nationaal cultureel monument.",
    "imageAlt": "Ingang van het Technisch Tatra Museum in Kopřivnice",
    "back": "Terug naar Europe Explorer",
    "story": "Kopřivnice ligt aan de voet van het Beskidengebergte, waar industriegeschiedenis samengaat met de Lachische traditie. De oorsprong gaat terug tot de 13e eeuw, toen onder kasteel Šostýn een nederzetting ontstond. In 1850 begon Ignác Šustala hier koetsen te bouwen en legde hij de basis voor Tatra. In 1897 rolde de Präsident uit de fabriek, een pioniersauto uit de tijd van Oostenrijk-Hongarije. De musea vertellen de ontwikkeling van koetsen tot bijzondere auto’s en zware vrachtwagens. Een ander symbool is de Slovenská strela, een motorwagen die hier in 1936 werd gebouwd; één exemplaar bleef bewaard. De ruïnes van Šostýn herinneren aan het middeleeuwse verleden; wandelpaden voeren naar Bílá hora en uitzicht over de Beskiden. Kopřivnice brengt techniek en natuur samen."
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
    '<span aria-current="page">Kopřivnice</span></nav>'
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
      name: 'Kopřivnice',
      alternateName: ['Nesselsdorf'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Moravian-Silesian Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.59323, longitude: 18.14439 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: 'Kopřivnice', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-koprivnice')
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Kopřivnice</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="5184" height="3456" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
