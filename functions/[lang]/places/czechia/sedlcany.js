import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/sedlcany'
const NAME = 'Sedlčany'
const CENTER = { lat: '49.6589', lon: '14.4260', zoom: '16' }
const DESTINATION = { lat: 49.66065, lon: 14.426686 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Sedl%C4%8Dany%2C_kostel_svat%C3%A9ho_Martina_a_zvonice_%2801%29.jpg/1280px-Sedl%C4%8Dany%2C_kostel_svat%C3%A9ho_Martina_a_zvonice_%2801%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Sedl%C4%8Dany,_kostel_svat%C3%A9ho_Martina_a_zvonice_(01).jpg',
  author: 'ŠJů',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-central-bohemia')
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Sedlčany – gotický kostel sv. Martina a příběh Jakuba Krčína | Europe Explorer",
    "description": "Objevte Sedlčany: opevněný kostel sv. Martina, rožmberskou historii, morový sloup i odkaz rybníkáře Jakuba Krčína.",
    "kicker": "Město, jehož kostel býval pevností",
    "lead": "Sedlčany nejsou jen městem Jakuba Krčína. Nad historickým jádrem se tyčí gotický kostel sv. Martina, jehož opevněný areál kdysi poskytoval obyvatelům útočiště. Na náměstí se potkává středověká historie s příběhem, který pokračuje až do 20. století.",
    "support": "Na mapě Europe Exploreru můžete prozkoumat Sedlčany a jejich okolí.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Kostel, který chránil celé městečko",
    "story": "Sedlčany se v písemných pramenech objevují roku 1294 jako trhová ves pánů z Hradce. Roku 1352 získali panství Rožmberkové a roku 1418 se městečko dočkalo městských práv i pětilisté růže ve znaku. Nejstarší zdejší památkou je kostel sv. Martina, jehož gotická podoba vznikla ve 13. a 14. století na místě staršího chrámu. Neobvyklý opevněný areál s kamennou hradbou, branou a někdejším příkopem poskytoval obyvatelům útočiště v neklidných dobách. Na náměstí připomíná barokní morový sloup epidemii počátku 18. století; novorenesanční radnice z roku 1903 a stará radnice s někdejší šatlavou dnes vyprávějí další kapitoly městského života. V letech 1580–1604 byl pánem Sedlčan rybníkář Jakub Krčín. Roku 1943 zasáhlo město nucené vystěhování kvůli vojenskému cvičišti SS.",
    "factLabel": "Věděli jste?",
    "fact": "Krčínův kancionál v sedlčanském muzeu obsahuje jeho jediné dosud známé dobové vyobrazení.",
    "imageAlt": "Gotický kostel svatého Martina a zvonice v Sedlčanech",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Sedlčany – gotische Wehrkirche und die Geschichte Jakub Krčíns | Europe Explorer",
    "description": "Entdecken Sie Sedlčany mit der befestigten St.-Martins-Kirche, der Rosenberger Geschichte, der Pestsäule und Jakub Krčín.",
    "kicker": "Eine Stadt, deren Kirche einst eine Festung war",
    "lead": "Sedlčany ist mehr als die Stadt des Teichbauers Jakub Krčín. Über der Altstadt erhebt sich die gotische St.-Martins-Kirche, deren befestigter Bezirk den Einwohnern einst Schutz bot. Auf dem Marktplatz begegnen sich mittelalterliche Spuren und die bewegte Geschichte des 20. Jahrhunderts.",
    "support": "Auf der Europe-Explorer-Karte können Sie Sedlčany und seine Umgebung erkunden.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Die Kirche, die einst die Stadt schützte",
    "story": "Sedlčany wurde 1294 erstmals als Marktsiedlung der Herren von Hradec erwähnt. 1352 gelangte die Herrschaft an die Rosenberger; 1418 erhielt der Ort Stadtrechte und die fünfblättrige Rose im Wappen. Das älteste Denkmal ist die St.-Martins-Kirche, deren gotische Gestalt im 13. und 14. Jahrhundert anstelle eines älteren Gotteshauses entstand. Der befestigte Kirchenbezirk mit Steinmauer, Tor und Graben bot in unruhigen Zeiten Schutz. Auf dem Marktplatz erinnert eine barocke Pestsäule an die Seuchen des frühen 18. Jahrhunderts. Das Neorenaissance-Rathaus von 1903 und das alte Rathaus mit Gefängnis erzählen weitere Kapitel der Stadtgeschichte. Von 1580 bis 1604 gehörte Sedlčany dem Teichbauer Jakub Krčín. 1943 traf die Zwangsumsiedlung für einen SS-Truppenübungsplatz die Stadt schwer.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Krčín-Kantionale im Stadtmuseum enthält die einzige bislang bekannte zeitgenössische Darstellung des Teichbauers.",
    "imageAlt": "Gotische St.-Martins-Kirche und Glockenturm in Sedlčany",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Sedlčany – a fortified Gothic church and the story of Jakub Krčín | Europe Explorer",
    "description": "Discover Sedlčany, its fortified Church of St Martin, Rosenberg heritage, Baroque plague column and pond-builder Jakub Krčín.",
    "kicker": "A town whose church once served as a fortress",
    "lead": "Sedlčany is more than the town associated with pond-builder Jakub Krčín. Above its historic centre stands the Gothic Church of St Martin, whose fortified precinct once offered refuge to local people. Around the square, medieval traces meet the difficult history of the twentieth century.",
    "support": "Explore Sedlčany and its surroundings on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "The church that once protected the town",
    "story": "Sedlčany first appears in records in 1294 as a market settlement of the Lords of Hradec. The Rosenbergs acquired the estate in 1352, and in 1418 the town received municipal rights and the five-petalled rose for its coat of arms. Its oldest monument is the Church of St Martin, whose Gothic form took shape in the 13th and 14th centuries on the site of an earlier church. Its fortified precinct, with stone wall, gate and moat, offered refuge in troubled times. A Baroque plague column on the square recalls epidemics in the early eighteenth century. The Neo-Renaissance town hall of 1903 and the former town hall with its jail preserve local history. From 1580 to 1604, Sedlčany belonged to pond-builder Jakub Krčín. In 1943, forced displacement for an SS training area profoundly affected the town.",
    "factLabel": "Did you know?",
    "fact": "The Krčín Hymnal in the town museum contains the only known contemporary portrait of the famous pond-builder.",
    "imageAlt": "Gothic Church of St Martin and bell tower in Sedlčany",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Sedlčany – iglesia gótica fortificada e historia de Jakub Krčín | Europe Explorer",
    "description": "Descubre Sedlčany: la iglesia fortificada de San Martín, el legado de los Rosenberg, la columna de la peste y Jakub Krčín.",
    "kicker": "Una ciudad cuya iglesia fue también una fortaleza",
    "lead": "Sedlčany es mucho más que la ciudad vinculada al constructor de estanques Jakub Krčín. Sobre el centro histórico se alza la iglesia gótica de San Martín, cuyo recinto fortificado ofrecía refugio a los habitantes. En la plaza se cruzan las huellas medievales y la compleja historia del siglo XX.",
    "support": "Explora Sedlčany y sus alrededores en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "La iglesia que protegía a la población",
    "story": "Sedlčany aparece por primera vez en documentos en 1294 como mercado de los señores de Hradec. En 1352 pasó a los Rosenberg y, en 1418, obtuvo derechos municipales y la rosa de cinco pétalos en su escudo. Su monumento más antiguo es la iglesia de San Martín, de origen gótico, levantada entre los siglos XIII y XIV sobre un templo anterior. El recinto fortificado, con muralla, puerta y foso, ofrecía refugio en tiempos difíciles. En la plaza, una columna barroca recuerda las epidemias de comienzos del siglo XVIII. El ayuntamiento neorrenacentista de 1903 y la antigua casa consistorial con cárcel conservan la memoria local. Entre 1580 y 1604, Sedlčany perteneció al constructor de estanques Jakub Krčín. En 1943, el desalojo para crear un campo de instrucción de las SS marcó la ciudad.",
    "factLabel": "¿Sabías que…?",
    "fact": "El cancionero de Krčín, conservado en el museo municipal, contiene su único retrato contemporáneo conocido.",
    "imageAlt": "Iglesia gótica de San Martín y campanario en Sedlčany",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Sedlčany – église gothique fortifiée et histoire de Jakub Krčín | Europe Explorer",
    "description": "Découvrez Sedlčany, son église fortifiée Saint-Martin, l’héritage des Rosenberg, la colonne de peste et Jakub Krčín.",
    "kicker": "Une ville dont l’église servait autrefois de forteresse",
    "lead": "Sedlčany ne se résume pas à la ville de Jakub Krčín, célèbre maître d’étang. Au-dessus du centre historique se dresse l’église gothique Saint-Martin, dont l’enceinte fortifiée offrait autrefois un refuge aux habitants. Autour de la place se croisent traces médiévales et histoire tourmentée du XXe siècle.",
    "support": "Explorez Sedlčany et ses environs sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "L’église qui protégeait autrefois la ville",
    "story": "Sedlčany apparaît en 1294 comme un bourg marchand des seigneurs de Hradec. En 1352, la seigneurie passa aux Rosenberg et, en 1418, la localité obtint le statut de ville et la rose à cinq pétales dans ses armoiries. Son plus ancien monument est l’église Saint-Martin, de style gothique, édifiée aux XIIIe et XIVe siècles sur un sanctuaire antérieur. Son enceinte fortifiée, avec mur de pierre, porte et fossé, offrait un refuge aux habitants. Sur la place, une colonne baroque rappelle les épidémies du début du XVIIIe siècle. L’hôtel de ville néo-Renaissance de 1903 et l’ancienne mairie avec sa prison racontent l’histoire locale. De 1580 à 1604, Sedlčany appartint au maître d’étang Jakub Krčín. En 1943, l’évacuation forcée pour aménager un terrain d’entraînement des SS bouleversa la ville.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le cantional de Krčín conservé au musée municipal contient son seul portrait contemporain connu à ce jour.",
    "imageAlt": "Église gothique Saint-Martin et clocher à Sedlčany",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Sedlčany – chiesa gotica fortificata e storia di Jakub Krčín | Europe Explorer",
    "description": "Scopri Sedlčany: la chiesa fortificata di San Martino, l’eredità dei Rosenberg, la colonna della peste e Jakub Krčín.",
    "kicker": "Una città con una chiesa che fu anche fortezza",
    "lead": "Sedlčany non è soltanto la città legata al costruttore di stagni Jakub Krčín. Sopra il centro storico sorge la chiesa gotica di San Martino, il cui recinto fortificato offriva un tempo rifugio agli abitanti. Nella piazza si incontrano tracce medievali e la complessa storia del Novecento.",
    "support": "Esplora Sedlčany e i suoi dintorni sulla mappa di Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "La chiesa che proteggeva la città",
    "story": "Sedlčany compare nelle fonti nel 1294 come borgo di mercato dei signori di Hradec. Nel 1352 il dominio passò ai Rosenberg e nel 1418 la località ottenne i diritti cittadini e la rosa a cinque petali nello stemma. Il monumento più antico è la chiesa di San Martino, in stile gotico, sviluppata tra il XIII e il XIV secolo sul luogo di un edificio precedente. Il recinto fortificato, con mura, porta e fossato, offriva rifugio nei periodi turbolenti. Nella piazza, una colonna barocca ricorda le epidemie dell’inizio del XVIII secolo. Il municipio neorinascimentale del 1903 e il vecchio municipio con la prigione raccontano la storia cittadina. Dal 1580 al 1604 Sedlčany appartenne al costruttore di stagni Jakub Krčín. Nel 1943, lo sfollamento per un campo di addestramento delle SS segnò la città.",
    "factLabel": "Lo sapevi?",
    "fact": "Il canzoniere di Krčín conservato nel museo cittadino contiene l’unico suo ritratto contemporaneo finora conosciuto.",
    "imageAlt": "Chiesa gotica di San Martino e campanile a Sedlčany",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Sedlčany – versterkte gotische kerk en het verhaal van Jakub Krčín | Europe Explorer",
    "description": "Ontdek Sedlčany met de versterkte Sint-Martinuskerk, het erfgoed van de Rosenbergs, de pestzuil en Jakub Krčín.",
    "kicker": "Een stad waar de kerk ooit als vesting diende",
    "lead": "Sedlčany is meer dan de stad van vijverbouwer Jakub Krčín. Boven het historische centrum staat de gotische Sint-Martinuskerk, waarvan het versterkte terrein de inwoners ooit bescherming bood. Rond het plein komen middeleeuwse sporen en de bewogen geschiedenis van de twintigste eeuw samen.",
    "support": "Ontdek Sedlčany en de omgeving op de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "De kerk die de stad ooit beschermde",
    "story": "Sedlčany wordt in 1294 voor het eerst genoemd als marktplaats van de heren van Hradec. In 1352 kwam het domein bij de Rosenbergs; in 1418 kreeg de plaats stadsrechten en de vijfbladige roos in het stadswapen. Het oudste monument is de Sint-Martinuskerk, waarvan de gotische vorm in de dertiende en veertiende eeuw op de plek van een oudere kerk ontstond. Het versterkte kerkterrein met stenen muur, poort en gracht bood bescherming in onrustige tijden. Op het plein herinnert een barokke pestzuil aan epidemieën uit het begin van de achttiende eeuw. Het neorenaissance-stadhuis uit 1903 en het oude raadhuis met gevangenis vertellen de lokale geschiedenis. Van 1580 tot 1604 was Sedlčany eigendom van vijverbouwer Jakub Krčín. In 1943 trof de evacuatie voor een SS-oefenterrein de stad zwaar.",
    "factLabel": "Wist je dat?",
    "fact": "Het Krčínse gezangboek in het stadsmuseum bevat het enige tot nu toe bekende portret van hem uit zijn eigen tijd.",
    "imageAlt": "Gotische Sint-Martinuskerk en klokkentoren in Sedlčany",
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
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Dobrisch', 'Dobris'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-sedlcany')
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
