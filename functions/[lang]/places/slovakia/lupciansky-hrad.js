const SITE = 'https://europe-explorer.org'
const SLUG = '/places/slovakia/lupciansky-hrad'
const CENTER = { lat: '48.772737', lon: '19.280992', zoom: '17' }
const PARENT = { route: '/places/slovakia/banska-bystrica', name: 'Banská Bystrica' }
const REGION = { route: '/places/slovakia/banska-bystrica-region', cs: 'Banskobystrický kraj', de: 'Region Banská Bystrica', en: 'Banská Bystrica Region', es: 'Región de Banská Bystrica', fr: 'Région de Banská Bystrica', it: 'Regione di Banská Bystrica', nl: 'Regio Banská Bystrica' }
const COUNTRY = { cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia', es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Hrad_%C4%BDup%C4%8Da_-_centr%C3%A1lna_%C4%8Das%C5%A5_hradn%C3%A9ho_are%C3%A1lu_-_2021.jpg/1280px-Hrad_%C4%BDup%C4%8Da_-_centr%C3%A1lna_%C4%8Das%C5%A5_hradn%C3%A9ho_are%C3%A1lu_-_2021.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Hrad_%C4%BDup%C4%8Da_-_centr%C3%A1lna_%C4%8Das%C5%A5_hradn%C3%A9ho_are%C3%A1lu_-_2021.jpg",
  "author": "Patrik Kunec",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 1280,
  "height": 960
}
const T = {
  "cs": {
    "locale": "cs_SK",
    "title": "Ľupčiansky hrad – královská pevnost nad údolím Hronu | Europe Explorer",
    "description": "Objevte Ľupčiansky hrad nad Slovenskou Ľupčou: královské sídlo ze 13. století, gotické a renesanční prvky i příběh obnovy.",
    "kicker": "Královský hrad nad údolím Hronu",
    "lead": "Nad obcí Slovenská Ľupča se zvedá hrad, který po staletí střežil důležitou cestu Pohroním. Jeho gotické jádro, renesanční nádvoří a pozdější přestavby vyprávějí příběh královského sídla i proměn celého regionu.",
    "support": "Otevřete přesnou polohu hradu v mapě Europe Exploreru a prozkoumejte také okolí Banské Bystrice.",
    "cta": "Prozkoumat hrad na mapě",
    "storyTitle": "Od královského sídla k obnovené památce",
    "factLabel": "Věděli jste?",
    "fact": "Rubigallovský portál na horním nádvoří nese dataci 1573.",
    "imageAlt": "Hrad Ľupča – centrální část hradního areálu po obnově",
    "back": "Zpět na průvodce Banskou Bystricí",
    "visitTitle": "Informace k návštěvě",
    "visitText": "Návštěvní doba se mění podle sezony a prohlídkového okruhu. Před cestou si ověřte aktuální otevírací dobu, dostupnost prohlídek a podmínky vstupu na oficiálním webu hradu.",
    "officialLabel": "Oficiální návštěvní informace",
    "tourismLabel": "Slovakia.travel – průvodce",
    "story": "Ľupčianský hrad vyrůstá nad obcí Slovenská Ľupča na místě, které ovládalo důležitou cestu údolím Hronu. Jeho počátky sahají do 13. století, do doby po mongolském vpádu; listiny uherského krále Bély IV. se v Ľupči objevují od roku 1258. Hrad sloužil panovníkům také jako lovecké sídlo a jeho panství patřilo mezi věnný majetek uherských královen. Roku 1424 připadlo Barboře Celjské. Pozdější přestavby propojily gotické jádro s renesančními, barokními i klasicistními prvky. Na horním nádvoří vyniká Rubigallovský portál datovaný rokem 1573. Od roku 1873 zde fungoval sirotčinec, později charitní domov; během Slovenského národního povstání hrad sloužil jako vězení. Od roku 2002 probíhá jeho systematická obnova a areál se znovu otevřel návštěvníkům."
  },
  "de": {
    "locale": "de_SK",
    "title": "Burg Ľupča – königlicher Sitz über dem Hron-Tal | Europe Explorer",
    "description": "Entdecken Sie die Burg Ľupča bei Slovenská Ľupča: königlicher Sitz aus dem 13. Jahrhundert, gotische und Renaissance-Architektur und Restaurierung.",
    "kicker": "Eine Königsburg über dem Hron-Tal",
    "lead": "Über Slovenská Ľupča erhebt sich eine Burg, die jahrhundertelang einen wichtigen Weg durch das Hron-Tal bewachte. Ihr gotischer Kern, der Renaissancehof und spätere Umbauten erzählen von königlicher Geschichte und dem Wandel der Region.",
    "support": "Öffnen Sie die genaue Lage der Burg auf der Europe-Explorer-Karte und entdecken Sie auch die Umgebung von Banská Bystrica.",
    "cta": "Burg auf der Karte entdecken",
    "storyTitle": "Vom Königssitz zum restaurierten Denkmal",
    "factLabel": "Schon gewusst?",
    "fact": "Das Rubigall-Portal im oberen Burghof trägt die Jahreszahl 1573.",
    "imageAlt": "Burg Ľupča – der zentrale Teil der Burganlage nach der Restaurierung",
    "back": "Zurück zum Stadtführer Banská Bystrica",
    "visitTitle": "Besuch planen",
    "visitText": "Öffnungszeiten und Führungen unterscheiden sich je nach Jahreszeit und Rundgang. Prüfen Sie vor der Anreise die aktuellen Besuchszeiten und Zugangsbedingungen auf der offiziellen Burgwebsite.",
    "officialLabel": "Offizielle Besucherinformationen",
    "tourismLabel": "Slovakia.travel – Reiseführer",
    "story": "Die Burg Ľupča erhebt sich über Slovenská Ľupča an einer strategisch wichtigen Route durch das Hron-Tal. Ihre Anfänge reichen ins 13. Jahrhundert zurück, in die Zeit nach dem Mongoleneinfall; Urkunden König Bélas IV. nennen Ľupča ab 1258. Die Burg diente Herrschern auch als Jagdsitz und gehörte zum Wittum ungarischer Königinnen. 1424 fiel sie Barbara von Cilli zu. Spätere Umbauten verbanden den gotischen Kern mit Renaissance-, Barock- und klassizistischen Elementen. Besonders bemerkenswert ist das Rubigall-Portal im oberen Hof, datiert auf 1573. Ab 1873 befand sich hier ein Waisenhaus, später ein karitatives Heim; während des Slowakischen Nationalaufstands diente die Burg als Gefängnis. Seit 2002 wird die Anlage systematisch restauriert und ist wieder für Besucher zugänglich."
  },
  "en": {
    "locale": "en_SK",
    "title": "Ľupča Castle – a royal stronghold above the Hron Valley | Europe Explorer",
    "description": "Discover Ľupča Castle above Slovenská Ľupča: a 13th-century royal residence with Gothic and Renaissance features and a story of restoration.",
    "kicker": "A royal castle above the Hron valley",
    "lead": "Above Slovenská Ľupča stands a castle that watched over an important route through the Hron valley for centuries. Its Gothic core, Renaissance courtyard and later additions tell a story of royal power and a changing region.",
    "support": "Open the castle’s precise location on the Europe Explorer map and explore the wider Banská Bystrica area.",
    "cta": "Explore the castle on the map",
    "storyTitle": "From royal residence to restored landmark",
    "factLabel": "Did you know?",
    "fact": "The Rubigall Portal in the upper courtyard is dated 1573.",
    "imageAlt": "Ľupča Castle – central part of the castle complex after restoration",
    "back": "Back to the Banská Bystrica guide",
    "visitTitle": "Visitor information",
    "visitText": "Opening hours and guided routes vary by season. Before travelling, check the castle’s official website for current visiting times, tour availability and entry conditions.",
    "officialLabel": "Official visitor information",
    "tourismLabel": "Slovakia.travel – visitor guide",
    "story": "Ľupča Castle rises above Slovenská Ľupča beside an old route through the Hron valley. Its origins reach back to the 13th century, after the Mongol invasion; charters issued by King Béla IV place him at Ľupča from 1258. The castle also served rulers as a hunting residence and became part of the dowry estates of Hungarian queens. In 1424 it passed to Barbara of Cilli. Later rebuilding joined its Gothic core with Renaissance, Baroque and Classical features. The upper courtyard preserves the decorated Rubigall Portal, dated 1573. From 1873 the complex housed an orphanage and later a charitable home; during the Slovak National Uprising it served as a prison. Since 2002, systematic restoration has helped bring the castle back to life and reopen it to visitors."
  },
  "es": {
    "locale": "es_SK",
    "title": "Castillo de Ľupča – residencia real sobre el valle del Hron | Europe Explorer",
    "description": "Descubre el castillo de Ľupča, sobre Slovenská Ľupča: residencia real del siglo XIII, arquitectura gótica y renacentista e historia de restauración.",
    "kicker": "Un castillo real sobre el valle del Hron",
    "lead": "Sobre Slovenská Ľupča se alza un castillo que durante siglos vigiló una importante ruta por el valle del Hron. Su núcleo gótico, el patio renacentista y las reformas posteriores cuentan la historia de una residencia real y de una región en transformación.",
    "support": "Abre la ubicación exacta del castillo en el mapa de Europe Explorer y explora también los alrededores de Banská Bystrica.",
    "cta": "Explorar el castillo en el mapa",
    "storyTitle": "De residencia real a monumento restaurado",
    "factLabel": "¿Sabías que…?",
    "fact": "El portal de Rubigall, en el patio superior, lleva la fecha de 1573.",
    "imageAlt": "Castillo de Ľupča: parte central del recinto tras su restauración",
    "back": "Volver a la guía de Banská Bystrica",
    "visitTitle": "Información para la visita",
    "visitText": "Los horarios y los recorridos guiados cambian según la temporada. Antes de viajar, consulta la web oficial del castillo para conocer los horarios, las visitas disponibles y las condiciones de acceso.",
    "officialLabel": "Información oficial para visitantes",
    "tourismLabel": "Slovakia.travel – guía",
    "story": "El castillo de Ľupča se alza sobre Slovenská Ľupča, junto a una antigua ruta por el valle del Hron. Sus orígenes se remontan al siglo XIII, después de la invasión mongola; documentos del rey Béla IV lo sitúan en Ľupča desde 1258. También fue residencia de caza de los soberanos y formó parte de los bienes dotales de las reinas húngaras. En 1424 pasó a Bárbara de Celje. Las reformas posteriores unieron el núcleo gótico con elementos renacentistas, barrocos y clasicistas. En el patio superior destaca el portal de Rubigall, fechado en 1573. Desde 1873 el conjunto albergó un orfanato y más tarde una institución benéfica; durante el Levantamiento Nacional Eslovaco se utilizó como prisión. Desde 2002, una restauración sistemática ha recuperado el castillo y lo ha abierto de nuevo al público."
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Château de Ľupča – résidence royale au-dessus de la vallée du Hron | Europe Explorer",
    "description": "Découvrez le château de Ľupča au-dessus de Slovenská Ľupča : résidence royale du XIIIe siècle, architecture gothique et Renaissance et restauration.",
    "kicker": "Un château royal au-dessus de la vallée du Hron",
    "lead": "Au-dessus de Slovenská Ľupča se dresse un château qui surveillait depuis des siècles une route importante de la vallée du Hron. Son noyau gothique, sa cour Renaissance et ses ajouts ultérieurs racontent l’histoire d’une résidence royale et d’une région en mutation.",
    "support": "Repérez précisément le château sur la carte Europe Explorer et découvrez aussi les environs de Banská Bystrica.",
    "cta": "Explorer le château sur la carte",
    "storyTitle": "D’une résidence royale à un monument restauré",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le portail de Rubigall, dans la cour haute, porte la date de 1573.",
    "imageAlt": "Château de Ľupča – partie centrale du complexe après restauration",
    "back": "Retour au guide de Banská Bystrica",
    "visitTitle": "Préparer la visite",
    "visitText": "Les horaires et les circuits de visite varient selon la saison. Avant votre déplacement, consultez le site officiel du château pour connaître les horaires, les visites proposées et les conditions d’accès.",
    "officialLabel": "Informations officielles aux visiteurs",
    "tourismLabel": "Slovakia.travel – guide",
    "story": "Le château de Ľupča domine Slovenská Ľupča, près d’un ancien axe stratégique dans la vallée du Hron. Ses origines remontent au XIIIe siècle, après l’invasion mongole ; des chartes du roi Béla IV attestent sa présence à Ľupča dès 1258. Il servit aussi de résidence de chasse aux souverains et entra dans les biens dotaux des reines de Hongrie. En 1424, il revint à Barbara de Cilley. Les transformations ultérieures ont associé le noyau gothique à des éléments Renaissance, baroques et classiques. Dans la cour haute, le portail de Rubigall, daté de 1573, retient l’attention. À partir de 1873, le site accueillit un orphelinat puis un établissement caritatif ; pendant le Soulèvement national slovaque, il servit de prison. Depuis 2002, une restauration systématique permet à nouveau sa visite."
  },
  "it": {
    "locale": "it_SK",
    "title": "Castello di Ľupča – residenza reale sopra la valle dell’Hron | Europe Explorer",
    "description": "Scopri il castello di Ľupča sopra Slovenská Ľupča: residenza reale del XIII secolo, architettura gotica e rinascimentale e storia del restauro.",
    "kicker": "Un castello reale sopra la valle dell’Hron",
    "lead": "Sopra Slovenská Ľupča sorge un castello che per secoli sorvegliò un’importante via nella valle dell’Hron. Il nucleo gotico, il cortile rinascimentale e le aggiunte successive raccontano la storia di una residenza reale e di una regione in trasformazione.",
    "support": "Apri la posizione precisa del castello sulla mappa di Europe Explorer ed esplora anche i dintorni di Banská Bystrica.",
    "cta": "Esplora il castello sulla mappa",
    "storyTitle": "Da residenza reale a monumento restaurato",
    "factLabel": "Lo sapevi?",
    "fact": "Il portale di Rubigall nel cortile superiore reca la data 1573.",
    "imageAlt": "Castello di Ľupča – parte centrale del complesso dopo il restauro",
    "back": "Torna alla guida di Banská Bystrica",
    "visitTitle": "Informazioni per la visita",
    "visitText": "Orari e percorsi guidati variano secondo la stagione. Prima di partire, consulta il sito ufficiale del castello per verificare orari, visite disponibili e condizioni di accesso.",
    "officialLabel": "Informazioni ufficiali per i visitatori",
    "tourismLabel": "Slovakia.travel – guida",
    "story": "Il castello di Ľupča domina Slovenská Ľupča, accanto a un’antica via strategica che attraversava la valle dell’Hron. Le sue origini risalgono al XIII secolo, dopo l’invasione mongola; i documenti di re Béla IV attestano la sua presenza a Ľupča dal 1258. Fu anche residenza di caccia dei sovrani e fece parte dei beni dotali delle regine d’Ungheria. Nel 1424 passò a Barbara di Cilli. Le trasformazioni successive unirono il nucleo gotico a elementi rinascimentali, barocchi e neoclassici. Nel cortile superiore spicca il portale di Rubigall, datato 1573. Dal 1873 il complesso ospitò un orfanotrofio e poi una casa assistenziale; durante l’Insurrezione nazionale slovacca fu usato come prigione. Dal 2002 un restauro sistematico ha restituito vitalità al castello e lo ha riaperto ai visitatori."
  },
  "nl": {
    "locale": "nl_SK",
    "title": "Kasteel Ľupča – koninklijke burcht boven het Hron-dal | Europe Explorer",
    "description": "Ontdek kasteel Ľupča boven Slovenská Ľupča: een koninklijke residentie uit de 13e eeuw met gotische en renaissancedelen en een verhaal van restauratie.",
    "kicker": "Een koninklijk kasteel boven het Hron-dal",
    "lead": "Boven Slovenská Ľupča staat een kasteel dat eeuwenlang een belangrijke route door het Hron-dal bewaakte. De gotische kern, de renaissancebinnenplaats en latere uitbreidingen vertellen het verhaal van een koninklijke residentie en een veranderende streek.",
    "support": "Open de exacte locatie van het kasteel op de kaart van Europe Explorer en verken ook de omgeving van Banská Bystrica.",
    "cta": "Ontdek het kasteel op de kaart",
    "storyTitle": "Van koninklijke residentie tot gerestaureerd monument",
    "factLabel": "Wist je dat?",
    "fact": "Het Rubigall-portaal op de bovenste binnenplaats draagt het jaartal 1573.",
    "imageAlt": "Kasteel Ľupča – het centrale deel van het kasteelcomplex na restauratie",
    "back": "Terug naar de stadsgids Banská Bystrica",
    "visitTitle": "Bezoekersinformatie",
    "visitText": "Openingstijden en rondleidingen verschillen per seizoen. Controleer vóór vertrek de officiële website van het kasteel voor actuele tijden, beschikbare rondleidingen en toegangsvoorwaarden.",
    "officialLabel": "Officiële bezoekersinformatie",
    "tourismLabel": "Slovakia.travel – bezoekersgids",
    "story": "Kasteel Ľupča verheft zich boven Slovenská Ľupča, bij een oude route door het Hron-dal. De oorsprong gaat terug tot de 13e eeuw, na de Mongoolse inval; oorkonden van koning Béla IV vermelden hem in Ľupča vanaf 1258. Het kasteel diende vorsten als jachtverblijf en maakte deel uit van de bruidsschatgoederen van Hongaarse koninginnen. In 1424 kwam het in bezit van Barbara van Cilli. Latere verbouwingen verbonden de gotische kern met renaissance-, barok- en classicistische elementen. Op de bovenste binnenplaats valt het Rubigall-portaal uit 1573 op. Vanaf 1873 huisvestte het complex een weeshuis en later een liefdadigheidsinstelling; tijdens de Slowaakse Nationale Opstand werd het als gevangenis gebruikt. Sinds 2002 wordt het kasteel gerestaureerd en is het weer toegankelijk voor bezoekers."
  }
}
function esc(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}
function breadcrumbHtml(lang) {
  return '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/slovakia">' + esc(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION.route + '">' + esc(REGION[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + PARENT.route + '">' + esc(PARENT.name) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + esc(T[lang].name) + '</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = T[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' },
    { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + REGION.route },
    { '@type': 'ListItem', position: 3, name: PARENT.name, item: SITE + '/' + lang + PARENT.route },
    { '@type': 'ListItem', position: 4, name: t.name, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: t.name, alternateName: ['Hrad Ľupča', 'Ľupčiansky zámok', 'Castle of Slovenská Ľupča'], containedInPlace: { '@type': 'Place', name: 'Slovenská Ľupča', containedInPlace: { '@type': 'AdministrativeArea', name: REGION[lang] + ', Slovakia' } }, geo: { '@type': 'GeoCoordinates', latitude: 48.772737, longitude: 19.280992 }, description: t.description, url: canonical, image: PHOTO.src },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + esc(t.title) + '</title><meta name="description" content="' + esc(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + esc(t.title) + '"><meta property="og:description" content="' + esc(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + esc(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + esc(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:0 auto}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:28px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.visit{padding:36px clamp(24px,8vw,130px) 54px;background:#142437;border-top:1px solid #293b4c}.visit-inner{max-width:1180px;margin:0 auto}.visit h2{font:650 clamp(23px,3vw,32px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 12px}.visit p{max-width:850px;color:#b9c6cf;line-height:1.8}.visit-links{display:flex;flex-wrap:wrap;gap:12px;margin-top:20px}.visit-links a{display:inline-flex;align-items:center;min-height:48px;padding:12px 16px;border:1px solid #53697a;border-radius:4px;color:#f1c08d;text-decoration:none;font:600 13px Manrope,sans-serif}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}.visit{padding:32px 24px 42px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.visit-links{flex-direction:column}.visit-links a{justify-content:center}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>', '</head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="hero-inner">' + breadcrumbHtml(lang) + '<div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + esc(t.kicker) + '</p><h1>' + esc(t.name) + '</h1><p class="lead">' + esc(t.lead) + '</p><p class="map-support">' + esc(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + esc(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + esc(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + esc(PHOTO.author) + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + esc(t.storyTitle) + '</h2><p>' + esc(t.story) + '</p><div class="fact"><strong>' + esc(t.factLabel) + '</strong> ' + esc(t.fact) + '</div></article></section>',
    '<section class="visit" aria-labelledby="visit-title"><div class="visit-inner"><h2 id="visit-title">' + esc(t.visitTitle) + '</h2><p>' + esc(t.visitText) + '</p><div class="visit-links"><a href="https://www.hradlupca.sk/navstevnici/" target="_blank" rel="noopener noreferrer">' + esc(t.officialLabel) + ' ↗</a><a href="https://slovakia.travel/en/the-castle-of-slovenska-lupca" target="_blank" rel="noopener noreferrer">' + esc(t.tourismLabel) + ' ↗</a></div></div></section>',
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + PARENT.route + '">' + esc(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
