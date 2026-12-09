import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/mnichovo-hradiste'
const NAME = 'Mnichovo Hradiště'
const CENTER = { lat: '50.5272056', lon: '14.9713361', zoom: '16' }
const DESTINATION = { lat: 50.5272056, lon: 14.9713361 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Z%C3%A1mek_Mnichovo_Hradi%C5%A1t%C4%9B_%284%29.jpg?width=1600',
  filePage: 'https://commons.wikimedia.org/wiki/File:Z%C3%A1mek_Mnichovo_Hradi%C5%A1t%C4%9B_%284%29.jpg',
  author: 'Vlach Pavel',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-central-bohemia')
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Mnichovo Hradiště – barokní zámek a valdštejnský příběh Českého ráje | Europe Explorer",
    "description": "Objevte Mnichovo Hradiště, město s barokním zámkem Valdštejnů, kapucínským klášterem, hrobkou Albrechta z Valdštejna a příběhem setkání panovníků roku 1833.",
    "kicker": "Valdštejnské sídlo na prahu Českého ráje",
    "lead": "Mnichovo Hradiště spojuje středověké městečko s mimořádným zámeckým areálem, kde se psaly dějiny evropské diplomacie. Barokní zámek, kapucínský klášter a hrobka Albrechta z Valdštejna dávají městu nečekaně velkolepý charakter.",
    "support": "Na mapě Europe Exploreru můžete objevovat zámecký areál, historické centrum i další místa na prahu Českého ráje.",
    "cta": "Prozkoumat Mnichovo Hradiště na mapě",
    "storyTitle": "Město, kde se potkali tři evropští panovníci",
    "story": "Mnichovo Hradiště souvisí s cisterciáckým klášterem v Hradišti nad Jizerou, založeným kolem roku 1145. Městečko vzniklo ve 13. století; první písemná zmínka pochází z roku 1279. Roku 1420 je vypálilo husitské vojsko a klášter už obnoven nebyl. Roku 1606 zde Václav Budovec z Budova vystavěl renesanční zámek. Po jeho popravě roku 1621 přešel na Albrechta z Valdštejna a rod jej vlastnil až do roku 1945. Kolem roku 1700 získal zámek barokní podobu. Vedle vznikl kapucínský klášter s kostelem sv. Tří králů; v kapli sv. Anny je pohřben Valdštejn. Roku 1833 se zde sešli rakouský císař František I., ruský car Mikuláš I. a pruský korunní princ Fridrich Vilém. Zámecké divadlo pro tuto návštěvu se dochovalo dodnes.",
    "factLabel": "Věděli jste?",
    "fact": "Zámecké divadlo bylo slavnostně otevřeno při setkání panovníků Svaté aliance v roce 1833. Dochovalo se včetně historického jevištního vybavení.",
    "imageAlt": "Jihovýchodní křídlo barokního zámku Mnichovo Hradiště se sochou Václava Budovce z Budova",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Mnichovo Hradiště – Barockschloss und Geschichte der Wallensteins | Europe Explorer",
    "description": "Entdecken Sie Mnichovo Hradiště mit dem Barockschloss der Wallensteins, dem Kapuzinerkloster, Wallensteins Grabkapelle und dem Fürstentreffen von 1833.",
    "kicker": "Ein Wallenstein-Schloss am Tor zum Böhmischen Paradies",
    "lead": "Mnichovo Hradiště verbindet eine mittelalterliche Kleinstadt mit einer außergewöhnlichen Schlossanlage, in der europäische Diplomatiegeschichte geschrieben wurde. Barockschloss, Kapuzinerkloster und Wallensteins Grabstätte prägen den Ort.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Schlossanlage, die historische Stadt und weitere Orte am Rand des Böhmischen Paradieses.",
    "cta": "Mnichovo Hradiště auf der Karte entdecken",
    "storyTitle": "Eine Stadt als Schauplatz europäischer Diplomatie",
    "story": "Die Stadt entstand beim um 1145 gegründeten Zisterzienserkloster Hradiště nad Jizerou; 1279 wurde sie erstmals erwähnt. 1420 brannten Hussiten den Ort nieder, das Kloster wurde nie wieder aufgebaut. 1606 ließ Václav Budovec von Budov ein Renaissance-Schloss errichten. Nach seiner Hinrichtung 1621 kam es an Albrecht von Wallenstein; seine Familie besaß es bis 1945. Um 1700 wurde das Schloss barock umgestaltet. Daneben entstanden Kapuzinerkloster und Kirche der Heiligen Drei Könige; in der St.-Anna-Kapelle liegt Wallenstein begraben. 1833 trafen hier Kaiser Franz I., Zar Nikolaus I. und der preußische Kronprinz Friedrich Wilhelm zusammen. Das für den Anlass hergerichtete Schlosstheater ist erhalten.",
    "factLabel": "Schon gewusst?",
    "fact": "Das historische Schlosstheater wurde anlässlich des Fürstentreffens von 1833 eröffnet und ist mit seiner erhaltenen Bühnentechnik eine besondere Rarität.",
    "imageAlt": "Der Südostflügel des Barockschlosses Mnichovo Hradiště mit dem Denkmal für Václav Budovec von Budov",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Mnichovo Hradiště – a Baroque chateau and the legacy of Wallenstein | Europe Explorer",
    "description": "Explore Mnichovo Hradiště, home to the Baroque Wallenstein chateau, a Capuchin monastery, Albrecht von Wallenstein’s tomb and a remarkable royal gathering in 1833.",
    "kicker": "A Wallenstein residence on the edge of Bohemian Paradise",
    "lead": "Mnichovo Hradiště pairs a medieval town with an exceptional chateau complex where European diplomacy once took centre stage. Its Baroque residence, Capuchin monastery and Wallenstein tomb give the town a surprisingly grand character.",
    "support": "Explore the chateau grounds, historic town centre and other places on the edge of Bohemian Paradise on the Europe Explorer map.",
    "cta": "Explore Mnichovo Hradiště on the map",
    "storyTitle": "A small town on the stage of European diplomacy",
    "story": "The town grew beside the Cistercian monastery at nearby Hradiště nad Jizerou, founded around 1145; it was first recorded in 1279. Hussite forces burned the settlement in 1420, and the monastery was never rebuilt. In 1606, Václav Budovec of Budov built a Renaissance chateau. After his execution in 1621, it passed to Albrecht von Wallenstein, whose family owned it until 1945. Around 1700, it was remodelled in Baroque style. A Capuchin monastery and the Church of the Three Kings were built beside it; Wallenstein was buried in the Chapel of St Anne. In 1833, Austrian Emperor Francis I, Russian Tsar Nicholas I and Prussian Crown Prince Frederick William met here. The historic theatre prepared for the occasion survives.",
    "factLabel": "Did you know?",
    "fact": "The chateau’s historic theatre was inaugurated for the 1833 meeting of the three monarchs and has preserved its period stage equipment.",
    "imageAlt": "The southeast wing of Mnichovo Hradiště Baroque chateau with the statue of Václav Budovec of Budov",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Mnichovo Hradiště – palacio barroco y legado de los Wallenstein | Europe Explorer",
    "description": "Descubre Mnichovo Hradiště y su palacio barroco de los Wallenstein, el monasterio capuchino, la tumba de Albrecht von Wallenstein y el encuentro de soberanos de 1833.",
    "kicker": "Una residencia de los Wallenstein a las puertas del Paraíso de Bohemia",
    "lead": "Mnichovo Hradiště une una pequeña ciudad medieval con un excepcional conjunto palaciego donde tuvo lugar un episodio de la diplomacia europea. El palacio barroco, el monasterio capuchino y la tumba de Wallenstein dan al lugar un carácter singular.",
    "support": "Explora en el mapa de Europe Explorer el recinto del palacio, el centro histórico y otros lugares en el límite del Paraíso de Bohemia.",
    "cta": "Explorar Mnichovo Hradiště en el mapa",
    "storyTitle": "Una pequeña ciudad en el escenario de la diplomacia europea",
    "story": "Mnichovo Hradiště está ligada al monasterio cisterciense de Hradiště nad Jizerou, fundado hacia 1145. La población aparece documentada por primera vez en 1279. En 1420, las tropas husitas incendiaron la localidad y el monasterio nunca fue reconstruido. En 1606, Václav Budovec de Budov hizo construir un palacio renacentista. Tras su ejecución en 1621, pasó a Albrecht von Wallenstein y permaneció en su familia hasta 1945. Hacia 1700, el palacio adoptó su aspecto barroco. A su lado se levantaron un monasterio capuchino y la iglesia de los Santos Reyes Magos; la capilla de Santa Ana guarda la tumba de Wallenstein. En 1833 se reunieron aquí el emperador Francisco I, el zar Nicolás I y el príncipe heredero prusiano Federico Guillermo. El teatro histórico se conserva.",
    "factLabel": "¿Sabías que…?",
    "fact": "El teatro histórico del palacio se inauguró con motivo del encuentro de los tres soberanos de 1833 y conserva parte de su equipamiento escénico original.",
    "imageAlt": "El ala sureste del palacio barroco de Mnichovo Hradiště con la estatua de Václav Budovec de Budov",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Mnichovo Hradiště – château baroque et héritage des Wallenstein | Europe Explorer",
    "description": "Découvrez Mnichovo Hradiště, son château baroque des Wallenstein, son monastère capucin, le tombeau d’Albrecht von Wallenstein et la rencontre princière de 1833.",
    "kicker": "Une résidence des Wallenstein aux portes du Paradis de Bohême",
    "lead": "Mnichovo Hradiště associe une petite ville médiévale à un remarquable ensemble castral où s’est jouée une page de la diplomatie européenne. Château baroque, monastère capucin et tombeau de Wallenstein donnent au lieu une dimension inattendue.",
    "support": "Explorez sur la carte Europe Explorer le domaine du château, le centre historique et les sites aux portes du Paradis de Bohême.",
    "cta": "Explorer Mnichovo Hradiště sur la carte",
    "storyTitle": "Une petite ville au cœur de la diplomatie européenne",
    "story": "Mnichovo Hradiště doit ses origines au monastère cistercien de Hradiště nad Jizerou, fondé vers 1145. Le bourg est mentionné pour la première fois en 1279. En 1420, les troupes hussites incendièrent la localité ; le monastère ne fut jamais reconstruit. En 1606, Václav Budovec de Budov fit bâtir un château Renaissance. Après son exécution en 1621, le domaine passa à Albrecht von Wallenstein et resta dans sa famille jusqu’en 1945. Vers 1700, le château fut transformé dans le style baroque. Un couvent capucin et l’église des Saints-Rois-Mages furent construits à proximité ; la chapelle Sainte-Anne abrite le tombeau de Wallenstein. En 1833, l’empereur François Ier, le tsar Nicolas Ier et le prince héritier prussien Frédéric-Guillaume se rencontrèrent ici. Le théâtre historique subsiste.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le théâtre du château fut inauguré à l’occasion de la rencontre des trois souverains en 1833. Une partie de son équipement scénique historique a été conservée.",
    "imageAlt": "L’aile sud-est du château baroque de Mnichovo Hradiště et la statue de Václav Budovec de Budov",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Mnichovo Hradiště – castello barocco e storia dei Wallenstein | Europe Explorer",
    "description": "Scopri Mnichovo Hradiště, il castello barocco dei Wallenstein, il monastero cappuccino, la tomba di Albrecht von Wallenstein e l’incontro dei sovrani del 1833.",
    "kicker": "Una residenza dei Wallenstein alle porte del Paradiso Boemo",
    "lead": "Mnichovo Hradiště affianca a un centro medievale un complesso castellano di grande rilievo, teatro di un episodio della diplomazia europea. Il castello barocco, il monastero cappuccino e la tomba di Wallenstein conferiscono alla città un carattere sorprendentemente monumentale.",
    "support": "Esplora sulla mappa di Europe Explorer il complesso del castello, il centro storico e gli altri luoghi ai margini del Paradiso Boemo.",
    "cta": "Esplora Mnichovo Hradiště sulla mappa",
    "storyTitle": "Una piccola città sulla scena della diplomazia europea",
    "story": "Mnichovo Hradiště nacque vicino al monastero cistercense di Hradiště nad Jizerou, fondato intorno al 1145. Il centro è citato per la prima volta nel 1279. Nel 1420 le truppe hussite incendiarono l’abitato e il monastero non fu mai ricostruito. Nel 1606 Václav Budovec di Budov fece costruire un castello rinascimentale. Dopo la sua esecuzione nel 1621, passò ad Albrecht von Wallenstein e rimase alla sua famiglia fino al 1945. Intorno al 1700 il castello fu trasformato in stile barocco. Accanto sorsero un monastero cappuccino e la chiesa dei Santi Re Magi; la cappella di Sant’Anna custodisce la tomba di Wallenstein. Nel 1833 si incontrarono qui l’imperatore Francesco I, lo zar Nicola I e il principe ereditario prussiano Federico Guglielmo. Il teatro storico è conservato.",
    "factLabel": "Lo sapevi?",
    "fact": "Il teatro storico del castello fu inaugurato in occasione dell’incontro dei tre sovrani del 1833 e conserva parte delle attrezzature sceniche d’epoca.",
    "imageAlt": "L’ala sud-orientale del castello barocco di Mnichovo Hradiště con la statua di Václav Budovec di Budov",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Mnichovo Hradiště – barok kasteel en het erfgoed van Wallenstein | Europe Explorer",
    "description": "Ontdek Mnichovo Hradiště met het barokke kasteel van de familie Wallenstein, het kapucijnenklooster, het graf van Albrecht von Wallenstein en de vorstenbijeenkomst van 1833.",
    "kicker": "Een residentie van Wallenstein aan de rand van het Boheems Paradijs",
    "lead": "Mnichovo Hradiště combineert een middeleeuws stadje met een uitzonderlijk kasteelcomplex waar ooit Europese diplomatiegeschiedenis werd geschreven. Het barokke kasteel, het kapucijnenklooster en het graf van Wallenstein geven de plaats een opvallend statig karakter.",
    "support": "Ontdek op de kaart van Europe Explorer het kasteelterrein, het historische centrum en andere plaatsen aan de rand van het Boheems Paradijs.",
    "cta": "Ontdek Mnichovo Hradiště op de kaart",
    "storyTitle": "Een kleine stad op het toneel van de Europese diplomatie",
    "story": "Mnichovo Hradiště ontstond bij het cisterciënzerklooster in Hradiště nad Jizerou, gesticht rond 1145. De plaats wordt voor het eerst vermeld in 1279. Hussitische troepen staken haar in 1420 in brand en het klooster werd nooit herbouwd. In 1606 liet Václav Budovec van Budov hier een renaissancekasteel bouwen. Na zijn terechtstelling in 1621 ging het over op Albrecht von Wallenstein en bleef het tot 1945 bij zijn familie. Rond 1700 kreeg het kasteel een barokke vorm. Ernaast verrezen een kapucijnenklooster en de kerk van de Drie Koningen; in de Sint-Annakerk ligt Wallenstein begraven. In 1833 ontmoetten keizer Frans I, tsaar Nicolaas I en de Pruisische kroonprins Frederik Willem elkaar hier. Het historische theater is bewaard gebleven.",
    "factLabel": "Wist je dat?",
    "fact": "Het historische kasteeltheater werd geopend ter gelegenheid van de vorstenbijeenkomst van 1833 en heeft delen van zijn historische toneeluitrusting behouden.",
    "imageAlt": "De zuidoostvleugel van het barokke kasteel van Mnichovo Hradiště met het standbeeld van Václav Budovec van Budov",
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
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Münchengrätz', 'Muenchengraetz'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-mnichovo-hradiste')
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="960">',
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="960" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml, '</main>', '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
