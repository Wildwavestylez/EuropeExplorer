import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/ricany'
const NAME = 'Říčany'
const CENTER = { lat: '49.99184', lon: '14.65559', zoom: '16' }
const DESTINATION = { lat: 49.99184, lon: 14.65559 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ricany_ruiny_hradu_od_jv.jpg?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:Ricany_ruiny_hradu_od_jv.jpg',
  author: 'Lukáš Kalista',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-central-bohemia')
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Říčany – středověký hrad, kostel sv. Petra a Pavla a příběh města | Europe Explorer",
    "description": "Objevte Říčany: zříceninu raně gotického hradu, historické Masarykovo náměstí, kostel sv. Petra a Pavla i cestu města od středověku k železnici.",
    "kicker": "Město, nad kterým stále bdí zřícenina středověkého hradu",
    "lead": "Kousek od Prahy se nad historickým centrem Říčan zvedají zbytky raně gotického hradu. Jeho zdi připomínají pány z Říčan, husitské války i dobu, kdy se z hradního kamene stavěly městské domy.",
    "support": "Prozkoumejte hrad, Masarykovo náměstí i další místa v okolí na mapě Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Hrad, jehož kámen dal vyrůst městu",
    "story": "Říčany se zrodily na nízkém návrší nad Říčanským potokem, na cestě z Prahy směrem k Sázavě a Kouřimi. Ve druhé polovině 13. století tu pravděpodobně Ondřej ze Všechrom, významný služebník Přemysla Otakara II., nechal vybudovat raně gotický hrad; kolem něj vznikalo městečko s kostelem sv. Petra a Pavla. První bezpečná písemná zmínka o Říčanech pochází z roku 1289. Hrad roku 1420 dobyli husité a později se změnil v lom na kámen, z něhož se stavěly domy v okolí. Městská práva, znak a právo pořádat trhy potvrdil císař Maxmilián II. roku 1575. Třicetiletá válka přinesla městu požár a hluboký úpadek. Nový rozmach přinesla až železnice Praha–Benešov, budovaná od roku 1869: přiblížila Říčany Praze a proměnila je v oblíbené výletní i obytné místo.",
    "factLabel": "Věděli jste?",
    "fact": "V roce 1575 potvrdil císař Maxmilián II. Říčanům městská privilegia, udělil jim znak a právo pořádat výroční trhy.",
    "imageAlt": "Rozsáhlé zříceniny říčanského hradu, raně gotického sídla ze 13. století",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Říčany – mittelalterliche Burg und Geschichte einer Stadt bei Prag | Europe Explorer",
    "description": "Entdecken Sie Říčany mit den Ruinen der frühgotischen Burg, dem Masaryk-Platz und der Peter-und-Paul-Kirche.",
    "kicker": "Eine Stadt, über der die Ruine einer mittelalterlichen Burg wacht",
    "lead": "Unweit von Prag erheben sich über dem historischen Zentrum von Říčany die Reste einer frühgotischen Burg. Ihre Mauern erzählen von den Herren von Říčany, den Hussitenkriegen und einer Zeit, in der Burgsteine zu Häusern wurden.",
    "support": "Entdecken Sie die Burg, den Masaryk-Platz und weitere Orte der Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Eine Burg, deren Steine die Stadt prägten",
    "story": "Říčany entstanden an einem alten Weg von Prag nach Sázava und Kouřim. In der zweiten Hälfte des 13. Jahrhunderts ließ Ondřej von Všechromy, ein Diener König Přemysl Otakars II., hier wahrscheinlich eine frühgotische Burg errichten. Zu ihren Füßen wuchsen ein Städtchen und die Peter-und-Paul-Kirche. Die erste sichere schriftliche Erwähnung stammt aus dem Jahr 1289. 1420 eroberten die Hussiten die Burg; später wurde ihr Mauerwerk als Baumaterial abgetragen. Kaiser Maximilian II. bestätigte 1575 die Stadtrechte, das Wappen und das Marktrecht. Der Dreißigjährige Krieg brachte einen verheerenden Brand. Erst die ab 1869 gebaute Eisenbahn von Prag nach Benešov leitete einen neuen Aufschwung ein: Sie rückte Říčany näher an Prag und machte den Ort zu einem beliebten Ausflugsziel und Wohnort.",
    "factLabel": "Schon gewusst?",
    "fact": "1575 bestätigte Kaiser Maximilian II. die Stadtrechte von Říčany, verlieh der Stadt ihr Wappen und das Recht, Jahrmärkte abzuhalten.",
    "imageAlt": "Die weitläufigen Ruinen der frühgotischen Burg Říčany aus dem 13. Jahrhundert",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Říčany – medieval castle ruins and the story of a town near Prague | Europe Explorer",
    "description": "Discover Říčany, its early Gothic castle ruins, Masaryk Square and the Church of St Peter and Paul.",
    "kicker": "A town still watched over by the remains of a medieval castle",
    "lead": "Just beyond Prague, the remains of an early Gothic castle rise above Říčany’s historic centre. Its walls recall the Lords of Říčany, the Hussite wars and the time when castle stone was reused to build the town.",
    "support": "Explore the castle, Masaryk Square and other nearby places on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "A castle whose stones helped build the town",
    "story": "Říčany grew beside an old route from Prague towards Sázava and Kouřim. In the second half of the thirteenth century, Ondřej of Všechromy, a servant of King Ottokar II, had an early Gothic castle built here. A settlement and the Church of St Peter and Paul grew below it. The first secure written reference dates from 1289. Hussite forces captured the castle in 1420; later, its masonry was reused as building stone. In 1575 Emperor Maximilian II confirmed the town’s privileges, coat of arms and right to hold markets. The Thirty Years’ War brought a devastating fire and a long decline. A new chapter began with the railway from Prague to Benešov, built from 1869. It brought Říčany closer to the capital and helped make it a popular place for recreation and suburban living.",
    "factLabel": "Did you know?",
    "fact": "In 1575 Emperor Maximilian II confirmed Říčany’s town privileges, granted its coat of arms and authorised the holding of annual markets.",
    "imageAlt": "The extensive ruins of Říčany Castle, an early Gothic stronghold dating from the thirteenth century",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Říčany – ruinas de un castillo medieval y una ciudad cerca de Praga | Europe Explorer",
    "description": "Descubre Říčany, las ruinas de su castillo gótico temprano, la plaza Masaryk y la iglesia de San Pedro y San Pablo.",
    "kicker": "Una ciudad dominada por los restos de un castillo medieval",
    "lead": "A poca distancia de Praga, los restos de un castillo gótico temprano se alzan sobre el centro histórico de Říčany. Sus muros evocan a los señores de Říčany, las guerras husitas y la época en que sus piedras se reutilizaron en las casas de la ciudad.",
    "support": "Explora el castillo, la plaza Masaryk y otros lugares cercanos en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Un castillo cuyas piedras construyeron la ciudad",
    "story": "Říčany nació junto a una antigua ruta de Praga hacia Sázava y Kouřim. En la segunda mitad del siglo XIII, probablemente Ondřej de Všechromy, servidor del rey Přemysl Otakar II, mandó construir aquí un castillo gótico temprano. A sus pies surgieron una población y la iglesia de San Pedro y San Pablo. La primera mención escrita data de 1289. En 1420 los husitas conquistaron el castillo; después, sus piedras se reutilizaron para construir casas. En 1575, el emperador Maximiliano II confirmó los privilegios municipales, el escudo y el derecho a celebrar mercados. La guerra de los Treinta Años trajo un incendio devastador. La recuperación llegó con el ferrocarril de Praga a Benešov, construido desde 1869: acercó Říčany a la capital y la convirtió en destino de excursión y lugar residencial.",
    "factLabel": "¿Sabías que…?",
    "fact": "En 1575, el emperador Maximiliano II confirmó los privilegios municipales de Říčany, le concedió su escudo y autorizó la celebración de mercados anuales.",
    "imageAlt": "Las extensas ruinas del castillo de Říčany, fortaleza gótica temprana del siglo XIII",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Říčany – château médiéval en ruines et ville proche de Prague | Europe Explorer",
    "description": "Découvrez Říčany, les vestiges de son château gothique primitif, la place Masaryk et l’église Saints-Pierre-et-Paul.",
    "kicker": "Une ville dominée par les vestiges d’un château médiéval",
    "lead": "À proximité de Prague, les vestiges d’un château gothique primitif dominent le centre historique de Říčany. Ses murs évoquent les seigneurs de Říčany, les guerres hussites et l’époque où les pierres du château servaient à bâtir les maisons de la ville.",
    "support": "Explorez le château, la place Masaryk et les environs sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Un château dont les pierres ont bâti la ville",
    "story": "Říčany s’est développée le long d’un ancien itinéraire reliant Prague à Sázava et Kouřim. Dans la seconde moitié du XIIIe siècle, Ondřej de Všechromy, au service du roi Přemysl Otakar II, fit construire ici un château gothique primitif. Un bourg et l’église Saints-Pierre-et-Paul se développèrent à ses pieds. La première mention écrite certaine date de 1289. En 1420, les hussites prirent le château ; ses pierres furent ensuite récupérées pour construire des maisons. En 1575, l’empereur Maximilien II confirma ses privilèges et ses armoiries. La guerre de Trente Ans provoqua un incendie dévastateur. Le chemin de fer Prague–Benešov, construit à partir de 1869, ouvrit une nouvelle période : il rapprocha Říčany de la capitale et en fit un lieu apprécié pour les excursions et l’habitat.",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 1575, l’empereur Maximilien II confirma les privilèges urbains de Říčany, lui accorda ses armoiries et le droit d’organiser des marchés annuels.",
    "imageAlt": "Les vastes ruines du château de Říčany, forteresse gothique primitive du XIIIe siècle",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Říčany – rovine del castello medievale e storia di una città vicino a Praga | Europe Explorer",
    "description": "Scopri Říčany, le rovine del castello protogotico, piazza Masaryk e la chiesa dei Santi Pietro e Paolo.",
    "kicker": "Una città ancora dominata dai resti di un castello medievale",
    "lead": "Poco fuori Praga, i resti di un castello protogotico si ergono sopra il centro storico di Říčany. Le sue mura ricordano i signori di Říčany, le guerre hussite e il tempo in cui le pietre del castello furono riutilizzate per costruire le case della città.",
    "support": "Esplora il castello, piazza Masaryk e i luoghi vicini sulla mappa di Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Un castello le cui pietre hanno costruito la città",
    "story": "Říčany sorse lungo un’antica via da Praga verso Sázava e Kouřim. Nella seconda metà del XIII secolo Ondřej di Všechromy, al servizio del re Přemysl Otakar II, fece probabilmente costruire qui un castello protogotico. Ai suoi piedi nacquero un piccolo centro e la chiesa dei Santi Pietro e Paolo. La prima menzione scritta certa risale al 1289. Nel 1420 il castello fu conquistato dagli hussiti; in seguito le sue pietre vennero riutilizzate per le case della città. Nel 1575 l’imperatore Massimiliano II confermò i privilegi municipali, lo stemma e il diritto di tenere mercati. La guerra dei Trent’anni portò un incendio devastante e un lungo declino. La ferrovia da Praga a Benešov, costruita dal 1869, avvicinò Říčany alla capitale e ne fece una meta di gite e un luogo residenziale.",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1575 l’imperatore Massimiliano II confermò i privilegi municipali di Říčany, concesse lo stemma e il diritto di organizzare mercati annuali.",
    "imageAlt": "Le ampie rovine del castello di Říčany, fortezza protogotica del XIII secolo",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Říčany – middeleeuwse kasteelruïne en de geschiedenis van een stad bij Praag | Europe Explorer",
    "description": "Ontdek Říčany met de vroeggotische kasteelruïne, het Masarykplein en de Sint-Petrus-en-Pauluskerk.",
    "kicker": "Een stad waar de resten van een middeleeuws kasteel bovenuit steken",
    "lead": "Vlak bij Praag rijzen de resten van een vroeggotisch kasteel boven het historische centrum van Říčany uit. De muren herinneren aan de heren van Říčany, de Hussietenoorlogen en de tijd waarin kasteelstenen werden hergebruikt voor huizen in de stad.",
    "support": "Ontdek het kasteel, het Masarykplein en andere plekken in de omgeving op de kaart van Europe Explorer.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Een kasteel waarvan de stenen de stad vormden",
    "story": "Říčany ontstond langs een oude route van Praag richting Sázava en Kouřim. In de tweede helft van de dertiende eeuw liet Ondřej van Všechromy, een dienaar van koning Přemysl Otakar II, hier waarschijnlijk een vroeggotisch kasteel bouwen. Aan de voet groeiden een nederzetting en de Sint-Petrus-en-Pauluskerk. De eerste zekere schriftelijke vermelding dateert uit 1289. In 1420 veroverden de Hussieten het kasteel; later werden de stenen hergebruikt voor huizen. In 1575 bevestigde keizer Maximiliaan II de stadsrechten, het stadswapen en het marktrecht. De Dertigjarige Oorlog bracht een verwoestende brand en verval. De spoorlijn van Praag naar Benešov, aangelegd vanaf 1869, luidde een nieuw tijdperk in: Říčany kwam dichter bij de hoofdstad en werd een geliefde bestemming voor uitstapjes en wonen.",
    "factLabel": "Wist je dat?",
    "fact": "In 1575 bevestigde keizer Maximiliaan II de stadsrechten van Říčany, verleende hij het stadswapen en gaf hij toestemming voor jaarmarkten.",
    "imageAlt": "De uitgestrekte ruïnes van kasteel Říčany, een vroeggotische vesting uit de dertiende eeuw",
    "back": "Terug naar Europe Explorer"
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
  const regionName = region?.localized_names?.[lang] || 'Central Bohemia'
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
    { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Říčany u Prahy', 'Ricany'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-ricany')
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="1800"><meta property="og:image:height" content="716">',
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
    '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + (region?.route || '/places/czechia/central-bohemia') + '">' + escapeHtml(regionName) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + NAME + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>' + NAME + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="3815" height="1518" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml, '</main>', '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
