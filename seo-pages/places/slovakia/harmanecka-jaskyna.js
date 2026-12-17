const SITE = 'https://europe-explorer.org'
const SLUG = '/places/slovakia/harmanecka-jaskyna'
const CENTER = { lat: '48.8139000', lon: '19.0401001', zoom: '15' }
const PARENT = { route: '/places/slovakia/banska-bystrica', name: 'Banská Bystrica' }
const REGION = { route: '/places/slovakia/banska-bystrica-region', cs: 'Banskobystrický kraj', de: 'Region Banská Bystrica', en: 'Banská Bystrica Region', es: 'Región de Banská Bystrica', fr: 'Région de Banská Bystrica', it: 'Regione di Banská Bystrica', nl: 'Regio Banská Bystrica' }
const COUNTRY = { cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia', es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Harmanecka_cave_2.jpg/960px-Harmanecka_cave_2.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Harmanecka_cave_2.jpg",
  "author": "Juloml",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "width": 960,
  "height": 720
}
const T = {
  "cs": {
    "locale": "cs_SK",
    "name": "Harmanecká jeskyně",
    "title": "Harmanecká jeskyně – bílá krasová výzdoba Velké Fatry | Europe Explorer",
    "description": "Objevte Harmaneckou jeskyni ve Velké Fatře: bílé sintrové útvary, pagodovité stalagmity, podzemní dómy a přístupovou trasu.",
    "kicker": "Bílé podzemí v srdci Velké Fatry",
    "lead": "Vápencové podzemí na svahu Kotolnice ukrývá bílé sintrové vodopády, mohutné dómy a pagodovité stalagmity. Harmanecká jeskyně, známá také jako Bílá jeskyně, patří k nejvýraznějším přírodním pokladům okolí Banské Bystrice.",
    "support": "Otevřete přesnou polohu jeskyně v mapě Europe Exploreru a prohlédněte si také okolní krajinu Velké Fatry.",
    "cta": "Prozkoumat jeskyni na mapě",
    "storyTitle": "Bílá jeskyně pod svahy Kotolnice",
    "factLabel": "Věděli jste?",
    "fact": "Veřejnosti přístupná trasa měří 1 020 metrů, prohlídka trvá přibližně 60 minut a teplota se pohybuje mezi 5,8 a 6,4 °C.",
    "imageAlt": "Bílé sintrové útvary a jezírko v podzemí Harmanecké jeskyně.",
    "back": "Zpět do Banské Bystrice",
    "visitTitle": "Informace k návštěvě",
    "visitText": "Od parkoviště vede k jeskyni přístupový chodník dlouhý přibližně 1,42 km s převýšením 260 metrů; výstup trvá asi 40 minut. Samotná prohlídka měří 1 020 metrů a trvá přibližně hodinu. V jeskyni je chladno a na trase se nachází mnoho schodů. Aktuální otevírací dobu a časy vstupů ověřte před cestou u Správy slovenských jeskyní.",
    "officialLabel": "Správa slovenských jeskyní – oficiální informace",
    "tourismLabel": "Slovakia.travel – průvodce",
    "story": "Harmanecká jeskyně se ukrývá na severním svahu Kotolnice v jižní části Velké Fatry. Vstupní prostor Izbica znali lidé z okolních lesů odedávna; za nepříznivého počasí jim poskytoval úkryt. Další podzemní prostory objevil Michal Bacúrik 22. června 1932 a veřejnosti byla jeskyně zpřístupněna roku 1950. Vznikla ve střednětriasových vápencích a její chodby a dómy modelovala voda i pozdější řícení skalních stropů. Typická je mimořádně bohatým výskytem bílého měkkého sintru, pagodovitými stalagmity, sintrovými vodopády a jezírky. Ve Velkém dómu se zvedají dvě mohutné pagody, zatímco Biely dóm a Klenotnica patří k nejpůsobivějším částem prohlídky. Podzemí je také významným zimovištěm netopýrů. Návštěvnická trasa měří 1 020 metrů a vede prostředím s teplotou kolem šesti stupňů."
  },
  "de": {
    "locale": "de_SK",
    "name": "Harmanecká-Höhle",
    "title": "Harmanecká-Höhle – weiße Sinterwelten der Großen Fatra | Europe Explorer",
    "description": "Entdecken Sie die Harmanecká-Höhle in der Großen Fatra: weißen Sinter, Pagodenstalagmiten, große Hallen und den Wanderweg zum Eingang.",
    "kicker": "Weiße Unterwelt in der Großen Fatra",
    "lead": "Am Hang des Kotolnica verbirgt sich eine Kalksteinhöhle mit weißen Sinterfällen, mächtigen Hallen und pagodenförmigen Stalagmiten. Die auch als Weiße Höhle bekannte Harmanecká-Höhle zählt zu den Naturhighlights bei Banská Bystrica.",
    "support": "Öffnen Sie die genaue Höhlenlage in der Europe-Explorer-Karte und entdecken Sie auch die Landschaft der Großen Fatra.",
    "cta": "Höhle auf der Karte entdecken",
    "storyTitle": "Eine weiße Höhlenwelt am Kotolnica",
    "factLabel": "Schon gewusst?",
    "fact": "Der öffentliche Rundgang ist 1.020 Meter lang, dauert etwa 60 Minuten und die Temperatur beträgt 5,8 bis 6,4 °C.",
    "imageAlt": "Weiße Sinterformationen und ein Becken im Inneren der Harmanecká-Höhle.",
    "back": "Zurück nach Banská Bystrica",
    "visitTitle": "Informationen für den Besuch",
    "visitText": "Vom Parkplatz führt ein etwa 1,42 Kilometer langer Wanderweg mit 260 Höhenmetern zum Höhleneingang; der Aufstieg dauert rund 40 Minuten. Die Führung in der Höhle umfasst 1.020 Meter und dauert etwa eine Stunde. Im Inneren ist es kühl und der Weg enthält viele Stufen. Aktuelle Öffnungszeiten und Einlasszeiten sollten Sie vor der Anreise bei der Slowakischen Höhlenverwaltung prüfen.",
    "officialLabel": "Slowakische Höhlenverwaltung – offizielle Informationen",
    "tourismLabel": "Slovakia.travel – Reiseführer",
    "story": "Die Harmanecká-Höhle liegt am Nordhang des Kotolnica in der südlichen Großen Fatra. Der Eingangsraum Izbica war Waldarbeitern seit jeher bekannt und bot bei schlechtem Wetter Schutz. Weitere Höhlenräume entdeckte Michal Bacúrik am 22. Juni 1932; 1950 wurde die Höhle geöffnet. Sie entstand in Kalksteinen der mittleren Trias. Wasser formte Gänge und Hallen, später veränderten Deckeneinstürze die Landschaft. Bekannt ist sie für weißen weichen Sinter, pagodenförmige Stalagmiten, Sinterwasserfälle und kleine Seen. Im Großen Dom erheben sich zwei mächtige Pagoden; der Weiße Dom und die Schatzkammer zählen zu den eindrucksvollsten Abschnitten. Das Höhlensystem ist ein Winterquartier für Fledermäuse. Der öffentliche Rundgang ist 1.020 Meter lang; die Temperatur liegt bei etwa sechs Grad."
  },
  "en": {
    "locale": "en_SK",
    "name": "Harmanecká Cave",
    "title": "Harmanecká Cave – the white underground of the Great Fatra | Europe Explorer",
    "description": "Explore Harmanecká Cave in the Great Fatra: white moonmilk, pagoda-shaped stalagmites, vast chambers and the uphill approach trail.",
    "kicker": "A white underground world in the Great Fatra",
    "lead": "The limestone slopes of Mount Kotolnica conceal a cave of white flowstone, vast chambers and pagoda-shaped stalagmites. Also known as the White Cave, Harmanecká is one of the remarkable natural sights near Banská Bystrica.",
    "support": "Open the cave’s exact location on the Europe Explorer map and explore the surrounding Great Fatra landscape.",
    "cta": "Explore the cave on the map",
    "storyTitle": "A white cave beneath Mount Kotolnica",
    "factLabel": "Did you know?",
    "fact": "The public route is 1,020 metres long, takes about 60 minutes and stays between 5.8 and 6.4 °C.",
    "imageAlt": "White flowstone formations and a pool inside Harmanecká Cave.",
    "back": "Back to Banská Bystrica",
    "visitTitle": "Visitor information",
    "visitText": "From the car park, a 1.42-kilometre access trail climbs 260 metres to the entrance and takes around 40 minutes. The cave tour itself covers 1,020 metres and lasts about an hour. It is cold inside and the route includes many steps. Check current opening dates and admission times with the Slovak Caves Administration before travelling.",
    "officialLabel": "Slovak Caves Administration – official information",
    "tourismLabel": "Slovakia.travel – visitor guide",
    "story": "Harmanecká Cave lies on the northern slope of Mount Kotolnica in the southern Great Fatra. Its entrance chamber, Izbica, was known to local woodland workers for generations and offered shelter in bad weather. Michal Bacúrik discovered the deeper passages on 22 June 1932, and the cave opened to visitors in 1950. Formed in Middle Triassic limestone, its chambers were shaped by water and later rock collapses. It is renowned for soft white moonmilk, pagoda-shaped stalagmites, flowstone waterfalls and small sinter pools. Two imposing pagodas rise in the Great Dome, while the White Dome and Treasury are among the most striking parts of the guided route. The cave is also an important winter refuge for bats. The public tour covers 1,020 metres, with temperatures close to six degrees Celsius."
  },
  "es": {
    "locale": "es_SK",
    "name": "Cueva de Harmanecká",
    "title": "Cueva de Harmanecká – el mundo blanco subterráneo de la Gran Fatra | Europe Explorer",
    "description": "Descubre la cueva de Harmanecká en la Gran Fatra: moonmilk blanco, estalagmitas en forma de pagoda, grandes salas y sendero de acceso.",
    "kicker": "Un mundo subterráneo blanco en la Gran Fatra",
    "lead": "Las laderas calizas del monte Kotolnica esconden una cueva de cascadas de calcita blanca, grandes salas y estalagmitas con forma de pagoda. Conocida también como la Cueva Blanca, Harmanecká es una de las joyas naturales cerca de Banská Bystrica.",
    "support": "Abre la ubicación exacta de la cueva en el mapa de Europe Explorer y explora también el paisaje de la Gran Fatra.",
    "cta": "Explorar la cueva en el mapa",
    "storyTitle": "Un mundo blanco bajo el monte Kotolnica",
    "factLabel": "¿Sabías que…?",
    "fact": "El recorrido público mide 1.020 metros, dura unos 60 minutos y mantiene una temperatura de 5,8 a 6,4 °C.",
    "imageAlt": "Formaciones blancas de calcita y una pequeña laguna en el interior de la cueva de Harmanecká.",
    "back": "Volver a Banská Bystrica",
    "visitTitle": "Información para la visita",
    "visitText": "Desde el aparcamiento, un sendero de acceso de unos 1,42 kilómetros asciende 260 metros hasta la entrada; la subida dura alrededor de 40 minutos. La visita interior recorre 1.020 metros y dura aproximadamente una hora. Dentro hace frío y hay numerosos escalones. Consulta los horarios y las fechas de apertura vigentes con la Administración de Cuevas de Eslovaquia antes de viajar.",
    "officialLabel": "Administración de Cuevas de Eslovaquia – información oficial",
    "tourismLabel": "Slovakia.travel – guía",
    "story": "La cueva de Harmanecká se encuentra en la vertiente norte del monte Kotolnica, en el sur de la Gran Fatra. Su cámara de entrada, Izbica, era conocida por los trabajadores forestales y les servía de refugio con mal tiempo. Michal Bacúrik descubrió nuevas galerías el 22 de junio de 1932 y la cueva abrió al público en 1950. Se formó en calizas del Triásico medio, donde el agua excavó salas y pasadizos después modificados por derrumbes. Destaca por el moonmilk blanco, las estalagmitas con forma de pagoda, las cascadas de calcita y los lagos de sinter. En la Gran Sala se elevan dos grandes pagodas; la Sala Blanca y el Tesoro figuran entre los espacios más impresionantes. También es refugio invernal para murciélagos. La visita recorre 1.020 metros y la temperatura ronda los seis grados."
  },
  "fr": {
    "locale": "fr_SK",
    "name": "Grotte de Harmanecká",
    "title": "Grotte de Harmanecká – le monde souterrain blanc de la Grande Fatra | Europe Explorer",
    "description": "Découvrez la grotte de Harmanecká dans la Grande Fatra : moonmilk blanc, stalagmites en pagode, grandes salles et sentier d’accès.",
    "kicker": "Un monde souterrain blanc dans la Grande Fatra",
    "lead": "Les pentes calcaires du mont Kotolnica cachent une grotte aux cascades de calcite blanche, aux vastes salles et aux stalagmites en forme de pagode. Également appelée la Grotte blanche, Harmanecká est un site naturel remarquable près de Banská Bystrica.",
    "support": "Repérez précisément la grotte sur la carte Europe Explorer et découvrez aussi les paysages de la Grande Fatra.",
    "cta": "Explorer la grotte sur la carte",
    "storyTitle": "Un univers blanc sous le mont Kotolnica",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le parcours public mesure 1 020 mètres, dure environ 60 minutes et la température varie de 5,8 à 6,4 °C.",
    "imageAlt": "Concrétions blanches et bassin dans la grotte de Harmanecká.",
    "back": "Retour à Banská Bystrica",
    "visitTitle": "Préparer la visite",
    "visitText": "Depuis le parking, un sentier d’accès d’environ 1,42 kilomètre monte de 260 mètres jusqu’à l’entrée ; la montée prend près de 40 minutes. La visite souterraine parcourt 1 020 mètres en environ une heure. Il fait froid dans la grotte et le parcours comporte de nombreuses marches. Vérifiez les dates d’ouverture et les horaires d’entrée auprès de l’Administration des grottes slovaques avant votre départ.",
    "officialLabel": "Administration des grottes slovaques – informations officielles",
    "tourismLabel": "Slovakia.travel – guide",
    "story": "La grotte de Harmanecká se trouve sur le versant nord du mont Kotolnica, dans le sud de la Grande Fatra. Son vestibule Izbica était connu des travailleurs forestiers, qui y trouvaient refuge par mauvais temps. Michal Bacúrik découvrit la suite des galeries le 22 juin 1932 et la grotte ouvrit au public en 1950. Formée dans les calcaires du Trias moyen, elle présente des salles façonnées par l’eau puis modifiées par des effondrements. Elle est réputée pour son moonmilk blanc, ses stalagmites en pagode, ses cascades de calcite et ses bassins. Deux grandes pagodes dominent le Grand Dôme ; le Dôme blanc et le Trésor comptent parmi les espaces remarquables. La grotte abrite aussi des chauves-souris en hiver. Le parcours public mesure 1 020 mètres et la température reste proche de six degrés."
  },
  "it": {
    "locale": "it_SK",
    "name": "Grotta di Harmanecká",
    "title": "Grotta di Harmanecká – il mondo bianco sotterraneo della Grande Fatra | Europe Explorer",
    "description": "Scopri la grotta di Harmanecká nella Grande Fatra: moonmilk bianco, stalagmiti a pagoda, grandi sale e sentiero di accesso.",
    "kicker": "Un mondo sotterraneo bianco nella Grande Fatra",
    "lead": "I pendii calcarei del monte Kotolnica nascondono una grotta con cascate di calcite bianca, ampie sale e stalagmiti a forma di pagoda. Conosciuta anche come Grotta Bianca, Harmanecká è una delle meraviglie naturali vicino a Banská Bystrica.",
    "support": "Apri la posizione precisa della grotta sulla mappa di Europe Explorer ed esplora anche il paesaggio della Grande Fatra.",
    "cta": "Esplora la grotta sulla mappa",
    "storyTitle": "Un mondo bianco sotto il monte Kotolnica",
    "factLabel": "Lo sapevi?",
    "fact": "Il percorso aperto ai visitatori misura 1.020 metri, dura circa 60 minuti e la temperatura varia da 5,8 a 6,4 °C.",
    "imageAlt": "Concrezioni bianche e un laghetto all’interno della grotta di Harmanecká.",
    "back": "Torna a Banská Bystrica",
    "visitTitle": "Informazioni per la visita",
    "visitText": "Dal parcheggio un sentiero di accesso lungo circa 1,42 chilometri sale di 260 metri fino all’ingresso; la salita richiede circa 40 minuti. La visita sotterranea copre 1.020 metri e dura circa un’ora. All’interno fa freddo e il percorso comprende molti gradini. Prima di partire verifica le date di apertura e gli orari d’ingresso aggiornati presso l’Amministrazione delle grotte slovacche.",
    "officialLabel": "Amministrazione delle grotte slovacche – informazioni ufficiali",
    "tourismLabel": "Slovakia.travel – guida",
    "story": "La grotta di Harmanecká si trova sul versante nord del monte Kotolnica, nella parte meridionale della Grande Fatra. La sala d’ingresso Izbica era nota agli operai forestali e offriva riparo durante il maltempo. Michal Bacúrik scoprì le cavità interne il 22 giugno 1932; la grotta aprì al pubblico nel 1950. Si è formata nei calcari del Triassico medio, dove l’acqua ha modellato gallerie e sale, poi trasformate da crolli. È nota per il moonmilk bianco, le stalagmiti a forma di pagoda, le cascate di calcite e i laghetti di concrezione. Nel Grande Duomo si innalzano due pagode; il Duomo Bianco e il Tesoro sono tra gli ambienti più suggestivi. La grotta ospita anche pipistrelli in inverno. Il percorso visitabile misura 1.020 metri e la temperatura è vicina ai sei gradi."
  },
  "nl": {
    "locale": "nl_SK",
    "name": "Harmanecká-grot",
    "title": "Harmanecká-grot – de witte onderwereld van de Grote Fatra | Europe Explorer",
    "description": "Ontdek de Harmanecká-grot in de Grote Fatra: wit maanmelk, pagodevormige stalagmieten, grote zalen en het wandelpad naar de ingang.",
    "kicker": "Een witte onderwereld in de Grote Fatra",
    "lead": "In de kalksteenhellingen van de berg Kotolnica ligt een grot met witte kalkwatervallen, grote zalen en pagodevormige stalagmieten. De Harmanecká-grot, ook wel de Witte Grot genoemd, is een bijzonder natuurgebied bij Banská Bystrica.",
    "support": "Open de exacte ligging van de grot op de kaart van Europe Explorer en verken ook het landschap van de Grote Fatra.",
    "cta": "Ontdek de grot op de kaart",
    "storyTitle": "Een witte onderwereld onder de Kotolnica",
    "factLabel": "Wist je dat?",
    "fact": "De openbare route is 1.020 meter lang, duurt ongeveer 60 minuten en is 5,8 tot 6,4 °C koel.",
    "imageAlt": "Witte kalksteenformaties en een poel in de Harmanecká-grot.",
    "back": "Terug naar Banská Bystrica",
    "visitTitle": "Bezoekersinformatie",
    "visitText": "Vanaf de parkeerplaats loopt een toegangspad van ongeveer 1,42 kilometer met 260 meter hoogteverschil naar de ingang; de klim duurt circa 40 minuten. De grottocht zelf is 1.020 meter lang en duurt ongeveer een uur. Binnen is het koud en zijn er veel trappen. Controleer vóór vertrek de actuele openingsdata en toegangstijden bij de Slowaakse Grottenadministratie.",
    "officialLabel": "Slowaakse Grottenadministratie – officiële informatie",
    "tourismLabel": "Slovakia.travel – bezoekersgids",
    "story": "De Harmanecká-grot ligt op de noordhelling van de berg Kotolnica, in het zuiden van de Grote Fatra. De ingangskamer Izbica was bekend bij bosarbeiders en bood beschutting bij slecht weer. Michal Bacúrik ontdekte verdere gangen op 22 juni 1932; in 1950 werd de grot opengesteld. Ze ontstond in kalksteen uit het Midden-Trias. Water vormde de gangen en zalen, waarna instortingen het landschap veranderden. De grot staat bekend om zacht wit maanmelk, pagodevormige stalagmieten, kalkstenen watervallen en kleine sintermeren. In de Grote Koepel staan twee pagoden; de Witte Koepel en de Schatkamer behoren tot de mooiste delen van de rondleiding. Ook overwinteren er vleermuizen. De openbare route is 1.020 meter lang en de temperatuur blijft rond zes graden."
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
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: t.name, alternateName: ['Harmanecká jaskyňa', 'Harmanecká Cave', 'Harmanecka Cave', 'Biela jaskyňa', 'White Cave'], containedInPlace: { '@type': 'City', name: PARENT.name, containedInPlace: { '@type': 'AdministrativeArea', name: REGION[lang] + ', Slovakia' } }, geo: { '@type': 'GeoCoordinates', latitude: 48.8139000, longitude: 19.0401001 }, description: t.description, url: canonical, image: PHOTO.src },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + esc(t.title) + '</title><meta name="description" content="' + esc(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + esc(t.title) + '"><meta property="og:description" content="' + esc(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + esc(t.imageAlt) + '">',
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
    '<section class="visit" aria-labelledby="visit-title"><div class="visit-inner"><h2 id="visit-title">' + esc(t.visitTitle) + '</h2><p>' + esc(t.visitText) + '</p><div class="visit-links"><a href="https://www.ssj.sk/sk/jaskyna/10-harmanecka-jaskyna" target="_blank" rel="noopener noreferrer">' + esc(t.officialLabel) + ' ↗</a><a href="https://slovakia.travel/en/harmanecka-jaskyna" target="_blank" rel="noopener noreferrer">' + esc(t.tourismLabel) + ' ↗</a></div></div></section>',
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + PARENT.route + '">' + esc(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
