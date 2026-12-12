// The nearest-eight section is loaded from the generated global relation shard.
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/slapanice'
const CENTER = { lat: '49.169338', lon: '16.726651', zoom: '16' }
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/a/a8/%C5%A0lapanice%2C_Masarykovo_n%C3%A1m%C4%9Bst%C3%AD%2C_kostel_%2818.17.03a%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:%C5%A0lapanice,_Masarykovo_n%C3%A1m%C4%9Bst%C3%AD,_kostel_(18.17.03a).jpg',
  author: 'Martin Strachoň',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const REGION = { cs: 'Jižní Morava', de: 'Südmähren', en: 'South Moravia', es: 'Moravia del Sur', fr: 'Moravie du Sud', it: 'Moravia meridionale', nl: 'Zuid-Moravië' }
const LABELS = {
  cs: { breadcrumb: 'Drobečková navigace', language: 'Jazyk' },
  de: { breadcrumb: 'Brotkrumennavigation', language: 'Sprache' },
  en: { breadcrumb: 'Breadcrumb', language: 'Language' },
  es: { breadcrumb: 'Ruta de navegación', language: 'Idioma' },
  fr: { breadcrumb: 'Fil d’Ariane', language: 'Langue' },
  it: { breadcrumb: 'Percorso di navigazione', language: 'Lingua' },
  nl: { breadcrumb: 'Kruimelpad', language: 'Taal' }
}
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Šlapanice – historické město u Slavkova a muzeum Brněnska | Europe Explorer',
    description: 'Poznejte Šlapanice, město s první písemnou zmínkou z roku 1235, kostelem Nanebevzetí Panny Marie a muzeem v renesanční scholasterii.',
    kicker: 'Město na prahu Slavkovského bojiště',
    lead: 'Šlapanice spojují středověké kořeny, renesanční scholasterii s muzeem a příběh roku 1805. Historické náměstí leží jen několik kilometrů od Brna.',
    support: 'Prozkoumejte historické centrum, místní památky i místa Slavkovského bojiště na mapě Europe Exploreru.',
    cta: 'Prozkoumat Šlapanice na mapě',
    storyTitle: 'Od středověké scholasterie k napoleonskému roku 1805',
    story: 'Šlapanice se v písemných pramenech objevují roku 1235, kdy listina olomoucké kapituly připomíná zdejšího kněze. Osada těžila ze starých kupeckých cest a její život po staletí ovlivňovala olomoucká scholasterie. Její renesanční budova na dnešním Masarykově náměstí dnes hostí Muzeum Brněnska, které uchovává paměť východního Brněnska od pravěku po moderní dobu. Vedle ní stojí kostel Nanebevzetí Panny Marie, jehož starší stavební vrstvy prošly gotickými i barokními proměnami. Do dějin města výrazně zasáhl také rok 1805: během tažení k bitvě u Slavkova zde sídlilo velení francouzského maršála Soulta a ranění byli převáženi do místních budov. Šlapanice tak spojují středověké kořeny, muzejní příběh regionu a živou paměť napoleonských válek.',
    imageAlt: 'Kostel Nanebevzetí Panny Marie na Masarykově náměstí ve Šlapanicích',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Šlapanice – historische Stadt am Austerlitzer Schlachtfeld | Europe Explorer',
    description: 'Entdecken Sie Šlapanice mit seiner ersten urkundlichen Erwähnung von 1235, der Mariä-Himmelfahrt-Kirche und dem Museum in der Renaissance-Scholasterie.',
    kicker: 'Eine Stadt am Tor zum Austerlitzer Schlachtfeld',
    lead: 'Šlapanice verbindet mittelalterliche Wurzeln, eine Renaissance-Scholasterie mit Museum und die Geschichte des Jahres 1805. Der historische Platz liegt nahe Brünn.',
    support: 'Entdecken Sie den historischen Ortskern, seine Denkmäler und das Austerlitzer Schlachtfeld auf der Europe-Explorer-Karte.',
    cta: 'Šlapanice auf der Karte entdecken',
    storyTitle: 'Von der mittelalterlichen Scholasterie bis 1805',
    story: 'Šlapanice ist seit 1235 belegt: Eine Urkunde des Olmützer Domkapitels erwähnt einen Priester. Der Ort profitierte von alten Handelswegen; über Jahrhunderte prägte die Olmützer Scholasterie seine Entwicklung. Ihr Renaissancegebäude am heutigen Masaryk-Platz beherbergt das Museum der Region Brünn, das die Geschichte Ostbrünns von der Urgeschichte bis heute bewahrt. Daneben steht die Mariä-Himmelfahrt-Kirche, deren ältere Bausubstanz gotische und barocke Veränderungen erfuhr. Das Jahr 1805 hinterließ Spuren: Während des Feldzugs zur Schlacht bei Austerlitz befand sich im Scholasteriegebäude das Hauptquartier des französischen Marschalls Soult; Verwundete wurden in den Ort gebracht. So verbinden Šlapanice mittelalterliche Wurzeln, regionale Erinnerung und Napoleons Kriegsgeschichte.',
    imageAlt: 'Mariä-Himmelfahrt-Kirche am Masaryk-Platz in Šlapanice',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Šlapanice – historic town and gateway to the Austerlitz battlefield | Europe Explorer',
    description: 'Explore Šlapanice, first recorded in 1235, with its Church of the Assumption and regional museum in a Renaissance scholasticate.',
    kicker: 'A town at the gateway to the Austerlitz battlefield',
    lead: 'Šlapanice brings together medieval roots, a Renaissance scholasticate that houses a museum and a remarkable connection with the events of 1805, just outside Brno.',
    support: 'Explore the historic centre, local landmarks and places connected with the Austerlitz battlefield on the Europe Explorer map.',
    cta: 'Explore Šlapanice on the map',
    storyTitle: 'From a medieval scholasticate to the events of 1805',
    story: 'Šlapanice enters written history in 1235, when a charter of the Olomouc chapter mentions a local priest. Old trade routes helped the settlement prosper, while the Olomouc scholasticate influenced its fortunes for centuries. Its Renaissance building on today’s Masaryk Square now houses the Museum of the Brno Region, preserving the story of eastern Brno from prehistory to today. Beside it stands the Church of the Assumption of the Virgin Mary, reshaped through Gothic and Baroque periods. The year 1805 left another mark: during the campaign leading to the Battle of Austerlitz, the scholasticate served as Marshal Soult’s headquarters, and wounded soldiers were brought into town. Šlapanice brings together medieval roots, regional memory and a vivid connection with the Napoleonic era.',
    imageAlt: 'Church of the Assumption of the Virgin Mary on Masaryk Square in Šlapanice',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Šlapanice – ciudad histórica junto al campo de batalla de Austerlitz | Europe Explorer',
    description: 'Descubre Šlapanice, documentada por primera vez en 1235, su iglesia de la Asunción y el museo regional en una scholastería renacentista.',
    kicker: 'Una ciudad a las puertas del campo de batalla de Austerlitz',
    lead: 'Šlapanice reúne raíces medievales, una scholastería renacentista convertida en museo y la memoria de 1805, a pocos kilómetros de Brno.',
    support: 'Explora el centro histórico, sus monumentos y los lugares vinculados a la batalla de Austerlitz en el mapa de Europe Explorer.',
    cta: 'Explorar Šlapanice en el mapa',
    storyTitle: 'De la scholastería medieval a los acontecimientos de 1805',
    story: 'Šlapanice aparece en las fuentes en 1235, cuando un documento del cabildo de Olomouc menciona a un sacerdote local. Las antiguas rutas comerciales favorecieron el desarrollo del asentamiento, mientras que la escolastería de Olomouc influyó en su destino durante siglos. Su edificio renacentista, en la actual plaza Masaryk, alberga hoy el Museo de la Región de Brno, que conserva la memoria del este de Brno desde la prehistoria hasta hoy. A su lado está la iglesia de la Asunción de la Virgen María, transformada en los periodos gótico y barroco. El año 1805 dejó otra huella: durante la campaña de Austerlitz, la escolastería fue cuartel general del mariscal francés Soult y los heridos llegaron a la localidad. Šlapanice reúne raíces medievales, memoria regional y el legado napoleónico.',
    imageAlt: 'Iglesia de la Asunción de la Virgen María en la plaza Masaryk de Šlapanice',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Šlapanice – ville historique aux portes du champ de bataille d’Austerlitz | Europe Explorer',
    description: 'Découvrez Šlapanice, attestée dès 1235, son église de l’Assomption et son musée régional installé dans une scholastérie Renaissance.',
    kicker: 'Une ville aux portes du champ de bataille d’Austerlitz',
    lead: 'Šlapanice associe des origines médiévales, une scholastérie Renaissance devenue musée et la mémoire de 1805, près de Brno.',
    support: 'Explorez le centre historique, ses monuments et les lieux liés à la bataille d’Austerlitz sur la carte Europe Explorer.',
    cta: 'Explorer Šlapanice sur la carte',
    storyTitle: 'De la scholastérie médiévale aux événements de 1805',
    story: 'Šlapanice apparaît dans les sources en 1235, lorsqu’un document du chapitre d’Olomouc mentionne un prêtre. Les anciennes routes commerciales favorisèrent l’essor du bourg, tandis que la scholastérie d’Olomouc influença son destin pendant des siècles. Son bâtiment Renaissance, sur l’actuelle place Masaryk, accueille le musée de la région de Brno, qui conserve la mémoire de l’est de Brno, de la préhistoire à nos jours. À côté se dresse l’église de l’Assomption, dont les parties anciennes connurent des transformations gothiques puis baroques. L’année 1805 marqua la ville : lors de la campagne d’Austerlitz, la scholastérie servit de quartier général au maréchal français Soult et des blessés furent transportés à Šlapanice. La ville relie ainsi ses racines médiévales à l’ère napoléonienne.',
    imageAlt: 'Église de l’Assomption de la Vierge Marie sur la place Masaryk à Šlapanice',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Šlapanice – città storica alle porte del campo di Austerlitz | Europe Explorer',
    description: 'Scopri Šlapanice, citata per la prima volta nel 1235, con la chiesa dell’Assunzione e il museo regionale nella scholasteria rinascimentale.',
    kicker: 'Una città alle porte del campo di battaglia di Austerlitz',
    lead: 'Šlapanice unisce radici medievali, una scholasteria rinascimentale oggi sede di un museo e la memoria degli eventi del 1805, vicino a Brno.',
    support: 'Esplora il centro storico, i monumenti e i luoghi legati alla battaglia di Austerlitz sulla mappa di Europe Explorer.',
    cta: 'Esplora Šlapanice sulla mappa',
    storyTitle: 'Dalla scholasteria medievale agli eventi del 1805',
    story: 'Šlapanice compare nelle fonti nel 1235, quando un documento del capitolo di Olomouc cita un sacerdote locale. Le antiche vie commerciali favorirono la crescita dell’abitato, mentre la scholasteria di Olomouc ne influenzò le vicende per secoli. Il suo edificio rinascimentale, nell’attuale piazza Masaryk, ospita oggi il Museo della Regione di Brno, che custodisce la memoria dell’est di Brno dalla preistoria a oggi. Accanto sorge la chiesa dell’Assunzione, le cui strutture più antiche furono trasformate nei periodi gotico e barocco. Anche il 1805 lasciò un segno: durante la campagna di Austerlitz, la scholasteria fu quartier generale del maresciallo francese Soult e i feriti vennero portati in città. Šlapanice unisce radici medievali, memoria locale e storia napoleonica.',
    imageAlt: 'Chiesa dell’Assunzione della Vergine Maria in piazza Masaryk a Šlapanice',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Šlapanice – historische stad bij het slagveld van Austerlitz | Europe Explorer',
    description: 'Ontdek Šlapanice, voor het eerst vermeld in 1235, met de Onze-Lieve-Vrouw-Tenhemelopnemingkerk en het regionale museum in een renaissancegebouw.',
    kicker: 'Een stad aan de poort van het slagveld van Austerlitz',
    lead: 'Šlapanice verbindt middeleeuwse wortels, een renaissance-scholasterie met museum en de herinnering aan 1805, vlak bij Brno.',
    support: 'Verken het historische centrum, de monumenten en plaatsen die met de Slag bij Austerlitz verbonden zijn op de Europe Explorer-kaart.',
    cta: 'Ontdek Šlapanice op de kaart',
    storyTitle: 'Van middeleeuwse scholasterie tot de gebeurtenissen van 1805',
    story: 'Šlapanice duikt in 1235 op in bronnen, wanneer een oorkonde van het kapittel van Olomouc een priester vermeldt. Oude handelsroutes hielpen de nederzetting groeien; eeuwenlang beïnvloedde ook de scholasterie van Olomouc haar ontwikkeling. Het renaissancegebouw aan het huidige Masarykplein huisvest nu het Museum van de regio Brno, dat de geschiedenis van Oost-Brno vanaf de prehistorie tot vandaag bewaart. Daarnaast staat de Onze-Lieve-Vrouw-Tenhemelopnemingkerk, waarvan de oudere bouwdelen in gotische en barokke perioden veranderden. Ook 1805 liet sporen na: tijdens de veldtocht rond Austerlitz was de scholasterie het hoofdkwartier van Soult en werden gewonde soldaten naar de stad gebracht. Zo verbindt Šlapanice middeleeuwse wortels, regionaal erfgoed en Napoleontische geschiedenis.',
    imageAlt: 'Onze-Lieve-Vrouw-Tenhemelopnemingkerk aan het Masarykplein in Šlapanice',
    back: 'Terug naar Europe Explorer'
  }
}
const SUPPORTED = Object.keys(LANGS)

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="' + escapeHtml(LABELS[lang].breadcrumb) + '"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + '/places/czechia/south-moravia">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">Šlapanice</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Šlapanice', alternateName: ['Schlappanitz'], containedInPlace: { '@type': 'AdministrativeArea', name: 'South Moravian Region, Czechia' }, geo: { '@type': 'GeoCoordinates', latitude: Number(CENTER.lat), longitude: Number(CENTER.lon) }, description: t.description, url: canonical, image: PHOTO.src },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
      { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/czechia/south-moravia' },
      { '@type': 'ListItem', position: 3, name: 'Šlapanice', item: canonical }
    ]}
  ]
  const discovery = await destinationDiscoveryHtml(lang, 'cz-slapanice')
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="${escapeHtml(LABELS[lang].language)}">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="crumb">${breadcrumbHtml(lang)}</div><div class="hero-grid">
<div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>Šlapanice</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3120" height="4160" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p></article></section>
${discovery}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
