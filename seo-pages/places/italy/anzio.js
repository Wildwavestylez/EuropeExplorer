// Force incremental static HTML refresh after the verified Wikimedia photo-index update d1a8a7e4.
import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
import { DESTINATION_FRAME_STYLES, renderDestinationFrame } from '../../_lib/destination-frame.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/italy/anzio'
const CENTER = { lat: '41.447333', lon: '12.628600', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = { cs: 'Itálie', de: 'Italien', en: 'Italy', es: 'Italia', fr: 'Italie', it: 'Italia', nl: 'Italië' }
const PHOTO = {src:"https://upload.wikimedia.org/wikipedia/commons/8/8c/Anzio_-_casino_1160096.JPG",filePage:"https://commons.wikimedia.org/wiki/File:Anzio_-_casino_1160096.JPG",author:"Lalupa",license:"CC BY-SA 3.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0"}

const LANGS = {
  "cs": {
    "locale": "cs_IT",
    "title": "Anzio – antické Antium a pobřeží dějin | Europe Explorer",
    "description": "Objevte Anzio v Laziu: antické Antium, císařskou vilu, přístav, vylodění Spojenců v roce 1944 a secesní Paradiso sul Mare.",
    "kicker": "Pobřeží, kde se antický Řím potkává s moderní historií",
    "lead": "Anzio spojuje příběh antického přístavu, císařské rezidence a jednoho z nejvýraznějších okamžiků italské kampaně roku 1944.",
    "support": "Na mapě Europe Exploreru můžete prozkoumat historické centrum Anzia, pobřežní památky i další místa v okolí.",
    "cta": "Prozkoumat Anzio na mapě",
    "storyTitle": "Od císařského Antia k paměti roku 1944",
    "story": "Anzio navazuje na antické Antium, přístavní město na pobřeží Latia oblíbené římskou aristokracií. Jeho nejslavnějším rodákem byl císař Nero, narozený zde roku 37 n. l. Na pobřeží leží areál císařské vily, známý jako Villa di Nerone. Začínal jako soubor soukromých sídel z 2. a 1. století př. n. l.; v císařské době se proměnil v monumentální palácový komplex. Pozůstatky antického přístavu připomínají význam zdejší zátoky pro římské lodě. Jinou kapitolu města vypráví 22. leden 1944, kdy se u Anzia vylodily spojenecké jednotky a vytvořily předmostí pro postup do vnitrozemí. Paměť události uchovává muzeum v historické vile Adele. Z letoviska počátku 20. století vystupuje také secesní Paradiso sul Mare, postavené v letech 1919–1924 podle návrhu Cesareho Bazzaniho.",
    "factLabel": "Věděli jste?",
    "fact": "Regionální přírodní rezervace Tor Caldara se rozkládá přibližně na 44 hektarech a byla vyhlášena v roce 1988.",
    "imageAlt": "Secesní budova Paradiso sul Mare na pobřeží města Anzio",
    "photoCredit": "Foto: Lalupa",
    "back": "Zpět na Itálii"
  },
  "de": {
    "locale": "de_IT",
    "title": "Anzio – das antike Antium und die Küste der Geschichte | Europe Explorer",
    "description": "Entdecke Anzio in Latium: das antike Antium, Neros Villa, den Hafen, die alliierte Landung von 1944 und das Jugendstilgebäude Paradiso sul Mare.",
    "kicker": "Eine Küste zwischen römischer Antike und moderner Geschichte",
    "lead": "Anzio verbindet die Geschichte eines antiken Hafens und einer kaiserlichen Residenz mit einem entscheidenden Moment des Italienfeldzugs von 1944.",
    "support": "Auf der Europe-Explorer-Karte kannst du die Altstadt von Anzio, Küstensehenswürdigkeiten und weitere Orte der Umgebung erkunden.",
    "cta": "Anzio auf der Karte erkunden",
    "storyTitle": "Vom kaiserlichen Antium zur Erinnerung an 1944",
    "story": "Anzio geht auf das antike Antium zurück, eine Hafenstadt Latiums, die bei der römischen Elite beliebt war. Hier wurde 37 n. Chr. Kaiser Nero geboren. An der Küste liegen die Reste der kaiserlichen Villa, bekannt als Villa di Nerone. Zunächst standen hier Landhäuser aus dem 2. und 1. Jahrhundert v. Chr.; in der Kaiserzeit entstand daraus ein monumentaler Palastkomplex. Der antike Hafen erinnert an die Bedeutung der Bucht für die römische Schifffahrt. Am 22. Januar 1944 landeten alliierte Truppen bei Anzio und errichteten einen Brückenkopf für den Vormarsch ins Landesinnere. Das Museum in der Villa Adele bewahrt die Erinnerung daran. Das Seebad des frühen 20. Jahrhunderts prägt auch das Jugendstilgebäude Paradiso sul Mare, entworfen von Cesare Bazzani und 1924 fertiggestellt.",
    "factLabel": "Schon gewusst?",
    "fact": "Das regionale Naturschutzgebiet Tor Caldara umfasst rund 44 Hektar und wurde 1988 eingerichtet.",
    "imageAlt": "Das Jugendstilgebäude Paradiso sul Mare an der Küste von Anzio",
    "photoCredit": "Foto: Lalupa",
    "back": "Zurück nach Italien"
  },
  "en": {
    "locale": "en_IT",
    "title": "Anzio – ancient Antium and a coast shaped by history | Europe Explorer",
    "description": "Discover Anzio in Lazio: ancient Antium, the imperial villa, its harbour, the 1944 Allied landing and the Art Nouveau Paradiso sul Mare.",
    "kicker": "A coast where Roman antiquity meets modern history",
    "lead": "Anzio brings together an ancient harbour, an imperial residence and one of the defining moments of the 1944 Italian campaign.",
    "support": "Explore Anzio’s historic centre, coastal landmarks and other nearby places on the Europe Explorer map.",
    "cta": "Explore Anzio on the map",
    "storyTitle": "From imperial Antium to the memory of 1944",
    "story": "Anzio grew from ancient Antium, a harbour town of Latium favoured by Rome’s wealthy families. Emperor Nero, the city’s most famous native, was born here in AD 37. The coastal remains of the imperial residence known as the Villa of Nero began as aristocratic villas in the second and first centuries BC before becoming a vast palace complex. Traces of the ancient harbour recall the bay’s importance to Roman seafaring. On 22 January 1944, Allied forces landed at Anzio and established a bridgehead during the Italian campaign. The Landing Museum in historic Villa Adele preserves objects and testimony from the campaign. Anzio’s early twentieth-century seaside elegance also survives in Paradiso sul Mare, an Art Nouveau building designed by Cesare Bazzani and completed in 1924.",
    "factLabel": "Did you know?",
    "fact": "The Tor Caldara regional nature reserve covers about 44 hectares and was established in 1988.",
    "imageAlt": "The Art Nouveau Paradiso sul Mare building on the coast of Anzio",
    "photoCredit": "Photo: Lalupa",
    "back": "Back to Italy"
  },
  "es": {
    "locale": "es_IT",
    "title": "Anzio – la antigua Antium y una costa marcada por la historia | Europe Explorer",
    "description": "Descubre Anzio, en el Lacio: la antigua Antium, la villa imperial, el puerto, el desembarco aliado de 1944 y el edificio modernista Paradiso sul Mare.",
    "kicker": "Una costa donde la Antigüedad romana se encuentra con la historia moderna",
    "lead": "Anzio reúne la memoria de un puerto antiguo, una residencia imperial y uno de los episodios decisivos de la campaña italiana de 1944.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico de Anzio, sus lugares junto al mar y otros puntos cercanos.",
    "cta": "Explorar Anzio en el mapa",
    "storyTitle": "De la Antium imperial al recuerdo de 1944",
    "story": "Anzio hereda la antigua Antium, puerto del Lacio frecuentado por las familias ricas de Roma. Aquí nació en el año 37 d. C. el emperador Nerón. En la costa se conservan los restos de la residencia imperial conocida como Villa de Nerón, cuyo origen fueron villas aristocráticas de los siglos II y I a. C., transformadas después en un conjunto palaciego. El antiguo puerto recuerda la importancia de esta bahía para la navegación romana. El 22 de enero de 1944, las fuerzas aliadas desembarcaron en Anzio y establecieron una cabeza de puente durante la campaña de Italia. El Museo del Desembarco, en Villa Adele, conserva objetos y testimonios de aquella operación. La elegancia balnearia de comienzos del siglo XX pervive en Paradiso sul Mare, edificio modernista de Cesare Bazzani terminado en 1924.",
    "factLabel": "¿Sabías que…?",
    "fact": "La reserva natural regional de Tor Caldara ocupa unas 44 hectáreas y fue creada en 1988.",
    "imageAlt": "El edificio modernista Paradiso sul Mare en la costa de Anzio",
    "photoCredit": "Foto: Lalupa",
    "back": "Volver a Italia"
  },
  "fr": {
    "locale": "fr_IT",
    "title": "Anzio – l’antique Antium et un littoral chargé d’histoire | Europe Explorer",
    "description": "Découvrez Anzio dans le Latium : l’antique Antium, la villa impériale, le port, le débarquement allié de 1944 et le bâtiment Art nouveau Paradiso sul Mare.",
    "kicker": "Un littoral entre héritage romain et histoire contemporaine",
    "lead": "Anzio réunit l’histoire d’un port antique, d’une résidence impériale et d’un moment décisif de la campagne d’Italie en 1944.",
    "support": "Explorez sur la carte Europe Explorer le centre historique d’Anzio, ses sites côtiers et les lieux voisins.",
    "cta": "Explorer Anzio sur la carte",
    "storyTitle": "De l’Antium impériale à la mémoire de 1944",
    "story": "Anzio prolonge l’ancienne Antium, port du Latium apprécié des familles aisées de Rome. Néron, empereur, y naquit en 37 apr. J.-C. Sur la côte subsistent les vestiges de la résidence impériale appelée Villa de Néron. Le site accueillait des villas aristocratiques aux IIe et Ier siècles av. J.-C., avant de devenir un palais à l’époque impériale. L’ancien port rappelle le rôle de la baie dans la navigation romaine. Le 22 janvier 1944, les forces alliées débarquèrent à Anzio et établirent une tête de pont pendant la campagne d’Italie. Le musée du Débarquement, dans la Villa Adele, conserve objets et témoignages de cette opération. L’élégance balnéaire du début du XXe siècle se lit aussi dans le Paradiso sul Mare, édifice Art nouveau de Cesare Bazzani achevé en 1924.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La réserve naturelle régionale de Tor Caldara couvre environ 44 hectares et a été créée en 1988.",
    "imageAlt": "Le bâtiment Art nouveau Paradiso sul Mare sur le littoral d’Anzio",
    "photoCredit": "Photo : Lalupa",
    "back": "Retour en Italie"
  },
  "it": {
    "locale": "it_IT",
    "title": "Anzio – l’antica Antium e una costa ricca di storia | Europe Explorer",
    "description": "Scopri Anzio nel Lazio: l’antica Antium, la villa imperiale, il porto, lo sbarco alleato del 1944 e l’edificio liberty Paradiso sul Mare.",
    "kicker": "Una costa tra l’eredità romana e la storia contemporanea",
    "lead": "Anzio unisce la storia di un porto antico, di una residenza imperiale e di un momento decisivo della campagna d’Italia del 1944.",
    "support": "Sulla mappa di Europe Explorer puoi esplorare il centro storico di Anzio, i luoghi della costa e altre località vicine.",
    "cta": "Esplora Anzio sulla mappa",
    "storyTitle": "Dall’Antium imperiale alla memoria del 1944",
    "story": "Anzio raccoglie l’eredità dell’antica Antium, porto del Lazio frequentato dalle famiglie più ricche di Roma. Qui nacque nel 37 d.C. l’imperatore Nerone. Sulla costa restano le tracce della residenza imperiale nota come Villa di Nerone: l’area ospitò ville aristocratiche tra il II e il I secolo a.C., poi divenne un vasto complesso palaziale. I resti dell’antico porto ricordano l’importanza della baia per la navigazione romana. Il 22 gennaio 1944 le forze alleate sbarcarono ad Anzio e stabilirono una testa di ponte durante la campagna d’Italia. Il Museo dello Sbarco, nella storica Villa Adele, conserva reperti e testimonianze dell’operazione. L’eleganza balneare del primo Novecento vive anche nel Paradiso sul Mare, edificio liberty di Cesare Bazzani completato nel 1924.",
    "factLabel": "Lo sapevi?",
    "fact": "La Riserva naturale regionale di Tor Caldara si estende per circa 44 ettari ed è stata istituita nel 1988.",
    "imageAlt": "L’edificio liberty Paradiso sul Mare sulla costa di Anzio",
    "photoCredit": "Foto: Lalupa",
    "back": "Torna in Italia"
  },
  "nl": {
    "locale": "nl_IT",
    "title": "Anzio – het antieke Antium en een kust vol geschiedenis | Europe Explorer",
    "description": "Ontdek Anzio in Lazio: het antieke Antium, de keizerlijke villa, de haven, de geallieerde landing van 1944 en het jugendstilgebouw Paradiso sul Mare.",
    "kicker": "Een kust waar de Romeinse oudheid en moderne geschiedenis samenkomen",
    "lead": "Anzio verbindt een antieke haven en keizerlijke residentie met een beslissend moment uit de Italiaanse veldtocht van 1944.",
    "support": "Ontdek het historische centrum van Anzio, bezienswaardigheden aan de kust en andere plekken in de omgeving op de Europe Explorer-kaart.",
    "cta": "Verken Anzio op de kaart",
    "storyTitle": "Van keizerlijk Antium tot de herinnering aan 1944",
    "story": "Anzio gaat terug op het antieke Antium, een havenstad in Latium waar rijke Romeinse families verbleven. Nero werd hier in 37 na Christus geboren. Langs de kust liggen de resten van de keizerlijke residentie die bekendstaat als de Villa van Nero. Het terrein begon met villa’s uit de tweede en eerste eeuw v.Chr. en groeide later uit tot een paleiscomplex. De oude haven herinnert aan het belang van de baai voor de Romeinse scheepvaart. Op 22 januari 1944 landden geallieerde troepen bij Anzio en vestigden zij tijdens de Italiaanse veldtocht een bruggenhoofd. Het Landingsmuseum in de historische Villa Adele bewaart voorwerpen en getuigenissen uit die operatie. De mondaine badplaats van begin twintigste eeuw leeft ook voort in Paradiso sul Mare, een jugendstilgebouw van Cesare Bazzani uit 1924.",
    "factLabel": "Wist je dat?",
    "fact": "Het regionale natuurreservaat Tor Caldara beslaat ongeveer 44 hectare en werd in 1988 ingesteld.",
    "imageAlt": "Het jugendstilgebouw Paradiso sul Mare aan de kust van Anzio",
    "photoCredit": "Foto: Lalupa",
    "back": "Terug naar Italië"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'IT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const countryHref = '/' + lang + '/places/italy'
  const frame = renderDestinationFrame({ lang, languageLinks, countryHref, countryLabel: COUNTRY[lang], footerHref: countryHref, footerLabel: t.back })
  const discovery = await destinationDiscoveryHtml(lang, 'it-anzio')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Anzio', alternateName: ['Antium'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Lazio' }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 41.447333, longitude: 12.628600 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/italy' },
      { '@type': 'ListItem', position: 2, name: 'Anzio', item: canonical }
    ] }
  ]
  const styles = [
    DESTINATION_FRAME_STYLES,
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:28px;color:#f2a65a;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb:before{content:"";width:25px;height:1px;background:#f2a65a}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}}'
  ].join('')
  const html = [
    '<!doctype html><html lang="' + lang + '"><head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>' + styles + '</style></head><body><div class="shell">',
    frame.header,
    '<main><section class="hero" aria-labelledby="page-title"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/italy">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">Anzio</span></nav>',
    '<div class="hero-grid"><div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1 id="page-title">Anzio</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" alt="' + escapeHtml(t.imageAlt) + '" width="1024" height="768" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">' + escapeHtml(t.photoCredit) + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(PHOTO.license) + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><aside class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</aside></article></section>',
    discovery, '</main>', frame.footer, '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
