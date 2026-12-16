import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

// Map focus: Stadtturm and the historic Stadtplatz.

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/schwanenstadt'
const DESTINATION_ID = 'at-schwanenstadt'
const CENTER = { lat: '48.05425', lon: '13.772583', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Schwanenstadt_Stadttor.JPG/960px-Schwanenstadt_Stadttor.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Schwanenstadt_Stadttor.JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "width": 960,
  "height": 1388
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Schwanenstadt – historické městečko s městskou věží a kostelem sv. Michaela | Europe Explorer",
    "description": "Objevte Schwanenstadt v Horním Rakousku: historické náměstí, městskou věž, kostel sv. Michaela i příběhy z římské a napoleonské doby.",
    "kicker": "Malé město s římskými stopami a věží nad historickým náměstím",
    "lead": "Schwanenstadt spojuje kompaktní historické centrum, někdejší městskou bránu a výraznou věž kostela sv. Michaela. Jeho příběh sahá od římských cest až k napoleonským válkám.",
    "support": "Prozkoumejte historické centrum, městskou věž i další místa Horního Rakouska na mapě Europe Exploreru.",
    "cta": "Prozkoumat Schwanenstadt na mapě",
    "storyTitle": "Město na staré cestě podhůřím Alp",
    "factLabel": "Věděli jste?",
    "fact": "Schwanenstadt získal městská práva roku 1627. V roce 2027 si připomíná 400 let od povýšení na město.",
    "imageAlt": "Historická městská brána Stadttor v Schwanenstadtu s věží kostela sv. Michaela v pozadí",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Schwanenstadt vyrostl kolem tržiště na staré cestě přes podhůří Alp. Osídlení zde sahá do římské doby; s okolím bývá spojována stanice Tergolape, její přesná poloha však není jistá. Tržní osada získala městská práva roku 1627, kdy ji Adam hrabě z Herberstorffu povýšil na město. Historické náměstí dodnes spojuje radnici, měšťanské domy a každodenní život. Průjezdní Stadtturm připomíná někdejší vstup do města a dnes hostí výstavy. Nad střechami se zvedá 78 metrů vysoká věž kostela sv. Michaela, vysvěceného roku 1902. Uvnitř se uchovává pozdně gotická Madona z doby kolem roku 1470. Pausingerova vila ukrývá vlastivědné muzeum s archeologickými nálezy. Dvanáct malovaných dřevěných vojáků zvaných Franzosenzaun připomíná ostřelování města během napoleonských válek roku 1809."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Schwanenstadt – historische Kleinstadt mit Stadtturm und Stadtpfarrkirche | Europe Explorer",
    "description": "Entdecken Sie Schwanenstadt: den historischen Stadtplatz, den Stadtturm, St. Michael und Spuren aus Römerzeit und Napoleonischen Kriegen.",
    "kicker": "Kleine Stadt mit römischen Spuren und markantem Kirchturm",
    "lead": "Schwanenstadt verbindet einen kompakten historischen Stadtkern, einen früheren Stadttordurchgang und den weithin sichtbaren Turm der Stadtpfarrkirche St. Michael.",
    "support": "Entdecken Sie Stadtplatz, Stadtturm und weitere Orte Oberösterreichs auf der Europe-Explorer-Karte.",
    "cta": "Schwanenstadt auf der Karte entdecken",
    "storyTitle": "Eine Stadt an einer alten Verkehrsroute",
    "factLabel": "Schon gewusst?",
    "fact": "Schwanenstadt erhielt 1627 das Stadtrecht. 2027 erinnert die Stadt an 400 Jahre Stadterhebung.",
    "imageAlt": "Historisches Stadttor von Schwanenstadt mit dem Turm der Stadtpfarrkirche St. Michael im Hintergrund",
    "back": "Zurück zum Oberösterreich-Guide",
    "story": "Schwanenstadt entstand an einer alten Verkehrsroute durch das Alpenvorland rund um seinen Marktplatz. Römische Spuren weisen auf Tergolape hin; der genaue Ort ist ungewiss. 1627 erhob Adam Graf von Herberstorff den Markt zur Stadt. Am Stadtplatz stehen Rathaus und historische Bürgerhäuser. Der Stadtturm, einst Stadttor, zeigt heute Ausstellungen. Über den Dächern erhebt sich der 78 Meter hohe Turm der 1902 geweihten Stadtpfarrkirche St. Michael. Drinnen blieb eine spätgotische Madonna aus der Zeit um 1470 erhalten. Die Pausinger-Villa beherbergt das Heimatmuseum mit archäologischen Funden und Zeugnissen der Stadtgeschichte. Zwölf bemalte Holzsoldaten in der Traunfallgasse, der sogenannte Franzosenzaun, erinnern an die Beschießung Schwanenstadts während der Napoleonischen Kriege 1809."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Schwanenstadt – historic town, Stadtturm and St Michael’s Church | Europe Explorer",
    "description": "Discover Schwanenstadt in Upper Austria: its historic square, former town gateway, St Michael’s Church and stories from Roman times to the Napoleonic era.",
    "kicker": "A small town with Roman traces and a landmark church tower",
    "lead": "Schwanenstadt brings together a compact historic centre, a former town gateway and the striking tower of St Michael’s Church. Its story reaches from Roman roads to the Napoleonic era.",
    "support": "Explore the historic centre, the Stadtturm and other places in Upper Austria on the Europe Explorer map.",
    "cta": "Explore Schwanenstadt on the map",
    "storyTitle": "A town on an old route through the foothills",
    "factLabel": "Did you know?",
    "fact": "Schwanenstadt received town status in 1627 and marks the 400th anniversary of that elevation in 2027.",
    "imageAlt": "Historic town gate in Schwanenstadt with the tower of St Michael’s parish church behind it",
    "back": "Back to the Upper Austria guide",
    "story": "Schwanenstadt grew around a market square on an old route through the Alpine foothills. Roman Tergolape is associated with the area, though its exact location is uncertain. In 1627, Adam, Count of Herberstorff, raised the market to town status. The Stadtplatz still centres on the town hall and historic houses. The former gateway, the Stadtturm, now hosts exhibitions. St Michael’s parish church was consecrated in 1902; its 78-metre tower dominates the skyline and a late-Gothic Madonna from around 1470 survives inside. The Pausinger Villa houses a local museum of archaeology and town history. Twelve painted wooden soldiers in Traunfallgasse, known as the Franzosenzaun, commemorate Schwanenstadt’s bombardment during the Napoleonic conflicts of 1809."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Schwanenstadt – ciudad histórica, Stadtturm e iglesia de San Miguel | Europe Explorer",
    "description": "Descubre Schwanenstadt: su plaza histórica, la antigua puerta urbana, la iglesia de San Miguel y huellas de la época romana y napoleónica.",
    "kicker": "Una pequeña ciudad con huellas romanas y una torre emblemática",
    "lead": "Schwanenstadt reúne un centro histórico compacto, una antigua puerta de la ciudad y la llamativa torre de la iglesia de San Miguel. Su historia enlaza las rutas romanas con la época napoleónica.",
    "support": "Explora el centro histórico, el Stadtturm y otros lugares de Alta Austria en el mapa de Europe Explorer.",
    "cta": "Explorar Schwanenstadt en el mapa",
    "storyTitle": "Una ciudad junto a una antigua ruta alpina",
    "factLabel": "¿Sabías que…?",
    "fact": "Schwanenstadt obtuvo el rango de ciudad en 1627 y en 2027 conmemora el 400 aniversario de aquel acontecimiento.",
    "imageAlt": "Antigua puerta urbana de Schwanenstadt con la torre de la iglesia de San Miguel al fondo",
    "back": "Volver a la guía de Alta Austria",
    "story": "Schwanenstadt creció en torno a una plaza de mercado junto a una antigua ruta por las estribaciones alpinas. La estación romana Tergolape se relaciona con la zona, aunque su ubicación es incierta. En 1627, Adam, conde de Herberstorff, elevó el mercado a ciudad. La plaza central reúne el ayuntamiento y casas históricas. La torre de paso, el Stadtturm, recuerda la antigua entrada y acoge exposiciones. La iglesia parroquial de San Miguel fue consagrada en 1902; su torre de 78 metros domina la ciudad y conserva una Virgen tardogótica de hacia 1470. La villa Pausinger alberga el museo local, con hallazgos arqueológicos e historia urbana. Doce soldados de madera pintados en Traunfallgasse, conocidos como Franzosenzaun, recuerdan el bombardeo durante las guerras napoleónicas de 1809."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Schwanenstadt – petite ville historique, Stadtturm et église Saint-Michel | Europe Explorer",
    "description": "Découvrez Schwanenstadt : sa place historique, son ancienne porte, l’église Saint-Michel et des traces romaines et napoléoniennes.",
    "kicker": "Une petite ville aux traces romaines et au clocher remarquable",
    "lead": "Schwanenstadt associe un centre historique compact, une ancienne porte de ville et la tour imposante de l’église Saint-Michel. Son histoire relie les voies romaines à l’époque napoléonienne.",
    "support": "Explorez le centre historique, la Stadtturm et d’autres lieux de Haute-Autriche sur la carte Europe Explorer.",
    "cta": "Explorer Schwanenstadt sur la carte",
    "storyTitle": "Une ville sur une ancienne route alpine",
    "factLabel": "Le saviez-vous ?",
    "fact": "Schwanenstadt a reçu le statut de ville en 1627 et en célèbre le 400e anniversaire en 2027.",
    "imageAlt": "Ancienne porte de Schwanenstadt avec la tour de l’église paroissiale Saint-Michel à l’arrière-plan",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Schwanenstadt s’est développée autour d’une place de marché sur une ancienne voie traversant les premiers reliefs alpins. Tergolape, station romaine, est liée à la région, mais son emplacement reste incertain. En 1627, Adam, comte de Herberstorff, éleva le marché au rang de ville. La place réunit mairie et maisons anciennes. L’ancienne porte Stadtturm accueille des expositions. L’église Saint-Michel fut consacrée en 1902 ; sa tour de 78 mètres domine les toits et conserve une Vierge gothique tardive datant d’environ 1470. La villa Pausinger abrite le musée local, avec des découvertes archéologiques et l’histoire urbaine. Dans la Traunfallgasse, douze soldats de bois peints, appelés Franzosenzaun, commémorent le bombardement de la ville pendant les guerres napoléoniennes de 1809."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Schwanenstadt – città storica, Stadtturm e chiesa di San Michele | Europe Explorer",
    "description": "Scopri Schwanenstadt: la piazza storica, l’antica porta cittadina, la chiesa di San Michele e le tracce dell’epoca romana e napoleonica.",
    "kicker": "Una piccola città con tracce romane e un campanile inconfondibile",
    "lead": "Schwanenstadt unisce un compatto centro storico, un’antica porta cittadina e la slanciata torre della chiesa di San Michele. La sua storia attraversa le vie romane e l’età napoleonica.",
    "support": "Esplora il centro storico, la Stadtturm e altri luoghi dell’Alta Austria sulla mappa di Europe Explorer.",
    "cta": "Esplora Schwanenstadt sulla mappa",
    "storyTitle": "Una città lungo un’antica via ai piedi delle Alpi",
    "factLabel": "Lo sapevi?",
    "fact": "Schwanenstadt ottenne il titolo di città nel 1627 e nel 2027 ne celebra il 400º anniversario.",
    "imageAlt": "Antica porta cittadina di Schwanenstadt con sullo sfondo la torre della chiesa di San Michele",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Schwanenstadt si sviluppò attorno alla piazza del mercato, lungo un’antica via ai piedi delle Alpi. La stazione romana di Tergolape è collegata a questa zona, ma la sua posizione precisa resta incerta. Nel 1627 Adam, conte di Herberstorff, elevò il mercato al rango di città. La Stadtplatz riunisce ancora il municipio e le case storiche. La Stadtturm, un tempo porta d’accesso, ospita oggi mostre. La chiesa di San Michele fu consacrata nel 1902; la sua torre di 78 metri domina il centro e custodisce una Madonna tardogotica del 1470 circa. La villa Pausinger ospita il museo locale, con reperti archeologici e storia cittadina. In Traunfallgasse, dodici soldatini di legno dipinti, noti come Franzosenzaun, ricordano il bombardamento della città durante le guerre napoleoniche del 1809."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Schwanenstadt – historisch stadje met Stadtturm en Sint-Michaëlkerk | Europe Explorer",
    "description": "Ontdek Schwanenstadt: het historische plein, de voormalige stadspoort, de Sint-Michaëlkerk en sporen uit de Romeinse en Napoleontische tijd.",
    "kicker": "Een klein stadje met Romeinse sporen en een markante kerktoren",
    "lead": "Schwanenstadt combineert een compact historisch centrum, een voormalige stadspoort en de opvallende toren van de Sint-Michaëlkerk. De geschiedenis reikt van Romeinse wegen tot de Napoleontische tijd.",
    "support": "Verken het historische centrum, de Stadtturm en andere plekken in Opper-Oostenrijk op de Europe Explorer-kaart.",
    "cta": "Ontdek Schwanenstadt op de kaart",
    "storyTitle": "Een stad aan een oude route door het Alpenvoorland",
    "factLabel": "Wist je dat?",
    "fact": "Schwanenstadt kreeg in 1627 stadsrechten en herdenkt in 2027 de 400e verjaardag daarvan.",
    "imageAlt": "Historische stadspoort van Schwanenstadt met de toren van de Sint-Michaëlkerk op de achtergrond",
    "back": "Terug naar de gids voor Opper-Oostenrijk",
    "story": "Schwanenstadt ontstond rond een marktplein aan een oude route door het Alpenvoorland. De Romeinse wegpost Tergolape wordt met de streek verbonden, maar de ligging is onzeker. In 1627 verhief Adam, graaf von Herberstorff, de markt tot stad. Het Stadtplatz verenigt nog altijd het stadhuis en historische huizen. De Stadtturm, ooit een stadspoort, herbergt tegenwoordig exposities. De parochiekerk Sint-Michael werd in 1902 ingewijd; de toren van 78 meter bepaalt het stadsbeeld en binnen wordt een laatgotische Madonna uit circa 1470 bewaard. In de Pausinger-villa is het streekmuseum gevestigd, met archeologische vondsten en stadsgeschiedenis. Twaalf houten soldaten aan de Traunfallgasse, de Franzosenzaun, herinneren aan de beschieting tijdens de Napoleontische oorlogen in 1809."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Schwanenstadt</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Schwanenstadt',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.05425, longitude: 13.772583 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Schwanenstadt', item: canonical }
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Schwanenstadt</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="852" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
