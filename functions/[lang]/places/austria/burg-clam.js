import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/burg-clam'
const DESTINATION_ID = 'at-burg-clam'
const CENTER = { lat: '48.220920', lon: '14.778480', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Klam_-_Burg_Clam_%281%29.JPG/1280px-Klam_-_Burg_Clam_%281%29.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Klam_-_Burg_Clam_(1).JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1280,
  height: 717
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "name": "Hrad Clam",
    "title": "Hrad Clam a Klamschlucht – středověká pevnost nad soutěskou | Europe Explorer",
    "description": "Objevte Hrad Clam nad žulovou soutěskou Klamschlucht: románskou pevnost, sídlo rodu Clam od roku 1454 a dvoukilometrovou stezku podél potoka Klambach.",
    "kicker": "Středověká pevnost nad divokou soutěskou",
    "lead": "Na žulovém ostrohu nad údolím Klambachu stojí Burg Clam, hrad, který po staletí střeží krajinu mezi Saxenem a Klamem. Pod jeho hradbami se vine Klamschlucht – romantická soutěska, kterou lze projít od historického mlýna Sturmmühle až k hradnímu návrší.",
    "support": "Hrad i okolní krajinu Klamschlucht najdete na mapě Europe Exploreru.",
    "cta": "Prozkoumat hrad a soutěsku na mapě",
    "storyTitle": "Hrad nad soutěskou, která po staletí živila řemesla",
    "story": "První nepřímá písemná zmínka o hradu se pojí s rokem 1142, samotná Burg Clam je doložena kolem poloviny 12. století. Na žulovém hřebeni nad Klamschlucht vyrostla románská pevnost s palácem a okrouhlou věží; ve 14. a 15. století ji rozšířily obytné a obranné stavby i gotická kaple. Hrad nebyl nikdy dobyt a od roku 1454 je spojen s rodem Clam, jehož potomci zde dodnes žijí. Renesanční podobu získal při obnově kolem roku 1640, kdy vznikl také třípatrový arkádový dvůr. Pod hradem se Klamschlucht vine asi dva kilometry podél potoka Klambach. Stezka začíná u bývalé Sturmmühle v Saxenu a stoupá kolem skal, vodopádu a stop někdejších mlýnů až k hradu. Soutěska po staletí živila uhlíře, mlynáře, pilaře i kováře; dnes propojuje přírodní scenérii s historií práce v údolí.",
    "factLabel": "Věděli jste?",
    "fact": "Burg Clam nebyla nikdy dobyta a od roku 1454 je spojena s rodem Clam, který zde dodnes žije.",
    "imageAlt": "Jihovýchodní pohled na Burg Clam, středověký hrad na žulovém ostrohu nad obcí Klam v Horním Rakousku",
    "visitTitle": "Naplánujte si návštěvu",
    "visitText": "Hradní muzeum je přístupné při prohlídkách s průvodcem a jeho provoz se řídí sezonním programem. Klamschlucht nabízí přibližně dvoukilometrovou pěší trasu od Sturmmühle v Saxenu vzhůru k hradu; vede přírodním terénem a místy stoupá. Před cestou ověřte aktuální otevírací dobu hradu i průchodnost stezky a vyhlídek. Vhodná je pevná turistická obuv.",
    "castleLabel": "Oficiální informace k návštěvě hradu",
    "gorgeLabel": "Oficiální průvodce soutěskou Klamschlucht",
    "trailLabel": "Popis turistické trasy od Sturmmühle",
    "back": "Zpět na průvodce Horním Rakouskem"
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "name": "Burg Clam",
    "title": "Burg Clam und Klamschlucht – mittelalterliche Burg über der Klamm | Europe Explorer",
    "description": "Entdecken Sie Burg Clam über der Klamschlucht: eine romanische Höhenburg, seit 1454 mit der Familie Clam verbunden, und den rund zwei Kilometer langen Schluchtenweg.",
    "kicker": "Eine mittelalterliche Burg über einer wildromantischen Klamm",
    "lead": "Auf einem Granitsporn über dem Klambachtal erhebt sich Burg Clam. Unter ihren Mauern zieht sich die Klamschlucht zwischen Saxen und Klam durch eine enge, wasserreiche Landschaft – ein Wanderweg, der die historische Sturmmühle mit dem Burgberg verbindet.",
    "support": "Die Burg und die Landschaft der Klamschlucht finden Sie auf der Europe-Explorer-Karte.",
    "cta": "Burg und Klamm auf der Karte entdecken",
    "storyTitle": "Eine Burg über der Schlucht der alten Handwerke",
    "story": "Die Burg Clam wird indirekt 1142 erwähnt; die Burg selbst ist um 1150 belegt. Auf einem Granitfels über der Klamschlucht entstand eine romanische Höhenburg mit Palas und Rundturm. Im 14. und 15. Jahrhundert kamen Wohn- und Wehrbauten sowie eine gotische Kapelle hinzu. Die Anlage wurde nie eingenommen und ist seit 1454 mit der Familie Clam verbunden. Bei der Erneuerung um 1640 erhielt sie ihr Renaissancegepräge und den dreigeschossigen Arkadenhof. Unterhalb führt die etwa zwei Kilometer lange Klamschlucht am Klambach entlang. Der Weg beginnt bei der ehemaligen Sturmmühle in Saxen und steigt an Felsen, Wasserfall und Spuren alter Mühlen vorbei zur Burg. Über Jahrhunderte arbeiteten hier Köhler, Müller, Säger und Schmiede; heute verbindet die Schlucht Natur mit der Arbeitsgeschichte des Tals.",
    "factLabel": "Schon gewusst?",
    "fact": "Burg Clam wurde nie eingenommen und ist seit 1454 mit der Familie Clam verbunden, die hier bis heute lebt.",
    "imageAlt": "Südöstlicher Blick auf Burg Clam, die mittelalterliche Burg auf einem Granitsporn über Klam in Oberösterreich",
    "visitTitle": "Ihren Besuch planen",
    "visitText": "Das Burgmuseum ist im Rahmen geführter Besichtigungen zugänglich; die Öffnungszeiten richten sich nach dem Saisonprogramm. Die Klamschlucht bietet einen etwa zwei Kilometer langen Wanderweg von der Sturmmühle in Saxen hinauf zur Burg. Der Weg führt durch natürliches Gelände und weist steilere Abschnitte auf. Bitte prüfen Sie vor der Anreise die aktuellen Öffnungszeiten sowie den Zustand des Weges und der Aussichtspunkte. Festes Schuhwerk wird empfohlen.",
    "castleLabel": "Offizielle Besucherinformationen der Burg",
    "gorgeLabel": "Offizieller Führer durch die Klamschlucht",
    "trailLabel": "Wegbeschreibung der Sturmmühle",
    "back": "Zurück zum Reiseführer Oberösterreich"
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "name": "Clam Castle",
    "title": "Clam Castle and Klamschlucht Gorge – a medieval stronghold above the valley | Europe Explorer",
    "description": "Explore Clam Castle above the Klamschlucht gorge: a Romanesque stronghold linked to the Clam family since 1454 and a two-kilometre streamside trail.",
    "kicker": "A medieval castle above a wooded gorge",
    "lead": "Clam Castle rises from a granite spur above the Klambach valley, between Saxen and Klam. Beneath its walls, the Klamschlucht cuts through a narrow landscape of rock, water and former mills; a walking path follows the stream from the historic Sturmmühle to the castle hill.",
    "support": "Find the castle and the Klamschlucht landscape on the Europe Explorer map.",
    "cta": "Explore the castle and gorge on the map",
    "storyTitle": "A castle above a gorge shaped by centuries of work",
    "story": "Clam Castle is mentioned indirectly in 1142; the fortress itself is recorded around 1150. A Romanesque stronghold rose on a granite ridge above the Klamschlucht, with a hall and round keep. Living quarters, defences and a Gothic chapel expanded it in the fourteenth and fifteenth centuries. Never captured, the castle has belonged to the Clam family since 1454. Renovation around 1640 gave it a Renaissance character and a three-storey arcaded courtyard. Below, the Klamschlucht follows the Klambach for about two kilometres. The path starts at the former Sturmmühle in Saxen and climbs past rocks, a waterfall and traces of old mills towards the castle. For centuries charcoal burners, millers, sawyers and blacksmiths worked here; today the gorge links nature with the valley’s working history.",
    "factLabel": "Did you know?",
    "fact": "Clam Castle was never captured and has belonged to the Clam family since 1454; family members still live there.",
    "imageAlt": "Southeastern view of Clam Castle, a medieval fortress on a granite ridge above Klam in Upper Austria",
    "visitTitle": "Plan your visit",
    "visitText": "The castle museum is visited on guided tours, with opening arrangements varying by season. The Klamschlucht offers a walking route of about two kilometres from the Sturmmühle in Saxen uphill towards the castle. The path crosses natural terrain and includes steeper sections. Check current castle opening information and trail or viewpoint access before travelling, and wear sturdy walking shoes.",
    "castleLabel": "Official castle visitor information",
    "gorgeLabel": "Official Klamschlucht trail guide",
    "trailLabel": "Sturmmühle walking-route information",
    "back": "Back to the Upper Austria guide"
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "name": "Castillo de Clam",
    "title": "Castillo de Clam y Klamschlucht – fortaleza medieval sobre la garganta | Europe Explorer",
    "description": "Descubre el castillo de Clam sobre la garganta de Klamschlucht: una fortaleza románica ligada a la familia Clam desde 1454 y una ruta de unos dos kilómetros.",
    "kicker": "Una fortaleza medieval sobre una garganta boscosa",
    "lead": "El castillo de Clam se alza sobre un espolón de granito junto al valle del Klambach, entre Saxen y Klam. A sus pies, la garganta de Klamschlucht reúne rocas, agua y antiguos molinos en un sendero que asciende desde la histórica Sturmmühle hasta la colina del castillo.",
    "support": "El castillo y el paisaje de Klamschlucht se pueden localizar en el mapa de Europe Explorer.",
    "cta": "Explorar el castillo y la garganta en el mapa",
    "storyTitle": "Un castillo sobre la garganta de los antiguos oficios",
    "story": "El castillo de Clam se menciona indirectamente en 1142 y aparece en documentos hacia 1150. Sobre una cresta de granito, encima de la Klamschlucht, surgió una fortaleza románica con palacio y torre circular. En los siglos XIV y XV se añadieron defensas y una capilla gótica. Nunca fue conquistado y pertenece a la familia Clam desde 1454. Una renovación hacia 1640 le dio carácter renacentista y creó el patio porticado de tres pisos. Bajo el castillo, la Klamschlucht recorre unos dos kilómetros junto al arroyo Klambach. El sendero comienza en el antiguo molino Sturmmühle, en Saxen, y asciende entre rocas, una cascada y restos de antiguos molinos. Durante siglos, la garganta dio trabajo a carboneros, molineros, aserradores y herreros; hoy reúne naturaleza e historia local.",
    "factLabel": "¿Sabías que…?",
    "fact": "El castillo nunca fue conquistado y pertenece a la familia Clam desde 1454; sus miembros aún viven allí.",
    "imageAlt": "Vista desde el sureste del castillo de Clam, fortaleza medieval sobre una cresta de granito en Klam, Alta Austria",
    "visitTitle": "Prepara tu visita",
    "visitText": "El museo del castillo se visita mediante recorridos guiados y sus horarios dependen de la temporada. La garganta de Klamschlucht ofrece un sendero de unos dos kilómetros desde la Sturmmühle de Saxen hacia el castillo. El recorrido atraviesa terreno natural e incluye tramos empinados. Antes de viajar, consulta los horarios vigentes y el estado del sendero y de los miradores; se recomienda llevar calzado de montaña.",
    "castleLabel": "Información oficial para visitar el castillo",
    "gorgeLabel": "Guía oficial de la garganta Klamschlucht",
    "trailLabel": "Información de rutas de Sturmmühle",
    "back": "Volver a la guía de Alta Austria"
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "name": "Château de Clam",
    "title": "Château de Clam et gorge de Klamschlucht – forteresse médiévale | Europe Explorer",
    "description": "Découvrez le château de Clam au-dessus de la gorge de Klamschlucht : une forteresse romane liée à la famille Clam depuis 1454 et un sentier d’environ deux kilomètres.",
    "kicker": "Un château médiéval au-dessus d’une gorge boisée",
    "lead": "Le château de Clam domine la vallée du Klambach depuis un éperon de granite, entre Saxen et Klam. À ses pieds, la Klamschlucht déroule un paysage de rochers, d’eau et d’anciens moulins, que l’on peut parcourir depuis le moulin historique Sturmmühle jusqu’à la colline du château.",
    "support": "Retrouvez le château et le paysage de la Klamschlucht sur la carte Europe Explorer.",
    "cta": "Explorer le château et la gorge sur la carte",
    "storyTitle": "Un château au-dessus d’une gorge façonnée par les métiers anciens",
    "story": "Le château de Clam est mentionné indirectement dès 1142 ; la forteresse apparaît vers 1150. Sur une crête de granite au-dessus de la Klamschlucht s’éleva une place forte romane avec logis et donjon circulaire. Aux XIVe et XVe siècles, logis, défenses et chapelle gothique complétèrent l’ensemble. Jamais pris, le château reste lié à la famille Clam depuis 1454. Une restauration vers 1640 lui donna son caractère Renaissance et sa cour à arcades sur trois niveaux. En contrebas, la Klamschlucht suit le Klambach sur environ deux kilomètres. Le sentier part de l’ancien moulin Sturmmühle, à Saxen, et monte entre rochers, cascade et vestiges de moulins. La gorge fit vivre charbonniers, meuniers, scieurs et forgerons ; elle associe aujourd’hui nature et mémoire du travail.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le château ne fut jamais pris et appartient à la famille Clam depuis 1454 ; ses membres y vivent encore.",
    "imageAlt": "Vue sud-est du château de Clam, forteresse médiévale sur une crête de granite au-dessus de Klam en Haute-Autriche",
    "visitTitle": "Préparer votre visite",
    "visitText": "Le musée du château se visite avec un guide et ses horaires varient selon la saison. La Klamschlucht propose un itinéraire pédestre d’environ deux kilomètres depuis la Sturmmühle de Saxen en direction du château. Le sentier traverse un terrain naturel et comporte des passages pentus. Avant le départ, vérifiez les horaires du château ainsi que l’accès au sentier et aux belvédères ; des chaussures de randonnée sont conseillées.",
    "castleLabel": "Informations officielles pour visiter le château",
    "gorgeLabel": "Guide officiel de la gorge de Klamschlucht",
    "trailLabel": "Informations de randonnée de la Sturmmühle",
    "back": "Retour au guide de Haute-Autriche"
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "name": "Castello di Clam",
    "title": "Castello di Clam e gola della Klamschlucht – fortezza medievale | Europe Explorer",
    "description": "Scopri il castello di Clam sopra la gola della Klamschlucht: fortezza romanica legata alla famiglia Clam dal 1454 e sentiero di circa due chilometri.",
    "kicker": "Una fortezza medievale sopra una gola boscosa",
    "lead": "Il castello di Clam sorge su uno sperone di granito sopra la valle del Klambach, tra Saxen e Klam. Ai suoi piedi, la Klamschlucht attraversa un paesaggio di rocce, acqua e antichi mulini; un sentiero risale lungo il torrente dalla storica Sturmmühle fino al colle del castello.",
    "support": "Il castello e il paesaggio della Klamschlucht sono indicati sulla mappa di Europe Explorer.",
    "cta": "Esplora il castello e la gola sulla mappa",
    "storyTitle": "Un castello sopra la gola degli antichi mestieri",
    "story": "Il castello di Clam è citato indirettamente nel 1142; la fortezza compare nei documenti intorno al 1150. Su una cresta di granito sopra la Klamschlucht sorse un castello romanico con palazzo e torre circolare. Nei secoli XIV e XV furono aggiunti edifici difensivi e una cappella gotica. Mai conquistata, la fortezza appartiene alla famiglia Clam dal 1454. Un restauro intorno al 1640 le diede l’aspetto rinascimentale e il cortile porticato su tre livelli. Sotto il castello, la Klamschlucht segue il torrente Klambach per circa due chilometri. Il sentiero parte dall’antico mulino Sturmmühle a Saxen e sale tra rocce, cascata e tracce di vecchi mulini. Per secoli la gola diede lavoro a carbonai, mugnai, segatori e fabbri; oggi unisce paesaggio e memoria del lavoro.",
    "factLabel": "Lo sapevi?",
    "fact": "Il castello non fu mai conquistato ed è legato alla famiglia Clam dal 1454; i suoi membri vi abitano ancora.",
    "imageAlt": "Veduta sud-orientale del castello di Clam, fortezza medievale su una cresta di granito sopra Klam in Alta Austria",
    "visitTitle": "Organizza la visita",
    "visitText": "Il museo del castello è visitabile con visite guidate e gli orari variano secondo la stagione. La Klamschlucht offre un percorso a piedi di circa due chilometri dalla Sturmmühle di Saxen in salita verso il castello. Il sentiero attraversa un ambiente naturale e presenta tratti ripidi. Prima della partenza verifica gli orari aggiornati e l’accessibilità del percorso e dei punti panoramici; sono consigliate scarpe da trekking.",
    "castleLabel": "Informazioni ufficiali per visitare il castello",
    "gorgeLabel": "Guida ufficiale alla gola della Klamschlucht",
    "trailLabel": "Informazioni sui sentieri della Sturmmühle",
    "back": "Torna alla guida dell’Alta Austria"
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "name": "Burg Clam",
    "title": "Burg Clam en de Klamschlucht – middeleeuwse burcht boven de kloof | Europe Explorer",
    "description": "Ontdek Burg Clam boven de Klamschlucht: een romaanse burcht die sinds 1454 met de familie Clam verbonden is en een wandelroute van circa twee kilometer.",
    "kicker": "Een middeleeuwse burcht boven een bosrijke kloof",
    "lead": "Burg Clam staat op een granieten uitloper boven het dal van de Klambach, tussen Saxen en Klam. Onder de kasteelmuren loopt de Klamschlucht door een landschap van rotsen, water en voormalige molens; een wandelpad volgt de beek vanaf de historische Sturmmühle naar de kasteelheuvel.",
    "support": "Burg Clam en het landschap van de Klamschlucht vind je op de kaart van Europe Explorer.",
    "cta": "Verken de burcht en kloof op de kaart",
    "storyTitle": "Een burcht boven een kloof van eeuwenoud ambacht",
    "story": "Burg Clam wordt indirect al in 1142 genoemd; het kasteel verschijnt rond 1150 in bronnen. Op een granieten rotsrug boven de Klamschlucht ontstond een romaanse burcht met woongebouw en ronde toren. In de veertiende en vijftiende eeuw kwamen er verdedigingsgebouwen en een gotische kapel bij. De burcht werd nooit ingenomen en is sinds 1454 verbonden met de familie Clam. Een verbouwing rond 1640 gaf het kasteel zijn renaissancekarakter en de arcadehof. Beneden volgt de Klamschlucht ongeveer twee kilometer de Klambach. Het pad begint bij de voormalige Sturmmühle in Saxen en klimt langs rotsen, een waterval en sporen van oude molens naar het kasteel. Eeuwenlang werkten hier houtskoolbranders, molenaars, zagers en smeden; nu verbindt de kloof natuur met de werkgeschiedenis van het dal.",
    "factLabel": "Wist je dat?",
    "fact": "Burg Clam werd nooit ingenomen en is sinds 1454 verbonden met de familie Clam; familieleden wonen er nog steeds.",
    "imageAlt": "Zuidoostelijk aanzicht van Burg Clam, een middeleeuwse burcht op een granieten rotsrug boven Klam in Opper-Oostenrijk",
    "visitTitle": "Plan uw bezoek",
    "visitText": "Het kasteelmuseum is alleen met een rondleiding te bezoeken; de openingstijden verschillen per seizoen. De Klamschlucht biedt een wandelroute van ongeveer twee kilometer vanaf de Sturmmühle in Saxen omhoog richting de burcht. Het pad loopt door natuurlijk terrein en bevat steile stukken. Controleer voor vertrek de actuele openingstijden en de toegankelijkheid van het pad en de uitzichtpunten. Stevige wandelschoenen zijn aan te raden.",
    "castleLabel": "Officiële bezoekersinformatie van de burcht",
    "gorgeLabel": "Officiële wandelgids voor de Klamschlucht",
    "trailLabel": "Wandelinformatie van de Sturmmühle",
    "back": "Terug naar de gids voor Opper-Oostenrijk"
  }
}

const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]))

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="crumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(t.name) + '</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: t.name, alternateName: ['Burg Clam', 'Clam Castle', 'Klamschlucht'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: Number(CENTER.lat), longitude: Number(CENTER.lon) }, address: { '@type': 'PostalAddress', streetAddress: 'Sperken 1', addressLocality: 'Klam', postalCode: '4352', addressRegion: t.region, addressCountry: 'AT' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: t.name, item: canonical }
    ] }
  ]
  const castleUrl = lang === 'de' ? 'https://www.burgclam.com/de/geschichte/' : 'https://www.burgclam.com/english/visit/'
  const gorgeUrl = 'https://www.klamschlucht.at/'
  const trailUrl = 'https://www.sturmmuehle.at/sturmmuehle/site/content/aktivitaeten/wanderwege'
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = [
    '<!doctype html><html lang="' + lang + '"><head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    ':root{font-family:Arial,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font-weight:800;font-size:13px;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:48px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font-weight:600;font-size:clamp(42px,6vw,76px);line-height:1.05;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:700;font-size:13px;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 42px}.story h2{font-weight:650;font-size:clamp(23px,3vw,34px);line-height:1.2;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.visit{max-width:1180px;margin:0 auto;padding:0 28px 60px}.visit h2{font-weight:650;font-size:clamp(21px,2.5vw,28px);line-height:1.2;color:#f4f1e9;margin:0 0 12px}.visit p{font-size:14px;line-height:1.8;color:#b9c6cf;max-width:900px}.visit a{color:#f2b36e;text-decoration:none;border-bottom:1px solid #f2b36e66;margin-right:8px}.visit a:hover{color:#fff}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 38px}.visit{padding:0 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 34px}.visit{padding:0 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style></head><body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="crumb">' + breadcrumb + '</div><div class="hero-grid">',
    '<div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '<section class="visit" aria-labelledby="visit-title"><h2 id="visit-title">' + escapeHtml(t.visitTitle) + '</h2><p>' + escapeHtml(t.visitText) + '</p><p><a href="' + castleUrl + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.castleLabel) + ' ↗</a><a href="' + gorgeUrl + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.gorgeLabel) + ' ↗</a><a href="' + trailUrl + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.trailLabel) + ' ↗</a></p></section></main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
