import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/obernberg-am-inn'
const DESTINATION_ID = 'at-obernberg-am-inn'
const CENTER = { lat: '48.321698', lon: '13.335509', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const HISTORY_URL = 'https://www.obernberg.at/Leben_in_Obernberg/Geschichtliches/Geschichtliche_Jahreszahlen'
const TOURISM_URL = 'https://www.oberoesterreich.at/service/reise-ideen/oesterreich-stadt-ort/detail/430001108/obernberg-am-inn.html'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Obernberg_aI_Marktplatz_mit_Kirche.jpg/1280px-Obernberg_aI_Marktplatz_mit_Kirche.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Obernberg_aI_Marktplatz_mit_Kirche.jpg',
  author: 'Isiwal',
  license: 'CC BY-SA 3.0 AT',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/at/deed.en',
  width: 1280,
  height: 853
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Obernberg am Inn – rokokové náměstí a hradní areál nad Innem | Europe Explorer",
    "description": "Objevte Obernberg am Inn: historické náměstí s rokokovými fasádami, Burg Obernberg, sokolnictví a výhledy na řeku Inn.",
    "kicker": "Rokokové městečko nad řekou Inn",
    "lead": "Obernberg am Inn spojuje pestré historické náměstí, příběh říčního obchodu a hradní areál s vyhlídkovou věží nad rakousko-bavorským pohraničím.",
    "support": "Prozkoumejte historické náměstí, Burg Obernberg i okolí řeky Inn na interaktivní mapě Europe Exploreru.",
    "cta": "Prozkoumat Obernberg na mapě",
    "storyTitle": "Tržní městečko utvářené řekou Inn",
    "factLabel": "Věděli jste?",
    "fact": "Právě v Obernbergu působil kněz a básník Anton Reidinger, autor známé rakouské koledy „Es wird scho glei dumpa“.",
    "imageAlt": "Barevné rokokové domy a kostelní věž na historickém náměstí v Obernbergu am Inn.",
    "back": "Zpět na průvodce Horním Rakouskem",
    "historyLink": "Oficiální přehled dějin městečka",
    "tourismLink": "Turistický portrét Obernbergu am Inn",
    "story": "Obernberg am Inn se zvedá nad řekou Inn, kde se potkávaly obchodní cesty s říční plavbou. Roku 955 je zde doložena pevnost Obernperge; roku 1192 přešla oblast pod pasovské biskupství a v roce 1276 získala od krále Rudolfa tržní právo. Clo a voroplavba se solí, dřevem a obilím přinesly prosperitu. Půdorys Starého a Nového trhu dodnes připomíná historické obchodní centrum. Požár roku 1640 však zničil téměř celý trh i kostel. Obnova vtiskla náměstí barokní a rokokový ráz, patrný na štukových fasádách domů Wörndlehaus, Apothekerhaus a Schiffmeisterhaus, spojených s Johannem Baptistou Modlerem. Nad městem leží areál Burg Obernberg s Kunsthausem, zahradou, sokolnictvím a vyhlídkovou věží eINNblick. Výhled na Inn vysvětluje strategickou hodnotu zdejší polohy pro obchod i obranu."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Obernberg am Inn – Rokoko-Marktplatz und Burgareal am Inn | Europe Explorer",
    "description": "Entdecken Sie Obernberg am Inn: den historischen Marktplatz mit Rokokofassaden, das Burgareal, Falknerei und Ausblicke auf den Inn.",
    "kicker": "Ein Rokoko-Markt über dem Inn",
    "lead": "Obernberg am Inn verbindet einen farbenprächtigen historischen Marktplatz mit der Geschichte des Flusshandels und einem Burgareal samt Aussichtsturm über dem Inn.",
    "support": "Entdecken Sie den Marktplatz, das Burgareal und die Umgebung des Inns auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Obernberg auf der Karte entdecken",
    "storyTitle": "Ein Marktort, geprägt vom Inn",
    "factLabel": "Schon gewusst?",
    "fact": "In Obernberg wirkte der Priester und Mundartdichter Anton Reidinger, der das bekannte Weihnachtslied „Es wird scho glei dumpa“ verfasste.",
    "imageAlt": "Farbenfrohe Rokokohäuser und Kirchturm am historischen Marktplatz von Obernberg am Inn.",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "historyLink": "Offizielle Chronik des Marktes",
    "tourismLink": "Touristisches Porträt von Obernberg am Inn",
    "story": "Obernberg am Inn liegt auf einer Terrasse über dem Inn, an Handelswegen und am Inn. 955 ist die Festung Obernperge belegt; 1192 kam das Gebiet an das Hochstift Passau, 1276 verlieh König Rudolf das Marktrecht. Zölle und Flößerei mit Salz, Holz und Getreide brachten Wohlstand. Die Form von Altem und Neuem Markt ist bis heute erkennbar. Ein Großbrand zerstörte 1640 fast den gesamten Markt und die Kirche. Beim Wiederaufbau entstand das barocke Ortsbild mit Rokoko-Akzenten. Besonders auffällig sind die Stuckfassaden von Wörndlehaus, Apothekerhaus und Schiffmeisterhaus, verbunden mit Johann Baptist Modler. Oberhalb liegt das Burgareal Obernberg mit Kunsthaus, Garten, Falknerei und Aussichtsturm eINNblick. Der Blick über den Inn zeigt die Bedeutung der erhöhten Lage für Handel und Schutz."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Obernberg am Inn – a Rococo market square and castle grounds above the Inn | Europe Explorer",
    "description": "Explore Obernberg am Inn, with its Rococo façades, historic market square, Burg Obernberg, falconry and views over the Inn.",
    "kicker": "A Rococo market town above the Inn",
    "lead": "Obernberg am Inn brings together a colourful historic square, the legacy of river trade and castle grounds with an observation tower above the Inn.",
    "support": "Explore the historic square, Burg Obernberg and the riverside setting on the interactive Europe Explorer map.",
    "cta": "Explore Obernberg on the map",
    "storyTitle": "A market town shaped by the Inn",
    "factLabel": "Did you know?",
    "fact": "The priest and dialect poet Anton Reidinger lived and worked in Obernberg, where he wrote the much-loved Christmas carol “Es wird scho glei dumpa”.",
    "imageAlt": "Colourful Rococo façades and the parish church tower on the historic square in Obernberg am Inn.",
    "back": "Back to the Upper Austria guide",
    "historyLink": "Official chronology of the market town",
    "tourismLink": "Obernberg am Inn tourism profile",
    "story": "Obernberg am Inn stands on a terrace above the river, on the historic Inn trade route. A fortress called Obernperge is recorded in 955; the area passed to Passau in 1192, and King Rudolf granted market rights in 1276. Toll revenue and rafting salt, timber and grain brought prosperity. The Old and New Market squares still preserve the historic layout. A fire in 1640 destroyed almost the entire market and its church. Rebuilding gave the town its Baroque and Rococo character, seen in the stucco façades of the Wörndlehaus, Apothekerhaus and Schiffmeisterhaus, associated with Johann Baptist Modler. Above the town, Burg Obernberg has an art house, gardens, falconry and the eINNblick tower. The view across the Inn explains the importance of its riverside position for trade and defence."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Obernberg am Inn – plaza rococó y recinto del castillo junto al Inn | Europe Explorer",
    "description": "Descubre Obernberg am Inn: una plaza histórica con fachadas rococó, Burg Obernberg, cetrería y vistas al río Inn.",
    "kicker": "Un mercado rococó sobre el río Inn",
    "lead": "Obernberg am Inn reúne una plaza histórica de fachadas coloridas, la memoria del comercio fluvial y un recinto fortificado con torre panorámica sobre el Inn.",
    "support": "Explora la plaza histórica, Burg Obernberg y el entorno del río en el mapa interactivo de Europe Explorer.",
    "cta": "Explorar Obernberg en el mapa",
    "storyTitle": "Un mercado histórico ligado al Inn",
    "factLabel": "¿Sabías que…?",
    "fact": "El sacerdote y poeta dialectal Anton Reidinger vivió y trabajó en Obernberg, donde escribió el popular villancico «Es wird scho glei dumpa».",
    "imageAlt": "Fachadas rococó de colores y torre de la iglesia en la plaza histórica de Obernberg am Inn.",
    "back": "Volver a la guía de Alta Austria",
    "historyLink": "Cronología oficial del mercado",
    "tourismLink": "Perfil turístico de Obernberg am Inn",
    "story": "Obernberg am Inn se alza sobre una terraza junto al Inn, en antiguas rutas comerciales. En 955 se menciona Obernperge; en 1192 el territorio pasó al principado episcopal de Passau y en 1276 el rey Rodolfo concedió derechos de mercado. Los peajes y el transporte fluvial impulsaron su prosperidad. Las plazas del Mercado Antiguo y Nuevo conservan aquel trazado. Un incendio destruyó en 1640 gran parte del mercado y la iglesia. La reconstrucción dio al lugar su carácter barroco y rococó, visible en las fachadas de estuco de Wörndlehaus, Apothekerhaus y Schiffmeisterhaus, obra vinculada a Johann Baptist Modler. En lo alto, Burg Obernberg reúne casa de arte, jardines, cetrería y la torre eINNblick. La vista sobre el Inn recuerda su valor comercial y defensivo."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Obernberg am Inn – place rococo et domaine du château au bord de l’Inn | Europe Explorer",
    "description": "Découvrez Obernberg am Inn : place historique aux façades rococo, domaine de Burg Obernberg, fauconnerie et vues sur l’Inn.",
    "kicker": "Un bourg rococo au-dessus de l’Inn",
    "lead": "Obernberg am Inn associe une place historique aux façades colorées, l’héritage du commerce fluvial et un domaine fortifié avec tour panoramique.",
    "support": "Explorez la place historique, Burg Obernberg et les rives de l’Inn sur la carte interactive Europe Explorer.",
    "cta": "Explorer Obernberg sur la carte",
    "storyTitle": "Un bourg façonné par l’Inn",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le prêtre et poète dialectal Anton Reidinger a vécu et travaillé à Obernberg, où il a écrit le célèbre chant de Noël « Es wird scho glei dumpa ».",
    "imageAlt": "Façades rococo colorées et clocher de l’église sur la place historique d’Obernberg am Inn.",
    "back": "Retour au guide de Haute-Autriche",
    "historyLink": "Chronologie officielle du bourg",
    "tourismLink": "Présentation touristique d’Obernberg am Inn",
    "story": "Obernberg am Inn s’élève sur une terrasse au-dessus de l’Inn, sur les anciennes routes commerciales de l’Inn. Une forteresse nommée Obernperge est attestée en 955 ; le territoire passa à Passau en 1192, puis le roi Rodolphe accorda des droits de marché en 1276. Péages et transport fluvial firent sa prospérité. Les deux places conservent ce tracé. Un incendie détruisit presque tout le marché et l’église en 1640. La reconstruction donna au bourg son caractère baroque et rococo, visible sur les façades en stuc du Wörndlehaus, de l’Apothekerhaus et du Schiffmeisterhaus, liées à Johann Baptist Modler. Au-dessus, Burg Obernberg réunit maison des arts, jardins, fauconnerie et tour eINNblick. La vue sur l’Inn rappelle le rôle commercial et défensif du site."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Obernberg am Inn – piazza rococò e area del castello sopra l’Inn | Europe Explorer",
    "description": "Scopri Obernberg am Inn: la piazza storica con facciate rococò, Burg Obernberg, falconeria e panorami sul fiume Inn.",
    "kicker": "Un borgo rococò sopra il fiume Inn",
    "lead": "Obernberg am Inn unisce una piazza storica dai colori vivaci, la memoria del commercio fluviale e un’area castellana con torre panoramica sull’Inn.",
    "support": "Esplora la piazza storica, Burg Obernberg e il paesaggio del fiume sulla mappa interattiva di Europe Explorer.",
    "cta": "Esplora Obernberg sulla mappa",
    "storyTitle": "Un borgo di mercato plasmato dall’Inn",
    "factLabel": "Lo sapevi?",
    "fact": "Il sacerdote e poeta dialettale Anton Reidinger visse e operò a Obernberg, dove scrisse il celebre canto natalizio «Es wird scho glei dumpa».",
    "imageAlt": "Facciate rococò colorate e campanile della chiesa sulla piazza storica di Obernberg am Inn.",
    "back": "Torna alla guida dell’Alta Austria",
    "historyLink": "Cronologia ufficiale del borgo",
    "tourismLink": "Profilo turistico di Obernberg am Inn",
    "story": "Obernberg am Inn sorge su una terrazza sopra l’Inn, dove si incontravano vie commerciali e navigazione fluviale. Nel 955 è attestata la fortezza di Obernperge; nel 1192 il territorio passò a Passau e nel 1276 il re Rodolfo concesse i diritti di mercato. Dazi e trasporto di sale, legname e cereali portarono prosperità. Le piazze del Mercato Vecchio e Nuovo conservano quell’impianto. Un incendio nel 1640 distrusse quasi tutto il mercato e la chiesa. La ricostruzione diede al borgo il carattere barocco e rococò, visibile nelle facciate in stucco del Wörndlehaus, dell’Apothekerhaus e dello Schiffmeisterhaus, legate a Johann Baptist Modler. In alto, Burg Obernberg comprende casa d’arte, giardini, falconeria e torre eINNblick. La vista sull’Inn ricorda il valore del luogo per commercio e difesa."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Obernberg am Inn – rococoplein en burchtterrein boven de Inn | Europe Explorer",
    "description": "Ontdek Obernberg am Inn: een historisch plein met rococogevels, Burg Obernberg, valkerij en uitzicht over de Inn.",
    "kicker": "Een rococomarktstadje boven de Inn",
    "lead": "Obernberg am Inn combineert een kleurrijk historisch marktplein, de geschiedenis van de rivierhandel en een burchtterrein met uitkijktoren boven de Inn.",
    "support": "Verken het historische plein, Burg Obernberg en het landschap langs de Inn op de interactieve kaart van Europe Explorer.",
    "cta": "Ontdek Obernberg op de kaart",
    "storyTitle": "Een marktstadje gevormd door de Inn",
    "factLabel": "Wist je dat?",
    "fact": "De priester en dialectdichter Anton Reidinger woonde en werkte in Obernberg; hier schreef hij het bekende kerstlied ‘Es wird scho glei dumpa’.",
    "imageAlt": "Kleurrijke rococogevels en de kerktoren aan het historische marktplein van Obernberg am Inn.",
    "back": "Terug naar de gids van Opper-Oostenrijk",
    "historyLink": "Officiële historische tijdlijn",
    "tourismLink": "Toeristisch portret van Obernberg am Inn",
    "story": "Obernberg am Inn ligt op een terras boven de rivier, waar handelsroutes en scheepvaart op de Inn samenkwamen. In 955 wordt Obernperge vermeld; in 1192 kwam het gebied bij Passau en in 1276 verleende koning Rudolf marktrechten. Tolinkomsten en vervoer van zout, hout en graan brachten welvaart. De Oude en Nieuwe Markt bewaren de historische structuur. Een brand verwoestte in 1640 vrijwel de hele markt en de kerk. De heropbouw gaf het plaatsje zijn barokke en rococo-uitstraling, zichtbaar in de stucgevels van het Wörndlehaus, Apothekerhaus en Schiffmeisterhaus, verbonden met Johann Baptist Modler. Boven het centrum ligt Burg Obernberg met kunsthuis, tuinen, valkerij en de uitkijktoren eINNblick. Het uitzicht over de Inn verklaart het belang van deze ligging voor handel en verdediging."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon,
    zoom: CENTER.zoom, lang
  }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) {
    return new Response('Not found', {
      status: 404,
      headers: { 'content-type': 'text/plain; charset=utf-8' }
    })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow">' +
    '<a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a>' +
    '<span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a>' +
    '<span aria-hidden="true">›</span><span aria-current="page">Obernberg am Inn</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Obernberg am Inn',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.321698, longitude: 13.335509 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Obernberg am Inn', item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const style = "@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');" +
    ":root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}" +
    ".topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}" +
    ".hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}" +
    ".story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.story-link{margin:0 0 20px;font-size:14px;line-height:1.7}.story-link a{color:#f2a65a;text-decoration:none;border-bottom:1px solid #f2a65a66}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}" +
    "@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}"
  const html = '<!doctype html><html lang="' + lang + '"><head>' +
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">' +
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates +
    '<meta name="robots" content="index,follow,max-image-preview:large">' +
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '"><meta property="og:image:type" content="image/jpeg">' +
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">' +
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script><style>' + style + '</style></head><body><div class="shell">' +
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>' +
    '<main><section class="hero">' + breadcrumb + '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>Obernberg am Inn</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>' +
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="853" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>' +
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><p class="story-link"><a href="' + HISTORY_URL + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.historyLink) + ' ↗</a> · <a href="' + TOURISM_URL + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.tourismLink) + ' ↗</a></p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>' +
    discovery + '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
