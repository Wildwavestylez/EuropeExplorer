import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/pregarten'
const DESTINATION_ID = 'at-pregarten'
const CENTER = { lat: '48.35498', lon: '14.53080', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Stadtzentrum_Pregarten.jpg/1280px-Stadtzentrum_Pregarten.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Stadtzentrum_Pregarten.jpg",
  "author": "Lukas Weingartner",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 1280,
  "height": 853
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Pregarten – historické tržní město nad údolím Feldaist | Europe Explorer",
    "description": "Objevte Pregarten v Mühlviertelu: středověké tržní dějiny, kostel sv. Anny, keramiku i kulturní dům Bruckmühle.",
    "kicker": "Město na staré obchodní cestě do Mühlviertelu",
    "lead": "Pregarten vyrostl nad údolím Feldaist na někdejší severojižní obchodní trase. Jeho náměstí, novogotický kostel svaté Anny a příběh místní keramiky vyprávějí o městě, které spojuje řemeslnou tradici s živou kulturou.",
    "support": "Prozkoumejte historické centrum Pregartenu, údolí Feldaist i další místa Horního Rakouska na mapě Europe Exploreru.",
    "cta": "Prozkoumat Pregarten na mapě",
    "storyTitle": "Od středověkého trhu k městu kultury",
    "factLabel": "Věděli jste?",
    "fact": "Pregarten získal městská práva 31. května 2003; první písemná zmínka pochází z roku 1230.",
    "imageAlt": "Panoramatický pohled na centrum Pregartenu se Stadtplatzem a věží kostela svaté Anny",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Pregarten leží v dolním Mühlviertelu nad údolím řeky Feldaist. První písemná zmínka pochází z roku 1230; roku 1356 je místo doloženo jako prosperující trh. Poloha na obchodní cestě z Mauthausenu do Freistadtu podporovala místní řemesla. Významné bylo plátenictví a tkalcovství, které utvářely hospodářství až do 19. století. Roku 1905 zahájila v dnešní Bruckmühle provoz První hornorakouská kameninová továrna; výroba skončila v roce 1925. Městské muzeum uchovává její výrobky. Dominantou centra je novogotický kostel svaté Anny, postavený podle projektu Otto Schirmera v letech 1893–1897. Pregarten získal městská práva 31. května 2003. Dnes propojuje tržní minulost s kulturním programem Bruckmühle a cestami chráněným údolím Feldaist."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Pregarten – historische Marktstadt über dem Feldaisttal | Europe Explorer",
    "description": "Entdecken Sie Pregarten im Mühlviertel: Marktgeschichte, die neugotische Pfarrkirche St. Anna, Keramik und das Kulturhaus Bruckmühle.",
    "kicker": "Eine Stadt an der alten Handelsroute ins Mühlviertel",
    "lead": "Pregarten entwickelte sich oberhalb des Feldaisttals an einer wichtigen Nord-Süd-Handelsroute. Stadtplatz, neugotische Pfarrkirche St. Anna und die Keramiktradition erzählen von einem Ort, der Handwerk und lebendige Kultur verbindet.",
    "support": "Entdecken Sie Pregartens Zentrum, das Feldaisttal und weitere Orte Oberösterreichs auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Pregarten auf der Karte entdecken",
    "storyTitle": "Vom mittelalterlichen Markt zur Kulturstadt",
    "factLabel": "Schon gewusst?",
    "fact": "Pregarten wurde am 31. Mai 2003 zur Stadt erhoben; die erste urkundliche Erwähnung stammt aus dem Jahr 1230.",
    "imageAlt": "Blick über das Zentrum von Pregarten mit Stadtplatz und Turm der Pfarrkirche St. Anna",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "Pregarten liegt im unteren Mühlviertel oberhalb des Feldaisttals. Die erste urkundliche Erwähnung stammt aus dem Jahr 1230; 1356 wird der Ort als bedeutender Markt genannt. Seine Lage an der Handelsstraße von Mauthausen nach Freistadt förderte das lokale Gewerbe. Besonders die Leinenweberei prägte die Wirtschaft bis ins 19. Jahrhundert. 1905 nahm die Erste Oberösterreichische Steingutfabrik in der heutigen Bruckmühle den Betrieb auf; 1925 endete die Produktion. Das Stadtmuseum bewahrt ihre Erzeugnisse. Das Zentrum prägt die neugotische Pfarrkirche St. Anna, die nach Plänen Otto Schirmers 1893–1897 errichtet wurde. Am 31. Mai 2003 erhielt Pregarten das Stadtrecht. Heute verbindet die Stadt ihre Marktgeschichte mit dem Kulturprogramm der Bruckmühle und Wegen durch das geschützte Feldaisttal."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Pregarten – a historic market town above the Feldaist Valley | Europe Explorer",
    "description": "Discover Pregarten in the Mühlviertel: medieval market heritage, neo-Gothic St Anne’s Church, historic pottery and Bruckmühle cultural centre.",
    "kicker": "A town shaped by an old north–south trade route",
    "lead": "Pregarten grew above the Feldaist Valley along an important north–south trading route. Its market square, neo-Gothic St Anne’s Church and pottery heritage tell the story of a town where craftsmanship meets a lively cultural scene.",
    "support": "Explore Pregarten’s historic centre, the Feldaist Valley and other places in Upper Austria on the Europe Explorer map.",
    "cta": "Explore Pregarten on the map",
    "storyTitle": "From medieval market to a town of culture",
    "factLabel": "Did you know?",
    "fact": "Pregarten received town status on 31 May 2003; its first documented mention dates from 1230.",
    "imageAlt": "Panoramic view of Pregarten town centre, with the market square and tower of St Anne’s Church",
    "back": "Back to the Upper Austria guide",
    "story": "Pregarten lies in the Lower Mühlviertel above the valley of the River Feldaist. Its first written mention dates from 1230; by 1356 it was a thriving market. Its position on the trade route from Mauthausen to Freistadt supported local crafts. Linen weaving was especially important into the nineteenth century. In 1905, the First Upper Austrian Stoneware Factory opened in today’s Bruckmühle building; production ended in 1925. The town museum preserves examples of its ceramics. The centre is marked by the neo-Gothic parish church of St Anne, designed by Otto Schirmer and built from 1893 to 1897. Pregarten received town status on 31 May 2003. Today, its market heritage meets performances at the Bruckmühle cultural centre and walking routes through the protected Feldaist Valley."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Pregarten – histórica villa de mercado sobre el valle del Feldaist | Europe Explorer",
    "description": "Descubre Pregarten, en el Mühlviertel: su pasado comercial medieval, la iglesia neogótica de Santa Ana, la cerámica y Bruckmühle.",
    "kicker": "Una localidad marcada por una antigua ruta comercial",
    "lead": "Pregarten creció sobre el valle del Feldaist, junto a una importante ruta comercial de norte a sur. Su plaza, la iglesia neogótica de Santa Ana y la tradición ceramista cuentan la historia de una ciudad donde conviven los oficios y la cultura.",
    "support": "Explora el centro histórico de Pregarten, el valle del Feldaist y otros lugares de Alta Austria en el mapa de Europe Explorer.",
    "cta": "Explorar Pregarten en el mapa",
    "storyTitle": "De mercado medieval a ciudad de cultura",
    "factLabel": "¿Sabías que…?",
    "fact": "Pregarten obtuvo el título de ciudad el 31 de mayo de 2003; su primera mención documental data de 1230.",
    "imageAlt": "Vista panorámica del centro de Pregarten con la plaza y la torre de la iglesia de Santa Ana",
    "back": "Volver a la guía de Alta Austria",
    "story": "Pregarten se encuentra en el Mühlviertel inferior, sobre el valle del río Feldaist. La primera mención escrita data de 1230; en 1356 ya se describía como un mercado próspero. Su posición en la ruta comercial entre Mauthausen y Freistadt favoreció los oficios locales. El tejido del lino fue importante hasta el siglo XIX. En 1905 abrió en la actual Bruckmühle la Primera Fábrica de Loza de Alta Austria; la producción terminó en 1925. El museo municipal conserva piezas de aquella producción. El centro está dominado por la iglesia neogótica de Santa Ana, diseñada por Otto Schirmer y construida entre 1893 y 1897. Pregarten obtuvo el título de ciudad el 31 de mayo de 2003. Hoy combina su pasado comercial con la programación cultural de Bruckmühle y los senderos del valle protegido del Feldaist."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Pregarten – ancienne ville de marché au-dessus de la vallée de la Feldaist | Europe Explorer",
    "description": "Découvrez Pregarten, dans le Mühlviertel : son histoire marchande médiévale, l’église néogothique Sainte-Anne, la céramique et Bruckmühle.",
    "kicker": "Une ville façonnée par une ancienne route commerciale",
    "lead": "Pregarten s’est développée au-dessus de la vallée de la Feldaist, sur un important axe commercial nord-sud. Sa place, l’église néogothique Sainte-Anne et son passé céramique racontent une ville où artisanat et culture se rencontrent.",
    "support": "Explorez le centre historique de Pregarten, la vallée de la Feldaist et d’autres lieux de Haute-Autriche sur la carte Europe Explorer.",
    "cta": "Explorer Pregarten sur la carte",
    "storyTitle": "Du marché médiéval à la ville de culture",
    "factLabel": "Le saviez-vous ?",
    "fact": "Pregarten a obtenu le statut de ville le 31 mai 2003 ; sa première mention écrite date de 1230.",
    "imageAlt": "Vue panoramique du centre de Pregarten, de sa place et du clocher de l’église Sainte-Anne",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Pregarten se trouve dans le bas Mühlviertel, au-dessus de la vallée de la Feldaist. La première mention écrite date de 1230 ; en 1356, le lieu est déjà décrit comme un marché prospère. Sa position sur la route commerciale entre Mauthausen et Freistadt a favorisé l’artisanat. Le tissage du lin fut important jusqu’au XIXe siècle. En 1905, la Première fabrique de grès cérame de Haute-Autriche ouvrit dans le bâtiment de l’actuelle Bruckmühle ; la production cessa en 1925. Le musée conserve des objets de cette production. Le centre est dominé par l’église néogothique Sainte-Anne, conçue par Otto Schirmer et construite de 1893 à 1897. Pregarten obtint le statut de ville le 31 mai 2003. Aujourd’hui, son passé marchand côtoie les spectacles de la Bruckmühle et les sentiers de la Feldaist."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Pregarten – antica città di mercato sopra la valle della Feldaist | Europe Explorer",
    "description": "Scopri Pregarten nel Mühlviertel: la storia del mercato medievale, la chiesa neogotica di Sant’Anna, la ceramica e Bruckmühle.",
    "kicker": "Una città nata lungo un’antica via commerciale",
    "lead": "Pregarten si sviluppò sopra la valle della Feldaist, lungo un’importante rotta commerciale nord-sud. La piazza, la chiesa neogotica di Sant’Anna e la tradizione ceramica raccontano un luogo in cui artigianato e cultura convivono.",
    "support": "Esplora il centro storico di Pregarten, la valle della Feldaist e altri luoghi dell’Alta Austria sulla mappa Europe Explorer.",
    "cta": "Esplora Pregarten sulla mappa",
    "storyTitle": "Da mercato medievale a città della cultura",
    "factLabel": "Lo sapevi?",
    "fact": "Pregarten ha ottenuto il titolo di città il 31 maggio 2003; la prima menzione documentaria risale al 1230.",
    "imageAlt": "Veduta panoramica del centro di Pregarten con la piazza e il campanile della chiesa di Sant’Anna",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Pregarten sorge nel Mühlviertel inferiore, sopra la valle del fiume Feldaist. La prima citazione scritta risale al 1230; nel 1356 il luogo era descritto come un mercato fiorente. La posizione sulla via commerciale tra Mauthausen e Freistadt favorì i mestieri locali. La tessitura del lino fu importante fino al XIX secolo. Nel 1905 la Prima fabbrica di gres dell’Alta Austria aprì nell’edificio dell’attuale Bruckmühle; la produzione terminò nel 1925. Il museo cittadino conserva esempi di quella ceramica. Il centro è dominato dalla chiesa neogotica di Sant’Anna, progettata da Otto Schirmer e costruita tra il 1893 e il 1897. Pregarten ottenne il titolo di città il 31 maggio 2003. Oggi unisce la sua eredità mercantile agli eventi della Bruckmühle e ai sentieri della Feldaist."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Pregarten – historische marktstad boven het Feldaistdal | Europe Explorer",
    "description": "Ontdek Pregarten in het Mühlviertel: middeleeuwse marktgeschiedenis, de neogotische Sint-Annakerk, keramiek en cultuurhuis Bruckmühle.",
    "kicker": "Een stad gevormd door een oude handelsroute",
    "lead": "Pregarten groeide boven het Feldaistdal langs een belangrijke noord-zuidhandelsroute. Het marktplein, de neogotische Sint-Annakerk en de keramiekgeschiedenis vertellen over een plaats waar ambacht en cultuur samenkomen.",
    "support": "Ontdek het historische centrum van Pregarten, het Feldaistdal en andere plaatsen in Opper-Oostenrijk op de kaart van Europe Explorer.",
    "cta": "Ontdek Pregarten op de kaart",
    "storyTitle": "Van middeleeuwse markt tot cultuurstad",
    "factLabel": "Wist je dat?",
    "fact": "Pregarten kreeg op 31 mei 2003 stadsrechten; de eerste schriftelijke vermelding dateert uit 1230.",
    "imageAlt": "Panoramisch uitzicht op het centrum van Pregarten met het marktplein en de toren van de Sint-Annakerk",
    "back": "Terug naar de gids van Opper-Oostenrijk",
    "story": "Pregarten ligt in het Untere Mühlviertel boven het dal van de rivier de Feldaist. De eerste schriftelijke vermelding dateert uit 1230; in 1356 werd de plaats al een bloeiende markt genoemd. De ligging aan de handelsroute tussen Mauthausen en Freistadt stimuleerde ambachten. Vooral de linnenweverij was belangrijk tot in de negentiende eeuw. In 1905 begon de Eerste Opper-Oostenrijkse steengoedfabriek in het huidige gebouw van Bruckmühle; de productie stopte in 1925. Het stadsmuseum bewaart voorbeelden van het aardewerk. De neogotische parochiekerk Sint-Anna, ontworpen door Otto Schirmer en gebouwd van 1893 tot 1897, bepaalt het centrum. Op 31 mei 2003 kreeg Pregarten stadsrechten. Vandaag combineert de stad haar marktverleden met Bruckmühle en wandelpaden langs de Feldaist."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Pregarten</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Pregarten',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.35498, longitude: 14.53080 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Pregarten', item: canonical }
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Pregarten</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="1441" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
