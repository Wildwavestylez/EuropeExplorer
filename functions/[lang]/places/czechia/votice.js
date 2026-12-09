import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/votice'
const NAME = 'Votice'
// Historical details checked against municipal, church, heritage and regional tourism sources.
// Localized destination discovery is injected from the generated global nearest-eight network.
const CENTER = { lat: '49.639014', lon: '14.641851', zoom: '16' }
const DESTINATION = { lat: 49.639014, lon: 14.641851 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Franti%C5%A1k%C3%A1nsk%C3%BD_kl%C3%A1%C5%A1ter_ve_Votic%C3%ADch.JPG?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:Franti%C5%A1k%C3%A1nsk%C3%BD_kl%C3%A1%C5%A1ter_ve_Votic%C3%ADch.JPG',
  author: 'Standa Sojka',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-central-bohemia')
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Votice – františkánský klášter, staré město a příběhy České Sibiře | Europe Explorer",
    "description": "Poznejte Votice: barokní františkánský klášter, gotický kostel sv. Václava, židovský hřbitov i krajinu na prahu České Sibiře.",
    "kicker": "Město kláštera a příběhů na prahu České Sibiře",
    "lead": "Votice leží v kopcovité krajině na pomezí Středních a Jižních Čech. Jejich historické jádro spojuje středověký kostel sv. Václava, barokní františkánský klášter, staré náměstí i památky připomínající někdejší židovskou komunitu.",
    "support": "Na mapě Europe Exploreru můžete prozkoumat historické centrum Votic, jeho památky i zajímavá místa v okolní krajině.",
    "cta": "Prozkoumat Votice na mapě",
    "storyTitle": "Klášterní město mezi starými cestami a krajinou České Sibiře",
    "story": "Votice se rozvíjely v krajině, kde se středočeské pahorky zvedají směrem k České Sibiři. Ves je písemně doložena roku 1318, její dějiny však sahají hlouběji. Nad městem stojí kostel sv. Václava, jehož zdivo podle stavebního průzkumu pochází přibližně z roku 1200. Po požáru roku 1731 získal barokní podobu, ale uchoval starší křtitelnici i náhrobky. Výraznou stopu zanechal rod Sezimů z Vrtby: z jejich podnětu začala roku 1627 stavba františkánského kláštera a kostel byl vysvěcen roku 1631. Obnovený areál dnes slouží kultuře a muzejnictví. Východně od náměstí připomíná židovský hřbitov s náhrobky od roku 1705 dlouhou přítomnost místní komunity. Votice tak vyprávějí příběh víry, řemesel a proměn města na cestě mezi Prahou a jihem Čech.",
    "factLabel": "Věděli jste?",
    "fact": "Votický židovský hřbitov uchovává přibližně 360 náhrobků. Nejstarší dochované náhrobky pocházejí z roku 1705; bývalá obřadní síň dnes slouží jako regionální židovské muzeum.",
    "imageAlt": "Františkánský klášter ve Voticích, barokní historický areál v centru města",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Votice – Franziskanerkloster, historische Altstadt und das Böhmische Sibirien | Europe Explorer",
    "description": "Entdecken Sie Votice mit dem barocken Franziskanerkloster, der St.-Wenzels-Kirche, dem jüdischen Friedhof und der Landschaft am Rand des Böhmischen Sibiriens.",
    "kicker": "Eine Klosterstadt am Rand der Böhmischen Sibirien",
    "lead": "Votice liegt in einer hügeligen Landschaft zwischen Mittel- und Südböhmen. Die historische Mitte verbindet die mittelalterliche St.-Wenzels-Kirche, ein barockes Franziskanerkloster, den alten Marktplatz und Zeugnisse der einstigen jüdischen Gemeinde.",
    "support": "Auf der Europe-Explorer-Karte können Sie die Altstadt von Votice, ihre Denkmäler und die umliegende Landschaft erkunden.",
    "cta": "Votice auf der Karte entdecken",
    "storyTitle": "Eine Klosterstadt zwischen alten Wegen und rauer Hügellandschaft",
    "story": "Votice liegt dort, wo die Hügel Mittelböhmens in das Gebiet des sogenannten Böhmischen Sibiriens übergehen. Das Dorf wird 1318 erstmals schriftlich erwähnt. Über der Stadt steht die St.-Wenzels-Kirche, deren Mauerwerk ungefähr aus dem Jahr 1200 stammt. Nach einem Brand von 1731 erhielt sie ihr barockes Erscheinungsbild, bewahrte jedoch ein älteres Taufbecken und historische Grabsteine. Die Familie Sezima von Vrtba prägte den Ort: Auf ihre Initiative begann 1627 der Bau des Franziskanerklosters; die Kirche wurde 1631 geweiht. Heute dient der erneuerte Komplex kulturellen und musealen Zwecken. Östlich des Marktplatzes erinnert der jüdische Friedhof mit Grabsteinen seit 1705 an die Geschichte der Gemeinde. Votice erzählt von Glauben, Handwerk und alten Wegen zwischen Prag und Südböhmen.",
    "factLabel": "Schon gewusst?",
    "fact": "Der jüdische Friedhof von Votice bewahrt rund 360 Grabsteine. Die ältesten erhaltenen Steine stammen aus dem Jahr 1705; die frühere Trauerhalle beherbergt heute ein regionales jüdisches Museum.",
    "imageAlt": "Franziskanerkloster in Votice, eine barocke historische Anlage im Stadtzentrum",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Votice – a Franciscan monastery, historic town and the edge of Czech Siberia | Europe Explorer",
    "description": "Discover Votice: its Baroque Franciscan monastery, Church of St Wenceslas, Jewish cemetery and the rolling landscape on the edge of Czech Siberia.",
    "kicker": "A monastery town on the edge of Czech Siberia",
    "lead": "Votice stands among the rolling hills where Central and South Bohemia meet. Its historic centre brings together a medieval church, a Baroque Franciscan monastery, an old market square and traces of the town’s former Jewish community.",
    "support": "Explore the historic centre of Votice, its landmarks and the surrounding countryside on the Europe Explorer map.",
    "cta": "Explore Votice on the map",
    "storyTitle": "A monastery town between old roads and the hills of Czech Siberia",
    "story": "Votice grew where the hills of Central Bohemia rise towards the region known as Czech Siberia. The village is recorded in 1318, although its history is older. Above the town stands the Church of St Wenceslas, whose masonry dates to around 1200. A fire in 1731 led to its Baroque rebuilding, but an older baptismal font and historic tombstones survived. The Sezima family of Vrtba left a lasting mark: the Franciscan monastery was begun in 1627, and its church was consecrated in 1631. The restored complex now serves cultural and museum purposes. East of the square, the Jewish cemetery preserves the memory of the local community, with gravestones dating from 1705. These places reveal a town shaped by faith, craft and old routes between Prague and southern Bohemia.",
    "factLabel": "Did you know?",
    "fact": "The Jewish cemetery in Votice preserves around 360 gravestones. The oldest surviving stones date from 1705, and the former ceremonial hall now houses a regional Jewish museum.",
    "imageAlt": "Franciscan monastery in Votice, a Baroque historic complex in the town centre",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Votice – monasterio franciscano, casco histórico y la región de la Siberia Checa | Europe Explorer",
    "description": "Descubre Votice: su monasterio franciscano barroco, la iglesia de San Wenceslao, el cementerio judío y las colinas de la llamada Siberia Checa.",
    "kicker": "Una ciudad monástica en el umbral de la Siberia Checa",
    "lead": "Votice se encuentra entre las colinas donde se encuentran Bohemia Central y Bohemia del Sur. Su centro histórico reúne una iglesia medieval, un monasterio franciscano barroco, una antigua plaza de mercado y huellas de la comunidad judía que vivió aquí.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico de Votice, sus monumentos y el paisaje de los alrededores.",
    "cta": "Explorar Votice en el mapa",
    "storyTitle": "Una ciudad de monasterio entre antiguos caminos y colinas",
    "story": "Votice creció donde las colinas de Bohemia Central se elevan hacia la región conocida como Siberia Checa. El pueblo aparece en documentos en 1318. Sobre la ciudad se alza la iglesia de San Wenceslao, cuyos muros datan aproximadamente del año 1200. Tras un incendio en 1731 adquirió su aspecto barroco, aunque conservó una pila bautismal antigua. La familia Sezima de Vrtba dejó una huella decisiva: el monasterio franciscano comenzó a construirse en 1627 y la iglesia fue consagrada en 1631. Hoy el conjunto restaurado tiene una función cultural y museística. Al este de la plaza, el cementerio judío recuerda la antigua comunidad; sus lápidas conservadas datan de 1705. Estos lugares cuentan la historia de una ciudad marcada por la fe, los oficios y las rutas entre Praga y el sur de Bohemia.",
    "factLabel": "¿Sabías que…?",
    "fact": "El cementerio judío de Votice conserva alrededor de 360 lápidas. Las más antiguas que se mantienen en pie datan de 1705; la antigua sala ceremonial alberga hoy un museo judío regional.",
    "imageAlt": "Monasterio franciscano de Votice, conjunto histórico barroco en el centro de la ciudad",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Votice – monastère franciscain, centre historique et confins de la Sibérie tchèque | Europe Explorer",
    "description": "Découvrez Votice et son monastère franciscain baroque, l’église Saint-Venceslas, le cimetière juif et les collines de la région surnommée la Sibérie tchèque.",
    "kicker": "Une ville monastique aux portes de la Sibérie tchèque",
    "lead": "Votice se trouve dans les collines où se rencontrent la Bohême centrale et la Bohême du Sud. Son centre historique associe une église médiévale, un monastère franciscain baroque, une ancienne place de marché et les traces de l’ancienne communauté juive.",
    "support": "Explorez le centre historique de Votice, ses monuments et les paysages environnants sur la carte Europe Explorer.",
    "cta": "Explorer Votice sur la carte",
    "storyTitle": "Une ville de monastère entre anciennes routes et collines",
    "story": "Votice s’est développée là où les collines de Bohême centrale s’élèvent vers la région surnommée la Sibérie tchèque. Le village est mentionné en 1318. Au-dessus de la ville se dresse l’église Saint-Venceslas, dont la maçonnerie remonte aux environs de 1200. Après l’incendie de 1731, elle prit son aspect baroque, tout en conservant des fonts baptismaux anciens. La famille Sezima de Vrtba a marqué Votice : le monastère franciscain fut entrepris en 1627 et son église consacrée en 1631. Restauré, l’ensemble accueille aujourd’hui un musée. À l’est de la place, le cimetière juif témoigne de la présence ancienne d’une communauté ; ses pierres tombales conservées datent de 1705. Ces lieux racontent une petite ville façonnée par la foi, les métiers et les routes entre Prague et le sud de la Bohême.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le cimetière juif de Votice conserve environ 360 pierres tombales. Les plus anciennes encore visibles datent de 1705 et l’ancienne salle de cérémonie abrite aujourd’hui un musée juif régional.",
    "imageAlt": "Monastère franciscain de Votice, ensemble historique baroque au centre de la ville",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Votice – monastero francescano, centro storico e i colli della Siberia boema | Europe Explorer",
    "description": "Scopri Votice: il monastero francescano barocco, la chiesa di San Venceslao, il cimitero ebraico e il paesaggio collinare della cosiddetta Siberia boema.",
    "kicker": "Una città monastica ai margini della Siberia boema",
    "lead": "Votice sorge tra le colline dove si incontrano la Boemia centrale e quella meridionale. Il centro storico riunisce una chiesa medievale, un monastero francescano barocco, un’antica piazza del mercato e le tracce della comunità ebraica del passato.",
    "support": "Sulla mappa di Europe Explorer puoi esplorare il centro storico di Votice, i suoi monumenti e il paesaggio circostante.",
    "cta": "Esplora Votice sulla mappa",
    "storyTitle": "Una città monastica tra antiche strade e colline",
    "story": "Votice si è sviluppata dove le colline della Boemia centrale salgono verso la regione chiamata Siberia boema. Il villaggio è attestato nel 1318. Sopra la città sorge la chiesa di San Venceslao, le cui murature risalgono a circa il 1200. Dopo l’incendio del 1731 assunse l’aspetto barocco, conservando però un fonte battesimale antico. La famiglia Sezima di Vrtba lasciò un’impronta decisiva: il monastero francescano fu avviato nel 1627 e la chiesa consacrata nel 1631. Oggi il complesso restaurato ospita attività culturali e museali. A est della piazza, il cimitero ebraico ricorda la comunità locale; le lapidi conservate risalgono al 1705. Questi luoghi raccontano una cittadina plasmata dalla fede, dai mestieri e dalle antiche vie tra Praga e la Boemia meridionale.",
    "factLabel": "Lo sapevi?",
    "fact": "Il cimitero ebraico di Votice conserva circa 360 lapidi. Le più antiche ancora esistenti risalgono al 1705; l’ex sala delle cerimonie ospita oggi un museo ebraico regionale.",
    "imageAlt": "Monastero francescano di Votice, complesso storico barocco nel centro della città",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Votice – Franciscanenklooster, historische binnenstad en de Boheemse Siberië | Europe Explorer",
    "description": "Ontdek Votice met het barokke Franciscanenklooster, de Sint-Wenceslauskerk, de Joodse begraafplaats en het heuvelachtige landschap van de Boheemse Siberië.",
    "kicker": "Een kloosterstad aan de rand van Boheemse Siberië",
    "lead": "Votice ligt in het heuvelgebied waar Midden- en Zuid-Bohemen elkaar ontmoeten. Het historische centrum brengt een middeleeuwse kerk, een barok Franciscanenklooster, een oud marktplein en sporen van de vroegere Joodse gemeenschap samen.",
    "support": "Verken het historische centrum van Votice, de monumenten en het omliggende landschap op de kaart van Europe Explorer.",
    "cta": "Ontdek Votice op de kaart",
    "storyTitle": "Een kloosterstad tussen oude wegen en heuvels",
    "story": "Votice ontwikkelde zich waar de heuvels van Midden-Bohemen overgaan in het gebied dat bekendstaat als Boheemse Siberië. Het dorp wordt in 1318 schriftelijk vermeld. Boven de stad staat de Sint-Wenceslauskerk, waarvan het muurwerk uit ongeveer 1200 dateert. Na een brand in 1731 kreeg de kerk haar barokke vorm, maar een ouder doopvont bleef behouden. De familie Sezima van Vrtba drukte een belangrijk stempel op Votice: de bouw van het Franciscanenklooster begon in 1627 en de kerk werd in 1631 ingewijd. Het complex heeft nu een museumfunctie. Ten oosten van het plein herinnert de Joodse begraafplaats aan de oude gemeenschap; de grafstenen dateren vanaf 1705. Samen vertellen deze plekken het verhaal van een stad gevormd door geloof, ambacht en oude routes tussen Praag en Zuid-Bohemen.",
    "factLabel": "Wist je dat?",
    "fact": "De Joodse begraafplaats van Votice telt ongeveer 360 grafstenen. De oudste bewaard gebleven stenen dateren uit 1705; de voormalige ceremoniële zaal is nu een regionaal Joods museum.",
    "imageAlt": "Franciscanenklooster in Votice, een barok historisch complex in het stadscentrum",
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
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Wotitz'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-votice')
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="583">',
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="583" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml, '</main>', '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
