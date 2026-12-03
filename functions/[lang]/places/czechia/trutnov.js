import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/trutnov'
const CENTER = { lat: '50.5611078', lon: '15.9132431', zoom: '16' }
const REPRESENTATIVE = { lat: 50.5611078, lon: 15.9132431 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Pohled_na_Krakono%C5%A1ovo_n%C3%A1m%C4%9Bst%C3%AD_v_Trutnov%C4%9B%2C_2026.jpg?width=1280",
  "filePage": "https://commons.wikimedia.org/wiki/File:Pohled_na_Krakono%C5%A1ovo_n%C3%A1m%C4%9Bst%C3%AD_v_Trutnov%C4%9B%2C_2026.jpg",
  "author": "Ludmila Zellner Rotbauerová",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
}
const REGION = {
  "cs": "Východní Čechy",
  "de": "Ostböhmen",
  "en": "East Bohemia",
  "es": "Bohemia Oriental",
  "fr": "Bohême orientale",
  "it": "Boemia orientale",
  "nl": "Oost-Bohemen"
}
const COUNTRY = {
  cs: 'Česko', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Trutnov – město draka v podhůří Krkonoš | Europe Explorer",
    "description": "Objevte Trutnov: historické Krakonošovo náměstí s podloubím, Starou radnici s dračí legendou, kostel Narození Panny Marie i příběhy města na Úpě.",
    "kicker": "Město draka pod branami Krkonoš",
    "lead": "Trutnov vyrůstá v údolí Úpy na úpatí Krkonoš. Jeho historické srdce tvoří Krakonošovo náměstí s podloubím, starou radnicí a příběhem draka, který se stal symbolem města.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum Trutnova i místa, odkud se otevírá cesta do Krkonoš a Podkrkonoší.",
    "cta": "Prozkoumat Trutnov na mapě",
    "storyTitle": "Město, kde se středověké ulice setkávají s dračí legendou",
    "story": "Trutnov se rozvíjel v údolí Úpy na cestě do horského pohraničí. První písemná zmínka o zdejším sídle pochází z roku 1260; na počátku 14. století se ustálilo jméno Trutnov. Město se později stalo věnným městem českých královen a jeho pravidelné historické jádro dodnes připomíná středověké založení. Krakonošovo náměstí vzniklo ve 13. století a zachovalo si protáhlý půdorys i síť ulic, které míří k někdejším městským branám. Podloubí po obvodu náměstí poskytuje úkryt před deštěm a patří k nejvýraznějším prvkům zdejšího centra. Stará radnice má kořeny v 16. století; po požáru roku 1861 získala novogotickou podobu. Její věž je spojena s pověstí o drakovi, který se stal symbolem Trutnova. Historické centrum bylo roku 1990 prohlášeno městskou památkovou zónou. K jeho dominantám patří také kostel Narození Panny Marie a bývalý hradní areál. Trutnov přitom není jen kulisou minulosti: údolí Úpy a blízkost Krkonoš z něj dělají přirozené místo, kde se městské objevování snadno propojí s výpravou do hor.",
    "factLabel": "Věděli jste?",
    "fact": "První písemná zmínka o Trutnově pochází z roku 1260. Historické centrum získalo status městské památkové zóny v roce 1990.",
    "imageAlt": "Krakonošovo náměstí v Trutnově s historickými domy a Starou radnicí",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Trutnov – die Drachenstadt am Fuß des Riesengebirges | Europe Explorer",
    "description": "Entdecken Sie Trutnov mit dem Krakonoš-Platz, seinen Arkaden, dem Alten Rathaus und der Drachensage sowie der Marienkirche im historischen Zentrum.",
    "kicker": "Die Drachenstadt vor den Toren des Riesengebirges",
    "lead": "Trutnov liegt im Tal der Úpa am Fuß des Riesengebirges. Das historische Herz der Stadt ist der Krakonoš-Platz mit Arkaden, dem Alten Rathaus und einer Drachensage, die zum Wahrzeichen der Stadt wurde.",
    "support": "Auf der Europe-Explorer-Karte erkunden Sie die historische Altstadt von Trutnov und die Ausgangspunkte in das Riesengebirge und sein Vorland.",
    "cta": "Trutnov auf der Karte entdecken",
    "storyTitle": "Eine Stadt, in der mittelalterliche Gassen auf eine Drachensage treffen",
    "story": "Trutnov entwickelte sich im Tal der Úpa an einer Route in das bergige Grenzland. Die erste schriftliche Erwähnung der Siedlung stammt aus dem Jahr 1260; spätestens zu Beginn des 14. Jahrhunderts setzte sich der Name Trutnov durch. Später gehörte die Stadt zu den böhmischen Krongut- und Witwenstädten der Königinnen. Ihr regelmäßiger historischer Grundriss erinnert bis heute an die mittelalterliche Stadtanlage. Der Krakonoš-Platz entstand im 13. Jahrhundert. Seine langgestreckte Form und das Straßennetz, das zu den einstigen Stadttoren führte, sind noch gut erkennbar. Die Arkadengänge rund um den Platz gehören zu den charakteristischen Merkmalen des Zentrums und bieten auch bei Regen Schutz. Das Alte Rathaus geht auf das 16. Jahrhundert zurück; nach dem großen Brand von 1861 wurde es im neugotischen Stil wiederaufgebaut. Sein Turm ist mit der Drachensage verbunden, die zum Symbol der Stadt wurde. Seit 1990 steht das historische Zentrum unter Denkmalschutz als städtisches Denkmalgebiet. Zu seinen markanten Bauwerken zählen außerdem die Mariä-Geburt-Kirche und der Bereich der ehemaligen Burg. Trutnov ist zugleich ein lebendiger Ausgangspunkt für Ausflüge: Das Tal der Úpa und die Nähe zum Riesengebirge verbinden den historischen Stadtrundgang mit der Landschaft der Berge.",
    "factLabel": "Schon gewusst?",
    "fact": "Die erste schriftliche Erwähnung von Trutnov stammt aus dem Jahr 1260. Seit 1990 ist die historische Innenstadt ein städtisches Denkmalgebiet.",
    "imageAlt": "Der Krakonoš-Platz in Trutnov mit historischen Häusern und dem Alten Rathaus",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Trutnov – the dragon town at the foot of the Giant Mountains | Europe Explorer",
    "description": "Discover Trutnov: Krakonoš Square and its arcades, the Old Town Hall and dragon legend, the Church of the Nativity of the Virgin Mary and the Úpa valley.",
    "kicker": "The dragon town on the doorstep of the Giant Mountains",
    "lead": "Trutnov stands in the Úpa valley beneath the Giant Mountains. Its historic heart is Krakonoš Square, lined with arcades and centred on the Old Town Hall and the dragon legend that became the town’s symbol.",
    "support": "Explore Trutnov’s historic centre and gateways to the Giant Mountains and their foothills on the Europe Explorer map.",
    "cta": "Explore Trutnov on the map",
    "storyTitle": "A medieval town shaped by a story of a dragon",
    "story": "Trutnov grew in the valley of the Úpa along a route into the mountainous borderlands. The settlement was first recorded in writing in 1260, and the name Trutnov was established by the beginning of the 14th century. The town later became one of the dowry towns associated with the queens of Bohemia. Its regular historic layout still reflects its medieval origins. Krakonoš Square was founded in the 13th century, and its elongated shape and streets leading towards the former town gates remain clearly visible. Arcades surround the square and are among the most distinctive features of the centre, offering shelter in wet weather. The Old Town Hall dates back to the 16th century; after a major fire in 1861, it was rebuilt in a Neo-Gothic style. Its tower is linked to the legend of a dragon, now a symbol of Trutnov. In 1990, the historic centre was declared an urban heritage zone. Other landmarks include the Church of the Nativity of the Virgin Mary and the site of the former castle. Trutnov is more than a preserved historic setting: the Úpa valley and the nearby Giant Mountains make it a natural starting point for journeys from the town’s streets into the surrounding landscape.",
    "factLabel": "Did you know?",
    "fact": "Trutnov was first mentioned in writing in 1260. Its historic centre became an urban heritage zone in 1990.",
    "imageAlt": "Krakonoš Square in Trutnov with historic buildings and the Old Town Hall",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Trutnov – la ciudad del dragón a los pies de los Montes Gigantes | Europe Explorer",
    "description": "Descubre Trutnov: la plaza Krakonoš con sus soportales, el antiguo ayuntamiento y la leyenda del dragón, la iglesia de la Natividad y el valle del Úpa.",
    "kicker": "La ciudad del dragón a las puertas de los Montes Gigantes",
    "lead": "Trutnov se encuentra en el valle del Úpa, al pie de los Montes Gigantes. Su corazón histórico es la plaza Krakonoš, con soportales, el antiguo ayuntamiento y la leyenda del dragón que se convirtió en símbolo de la ciudad.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico de Trutnov y las rutas de acceso a los Montes Gigantes y sus estribaciones.",
    "cta": "Explorar Trutnov en el mapa",
    "storyTitle": "Una ciudad medieval unida a la leyenda de un dragón",
    "story": "Trutnov creció en el valle del río Úpa, junto a una ruta que conducía hacia las montañas fronterizas. La primera mención escrita del asentamiento data de 1260 y el nombre Trutnov quedó establecido a comienzos del siglo XIV. Más tarde, la ciudad formó parte de las localidades vinculadas al patrimonio de las reinas de Bohemia. Su trazado histórico regular todavía conserva la huella de su origen medieval. La plaza Krakonoš se fundó en el siglo XIII y mantiene su forma alargada, así como las calles que conducían a las antiguas puertas de la ciudad. Los soportales que rodean la plaza son uno de los rasgos más característicos del centro y ofrecen cobijo cuando llueve. El antiguo ayuntamiento tiene sus orígenes en el siglo XVI; después del gran incendio de 1861 fue reconstruido en estilo neogótico. Su torre está ligada a la leyenda del dragón, hoy símbolo de Trutnov. En 1990, el centro histórico fue declarado zona de conservación urbana. Entre sus edificios destacados se encuentran también la iglesia de la Natividad de la Virgen María y el antiguo recinto del castillo. La ciudad combina este patrimonio con un entorno natural cercano: el valle del Úpa y la proximidad de los Montes Gigantes convierten Trutnov en un punto de partida natural hacia las montañas.",
    "factLabel": "¿Sabías que…?",
    "fact": "La primera mención escrita de Trutnov data de 1260. Su centro histórico fue declarado zona de conservación urbana en 1990.",
    "imageAlt": "La plaza Krakonoš de Trutnov con edificios históricos y el antiguo ayuntamiento",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Trutnov – la ville du dragon au pied des monts des Géants | Europe Explorer",
    "description": "Découvrez Trutnov : la place Krakonoš et ses arcades, l’ancien hôtel de ville et la légende du dragon, l’église de la Nativité et la vallée de l’Úpa.",
    "kicker": "La ville du dragon aux portes des monts des Géants",
    "lead": "Trutnov s’étend dans la vallée de l’Úpa, au pied des monts des Géants. Son cœur historique est la place Krakonoš, bordée d’arcades et dominée par l’ancien hôtel de ville et la légende du dragon devenue symbole de la ville.",
    "support": "La carte Europe Explorer vous permet d’explorer le centre historique de Trutnov et les accès aux monts des Géants et à leurs contreforts.",
    "cta": "Explorer Trutnov sur la carte",
    "storyTitle": "Une ville médiévale marquée par la légende d’un dragon",
    "story": "Trutnov s’est développée dans la vallée de l’Úpa, sur une route menant vers les régions montagneuses de la frontière. La première mention écrite du lieu date de 1260 et le nom de Trutnov s’est imposé au début du XIVe siècle. La ville devint ensuite l’une des cités liées au douaire des reines de Bohême. Son plan régulier conserve encore la trace de ses origines médiévales. Fondée au XIIIe siècle, la place Krakonoš a gardé sa forme allongée et les rues qui rejoignaient autrefois les portes de la ville. Les arcades qui entourent la place comptent parmi les éléments les plus caractéristiques du centre et offrent un abri lorsqu’il pleut. L’ancien hôtel de ville remonte au XVIe siècle ; après le grand incendie de 1861, il fut reconstruit dans un style néogothique. Sa tour est associée à la légende du dragon, devenu le symbole de Trutnov. En 1990, le centre historique a été classé zone de conservation urbaine. Parmi ses monuments figurent également l’église de la Nativité de la Vierge Marie et le site de l’ancien château. Trutnov associe ce patrimoine à un environnement naturel proche : la vallée de l’Úpa et la proximité des monts des Géants en font un point de départ naturel vers les montagnes.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La première mention écrite de Trutnov date de 1260. Son centre historique est classé zone de conservation urbaine depuis 1990.",
    "imageAlt": "La place Krakonoš à Trutnov avec ses bâtiments historiques et l’ancien hôtel de ville",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Trutnov – la città del drago ai piedi dei Monti dei Giganti | Europe Explorer",
    "description": "Scopri Trutnov: piazza Krakonoš con i suoi portici, il Municipio Vecchio e la leggenda del drago, la chiesa della Natività e la valle dell’Úpa.",
    "kicker": "La città del drago alle porte dei Monti dei Giganti",
    "lead": "Trutnov sorge nella valle dell’Úpa, ai piedi dei Monti dei Giganti. Il suo cuore storico è piazza Krakonoš, circondata da portici e dominata dal Municipio Vecchio e dalla leggenda del drago, diventata simbolo della città.",
    "support": "Sulla mappa di Europe Explorer puoi esplorare il centro storico di Trutnov e gli accessi ai Monti dei Giganti e alle loro pendici.",
    "cta": "Esplora Trutnov sulla mappa",
    "storyTitle": "Una città medievale legata alla leggenda di un drago",
    "story": "Trutnov si sviluppò nella valle del fiume Úpa, lungo una via che conduceva verso le montagne di confine. La prima menzione scritta dell’insediamento risale al 1260 e il nome Trutnov si affermò all’inizio del XIV secolo. In seguito la città entrò tra i centri legati alla dote delle regine di Boemia. Il suo regolare impianto storico conserva ancora la traccia delle origini medievali. Piazza Krakonoš nacque nel XIII secolo e mantiene la sua forma allungata e le strade che un tempo conducevano alle porte cittadine. I portici che circondano la piazza sono uno degli elementi più caratteristici del centro e offrono riparo dalla pioggia. Il Municipio Vecchio risale alle origini del XVI secolo; dopo il grande incendio del 1861 fu ricostruito in stile neogotico. La sua torre è legata alla leggenda del drago, divenuto simbolo di Trutnov. Nel 1990 il centro storico è stato dichiarato zona di conservazione urbana. Tra gli edifici più importanti figurano anche la chiesa della Natività della Vergine Maria e l’area dell’antico castello. Trutnov unisce questo patrimonio a un paesaggio vicino: la valle dell’Úpa e la prossimità dei Monti dei Giganti ne fanno un naturale punto di partenza verso la montagna.",
    "factLabel": "Lo sapevi?",
    "fact": "La prima menzione scritta di Trutnov risale al 1260. Il centro storico è zona di conservazione urbana dal 1990.",
    "imageAlt": "Piazza Krakonoš a Trutnov con edifici storici e il Municipio Vecchio",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Trutnov – de drakenstad aan de voet van het Reuzengebergte | Europe Explorer",
    "description": "Ontdek Trutnov: het Krakonošplein met arcaden, het oude stadhuis en de drakenlegende, de Geboortekerk en het dal van de Úpa.",
    "kicker": "De drakenstad aan de poort van het Reuzengebergte",
    "lead": "Trutnov ligt in het dal van de Úpa, aan de voet van het Reuzengebergte. Het historische hart is het Krakonošplein met arcaden, het oude stadhuis en de drakenlegende die het symbool van de stad werd.",
    "support": "Ontdek op de Europe Explorer-kaart het historische centrum van Trutnov en de toegangen tot het Reuzengebergte en de uitlopers ervan.",
    "cta": "Ontdek Trutnov op de kaart",
    "storyTitle": "Een middeleeuwse stad met een verhaal over een draak",
    "story": "Trutnov ontwikkelde zich in het dal van de Úpa, langs een route naar het bergachtige grensgebied. De eerste schriftelijke vermelding van de nederzetting dateert uit 1260; aan het begin van de 14e eeuw raakte de naam Trutnov ingeburgerd. Later werd de stad een van de plaatsen die verbonden waren met het weduwengoed van de Boheemse koninginnen. De regelmatige historische plattegrond laat de middeleeuwse oorsprong nog altijd zien. Het Krakonošplein ontstond in de 13e eeuw en behield zijn langgerekte vorm en de straten die naar de voormalige stadspoorten liepen. De arcaden rond het plein zijn een van de opvallendste kenmerken van het centrum en bieden beschutting bij regen. Het oude stadhuis gaat terug tot de 16e eeuw; na de grote brand van 1861 werd het in neogotische stijl herbouwd. De toren is verbonden met de drakenlegende, die uitgroeide tot het symbool van Trutnov. In 1990 werd het historische centrum aangewezen als beschermd stadsgebied. Andere herkenningspunten zijn de Geboortekerk van de Maagd Maria en het terrein van het voormalige kasteel. Trutnov verbindt dit erfgoed met een bijzonder landschap: het dal van de Úpa en de nabijheid van het Reuzengebergte maken de stad tot een natuurlijk vertrekpunt voor tochten in de bergen.",
    "factLabel": "Wist je dat?",
    "fact": "Trutnov werd voor het eerst schriftelijk vermeld in 1260. Het historische centrum is sinds 1990 een beschermd stadsgebied.",
    "imageAlt": "Het Krakonošplein in Trutnov met historische huizen en het oude stadhuis",
    "back": "Terug naar Europe Explorer"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view:'map', country:'CZ', lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang })
  return '/?' + params.toString()
}
export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status:404, headers:{'content-type':'text/plain; charset=utf-8'} })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const region = regionRegistry.regions.find(item => item.id === 'cz-north-bohemia')
  const regionIsLinkable = region && region.record_status === 'active' && ['source_implemented','published'].includes(region.publication_status) && region.source_file && region.route && region.supported_languages.includes(lang)
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type':'ListItem', position:1, name:COUNTRY[lang], item:SITE + '/' + lang + '/places/czechia' },
    ...(regionIsLinkable ? [{ '@type':'ListItem', position:2, name:REGION[lang], item:SITE + '/' + lang + region.route }] : []),
    { '@type':'ListItem', position:regionIsLinkable ? 3 : 2, name:'Trutnov', item:canonical }
  ]
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Trutnov', alternateName:['Turnau'], containedInPlace:{ '@type':'AdministrativeArea', name:'Královéhradecký kraj, Czechia' }, description:t.description, url:canonical, geo:{ '@type':'GeoCoordinates', latitude:REPRESENTATIVE.lat, longitude:REPRESENTATIVE.lon } },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:breadcrumbItems }
  ]
  const html = '<!doctype html>\n<html lang="' + lang + '">\n<head>\n' +
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n' +
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">\n' +
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates + '\n' +
    '<meta name="robots" content="index,follow,max-image-preview:large">\n' +
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">\n' +
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">\n' +
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g,'\\u003c') + '</script>\n' +
    '<style>\n' +
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);\n' +
    ':root{font-family:"DM Sans",sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}\n' +
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px "DM Mono",monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n' +
    '.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}\n' +
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n' +
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n' +
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px "DM Mono",monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n' +
    '</style>\n</head>\n<body><div class="shell">\n' +
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>\n' +
    '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span>' +
    (regionIsLinkable ? '<a href="/' + lang + region.route + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span>' : '') +
    '<span aria-current="page">Trutnov</span></nav>\n' +
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>Trutnov</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>\n' +
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="720" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>\n' +
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section></main>\n' +
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>\n' +
    '</div></body></html>'
  return new Response(html, { headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'} })
}
