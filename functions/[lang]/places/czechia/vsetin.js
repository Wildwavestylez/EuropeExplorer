import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/vsetin'
const CENTER = { lat: '49.34089454103963', lon: '17.99941618562994', zoom: '17' }
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Z%C3%A1mek_Vset%C3%ADn.JPG/1280px-Z%C3%A1mek_Vset%C3%ADn.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Z%C3%A1mek_Vset%C3%ADn.JPG",
  "author": "Michal Kmínek",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
}
const SUPPORTED = ["cs","de","en","es","fr","it","nl"]
const COUNTRY = {
  "cs": "Česká republika",
  "de": "Tschechien",
  "en": "Czechia",
  "es": "Chequia",
  "fr": "Tchéquie",
  "it": "Cechia",
  "nl": "Tsjechië"
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Vsetín – valašské město zámku, tradic a ohýbaného nábytku | Europe Explorer",
    "description": "Objevte Vsetín: renesanční zámek s vyhlídkou, středověké kořeny, valašské tradice i průmyslové dědictví Thonetových továren.",
    "kicker": "Valašské město mezi starým zámkem a průmyslovou odvahou",
    "lead": "V údolí Vsetínské Bečvy se potkává renesanční zámek, valašská kultura a průmysl, který proslavil ohýbaný nábytek. Vsetín spojuje horskou krajinu s živou historií.",
    "support": "Na mapě Europe Exploreru objevujte zámek, historická náměstí, kostely i místa spojená s valašskou krajinou.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od středověké osady k městu ohýbaného nábytku",
    "story": "Vsetín se v písemných pramenech objevuje roku 1308 pod názvem Setteinz. Tehdy šlo o tržní osadu s mlýnem a kostelem. Na vyvýšeném pravém břehu vznikla už v první polovině 15. století tvrz; na jejích základech vyrostl na počátku 17. století renesanční zámek. Po požáru roku 1708 byl upravován a klasicistní podobu získal v letech 1833–1834. Dnes v něm sídlí Muzeum regionu Valašsko a z věže se otevírá výhled na město i okolní kopce. V 19. století Vsetín rychle proměnil průmysl. Roku 1862 zde vznikla továrna Thonet na nábytek z ohýbaného dřeva, roku 1873 přibyla firma Kohn. Valašské tradice dodnes udržují folklorní soubory Jasénka a Vsacan. Vsetín tak spojuje příběh staré osady, výrazné zámecké dominanty a řemesla, které změnilo podobu moderního nábytku.",
    "factLabel": "Věděli jste?",
    "fact": "Vsetín se poprvé připomíná roku 1308 jako Setteinz – tržní osada s mlýnem a kostelem.",
    "imageAlt": "Renesanční zámek Vsetín s vysokou věží na Horním náměstí",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Vsetín – walachische Stadt mit Schloss und Bugholzmöbeln | Europe Explorer",
    "description": "Entdecken Sie Vsetín: das Renaissanceschloss mit Aussicht, walachische Traditionen und das industrielle Erbe der Bugholzmöbel.",
    "kicker": "Eine walachische Stadt zwischen Schlossgeschichte und Industrie",
    "lead": "Im Tal der Vsetínská Bečva treffen ein Renaissanceschloss, walachische Kultur und die Industriegeschichte der Bugholzmöbel aufeinander. Vsetín verbindet Berglandschaft mit lebendiger Geschichte.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das Schloss, historische Plätze, Kirchen und Orte der walachischen Landschaft.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Von der mittelalterlichen Siedlung zur Stadt der Bugholzmöbel",
    "story": "Vsetín erscheint 1308 erstmals in einer Urkunde, damals unter dem Namen Setteinz. Es war eine Marktsiedlung mit Mühle und Kirche. Auf einer Anhöhe am rechten Ufer entstand in der ersten Hälfte des 15. Jahrhunderts eine Festung. Auf ihren Fundamenten wurde zu Beginn des 17. Jahrhunderts ein Renaissanceschloss errichtet. Nach dem Feuer von 1708 wurde es verändert; seine klassizistische Gestalt erhielt es 1833–1834. Heute beherbergt das Schloss das Museum der Region Valašsko, und vom Turm reicht der Blick über die Stadt und die umliegenden Hügel. Im 19. Jahrhundert veränderte die Industrie Vsetín grundlegend. 1862 gründete Thonet hier eine Fabrik für Bugholzmöbel, 1873 folgte das Unternehmen Kohn. Die walachischen Traditionen pflegen bis heute die Folkloregruppen Jasénka und Vsacan. So verbindet Vsetín eine alte Siedlungsgeschichte, ein markantes Schloss und ein Handwerk, das die moderne Möbelproduktion prägte.",
    "factLabel": "Schon gewusst?",
    "fact": "Vsetín wurde 1308 erstmals als Setteinz erwähnt – als Marktsiedlung mit Mühle und Kirche.",
    "imageAlt": "Renaissanceschloss Vsetín mit seinem hohen Turm am Oberen Platz",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Vsetín – a Wallachian town of castles and bentwood furniture | Europe Explorer",
    "description": "Discover Vsetín: its Renaissance chateau and tower view, Wallachian traditions and the industrial legacy of bentwood furniture.",
    "kicker": "A Wallachian town shaped by castle walls and industrial craft",
    "lead": "In the valley of the Vsetínská Bečva, a Renaissance chateau, Wallachian culture and the industry that made bentwood furniture famous come together. Vsetín is where mountain heritage meets a lively town story.",
    "support": "Explore the chateau, historic squares, churches and places connected with the surrounding Wallachian landscape on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "From a medieval market settlement to a centre of bentwood craft",
    "story": "Vsetín first appears in written records in 1308 under the name Setteinz. It was a market settlement with a mill and a church. A fortress stood on the raised right bank by the first half of the 15th century; a Renaissance chateau was built on its foundations in the early 17th century. After a fire in 1708 it was altered, and it gained its Neoclassical appearance in 1833–1834. Today it houses the Museum of the Valašsko Region, while its tower offers a wide view over the town and surrounding hills. Industry transformed Vsetín in the 19th century. In 1862, Thonet established a bentwood furniture factory here, followed by the Kohn firm in 1873. Folklore ensembles Jasénka and Vsacan continue to keep Wallachian song and dance traditions alive. Vsetín brings together the history of an old settlement, a striking chateau and a craft that helped reshape modern furniture design.",
    "factLabel": "Did you know?",
    "fact": "Vsetín was first recorded in 1308 as Setteinz, a market settlement with a mill and a church.",
    "imageAlt": "Renaissance Vsetín Chateau and its tall tower on the Upper Square",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Vsetín – ciudad valaca de castillos y muebles curvados | Europe Explorer",
    "description": "Descubre Vsetín: su castillo renacentista con mirador, las tradiciones valacas y el legado industrial de la madera curvada.",
    "kicker": "Una ciudad valaca entre el castillo y la industria artesanal",
    "lead": "En el valle del río Vsetínská Bečva se encuentran un castillo renacentista, la cultura valaca y la industria que dio fama a los muebles de madera curvada. Vsetín une el paisaje montañoso con una historia viva.",
    "support": "Explora en el mapa de Europe Explorer el castillo, las plazas históricas, las iglesias y los lugares ligados al paisaje valaco.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De asentamiento medieval a centro del mueble curvado",
    "story": "Vsetín aparece por primera vez en documentos en 1308, con el nombre de Setteinz. Era un núcleo de mercado con molino e iglesia. En la primera mitad del siglo XV se levantó una fortaleza en la orilla derecha; sobre sus cimientos se construyó un castillo renacentista a comienzos del siglo XVII. Tras el incendio de 1708 fue reconstruido y entre 1833 y 1834 adquirió su imagen neoclásica. Hoy alberga el Museo de la Región de Valašsko y su torre ofrece una amplia vista de la ciudad y las colinas cercanas. En el siglo XIX, la industria transformó Vsetín. En 1862 Thonet estableció aquí una fábrica de muebles de madera curvada y en 1873 llegó la firma Kohn. Los grupos folclóricos Jasénka y Vsacan mantienen vivas las tradiciones valacas. Vsetín reúne la historia de un antiguo asentamiento, un castillo emblemático y un oficio que cambió el diseño del mobiliario moderno.",
    "factLabel": "¿Sabías que…?",
    "fact": "Vsetín aparece por primera vez en documentos en 1308 como Setteinz, un asentamiento de mercado con molino e iglesia.",
    "imageAlt": "Castillo renacentista de Vsetín y su alta torre en la plaza superior",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Vsetín – ville valaque entre château et meubles en bois courbé | Europe Explorer",
    "description": "Découvrez Vsetín : son château Renaissance et sa tour panoramique, les traditions valaques et l’héritage industriel du bois courbé.",
    "kicker": "Une ville valaque entre château historique et savoir-faire industriel",
    "lead": "Dans la vallée de la Vsetínská Bečva se rencontrent un château Renaissance, la culture valaque et l’industrie du mobilier en bois courbé. Vsetín relie le paysage montagnard à une histoire vivante.",
    "support": "Explorez sur la carte Europe Explorer le château, les places historiques, les églises et les lieux liés au paysage valaque.",
    "cta": "Explorer sur la carte",
    "storyTitle": "D’un bourg médiéval à un centre du mobilier en bois courbé",
    "story": "Vsetín apparaît pour la première fois dans les documents en 1308 sous le nom de Setteinz. Il s’agissait alors d’un bourg marchand doté d’un moulin et d’une église. Une forteresse fut construite sur la rive droite dans la première moitié du XVe siècle ; un château Renaissance fut élevé sur ses fondations au début du XVIIe siècle. Après l’incendie de 1708, le bâtiment fut remanié et prit son aspect classique en 1833–1834. Il abrite aujourd’hui le Musée de la région de Valašsko, et sa tour offre une vue étendue sur la ville et les collines environnantes. Au XIXe siècle, l’industrie transforma Vsetín. En 1862, Thonet y établit une fabrique de meubles en bois courbé, suivie par Kohn en 1873. Les ensembles folkloriques Jasénka et Vsacan perpétuent les traditions valaques. Vsetín réunit ainsi l’histoire d’un ancien bourg, un château emblématique et un savoir-faire qui a marqué le mobilier moderne.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Vsetín est mentionnée pour la première fois en 1308 sous le nom de Setteinz, comme bourg marchand doté d’un moulin et d’une église.",
    "imageAlt": "Château Renaissance de Vsetín et sa haute tour sur la place supérieure",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Vsetín – città della Valašsko tra castello e mobili in legno curvato | Europe Explorer",
    "description": "Scopri Vsetín: il castello rinascimentale con la torre panoramica, le tradizioni valacche e l’eredità industriale dei mobili in legno curvato.",
    "kicker": "Una città valacca tra storia del castello e artigianato industriale",
    "lead": "Nella valle della Vsetínská Bečva si incontrano un castello rinascimentale, la cultura valacca e l’industria dei mobili in legno curvato. Vsetín unisce il paesaggio montano a una storia ancora viva.",
    "support": "Esplora sulla mappa di Europe Explorer il castello, le piazze storiche, le chiese e i luoghi legati al paesaggio della Valašsko.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Da borgo medievale a centro dei mobili in legno curvato",
    "story": "Vsetín compare per la prima volta nei documenti nel 1308 con il nome di Setteinz. Era un borgo di mercato con un mulino e una chiesa. Nella prima metà del XV secolo fu costruita una fortezza sulla riva destra; sulle sue fondamenta sorse un castello rinascimentale all’inizio del XVII secolo. Dopo l’incendio del 1708 l’edificio fu modificato e nel 1833–1834 assunse forme neoclassiche. Oggi ospita il Museo della regione della Valašsko e dalla torre si gode un’ampia vista sulla città e sulle colline circostanti. Nel XIX secolo l’industria trasformò Vsetín. Nel 1862 Thonet vi fondò una fabbrica di mobili in legno curvato, seguita nel 1873 dalla ditta Kohn. I gruppi folkloristici Jasénka e Vsacan mantengono vive le tradizioni valacche. Vsetín unisce la storia di un antico borgo, un castello simbolo della città e un mestiere che ha cambiato il design del mobile moderno.",
    "factLabel": "Lo sapevi?",
    "fact": "Vsetín è citata per la prima volta nel 1308 come Setteinz, un borgo di mercato con mulino e chiesa.",
    "imageAlt": "Castello rinascimentale di Vsetín con la sua alta torre nella piazza superiore",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Vsetín – Walachijse stad van kastelen en gebogen houten meubels | Europe Explorer",
    "description": "Ontdek Vsetín: het renaissancekasteel met uitzichttoren, Walachijse tradities en het industriële erfgoed van gebogen houten meubels.",
    "kicker": "Een Walachijse stad tussen kasteelgeschiedenis en industrieel vakmanschap",
    "lead": "In het dal van de Vsetínská Bečva komen een renaissancekasteel, Walachijse cultuur en de industrie achter het beroemde gebogen houten meubilair samen. Vsetín verbindt het berglandschap met een levendige geschiedenis.",
    "support": "Ontdek op de kaart van Europe Explorer het kasteel, historische pleinen, kerken en bijzondere plekken in het Walachijse landschap.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van middeleeuwse marktplaats tot centrum van gebogen houten meubels",
    "story": "Vsetín wordt voor het eerst genoemd in een oorkonde uit 1308, toen onder de naam Setteinz. Het was een marktplaats met een molen en kerk. Op een verhoging aan de rechteroever stond al in de eerste helft van de 15e eeuw een vesting; op de fundamenten daarvan verrees aan het begin van de 17e eeuw een renaissancekasteel. Na de brand van 1708 werd het gebouw aangepast en in 1833–1834 kreeg het zijn classicistische vorm. Tegenwoordig is het kasteel de thuisbasis van het Museum van de regio Valašsko; vanaf de toren kijk je uit over de stad en de omliggende heuvels. In de 19e eeuw veranderde de industrie Vsetín ingrijpend. In 1862 vestigde Thonet hier een fabriek voor meubels van gebogen hout; in 1873 volgde Kohn. De folkloristische ensembles Jasénka en Vsacan houden de Walachijse tradities levend. Zo verbindt Vsetín de geschiedenis van een oude nederzetting, een markant kasteel en een ambacht dat het moderne meubelontwerp mede vormgaf.",
    "factLabel": "Wist je dat?",
    "fact": "Vsetín werd in 1308 voor het eerst genoemd als Setteinz, een marktplaats met een molen en een kerk.",
    "imageAlt": "Renaissancekasteel van Vsetín met de hoge toren aan het Bovenplein",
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
    '<span aria-current="page">Vsetín</span></nav>'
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
      name: 'Vsetín',
      alternateName: ['Valmez', 'Wallachisch Meseritsch'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Vsetín District, Zlín Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.34089454103963, longitude: 17.99941618562994 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: 'Vsetín', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-vsetin')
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Vsetín</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="2816" height="2112" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
