import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/herzogenburg'
const DESTINATION_ID = 'at-herzogenburg'
const CENTER = { lat: '48.285210', lon: '15.695370', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/lower-austria'
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Herzogenburg_%281%29.JPG?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:Herzogenburg_%281%29.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Dolní Rakousko",
    "title": "Herzogenburg – barokní klášter a dějiny údolí Traisen | Europe Explorer",
    "description": "Objevte Herzogenburg v Dolním Rakousku: augustiniánské proboštství založené roku 1112 a barokní areál mistrů Prandtauerovy školy.",
    "kicker": "Barokní klášter v srdci Dolního Traisentalu",
    "lead": "Herzogenburg je město, jehož siluetu určuje věž augustiniánského kláštera. Za barokní fasádou se skrývá příběh sahající k roku 1112 a živé kulturní centrum údolí Traisen.",
    "support": "Prozkoumejte klášter, historické centrum i okolní údolí přímo na mapě Europe Exploreru.",
    "cta": "Prozkoumat Herzogenburg na mapě",
    "storyTitle": "Od středověkého kláštera k baroknímu klenotu",
    "factLabel": "Věděli jste?",
    "fact": "Klášter byl založen roku 1112 u soutoku Traiseny s Dunajem a do Herzogenburgu se přestěhoval až roku 1244.",
    "imageAlt": "Západní pohled na Herzogenburg s výraznou věží klášterního kostela.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Objevte další města a místa v okolí Herzogenburgu i napříč Evropou.",
    "landmarksHeading": "Památky a místa v Herzogenburgu",
    "landmarksIntro": "Objevte historické stavby a zajímavá místa města.",
    "distance": "přibližně",
    "tag": "V okolí i dál",
    "back": "Další místa v Dolním Rakousku",
    "story": "Herzogenburg leží v údolí Traisen, jehož dějiny po staletí utváří augustiniánské proboštství. Pasovský biskup Ulrich založil klášter roku 1112 při soutoku Traiseny s Dunajem. Kvůli opakovaným povodním se kanovníci roku 1244 přestěhovali proti proudu do Herzogenburgu; z raného období se dochovaly části starého kláštera a gotický portál. Barokní přestavba začala roku 1714 podle plánů Jakoba Prandtauera. Podíleli se na ní také Johann Bernhard Fischer von Erlach a po Prandtaurově smrti Joseph Munggenast. Klášterní kostel byl vysvěcen roku 1785. Jeho interiér spojuje architekturu, sochařství a malířství, sbírky uchovávají díla od gotiky po modernu. Klášter dodnes zůstává živým duchovním a kulturním centrem Dolního Traisentalu.",
    "typeLabels": {
      "city": "Město",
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
    "country": "Österreich",
    "region": "Niederösterreich",
    "title": "Herzogenburg – Barockstift und Geschichte des Traisentals | Europe Explorer",
    "description": "Entdecken Sie Herzogenburg in Niederösterreich: das 1112 gegründete Augustiner-Chorherrenstift und seine barocke Architektur.",
    "kicker": "Barockes Stift im Herzen des unteren Traisentals",
    "lead": "Herzogenburg ist eine Stadt, deren Silhouette vom Turm des Augustiner-Chorherrenstifts geprägt wird. Hinter der barocken Fassade verbirgt sich eine Geschichte seit 1112 und ein lebendiges Kulturzentrum.",
    "support": "Entdecken Sie das Stift, die Altstadt und das Traisental direkt auf der Europe-Explorer-Karte.",
    "cta": "Herzogenburg auf der Karte entdecken",
    "storyTitle": "Vom mittelalterlichen Kloster zum Barockjuwel",
    "factLabel": "Schon gewusst?",
    "fact": "Das Kloster wurde 1112 an der Traisenmündung gegründet und erst 1244 nach Herzogenburg verlegt.",
    "imageAlt": "Westansicht von Herzogenburg mit dem markanten Turm der Stiftskirche.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Entdecken Sie weitere Orte rund um Herzogenburg und in ganz Europa.",
    "landmarksHeading": "Sehenswürdigkeiten in Herzogenburg",
    "landmarksIntro": "Entdecken Sie historische Bauwerke und besondere Orte der Stadt.",
    "distance": "ca.",
    "tag": "In der Nähe und darüber hinaus",
    "back": "Weitere Orte in Niederösterreich",
    "story": "Herzogenburg liegt im Traisental; sein Stadtbild prägt seit Jahrhunderten das Augustiner-Chorherrenstift. Bischof Ulrich von Passau gründete das Kloster 1112 nahe der Mündung der Traisen in die Donau. Wegen Überschwemmungen zog die Gemeinschaft 1244 flussaufwärts; Teile des alten Stifts und das gotische Portal erinnern an diese Zeit. Der barocke Neubau begann 1714 nach Plänen Jakob Prandtauers. Johann Bernhard Fischer von Erlach wirkte mit, Joseph Munggenast führte die Arbeiten weiter. Die Stiftskirche wurde 1785 geweiht. Ihr Inneres verbindet Architektur, Skulptur und Malerei; die Sammlungen bewahren Werke von der Gotik bis zur Moderne. Das Stift bleibt ein lebendiges geistliches und kulturelles Zentrum des unteren Traisentals.",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturort",
      "historic_area": "Historisches Gebiet",
      "museum": "Museum",
      "other": "Ort zum Entdecken"
    }
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Lower Austria",
    "title": "Herzogenburg – a Baroque abbey in the Traisen Valley | Europe Explorer",
    "description": "Explore Herzogenburg in Lower Austria, home to an Augustinian monastery founded in 1112 and a remarkable Baroque abbey complex.",
    "kicker": "A Baroque abbey in the Lower Traisen Valley",
    "lead": "Herzogenburg is a town defined by the tower of its Augustinian monastery. Behind the Baroque façade lies a story reaching back to 1112 and a living cultural centre for the Traisen Valley.",
    "support": "Explore the abbey, historic town centre and surrounding valley on the Europe Explorer map.",
    "cta": "Explore Herzogenburg on the map",
    "storyTitle": "From medieval monastery to Baroque landmark",
    "factLabel": "Did you know?",
    "fact": "The monastery was founded in 1112 near the Traisen’s mouth and moved to Herzogenburg only in 1244.",
    "imageAlt": "Western view of Herzogenburg with the distinctive tower of the abbey church.",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "Discover more towns and places around Herzogenburg and across Europe.",
    "landmarksHeading": "Landmarks and places in Herzogenburg",
    "landmarksIntro": "Discover the town’s historic buildings and notable places.",
    "distance": "approx.",
    "tag": "Nearby and beyond",
    "back": "More places in Lower Austria",
    "story": "Herzogenburg lies in the Traisen Valley, where the Augustinian Canons’ monastery has shaped the town for centuries. Bishop Ulrich of Passau founded the community in 1112 near the Traisen’s meeting with the Danube. Repeated floods led the canons to move upstream in 1244; remnants of the older monastery and the Gothic portal recall its beginnings. A Baroque rebuilding began in 1714 to plans by Jakob Prandtauer. Johann Bernhard Fischer von Erlach contributed, and Joseph Munggenast continued the work. The abbey church was consecrated in 1785. Its interior brings architecture, sculpture and painting together, while the collections preserve works from Gothic art to modern pieces. The monastery remains an active spiritual and cultural centre of the Lower Traisen Valley.",
    "typeLabels": {
      "city": "Town",
      "landmark": "Landmark",
      "region": "Region",
      "natural_place": "Natural place",
      "historic_area": "Historic area",
      "museum": "Museum",
      "other": "Place to discover"
    }
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Baja Austria",
    "title": "Herzogenburg – una abadía barroca en el valle del Traisen | Europe Explorer",
    "description": "Descubre Herzogenburg, en Baja Austria: su abadía agustina fundada en 1112 y un notable conjunto arquitectónico barroco.",
    "kicker": "Una abadía barroca en el valle inferior del Traisen",
    "lead": "Herzogenburg es una ciudad marcada por la torre de su monasterio agustino. Tras la fachada barroca se esconde una historia que comienza en 1112 y un centro cultural aún vivo.",
    "support": "Explora la abadía, el centro histórico y el valle en el mapa de Europe Explorer.",
    "cta": "Explorar Herzogenburg en el mapa",
    "storyTitle": "Del monasterio medieval al esplendor barroco",
    "factLabel": "¿Sabías que…?",
    "fact": "El monasterio se fundó en 1112 junto al Traisen y no se trasladó a Herzogenburg hasta 1244.",
    "imageAlt": "Vista occidental de Herzogenburg con la característica torre de la iglesia abacial.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Descubre otras localidades cerca de Herzogenburg y en toda Europa.",
    "landmarksHeading": "Monumentos y lugares de Herzogenburg",
    "landmarksIntro": "Descubre los edificios históricos y lugares destacados de la ciudad.",
    "distance": "aprox.",
    "tag": "Cerca y más allá",
    "back": "Más lugares de Baja Austria",
    "story": "Herzogenburg se encuentra en el valle del Traisen, donde la abadía agustina ha marcado la ciudad durante siglos. El obispo Ulrico de Passau fundó el monasterio en 1112, cerca de la confluencia del Traisen con el Danubio. Las inundaciones llevaron a la comunidad a trasladarse río arriba en 1244; restos del antiguo monasterio y el portal gótico recuerdan sus orígenes. La reconstrucción barroca comenzó en 1714 según los planos de Jakob Prandtauer. También participaron Johann Bernhard Fischer von Erlach y Joseph Munggenast. La iglesia fue consagrada en 1785. Su interior combina arquitectura, escultura y pintura; las colecciones conservan obras desde el gótico hasta el arte moderno. La abadía sigue siendo un centro espiritual y cultural vivo del valle inferior del Traisen.",
    "typeLabels": {
      "city": "Ciudad",
      "landmark": "Monumento",
      "region": "Región",
      "natural_place": "Lugar natural",
      "historic_area": "Zona histórica",
      "museum": "Museo",
      "other": "Lugar por descubrir"
    }
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Basse-Autriche",
    "title": "Herzogenburg – une abbaye baroque dans la vallée de la Traisen | Europe Explorer",
    "description": "Découvrez Herzogenburg en Basse-Autriche, son abbaye des chanoines augustins fondée en 1112 et son ensemble baroque.",
    "kicker": "Une abbaye baroque dans la basse vallée de la Traisen",
    "lead": "Herzogenburg est une ville dominée par la tour de son abbaye de chanoines augustins. Derrière la façade baroque se cache une histoire remontant à 1112 et un centre culturel toujours vivant.",
    "support": "Explorez l’abbaye, le centre historique et la vallée sur la carte Europe Explorer.",
    "cta": "Explorer Herzogenburg sur la carte",
    "storyTitle": "Du monastère médiéval au joyau baroque",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le monastère fut fondé en 1112 près de l’embouchure de la Traisen et transféré à Herzogenburg en 1244.",
    "imageAlt": "Vue occidentale de Herzogenburg avec la tour caractéristique de l’église abbatiale.",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Découvrez d’autres villes autour de Herzogenburg et partout en Europe.",
    "landmarksHeading": "Monuments et lieux à Herzogenburg",
    "landmarksIntro": "Découvrez les bâtiments historiques et les lieux remarquables de la ville.",
    "distance": "env.",
    "tag": "À proximité et au-delà",
    "back": "Autres lieux en Basse-Autriche",
    "story": "Herzogenburg se trouve dans la vallée de la Traisen, où l’abbaye des chanoines augustins marque la ville depuis des siècles. L’évêque Ulrich de Passau fonda le monastère en 1112, près de la confluence de la Traisen et du Danube. Les inondations poussèrent la communauté à s’installer en amont en 1244 ; des vestiges et le portail gothique rappellent ses origines. La reconstruction baroque commença en 1714 selon les plans de Jakob Prandtauer. Johann Bernhard Fischer von Erlach participa au projet, puis Joseph Munggenast poursuivit les travaux. L’église fut consacrée en 1785. Son intérieur associe architecture, sculpture et peinture ; les collections conservent des œuvres du gothique à l’art moderne. L’abbaye reste un centre spirituel et culturel vivant de la basse vallée de la Traisen.",
    "typeLabels": {
      "city": "Ville",
      "landmark": "Monument",
      "region": "Région",
      "natural_place": "Site naturel",
      "historic_area": "Site historique",
      "museum": "Musée",
      "other": "Lieu à découvrir"
    }
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Bassa Austria",
    "title": "Herzogenburg – un’abbazia barocca nella valle del Traisen | Europe Explorer",
    "description": "Scopri Herzogenburg, in Bassa Austria: la collegiata agostiniana fondata nel 1112 e il suo complesso barocco.",
    "kicker": "Un’abbazia barocca nella bassa valle del Traisen",
    "lead": "Herzogenburg è una città caratterizzata dalla torre della collegiata agostiniana. Dietro la facciata barocca si cela una storia che risale al 1112 e un centro culturale ancora vivo.",
    "support": "Esplora l’abbazia, il centro storico e la valle sulla mappa di Europe Explorer.",
    "cta": "Esplora Herzogenburg sulla mappa",
    "storyTitle": "Dal monastero medievale al gioiello barocco",
    "factLabel": "Lo sapevi?",
    "fact": "Il monastero fu fondato nel 1112 vicino alla foce del Traisen e trasferito a Herzogenburg soltanto nel 1244.",
    "imageAlt": "Veduta occidentale di Herzogenburg con la caratteristica torre della chiesa abbaziale.",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Scopri altre località nei dintorni di Herzogenburg e in tutta Europa.",
    "landmarksHeading": "Monumenti e luoghi di Herzogenburg",
    "landmarksIntro": "Scopri gli edifici storici e i luoghi più interessanti della città.",
    "distance": "circa",
    "tag": "Vicino e oltre",
    "back": "Altri luoghi in Bassa Austria",
    "story": "Herzogenburg sorge nella valle del Traisen, dove la collegiata degli agostiniani segna la città da secoli. Il vescovo Ulrico di Passavia fondò il monastero nel 1112, vicino alla confluenza del Traisen con il Danubio. Le frequenti inondazioni spinsero i canonici a trasferirsi più a monte nel 1244; resti dell’antica abbazia e il portale gotico ne ricordano le origini. La ricostruzione barocca iniziò nel 1714 su progetto di Jakob Prandtauer. Contribuì anche Johann Bernhard Fischer von Erlach e, dopo la morte di Prandtauer, proseguì Joseph Munggenast. La chiesa fu consacrata nel 1785. L’interno unisce architettura, scultura e pittura, mentre le collezioni custodiscono opere dal gotico all’arte moderna. L’abbazia resta un centro spirituale e culturale vivo della bassa valle del Traisen.",
    "typeLabels": {
      "city": "Città",
      "landmark": "Monumento",
      "region": "Regione",
      "natural_place": "Luogo naturale",
      "historic_area": "Area storica",
      "museum": "Museo",
      "other": "Luogo da scoprire"
    }
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Neder-Oostenrijk",
    "title": "Herzogenburg – barokke abdij in het Traisental | Europe Explorer",
    "description": "Ontdek Herzogenburg in Neder-Oostenrijk: de in 1112 gestichte Augustijner abdij en haar indrukwekkende barokke gebouwen.",
    "kicker": "Een barokke abdij in het Untere Traisental",
    "lead": "Herzogenburg is een stad waarvan de skyline wordt bepaald door de toren van de Augustijner koorherenabdij. Achter de barokke gevel schuilt een geschiedenis die teruggaat tot 1112 en een levendig cultureel centrum.",
    "support": "Verken de abdij, het historische centrum en het dal op de kaart van Europe Explorer.",
    "cta": "Ontdek Herzogenburg op de kaart",
    "storyTitle": "Van middeleeuws klooster tot barok juweel",
    "factLabel": "Wist je dat?",
    "fact": "Het klooster werd in 1112 bij de monding van de Traisen gesticht en pas in 1244 naar Herzogenburg verplaatst.",
    "imageAlt": "Westelijk uitzicht op Herzogenburg met de markante toren van de abdijkerk.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "Ontdek meer plaatsen rond Herzogenburg en in heel Europa.",
    "landmarksHeading": "Bezienswaardigheden in Herzogenburg",
    "landmarksIntro": "Ontdek historische gebouwen en bijzondere plekken in de stad.",
    "distance": "ca.",
    "tag": "Dichtbij en verder weg",
    "back": "Meer plaatsen in Neder-Oostenrijk",
    "story": "Herzogenburg ligt in het Traisental, waar de Augustijner koorherenabdij de stad al eeuwen bepaalt. Bisschop Ulrich van Passau stichtte het klooster in 1112 bij de monding van de Traisen in de Donau. Door overstromingen verhuisde de gemeenschap in 1244 stroomopwaarts; delen van het oude klooster en het gotische kerkportaal herinneren aan die oorsprong. De barokke herbouw begon in 1714 naar plannen van Jakob Prandtauer. Ook Johann Bernhard Fischer von Erlach werkte mee; na Prandtauers dood zette Joseph Munggenast het werk voort. De abdijkerk werd in 1785 ingewijd. Het interieur verenigt architectuur, beeldhouwkunst en schilderkunst; de collecties bewaren werken van de gotiek tot de moderne tijd. De abdij blijft een levendig geestelijk en cultureel centrum van het Untere Traisental.",
    "typeLabels": {
      "city": "Stad",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurgebied",
      "historic_area": "Historisch gebied",
      "museum": "Museum",
      "other": "Plek om te ontdekken"
    }
  }
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

function typeLabel(type, t) {
  return t.typeLabels[type] || t.typeLabels.other
}

function renderRelatedCards(items, lang, t) {
  return items.map(item => {
    const photo = destinationPhotoIndex.photos?.[item.id]
    const image = photo
      ? '<img src="' + escapeHtml(photo.src) + '" alt="" loading="lazy" decoding="async" width="160" height="112"><span class="related-photo-credit">Photo: ' + escapeHtml(photo.author) + ' · <a href="' + escapeHtml(photo.filePage) + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + escapeHtml(photo.licenseUrl) + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(photo.license) + '</a></span>'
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Herzogenburg</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Herzogenburg', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 48.285210, longitude: 15.695370 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Herzogenburg', item: canonical }
    ] }
  ]
  const relations = await getDestinationRelations(DESTINATION_ID)
  const relatedCards = renderRelatedCards(relations?.[lang] || [], lang, t)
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
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover{text-decoration:underline}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Herzogenburg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4193" height="2396" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
