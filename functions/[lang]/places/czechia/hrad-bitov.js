import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'cz-hrad-bitov'
const SLUG = '/places/czechia/hrad-bitov'
const CENTER = { lat: '48.943649', lon: '15.700588', zoom: '16' }
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Hrad_bitov.JPG/1280px-Hrad_bitov.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Hrad_bitov.JPG",
  "author": "Lubor Kemza",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}

const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "name": "Hrad Bítov",
    "title": "Hrad Bítov – přemyslovská pevnost nad Želetavkou | Europe Explorer",
    "description": "Objevte Hrad Bítov: středověkou pohraniční pevnost, hradní kostel, renesanční zbrojnici a novogotické interiéry nad Dyjí.",
    "kicker": "Přemyslovská pevnost nad soutokem řek",
    "lead": "Na skalním ostrohu nad Želetavkou stojí Hrad Bítov, jedna z nejstarších a nejvýraznějších pevností moravsko-rakouského Podyjí.",
    "support": "Prozkoumejte na mapě hradní areál, jeho věže, nádvoří i krajinu nad Vranovskou přehradou.",
    "cta": "Prozkoumat Hrad Bítov na mapě",
    "storyTitle": "Pohraniční pevnost s mnoha vrstvami dějin",
    "factLabel": "Věděli jste?",
    "fact": "Poslední soukromý majitel Jiří Haas z Hasenfelsu shromáždil na Bítově 49 vycpaných psů – mimořádnou kuriozitu hradních sbírek.",
    "imageAlt": "Hrad Bítov s červenými střechami na zalesněném ostrohu nad vodami Vranovské přehrady",
    "back": "Zpět na Europe Explorer",
    "story": "Hrad Bítov stojí na úzkém skalnatém ostrohu nad Želetavkou, nedaleko jejího soutoku s Dyjí. Jeho počátky sahají k přemyslovskému pohraničnímu opevnění; první zmínka se tradičně spojuje s listinou z roku 1046, jejíž dochované znění je však pozdějším falzem. Ve 13. století se hrad proměnil v kamenné správní a obranné centrum Bítovské provincie. Lichtenburkové jej od konce 13. století výrazně rozšířili, založili nové palácové jádro a hradní kostel Nanebevzetí Panny Marie. Po roce 1612 přinesli Jankovští z Vlašimi renesanční úpravy a proslulou zbrojnici. Za Daunů v 19. století získal areál novogotickou podobu. Poslední majitel Jiří Haas z Hasenfelsu zde vytvořil jednu z prvních soukromých zoologických sbírek v českých zemích. Bítov tak vypráví příběh pohraniční pevnosti i šlechtického sídla."
  },
  "de": {
    "locale": "de_DE",
    "name": "Burg Bítov",
    "title": "Burg Bítov – mittelalterliche Grenzfeste über der Thaya | Europe Explorer",
    "description": "Entdecken Sie Burg Bítov: eine Přemysliden-Festung, die Burgkirche, die Renaissance-Waffensammlung und neugotische Räume.",
    "kicker": "Eine Přemysliden-Festung über dem Flusstal",
    "lead": "Auf einem Felsvorsprung über der Želetavka erhebt sich Burg Bítov, eine der markantesten historischen Festungen Südmährens.",
    "support": "Entdecken Sie auf der Karte die Burganlage, ihre Türme und Höfe sowie die Landschaft oberhalb des Vranov-Stausees.",
    "cta": "Burg Bítov auf der Karte entdecken",
    "storyTitle": "Eine Grenzburg mit vielen historischen Schichten",
    "factLabel": "Schon gewusst?",
    "fact": "Der letzte private Besitzer Jiří Haas von Hasenfels sammelte in Bítov 49 ausgestopfte Hunde – eine ungewöhnliche Besonderheit der Burgsammlung.",
    "imageAlt": "Burg Bítov mit roten Dächern auf einem bewaldeten Felsvorsprung über dem Vranov-Stausee",
    "back": "Zurück zu Europe Explorer",
    "story": "Burg Bítov erhebt sich auf einem schmalen Felsvorsprung über der Želetavka, nahe ihrer Mündung in die Thaya. Ihre Anfänge reichen zu den Grenzbefestigungen der Přemysliden zurück; die erste Erwähnung wird mit einer Urkunde von 1046 verbunden, deren überlieferter Text jedoch eine spätere Fälschung ist. Im 13. Jahrhundert wurde Bítov zu einem steinernen Verwaltungs- und Verteidigungszentrum. Die Lichtenburger erweiterten die Anlage und errichteten einen neuen Palastkern sowie die Burgkirche Mariä Himmelfahrt. Nach 1612 brachten die Jankovský von Vlašim Renaissanceumbauten und eine bedeutende Waffensammlung ein. Unter den Grafen Daun erhielt die Burg im 19. Jahrhundert ihr neugotisches Erscheinungsbild."
  },
  "en": {
    "locale": "en_GB",
    "name": "Bítov Castle",
    "title": "Bítov Castle – a Přemyslid frontier stronghold above the Dyje | Europe Explorer",
    "description": "Discover Bítov Castle: a medieval border fortress, its castle church, Renaissance armoury and Neo-Gothic interiors.",
    "kicker": "A Přemyslid stronghold above the river valley",
    "lead": "Rising above the Želetavka on a rocky spur, Bítov Castle is one of the most distinctive historic fortresses in South Moravia.",
    "support": "Explore the castle grounds, towers, courtyards and the wooded landscape above the Vranov Reservoir on the map.",
    "cta": "Explore Bítov Castle on the map",
    "storyTitle": "A frontier fortress shaped by centuries",
    "factLabel": "Did you know?",
    "fact": "The last private owner, Jiří Haas of Hasenfels, assembled 49 stuffed dogs at Bítov, an unusual feature of the castle collection.",
    "imageAlt": "Bítov Castle with red roofs on a wooded rocky spur above the waters of the Vranov Reservoir",
    "back": "Back to Europe Explorer",
    "story": "Bítov Castle stands on a narrow rocky spur above the Želetavka, close to its meeting with the Dyje. Its origins lie in the Přemyslid frontier fortifications; the first reference is linked to a charter dated 1046, although the surviving text is a later forgery. In the thirteenth century, Bítov became a stone administrative and defensive centre. The Lords of Lichtenburg expanded the stronghold, built a new residential core and founded the Church of the Assumption of the Virgin Mary. After 1612, the Jankovský family of Vlašim introduced Renaissance alterations and established the castle armoury. Under the Counts of Daun, the complex acquired its Neo-Gothic character during the nineteenth century."
  },
  "es": {
    "locale": "es_ES",
    "name": "Castillo de Bítov",
    "title": "Castillo de Bítov – fortaleza medieval sobre el río Dyje | Europe Explorer",
    "description": "Descubre el castillo de Bítov: fortaleza medieval, iglesia, armería renacentista e interiores neogóticos.",
    "kicker": "Una fortaleza de los Přemyslidas sobre el valle",
    "lead": "Sobre un espolón rocoso del Želetavka se alza el castillo de Bítov, una de las fortalezas históricas más singulares de Moravia del Sur.",
    "support": "Explora en el mapa el recinto, sus torres y patios, y el paisaje boscoso sobre el embalse de Vranov.",
    "cta": "Explorar el castillo de Bítov en el mapa",
    "storyTitle": "Una fortaleza fronteriza con siglos de historia",
    "factLabel": "¿Sabías que…?",
    "fact": "El último propietario privado, Jiří Haas de Hasenfels, reunió en Bítov 49 perros disecados, una curiosidad de la colección del castillo.",
    "imageAlt": "Castillo de Bítov con tejados rojos sobre un espolón rocoso y boscoso junto al embalse de Vranov",
    "back": "Volver a Europe Explorer",
    "story": "El castillo de Bítov se alza sobre un estrecho espolón rocoso por encima del Želetavka, cerca de su confluencia con el Dyje. Sus orígenes están ligados a las fortificaciones fronterizas de los Přemyslidas; la primera referencia suele asociarse a un documento de 1046, aunque el texto conservado es una falsificación posterior. En el siglo XIII, Bítov se convirtió en un centro administrativo y defensivo de piedra. Los señores de Lichtenburk ampliaron la fortaleza y levantaron un nuevo núcleo palaciego y la iglesia de la Asunción de la Virgen. Después de 1612, los Jankovský de Vlašim introdujeron reformas renacentistas y fundaron la armería. Bajo los condes de Daun, el conjunto adquirió su aspecto neogótico actual durante el siglo XIX."
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Château de Bítov",
    "title": "Château de Bítov – forteresse médiévale au-dessus de la Dyje | Europe Explorer",
    "description": "Découvrez le château de Bítov : forteresse médiévale, église, armurerie Renaissance et intérieurs néogothiques.",
    "kicker": "Une forteresse des Přemyslides au-dessus de la vallée",
    "lead": "Dressé sur un éperon rocheux au-dessus de la Želetavka, le château de Bítov est l’une des forteresses historiques les plus singulières de Moravie du Sud.",
    "support": "Explorez sur la carte le domaine, ses tours et ses cours, ainsi que les paysages boisés au-dessus du barrage de Vranov.",
    "cta": "Explorer le château de Bítov sur la carte",
    "storyTitle": "Une forteresse frontalière aux multiples époques",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le dernier propriétaire privé, Jiří Haas de Hasenfels, réunit à Bítov 49 chiens naturalisés, curiosité remarquable des collections du château.",
    "imageAlt": "Château de Bítov aux toits rouges sur un éperon rocheux boisé au-dessus du réservoir de Vranov",
    "back": "Retour à Europe Explorer",
    "story": "Le château de Bítov se dresse sur un étroit éperon rocheux au-dessus de la Želetavka, près de sa confluence avec la Dyje. Ses origines remontent aux fortifications frontalières des Přemyslides ; la première mention est associée à un acte daté de 1046, dont le texte conservé est toutefois un faux postérieur. Au XIIIe siècle, Bítov devint un centre administratif et défensif en pierre. Les seigneurs de Lichtenburg agrandirent la forteresse et construisirent un nouveau noyau résidentiel ainsi que l’église de l’Assomption de la Vierge. Après 1612, les Jankovský de Vlašim introduisirent des transformations Renaissance et constituèrent l’armurerie. Sous les comtes de Daun, le château prit son aspect néogothique actuel au XIXe siècle."
  },
  "it": {
    "locale": "it_IT",
    "name": "Castello di Bítov",
    "title": "Castello di Bítov – fortezza medievale sopra la Dyje | Europe Explorer",
    "description": "Scopri il castello di Bítov: fortezza medievale, chiesa, armeria rinascimentale e ambienti neogotici.",
    "kicker": "Una fortezza dei Přemyslidi sopra la valle",
    "lead": "Su uno sperone roccioso sopra il fiume Želetavka sorge il castello di Bítov, una delle fortezze storiche più caratteristiche della Moravia meridionale.",
    "support": "Esplora sulla mappa il complesso, le torri, i cortili e il paesaggio boscoso sopra il bacino di Vranov.",
    "cta": "Esplora il castello di Bítov sulla mappa",
    "storyTitle": "Una fortezza di confine attraverso i secoli",
    "factLabel": "Lo sapevi?",
    "fact": "L’ultimo proprietario privato, Jiří Haas di Hasenfels, raccolse a Bítov 49 cani imbalsamati, una curiosità delle collezioni del castello.",
    "imageAlt": "Castello di Bítov con tetti rossi su uno sperone roccioso e boscoso sopra il bacino di Vranov",
    "back": "Torna a Europe Explorer",
    "story": "Il castello di Bítov sorge su uno stretto sperone roccioso sopra il fiume Želetavka, vicino alla confluenza con la Dyje. Le sue origini sono legate alle fortificazioni di confine dei Přemyslidi; la prima menzione viene collegata a un documento del 1046, il cui testo conservato è però un falso posteriore. Nel XIII secolo Bítov divenne un centro amministrativo e difensivo in pietra. I signori di Lichtenburg ampliarono la fortezza, costruendo un nuovo nucleo residenziale e la chiesa dell’Assunzione della Vergine. Dopo il 1612, i Jankovský di Vlašim introdussero modifiche rinascimentali e fondarono l’armeria. Sotto i conti Daun, nel XIX secolo il complesso assunse l’attuale aspetto neogotico. La fortezza domina ancora la valle della Dyje."
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Kasteel Bítov",
    "title": "Kasteel Bítov – middeleeuwse grensburcht boven de Dyje | Europe Explorer",
    "description": "Ontdek kasteel Bítov: een middeleeuwse grensburcht met kasteelkerk, renaissancewapenverzameling en neogotische interieurs.",
    "kicker": "Een Přemyslidenburcht boven het rivierdal",
    "lead": "Op een rotsrichel boven de Želetavka ligt kasteel Bítov, een van de meest markante historische burchten van Zuid-Moravië.",
    "support": "Ontdek op de kaart het kasteelterrein, de torens en binnenplaatsen en het bosrijke landschap boven het stuwmeer van Vranov.",
    "cta": "Ontdek kasteel Bítov op de kaart",
    "storyTitle": "Een grensburcht met eeuwen aan geschiedenis",
    "factLabel": "Wist je dat?",
    "fact": "De laatste particuliere eigenaar, Jiří Haas van Hasenfels, verzamelde in Bítov 49 opgezette honden, een opvallend onderdeel van de kasteelcollectie.",
    "imageAlt": "Kasteel Bítov met rode daken op een beboste rotsrichel boven het water van het stuwmeer van Vranov",
    "back": "Terug naar Europe Explorer",
    "story": "Kasteel Bítov staat op een smalle rotsrichel boven de Želetavka, vlak bij de samenvloeiing met de Dyje. De oorsprong ligt bij de grensversterkingen van de Přemysliden; de eerste vermelding wordt verbonden met een oorkonde uit 1046, waarvan de overgeleverde tekst een latere vervalsing is. In de dertiende eeuw werd Bítov een stenen bestuurlijk en verdedigend centrum. De heren van Lichtenburg breidden de burcht uit met een nieuw paleiskern en de Mariakerk van de Tenhemelopneming. Na 1612 brachten de Jankovský’s van Vlašim renaissanceverbouwingen aan en richtten zij de wapenverzameling in. Onder de graven Daun kreeg het complex in de negentiende eeuw zijn huidige neogotische uiterlijk. Vanaf de muren kijkt het kasteel uit over het groene rivierdal."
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
    '<span aria-current="page">' + escapeHtml(LANGS[lang].name) + '</span></nav>'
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
      '@type': 'TouristAttraction',
      name: 'Hrad Bítov',
      alternateName: ['Bítov Castle', 'Burg Bítov', 'Burg Vöttau', 'Schloss Vöttau'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'South Moravian Region, Czechia' },
      geo: { '@type': 'GeoCoordinates', latitude: 48.943649, longitude: 15.700588 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: LANGS[lang].name, item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, ID)
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="2848" height="2136" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
