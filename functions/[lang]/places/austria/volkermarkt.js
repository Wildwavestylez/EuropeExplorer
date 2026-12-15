import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/volkermarkt'
const DESTINATION_ID = 'at-volkermarkt'
const CENTER = { lat: '46.659700', lon: '14.634150', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/kaernten'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/V%C3%B6lkermarkt%2C_kerk_positie1_foto1_2011-07-22_12.50.jpg/960px-V%C3%B6lkermarkt%2C_kerk_positie1_foto1_2011-07-22_12.50.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:V%C3%B6lkermarkt,_kerk_positie1_foto1_2011-07-22_12.50.jpg",
  "author": "Michielverbeek",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "width": 960,
  "height": 1280
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Korutany",
    "title": "Völkermarkt – historické město na Drávě a brána do Alp-Adria | Europe Explorer",
    "description": "Poznejte Völkermarkt: gotický kostel sv. Jakuba, živé hlavní náměstí a dějiny města, které po staletí spojovalo obchodní cesty Korutan.",
    "kicker": "Korutanské město mostů, obchodu a jižanského rytmu",
    "lead": "Völkermarkt vyrostl u důležitého přechodu přes Drávu. Jeho historické centrum s kostelem sv. Jakuba, hlavním náměstím a kavárenskými ulicemi dodnes připomíná, že město bylo po staletí křižovatkou cest mezi Alpami, Itálií a Slovinskem.",
    "support": "Prozkoumejte kostel sv. Jakuba, hlavní náměstí i další místa Korutan na mapě Europe Exploreru.",
    "cta": "Prozkoumat Völkermarkt na mapě",
    "storyTitle": "Most přes Drávu, který dal vzniknout městu",
    "factLabel": "Věděli jste?",
    "fact": "Kostel sv. Jakuba je písemně doložen už roku 1136. Jeho 94 metrů vysoká věž je nejvyšší přístupnou kostelní věží v Korutanech.",
    "imageAlt": "Kostel svatého Jakuba, výrazná gotická dominanta historického centra Völkermarktu.",
    "back": "Zpět do Korutan",
    "story": "Völkermarkt se zrodil na důležitém přechodu přes Drávu. Listina z roku 878 zmiňuje zdejší most jako hraniční bod a roku 979 se objevuje královský dvůr. Roku 1007 připadla oblast biskupství v Bamberku, které ji drželo až do roku 1759. Mostní osada získala rozsáhlá tržní privilegia roku 1060 a roku 1240 je Völkermarkt poprvé výslovně označen jako město. O starobylosti centra svědčí také kostel sv. Jakuba, písemně doložený roku 1136. Město poznamenala zemětřesení, zejména katastrofa roku 1348, i opakované požáry. Nový rozmach přinesla železnice: Jižní dráha dorazila roku 1864 a proměnila Völkermarkt v důležitý dopravní uzel. Roku 1932 získal status statutárního města. Dnešní centrum kolem Hauptplatz spojuje historické fasády, kostelní věž a živý jižanský charakter Korutan."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Kärnten",
    "title": "Völkermarkt – historische Stadt an der Drau und Tor zur Alpen-Adria-Region | Europe Explorer",
    "description": "Entdecken Sie Völkermarkt mit der Stadtpfarrkirche St. Jakob, dem lebendigen Hauptplatz und seiner Geschichte als Handels- und Verkehrsknotenpunkt Kärntens.",
    "kicker": "Drau-Stadt zwischen Alpen, Adria und alten Handelswegen",
    "lead": "Völkermarkt entstand an einem wichtigen Drauübergang. Die Altstadt mit der Stadtpfarrkirche St. Jakob, dem Hauptplatz und ihren Cafés erinnert bis heute an eine Stadt, die Wege zwischen den Alpen, Italien und Slowenien verband.",
    "support": "Entdecken Sie die Stadtpfarrkirche St. Jakob, den Hauptplatz und weitere Orte Kärntens auf der Europe-Explorer-Karte.",
    "cta": "Völkermarkt auf der Karte entdecken",
    "storyTitle": "Eine Brücke über die Drau wird zur Stadt",
    "factLabel": "Schon gewusst?",
    "fact": "Die Stadtpfarrkirche St. Jakob ist bereits 1136 urkundlich erwähnt. Ihr 94 Meter hoher Turm ist der höchste begehbare Kirchturm Kärntens.",
    "imageAlt": "Die Stadtpfarrkirche St. Jakob, das markante gotische Wahrzeichen der Völkermarkter Altstadt.",
    "back": "Zurück nach Kärnten",
    "story": "Völkermarkt entstand an einem wichtigen Drauübergang. Eine Urkunde von 878 erwähnt die Brücke als Grenzpunkt; 979 ist ein Königshof belegt. 1007 kam das Gebiet an das Hochstift Bamberg, das es bis 1759 behielt. Die Brückensiedlung erhielt Marktprivilegien im Jahr 1060 und wurde 1240 erstmals ausdrücklich als Stadt bezeichnet. Die 1136 urkundlich erwähnte Stadtpfarrkirche St. Jakob zeugt von der langen Geschichte des Zentrums. Erdbeben, besonders jenes von 1348, und mehrere Brände prägten die folgenden Jahrhunderte. Einen Aufschwung brachte die Eisenbahn: 1864 erreichte die Südbahn Völkermarkt und machte den Ort zum Verkehrsknoten. Seit 1932 ist Völkermarkt eine Statutarstadt. Rund um den Hauptplatz treffen historische Fassaden, Kirchturm und das südliche Lebensgefühl Kärntens aufeinander."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Carinthia",
    "title": "Völkermarkt – historic Drau city and gateway to the Alpine-Adriatic region | Europe Explorer",
    "description": "Discover Völkermarkt, from St James’ Gothic parish church and the lively Hauptplatz to its history as a Carinthian trading and transport crossroads.",
    "kicker": "A riverside crossroads between the Alps and the Adriatic",
    "lead": "Völkermarkt grew around an important crossing of the River Drau. Its old town, St James’ parish church, main square and café-lined streets still reflect a place shaped by routes linking the Alps with Italy and Slovenia.",
    "support": "Explore St James’ Church, the main square and other Carinthian places on the Europe Explorer map.",
    "cta": "Explore Völkermarkt on the map",
    "storyTitle": "The Drau crossing that grew into a town",
    "factLabel": "Did you know?",
    "fact": "St James’ parish church is first documented in 1136. Its 94-metre tower is the tallest accessible church tower in Carinthia.",
    "imageAlt": "The parish church of St James, a distinctive Gothic landmark in Völkermarkt’s historic centre.",
    "back": "Back to Carinthia",
    "story": "Völkermarkt grew at an important crossing of the River Drau. A document from 878 mentions the bridge as a boundary point; a royal estate is recorded in 979. In 1007 the area passed to the Bishops of Bamberg, whose rule lasted until 1759. The bridge settlement received market privileges in 1060 and was described as a town in 1240. St James’ parish church, first documented in 1136, reflects the age of the historic centre. Earthquakes, especially the shock of 1348, and fires left deep marks. A new era began when the Southern Railway reached Völkermarkt in 1864, turning it into a transport junction. In 1932 Völkermarkt became a statutory city. Today the streets around Hauptplatz bring together historic façades, the church tower and Carinthia’s southern character, close to Italy and Slovenia."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Carintia",
    "title": "Völkermarkt – ciudad histórica junto al Drava y puerta de la región alpino-adriática | Europe Explorer",
    "description": "Descubre Völkermarkt, la iglesia gótica de San Jaime, la animada Hauptplatz y la historia de una ciudad comercial y ferroviaria de Carintia.",
    "kicker": "Una encrucijada junto al río entre los Alpes y el Adriático",
    "lead": "Völkermarkt creció alrededor de un importante paso sobre el río Drava. Su casco antiguo, la iglesia de San Jaime, la plaza principal y sus cafés conservan la memoria de una ciudad situada en las rutas entre los Alpes, Italia y Eslovenia.",
    "support": "Explora la iglesia de San Jaime, la plaza principal y otros lugares de Carintia en el mapa de Europe Explorer.",
    "cta": "Explorar Völkermarkt en el mapa",
    "storyTitle": "El puente sobre el Drava que dio origen a la ciudad",
    "factLabel": "¿Sabías que…?",
    "fact": "La iglesia parroquial de San Jaime aparece documentada en 1136. Su torre de 94 metros es la más alta de las torres eclesiásticas visitables de Carintia.",
    "imageAlt": "La iglesia parroquial de San Jaime, emblema gótico del centro histórico de Völkermarkt.",
    "back": "Volver a Carintia",
    "story": "La historia de Völkermarkt está ligada a un paso sobre el río Drava. Un documento de 878 menciona el puente como punto fronterizo y en 979 aparece una propiedad real. En 1007 el territorio pasó al obispado de Bamberg, que lo conservó hasta 1759. El asentamiento recibió privilegios de mercado en 1060 y fue mencionado como ciudad en 1240. La iglesia parroquial de San Jaime, documentada en 1136, recuerda la antigüedad del centro. Los terremotos, incluido el de 1348, y varios incendios marcaron su historia. El ferrocarril abrió una nueva etapa: la línea del Sur llegó en 1864 y convirtió Völkermarkt en un nudo de transportes. En 1932 obtuvo el estatus de ciudad autónoma. Hoy, las calles de Hauptplatz reúnen fachadas históricas, la torre de la iglesia y el carácter meridional de Carintia."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Carinthie",
    "title": "Völkermarkt – ville historique sur la Drave, au cœur de l’espace alpin-adriatique | Europe Explorer",
    "description": "Découvrez Völkermarkt, son église gothique Saint-Jacques, sa place principale animée et son histoire de carrefour commercial et ferroviaire de Carinthie.",
    "kicker": "Une ville de rivière entre Alpes et Adriatique",
    "lead": "Völkermarkt s’est développée autour d’un passage important sur la Drave. Son centre ancien, l’église Saint-Jacques, la place principale et ses cafés témoignent d’une ville située sur les routes reliant les Alpes à l’Italie et à la Slovénie.",
    "support": "Explorez l’église Saint-Jacques, la place principale et d’autres lieux de Carinthie sur la carte Europe Explorer.",
    "cta": "Explorer Völkermarkt sur la carte",
    "storyTitle": "Du pont sur la Drave à la ville de carrefour",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’église paroissiale Saint-Jacques est mentionnée dès 1136. Sa tour de 94 mètres est la plus haute tour d’église accessible de Carinthie.",
    "imageAlt": "L’église paroissiale Saint-Jacques, repère gothique du centre historique de Völkermarkt.",
    "back": "Retour en Carinthie",
    "story": "L’histoire de Völkermarkt est liée à un passage important sur la Drave. Un acte de 878 mentionne le pont local comme point de frontière ; un domaine royal apparaît en 979. En 1007, le territoire passe à l’évêché de Bamberg, qui le conserve jusqu’en 1759. Le bourg du pont reçoit des privilèges de marché en 1060 et Völkermarkt est qualifiée de ville en 1240. L’église Saint-Jacques, attestée dès 1136, témoigne de l’ancienneté du centre. Les séismes, dont celui de 1348, et plusieurs incendies marquent les siècles suivants. Le chemin de fer ouvre une nouvelle ère : la ligne du Sud atteint Völkermarkt en 1864 et en fait un nœud de transport. En 1932, la ville obtient le statut de cité autonome. Aujourd’hui, autour de la Hauptplatz, façades historiques, clocher et ambiance méridionale racontent la Carinthie."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Carinzia",
    "title": "Völkermarkt – città storica sulla Drava e porta della regione alpino-adriatica | Europe Explorer",
    "description": "Scopri Völkermarkt, la chiesa gotica di San Giacomo, la vivace piazza principale e la storia di un crocevia commerciale e ferroviario della Carinzia.",
    "kicker": "Una città sulla Drava tra Alpi e Adriatico",
    "lead": "Völkermarkt si è sviluppata attorno a un importante attraversamento della Drava. Il centro storico, la chiesa di San Giacomo, la piazza principale e i suoi caffè raccontano una città sulle vie che collegavano le Alpi all’Italia e alla Slovenia.",
    "support": "Esplora la chiesa di San Giacomo, la piazza principale e altri luoghi della Carinzia sulla mappa Europe Explorer.",
    "cta": "Esplora Völkermarkt sulla mappa",
    "storyTitle": "Il ponte sulla Drava che divenne una città",
    "factLabel": "Lo sapevi?",
    "fact": "La chiesa parrocchiale di San Giacomo è documentata per la prima volta nel 1136. La sua torre di 94 metri è la più alta torre ecclesiastica accessibile della Carinzia.",
    "imageAlt": "La chiesa parrocchiale di San Giacomo, caratteristico monumento gotico del centro storico di Völkermarkt.",
    "back": "Torna in Carinzia",
    "story": "La storia di Völkermarkt è legata a un attraversamento della Drava. Un documento dell’878 cita il ponte come punto di confine; nel 979 è attestata una proprietà reale. Nel 1007 il territorio passò al principato vescovile di Bamberga, che lo mantenne fino al 1759. L’insediamento ottenne privilegi di mercato nel 1060 e nel 1240 fu indicato come città. La chiesa di San Giacomo, menzionata nel 1136, testimonia l’antichità del centro. Terremoti, soprattutto quello del 1348, e incendi segnarono i secoli successivi. La ferrovia aprì una nuova fase: la Südbahn raggiunse Völkermarkt nel 1864, facendone un nodo dei trasporti. Nel 1932 divenne città a statuto autonomo. Oggi, attorno a Hauptplatz, facciate storiche, campanile e atmosfera meridionale raccontano la Carinzia."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Karinthië",
    "title": "Völkermarkt – historische stad aan de Drau en poort naar de Alpen-Adriatische regio | Europe Explorer",
    "description": "Ontdek Völkermarkt met de gotische Sint-Jakobskerk, het levendige Hauptplatz en de geschiedenis van een handels- en spoorwegknooppunt in Karinthië.",
    "kicker": "Een stad aan de rivier tussen Alpen en Adriatische Zee",
    "lead": "Völkermarkt groeide rond een belangrijke oversteek van de Drau. De oude binnenstad, de Sint-Jakobskerk, het centrale plein en de cafés herinneren aan een stad op de routes tussen de Alpen, Italië en Slovenië.",
    "support": "Ontdek de Sint-Jakobskerk, het centrale plein en andere plekken in Karinthië op de Europe Explorer-kaart.",
    "cta": "Ontdek Völkermarkt op de kaart",
    "storyTitle": "De brug over de Drau waaruit een stad groeide",
    "factLabel": "Wist je dat?",
    "fact": "De parochiekerk Sint-Jakob wordt al in 1136 schriftelijk vermeld. De toren van 94 meter is de hoogste toegankelijke kerktoren van Karinthië.",
    "imageAlt": "De parochiekerk Sint-Jakob, een markant gotisch herkenningspunt in de historische binnenstad van Völkermarkt.",
    "back": "Terug naar Karinthië",
    "story": "De geschiedenis van Völkermarkt is verbonden met een oversteek van de Drau. Een oorkonde uit 878 noemt de brug als grenspunt; in 979 wordt een koninklijk domein vermeld. In 1007 kwam het gebied bij het bisdom Bamberg, dat het tot 1759 behield. De brugnederzetting kreeg marktrechten in 1060 en werd in 1240 als stad aangeduid. De parochiekerk Sint-Jakob, vermeld in 1136, getuigt van de ouderdom van het centrum. Aardbevingen, vooral die van 1348, en stadsbranden drukten hun stempel op de stad. De spoorweg bracht nieuwe groei: de Südbahn bereikte Völkermarkt in 1864 en maakte het tot een vervoersknooppunt. In 1932 werd Völkermarkt een autonome statutaire stad. Vandaag verbinden de gevels rond Hauptplatz, de kerktoren en de zuidelijke sfeer de stad met de Alpen-Adriatische regio."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Völkermarkt</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Völkermarkt',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 46.6597, longitude: 14.63415 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Völkermarkt', item: canonical }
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Völkermarkt</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="639" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
