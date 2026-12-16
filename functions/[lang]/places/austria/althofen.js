import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/althofen'
const DESTINATION_ID = 'at-althofen'
const CENTER = { lat: '46.871648', lon: '14.470154', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Altstadt_von_Althofen.jpg/1280px-Altstadt_von_Althofen.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Altstadt_von_Althofen.jpg',
  author: 'Sinnerman',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  width: 1280,
  height: 640
}
const COUNTRY = {
  cs: 'Rakousko', de: 'Österreich', en: 'Austria',
  es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk'
}
const REGION = regionRegistry.regions.find(region => region.id === 'at-kaernten')
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "h1": "Althofen",
    "title": "Althofen – středověké město na návrší v srdci Korutan | Europe Explorer",
    "description": "Objevte Althofen v Korutanech: historické město na návrší, obchod s huttenberským železem a muzeum vynálezce Carla Auera von Welsbach.",
    "kicker": "Korutanské město s výhledem na krajinu Krappfeldu",
    "lead": "Althofen se rozkládá na výrazném návrší nad krajinou Krappfeldu. Jeho historické jádro s úzkými uličkami, podloubími a věžemi připomíná dobu, kdy město prosperovalo z obchodu s korutanským železem.",
    "support": "Prozkoumejte historické centrum, příběh železářského obchodu i další místa Korutan na mapě Europe Exploreru.",
    "cta": "Objevit Althofen na mapě",
    "storyTitle": "Město, které vyrostlo díky železu a obchodu",
    "story": "Althofen má za sebou tisíciletí osídlení. Archeologické nálezy dokládají přítomnost lidí už v neolitu a pozdější osídlení doby bronzové i železné. Název Altenhofen se v písemných pramenech objevuje mezi lety 1041 a 1060. Roku 1268 je Althofen doložen jako trh; v roce 1307 byl trh přesunut z Untermarktu na opevněný Thomasberg. Poloha na obchodních cestách a výhodné postavení při prodeji železa z oblasti Hüttenbergu přinesly městu ve středověku značný význam. V historickém jádru se dochovaly stopy opevnění, věž Annenturm z doby kolem roku 1300 i kostely, které připomínají různé vrstvy místních dějin. Na Thomasbergu stojí gotický farní kostel svatého Tomáše z Canterbury; v Untermarktu najdete románský kostel svaté Cecílie, jehož počátky sahají přibližně do roku 1200. S novější průmyslovou historií je spojen Carl Auer von Welsbach. Jeho vynálezy a podnikání v Treibachu pomohly utvářet hospodářský vývoj města a muzeum v Althofenu uchovává originální přístroje i rekonstruovanou laboratoř. Althofen tak spojuje středověké obchodní dědictví s příběhem vědy a průmyslu.",
    "factLabel": "Věděli jste?",
    "fact": "V roce 1381 salcburský arcibiskup potvrdil právo, podle něhož se železo z panství Hüttenberg, Lölling a Mosinz mělo nejprve přivážet na Horní trh v Althofenu a prodávat tamním měšťanům.",
    "imageAlt": "Panoramatický pohled na historické jádro Althofenu na návrší s kostelem a Annenturmem."
  },
  "de": {
    "locale": "de_AT",
    "h1": "Althofen",
    "title": "Althofen – historische Höhenstadt im Herzen Kärntens | Europe Explorer",
    "description": "Entdecke Althofen in Kärnten: eine historische Stadt auf einem Hügel, den mittelalterlichen Eisenhandel und das Museum des Erfinders Carl Auer von Welsbach.",
    "kicker": "Eine Kärntner Stadt über der Landschaft des Krappfelds",
    "lead": "Althofen liegt auf einem weithin sichtbaren Hügel über dem Krappfeld. Die historische Altstadt mit engen Gassen, Laubengängen und Türmen erinnert an die Zeit, in der der Handel mit Kärntner Eisen den Ort prägte.",
    "support": "Entdecke die Altstadt, die Geschichte des Eisenhandels und weitere Orte Kärntens auf der Europe-Explorer-Karte.",
    "cta": "Althofen auf der Karte entdecken",
    "storyTitle": "Eine Stadt, geprägt von Eisen und Handel",
    "story": "Althofen blickt auf eine jahrtausendealte Besiedlung zurück. Archäologische Funde belegen menschliche Anwesenheit bereits in der Jungsteinzeit sowie Siedlungsspuren aus Bronze- und Eisenzeit. Der Name Altenhofen ist in einer Urkunde aus der Zeit zwischen 1041 und 1060 erstmals belegt. 1268 wird Althofen urkundlich als Markt bezeichnet; 1307 wurde der Markt vom Untermarkt auf den befestigten Thomasberg verlegt. Seine Lage an Handelswegen und die besondere Stellung im Handel mit Eisen aus dem Revier Hüttenberg machten den Ort im Mittelalter bedeutend. In der Altstadt sind Spuren der Befestigung erhalten; der um 1300 errichtete Annenturm und mehrere Kirchen erzählen von den verschiedenen Epochen der Stadt. Auf dem Thomasberg steht die gotische Stadtpfarrkirche zum heiligen Thomas von Canterbury. Im Untermarkt liegt die romanische Cäcilienkirche, deren Baugeschichte bis etwa 1200 zurückreicht. Mit der jüngeren Industriegeschichte ist Carl Auer von Welsbach verbunden. Seine Erfindungen und seine unternehmerischen Aktivitäten in Treibach prägten die wirtschaftliche Entwicklung der Stadt. Das Museum in Althofen bewahrt originale Geräte und zeigt ein rekonstruiertes Laboratorium. So verbindet Althofen mittelalterliches Handelswesen mit der Geschichte von Wissenschaft und Industrie.",
    "factLabel": "Schon gewusst?",
    "fact": "1381 bestätigte der Salzburger Erzbischof das Recht, Eisen aus Hüttenberg, Lölling und Mosinz zuerst auf den Oberen Markt in Althofen zu bringen und dort an Althofener Bürger zu verkaufen.",
    "imageAlt": "Panoramablick auf die historische Altstadt von Althofen auf dem Hügel mit Kirche und Annenturm."
  },
  "en": {
    "locale": "en_AT",
    "h1": "Althofen",
    "title": "Althofen – a historic hilltop town in the heart of Carinthia | Europe Explorer",
    "description": "Discover Althofen in Carinthia: a historic hilltop town shaped by the medieval iron trade and the inventions of Carl Auer von Welsbach.",
    "kicker": "A Carinthian town overlooking the Krappfeld",
    "lead": "Althofen rises on a distinctive hill above the Krappfeld plain. Its historic centre, with narrow lanes, arcades and towers, recalls the period when trade in Carinthian iron helped the town prosper.",
    "support": "Explore the historic centre, the story of the iron trade and other places in Carinthia on the Europe Explorer map.",
    "cta": "Explore Althofen on the map",
    "storyTitle": "A town shaped by iron and trade",
    "story": "Althofen has a history of settlement stretching back thousands of years. Archaeological finds point to human presence in the Neolithic period, followed by traces from the Bronze and Iron Ages. The name Altenhofen first appears in a document dating from between 1041 and 1060. Althofen is recorded as a market in 1268; in 1307 the market was moved from Untermarkt to the fortified Thomasberg. Its position on trading routes and its role in the sale of iron from the Hüttenberg mining district made the town an important commercial centre in the Middle Ages. Remains of the town’s fortifications, the Annenturm tower dating from around 1300 and several historic churches still give the old town its distinctive character. The Gothic parish church of St Thomas of Canterbury stands on Thomasberg, while the Romanesque Church of St Cecilia in Untermarkt dates back to around 1200. A later chapter in Althofen’s story is linked to Carl Auer von Welsbach. His inventions and industrial work in nearby Treibach helped shape the town’s economic development. The Auer von Welsbach Museum preserves original equipment and a reconstructed laboratory. Althofen brings together a medieval trading heritage and a story of science and industry.",
    "factLabel": "Did you know?",
    "fact": "In 1381 the Archbishop of Salzburg confirmed a privilege requiring iron from Hüttenberg, Lölling and Mosinz to be brought first to Althofen’s Upper Market and sold there to local citizens.",
    "imageAlt": "Panoramic view of Althofen’s historic hilltop centre, with its church and Annenturm tower."
  },
  "es": {
    "locale": "es_AT",
    "h1": "Althofen",
    "title": "Althofen – ciudad histórica en una colina de Carintia | Europe Explorer",
    "description": "Descubre Althofen, en Carintia: una ciudad histórica en una colina, marcada por el comercio medieval del hierro y las invenciones de Carl Auer von Welsbach.",
    "kicker": "Una ciudad carintia sobre el paisaje de Krappfeld",
    "lead": "Althofen se alza sobre una colina visible desde la llanura de Krappfeld. Su casco histórico, con callejuelas, soportales y torres, recuerda la época en que el comercio del hierro carintio impulsó la prosperidad local.",
    "support": "Explora el casco histórico, la historia del comercio del hierro y otros lugares de Carintia en el mapa de Europe Explorer.",
    "cta": "Explorar Althofen en el mapa",
    "storyTitle": "Una ciudad forjada por el hierro y el comercio",
    "story": "Althofen cuenta con una historia de asentamiento de varios milenios. Los hallazgos arqueológicos documentan presencia humana desde el Neolítico y vestigios posteriores de las edades del Bronce y del Hierro. El nombre Altenhofen aparece por primera vez en un documento fechado entre 1041 y 1060. Althofen figura como mercado en un documento de 1268; en 1307 el mercado fue trasladado desde Untermarkt al Thomasberg fortificado. Su posición en las rutas comerciales y su papel en la venta del hierro de la zona minera de Hüttenberg dieron importancia económica a la localidad durante la Edad Media. En el casco antiguo aún se reconocen restos de las fortificaciones, la torre Annenturm, levantada hacia 1300, y varias iglesias históricas. En Thomasberg se encuentra la iglesia parroquial gótica de Santo Tomás de Canterbury; en Untermarkt, la iglesia románica de Santa Cecilia, cuyos orígenes se remontan aproximadamente al año 1200. La historia industrial más reciente está vinculada a Carl Auer von Welsbach. Sus inventos y su actividad empresarial en la cercana Treibach contribuyeron al desarrollo económico de la ciudad. El museo de Althofen conserva aparatos originales y una reconstrucción de su laboratorio. Así, Althofen une el legado comercial medieval con la historia de la ciencia y la industria.",
    "factLabel": "¿Sabías que…?",
    "fact": "En 1381 el arzobispo de Salzburgo confirmó el privilegio de llevar primero al Mercado Alto de Althofen el hierro procedente de Hüttenberg, Lölling y Mosinz para venderlo allí a los ciudadanos locales.",
    "imageAlt": "Vista panorámica del casco histórico de Althofen sobre la colina, con la iglesia y la torre Annenturm."
  },
  "fr": {
    "locale": "fr_AT",
    "h1": "Althofen",
    "title": "Althofen – ville historique perchée au cœur de la Carinthie | Europe Explorer",
    "description": "Découvrez Althofen en Carinthie : une ville historique sur une colline, marquée par le commerce médiéval du fer et les inventions de Carl Auer von Welsbach.",
    "kicker": "Une ville carinthienne au-dessus du paysage du Krappfeld",
    "lead": "Althofen s’étend sur une colline bien visible au-dessus du Krappfeld. Son centre historique, avec ses ruelles, ses arcades et ses tours, rappelle l’époque où le commerce du fer carinthien faisait vivre la ville.",
    "support": "Explorez le centre historique, l’histoire du commerce du fer et d’autres lieux de Carinthie sur la carte Europe Explorer.",
    "cta": "Explorer Althofen sur la carte",
    "storyTitle": "Une ville façonnée par le fer et le commerce",
    "story": "Althofen possède une histoire d’occupation qui remonte à plusieurs millénaires. Les découvertes archéologiques attestent une présence humaine dès le Néolithique, puis des traces des âges du bronze et du fer. Le nom Altenhofen apparaît pour la première fois dans un document daté entre 1041 et 1060. Althofen est mentionnée comme marché dans un acte de 1268 ; en 1307, le marché fut transféré de l’Untermarkt vers le Thomasberg fortifié. Sa position sur les routes commerciales et son rôle dans la vente du fer extrait dans la région de Hüttenberg lui donnèrent une grande importance au Moyen Âge. Le centre ancien conserve des traces des fortifications, la tour Annenturm datant d’environ 1300 et plusieurs églises historiques. Sur le Thomasberg se dresse l’église paroissiale gothique Saint-Thomas-de-Canterbury ; dans l’Untermarkt se trouve l’église romane Sainte-Cécile, dont les origines remontent aux environs de 1200. L’histoire industrielle plus récente est liée à Carl Auer von Welsbach. Ses inventions et ses activités à Treibach, tout proche, ont contribué au développement économique de la ville. Le musée d’Althofen conserve des appareils d’origine et un laboratoire reconstitué. Althofen réunit ainsi un héritage commercial médiéval et une histoire de science et d’industrie.",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 1381, l’archevêque de Salzbourg confirma le privilège qui imposait d’apporter d’abord le fer de Hüttenberg, Lölling et Mosinz au marché supérieur d’Althofen pour le vendre aux habitants de la ville.",
    "imageAlt": "Vue panoramique du centre historique d’Althofen sur sa colline, avec l’église et la tour Annenturm."
  },
  "it": {
    "locale": "it_AT",
    "h1": "Althofen",
    "title": "Althofen – città storica su una collina nel cuore della Carinzia | Europe Explorer",
    "description": "Scopri Althofen in Carinzia: una città storica in altura, segnata dal commercio medievale del ferro e dalle invenzioni di Carl Auer von Welsbach.",
    "kicker": "Una città carinziana affacciata sul paesaggio del Krappfeld",
    "lead": "Althofen sorge su una collina ben visibile sopra la pianura del Krappfeld. Il centro storico, con vicoli, portici e torri, richiama il periodo in cui il commercio del ferro carinziano contribuì alla prosperità della città.",
    "support": "Esplora il centro storico, la storia del commercio del ferro e altri luoghi della Carinzia sulla mappa di Europe Explorer.",
    "cta": "Esplora Althofen sulla mappa",
    "storyTitle": "Una città plasmata dal ferro e dal commercio",
    "story": "Althofen vanta una storia di insediamenti che risale a millenni fa. I reperti archeologici attestano la presenza umana già nel Neolitico e successive tracce dell’età del Bronzo e del Ferro. Il nome Altenhofen compare per la prima volta in un documento datato tra il 1041 e il 1060. Althofen è citata come mercato in un atto del 1268; nel 1307 il mercato fu trasferito dall’Untermarkt al Thomasberg fortificato. La posizione lungo le vie commerciali e il ruolo nella vendita del ferro proveniente dal distretto minerario di Hüttenberg resero la città importante nel Medioevo. Nel centro storico restano tracce delle fortificazioni, la torre Annenturm costruita intorno al 1300 e diverse chiese storiche. Sul Thomasberg sorge la chiesa parrocchiale gotica di San Tommaso di Canterbury; nell’Untermarkt si trova la chiesa romanica di Santa Cecilia, le cui origini risalgono circa al 1200. La storia industriale più recente è legata a Carl Auer von Welsbach. Le sue invenzioni e le attività a Treibach, nelle vicinanze, contribuirono allo sviluppo economico della città. Il museo di Althofen conserva apparecchi originali e una ricostruzione del suo laboratorio. Althofen unisce così l’eredità del commercio medievale alla storia della scienza e dell’industria.",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1381 l’arcivescovo di Salisburgo confermò il privilegio per cui il ferro proveniente da Hüttenberg, Lölling e Mosinz doveva essere portato prima al Mercato Superiore di Althofen e venduto ai cittadini locali.",
    "imageAlt": "Veduta panoramica del centro storico di Althofen sulla collina, con la chiesa e la torre Annenturm."
  },
  "nl": {
    "locale": "nl_AT",
    "h1": "Althofen",
    "title": "Althofen – historische heuvelstad in het hart van Karinthië | Europe Explorer",
    "description": "Ontdek Althofen in Karinthië: een historische stad op een heuvel, gevormd door de middeleeuwse ijzerhandel en de uitvindingen van Carl Auer von Welsbach.",
    "kicker": "Een Karinthische stad boven het landschap van het Krappfeld",
    "lead": "Althofen ligt op een opvallende heuvel boven het Krappfeld. De historische binnenstad met smalle straatjes, arcaden en torens herinnert aan de tijd waarin de handel in Karinthisch ijzer de plaats welvaart bracht.",
    "support": "Ontdek de historische binnenstad, de geschiedenis van de ijzerhandel en andere plekken in Karinthië op de Europe Explorer-kaart.",
    "cta": "Ontdek Althofen op de kaart",
    "storyTitle": "Een stad gevormd door ijzer en handel",
    "story": "Althofen kent een bewoningsgeschiedenis van duizenden jaren. Archeologische vondsten wijzen op menselijke aanwezigheid in het neolithicum en op latere sporen uit de brons- en ijzertijd. De naam Altenhofen verschijnt voor het eerst in een oorkonde uit de periode tussen 1041 en 1060. In 1268 wordt Althofen als markt vermeld; in 1307 werd de markt verplaatst van Untermarkt naar de versterkte Thomasberg. De ligging aan handelsroutes en de rol bij de verkoop van ijzer uit het mijngebied rond Hüttenberg maakten de plaats in de middeleeuwen belangrijk. In de oude binnenstad zijn resten van de verdedigingswerken bewaard gebleven, evenals de Annenturm uit omstreeks 1300 en verschillende historische kerken. Op de Thomasberg staat de gotische parochiekerk van Sint-Thomas van Canterbury; in Untermarkt bevindt zich de romaanse Cäcilienkirche, waarvan de geschiedenis teruggaat tot ongeveer 1200. Een later hoofdstuk in de geschiedenis van Althofen is verbonden met Carl Auer von Welsbach. Zijn uitvindingen en industriële activiteiten in het nabijgelegen Treibach hielpen de economische ontwikkeling van de stad vorm te geven. Het museum in Althofen bewaart originele apparaten en een nagebouwd laboratorium. Zo brengt Althofen middeleeuws handelsverleden samen met de geschiedenis van wetenschap en industrie.",
    "factLabel": "Wist je dat?",
    "fact": "In 1381 bevestigde de aartsbisschop van Salzburg het privilege dat ijzer uit Hüttenberg, Lölling en Mosinz eerst naar de Bovenmarkt van Althofen moest worden gebracht om daar aan plaatselijke burgers te worden verkocht.",
    "imageAlt": "Panoramisch uitzicht op de historische binnenstad van Althofen op de heuvel, met de kerk en de Annenturm."
  }
}

function mapUrl(lang) {
  return '/?view=map&country=AT&lat=' + CENTER.lat + '&lon=' + CENTER.lon + '&zoom=' + CENTER.zoom + '&lang=' + lang
}
function breadcrumbHtml(lang) {
  const regionName = REGION?.localized_names?.[lang] || 'Kärnten'
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION.route + '">' + escapeHtml(regionName) + '</a><span aria-hidden="true">›</span><span aria-current="page">Althofen</span></nav>'
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Althofen',
      alternateName: ['Althofen in Kärnten', 'Altenhofen'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Sankt Veit an der Glan, Carinthia, Austria' },
      address: { '@type': 'PostalAddress', addressLocality: 'Althofen', addressRegion: 'Carinthia', addressCountry: 'AT' },
      geo: { '@type': 'GeoCoordinates', latitude: 46.871648, longitude: 14.470154 },
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      sameAs: [
        'https://althofen.gv.at/unser-althofen/chronik',
        'https://althofen.gv.at/unser-althofen/ueber-die-gemeinde',
        'https://althofen.gv.at/buergerservice/museum',
        'https://www.kaernten.at/reiseziele/orte/althofen/',
        PHOTO.filePage
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: REGION.localized_names[lang], item: SITE + '/' + lang + REGION.route },
        { '@type': 'ListItem', position: 3, name: 'Althofen', item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '"><meta property="og:image:type" content="image/jpeg">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style></head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.h1) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer') + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
