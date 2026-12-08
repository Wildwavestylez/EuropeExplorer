import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/sobeslav'
const NAME = 'Soběslav'
// The map frame is centred on Náměstí Edvarda Beneše, the historic town square.
// The map frame keeps the historic square, church and old millrace in one visitor-friendly view.
const CENTER = { lat: '49.2599', lon: '14.7194', zoom: '16' }
const DESTINATION = { lat: 49.2599, lon: 14.7194 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sob%C4%9Bslav%2C_kostel_sv._Petra_a_Pavla.jpg?width=960',
  filePage: 'https://commons.wikimedia.org/wiki/File:Sob%C4%9Bslav%2C_kostel_sv._Petra_a_Pavla.jpg',
  author: 'Palickap',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-south-bohemia')
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Soběslav – rožmberské město s gotickým hradem a věží Hláskou | Europe Explorer",
    "description": "Poznejte Soběslav: rožmberský hrad s věží Hláskou, gotický kostel sv. Petra a Pavla, kostel sv. Víta i renesanční domy Blatského muzea.",
    "kicker": "Rožmberské město na soutoku Lužnice a Černovického potoka",
    "lead": "Soběslav spojuje příběh mocného rodu Rožmberků s klidnou krajinou jihočeských Blat. Nad historickým náměstím se zvedá štíhlá věž kostela sv. Petra a Pavla, zatímco v někdejším hradě dnes sídlí městská knihovna. Dochované hradby, gotické kostely a renesanční domy připomínají dobu, kdy město patřilo k významným opěrným bodům rožmberského panství.",
    "support": "Prozkoumejte rožmberský hrad, historické náměstí, kostely i další místa Soběslavi na mapě Europe Exploreru.",
    "cta": "Prozkoumat Soběslav na mapě",
    "storyTitle": "Město Rožmberků, královského vězně a jihočeských Blat",
    "story": "Soběslav leží na soutoku Lužnice a Černovického potoka, na starých cestách spojujících české země s rakouským pohraničím. První nepřímá písemná zmínka pochází z roku 1293; od konce 13. století město náleželo Rožmberkům. Roku 1390 udělil Jindřich III. z Rožmberka Soběslavi privilegium umožňující opevnění podle vzoru královských měst. Ve druhé polovině 14. století vznikl také hrad s okrouhlou věží Hláskou. Podle městského historického přehledu zde byl roku 1394 vězněn král Václav IV. – zpráva vychází z pozdějšího podání rožmberského archiváře Václava Březana. Na náměstí zaujme kostel sv. Petra a Pavla s 68 metrů vysokou věží a pozdně gotickou klenbou, nedaleko stojí téměř nedotčený kostel sv. Víta. Renesanční Smrčkův a Rožmberský dům uchovávají příběhy měšťanů, Rožmberků i krajiny Blat. Z někdejšího opevnění zůstaly úseky hradeb a příkopu; obnovený hradní palác dnes slouží jako knihovna.",
    "factLabel": "Věděli jste?",
    "fact": "Věž kostela sv. Petra a Pavla měří 68 metrů a patří k nejvýraznějším dominantám Soběslavi.",
    "imageAlt": "Kostel svatých Petra a Pavla na náměstí Republiky v Soběslavi",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Soběslav – Rosenbergische Stadt mit gotischer Burg und Hláska-Turm | Europe Explorer",
    "description": "Entdecken Sie Soběslav mit der Rosenberger Burg, dem Hláska-Turm, der Peter-und-Paul-Kirche, St. Vitus und Renaissancehäusern.",
    "kicker": "Eine Rosenberger Stadt am Zusammenfluss von Lužnice und Černovický potok",
    "lead": "Soběslav verbindet die Geschichte der mächtigen Rosenberger mit der stillen Landschaft Südböhmens. Über dem historischen Platz erhebt sich der schlanke Turm der Peter-und-Paul-Kirche; in der ehemaligen Burg befindet sich heute die Stadtbibliothek. Erhaltene Befestigungsreste, gotische Kirchen und Renaissancehäuser erinnern an die Zeit, als die Stadt ein wichtiger Stützpunkt der Rosenberger Herrschaft war.",
    "support": "Entdecken Sie die Rosenberger Burg, den historischen Platz, die Kirchen und weitere Orte von Soběslav auf der Europe-Explorer-Karte.",
    "cta": "Soběslav auf der Karte entdecken",
    "storyTitle": "Eine Stadt der Rosenberger, eines gefangenen Königs und der südböhmischen Teichlandschaft",
    "story": "Soběslav liegt am Zusammenfluss der Lužnice und des Černovický potok, an alten Wegen zwischen Böhmen und dem österreichischen Grenzland. Die erste indirekte schriftliche Erwähnung stammt aus dem Jahr 1293; seit dem Ende des 13. Jahrhunderts gehörte der Ort den Rosenbergern. 1390 verlieh Heinrich III. von Rosenberg Soběslav ein Privileg, das die Befestigung nach dem Vorbild königlicher Städte erlaubte. In der zweiten Hälfte des 14. Jahrhunderts entstand auch die Burg mit dem runden Hláska-Turm. Laut der städtischen Geschichtsdarstellung wurde hier 1394 König Wenzel IV. gefangen gehalten – die Nachricht geht auf den späteren Rosenberger Archivar Václav Březan zurück. Den Platz prägt die Peter-und-Paul-Kirche mit ihrem 68 Meter hohen Turm und spätgotischem Gewölbe; unweit steht die nahezu unverändert erhaltene St.-Vitus-Kirche. Das Renaissancehaus Smrček und das Rosenberger Haus erzählen von Bürgern, Adelsfamilie und der Landschaft der Blata. Von der einstigen Befestigung blieben Mauerabschnitte und der Graben. Der restaurierte Burgpalast beherbergt heute die Stadtbibliothek.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Turm der Peter-und-Paul-Kirche ist 68 Meter hoch und prägt die Silhouette von Soběslav.",
    "imageAlt": "Peter-und-Paul-Kirche am Platz der Republik in Soběslav",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Soběslav – a Rosenberg town with a Gothic castle and Hláska Tower | Europe Explorer",
    "description": "Explore Soběslav, from its Rosenberg castle and Hláska Tower to St Peter and Paul, St Vitus and Renaissance museum houses.",
    "kicker": "A Rosenberg town where the Lužnice meets the Černovický stream",
    "lead": "Soběslav brings together the legacy of the powerful Rosenberg family and the gentle landscape of South Bohemia’s Blata wetlands. The slender tower of St Peter and Paul rises above the historic square, while the former castle now houses the town library. Surviving fortifications, Gothic churches and Renaissance houses recall the period when Soběslav was an important stronghold of the Rosenberg domain.",
    "support": "Explore the Rosenberg castle, historic square, churches and other places in Soběslav on the Europe Explorer map.",
    "cta": "Explore Soběslav on the map",
    "storyTitle": "A Rosenberg town, a captive king and the South Bohemian Blata",
    "story": "Soběslav stands where the Lužnice meets the Černovický stream, along old routes linking Bohemia with the Austrian borderlands. Its first indirect written mention dates to 1293; by the late thirteenth century it belonged to the Rosenbergs. In 1390, Henry III of Rosenberg granted Soběslav a privilege allowing it to fortify itself on the model of royal towns. The castle, with its round Hláska Tower, was built in the second half of the fourteenth century. According to the town’s historical account, King Wenceslas IV was held here in 1394 – a story preserved through the later Rosenberg archivist Václav Březan. The square is dominated by St Peter and Paul, with its 68-metre tower and late-Gothic vaulting; nearby stands the remarkably preserved Gothic Church of St Vitus. The Renaissance Smrček House and Rosenberg House preserve stories of local burghers, the dynasty and the Blata landscape. Sections of the medieval walls and moat survive, while the restored castle palace now serves as the town library.",
    "factLabel": "Did you know?",
    "fact": "The tower of St Peter and Paul Church rises 68 metres above Soběslav and is one of its most recognisable landmarks.",
    "imageAlt": "Church of Saints Peter and Paul on Republic Square in Soběslav",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Soběslav – ciudad de los Rosenberg con castillo gótico y torre Hláska | Europe Explorer",
    "description": "Descubre Soběslav: el castillo de los Rosenberg, la torre Hláska, las iglesias de San Pedro y San Pablo y de San Vito, y casas renacentistas.",
    "kicker": "Una ciudad de los Rosenberg en la confluencia del Lužnice y el arroyo Černovický",
    "lead": "Soběslav une la historia de la poderosa familia Rosenberg con el paisaje tranquilo de las marismas de Blata, en Bohemia del Sur. La esbelta torre de la iglesia de San Pedro y San Pablo domina la plaza histórica, mientras que la antigua fortaleza alberga hoy la biblioteca municipal. Restos de murallas, iglesias góticas y casas renacentistas recuerdan la época en que la ciudad fue un importante bastión de los Rosenberg.",
    "support": "Explora el castillo de los Rosenberg, la plaza histórica, las iglesias y otros lugares de Soběslav en el mapa de Europe Explorer.",
    "cta": "Explorar Soběslav en el mapa",
    "storyTitle": "Una ciudad de los Rosenberg, un rey cautivo y las marismas de Bohemia del Sur",
    "story": "Soběslav se encuentra donde el río Lužnice se une al arroyo Černovický, junto a antiguas rutas entre Bohemia y la frontera austríaca. Su primera mención escrita indirecta data de 1293; desde finales del siglo XIII perteneció a los Rosenberg. En 1390, Enrique III de Rosenberg concedió a Soběslav un privilegio que permitía fortificarla siguiendo el modelo de las ciudades reales. En la segunda mitad del siglo XIV se construyó también el castillo con la torre circular Hláska. Según la historia publicada por el municipio, el rey Wenceslao IV estuvo preso aquí en 1394; el relato procede del posterior archivero de los Rosenberg, Václav Březan. La plaza está dominada por la iglesia de San Pedro y San Pablo, con una torre de 68 metros y bóvedas góticas tardías; cerca se conserva casi intacta la iglesia gótica de San Vito. Las casas renacentistas Smrček y Rosenberg cuentan historias de los vecinos, la dinastía y el paisaje de Blata. Se conservan tramos de muralla y del foso medieval, y el palacio del castillo restaurado alberga hoy la biblioteca municipal.",
    "factLabel": "¿Sabías que…?",
    "fact": "La torre de la iglesia de San Pedro y San Pablo alcanza los 68 metros y define el perfil de Soběslav.",
    "imageAlt": "Iglesia de San Pedro y San Pablo en la plaza de la República de Soběslav",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Soběslav – cité des Rosenberg, château gothique et tour Hláska | Europe Explorer",
    "description": "Découvrez Soběslav et son château des Rosenberg, la tour Hláska, les églises Saint-Pierre-et-Saint-Paul et Saint-Guy, ainsi que ses maisons Renaissance.",
    "kicker": "Une cité des Rosenberg au confluent de la Lužnice et du ruisseau Černovický",
    "lead": "Soběslav associe l’héritage de la puissante famille des Rosenberg aux paysages paisibles des marais de Blata, en Bohême du Sud. La haute tour de l’église Saint-Pierre-et-Saint-Paul domine la place historique, tandis que l’ancien château abrite aujourd’hui la bibliothèque municipale. Vestiges de remparts, églises gothiques et maisons Renaissance rappellent l’époque où la ville constituait un point d’appui important du domaine des Rosenberg.",
    "support": "Explorez le château des Rosenberg, la place historique, les églises et les autres lieux de Soběslav sur la carte Europe Explorer.",
    "cta": "Explorer Soběslav sur la carte",
    "storyTitle": "Une ville des Rosenberg, un roi prisonnier et les marais de Bohême du Sud",
    "story": "Soběslav se trouve au confluent de la Lužnice et du ruisseau Černovický, sur d’anciennes routes reliant la Bohême aux confins autrichiens. Sa première mention écrite indirecte date de 1293 ; à la fin du XIIIe siècle, la ville appartenait déjà aux Rosenberg. En 1390, Henri III de Rosenberg accorda à Soběslav un privilège autorisant sa fortification sur le modèle des villes royales. Le château et sa tour ronde Hláska furent construits dans la seconde moitié du XIVe siècle. Selon l’histoire publiée par la municipalité, le roi Venceslas IV y fut détenu en 1394 ; ce récit provient de l’archiviste des Rosenberg, Václav Březan, qui écrivit plus tard. La place est dominée par l’église Saint-Pierre-et-Saint-Paul, avec sa tour de 68 mètres et ses voûtes gothiques tardives ; tout près se trouve l’église gothique Saint-Guy, remarquablement préservée. Les maisons Renaissance Smrček et Rosenberg racontent l’histoire des habitants, de la dynastie et du paysage de Blata. Des portions des remparts et des douves subsistent, tandis que le palais restauré du château accueille aujourd’hui la bibliothèque municipale.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La tour de l’église Saint-Pierre-et-Saint-Paul mesure 68 mètres et marque la silhouette de Soběslav.",
    "imageAlt": "Église Saints-Pierre-et-Paul sur la place de la République à Soběslav",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Soběslav – città dei Rosenberg con castello gotico e torre Hláska | Europe Explorer",
    "description": "Scopri Soběslav: il castello dei Rosenberg, la torre Hláska, le chiese dei Santi Pietro e Paolo e di San Vito e le case rinascimentali.",
    "kicker": "Una città dei Rosenberg alla confluenza della Lužnice e del torrente Černovický",
    "lead": "Soběslav unisce la storia della potente famiglia dei Rosenberg al paesaggio tranquillo delle zone umide di Blata, nella Boemia meridionale. La slanciata torre della chiesa dei Santi Pietro e Paolo domina la piazza storica, mentre l’antico castello ospita oggi la biblioteca comunale. Resti delle fortificazioni, chiese gotiche e case rinascimentali ricordano il periodo in cui la città era un importante presidio dei domini dei Rosenberg.",
    "support": "Esplora il castello dei Rosenberg, la piazza storica, le chiese e gli altri luoghi di Soběslav sulla mappa di Europe Explorer.",
    "cta": "Esplora Soběslav sulla mappa",
    "storyTitle": "Una città dei Rosenberg, un re prigioniero e le zone umide della Boemia meridionale",
    "story": "Soběslav sorge alla confluenza della Lužnice e del torrente Černovický, lungo antiche vie che collegavano la Boemia al confine austriaco. La prima menzione scritta indiretta risale al 1293; dalla fine del XIII secolo la città appartenne ai Rosenberg. Nel 1390 Enrico III di Rosenberg concesse a Soběslav un privilegio che autorizzava la costruzione di fortificazioni sul modello delle città regie. Nella seconda metà del XIV secolo fu edificato anche il castello con la torre circolare Hláska. Secondo la ricostruzione storica del comune, nel 1394 vi fu tenuto prigioniero il re Venceslao IV: la notizia deriva dal successivo archivista dei Rosenberg, Václav Březan. La piazza è dominata dalla chiesa dei Santi Pietro e Paolo, con la torre alta 68 metri e le volte tardogotiche; poco distante si conserva quasi intatta la chiesa gotica di San Vito. Le case rinascimentali Smrček e Rosenberg custodiscono storie di cittadini, dinastia e paesaggio di Blata. Restano tratti delle mura e del fossato medievali; il palazzo del castello restaurato ospita oggi la biblioteca comunale.",
    "factLabel": "Lo sapevi?",
    "fact": "La torre della chiesa dei Santi Pietro e Paolo raggiunge i 68 metri ed è uno dei simboli di Soběslav.",
    "imageAlt": "Chiesa dei Santi Pietro e Paolo in piazza della Repubblica a Soběslav",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Soběslav – Rosenbergstad met een gotisch kasteel en de Hláska-toren | Europe Explorer",
    "description": "Ontdek Soběslav met het Rosenbergkasteel, de Hláska-toren, de Sint-Petrus-en-Pauluskerk, de Sint-Vituskerk en renaissancehuizen.",
    "kicker": "Een Rosenbergstad aan de samenvloeiing van de Lužnice en de Černovický-beek",
    "lead": "Soběslav verbindt de geschiedenis van de machtige familie Rosenberg met het rustige landschap van de Zuid-Boheemse Blata. De slanke toren van de Sint-Petrus-en-Pauluskerk rijst boven het historische plein uit; in het voormalige kasteel is nu de stadsbibliotheek gevestigd. Overblijfselen van vestingwerken, gotische kerken en renaissancehuizen herinneren aan de tijd waarin de stad een belangrijk steunpunt van het Rosenbergse domein was.",
    "support": "Ontdek het Rosenbergkasteel, het historische plein, de kerken en andere plekken in Soběslav op de Europe Explorer-kaart.",
    "cta": "Ontdek Soběslav op de kaart",
    "storyTitle": "Een Rosenbergstad, een gevangengenomen koning en het Zuid-Boheemse Blata-landschap",
    "story": "Soběslav ligt waar de Lužnice en de Černovický-beek samenkomen, aan oude routes tussen Bohemen en het Oostenrijkse grensgebied. De eerste indirecte schriftelijke vermelding dateert uit 1293; vanaf het einde van de dertiende eeuw behoorde de plaats aan de Rosenbergs. In 1390 verleende Hendrik III van Rosenberg Soběslav een privilege om de stad naar het voorbeeld van koningssteden te versterken. In de tweede helft van de veertiende eeuw werd ook het kasteel met de ronde Hláska-toren gebouwd. Volgens de historische beschrijving van de gemeente werd koning Wenceslaus IV hier in 1394 gevangengehouden; dit verhaal is overgeleverd via de latere Rosenbergse archivaris Václav Březan. Het plein wordt beheerst door de Sint-Petrus-en-Pauluskerk met haar 68 meter hoge toren en laatgotische gewelven; vlakbij staat de opmerkelijk gaaf bewaarde gotische Sint-Vituskerk. De renaissancehuizen Smrček en Rosenberg vertellen over burgers, de dynastie en het Blata-landschap. Delen van de middeleeuwse muren en gracht zijn bewaard gebleven; het gerestaureerde kasteelpalais huisvest nu de stadsbibliotheek.",
    "factLabel": "Wist je dat?",
    "fact": "De toren van de Sint-Petrus-en-Pauluskerk is 68 meter hoog en bepaalt de herkenbare skyline van Soběslav.",
    "imageAlt": "Sint-Petrus-en-Pauluskerk aan het Plein van de Republiek in Soběslav",
    "back": "Terug naar Europe Explorer"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>\"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = region?.route ? SITE + '/' + lang + region.route : SITE + '/' + lang + '/places/czechia'
  const regionName = region?.localized_names?.[lang] || 'South Bohemia'
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
    { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Soběslav Monastery', 'Jarlochovo Soběslav'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-sobeslav')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="960"><meta property="og:image:height" content="1280">',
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
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER / DISCOVER</span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + (region?.route || '/places/czechia/south-bohemia') + '">' + escapeHtml(regionName) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + NAME + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>' + NAME + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="960" height="1280" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}