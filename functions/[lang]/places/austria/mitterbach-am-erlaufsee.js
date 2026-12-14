import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/mitterbach-am-erlaufsee'
const DESTINATION_ID = 'at-mitterbach-am-erlaufsee'
const CENTER = { lat: '47.814730', lon: '15.295740', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Mitterbach am Erlaufsee: seven-locale SSR, verified village panorama and map deep link.
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Mitterbach_am_Erlaufsee_-_Ortsansicht.jpg/960px-Mitterbach_am_Erlaufsee_-_Ortsansicht.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Mitterbach_am_Erlaufsee_-_Ortsansicht.jpg',
  author: 'Haeferl',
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
    "region": "Dolní Rakousko",
    "country": "Rakousko",
    "title": "Mitterbach am Erlaufsee – evangelické dědictví pod Ötscherem | Europe Explorer",
    "description": "Poznejte Mitterbach am Erlaufsee v Dolním Rakousku: evangelický toleranční kostel, Gemeindealpe, jezero Erlaufsee a přírodní park Ötscher-Tormäuer.",
    "kicker": "Horská obec s příběhem víry a svobody",
    "lead": "Mezi vrcholem Ötscher a jezerem Erlaufsee leží obec, jejíž dějiny připomínají první evangelickou farnost Dolního Rakouska i život dřevorubců v alpských lesích.",
    "support": "Na mapě Europe Exploreru prozkoumáte centrum Mitterbachu, historický evangelický kostel i horské okolí.",
    "cta": "Prozkoumat Mitterbach na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Evangelické modlitební místo v Mitterbachu bylo vysvěceno už o Vánocích roku 1785.",
    "imageAlt": "Panoramatický pohled na obec Mitterbach am Erlaufsee v horské krajině Dolního Rakouska.",
    "back": "Zpět do Dolního Rakouska",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Příběh evangelické víry pod Ötscherem",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Mitterbachu",
    "landmarksIntro": "Samostatné průvodce významnými místy obce budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Mitterbachu zatím připravujeme.",
    "story": "Mitterbach leží v horské krajině na hranici Dolního Rakouska a Štýrska, kde se lesy Ötscheru sklánějí k vodám Erlaufsee. Dnešní klidná obec má pozoruhodnou minulost. V polovině 18. století sem klášter v Lilienfeldu povolal dřevorubce ze Salzkammergutu; mnozí byli evangelíci, kteří svou víru museli zpočátku praktikovat tajně. Po vydání tolerančního patentu Josefa II. se roku 1784 ustavila evangelická farnost a o Vánocích 1785 bylo vysvěceno modlitební místo, z něhož vyrostl dnešní kostel. Věž směla přibýt až roku 1849. Příběh víry a práce v lesích dnes doplňuje horská krajina: Gemeindealpe dosahuje 1 626 metrů, pod ní leží jezero Erlaufsee a nedaleko začíná přírodní park Ötscher-Tormäuer. Mitterbach tak spojuje živou paměť místa s cestami do hor.",
    "typeLabels": {
      "city": "Obec",
      "landmark": "Památka",
      "region": "Region",
      "natural_place": "Přírodní místo",
      "historic_area": "Historická oblast",
      "museum": "Muzeum",
      "other": "Místo k objevování"
    }
  },
  "de": {
    "locale": "de_AT",
    "region": "Niederösterreich",
    "country": "Österreich",
    "title": "Mitterbach am Erlaufsee – Toleranzkirche und Bergwelt am Ötscher | Europe Explorer",
    "description": "Entdecken Sie Mitterbach am Erlaufsee: die evangelische Toleranzkirche, die Gemeindealpe, den Erlaufsee und den Naturpark Ötscher-Tormäuer.",
    "kicker": "Ein Bergdorf mit einer Geschichte von Glauben und Freiheit",
    "lead": "Zwischen Ötscher und Erlaufsee erzählt Mitterbach von den ersten evangelischen Gemeinden Niederösterreichs und vom Leben der Holzknechte in den Alpenwäldern.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den Ortskern, die historische evangelische Kirche und die Berglandschaft.",
    "cta": "Mitterbach auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Das evangelische Bethaus in Mitterbach wurde am Weihnachtstag 1785 eingeweiht.",
    "imageAlt": "Panoramablick auf Mitterbach am Erlaufsee in der Berglandschaft Niederösterreichs.",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKUNGSKARTE",
    "storyTitle": "Evangelische Geschichte am Fuß des Ötschers",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen anderen Ziele in Luftlinie, unabhängig von Regional- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Mitterbach",
    "landmarksIntro": "Eigene Reiseführer zu den wichtigsten Orten der Gemeinde werden nach und nach ergänzt.",
    "emptyLandmarks": "Eigene Seiten zu den Sehenswürdigkeiten von Mitterbach sind in Vorbereitung.",
    "story": "Mitterbach liegt zwischen Niederösterreich und der Steiermark, wo die Wälder des Ötschers zum Erlaufsee hin abfallen. Mitte des 18. Jahrhunderts holte das Stift Lilienfeld Holzarbeiter aus dem Salzkammergut in die Region. Viele waren evangelisch und mussten ihren Glauben zunächst im Verborgenen leben. Nach dem Toleranzpatent Josephs II. entstand 1784 die evangelische Pfarrgemeinde. Ihr Bethaus wurde am Weihnachtstag 1785 eingeweiht; einen Turm durfte es erst 1849 erhalten. Die Erinnerung an Waldarbeit und religiöse Freiheit prägt Mitterbach bis heute. Die Gemeindealpe erreicht 1.626 Meter, darunter liegt der Erlaufsee, und ganz in der Nähe beginnt der Naturpark Ötscher-Tormäuer. Mitterbach verbindet kulturelles Erbe mit alpiner Natur und Wanderwegen.",
    "typeLabels": {
      "city": "Gemeinde",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturort",
      "historic_area": "Historischer Ort",
      "museum": "Museum",
      "other": "Entdeckenswert"
    }
  },
  "en": {
    "locale": "en_AT",
    "region": "Lower Austria",
    "country": "Austria",
    "title": "Mitterbach am Erlaufsee – Protestant heritage beneath the Ötscher | Europe Explorer",
    "description": "Discover Mitterbach am Erlaufsee in Lower Austria: its historic Protestant church, Gemeindealpe, Lake Erlaufsee and Ötscher-Tormäuer Nature Park.",
    "kicker": "An alpine village shaped by faith and freedom",
    "lead": "Between the Ötscher and Lake Erlaufsee, Mitterbach preserves the story of Lower Austria’s early Protestant community and the woodcutters who settled in its forests.",
    "support": "Explore Mitterbach’s village centre, historic Protestant church and mountain setting on the Europe Explorer map.",
    "cta": "Explore Mitterbach on the map",
    "factLabel": "Did you know?",
    "fact": "Mitterbach’s Protestant prayer house was consecrated on Christmas Day in 1785.",
    "imageAlt": "Panoramic view of Mitterbach am Erlaufsee in the mountains of Lower Austria.",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "A story of Protestant faith beneath the Ötscher",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight other closest destinations in a straight line, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Mitterbach",
    "landmarksIntro": "Dedicated guides to the municipality’s most important places will be added gradually.",
    "emptyLandmarks": "Dedicated pages about Mitterbach’s landmarks are being prepared.",
    "story": "Mitterbach lies between Lower Austria and Styria, where the forests around the Ötscher descend towards Lake Erlaufsee. In the mid-18th century, Lilienfeld Abbey brought woodcutters from the Salzkammergut to work in the surrounding forests. Many were Protestant and initially had to practise their faith in secret. After Joseph II issued the Patent of Toleration, an Evangelical parish was established here in 1784. Its prayer house was consecrated on Christmas Day 1785; a tower was not permitted until 1849. The story of forest work and religious freedom still gives Mitterbach its identity. The Gemeindealpe rises to 1,626 metres, Lake Erlaufsee rests below its slopes, and the Ötscher-Tormäuer Nature Park begins nearby. Mitterbach brings cultural memory and alpine scenery together.",
    "typeLabels": {
      "city": "Municipality",
      "landmark": "Landmark",
      "region": "Region",
      "natural_place": "Natural place",
      "historic_area": "Historic place",
      "museum": "Museum",
      "other": "Place to discover"
    }
  },
  "es": {
    "locale": "es_AT",
    "region": "Baja Austria",
    "country": "Austria",
    "title": "Mitterbach am Erlaufsee – legado protestante bajo el Ötscher | Europe Explorer",
    "description": "Descubre Mitterbach am Erlaufsee: su iglesia evangélica histórica, la Gemeindealpe, el lago Erlaufsee y el parque natural Ötscher-Tormäuer.",
    "kicker": "Un pueblo alpino marcado por la fe y la libertad",
    "lead": "Entre el Ötscher y el lago Erlaufsee, Mitterbach conserva la historia de una de las primeras comunidades protestantes de Baja Austria y de los leñadores que poblaron sus bosques.",
    "support": "Explora en el mapa de Europe Explorer el centro de Mitterbach, su iglesia evangélica histórica y las montañas cercanas.",
    "cta": "Explorar Mitterbach en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "La casa de oración protestante de Mitterbach fue consagrada el día de Navidad de 1785.",
    "imageAlt": "Vista panorámica de Mitterbach am Erlaufsee en las montañas de Baja Austria.",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTOS",
    "storyTitle": "Historia protestante al pie del Ötscher",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Mitterbach",
    "landmarksIntro": "Añadiremos gradualmente guías específicas de los lugares más importantes del municipio.",
    "emptyLandmarks": "Estamos preparando páginas independientes sobre los lugares de interés de Mitterbach.",
    "story": "Mitterbach se encuentra entre Baja Austria y Estiria, donde los bosques del Ötscher descienden hacia el lago Erlaufsee. A mediados del siglo XVIII, la abadía de Lilienfeld llevó a estos bosques a trabajadores de la madera del Salzkammergut. Muchos eran protestantes y al principio tuvieron que practicar su fe en secreto. Tras el Edicto de Tolerancia de José II, en 1784 se constituyó aquí una parroquia evangélica. Su casa de oración fue consagrada en Navidad de 1785; la torre no pudo añadirse hasta 1849. La memoria del trabajo forestal y de la libertad religiosa sigue dando identidad al lugar. La Gemeindealpe alcanza 1.626 metros, el lago Erlaufsee se extiende a sus pies y cerca comienza el parque natural Ötscher-Tormäuer. Mitterbach une patrimonio y naturaleza alpina.",
    "typeLabels": {
      "city": "Municipio",
      "landmark": "Monumento",
      "region": "Región",
      "natural_place": "Lugar natural",
      "historic_area": "Lugar histórico",
      "museum": "Museo",
      "other": "Lugar por descubrir"
    }
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Basse-Autriche",
    "country": "Autriche",
    "title": "Mitterbach am Erlaufsee – mémoire protestante au pied de l’Ötscher | Europe Explorer",
    "description": "Découvrez Mitterbach am Erlaufsee : son église évangélique historique, la Gemeindealpe, l’Erlaufsee et le parc naturel Ötscher-Tormäuer.",
    "kicker": "Un village alpin façonné par la foi et la liberté",
    "lead": "Entre l’Ötscher et l’Erlaufsee, Mitterbach garde la mémoire des premières communautés protestantes de Basse-Autriche et des bûcherons installés dans ses forêts.",
    "support": "Explorez sur la carte Europe Explorer le centre du village, son église évangélique historique et les montagnes voisines.",
    "cta": "Explorer Mitterbach sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le lieu de prière évangélique de Mitterbach fut consacré le jour de Noël 1785.",
    "imageAlt": "Vue panoramique de Mitterbach am Erlaufsee dans les montagnes de Basse-Autriche.",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DES DÉCOUVERTES",
    "storyTitle": "Une histoire protestante au pied de l’Ötscher",
    "relatedHeading": "Poursuivez votre découverte de l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Mitterbach",
    "landmarksIntro": "Des guides dédiés aux lieux les plus importants de la commune seront ajoutés progressivement.",
    "emptyLandmarks": "Des pages consacrées aux sites de Mitterbach sont en préparation.",
    "story": "Mitterbach se situe entre la Basse-Autriche et la Styrie, là où les forêts de l’Ötscher descendent vers l’Erlaufsee. Cette commune paisible possède une histoire singulière. Au milieu du XVIIIe siècle, l’abbaye de Lilienfeld fit venir des bûcherons du Salzkammergut dans les forêts voisines. Beaucoup étaient protestants et durent d’abord pratiquer leur foi en secret. Après l’édit de tolérance de Joseph II, une paroisse évangélique fut fondée ici en 1784. Son lieu de prière fut consacré à Noël 1785 ; une tour ne put être ajoutée qu’en 1849. La mémoire du travail forestier et de la liberté religieuse marque encore le village. La Gemeindealpe culmine à 1 626 mètres, l’Erlaufsee s’étend à ses pieds et le parc naturel Ötscher-Tormäuer commence à proximité. Mitterbach relie patrimoine et montagne.",
    "typeLabels": {
      "city": "Commune",
      "landmark": "Monument",
      "region": "Région",
      "natural_place": "Site naturel",
      "historic_area": "Lieu historique",
      "museum": "Musée",
      "other": "Lieu à découvrir"
    }
  },
  "it": {
    "locale": "it_AT",
    "region": "Bassa Austria",
    "country": "Austria",
    "title": "Mitterbach am Erlaufsee – eredità protestante ai piedi dell’Ötscher | Europe Explorer",
    "description": "Scopri Mitterbach am Erlaufsee: la storica chiesa evangelica, la Gemeindealpe, il lago Erlaufsee e il parco naturale Ötscher-Tormäuer.",
    "kicker": "Un villaggio alpino tra fede e libertà",
    "lead": "Tra l’Ötscher e il lago Erlaufsee, Mitterbach conserva la memoria delle prime comunità protestanti della Bassa Austria e dei boscaioli insediati nelle sue foreste.",
    "support": "Esplora sulla mappa di Europe Explorer il centro di Mitterbach, la storica chiesa evangelica e le montagne circostanti.",
    "cta": "Esplora Mitterbach sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "La casa di preghiera evangelica di Mitterbach fu consacrata il giorno di Natale del 1785.",
    "imageAlt": "Veduta panoramica di Mitterbach am Erlaufsee tra le montagne della Bassa Austria.",
    "back": "Torna alla Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DELLE SCOPERTE",
    "storyTitle": "Storia protestante ai piedi dell’Ötscher",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le altre otto destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Mitterbach",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti del comune saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine dedicate ai luoghi di interesse di Mitterbach sono in preparazione.",
    "story": "Mitterbach si trova tra Bassa Austria e Stiria, dove i boschi dell’Ötscher scendono verso l’Erlaufsee. A metà del XVIII secolo l’abbazia di Lilienfeld chiamò nei boschi vicini boscaioli provenienti dal Salzkammergut. Molti erano protestanti e inizialmente dovettero professare la fede in segreto. Dopo l’Editto di tolleranza di Giuseppe II, nel 1784 fu fondata qui una comunità evangelica. La casa di preghiera venne consacrata a Natale del 1785; la torre poté essere aggiunta soltanto nel 1849. La memoria del lavoro nei boschi e della libertà religiosa caratterizza ancora il paese. La Gemeindealpe raggiunge i 1.626 metri, ai suoi piedi si trova l’Erlaufsee e poco lontano inizia il parco naturale Ötscher-Tormäuer. Mitterbach unisce storia e natura alpina.",
    "typeLabels": {
      "city": "Comune",
      "landmark": "Monumento",
      "region": "Regione",
      "natural_place": "Luogo naturale",
      "historic_area": "Luogo storico",
      "museum": "Museo",
      "other": "Luogo da scoprire"
    }
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Neder-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Mitterbach am Erlaufsee – protestants erfgoed aan de voet van de Ötscher | Europe Explorer",
    "description": "Ontdek Mitterbach am Erlaufsee: de historische evangelische kerk, de Gemeindealpe, de Erlaufsee en natuurpark Ötscher-Tormäuer.",
    "kicker": "Een bergdorp gevormd door geloof en vrijheid",
    "lead": "Tussen de Ötscher en de Erlaufsee bewaart Mitterbach het verhaal van de eerste protestantse gemeenten van Neder-Oostenrijk en de houthakkers die zich in de bossen vestigden.",
    "support": "Ontdek op de kaart van Europe Explorer het dorpscentrum, de historische evangelische kerk en het berglandschap.",
    "cta": "Ontdek Mitterbach op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Het evangelische gebedshuis van Mitterbach werd op eerste kerstdag 1785 ingewijd.",
    "imageAlt": "Panoramisch uitzicht op Mitterbach am Erlaufsee in de bergen van Neder-Oostenrijk.",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Protestantse geschiedenis aan de voet van de Ötscher",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht andere dichtstbijzijnde bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Mitterbach",
    "landmarksIntro": "Speciale gidsen voor de belangrijkste plekken van de gemeente worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Zelfstandige pagina’s over bezienswaardigheden van Mitterbach worden voorbereid.",
    "story": "Mitterbach ligt tussen Neder-Oostenrijk en Stiermarken, waar de bossen rond de Ötscher afdalen naar de Erlaufsee. Halverwege de achttiende eeuw haalde de abdij van Lilienfeld houthakkers uit het Salzkammergut naar de omliggende bossen. Velen waren protestants en moesten hun geloof aanvankelijk in het geheim belijden. Na het Tolerantiepatent van keizer Jozef II werd hier in 1784 een evangelische gemeente gesticht. Het gebedshuis werd met Kerstmis 1785 ingewijd; een toren mocht pas in 1849 worden toegevoegd. Het verhaal van bosarbeid en godsdienstvrijheid geeft het dorp nog altijd een eigen karakter. De Gemeindealpe reikt tot 1.626 meter, aan de voet ligt de Erlaufsee en vlakbij begint natuurpark Ötscher-Tormäuer. Mitterbach verbindt erfgoed met alpiene natuur.",
    "typeLabels": {
      "city": "Gemeente",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurgebied",
      "historic_area": "Historische plek",
      "museum": "Museum",
      "other": "Plek om te ontdekken"
    }
  }
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Mitterbach am Erlaufsee</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Mitterbach am Erlaufsee', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Mitterbach am Erlaufsee', item: canonical }
    ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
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
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover{text-decoration:underline}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.landmarks,.related{padding:38px clamp(22px,5.5vw,90px);border-top:1px solid #263647}.landmarks h2,.related h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:8px 0}.landmarks p,.related p{color:#aab8c2;line-height:1.7;max-width:760px}.landmark-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}.landmark-item{min-width:0}.landmark-card{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none}.landmark-card:hover{border-color:#e5a45f}.landmark-name{font:650 15px Manrope,sans-serif;overflow-wrap:anywhere}.landmark-name span{color:#e5a45f}.landmark-card img{width:34%;max-width:160px;min-width:100px;height:92px;object-fit:cover;border-radius:5px}.landmark-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.landmark-credit a{color:#d5ae80;text-decoration:none}.region-back{display:inline-block;margin-top:12px;color:#f2b36e;text-decoration:none;font-weight:700}.region-back:hover{text-decoration:underline}
.related-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;margin:22px 0}.related-item{min-width:0}.related-card{display:flex;align-items:stretch;justify-content:space-between;gap:12px;min-height:116px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none;transition:border-color .15s,transform .15s}.related-card:hover{border-color:#e5a45f;transform:translateY(-2px)}.related-card:focus-visible{outline:2px solid #f2a65a;outline-offset:3px}.related-copy{display:flex;min-width:0;flex:1;flex-direction:column;justify-content:center;gap:7px}.related-copy strong{font:650 15px Manrope,sans-serif;overflow-wrap:anywhere}.related-type,.related-distance{font-size:12px;color:#aab8c2}.related-distance{color:#e5a45f;font-family:'DM Mono',monospace}.related-media{flex:0 0 34%;max-width:180px;min-width:100px;display:flex;align-items:center}.related-media img{display:block;width:100%;height:100px;object-fit:cover;border-radius:5px}.related-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.related-credit a{color:#d5ae80;text-decoration:none}.related-credit a:hover{text-decoration:underline}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:620px){.related-grid{grid-template-columns:1fr}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Mitterbach am Erlaufsee</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4597" height="3065" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
${discovery}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
