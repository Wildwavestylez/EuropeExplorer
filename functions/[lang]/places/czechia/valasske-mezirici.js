import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/valasske-mezirici'
const CENTER = { lat: '49.471944', lon: '17.971667', zoom: '17' }
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Vala%C5%A1sk%C3%A9_Mezi%C5%99%C3%AD%C4%8D%C3%AD%2C_n%C3%A1m%C4%9Bst%C3%AD_jih.JPG/960px-Vala%C5%A1sk%C3%A9_Mezi%C5%99%C3%AD%C4%8D%C3%AD%2C_n%C3%A1m%C4%9Bst%C3%AD_jih.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Vala%C5%A1sk%C3%A9_Mezi%C5%99%C3%AD%C4%8D%C3%AD,_n%C3%A1m%C4%9Bst%C3%AD_jih.JPG',
  author: 'Palickap',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia',
  fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  cs: 'Střední Morava', de: 'Mittelmähren', en: 'Central Moravia',
  es: 'Moravia Central', fr: 'Moravie centrale',
  it: 'Moravia centrale', nl: 'Centraal-Moravië'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Valašské Meziříčí – město dvou zámků a živé valašské tradice | Europe Explorer",
    "description": "Objevte Valašské Meziříčí: dva historické zámky, soutok Bečev, Moravskou gobelínovou manufakturu i příběh města, které vzniklo spojením Meziříčí a Krásna.",
    "kicker": "Město dvou břehů, dvou zámků a valašských příběhů",
    "lead": "Na soutoku Rožnovské a Vsetínské Bečvy se potkávají dvě někdejší města, dvě zámecké historie a řemeslná tradice, která stále žije. Valašské Meziříčí je přirozenou branou do Valašska a Beskyd.",
    "support": "Na mapě Europe Exploreru můžete objevovat historické centrum, oba zámky i zajímavá místa v okolní valašské krajině.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Dvě města, která spojila až řeka a čas",
    "story": "Meziříčí se v pramenech připomíná roku 1297, zatímco na protějším břehu Bečvy rostlo samostatné Krásno. Řeka po staletí oddělovala dvě sídla s vlastními radnicemi i obchodem; spojila je až roku 1924. Proto má dnešní Valašské Meziříčí dvě zámecké dominanty. Stavbu zámku Žerotínů zahájil roku 1538 Jan z Pernštejna a později jej převzali Žerotínové. Na druhém břehu stojí zámek Kinských, empírové panské sídlo, v němž dnes sídlí Muzeum regionu Valašsko. Jeho park doplňuje muzejní expozice i kulturní program. Město však není jen příběhem šlechty. Moravská gobelínová manufaktura zde udržuje umění tkaní a restaurování nástěnných koberců; hvězdárna zase uchovává historickou dřevěnou Ballnerovu budovu z roku 1929. Valmez tak spojuje dvě stará města, živé řemeslo a bránu do Valašska i Beskyd.",
    "factLabel": "Věděli jste?",
    "fact": "Valašské Meziříčí vzniklo roku 1924 spojením dvou dříve samostatných sídel – Meziříčí a Krásna nad Bečvou.",
    "imageAlt": "Historické náměstí ve Valašském Meziříčí",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Valašské Meziříčí – zwei Schlösser und lebendige walachische Tradition | Europe Explorer",
    "description": "Entdecken Sie Valašské Meziříčí mit zwei historischen Schlössern, dem Zusammenfluss der Bečva, der Gobelinmanufaktur und seiner Entstehung aus Meziříčí und Krásno.",
    "kicker": "Eine Stadt aus zwei Ufern, zwei Schlössern und walachischen Geschichten",
    "lead": "Am Zusammenfluss von Rožnovská und Vsetínská Bečva begegnen sich zwei einst selbstständige Orte, zwei Schlossgeschichten und ein lebendiges Handwerkserbe. Valašské Meziříčí ist das Tor zur Walachei und den Beskiden.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, beide Schlösser und besondere Orte in der walachischen Landschaft.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Zwei Orte, die erst 1924 vereint wurden",
    "story": "Meziříčí ist seit 1297 belegt; am gegenüberliegenden Ufer der Bečva entstand Krásno. Der Fluss trennte jahrhundertelang zwei Orte mit eigenen Rathäusern und Handel. Erst 1924 wurden sie vereint. Deshalb besitzt Valašské Meziříčí zwei Schlösser. Den Bau des Schlosses Žerotín begann 1538 Johann von Pernstein; später gehörte es der Familie Žerotín. Auf der anderen Flussseite steht das Schloss Kinský, ein Herrenhaus im Empirestil und heute Sitz des Museums der Region Valašsko. Der Park ergänzt Ausstellungen und Kulturveranstaltungen. Auch Handwerk prägt die Stadt: In der Mährischen Gobelinmanufaktur werden Wandteppiche gewebt und restauriert. Die Sternwarte bewahrt das hölzerne Ballner-Gebäude von 1929. Valmez verbindet zwei alte Siedlungen und ist ein Tor zur Walachei und den Beskiden.",
    "factLabel": "Schon gewusst?",
    "fact": "Valašské Meziříčí entstand 1924 durch den Zusammenschluss der zuvor selbstständigen Orte Meziříčí und Krásno nad Bečvou.",
    "imageAlt": "Historischer Marktplatz in Valašské Meziříčí",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Valašské Meziříčí – two chateaux and the living traditions of Wallachia | Europe Explorer",
    "description": "Explore Valašské Meziříčí, with two historic chateaux, the meeting of the Bečva rivers, a tapestry manufactory and the story of two towns united in 1924.",
    "kicker": "A town of two riverbanks, two chateaux and Wallachian stories",
    "lead": "At the meeting of the Rožnovská and Vsetínská Bečva, two former towns, two chateau histories and a living craft tradition come together. Valašské Meziříčí is a natural gateway to Wallachia and the Beskydy Mountains.",
    "support": "Explore the historic centre, both chateaux and places across the surrounding Wallachian landscape on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "Two towns joined into one",
    "story": "Meziříčí appears in records in 1297; across the Bečva, the separate town of Krásno developed. For centuries the river divided two communities with their own town halls and trade. They united only in 1924. This is why Valašské Meziříčí has two distinctive chateaux. Construction of the Žerotín Chateau began in 1538 under Jan of Pernštejn; it later passed to the Žerotín family. Across the river, Kinský Chateau is an Empire-style manor and now houses the Museum of the Valašsko Region. The town also preserves traditional craft: the Moravian Tapestry Manufactory weaves and restores wall tapestries. The observatory keeps the historic wooden Ballner building from 1929. Valmez links two old settlements and opens the way to Wallachia and the Beskydy Mountains.",
    "factLabel": "Did you know?",
    "fact": "Valašské Meziříčí was formed in 1924 by joining two formerly independent settlements: Meziříčí and Krásno nad Bečvou.",
    "imageAlt": "Historic square in Valašské Meziříčí",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Valašské Meziříčí – dos castillos y tradiciones vivas de Valaquia | Europe Explorer",
    "description": "Descubre Valašské Meziříčí, sus dos castillos históricos, la confluencia de los ríos Bečva, la manufactura de tapices y la unión de dos localidades en 1924.",
    "kicker": "Una ciudad de dos orillas, dos castillos y relatos valacos",
    "lead": "En la confluencia de los ríos Rožnovská y Vsetínská Bečva se encuentran dos antiguas localidades, dos historias señoriales y una tradición artesanal aún viva. Valašské Meziříčí es la puerta natural a Valaquia y los Beskides.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, los dos castillos y los lugares destacados del paisaje valaco.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Dos localidades unidas en una sola ciudad",
    "story": "Meziříčí aparece en documentos desde 1297; al otro lado del río Bečva creció la localidad independiente de Krásno. Durante siglos, el río separó dos comunidades con sus propios ayuntamientos. No se unieron hasta 1924. Por eso, Valašské Meziříčí conserva dos castillos destacados. La construcción del castillo de Žerotín comenzó en 1538 por iniciativa de Jan de Pernštejn y más tarde pasó a la familia Žerotín. En la otra orilla se encuentra el castillo de Kinský, una residencia de estilo Imperio que hoy alberga el Museo de la Región de Valašsko. La Manufactura Morava de Tapices teje y restaura tapices murales. El observatorio conserva el histórico edificio de madera Ballner, de 1929. Valmez une dos antiguos núcleos y abre el camino hacia Valaquia y los Beskides.",
    "factLabel": "¿Sabías que…?",
    "fact": "Valašské Meziříčí nació en 1924 al unirse dos localidades que hasta entonces eran independientes: Meziříčí y Krásno nad Bečvou.",
    "imageAlt": "Plaza histórica de Valašské Meziříčí",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Valašské Meziříčí – deux châteaux et les traditions vivantes de Valachie | Europe Explorer",
    "description": "Découvrez Valašské Meziříčí, ses deux châteaux, la confluence des rivières Bečva, sa manufacture de tapisseries et l’histoire de deux bourgs réunis en 1924.",
    "kicker": "Une ville de deux rives, de deux châteaux et d’histoires valaques",
    "lead": "Au confluent des rivières Rožnovská et Vsetínská Bečva se rencontrent deux anciennes communes, deux histoires seigneuriales et un artisanat toujours vivant. Valašské Meziříčí ouvre naturellement la route vers la Valachie morave et les Beskides.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, les deux châteaux et les lieux remarquables du paysage valaque.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Deux bourgs réunis en une seule ville",
    "story": "Meziříčí est mentionnée dès 1297, tandis que le bourg indépendant de Krásno se développait sur l’autre rive de la Bečva. Pendant des siècles, la rivière a séparé deux communautés dotées de leurs propres mairies et activités commerciales. Leur réunion n’a eu lieu qu’en 1924. La construction du château des Žerotín a commencé en 1538 sous Jan de Pernštejn, avant de passer à la famille Žerotín. Sur l’autre rive se trouve le château des Kinský, demeure de style Empire qui abrite aujourd’hui le Musée de la région de Valašsko. La Manufacture morave de tapisseries tisse et restaure des tapisseries murales. L’observatoire conserve le bâtiment historique en bois de Ballner, datant de 1929. Valmez relie deux anciens bourgs et ouvre la route vers la Valachie morave et les Beskides.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Valašské Meziříčí est née en 1924 de la réunion de deux localités auparavant indépendantes : Meziříčí et Krásno nad Bečvou.",
    "imageAlt": "Place historique de Valašské Meziříčí",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Valašské Meziříčí – due castelli e le tradizioni vive della Valašsko | Europe Explorer",
    "description": "Scopri Valašské Meziříčí, i suoi due castelli storici, la confluenza dei fiumi Bečva, la manifattura di arazzi e la storia di due centri uniti nel 1924.",
    "kicker": "Una città di due rive, due castelli e storie della Valašsko",
    "lead": "Alla confluenza della Rožnovská e della Vsetínská Bečva si incontrano due antichi centri, due storie di castelli e una tradizione artigianale ancora viva. Valašské Meziříčí è la porta naturale verso la Valašsko e i Beschidi.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico, i due castelli e i luoghi più interessanti del paesaggio circostante.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Due centri riuniti in un’unica città",
    "story": "Meziříčí è citata nei documenti già nel 1297, mentre sull’altra riva della Bečva cresceva il centro autonomo di Krásno. Per secoli il fiume divise due comunità, ciascuna con il proprio municipio e i propri commerci; l’unione avvenne soltanto nel 1924. Per questo Valašské Meziříčí possiede due castelli caratteristici. La costruzione del castello degli Žerotín iniziò nel 1538 per volontà di Jan di Pernštejn e in seguito passò alla famiglia Žerotín. Sull’altra sponda sorge il castello dei Kinský, residenza in stile Impero che oggi ospita il Museo della regione della Valašsko. La Manifattura morava degli arazzi tesse e restaura arazzi da parete. L’osservatorio conserva lo storico edificio ligneo Ballner del 1929. Valmez unisce due antichi centri e apre la strada alla Valašsko e ai Beschidi.",
    "factLabel": "Lo sapevi?",
    "fact": "Valašské Meziříčí nacque nel 1924 dall’unione di due località prima indipendenti: Meziříčí e Krásno nad Bečvou.",
    "imageAlt": "Piazza storica di Valašské Meziříčí",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Valašské Meziříčí – twee kastelen en levende Wallachijse tradities | Europe Explorer",
    "description": "Ontdek Valašské Meziříčí met twee historische kastelen, de samenvloeiing van de Bečva-rivieren, een tapijtenatelier en het verhaal van twee plaatsen die in 1924 samengingen.",
    "kicker": "Een stad van twee oevers, twee kastelen en Wallachijse verhalen",
    "lead": "Bij de samenvloeiing van de Rožnovská en Vsetínská Bečva komen twee voormalige stadjes, twee kasteelgeschiedenissen en levend ambacht samen. Valašské Meziříčí is een natuurlijke toegangspoort tot Valašsko en het Beskydygebergte.",
    "support": "Ontdek op de Europe Explorer-kaart het historische centrum, beide kastelen en bijzondere plekken in het omliggende landschap.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Twee plaatsen werden één stad",
    "story": "Meziříčí wordt al in 1297 genoemd; aan de overkant van de Bečva groeide het zelfstandige Krásno. Eeuwenlang scheidde de rivier twee plaatsen met eigen stadhuizen en handelsleven. Pas in 1924 werden ze samengevoegd. Daarom heeft Valašské Meziříčí twee markante kastelen. De bouw van het Žerotín-kasteel begon in 1538 onder Jan van Pernštejn; later kwam het in handen van de familie Žerotín. Aan de andere oever staat het Kinský-kasteel, een herenhuis in empirestijl waar nu het Museum van de regio Valašsko is gevestigd. De Moravische Tapijtenmanufactory weeft en restaureert wandtapijten. De sterrenwacht bewaart het historische houten Ballner-gebouw uit 1929. Valmez verbindt twee oude nederzettingen en vormt een toegangspoort tot Valašsko en het Beskydygebergte.",
    "factLabel": "Wist je dat?",
    "fact": "Valašské Meziříčí ontstond in 1924 door de samenvoeging van twee voorheen zelfstandige plaatsen: Meziříčí en Krásno nad Bečvou.",
    "imageAlt": "Historisch plein in Valašské Meziříčí",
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

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<a href="/' + lang + '/places/czechia/central-moravia">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Valašské Meziříčí</span></nav>'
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
      name: 'Valašské Meziříčí',
      alternateName: ['Valmez', 'Wallachisch Meseritsch'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Vsetín District, Zlín Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.471944, longitude: 17.971667 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/czechia/central-moravia' },
        { '@type': 'ListItem', position: 3, name: 'Valašské Meziříčí', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-valasske-mezirici')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">',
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
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Valašské Meziříčí</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="3968" height="2976" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
