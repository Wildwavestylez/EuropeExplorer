import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/mattighofen'
// Included in the shared seven-locale destination page contract.
const DESTINATION_ID = 'at-mattighofen'
const CENTER = { lat: '48.106667', lon: '13.149444', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Pfarrkirche_Mattighofen_2025.jpg/1280px-Pfarrkirche_Mattighofen_2025.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Pfarrkirche_Mattighofen_2025.jpg",
  "author": "Gartxoak",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 1280,
  "height": 964
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Mattighofen – historické náměstí a dědictví Inn-Salzachu | Europe Explorer",
    "description": "Objevte Mattighofen v Horním Rakousku: historické náměstí ve stylu Inn-Salzach, zámek doložený od roku 788 a starobylou kolegiátní tradici.",
    "kicker": "Město s královskou falcí a barevnými fasádami Inn-Salzachu",
    "lead": "Mattighofen vyrostl z raně středověkého správního centra v město, jehož dlouhé náměstí rámují výrazné měšťanské fasády a zámek s historií sahající do 8. století.",
    "support": "Prohlédněte si historické centrum, zámek i okolí Mattighofenu na interaktivní mapě Europe Exploreru.",
    "cta": "Prozkoumat Mattighofen na mapě",
    "storyTitle": "Od královské falce k městu v srdci Innviertelu",
    "factLabel": "Věděli jste?",
    "fact": "Mattighofen se stal městem v roce 1986. Jeho zámek je v písemných pramenech doložen už roku 788 jako vévodský hospodářský dvůr.",
    "imageAlt": "Farní a proboštský kostel Nanebevzetí Panny Marie v Mattighofenu, fotografovaný v roce 2025",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Mattighofen leží v údolí řeky Mattig a jeho jméno patří k nejstarším místním názvům v okrese Braunau. Osídlení zde dokládají nálezy z doby halštatské i římské. Roku 757 tu vznikla královská falc, o staletí později se místo stalo správním centrem Mattiggauské oblasti. Zámek je písemně doložen už roku 788 jako vévodský hospodářský dvůr; dnešní italsky laděnou podobu získal při přestavbě roku 1799. Městské náměstí dlouhé přes 300 metrů lemují barevné měšťanské domy s typickými vysokými štítovými fasádami stylu Inn-Salzach, které kdysi pomáhaly bránit šíření požárů. Roku 1436 zde rytíř Hans Kuchler založil kolegiátní kapitulu a roku 1986 bylo Mattighofen povýšeno na město. Dodnes je důležitým centrem Innviertelu."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Mattighofen – historischer Stadtplatz und Inn-Salzach-Erbe | Europe Explorer",
    "description": "Entdecken Sie Mattighofen in Oberösterreich: den Inn-Salzach-Stadtplatz, das seit 788 belegte Schloss und die lange Geschichte des Mattiggaus.",
    "kicker": "Königspfalz und farbenfrohe Fassaden im Innviertel",
    "lead": "Mattighofen entwickelte sich vom frühmittelalterlichen Verwaltungszentrum zu einer Stadt, deren langer Platz von markanten Bürgerhäusern und einem Schloss mit Geschichte seit dem 8. Jahrhundert geprägt wird.",
    "support": "Entdecken Sie den historischen Stadtkern, das Schloss und die Umgebung von Mattighofen auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Mattighofen auf der Karte entdecken",
    "storyTitle": "Von der Königspfalz zur Stadt im Herzen des Innviertels",
    "factLabel": "Schon gewusst?",
    "fact": "Mattighofen wurde 1986 zur Stadt erhoben. Das Schloss ist bereits 788 als herzoglicher Wirtschaftshof urkundlich erwähnt.",
    "imageAlt": "Propsteipfarrkirche Mariä Himmelfahrt in Mattighofen, fotografiert im Jahr 2025",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "Mattighofen liegt im Tal der Mattig; sein Ortsname zählt zu den ältesten im Bezirk Braunau. Funde aus der Hallstattzeit und der Römerzeit belegen eine frühe Besiedlung. 757 entstand hier eine Königspfalz, später wurde der Ort zum Verwaltungszentrum des Mattiggaus. Das Schloss ist bereits 788 als herzoglicher Wirtschaftshof erwähnt; sein heutiges italienisch geprägtes Aussehen erhielt es 1799. Der über 300 Meter lange Stadtplatz wird von farbigen Bürgerhäusern mit den hohen Scheinfassaden des Inn-Salzach-Stils gesäumt. Sie verbargen einst die Dächer und sollten die Ausbreitung von Stadtbränden bremsen. 1436 gründete Ritter Hans Kuchler hier ein Kollegiatstift. Wegen seiner regionalen Bedeutung wurde Mattighofen 1986 zur Stadt erhoben."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Mattighofen – historic square and Inn-Salzach heritage | Europe Explorer",
    "description": "Discover Mattighofen in Upper Austria: its Inn-Salzach town square, a castle documented since 788 and the historic centre of the Mattiggau.",
    "kicker": "A royal palace and colourful Inn-Salzach façades",
    "lead": "Mattighofen grew from an early medieval regional centre into a town shaped by a long historic square, distinctive merchant façades and a castle with roots in the eighth century.",
    "support": "Explore the historic centre, castle and surroundings of Mattighofen on the interactive Europe Explorer map.",
    "cta": "Explore Mattighofen on the map",
    "storyTitle": "From royal palace to a town in the heart of the Innviertel",
    "factLabel": "Did you know?",
    "fact": "Mattighofen became a city in 1986. Its castle is documented as a ducal estate as early as 788.",
    "imageAlt": "Parish and provost church of the Assumption of Mary in Mattighofen, photographed in 2025",
    "back": "Back to the Upper Austria guide",
    "story": "Mattighofen lies in the valley of the Mattig, and its name is among the oldest in the Braunau district. Finds from the Hallstatt period and Roman times point to early settlement. A royal palace stood here from 757, and the town later became the administrative centre of the Mattiggau. The castle is documented as a ducal estate as early as 788; it gained its Italian-influenced appearance in 1799. The town square stretches for more than 300 metres, lined with colourful merchant houses and the tall façades typical of the Inn-Salzach style. These once concealed the roofs and helped slow the spread of urban fires. In 1436, Knight Hans Kuchler founded a collegiate chapter here. Mattighofen was elevated to city status in 1986."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Mattighofen – plaza histórica y legado Inn-Salzach | Europe Explorer",
    "description": "Descubre Mattighofen, en Alta Austria: su plaza de estilo Inn-Salzach, el castillo documentado desde 788 y la historia del Mattiggau.",
    "kicker": "Un palacio real y fachadas de colores en el Innviertel",
    "lead": "Mattighofen pasó de ser un centro administrativo altomedieval a una ciudad marcada por una larga plaza histórica, fachadas burguesas singulares y un castillo con raíces en el siglo VIII.",
    "support": "Explora el centro histórico, el castillo y los alrededores de Mattighofen en el mapa interactivo de Europe Explorer.",
    "cta": "Explorar Mattighofen en el mapa",
    "storyTitle": "De palacio real a ciudad en el corazón del Innviertel",
    "factLabel": "¿Sabías que…?",
    "fact": "Mattighofen recibió el rango de ciudad en 1986. Su castillo aparece documentado como finca ducal ya en 788.",
    "imageAlt": "Iglesia parroquial y colegiata de la Asunción de María en Mattighofen, fotografiada en 2025",
    "back": "Volver a la guía de Alta Austria",
    "story": "Mattighofen se encuentra en el valle del río Mattig y su nombre es uno de los más antiguos del distrito de Braunau. Los hallazgos de la Edad del Hierro y de época romana muestran un poblamiento temprano. En 757 se estableció aquí un palacio real y, con el tiempo, el lugar se convirtió en centro administrativo del Mattiggau. El castillo aparece documentado en 788 como finca ducal y adquirió su aspecto actual, de influencia italiana, en una reforma de 1799. La plaza mayor, de más de 300 metros, está flanqueada por casas burguesas de colores y fachadas elevadas del estilo Inn-Salzach. Estas ocultaban los tejados y ayudaban a frenar la propagación de incendios. En 1436, el caballero Hans Kuchler fundó aquí una colegiata. Mattighofen obtuvo el rango de ciudad en 1986."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Mattighofen – place historique et héritage Inn-Salzach | Europe Explorer",
    "description": "Découvrez Mattighofen en Haute-Autriche : sa place de style Inn-Salzach, son château attesté depuis 788 et l’histoire du Mattiggau.",
    "kicker": "Palais royal et façades colorées de l’Innviertel",
    "lead": "Mattighofen est passée d’un centre administratif du haut Moyen Âge à une ville structurée par une longue place historique, des façades bourgeoises remarquables et un château dont l’histoire remonte au VIIIe siècle.",
    "support": "Explorez le centre historique, le château et les environs de Mattighofen sur la carte interactive Europe Explorer.",
    "cta": "Explorer Mattighofen sur la carte",
    "storyTitle": "Du palais royal à une ville au cœur de l’Innviertel",
    "factLabel": "Le saviez-vous ?",
    "fact": "Mattighofen a obtenu le statut de ville en 1986. Son château est attesté dès 788 comme domaine économique ducal.",
    "imageAlt": "Église paroissiale et prévôtale de l’Assomption de Marie à Mattighofen, photographiée en 2025",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Mattighofen se trouve dans la vallée de la Mattig et son nom compte parmi les plus anciens du district de Braunau. Des vestiges de l’âge du Fer et de l’époque romaine témoignent d’une occupation ancienne. Un palais royal y fut établi en 757 ; la localité devint ensuite le centre administratif du Mattiggau. Le château est mentionné dès 788 comme domaine ducal et prit son apparence actuelle, marquée par l’influence italienne, lors d’une transformation en 1799. La place principale, longue de plus de 300 mètres, est bordée de maisons colorées aux hautes façades du style Inn-Salzach. Celles-ci dissimulaient les toits et contribuaient à limiter la propagation des incendies. En 1436, le chevalier Hans Kuchler fonda ici un chapitre collégial. Mattighofen fut élevée au rang de ville en 1986."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Mattighofen – piazza storica ed eredità Inn-Salzach | Europe Explorer",
    "description": "Scopri Mattighofen, in Alta Austria: la piazza in stile Inn-Salzach, il castello documentato dal 788 e la storia del Mattiggau.",
    "kicker": "Una residenza reale e facciate colorate nell’Innviertel",
    "lead": "Mattighofen si è sviluppata da centro amministrativo altomedievale a città caratterizzata da una lunga piazza storica, facciate borghesi distintive e un castello con origini nell’VIII secolo.",
    "support": "Esplora il centro storico, il castello e i dintorni di Mattighofen sulla mappa interattiva di Europe Explorer.",
    "cta": "Esplora Mattighofen sulla mappa",
    "storyTitle": "Da residenza reale a città nel cuore dell’Innviertel",
    "factLabel": "Lo sapevi?",
    "fact": "Mattighofen è diventata città nel 1986. Il suo castello è documentato già nel 788 come tenuta economica ducale.",
    "imageAlt": "Chiesa parrocchiale e collegiata dell’Assunzione di Maria a Mattighofen, fotografata nel 2025",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Mattighofen sorge nella valle del fiume Mattig e il suo nome è tra i più antichi del distretto di Braunau. Reperti dell’età del Ferro e dell’epoca romana testimoniano un insediamento antico. Nel 757 fu fondata qui una residenza reale e, in seguito, il centro divenne il cuore amministrativo del Mattiggau. Il castello è documentato già nel 788 come tenuta ducale e assunse l’attuale aspetto di influenza italiana durante una ristrutturazione nel 1799. La piazza principale, lunga oltre 300 metri, è fiancheggiata da case colorate con le alte facciate dello stile Inn-Salzach. Un tempo queste nascondevano i tetti e contribuivano a limitare gli incendi. Nel 1436 il cavaliere Hans Kuchler fondò qui una collegiata. Mattighofen ottenne il titolo di città nel 1986."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Mattighofen – historisch plein en Inn-Salzach-erfgoed | Europe Explorer",
    "description": "Ontdek Mattighofen in Opper-Oostenrijk: het Inn-Salzach-stadsplein, het kasteel dat al in 788 wordt genoemd en de geschiedenis van de Mattiggau.",
    "kicker": "Een koninklijke palts en kleurrijke gevels in het Innviertel",
    "lead": "Mattighofen groeide van een vroegmiddeleeuws bestuurscentrum uit tot een stad met een lang historisch plein, opvallende burgergevels en een kasteel met wortels in de achtste eeuw.",
    "support": "Verken het historische centrum, het kasteel en de omgeving van Mattighofen op de interactieve kaart van Europe Explorer.",
    "cta": "Ontdek Mattighofen op de kaart",
    "storyTitle": "Van koninklijke palts tot stad in het hart van het Innviertel",
    "factLabel": "Wist je dat?",
    "fact": "Mattighofen kreeg in 1986 stadsrechten. Het kasteel wordt al in 788 vermeld als hertogelijk landgoed.",
    "imageAlt": "Parochie- en proosdijkerk Maria-Tenhemelopneming in Mattighofen, gefotografeerd in 2025",
    "back": "Terug naar de gids voor Opper-Oostenrijk",
    "story": "Mattighofen ligt in het dal van de Mattig en de plaatsnaam behoort tot de oudste in het district Braunau. Vondsten uit de Hallstattperiode en de Romeinse tijd wijzen op vroege bewoning. In 757 werd hier een koninklijke palts gevestigd; later groeide de plaats uit tot bestuurlijk centrum van de Mattiggau. Het kasteel wordt al in 788 vermeld als hertogelijk landgoed en kreeg zijn huidige, Italiaans geïnspireerde uiterlijk bij een verbouwing in 1799. Het meer dan 300 meter lange Stadtplatz wordt omringd door kleurrijke huizen met hoge gevels in de Inn-Salzach-stijl. Die verborgen vroeger de daken en hielpen stadsbranden te beperken. In 1436 stichtte ridder Hans Kuchler hier een kapittel. Vanwege zijn regionale betekenis kreeg Mattighofen in 1986 de status van stad."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Mattighofen</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Mattighofen',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.106667, longitude: 13.149444 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Mattighofen', item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Mattighofen</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="964" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
