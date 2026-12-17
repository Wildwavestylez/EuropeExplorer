import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/paznauntal-ischgl'
const DESTINATION_ID = 'at-paznauntal-ischgl'
const CENTER = { lat: '47.0150', lon: '10.2900', zoom: '10' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/tirol-region'
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ischgl_01.jpg?width=1280',
  filePage: 'https://pid.volare.vorarlberg.at/o:40222',
  author: 'Basotxerri',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1280,
  height: 961
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  cs: {
    locale: 'cs_AT', country: 'Rakousko', region: 'Tyrolsko',
    title: 'Paznauntal a Ischgl – čtyři alpské obce v údolí Paznaun | Europe Explorer',
    description: 'Poznejte Paznaun v západním Tyrolsku: Ischgl, Galtür, Kappl a See, horské štíty Silvretty, turistické stezky i zimní sport.',
    kicker: 'Čtyři horské obce, jedno výrazné alpské údolí',
    lead: 'Paznaun se vine západním Tyrolskem mezi vysokými štíty Silvretty a Verwallu. Ischgl je jeho nejznámější tváří, ale charakter údolí dotvářejí také Galtür, Kappl a See – každá obec s vlastním rytmem a horskou krajinou.',
    support: 'Prozkoumejte Ischgl, okolní obce a alpské scenérie údolí Paznaun na mapě Europe Exploreru.',
    cta: 'Prozkoumat Paznaun na mapě',
    storyTitle: 'Údolí, které spojuje čtyři obce a mnoho podob Alp',
    factLabel: 'Věděli jste?',
    fact: 'Paznaun měří přibližně 40 kilometrů a jeho čtyři hlavní obce jsou See, Kappl, Ischgl a Galtür.',
    imageAlt: 'Historický pohled na Ischgl v údolí Paznaun s kostelem, řekou Trisanna a okolními tyrolskými horami',
    back: 'Zpět na průvodce Rakouskem',
    story: 'Paznaun leží v západním Tyrolsku a jeho přibližně čtyřicetikilometrové údolí propojuje čtyři obce: See, Kappl, Ischgl a Galtür. Od vstupu u Landecku se krajina postupně zužuje a stoupá k vysokým hřebenům Silvretty a Verwallu. Řeka Trisanna provází cestu údolím a připomíná, že horské osídlení vždy záviselo na vodě, pastvinách a průchodnosti cest. Ischgl získalo mezinárodní pověst díky lyžování a propojenému areálu Silvretta Arena se švýcarským Samnaunem; okolní obce ale nabízejí vlastní atmosféru, tradiční horské osídlení i přístup k turistickým trasám. V létě vedou stezky k alpským chatám, jezerům a průsmykům, v zimě region spojuje lyžařské oblasti a autobusová doprava. Paznaun tak není jen známé středisko, ale souvislá horská krajina s různými místními příběhy.',
  },
  de: {
    locale: 'de_AT', country: 'Österreich', region: 'Tirol',
    title: 'Paznauntal und Ischgl – vier alpine Orte im Paznaun | Europe Explorer',
    description: 'Entdecken Sie das Paznaun in Westtirol: Ischgl, Galtür, Kappl und See, Silvretta-Gipfel, Wanderwege und Wintersport.',
    kicker: 'Vier Bergorte, ein charakteristisches Alpental',
    lead: 'Das Paznaun zieht sich durch Westtirol zwischen den hohen Gipfeln der Silvretta und des Verwall. Ischgl ist sein bekanntester Ort, doch auch Galtür, Kappl und See prägen das Tal – jeder mit eigenem Rhythmus und Berglandschaft.',
    support: 'Entdecken Sie Ischgl, die Nachbarorte und die alpine Landschaft des Paznauns auf der Europe-Explorer-Karte.',
    cta: 'Paznaun auf der Karte entdecken',
    storyTitle: 'Ein Tal verbindet vier Orte und viele Facetten der Alpen',
    factLabel: 'Schon gewusst?',
    fact: 'Das Paznaun erstreckt sich über rund 40 Kilometer und umfasst die vier Hauptorte See, Kappl, Ischgl und Galtür.',
    imageAlt: 'Historischer Blick auf Ischgl im Paznauntal mit Kirche, Trisanna und Tiroler Bergen',
    back: 'Zurück zum Österreich-Reiseführer',
    story: 'Das Paznaun liegt in Westtirol und verbindet in seinem rund 40 Kilometer langen Tal die vier Orte See, Kappl, Ischgl und Galtür. Vom Eingang bei Landeck steigt die Landschaft allmählich an und verengt sich zwischen den hohen Kämmen der Silvretta und des Verwall. Die Trisanna begleitet die Talroute und erinnert daran, wie eng die alpine Besiedlung mit Wasser, Weiden und begehbaren Wegen verbunden war. Ischgl wurde durch den Skisport und die grenzüberschreitende Silvretta Arena mit dem Schweizer Samnaun international bekannt. Die Nachbarorte bewahren jedoch eigene Dorfstrukturen, Traditionen und Zugänge zu Wandergebieten. Im Sommer führen Wege zu Hütten, Bergseen und Pässen; im Winter verbinden Skigebiete und Talbusse die Orte. Das Paznaun ist deshalb mehr als ein berühmter Ferienort: Es ist ein zusammenhängender Alpenraum mit unterschiedlichen lokalen Geschichten.',
  },
  en: {
    locale: 'en_AT', country: 'Austria', region: 'Tyrol',
    title: 'Paznaun Valley and Ischgl – four Alpine villages | Europe Explorer',
    description: 'Explore Paznaun in western Tyrol: Ischgl, Galtür, Kappl and See, Silvretta peaks, hiking routes and winter sports.',
    kicker: 'Four mountain villages, one distinctive Alpine valley',
    lead: 'Paznaun runs through western Tyrol between the high peaks of the Silvretta and Verwall ranges. Ischgl is its best-known name, while Galtür, Kappl and See give the valley its broader character, each with its own village life and mountain setting.',
    support: 'Explore Ischgl, neighbouring villages and the Alpine scenery of Paznaun on the Europe Explorer map.',
    cta: 'Explore Paznaun on the map',
    storyTitle: 'A valley linking four villages and many sides of the Alps',
    factLabel: 'Did you know?',
    fact: 'Paznaun stretches for about 40 kilometres and includes four main villages: See, Kappl, Ischgl and Galtür.',
    imageAlt: 'Historic view of Ischgl in Paznaun with its church, the Trisanna river and surrounding Tyrolean mountains',
    back: 'Back to the Austria guide',
    story: 'Paznaun lies in western Tyrol, where a valley of roughly 40 kilometres links the four villages of See, Kappl, Ischgl and Galtür. From its entrance near Landeck, the landscape gradually rises and narrows beneath the high ridges of the Silvretta and Verwall ranges. The Trisanna follows the valley route, recalling how Alpine settlement depended on water, pasture and passable roads. Ischgl gained international recognition through skiing and the cross-border Silvretta Arena connected with Samnaun in Switzerland, yet the neighbouring villages retain their own atmosphere, traditions and access to mountain trails. In summer, paths lead to huts, lakes and high passes; in winter, ski areas and valley buses connect the communities. Paznaun is therefore not simply a famous resort, but a connected mountain region with distinct local stories and a landscape that changes character along its course.',
  },
  es: {
    locale: 'es_AT', country: 'Austria', region: 'Tirol',
    title: 'Valle de Paznaun e Ischgl – cuatro pueblos alpinos | Europe Explorer',
    description: 'Descubre Paznaun, en el Tirol occidental: Ischgl, Galtür, Kappl y See, cumbres de Silvretta, senderos y deportes de invierno.',
    kicker: 'Cuatro pueblos de montaña, un valle alpino singular',
    lead: 'Paznaun atraviesa el Tirol occidental entre las altas cumbres de Silvretta y Verwall. Ischgl es su localidad más conocida, pero Galtür, Kappl y See también definen el valle, cada una con su ambiente y paisaje montañoso.',
    support: 'Explora Ischgl, los pueblos vecinos y los paisajes alpinos de Paznaun en el mapa de Europe Explorer.',
    cta: 'Explorar Paznaun en el mapa',
    storyTitle: 'Un valle que une cuatro pueblos y muchas facetas de los Alpes',
    factLabel: '¿Sabías que…?',
    fact: 'Paznaun tiene unos 40 kilómetros de longitud y reúne cuatro pueblos principales: See, Kappl, Ischgl y Galtür.',
    imageAlt: 'Vista histórica de Ischgl en Paznaun con iglesia, río Trisanna y montañas tirolesas',
    back: 'Volver a la guía de Austria',
    story: 'Paznaun se encuentra en el Tirol occidental y su valle, de unos 40 kilómetros, conecta los pueblos de See, Kappl, Ischgl y Galtür. Desde la entrada cerca de Landeck, el paisaje asciende y se estrecha entre las crestas de Silvretta y Verwall. El río Trisanna acompaña la ruta y recuerda la importancia del agua, los pastos y los caminos para el asentamiento alpino. Ischgl alcanzó fama internacional gracias al esquí y al área Silvretta Arena, conectada con Samnaun, en Suiza; sin embargo, los pueblos vecinos conservan su propio ambiente, tradiciones y acceso a rutas de montaña. En verano, los senderos llevan a refugios, lagos y pasos alpinos; en invierno, las zonas de esquí y los autobuses enlazan las localidades. Paznaun es más que un destino célebre: constituye un paisaje alpino compartido, con historias locales distintas a lo largo del valle.',
  },
  fr: {
    locale: 'fr_AT', country: 'Autriche', region: 'Tyrol',
    title: 'Vallée de Paznaun et Ischgl – quatre villages alpins | Europe Explorer',
    description: 'Découvrez le Paznaun dans le Tyrol occidental : Ischgl, Galtür, Kappl et See, sommets de la Silvretta, randonnées et sports d’hiver.',
    kicker: 'Quatre villages de montagne, une vallée alpine singulière',
    lead: 'Le Paznaun traverse le Tyrol occidental entre les hauts sommets de la Silvretta et du Verwall. Ischgl en est le nom le plus célèbre, mais Galtür, Kappl et See donnent aussi son identité à la vallée, chacun avec son ambiance et son paysage.',
    support: 'Explorez Ischgl, les villages voisins et les paysages alpins du Paznaun sur la carte Europe Explorer.',
    cta: 'Explorer le Paznaun sur la carte',
    storyTitle: 'Une vallée reliant quatre villages et plusieurs visages des Alpes',
    factLabel: 'Le saviez-vous ?',
    fact: 'Le Paznaun s’étend sur environ 40 kilomètres et comprend quatre villages principaux : See, Kappl, Ischgl et Galtür.',
    imageAlt: 'Vue historique d’Ischgl dans le Paznaun avec son église, la Trisanna et les montagnes tyroliennes',
    back: 'Retour au guide de l’Autriche',
    story: 'Le Paznaun se situe dans le Tyrol occidental et sa vallée d’environ 40 kilomètres relie See, Kappl, Ischgl et Galtür. Depuis son entrée près de Landeck, le paysage s’élève et se resserre entre les crêtes de la Silvretta et du Verwall. La Trisanna accompagne la route de la vallée et rappelle combien l’eau, les pâturages et les chemins ont façonné l’habitat alpin. Ischgl est devenue célèbre grâce au ski et à la Silvretta Arena transfrontalière reliée à Samnaun, en Suisse, tandis que les villages voisins gardent leur propre atmosphère, leurs traditions et leurs accès aux sentiers. En été, les itinéraires rejoignent refuges, lacs et cols ; en hiver, domaines skiables et bus relient les communes. Le Paznaun est ainsi plus qu’une station connue : c’est un territoire alpin cohérent, riche de récits locaux et de paysages variés.',
  },
  it: {
    locale: 'it_AT', country: 'Austria', region: 'Tirolo',
    title: 'Valle del Paznaun e Ischgl – quattro borghi alpini | Europe Explorer',
    description: 'Scopri il Paznaun nel Tirolo occidentale: Ischgl, Galtür, Kappl e See, cime della Silvretta, sentieri e sport invernali.',
    kicker: 'Quattro borghi di montagna, una valle alpina distintiva',
    lead: 'Il Paznaun attraversa il Tirolo occidentale tra le alte cime della Silvretta e del Verwall. Ischgl è la località più famosa, ma anche Galtür, Kappl e See definiscono la valle, ciascuna con il proprio carattere e paesaggio montano.',
    support: 'Esplora Ischgl, i borghi vicini e i paesaggi alpini del Paznaun sulla mappa Europe Explorer.',
    cta: 'Esplora il Paznaun sulla mappa',
    storyTitle: 'Una valle che unisce quattro borghi e molte sfumature alpine',
    factLabel: 'Lo sapevi?',
    fact: 'Il Paznaun si estende per circa 40 chilometri e comprende quattro borghi principali: See, Kappl, Ischgl e Galtür.',
    imageAlt: 'Veduta storica di Ischgl nel Paznaun con chiesa, fiume Trisanna e montagne tirolesi',
    back: 'Torna alla guida dell’Austria',
    story: 'Il Paznaun si trova nel Tirolo occidentale e la sua valle, lunga circa 40 chilometri, collega i borghi di See, Kappl, Ischgl e Galtür. Dall’ingresso vicino a Landeck il paesaggio sale e si restringe tra le creste della Silvretta e del Verwall. Il fiume Trisanna accompagna il percorso e ricorda quanto acqua, pascoli e strade abbiano influenzato gli insediamenti alpini. Ischgl è diventata famosa a livello internazionale per lo sci e per la Silvretta Arena, collegata a Samnaun in Svizzera; i borghi vicini conservano però atmosfere, tradizioni e accessi ai sentieri propri. In estate i percorsi conducono a rifugi, laghi e passi; in inverno gli impianti e gli autobus collegano le località. Il Paznaun non è quindi solo una celebre stazione turistica, ma un territorio alpino unitario con storie locali diverse.',
  },
  nl: {
    locale: 'nl_AT', country: 'Oostenrijk', region: 'Tirol',
    title: 'Paznauntal en Ischgl – vier Alpenplaatsen in het Paznaun | Europe Explorer',
    description: 'Ontdek Paznaun in West-Tirol: Ischgl, Galtür, Kappl en See, Silvretta-toppen, wandelroutes en wintersport.',
    kicker: 'Vier bergdorpen, één karakteristiek Alpen dal',
    lead: 'Paznaun loopt door West-Tirol tussen de hoge toppen van de Silvretta en het Verwall. Ischgl is de bekendste plaats, maar ook Galtür, Kappl en See geven het dal zijn karakter, elk met een eigen dorpsleven en berglandschap.',
    support: 'Verken Ischgl, de omliggende dorpen en het Alpenlandschap van Paznaun op de Europe Explorer-kaart.',
    cta: 'Ontdek Paznaun op de kaart',
    storyTitle: 'Een dal dat vier dorpen en vele Alpengezichten verbindt',
    factLabel: 'Wist je dat?',
    fact: 'Paznaun is ongeveer 40 kilometer lang en omvat vier hoofddorpen: See, Kappl, Ischgl en Galtür.',
    imageAlt: 'Historisch uitzicht op Ischgl in Paznaun met kerk, de Trisanna en omliggende Tiroolse bergen',
    back: 'Terug naar de Oostenrijk-gids',
    story: 'Paznaun ligt in West-Tirol en het ongeveer 40 kilometer lange dal verbindt de dorpen See, Kappl, Ischgl en Galtür. Vanaf de ingang bij Landeck stijgt het landschap geleidelijk en wordt het smaller tussen de hoge bergkammen van Silvretta en Verwall. De Trisanna volgt de dalroute en herinnert eraan hoe water, weiden en begaanbare wegen de Alpenbewoning vormden. Ischgl werd internationaal bekend door het skiën en de grensoverschrijdende Silvretta Arena met het Zwitserse Samnaun; de andere dorpen behouden hun eigen sfeer, tradities en toegang tot wandelroutes. In de zomer leiden paden naar berghutten, meren en passen; in de winter verbinden skigebieden en dalbussen de plaatsen. Paznaun is zo meer dan een beroemd resort: het is een samenhangend Alpengebied met verschillende lokale verhalen en landschappen.',
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Paznauntal & Ischgl</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristDestination', name: 'Paznauntal and Ischgl', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.015, longitude: 10.29 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH }, { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH }, { '@type': 'ListItem', position: 3, name: 'Paznauntal & Ischgl', item: canonical }] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.crumb{margin-bottom:26px}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Paznauntal a Ischgl</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3000" height="2000" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Vorarlberger Landesbibliothek</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
