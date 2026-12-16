import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/almtal-almsee-cumberland-wildpark'
const DESTINATION_ID = 'at-almtal-almsee-cumberland-wildpark'
const CENTER = { lat: '47.7794', lon: '13.9520', zoom: '12' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Gr%C3%BCnau_im_Almtal_-_Almsee.JPG/960px-Gr%C3%BCnau_im_Almtal_-_Almsee.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Gr%C3%BCnau_im_Almtal_-_Almsee.JPG",
  "author": "C. Stadler/Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 594
}
const COUNTRY = {
  cs: 'Rakousko', de: 'Österreich', en: 'Austria',
  es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk'
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "region": "Horní Rakousko",
    "h1": "Almtal – Almsee a Cumberland Wildpark",
    "title": "Almtal – Almsee a Cumberland Wildpark | Europe Explorer",
    "description": "Objevte horské jezero Almsee, pramen řeky Alm a přírodní krajinu pod Totes Gebirge. Poznejte také příběh Cumberland Wildparku.",
    "kicker": "Horské jezero, pramen řeky a krajina Totes Gebirge",
    "lead": "V horní části údolí Almtal se pod vápencovými svahy Totes Gebirge rozprostírá Almsee. Níže v údolí na něj navazuje Cumberland Wildpark – dvě odlišná místa, která společně vyprávějí příběh zdejší přírody.",
    "support": "Mapa Europe Exploreru vás zavede do širší oblasti Almtalu kolem jezera Almsee a Cumberland Wildparku.",
    "cta": "Prozkoumat Almtal na mapě",
    "storyTitle": "Kde začíná řeka Alm",
    "factLabel": "Věděli jste?",
    "fact": "Almsee měří přibližně 2,3 kilometru na délku a až 700 metrů na šířku. Z jeho hladiny vytéká řeka Alm.",
    "imageAlt": "Jižní pohled na jezero Almsee pod zalesněnými svahy a skalami Totes Gebirge",
    "back": "Zpět na Europe Explorer",
    "story": "Almsee leží na severním okraji pohoří Totes Gebirge a jeho čistá voda je pramenem řeky Alm, která odtud pokračuje údolím k Traunu a Dunaji. Jezero je dlouhé přibližně 2,3 kilometru a patří k chráněné přírodní krajině s mokřadními břehy, lesy a horskými svahy. Nad hladinou se zvedají vápencové štíty, jejichž odrazy se mění s počasím i denní dobou. Pěší cesta kolem jezera nabízí klidný pohled na proměny vody i okolních hor. Níže v údolí připomíná Cumberland Wildpark další kapitolu zdejšího vztahu k přírodě: založila jej roku 1970 nadace vévody z Cumberlandu a od roku 2009 jej provozuje neziskový spolek. Společně tvoří Almsee a park dvě odlišné, ale propojené tváře Almtalu – klid chráněného horského jezera a možnost poznat zvířata v rozsáhlém přírodním prostředí."
  },
  "de": {
    "locale": "de_AT",
    "region": "Oberösterreich",
    "h1": "Almtal – Almsee und Cumberland Wildpark",
    "title": "Almtal – Almsee und Cumberland Wildpark | Europe Explorer",
    "description": "Entdecken Sie den Bergsee Almsee, den Ursprung der Alm und die Naturlandschaft am Toten Gebirge. Lernen Sie auch die Geschichte des Cumberland Wildparks kennen.",
    "kicker": "Bergsee, Flussquelle und die Landschaft des Toten Gebirges",
    "lead": "Im oberen Almtal liegt der Almsee unter den Kalkhängen des Toten Gebirges. Weiter unten im Tal ergänzt der Cumberland Wildpark dieses Naturerlebnis – zwei unterschiedliche Orte, die gemeinsam von der Landschaft des Almtals erzählen.",
    "support": "Die Europe-Explorer-Karte führt Sie in das weitere Almtal rund um den Almsee und den Cumberland Wildpark.",
    "cta": "Almtal auf der Karte entdecken",
    "storyTitle": "Wo die Alm entspringt",
    "factLabel": "Schon gewusst?",
    "fact": "Der Almsee ist etwa 2,3 Kilometer lang und bis zu 700 Meter breit. Aus ihm entspringt die Alm.",
    "imageAlt": "Südansicht des Almsees unter den bewaldeten Hängen und Felsen des Toten Gebirges",
    "back": "Zurück zu Europe Explorer",
    "story": "Der Almsee liegt am Nordrand des Toten Gebirges. Aus seinem klaren Wasser entspringt die Alm, die durch das Tal zur Traun und schließlich zur Donau fließt. Der etwa 2,3 Kilometer lange See gehört zu einer geschützten Landschaft mit Feuchtgebieten und Wäldern. Über dem Wasser erheben sich helle Kalkgipfel, deren Spiegelbilder sich mit Wetter und Tageslicht verändern. Weiter unten im Tal erzählt der Cumberland Wildpark ein weiteres Kapitel regionaler Naturverbundenheit: Er wurde 1970 von der Herzog von Cumberland Stiftung gegründet und wird seit 2009 von einem gemeinnützigen Verein betrieben. Almsee und Wildpark zeigen zwei unterschiedliche, eng verbundene Seiten des Almtals – die Ruhe eines geschützten Bergsees und die Möglichkeit, heimische Tiere in naturnaher Umgebung kennenzulernen."
  },
  "en": {
    "locale": "en_AT",
    "region": "Upper Austria",
    "h1": "Alm Valley – Almsee and Cumberland Wildlife Park",
    "title": "Alm Valley – Almsee and Cumberland Wildlife Park | Europe Explorer",
    "description": "Discover Almsee mountain lake, the source of the Alm River and the landscapes below the Totes Gebirge, alongside the story of Cumberland Wildlife Park.",
    "kicker": "A mountain lake, a river source and the Totes Gebirge",
    "lead": "At the head of the Alm Valley, Almsee rests beneath the limestone slopes of the Totes Gebirge. Farther down the valley, Cumberland Wildlife Park adds another perspective on the region’s natural heritage.",
    "support": "The Europe Explorer map opens on the wider Alm Valley around Almsee and Cumberland Wildlife Park.",
    "cta": "Explore the Alm Valley on the map",
    "storyTitle": "Where the Alm River begins",
    "factLabel": "Did you know?",
    "fact": "Almsee is around 2.3 kilometres long and up to 700 metres wide. The Alm River rises directly from the lake.",
    "imageAlt": "Southern view across Almsee towards the wooded slopes and limestone peaks of the Totes Gebirge",
    "back": "Back to Europe Explorer",
    "story": "Almsee lies along the northern edge of the Totes Gebirge mountains. The clear lake is the source of the Alm River, which flows down the valley towards the Traun and, eventually, the Danube. Around 2.3 kilometres long, it belongs to a protected landscape of wetland shores and woodland. Pale limestone peaks rise above the water, their reflections changing with the weather and the light. Farther down the valley, Cumberland Wildlife Park tells another chapter of the region’s relationship with nature. Founded in 1970 by the Duke of Cumberland Foundation, it has been run by a non-profit association since 2009. Together, the lake and park reveal two connected sides of the Almtal: the quiet beauty of a protected mountain lake and the chance to encounter native wildlife in a natural setting."
  },
  "es": {
    "locale": "es_AT",
    "region": "Alta Austria",
    "h1": "Valle del Alm – Almsee y Cumberland Wildpark",
    "title": "Valle del Alm – Almsee y Cumberland Wildpark | Europe Explorer",
    "description": "Descubre el lago alpino Almsee, el nacimiento del río Alm y los paisajes del Totes Gebirge, junto con la historia del Cumberland Wildpark.",
    "kicker": "Un lago alpino, el nacimiento de un río y el Totes Gebirge",
    "lead": "En la parte alta del valle del Alm, el lago Almsee descansa bajo las laderas calizas del Totes Gebirge. Más abajo, el Cumberland Wildpark ofrece otra mirada al patrimonio natural de este valle.",
    "support": "El mapa de Europe Explorer sitúa la zona más amplia del valle, entre Almsee y Cumberland Wildpark.",
    "cta": "Explorar el valle del Alm en el mapa",
    "storyTitle": "Donde nace el río Alm",
    "factLabel": "¿Sabías que…?",
    "fact": "El Almsee mide unos 2,3 kilómetros de largo y hasta 700 metros de ancho. De sus aguas nace el río Alm.",
    "imageAlt": "Vista meridional del Almsee bajo las laderas boscosas y las cumbres calizas del Totes Gebirge",
    "back": "Volver a Europe Explorer",
    "story": "El Almsee se encuentra en el borde norte de las montañas del Totes Gebirge. De sus aguas nace el río Alm, que desciende por el valle hacia el Traun y, finalmente, el Danubio. Con unos 2,3 kilómetros de longitud, el lago forma parte de un paisaje protegido de orillas húmedas y bosques. Sobre el agua se elevan cumbres de caliza clara, cuyos reflejos cambian con el tiempo y la luz del día. Más abajo, el Cumberland Wildpark cuenta otro capítulo del vínculo de la región con la naturaleza. Fue fundado en 1970 por la Fundación del Duque de Cumberland y desde 2009 lo gestiona una asociación sin ánimo de lucro. Juntos, el lago y el parque muestran dos caras conectadas del Almtal: la tranquilidad de un lago alpino protegido y la posibilidad de conocer fauna autóctona en un entorno natural."
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Haute-Autriche",
    "h1": "Vallée de l’Alm – Almsee et Cumberland Wildpark",
    "title": "Vallée de l’Alm – Almsee et Cumberland Wildpark | Europe Explorer",
    "description": "Découvrez le lac alpin Almsee, la source de l’Alm et les paysages du Totes Gebirge, ainsi que l’histoire du Cumberland Wildpark.",
    "kicker": "Un lac de montagne, une source et le massif du Totes Gebirge",
    "lead": "Dans la haute vallée de l’Alm, le lac Almsee repose au pied des pentes calcaires du Totes Gebirge. Plus bas, le Cumberland Wildpark offre un autre regard sur le patrimoine naturel de la vallée.",
    "support": "La carte Europe Explorer vous situe dans la vallée de l’Alm, autour de l’Almsee et du Cumberland Wildpark.",
    "cta": "Explorer la vallée de l’Alm sur la carte",
    "storyTitle": "Là où naît l’Alm",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’Almsee mesure environ 2,3 kilomètres de long et jusqu’à 700 mètres de large. L’Alm prend sa source dans le lac.",
    "imageAlt": "Vue méridionale de l’Almsee sous les versants boisés et les sommets calcaires du Totes Gebirge",
    "back": "Retour à Europe Explorer",
    "story": "L’Almsee se trouve au nord du massif du Totes Gebirge. Ses eaux limpides donnent naissance à l’Alm, qui descend la vallée vers la Traun puis le Danube. Long d’environ 2,3 kilomètres, le lac s’inscrit dans un paysage protégé de rives humides et de forêts. Au-dessus de l’eau se dressent des sommets calcaires clairs, dont les reflets changent avec la météo et la lumière. Plus bas dans la vallée, le Cumberland Wildpark raconte un autre chapitre du lien entre la région et la nature. Fondé en 1970 par la fondation du duc de Cumberland, il est géré depuis 2009 par une association à but non lucratif. Ensemble, le lac et le parc révèlent deux facettes liées de l’Almtal : le calme d’un lac alpin protégé et la découverte de la faune locale dans un cadre naturel."
  },
  "it": {
    "locale": "it_AT",
    "region": "Alta Austria",
    "h1": "Valle dell’Alm – Almsee e Cumberland Wildpark",
    "title": "Valle dell’Alm – Almsee e Cumberland Wildpark | Europe Explorer",
    "description": "Scopri il lago alpino Almsee, la sorgente del fiume Alm e i paesaggi del Totes Gebirge, insieme alla storia del Cumberland Wildpark.",
    "kicker": "Un lago alpino, la sorgente di un fiume e il Totes Gebirge",
    "lead": "Nella parte alta della valle dell’Alm, il lago Almsee riposa ai piedi dei versanti calcarei del Totes Gebirge. Più a valle, il Cumberland Wildpark offre un altro sguardo sul patrimonio naturale della regione.",
    "support": "La mappa di Europe Explorer mostra la valle dell’Alm nell’area tra l’Almsee e il Cumberland Wildpark.",
    "cta": "Esplora la valle dell’Alm sulla mappa",
    "storyTitle": "Dove nasce il fiume Alm",
    "factLabel": "Lo sapevi?",
    "fact": "L’Almsee è lungo circa 2,3 chilometri e largo fino a 700 metri. Dal lago nasce il fiume Alm.",
    "imageAlt": "Veduta meridionale dell’Almsee sotto i versanti boscosi e le cime calcaree del Totes Gebirge",
    "back": "Torna a Europe Explorer",
    "story": "L’Almsee si trova sul margine settentrionale del massiccio del Totes Gebirge. Dalle sue acque limpide nasce il fiume Alm, che scende lungo la valle verso la Traun e infine il Danubio. Il lago è lungo circa 2,3 chilometri e fa parte di un paesaggio protetto con rive umide e boschi. Sopra l’acqua si innalzano cime calcaree chiare, i cui riflessi cambiano con il tempo e la luce. Più a valle, il Cumberland Wildpark racconta un altro capitolo del rapporto della regione con la natura. Fondato nel 1970 dalla Fondazione del Duca di Cumberland, dal 2009 è gestito da un’associazione senza scopo di lucro. Insieme, lago e parco mostrano due aspetti legati dell’Almtal: la quiete di un lago alpino protetto e la possibilità di osservare la fauna locale in un ambiente naturale."
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Opper-Oostenrijk",
    "h1": "Almdal – Almsee en Cumberland Wildpark",
    "title": "Almdal – Almsee en Cumberland Wildpark | Europe Explorer",
    "description": "Ontdek bergmeer Almsee, de bron van de rivier de Alm en het landschap van het Totes Gebirge, met ook het verhaal van Cumberland Wildpark.",
    "kicker": "Een bergmeer, een rivierbron en het Totes Gebirge",
    "lead": "In het bovenste deel van het Almdal ligt de Almsee onder de kalkstenen hellingen van het Totes Gebirge. Verderop in het dal biedt Cumberland Wildpark een andere blik op het natuurlijke erfgoed van de streek.",
    "support": "De Europe Explorer-kaart opent op het bredere Almdal rond de Almsee en Cumberland Wildpark.",
    "cta": "Ontdek het Almdal op de kaart",
    "storyTitle": "Waar de rivier de Alm ontspringt",
    "factLabel": "Wist je dat?",
    "fact": "De Almsee is ongeveer 2,3 kilometer lang en tot 700 meter breed. De rivier de Alm ontspringt in het meer.",
    "imageAlt": "Zuidelijk uitzicht over de Almsee naar de beboste hellingen en kalksteenpieken van het Totes Gebirge",
    "back": "Terug naar Europe Explorer",
    "story": "De Almsee ligt aan de noordrand van het bergmassief Totes Gebirge. Uit het heldere meer ontspringt de Alm, die door het dal naar de Traun en uiteindelijk de Donau stroomt. Het meer is ongeveer 2,3 kilometer lang en maakt deel uit van een beschermd landschap met natte oevers en bossen. Lichte kalksteenpieken weerspiegelen zich in het water. Verderop in het dal vertelt Cumberland Wildpark een ander hoofdstuk van de plaatselijke verbondenheid met de natuur. Het park werd in 1970 opgericht door de Herzog von Cumberland Stiftung en wordt sinds 2009 beheerd door een vereniging zonder winstoogmerk. Samen tonen het meer en het park twee verbonden kanten van het Almtal: de rust van een beschermd bergmeer en de mogelijkheid om in een natuurlijke omgeving inheemse dieren te leren kennen."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(LANGS[lang].region) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(LANGS[lang].h1) + '</span></nav>'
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
      '@type': 'Place',
      name: 'Almtal – Almsee a Cumberland Wildpark',
      alternateName: ['Almtal', 'Alm Valley', 'Almsee', 'Cumberland Wildpark', 'Cumberland Wildlife Park Grünau'],
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region, containedInPlace: { '@type': 'Country', name: COUNTRY[lang] } },
      geo: { '@type': 'GeoCoordinates', latitude: 47.7794, longitude: 13.9520 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: t.h1, item: canonical }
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="960" height="594" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
