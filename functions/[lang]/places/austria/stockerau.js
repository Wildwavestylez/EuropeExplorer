// Shared SSR contract: seven localized Stockerau variants. The map opens on the historic centre and castle hill. The hero panorama shows the castle ruins and former Church of St Gertrude.
import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/stockerau'
const DESTINATION_ID = 'at-stockerau'
const CENTER = { lat: '48.386100', lon: '16.211300', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Stockerau.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Stockerau.JPG',
  author: 'C. Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION_PATH = '/places/austria/lower-austria'
const COUNTRY_PATH = '/places/austria'


function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Dolní Rakousko",
    "title": "Stockerau – kostel sv. Štěpána a historie Weinviertelu | Europe Explorer",
    "description": "Objevte Stockerau: 88metrovou věž kostela sv. Štěpána, historické centrum a odkaz básníka Nikolaus Lenaua.",
    "kicker": "Město s výraznou věží na okraji Weinviertelu",
    "lead": "Stockerau spojuje historické tržní město, 88metrovou věž kostela sv. Štěpána a básníka Nikolaus Lenaua.",
    "support": "Prozkoumejte na mapě Europe Exploreru historické centrum Stockerau a kostel sv. Štěpána.",
    "cta": "Prozkoumat Stockerau na mapě",
    "storyTitle": "Od středověkého trhu k městu na železnici",
    "factLabel": "Věděli jste?",
    "fact": "Železniční trať z Jedlesee do Stockerau byla otevřena už roku 1841.",
    "imageAlt": "Věž kostela svatého Štěpána nad střechami Stockerau",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti bez ohledu na státní hranice.",
    "landmarksHeading": "Památky a místa ve Stockerau",
    "landmarksIntro": "Samostatné průvodce památkami Stockerau budeme doplňovat postupně.",
    "distance": "cca",
    "back": "Zpět do Dolního Rakouska",
    "tag": "MAPA OBJEVOVÁNÍ",
    "story": "Stockerau leží na okraji Weinviertelu, nedaleko Dunaje a na staré obchodní cestě. První písemná zmínka pochází z roku 1012 a souvisí se svatým Kolomanem; farnost zde vznikla roku 1014. V roce 1465 udělil císař Friedrich III. městečku tržní právo a podpořil obchod s obilím, vínem a dřevem. Dominantou města je věž kostela sv. Štěpána. Barokní věž byla postavena v letech 1722–1725, měří 88 metrů a podle města je nejvyšší v Dolním Rakousku. Současná loď kostela následovala v letech 1777–1778. Železniční trať z Jedlesee byla otevřena už roku 1841 a spojila Stockerau s Vídní. Dne 29. srpna 1893 získalo město status po sloučení s Grafendorfem. Stockerau je spojeno také s básníkem Nikolaus Lenauem, který zde v letech 1818–1822 žil u svého dědečka."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Niederösterreich",
    "title": "Stockerau – Stephanskirche und Weinviertler Geschichte | Europe Explorer",
    "description": "Entdecken Sie Stockerau: den 88 Meter hohen Turm von St. Stephan, die Altstadt und Nikolaus Lenau.",
    "kicker": "Eine Stadt mit markantem Kirchturm am Rand des Weinviertels",
    "lead": "Stockerau verbindet eine historische Marktstadt, den 88 Meter hohen Turm von St. Stephan und Nikolaus Lenau.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt und die Stadtpfarrkirche St. Stephan.",
    "cta": "Stockerau auf der Karte entdecken",
    "storyTitle": "Vom mittelalterlichen Markt zur Eisenbahnstadt",
    "factLabel": "Schon gewusst?",
    "fact": "Die Bahnlinie von Jedlesee nach Stockerau wurde bereits 1841 eröffnet.",
    "imageAlt": "Der Turm der Stadtpfarrkirche St. Stephan über den Dächern von Stockerau",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen anderen Ziele nach Luftlinienentfernung, unabhängig von Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Stockerau",
    "landmarksIntro": "Eigene Führer zu den Sehenswürdigkeiten von Stockerau werden schrittweise ergänzt.",
    "distance": "ca.",
    "back": "Zurück nach Niederösterreich",
    "tag": "ENTDECKUNGSKARTE",
    "story": "Stockerau entwickelte sich am Rand des fruchtbaren Weinviertels, unweit der Donau und an einer alten Handelsroute. Die erste urkundliche Erwähnung stammt aus dem Jahr 1012 und steht im Zusammenhang mit dem heiligen Koloman; zwei Jahre später wurde die Pfarre gegründet. 1465 verlieh Kaiser Friedrich III. dem Markt das Marktrecht und stärkte damit den Handel mit Getreide, Wein und Holz. Das markanteste Wahrzeichen ist der Turm der Stadtpfarrkirche St. Stephan: Der barocke Bau aus den Jahren 1722 bis 1725 ist 88 Meter hoch und gilt laut Stadtgemeinde als höchster Kirchturm Niederösterreichs. Das frühklassizistische Kirchenschiff entstand 1777/78. Am 29. August 1893 wurde Stockerau nach der Vereinigung mit Grafendorf zur Stadt erhoben."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Lower Austria",
    "title": "Stockerau – St Stephen’s Church and Weinviertel history | Europe Explorer",
    "description": "Explore Stockerau: the 88-metre tower of St Stephen’s, the historic centre and links to Nikolaus Lenau.",
    "kicker": "A historic market town beneath a landmark tower in the Weinviertel",
    "lead": "Stockerau brings together a historic market town, the 88-metre tower of St Stephen’s and poet Nikolaus Lenau.",
    "support": "Explore Stockerau’s historic centre and St Stephen’s Church on the Europe Explorer map.",
    "cta": "Explore Stockerau on the map",
    "storyTitle": "From medieval market to railway town",
    "factLabel": "Did you know?",
    "fact": "The railway from Jedlesee to Stockerau opened in 1841.",
    "imageAlt": "The tower of St Stephen’s parish church above Stockerau",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of national borders.",
    "landmarksHeading": "Landmarks and places in Stockerau",
    "landmarksIntro": "Dedicated guides to Stockerau landmarks will be added gradually.",
    "distance": "approx.",
    "back": "Back to Lower Austria",
    "tag": "DISCOVERY MAP",
    "story": "Stockerau stands on the edge of the Weinviertel, close to the Danube and an old trading route. Its first recorded mention dates to 1012 and is linked to Saint Coloman; the parish was founded in 1014. In 1465, Emperor Frederick III granted the market trading rights, strengthening commerce in grain, wine and timber. The town’s defining landmark is the tower of St Stephen’s parish church. Built between 1722 and 1725, the Baroque tower rises 88 metres and is described by the municipality as the tallest church tower in Lower Austria. The present church nave followed in 1777–1778. The railway from Jedlesee opened in 1841, connecting Stockerau with Vienna. On 29 August 1893, after merging with Grafendorf, Stockerau received town status."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Baja Austria",
    "title": "Stockerau – iglesia de San Esteban e historia del Weinviertel | Europe Explorer",
    "description": "Descubre Stockerau: la torre de 88 metros de San Esteban, el centro histórico y Nikolaus Lenau.",
    "kicker": "Una ciudad histórica bajo una torre emblemática del Weinviertel",
    "lead": "Stockerau reúne una antigua villa comercial, la torre de 88 metros de San Esteban y Nikolaus Lenau.",
    "support": "Explora el centro histórico y la iglesia de San Esteban en el mapa de Europe Explorer.",
    "cta": "Explorar Stockerau en el mapa",
    "storyTitle": "Del mercado medieval a la ciudad ferroviaria",
    "factLabel": "¿Sabías que…?",
    "fact": "La línea ferroviaria de Jedlesee a Stockerau se inauguró en 1841.",
    "imageAlt": "La torre de la iglesia de San Esteban sobre Stockerau",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras nacionales.",
    "landmarksHeading": "Monumentos y lugares de Stockerau",
    "landmarksIntro": "Las guías de los monumentos de Stockerau se incorporarán gradualmente.",
    "distance": "aprox.",
    "back": "Volver a Baja Austria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "Stockerau se encuentra en el límite del Weinviertel, cerca del Danubio y de una antigua ruta comercial. Su primera mención documental data de 1012 y está vinculada a san Colomán; la parroquia se fundó en 1014. En 1465, el emperador Federico III concedió derechos comerciales al mercado y favoreció el intercambio de cereales, vino y madera. El principal símbolo urbano es la torre de la iglesia parroquial de San Esteban. Construida entre 1722 y 1725, la torre barroca alcanza 88 metros y, según el municipio, es la más alta de Baja Austria. La nave actual se levantó en 1777–1778. El ferrocarril de Jedlesee llegó en 1841 y conectó Stockerau con Viena. El 29 de agosto de 1893, tras unirse con Grafendorf, obtuvo el título de ciudad."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Basse-Autriche",
    "title": "Stockerau – église Saint-Étienne et histoire du Weinviertel | Europe Explorer",
    "description": "Découvrez Stockerau : la tour de 88 mètres de Saint-Étienne, le centre historique et Nikolaus Lenau.",
    "kicker": "Une ville historique dominée par une tour emblématique du Weinviertel",
    "lead": "Stockerau associe une ancienne ville de marché, la tour de 88 mètres de Saint-Étienne et Nikolaus Lenau.",
    "support": "Explorez le centre historique et l’église Saint-Étienne sur la carte Europe Explorer.",
    "cta": "Explorer Stockerau sur la carte",
    "storyTitle": "Du marché médiéval à la ville du chemin de fer",
    "factLabel": "Le saviez-vous ?",
    "fact": "La ligne ferroviaire de Jedlesee à Stockerau fut inaugurée en 1841.",
    "imageAlt": "La tour de l’église Saint-Étienne dominant Stockerau",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières nationales.",
    "landmarksHeading": "Monuments et lieux de Stockerau",
    "landmarksIntro": "Des guides consacrés aux monuments de Stockerau seront ajoutés progressivement.",
    "distance": "env.",
    "back": "Retour en Basse-Autriche",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Stockerau se situe à la lisière du Weinviertel, près du Danube et d’une ancienne route commerciale. Sa première mention écrite date de 1012 et se rattache à saint Coloman ; la paroisse fut fondée en 1014. En 1465, l’empereur Frédéric III accorda au marché des droits commerciaux, favorisant les échanges de céréales, de vin et de bois. Le symbole de la ville est la tour de l’église paroissiale Saint-Étienne. Construite entre 1722 et 1725, cette tour baroque atteint 88 mètres et est présentée par la municipalité comme la plus haute tour d’église de Basse-Autriche. La nef actuelle fut édifiée en 1777–1778. La ligne ferroviaire de Jedlesee ouvrit en 1841 et relia Stockerau à Vienne. Le 29 août 1893, après sa fusion avec Grafendorf, Stockerau reçut le statut de ville."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Bassa Austria",
    "title": "Stockerau – chiesa di Santo Stefano e storia del Weinviertel | Europe Explorer",
    "description": "Scopri Stockerau: la torre di 88 metri di Santo Stefano, il centro storico e Nikolaus Lenau.",
    "kicker": "Una città storica dominata da una torre simbolo del Weinviertel",
    "lead": "Stockerau unisce un antico centro di mercato, la torre di 88 metri di Santo Stefano e Nikolaus Lenau.",
    "support": "Esplora il centro storico e la chiesa di Santo Stefano sulla mappa Europe Explorer.",
    "cta": "Esplora Stockerau sulla mappa",
    "storyTitle": "Dal mercato medievale alla città della ferrovia",
    "factLabel": "Lo sapevi?",
    "fact": "La linea ferroviaria da Jedlesee a Stockerau fu inaugurata nel 1841.",
    "imageAlt": "La torre della chiesa di Santo Stefano sopra Stockerau",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le altre otto destinazioni più vicine in linea d’aria, senza considerare i confini nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Stockerau",
    "landmarksIntro": "Le guide dedicate ai monumenti di Stockerau saranno aggiunte gradualmente.",
    "distance": "ca.",
    "back": "Torna in Bassa Austria",
    "tag": "MAPPA DI SCOPERTA",
    "story": "Stockerau sorge ai margini del Weinviertel, vicino al Danubio e a un’antica via commerciale. La prima menzione documentaria risale al 1012 ed è legata a san Colomanno; la parrocchia fu fondata nel 1014. Nel 1465 l’imperatore Federico III concesse al mercato il diritto di commercio, favorendo gli scambi di cereali, vino e legname. Il simbolo della città è la torre della chiesa parrocchiale di Santo Stefano. Costruita tra il 1722 e il 1725, la torre barocca raggiunge gli 88 metri ed è indicata dal comune come la più alta torre campanaria della Bassa Austria. La navata attuale fu realizzata nel 1777–1778. La ferrovia da Jedlesee fu inaugurata nel 1841 e collegò Stockerau a Vienna. Il 29 agosto 1893, dopo l’unione con Grafendorf, Stockerau ottenne il titolo di città."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Neder-Oostenrijk",
    "title": "Stockerau – Sint-Stefanuskerk en geschiedenis van het Weinviertel | Europe Explorer",
    "description": "Ontdek Stockerau: de 88 meter hoge toren van Sint-Stefanus, het historische centrum en Nikolaus Lenau.",
    "kicker": "Een historische marktstad met een markante kerktoren in het Weinviertel",
    "lead": "Stockerau combineert een historische marktstad, de 88 meter hoge toren van Sint-Stefanus en Nikolaus Lenau.",
    "support": "Verken het historische centrum en de Sint-Stefanuskerk op de Europe Explorer-kaart.",
    "cta": "Ontdek Stockerau op de kaart",
    "storyTitle": "Van middeleeuwse markt tot spoorwegstad",
    "factLabel": "Wist je dat?",
    "fact": "De spoorlijn van Jedlesee naar Stockerau werd in 1841 geopend.",
    "imageAlt": "De toren van de Sint-Stefanuskerk boven Stockerau",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht andere dichtstbijzijnde bestemmingen in vogelvlucht, ongeacht landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Stockerau",
    "landmarksIntro": "Aparte gidsen voor bezienswaardigheden in Stockerau worden geleidelijk toegevoegd.",
    "distance": "ca.",
    "back": "Terug naar Neder-Oostenrijk",
    "tag": "ONTDEKKINGSKAART",
    "story": "Stockerau ligt aan de rand van het Weinviertel, dicht bij de Donau en een oude handelsroute. De plaats wordt voor het eerst schriftelijk vermeld in 1012, in verband met de heilige Koloman; de parochie werd gesticht in 1014. In 1465 verleende keizer Frederik III de markt handelsrechten en stimuleerde zo de handel in graan, wijn en hout. Het herkenningspunt van de stad is de toren van de parochiekerk Sint-Stefanus. De barokke toren werd tussen 1722 en 1725 gebouwd, is 88 meter hoog en geldt volgens de gemeente als de hoogste kerktoren van Neder-Oostenrijk. Het huidige kerkgebouw volgde in 1777–1778. De spoorlijn vanuit Jedlesee werd in 1841 geopend en verbond Stockerau met Wenen. Op 29 augustus 1893 kreeg Stockerau, na de samenvoeging met Grafendorf, stadsrechten."
  }
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

function typeLabel(type, t) {
  const localized = {
    cs: {city:'Město',landmark:'Památka',region:'Region',natural_place:'Přírodní místo',historic_area:'Historická oblast',museum:'Muzeum',other:'Místo k objevování'},
    de: {city:'Stadt',landmark:'Sehenswürdigkeit',region:'Region',natural_place:'Naturort',historic_area:'Historisches Gebiet',museum:'Museum',other:'Ort zum Entdecken'},
    en: {city:'City',landmark:'Landmark',region:'Region',natural_place:'Natural place',historic_area:'Historic area',museum:'Museum',other:'Place to discover'},
    es: {city:'Ciudad',landmark:'Monumento',region:'Región',natural_place:'Lugar natural',historic_area:'Zona histórica',museum:'Museo',other:'Lugar por descubrir'},
    fr: {city:'Ville',landmark:'Monument',region:'Région',natural_place:'Site naturel',historic_area:'Site historique',museum:'Musée',other:'Lieu à découvrir'},
    it: {city:'Città',landmark:'Monumento',region:'Regione',natural_place:'Luogo naturale',historic_area:'Area storica',museum:'Museo',other:'Luogo da scoprire'},
    nl: {city:'Stad',landmark:'Bezienswaardigheid',region:'Regio',natural_place:'Natuurgebied',historic_area:'Historisch gebied',museum:'Museum',other:'Plek om te ontdekken'}
  }
  const labels = localized[t.locale.slice(0,2)] || localized.en
  return labels[type] || labels.other
}

function renderRelatedCards(items, lang, t) {
  return items.map(item => {
    const photo = destinationPhotoIndex.photos?.[item.id]
    const image = photo
      ? '<img src="' + escapeHtml(photo.src) + '" alt="" loading="lazy" decoding="async" width="6000" height="4000"><span class="related-photo-credit">Photo: ' + escapeHtml(photo.author) + ' · <a href="' + escapeHtml(photo.filePage) + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + escapeHtml(photo.licenseUrl) + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(photo.license) + '</a></span>'
      : ''
    return '<article class="related-item"><a class="related-card" href="/' + lang + escapeHtml(item.route) + '"><span class="related-copy"><strong>' + escapeHtml(item.name) + '</strong><span class="related-type">' + escapeHtml(typeLabel(item.type, t)) + '</span><span class="related-distance">' + escapeHtml(t.distance) + ' ' + escapeHtml(item.distance_km) + ' km</span></span>' + (photo ? '<span class="related-media">' + image.split('<span class="related-photo-credit">')[0] + '</span>' : '') + '</a>' + (photo ? '<span class="related-credit">' + image.split('<span class="related-photo-credit">')[1].replace('</span>', '') + '</span>' : '') + '</article>'
  }).join('')
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Stockerau</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Stockerau', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Stockerau', item: canonical }
    ] }
  ]
  const relations = await getDestinationRelations(DESTINATION_ID)
  const related = relations?.[lang] || []
  const relatedCards = renderRelatedCards(related, lang, t)
  const landmarks = destinationRegistry.destinations.filter(item => item.parent_id === DESTINATION_ID && item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status) && item.route && item.supported_languages?.includes(lang))
  const landmarkCards = landmarks.map(item => {
    const photo = destinationPhotoIndex.photos?.[item.id]
    const name = escapeHtml(item.localized_names?.[lang] || item.name)
    const card = '<a class="landmark-card" href="/' + lang + escapeHtml(item.route) + '"><span class="landmark-name">' + name + ' <span aria-hidden="true">↗</span></span>' + (photo ? '<img src="' + escapeHtml(photo.src) + '" alt="" loading="lazy" decoding="async" width="160" height="112">' : '') + '</a>'
    const credit = photo ? '<span class="landmark-credit">Photo: ' + escapeHtml(photo.author) + ' · <a href="' + escapeHtml(photo.filePage) + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + escapeHtml(photo.licenseUrl) + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(photo.license) + '</a></span>' : ''
    return '<article class="landmark-item">' + card + credit + '</article>'
  }).join('')
  const landmarkSection = landmarks.length
    ? '<section class="landmarks" aria-labelledby="landmarks-title"><h2 id="landmarks-title">' + escapeHtml(t.landmarksHeading) + '</h2><p>' + escapeHtml(t.landmarksIntro) + '</p><div class="landmark-grid">' + landmarkCards + '</div></section>'
    : ''
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.landmarks,.related{padding:38px clamp(22px,5.5vw,90px);border-top:1px solid #263647}.landmarks h2,.related h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:8px 0}.landmarks p,.related p{color:#aab8c2;line-height:1.7;max-width:760px}.landmark-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}.landmark-item{min-width:0}.landmark-card{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none}.landmark-card img{width:34%;max-width:160px;min-width:100px;height:92px;object-fit:cover;border-radius:5px}.landmark-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.landmark-credit a,.related-credit a{color:#d5ae80;text-decoration:none}
.related-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;margin:22px 0}.related-item{min-width:0}.related-card{display:flex;align-items:stretch;justify-content:space-between;gap:12px;min-height:116px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none}.related-card:focus-visible{outline:2px solid #f2a65a;outline-offset:3px}.related-copy{display:flex;min-width:0;flex:1;flex-direction:column;justify-content:center;gap:7px}.related-copy strong{font:650 15px Manrope,sans-serif;overflow-wrap:anywhere}.related-type,.related-distance{font-size:12px;color:#aab8c2}.related-distance{color:#e5a45f;font-family:'DM Mono',monospace}.related-media{flex:0 0 34%;max-width:180px;min-width:100px;display:flex;align-items:center}.related-media img{display:block;width:100%;height:100px;object-fit:cover;border-radius:5px}.related-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.region-back{display:inline-block;margin-top:12px;color:#f2b36e;text-decoration:none;font-weight:700}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:620px){.related-grid{grid-template-columns:1fr}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="eyebrow">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Stockerau</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${escapeHtml(PHOTO.author)} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
