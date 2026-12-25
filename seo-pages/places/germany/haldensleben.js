import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

// Map focus: historic centre of Haldensleben, near the old town and Stendal Gate.
// Seven localized editorial versions, a verified landmark photo, and global nearest-eight discovery.

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/germany/haldensleben'
const DESTINATION_ID = 'de-haldensleben'
const CENTER = { lat: '52.2896', lon: '11.4098', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/germany'
const REGION_PATH = '/places/germany/saxony-anhalt'
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/100717%20Hundisburg%2C%20Haldensleben.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:100717_Hundisburg,_Haldensleben.jpg",
  "author": "Otto Reinhold",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 2576,
  "height": 1932
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_DE",
    "country": "Německo",
    "region": "Sasko-Anhaltsko",
    "title": "Haldensleben – historické město Börde, městské brány a zámek Hundisburg | Europe Explorer",
    "description": "Objevte Haldensleben, okresní město Börde s dochovanými středověkými branami, historickým centrem, starobylými megality a barokním zámkem Hundisburg.",
    "kicker": "Okresní město Börde · středověké brány a barokní zámek",
    "lead": "Haldensleben spojuje více než tisíciletou historii, zachovalé městské opevnění a krajinu pravěkých megalitů s pozoruhodným barokním zámkem Hundisburg.",
    "support": "Prozkoumejte staré město, Bülstringerskou bránu, Stendaler Tor, megalitické památky i zámek Hundisburg na mapě Europe Exploreru.",
    "cta": "Prozkoumat Haldensleben na mapě",
    "storyTitle": "Město středověkých bran a krajina dávných kamenných hrobů",
    "factLabel": "Věděli jste?",
    "fact": "Haldensleben je obklopen jednou z nejvýznamnějších oblastí souvislého výskytu megalitických hrobů ve střední Evropě.",
    "imageAlt": "Barokní zámek Hundisburg s historickou zahradou u Haldenslebenu",
    "back": "Zpět na Europe Explorer",
    "story": "Haldensleben, okresní město Börde v Sasku-Anhaltsku, bylo písemně zmíněno už roku 966. Jeho historické centrum si uchovalo části středověkého opevnění včetně Bülstringerské brány z 13. století a Stendaler Tor, které připomínají dobu, kdy městské vstupy chránily obchod i každodenní život. Za hradbami se střídají historické domy, kostely a klidné ulice, zatímco okolní krajina odhaluje mnohem starší minulost. V lesích a polích Börde leží rozsáhlé soubory neolitických megalitických hrobů, svědectví o osídlení před více než pěti tisíci lety. Nedaleký Hundisburg přidává další výraznou kapitolu: někdejší hraniční hrad se proměnil v renesanční a poté velkolepý barokní zámek s parkem. Po ničivém požáru v roce 1945 byl dlouho obnovován; rekonstrukce hlavních prostor a barokní zahrady dospěla k významnému završení v roce 2022. Haldensleben tak nabízí překvapivě pestrou cestu od pravěku přes středověké město až po kulturní krajinu šlechtického sídla."
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Sachsen-Anhalt",
    "title": "Haldensleben – historische Stadt in der Börde, Stadttore und Schloss Hundisburg | Europe Explorer",
    "description": "Entdecken Sie Haldensleben, Kreisstadt der Börde mit mittelalterlichen Stadttoren, historischem Zentrum, uralten Megalithgräbern und dem Barockschloss Hundisburg.",
    "kicker": "Kreisstadt der Börde · mittelalterliche Tore und Barockschloss",
    "lead": "Haldensleben verbindet über tausend Jahre Geschichte, erhaltene Teile der Stadtbefestigung und eine Landschaft voller vorgeschichtlicher Großsteingräber mit dem bemerkenswerten Schloss Hundisburg.",
    "support": "Entdecken Sie Altstadt, Bülstringer Torturm, Stendaler Tor, Großsteingräber und Schloss Hundisburg auf der Europe-Explorer-Karte.",
    "cta": "Haldensleben auf der Karte entdecken",
    "storyTitle": "Stadt der mittelalterlichen Tore und uralter Steingräber",
    "factLabel": "Schon gewusst?",
    "fact": "Die Umgebung Haldenslebens gehört zu den bedeutendsten geschlossenen Großsteingrabgebieten Mitteleuropas.",
    "imageAlt": "Barockschloss Hundisburg mit historischem Garten bei Haldensleben",
    "back": "Zurück zu Europe Explorer",
    "story": "Haldensleben, Kreisstadt des Landkreises Börde in Sachsen-Anhalt, wurde bereits 966 urkundlich erwähnt. Die historische Innenstadt bewahrt Teile ihrer mittelalterlichen Befestigung, darunter den Bülstringer Torturm aus dem 13. Jahrhundert und das Stendaler Tor. Diese Bauwerke erinnern an eine Zeit, in der Stadteingänge Handel und Alltag schützten. Zwischen historischen Häusern, Kirchen und ruhigen Straßen lässt sich die gewachsene Stadtstruktur entdecken. Die Landschaft ringsum erzählt jedoch von einer noch viel älteren Besiedlung: In Wäldern und Feldern der Börde liegen zahlreiche jungsteinzeitliche Großsteingräber, Zeugnisse von Menschen, die hier vor mehr als fünftausend Jahren lebten. Im nahen Hundisburg setzt Schloss Hundisburg einen besonderen Akzent. Aus einer mittelalterlichen Grenzburg entwickelte sich ein Renaissance- und später ein prächtiges Barockschloss mit Garten und Landschaftspark. Nach schweren Zerstörungen durch einen Brand 1945 wurde die Anlage über Jahrzehnte restauriert; 2022 konnte die Wiederherstellung zentraler Schlossräume und des Barockgartens feierlich abgeschlossen werden. Haldensleben eröffnet damit einen ungewöhnlich abwechslungsreichen Blick auf Vorgeschichte, mittelalterliche Stadt und adelige Kulturgeschichte."
  },
  "en": {
    "locale": "en_DE",
    "country": "Germany",
    "region": "Saxony-Anhalt",
    "title": "Haldensleben – historic Börde town, medieval gates and Hundisburg Castle | Europe Explorer",
    "description": "Explore Haldensleben, the Börde district capital with preserved medieval gates, a historic centre, ancient megalithic tombs and Baroque Hundisburg Castle.",
    "kicker": "Börde district capital · medieval gates and Baroque castle",
    "lead": "Haldensleben brings together more than a thousand years of history, remnants of medieval town walls and a landscape of prehistoric megaliths, crowned by remarkable Hundisburg Castle.",
    "support": "Explore the old town, Bülstringer Gate Tower, Stendaler Gate, megalithic sites and Hundisburg Castle on the Europe Explorer map.",
    "cta": "Explore Haldensleben on the map",
    "storyTitle": "A town of medieval gates and ancient stone tombs",
    "factLabel": "Did you know?",
    "fact": "The area around Haldensleben is one of Central Europe’s most notable concentrations of prehistoric megalithic tombs.",
    "imageAlt": "Baroque Hundisburg Castle and its historic garden near Haldensleben",
    "back": "Back to Europe Explorer",
    "story": "Haldensleben, the capital of the Börde district in Saxony-Anhalt, was first documented in 966. Its historic centre still preserves parts of the medieval town defences, including the Bülstringer Gate Tower dating from the thirteenth century and the Stendaler Gate. These structures recall a time when guarded entrances protected trade and daily urban life. Historic houses, churches and quiet streets reveal a town shaped over many centuries. Yet the surrounding countryside reaches much further back in time. Across the forests and fields of the Börde are numerous Neolithic megalithic tombs, evidence of communities living here more than five thousand years ago. Nearby Hundisburg adds a striking architectural chapter: a former medieval border fortress was transformed into a Renaissance residence and later a magnificent Baroque castle with gardens and a landscape park. A devastating fire in 1945 damaged much of the main building, and restoration continued for decades. In 2022, the renewed central ceremonial rooms and reconstructed Baroque garden marked an important milestone. Haldensleben therefore offers an unusually varied journey from prehistoric monuments and medieval town walls to aristocratic architecture and cultural landscapes."
  },
  "es": {
    "locale": "es_DE",
    "country": "Alemania",
    "region": "Sajonia-Anhalt",
    "title": "Haldensleben – ciudad histórica de Börde, puertas medievales y castillo de Hundisburg | Europe Explorer",
    "description": "Descubre Haldensleben, capital del distrito de Börde, con puertas medievales conservadas, centro histórico, antiguos megalitos y el castillo barroco de Hundisburg.",
    "kicker": "Capital del distrito de Börde · puertas medievales y castillo barroco",
    "lead": "Haldensleben reúne más de mil años de historia, restos de fortificaciones medievales y un paisaje de megalitos prehistóricos, junto al notable castillo de Hundisburg.",
    "support": "Explora el casco antiguo, la torre de Bülstringer, la puerta de Stendal, los megalitos y el castillo de Hundisburg en el mapa de Europe Explorer.",
    "cta": "Explorar Haldensleben en el mapa",
    "storyTitle": "Una ciudad de puertas medievales y antiguas tumbas de piedra",
    "factLabel": "¿Sabías que…?",
    "fact": "Los alrededores de Haldensleben forman una de las concentraciones continuas de tumbas megalíticas más destacadas de Europa central.",
    "imageAlt": "Castillo barroco de Hundisburg y su jardín histórico cerca de Haldensleben",
    "back": "Volver a Europe Explorer",
    "story": "Haldensleben, capital del distrito de Börde en Sajonia-Anhalt, aparece mencionada por primera vez en documentos en 966. Su centro histórico conserva partes de las defensas medievales, entre ellas la torre de la puerta de Bülstringer, del siglo XIII, y la puerta de Stendal. Estos monumentos recuerdan una época en la que las entradas fortificadas protegían el comercio y la vida cotidiana. Las casas históricas, las iglesias y las calles tranquilas muestran una ciudad formada a lo largo de los siglos. Sin embargo, el paisaje circundante guarda una historia mucho más antigua: en los bosques y campos de Börde se encuentran numerosas tumbas megalíticas neolíticas, testimonio de comunidades que vivieron aquí hace más de cinco mil años. Cerca, Hundisburg añade un capítulo arquitectónico excepcional. Una antigua fortaleza fronteriza medieval se transformó en residencia renacentista y después en un magnífico castillo barroco con jardines y parque paisajístico. Un incendio devastador en 1945 dañó gran parte del edificio principal y la restauración se prolongó durante décadas. En 2022 se culminó una etapa importante con la recuperación de las salas principales y del jardín barroco. Haldensleben ofrece así un recorrido sorprendente desde la prehistoria hasta la ciudad medieval y la cultura aristocrática."
  },
  "fr": {
    "locale": "fr_DE",
    "country": "Allemagne",
    "region": "Saxe-Anhalt",
    "title": "Haldensleben – ville historique de la Börde, portes médiévales et château de Hundisburg | Europe Explorer",
    "description": "Découvrez Haldensleben, chef-lieu de la Börde avec ses portes médiévales, son centre ancien, ses mégalithes préhistoriques et le château baroque de Hundisburg.",
    "kicker": "Chef-lieu de la Börde · portes médiévales et château baroque",
    "lead": "Haldensleben associe plus de mille ans d’histoire, des vestiges de fortifications médiévales et un paysage de mégalithes préhistoriques au remarquable château de Hundisburg.",
    "support": "Explorez la vieille ville, la tour-porte de Bülstringer, la porte de Stendal, les sites mégalithiques et le château de Hundisburg sur la carte Europe Explorer.",
    "cta": "Explorer Haldensleben sur la carte",
    "storyTitle": "Une ville de portes médiévales et de tombeaux de pierre anciens",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les environs de Haldensleben comptent parmi les plus remarquables ensembles continus de tombes mégalithiques d’Europe centrale.",
    "imageAlt": "Château baroque de Hundisburg et son jardin historique près de Haldensleben",
    "back": "Retour à Europe Explorer",
    "story": "Haldensleben, chef-lieu de l’arrondissement de la Börde en Saxe-Anhalt, est mentionnée pour la première fois dans un document en 966. Son centre historique conserve des éléments des fortifications médiévales, notamment la tour-porte de Bülstringer, datant du XIIIe siècle, et la porte de Stendal. Ces édifices rappellent l’époque où les entrées fortifiées protégeaient les échanges et la vie quotidienne. Maisons anciennes, églises et rues paisibles témoignent d’une ville façonnée au fil des siècles. La campagne environnante révèle une histoire bien plus ancienne : les forêts et les champs de la Börde abritent de nombreux tombeaux mégalithiques du Néolithique, vestiges de communautés installées ici il y a plus de cinq mille ans. À proximité, Hundisburg offre un autre chapitre remarquable. Une forteresse médiévale de frontière devint une résidence Renaissance, puis un somptueux château baroque doté de jardins et d’un parc paysager. Un incendie dévastateur en 1945 détruisit une grande partie du bâtiment principal, et sa restauration se poursuivit pendant des décennies. En 2022, la remise en état des salles d’apparat centrales et du jardin baroque marqua une étape majeure. Haldensleben invite ainsi à parcourir la préhistoire, la ville médiévale et le patrimoine aristocratique."
  },
  "it": {
    "locale": "it_DE",
    "country": "Germania",
    "region": "Sassonia-Anhalt",
    "title": "Haldensleben – città storica della Börde, porte medievali e castello di Hundisburg | Europe Explorer",
    "description": "Scopri Haldensleben, capoluogo della Börde con porte medievali conservate, centro storico, antichi megaliti e il castello barocco di Hundisburg.",
    "kicker": "Capoluogo della Börde · porte medievali e castello barocco",
    "lead": "Haldensleben unisce oltre mille anni di storia, resti delle fortificazioni medievali e un paesaggio di megaliti preistorici al notevole castello di Hundisburg.",
    "support": "Esplora il centro storico, la torre-porta di Bülstringer, la porta di Stendal, i siti megalitici e il castello di Hundisburg sulla mappa Europe Explorer.",
    "cta": "Esplora Haldensleben sulla mappa",
    "storyTitle": "Una città di porte medievali e antiche tombe di pietra",
    "factLabel": "Lo sapevi?",
    "fact": "I dintorni di Haldensleben sono tra le aree più importanti dell’Europa centrale per la concentrazione continua di tombe megalitiche preistoriche.",
    "imageAlt": "Castello barocco di Hundisburg e il suo giardino storico vicino a Haldensleben",
    "back": "Torna a Europe Explorer",
    "story": "Haldensleben, capoluogo del distretto della Börde in Sassonia-Anhalt, è citata per la prima volta in un documento del 966. Il centro storico conserva parti delle difese medievali, tra cui la torre-porta di Bülstringer del XIII secolo e la porta di Stendal. Queste strutture ricordano un’epoca in cui gli ingressi fortificati proteggevano il commercio e la vita quotidiana. Case storiche, chiese e strade tranquille raccontano una città cresciuta nel corso dei secoli. Il paesaggio circostante custodisce però una storia molto più antica: nei boschi e nei campi della Börde si trovano numerose tombe megalitiche neolitiche, testimonianze di comunità vissute qui oltre cinquemila anni fa. La vicina Hundisburg aggiunge un capitolo architettonico speciale: un’antica fortezza medievale di confine fu trasformata in residenza rinascimentale e poi in un magnifico castello barocco con giardini e parco paesaggistico. Un devastante incendio nel 1945 danneggiò gran parte dell’edificio principale e il restauro proseguì per decenni. Nel 2022 il recupero delle sale centrali e del giardino barocco segnò una tappa importante. Haldensleben offre così un percorso sorprendente dalla preistoria alla città medievale e alla cultura aristocratica."
  },
  "nl": {
    "locale": "nl_DE",
    "country": "Duitsland",
    "region": "Saksen-Anhalt",
    "title": "Haldensleben – historische stad in de Börde, middeleeuwse poorten en Slot Hundisburg | Europe Explorer",
    "description": "Ontdek Haldensleben, districtshoofdstad van de Börde met middeleeuwse stadspoorten, een historisch centrum, prehistorische megalieten en barok Slot Hundisburg.",
    "kicker": "Districtshoofdstad van de Börde · middeleeuwse poorten en barokslot",
    "lead": "Haldensleben brengt ruim duizend jaar geschiedenis, resten van middeleeuwse stadsverdediging en een landschap vol prehistorische megalieten samen met het bijzondere Slot Hundisburg.",
    "support": "Ontdek de oude stad, de Bülstringer poorttoren, de Stendaler poort, megalithische vindplaatsen en Slot Hundisburg op de Europe Explorer-kaart.",
    "cta": "Ontdek Haldensleben op de kaart",
    "storyTitle": "Een stad van middeleeuwse poorten en eeuwenoude stenen graven",
    "factLabel": "Wist je dat?",
    "fact": "De omgeving van Haldensleben is een van Midden-Europa’s belangrijkste aaneengesloten gebieden met prehistorische megalithische graven.",
    "imageAlt": "Barok Slot Hundisburg met historische tuin bij Haldensleben",
    "back": "Terug naar Europe Explorer",
    "story": "Haldensleben, de districtshoofdstad van de Börde in Saksen-Anhalt, werd al in 966 schriftelijk vermeld. Het historische centrum bewaart delen van de middeleeuwse stadsverdediging, waaronder de Bülstringer poorttoren uit de dertiende eeuw en de Stendaler poort. Deze bouwwerken herinneren aan een tijd waarin versterkte stadspoorten handel en het dagelijks leven beschermden. Historische huizen, kerken en rustige straten laten zien hoe de stad door de eeuwen heen groeide. Het omliggende landschap voert echter veel verder terug in de tijd: in de bossen en velden van de Börde liggen talrijke neolithische megalithische graven, sporen van gemeenschappen die hier meer dan vijfduizend jaar geleden leefden. Het nabijgelegen Hundisburg voegt een bijzonder architectonisch hoofdstuk toe. Een middeleeuwse grensburcht werd omgebouwd tot renaissanceverblijf en later tot een indrukwekkend barokslot met tuinen en landschapspark. Een verwoestende brand in 1945 beschadigde een groot deel van het hoofdgebouw; de restauratie duurde tientallen jaren. In 2022 werd een belangrijke fase afgerond met het herstel van de centrale representatieve zalen en de baroktuin. Haldensleben biedt zo een verrassende reis van prehistorie via de middeleeuwse stad naar adellijke cultuur en landschap."
  }
};
/* LANGS_COMPLETE */

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'DE', lat: CENTER.lat, lon: CENTER.lon,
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
    '<span aria-hidden="true">›</span><span aria-current="page">Haldensleben</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Haldensleben',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 52.4009, longitude: 13.0590 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Haldensleben', item: canonical }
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
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Haldensleben</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="640" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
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
