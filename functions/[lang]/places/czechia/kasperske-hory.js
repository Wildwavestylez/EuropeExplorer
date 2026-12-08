import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/kasperske-hory'
const NAME = 'Kašperské Hory'
const CENTER = { lat: '49.1438', lon: '13.5555', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ka%C5%A1persk%C3%A9_hory%2C_n%C3%A1m%C4%9Bst%C3%AD.jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:Ka%C5%A1persk%C3%A9_hory,_n%C3%A1m%C4%9Bst%C3%AD.jpg',
  author: 'Aktron / Wikimedia Commons',
  license: 'CC BY 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0/'
}
const REGION = {
  cs: 'Západní Čechy', de: 'Westböhmen', en: 'West Bohemia',
  es: 'Bohemia Occidental', fr: 'Bohême occidentale',
  it: 'Boemia occidentale', nl: 'West-Bohemen'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const region = regionRegistry.regions.find(item => item.id === 'cz-west-bohemia')

const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Kašperské Hory – královské horní město pod hradem Kašperk | Europe Explorer",
    "description": "Objevte Kašperské Hory: zlaté doly, historické náměstí, kostel sv. Markéty, radnici a hrad Kašperk v srdci Šumavy.",
    "kicker": "Hornické město, kde zlato přivedlo Karla IV. ke stavbě hradu",
    "lead": "Kašperské Hory vyrostly jako královské horní město nad Otavou. Zlato, Zlatá stezka a hrad Kašperk dodnes utvářejí jejich příběh.",
    "support": "Prozkoumejte náměstí, kostely, stopy po těžbě zlata i hrad Kašperk na mapě Europe Exploreru.",
    "cta": "Prozkoumat Kašperské Hory na mapě",
    "storyTitle": "Zlato, královský hrad a příběhy Šumavy",
    "story": "Kašperské Hory vyrostly vysoko nad údolím Otavy jako hornické sídlo, jehož bohatství po staletí určovalo zlato ukryté v šumavských svazích. Rýžování v potocích postupně vystřídala hlubinná těžba a město se ve 14. století za Lucemburků proměnilo v důležité královské horní centrum. První písemná zmínka pochází z roku 1338; o několik let později získalo město privilegia a jeho význam potvrdila výstavba hradu Kašperk. Karel IV. jej nechal v letech 1356–1361 postavit k ochraně hranice s Bavorskem, zlatých dolů i nové větve Zlaté stezky do Pasova. Na náměstí dodnes dominuje kostel sv. Markéty, původně zasvěcený sv. Linhartovi, jehož gotické jádro vzniklo ve druhé polovině 14. století. Vedle něj stojí renesančně-barokní radnice, jejíž počátky sahají k domu koupenému roku 1539. Město uchovává také kostel sv. Mikuláše s raně gotickými freskami, připomínku starší hornické osady. Po třicetileté válce těžba slábla a roku 1777 byly důlní práce zastaveny; obživu pak přinášelo sklářství, dřevařství, papírenství i obchod. Kašperské Hory jsou spojeny také s literárním světem Karla Klostermanna, jehož otec zde působil jako lékař a starosta. Dnešní městská památková zóna propojuje tyto vrstvy s horskou krajinou Šumavy.",
    "factLabel": "Věděli jste?",
    "fact": "V 15. století se v okolí Kašperských Hor provozovalo téměř čtyřicet větších zlatodolů.",
    "imageAlt": "Kašperské Hory: historické náměstí s měšťanskými domy",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Bergreichenstein – königliche Bergstadt unter Burg Kašperk | Europe Explorer",
    "description": "Entdecken Sie Kašperské Hory: Goldbergbau, historischen Marktplatz, St.-Margareta-Kirche, Rathaus und Burg Kašperk im Böhmerwald.",
    "kicker": "Eine Bergstadt, deren Gold Karl IV. zum Burgenbau bewegte",
    "lead": "Kašperské Hory entstand als königliche Bergstadt hoch über der Otava. Gold, der Goldene Steig und Burg Kašperk prägen die Geschichte bis heute.",
    "support": "Entdecken Sie Marktplatz, Kirchen, Spuren des Goldabbaus und Burg Kašperk auf der Europe-Explorer-Karte.",
    "cta": "Kašperské Hory auf der Karte entdecken",
    "storyTitle": "Gold, Königsburg und Geschichten aus dem Böhmerwald",
    "story": "Kašperské Hory entstand hoch über dem Otava-Tal als Bergbausiedlung, deren Wohlstand über Jahrhunderte vom Gold in den Hängen des Böhmerwalds geprägt wurde. Auf die Goldwäsche in Bächen folgte der Tiefbau; im 14. Jahrhundert entwickelte sich der Ort unter den Luxemburgern zu einem bedeutenden königlichen Bergbaustädtchen. Die erste schriftliche Erwähnung stammt aus dem Jahr 1338. Wenige Jahre später bestätigten Privilegien seine Bedeutung, und die Burg Kašperk wurde zum weithin sichtbaren Zeichen königlicher Präsenz. Karl IV. ließ sie zwischen 1356 und 1361 errichten, um die Grenze zu Bayern, die Goldgruben und einen neuen Zweig des Goldenen Steigs nach Passau zu sichern. Den Marktplatz prägt bis heute die Kirche St. Margareta, ursprünglich dem heiligen Leonhard geweiht und mit einem gotischen Kern aus der zweiten Hälfte des 14. Jahrhunderts. Daneben steht das Renaissance-Barock-Rathaus, dessen Geschichte auf ein 1539 erworbenes Bürgerhaus zurückgeht. Die ältere Bergbausiedlung erinnert außerdem an die frühgotische St.-Nikolaus-Kirche mit ihren Fresken. Nach dem Dreißigjährigen Krieg verlor der Goldbergbau an Bedeutung; 1777 wurden die Arbeiten eingestellt. Handwerk, Glaserzeugung, Holzverarbeitung, Papierherstellung und Handel gewannen an Gewicht. Mit der Stadt ist auch der Schriftsteller Karel Klostermann verbunden: Sein Vater arbeitete hier als Arzt und war zeitweise Bürgermeister. Die heutige Denkmalzone bewahrt diese vielschichtige Geschichte inmitten der Berglandschaft des Böhmerwalds.",
    "factLabel": "Schon gewusst?",
    "fact": "Im 15. Jahrhundert waren rund um Kašperské Hory fast vierzig größere Goldgruben in Betrieb.",
    "imageAlt": "Bergreichenstein: historischer Marktplatz mit Bürgerhäusern",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Kašperské Hory – royal mining town beneath Kašperk Castle | Europe Explorer",
    "description": "Explore Kašperské Hory: its gold-mining heritage, historic square, St Margaret’s Church, town hall and Kašperk Castle in the Bohemian Forest.",
    "kicker": "A gold-mining town that drew Charles IV to build a castle",
    "lead": "Kašperské Hory grew as a royal mining town above the Otava valley. Gold, the Golden Path and Kašperk Castle still shape its story.",
    "support": "Explore the town square, churches, traces of gold mining and Kašperk Castle on the Europe Explorer map.",
    "cta": "Explore Kašperské Hory on the map",
    "storyTitle": "Gold, a royal castle and stories of the Bohemian Forest",
    "story": "Kašperské Hory grew high above the Otava valley as a mining settlement whose fortunes were shaped for centuries by gold hidden in the Šumava hills. Panning in streams gradually gave way to underground mining, and under the Luxembourg dynasty the town became an important royal mining centre during the fourteenth century. Its earliest written mention dates to 1338; royal privileges soon confirmed its importance, while Kašperk Castle became the most visible sign of royal authority. Charles IV ordered the castle built between 1356 and 1361 to guard the Bavarian frontier, nearby gold deposits and a new branch of the Golden Path trade route to Passau. The town square is still dominated by the Church of St Margaret, originally dedicated to St Leonard, whose Gothic core dates from the second half of the fourteenth century. Beside it stands the Renaissance-Baroque town hall, developed from a house acquired in 1539. The older mining settlement is recalled by the Church of St Nicholas, with early Gothic frescoes. After the Thirty Years’ War, gold production declined and mining stopped in 1777. Glassmaking, woodworking, paper production and trade then became more important to local livelihoods. Kašperské Hory also belongs to the literary landscape of Karel Klostermann; his father worked here as a physician and served for a time as the district mayor. Today, the town’s conservation area brings these layers of history together with the mountain scenery of the Bohemian Forest.",
    "factLabel": "Did you know?",
    "fact": "In the fifteenth century, almost forty major gold mines operated around Kašperské Hory.",
    "imageAlt": "Kašperské Hory: historic town square and burgher houses",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Kašperské Hory – ciudad minera real bajo el castillo de Kašperk | Europe Explorer",
    "description": "Descubre Kašperské Hory: su pasado minero, la plaza histórica, la iglesia de Santa Margarita, el ayuntamiento y el castillo de Kašperk.",
    "kicker": "Una ciudad del oro que llevó a Carlos IV a construir un castillo",
    "lead": "Kašperské Hory creció como ciudad minera real sobre el valle del Otava. El oro, el Camino Dorado y el castillo de Kašperk siguen definiendo su historia.",
    "support": "Explora la plaza, las iglesias, los vestigios mineros y el castillo de Kašperk en el mapa de Europe Explorer.",
    "cta": "Explorar Kašperské Hory en el mapa",
    "storyTitle": "Oro, castillo real e historias de Šumava",
    "story": "Kašperské Hory nació en las alturas sobre el valle del Otava como un asentamiento minero cuya prosperidad dependió durante siglos del oro escondido en las laderas de Šumava. El lavado de oro en los arroyos fue sustituido gradualmente por la minería subterránea y, durante el siglo XIV, bajo la dinastía de Luxemburgo, el lugar se convirtió en un importante centro minero real. La primera mención escrita data de 1338; poco después, los privilegios reales confirmaron su importancia y el castillo de Kašperk se convirtió en el símbolo más visible del poder regio. Carlos IV ordenó construirlo entre 1356 y 1361 para proteger la frontera bávara, los yacimientos de oro y una nueva rama del Camino Dorado hacia Passau. La plaza sigue dominada por la iglesia de Santa Margarita, dedicada originalmente a san Leonardo y cuyo núcleo gótico data de la segunda mitad del siglo XIV. A su lado se encuentra el ayuntamiento renacentista-barroco, desarrollado a partir de una casa adquirida en 1539. El antiguo asentamiento minero también se recuerda en la iglesia de San Nicolás, con frescos del gótico temprano. Tras la Guerra de los Treinta Años, la extracción de oro perdió fuerza y las minas cerraron en 1777. La artesanía, el vidrio, la madera, el papel y el comercio adquirieron mayor importancia. La ciudad está vinculada asimismo al escritor Karel Klostermann: su padre trabajó aquí como médico y fue alcalde durante varios años. Hoy, la zona monumental conserva estas capas históricas en el paisaje montañoso de Šumava.",
    "factLabel": "¿Sabías que…?",
    "fact": "En el siglo XV funcionaban casi cuarenta grandes minas de oro en los alrededores de Kašperské Hory.",
    "imageAlt": "Kašperské Hory: plaza histórica y casas burguesas",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Kašperské Hory – ville minière royale sous le château de Kašperk | Europe Explorer",
    "description": "Découvrez Kašperské Hory : mines d’or, place historique, église Sainte-Marguerite, hôtel de ville et château de Kašperk en Šumava.",
    "kicker": "Une ville de l’or qui conduisit Charles IV à bâtir un château",
    "lead": "Kašperské Hory s’est développée comme ville minière royale au-dessus de l’Otava. L’or, le Chemin d’Or et le château de Kašperk façonnent encore son histoire.",
    "support": "Explorez la place, les églises, les vestiges miniers et le château de Kašperk sur la carte Europe Explorer.",
    "cta": "Explorer Kašperské Hory sur la carte",
    "storyTitle": "Or, château royal et récits de la Šumava",
    "story": "Kašperské Hory s’est développé sur les hauteurs dominant la vallée de l’Otava comme un centre minier dont la prospérité dépendait depuis des siècles de l’or caché dans les collines de la Šumava. Le lavage de l’or dans les ruisseaux a progressivement laissé place à l’exploitation souterraine et, au XIVe siècle, sous les Luxembourg, la ville est devenue un important centre minier royal. Sa première mention écrite date de 1338 ; des privilèges royaux ont ensuite confirmé son importance, tandis que le château de Kašperk est devenu le signe le plus visible de l’autorité royale. Charles IV le fit construire entre 1356 et 1361 afin de protéger la frontière bavaroise, les gisements aurifères et une nouvelle branche du Chemin d’Or vers Passau. La place reste dominée par l’église Sainte-Marguerite, d’abord dédiée à saint Léonard et dont le noyau gothique remonte à la seconde moitié du XIVe siècle. À côté se trouve l’hôtel de ville Renaissance et baroque, issu d’une maison acquise en 1539. L’ancienne communauté minière est également évoquée par l’église Saint-Nicolas et ses fresques du premier gothique. Après la guerre de Trente Ans, l’extraction de l’or déclina et les travaux miniers cessèrent en 1777. Le verre, le bois, le papier, l’artisanat et le commerce prirent alors davantage d’importance. La ville est aussi liée à l’écrivain Karel Klostermann, dont le père y exerça comme médecin et maire. La zone patrimoniale actuelle rassemble ces strates historiques au cœur du paysage montagneux de la Šumava.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Au XVe siècle, près de quarante grandes mines d’or étaient exploitées autour de Kašperské Hory.",
    "imageAlt": "Kašperské Hory : place historique et maisons bourgeoises",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Kašperské Hory – città mineraria reale sotto il castello di Kašperk | Europe Explorer",
    "description": "Scopri Kašperské Hory: miniere d’oro, piazza storica, chiesa di Santa Margherita, municipio e castello di Kašperk nella Šumava.",
    "kicker": "Una città dell’oro che spinse Carlo IV a costruire un castello",
    "lead": "Kašperské Hory nacque come città mineraria reale sopra la valle dell’Otava. Oro, Sentiero d’Oro e castello di Kašperk ne definiscono ancora la storia.",
    "support": "Esplora la piazza, le chiese, le tracce minerarie e il castello di Kašperk sulla mappa di Europe Explorer.",
    "cta": "Esplora Kašperské Hory sulla mappa",
    "storyTitle": "Oro, castello reale e storie della Šumava",
    "story": "Kašperské Hory nacque sulle alture sopra la valle dell’Otava come insediamento minerario, la cui prosperità fu legata per secoli all’oro nascosto nei rilievi della Šumava. Alla ricerca dell’oro nei torrenti subentrò gradualmente l’estrazione sotterranea e, nel XIV secolo, sotto i Lussemburgo, la località divenne un importante centro minerario reale. La prima menzione scritta risale al 1338; in seguito i privilegi regi ne confermarono il ruolo e il castello di Kašperk divenne il simbolo più evidente dell’autorità del sovrano. Carlo IV ne ordinò la costruzione tra il 1356 e il 1361 per proteggere il confine bavarese, i giacimenti auriferi e un nuovo ramo del Sentiero d’Oro verso Passau. La piazza è ancora dominata dalla chiesa di Santa Margherita, originariamente dedicata a san Leonardo, il cui nucleo gotico risale alla seconda metà del XIV secolo. Accanto sorge il municipio rinascimentale-barocco, sviluppato da una casa acquistata nel 1539. L’antico insediamento minerario è ricordato anche dalla chiesa di San Nicola, con affreschi del primo gotico. Dopo la guerra dei Trent’anni l’estrazione dell’oro diminuì e le miniere furono chiuse nel 1777. Vetro, legno, carta, artigianato e commercio assunsero allora maggiore importanza. La città è legata anche allo scrittore Karel Klostermann: suo padre vi lavorò come medico e fu per alcuni anni sindaco. Oggi la zona monumentale custodisce queste diverse stratificazioni nella cornice montana della Šumava.",
    "factLabel": "Lo sapevi?",
    "fact": "Nel XV secolo, nei dintorni di Kašperské Hory erano attive quasi quaranta grandi miniere d’oro.",
    "imageAlt": "Kašperské Hory: piazza storica e case borghesi",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Kašperské Hory – koninklijke mijnstad onder kasteel Kašperk | Europe Explorer",
    "description": "Ontdek Kašperské Hory: goudmijnverleden, historisch plein, Sint-Margaretakerk, stadhuis en kasteel Kašperk in Šumava.",
    "kicker": "Een goudstad die Karel IV tot de bouw van een kasteel bracht",
    "lead": "Kašperské Hory groeide uit tot een koninklijke mijnstad boven de Otava. Goud, de Gouden Route en kasteel Kašperk bepalen nog altijd het verhaal.",
    "support": "Verken het marktplein, de kerken, mijnsporen en kasteel Kašperk op de Europe Explorer-kaart.",
    "cta": "Ontdek Kašperské Hory op de kaart",
    "storyTitle": "Goud, een koninklijk kasteel en verhalen uit Šumava",
    "story": "Kašperské Hory ontstond hoog boven het dal van de Otava als mijnnederzetting, waarvan de welvaart eeuwenlang werd bepaald door goud in de heuvels van Šumava. Het goudwassen in beken maakte geleidelijk plaats voor ondergrondse mijnbouw. In de veertiende eeuw groeide de plaats onder de Luxemburgse dynastie uit tot een belangrijk koninklijk mijnbouwcentrum. De oudste schriftelijke vermelding dateert uit 1338; koninklijke privileges bevestigden later haar betekenis en kasteel Kašperk werd het zichtbaarste teken van het koninklijk gezag. Karel IV liet het tussen 1356 en 1361 bouwen om de Beierse grens, de goudmijnen en een nieuwe tak van de Gouden Route naar Passau te beschermen. Het marktplein wordt nog altijd beheerst door de Sint-Margaretakerk, oorspronkelijk gewijd aan Sint-Leonardus, met een gotische kern uit de tweede helft van de veertiende eeuw. Daarnaast staat het renaissance-barokke stadhuis, ontstaan uit een huis dat in 1539 werd verworven. De oudere mijnnederzetting wordt ook herinnerd door de Sint-Nicolaaskerk met vroeggotische fresco’s. Na de Dertigjarige Oorlog nam de goudwinning af en in 1777 werden de mijnactiviteiten beëindigd. Glasbewerking, hout, papier, ambacht en handel werden belangrijker. De stad is bovendien verbonden met schrijver Karel Klostermann; zijn vader werkte hier als arts en was enige tijd burgemeester. De huidige monumentenzone brengt deze historische lagen samen in het berglandschap van het Bohemer Woud.",
    "factLabel": "Wist je dat?",
    "fact": "In de vijftiende eeuw waren er bijna veertig grote goudmijnen actief rond Kašperské Hory.",
    "imageAlt": "Kašperské Hory: historisch marktplein met burgerhuizen",
    "back": "Terug naar Europe Explorer"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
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
  const regionName = region?.localized_names?.[lang] || REGION[lang]
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
    { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Winterberg'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: 49.1438, longitude: 13.5555 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-kasperske-hory')
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:secure_url" content="${PHOTO.src}"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="960">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER / DISCOVER</span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region?.route || '/places/czechia/south-bohemia'}">${escapeHtml(regionName)}</a><span aria-hidden="true">›</span><span aria-current="page">${NAME}</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${NAME}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discoveryHtml}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
