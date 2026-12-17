import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/klosterneuburg'
const DESTINATION_ID = 'at-klosterneuburg'
const CENTER = { lat: '48.307735', lon: '16.326379', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/lower-austria'
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Klosterneuburg_-_Stift_%281%29.JPG?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:Klosterneuburg_-_Stift_%281%29.JPG',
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
    "title": "Klosterneuburg – opatství nad Dunajem | Europe Explorer",
    "description": "Objevte Klosterneuburg u Vídně: více než 900 let staré opatství, Verdunský oltář, arcivévodskou korunu i vinařskou tradici.",
    "kicker": "Více než 900 let historie nad Dunajem",
    "lead": "Jen kousek od Vídně se nad Dunajem rozkládá Klosterneuburg, město, jehož panorama i dějiny utváří monumentální augustiniánské opatství.",
    "support": "Prozkoumejte klášterní areál, historické centrum i dunajské okolí na mapě Europe Exploreru.",
    "cta": "Prozkoumat Klosterneuburg na mapě",
    "storyTitle": "Od římské pevnosti k rezidenci Babenberků",
    "factLabel": "Věděli jste?",
    "fact": "Verdunský oltář dokončený roku 1181 tvoří 51 emailových desek; po požáru kláštera v roce 1330 byly uspořádány do podoby křídlového oltáře.",
    "imageAlt": "Západní pohled na monumentální augustiniánské opatství Klosterneuburg v Dolním Rakousku.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Objevte další města a místa v okolí Klosterneuburgu i napříč Evropou.",
    "landmarksHeading": "Památky a místa v Klosterneuburgu",
    "landmarksIntro": "Objevte historické stavby a zajímavá místa města.",
    "distance": "přibližně",
    "tag": "V okolí i dál",
    "back": "Další místa v Dolním Rakousku",
    "story": "Klosterneuburg má v názvu klášter, jeho příběh však začal dávno před slavným opatstvím. Na vyvýšenině nad Dunajem stálo od poloviny 1. století římské pomocné ležení, jehož jméno neznáme. Nejstarší dochovaný písemný doklad pochází z roku 1108 a uvádí podobu Nivvenburc. Markrabě Leopold III. si zde kolem roku 1113 vybudoval rezidenci a 12. června 1114 položil základní kámen klášterního kostela. Roku 1133 povolal augustiniánské kanovníky a vzniklo duchovní i kulturní centrum Babenberské země. K nejcennějším pokladům patří Verdunský oltář, dokončený roku 1181. Po požáru roku 1330 bylo jeho 51 emailových desek přestavěno do podoby křídlového oltáře. Klášter uchovává také rakouskou arcivévodskou korunu z roku 1616 a provozuje vinařství se středověkými kořeny.",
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
    "title": "Klosterneuburg – Geschichte an der Donau | Europe Explorer",
    "description": "Entdecken Sie Klosterneuburg bei Wien: das über 900 Jahre alte Stift, den Verduner Altar, den Erzherzogshut und die Weintradition.",
    "kicker": "Mehr als 900 Jahre Geschichte an der Donau",
    "lead": "Nur wenige Kilometer von Wien entfernt prägt das monumentale Augustiner-Chorherrenstift das Stadtbild und die Geschichte Klosterneuburgs.",
    "support": "Entdecken Sie das Stift, die historische Altstadt und die Donauumgebung auf der Europe-Explorer-Karte.",
    "cta": "Klosterneuburg auf der Karte entdecken",
    "storyTitle": "Von der römischen Festung zur Babenbergerresidenz",
    "factLabel": "Schon gewusst?",
    "fact": "Der 1181 vollendete Verduner Altar besteht aus 51 Emailtafeln. Nach dem Brand von 1330 wurden sie zu einem Flügelaltar umgestaltet.",
    "imageAlt": "Westansicht des monumentalen Augustiner-Chorherrenstifts Klosterneuburg in Niederösterreich.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Entdecken Sie weitere Orte rund um Klosterneuburg und in ganz Europa.",
    "landmarksHeading": "Sehenswürdigkeiten in Klosterneuburg",
    "landmarksIntro": "Entdecken Sie historische Bauwerke und besondere Orte der Stadt.",
    "distance": "ca.",
    "tag": "In der Nähe und darüber hinaus",
    "back": "Weitere Orte in Niederösterreich",
    "story": "Die Stadt ist älter als ihre berühmte Abtei: Auf der Anhöhe über der Donau lag ab der Mitte des 1. Jahrhunderts ein römisches Hilfstruppenkastell, dessen Name unbekannt ist. 1108 erscheint der Ort erstmals schriftlich als Nivvenburc. Markgraf Leopold III. machte ihn um 1113 zu seiner Residenz und legte am 12. Juni 1114 den Grundstein der Stiftskirche. 1133 berief er Augustiner-Chorherren; Klosterneuburg wurde ein geistliches und kulturelles Zentrum des Babenbergerlandes. Der 1181 vollendete Verduner Altar zählt zu den bedeutendsten Kunstwerken des Mittelalters. Nach dem Brand von 1330 wurden seine 51 Emailtafeln zum Flügelaltar umgestaltet. Das Stift bewahrt auch den Erzherzogshut von 1616 und pflegt Weinbau mit mittelalterlicher Tradition.",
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
    "title": "Klosterneuburg – an abbey above the Danube | Europe Explorer",
    "description": "Explore Klosterneuburg near Vienna, home to a 900-year-old abbey, the Verdun Altar, the Austrian Archducal Hat and historic wine culture.",
    "kicker": "More than 900 years of history above the Danube",
    "lead": "Just beyond Vienna, Klosterneuburg rises above the Danube, its skyline and story shaped by a monumental Augustinian abbey.",
    "support": "Explore the abbey precinct, historic town centre and Danube surroundings on the Europe Explorer map.",
    "cta": "Explore Klosterneuburg on the map",
    "storyTitle": "From Roman fort to Babenberg residence",
    "factLabel": "Did you know?",
    "fact": "Completed in 1181, the Verdun Altar is made up of 51 enamel panels. After the abbey fire of 1330, they were rearranged as a winged altarpiece.",
    "imageAlt": "Western view of the monumental Augustinian abbey of Klosterneuburg in Lower Austria.",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "Discover more towns and places around Klosterneuburg and across Europe.",
    "landmarksHeading": "Landmarks and places in Klosterneuburg",
    "landmarksIntro": "Discover the town’s historic buildings and notable places.",
    "distance": "approx.",
    "tag": "Nearby and beyond",
    "back": "More places in Lower Austria",
    "story": "The town is older than its famous abbey. A Roman auxiliary fort stood on the rise above the Danube from the mid-first century AD, although its name is unknown. The settlement first appears in surviving written records in 1108 as Nivvenburc. Margrave Leopold III made it his residence around 1113 and laid the foundation stone of the abbey church on 12 June 1114. In 1133 he brought Augustinian canons here, shaping Klosterneuburg into a spiritual and cultural centre of the Babenberg lands. Completed in 1181, the Verdun Altar is one of the great works of medieval art. After a fire in 1330, its 51 enamel panels were transformed into a winged altarpiece. The abbey also preserves the Austrian Archducal Hat, donated in 1616, and maintains a winery with medieval roots.",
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
    "title": "Klosterneuburg – una abadía junto al Danubio | Europe Explorer",
    "description": "Descubre Klosterneuburg, cerca de Viena: su abadía de más de 900 años, el Altar de Verdún, la corona archiducal y su tradición vinícola.",
    "kicker": "Más de 900 años de historia junto al Danubio",
    "lead": "A pocos kilómetros de Viena, Klosterneuburg se alza sobre el Danubio, con un perfil y una historia marcados por su monumental abadía agustina.",
    "support": "Explora la abadía, el centro histórico y el entorno del Danubio en el mapa de Europe Explorer.",
    "cta": "Explorar Klosterneuburg en el mapa",
    "storyTitle": "De fortaleza romana a residencia de los Babenberg",
    "factLabel": "¿Sabías que…?",
    "fact": "Terminado en 1181, el Altar de Verdún reúne 51 placas esmaltadas. Tras el incendio de 1330 fueron reorganizadas como retablo alado.",
    "imageAlt": "Vista occidental de la monumental abadía agustina de Klosterneuburg, en Baja Austria.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Descubre otras localidades cerca de Klosterneuburg y en toda Europa.",
    "landmarksHeading": "Monumentos y lugares de Klosterneuburg",
    "landmarksIntro": "Descubre los edificios históricos y lugares destacados de la ciudad.",
    "distance": "aprox.",
    "tag": "Cerca y más allá",
    "back": "Más lugares de Baja Austria",
    "story": "La ciudad es más antigua que su famosa abadía. En la elevación sobre el Danubio hubo un fuerte auxiliar romano desde mediados del siglo I, aunque se desconoce su nombre. La referencia escrita más antigua conservada data de 1108 y menciona el lugar como Nivvenburc. El margrave Leopoldo III estableció aquí su residencia hacia 1113 y colocó la primera piedra de la iglesia abacial el 12 de junio de 1114. En 1133 llamó a los canónigos agustinos y convirtió Klosterneuburg en un centro espiritual y cultural de los Babenberg. Terminado en 1181, el Altar de Verdún es una obra maestra del arte medieval. Tras el incendio de 1330, sus 51 placas esmaltadas se transformaron en un retablo alado. La abadía conserva también la corona archiducal austríaca de 1616 y mantiene una bodega de raíces medievales.",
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
    "title": "Klosterneuburg – une abbaye au-dessus du Danube | Europe Explorer",
    "description": "Découvrez Klosterneuburg près de Vienne : son abbaye de plus de 900 ans, l’autel de Verdun, la couronne archiducale et la tradition viticole.",
    "kicker": "Plus de 900 ans d’histoire au bord du Danube",
    "lead": "Aux portes de Vienne, Klosterneuburg domine le Danube et doit son profil comme son histoire à son imposante abbaye augustinienne.",
    "support": "Explorez l’abbaye, le centre historique et les rives du Danube sur la carte Europe Explorer.",
    "cta": "Explorer Klosterneuburg sur la carte",
    "storyTitle": "Du fort romain à la résidence des Babenberg",
    "factLabel": "Le saviez-vous ?",
    "fact": "Achevé en 1181, l’autel de Verdun compte 51 plaques émaillées. Après l’incendie de 1330, elles furent réunies en retable à ailes.",
    "imageAlt": "Vue occidentale de l’imposante abbaye des chanoines augustins de Klosterneuburg, en Basse-Autriche.",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Découvrez d’autres villes autour de Klosterneuburg et partout en Europe.",
    "landmarksHeading": "Monuments et lieux à Klosterneuburg",
    "landmarksIntro": "Découvrez les bâtiments historiques et les lieux remarquables de la ville.",
    "distance": "env.",
    "tag": "À proximité et au-delà",
    "back": "Autres lieux en Basse-Autriche",
    "story": "La ville précède sa célèbre abbaye. Un fort auxiliaire romain occupait le plateau au-dessus du Danube dès le milieu du Ier siècle, bien que son nom soit inconnu. La plus ancienne mention écrite date de 1108 et désigne le lieu sous le nom de Nivvenburc. Le margrave Léopold III y établit sa résidence vers 1113 et posa la première pierre de l’église abbatiale le 12 juin 1114. En 1133, il fit venir les chanoines augustins, faisant de Klosterneuburg un centre spirituel et culturel des Babenberg. Achevé en 1181, l’autel de Verdun compte parmi les grands chefs-d’œuvre de l’art médiéval. Après l’incendie de 1330, ses 51 plaques émaillées furent transformées en retable à ailes. L’abbaye conserve aussi la couronne archiducale autrichienne de 1616 et perpétue une tradition viticole médiévale.",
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
    "title": "Klosterneuburg – l’abbazia sul Danubio | Europe Explorer",
    "description": "Scopri Klosterneuburg vicino a Vienna: l’abbazia di oltre 900 anni, l’Altare di Verdun, la corona arciducale e la tradizione vinicola.",
    "kicker": "Oltre 900 anni di storia sul Danubio",
    "lead": "Poco fuori Vienna, Klosterneuburg domina il Danubio con un profilo e una storia segnati dalla monumentale abbazia agostiniana.",
    "support": "Esplora l’abbazia, il centro storico e i dintorni del Danubio sulla mappa di Europe Explorer.",
    "cta": "Esplora Klosterneuburg sulla mappa",
    "storyTitle": "Dal forte romano alla residenza dei Babenberg",
    "factLabel": "Lo sapevi?",
    "fact": "Completato nel 1181, l’Altare di Verdun comprende 51 placche smaltate. Dopo l’incendio del 1330 furono ricomposte in una pala d’altare.",
    "imageAlt": "Veduta occidentale della monumentale abbazia agostiniana di Klosterneuburg, in Bassa Austria.",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Scopri altre località nei dintorni di Klosterneuburg e in tutta Europa.",
    "landmarksHeading": "Monumenti e luoghi di Klosterneuburg",
    "landmarksIntro": "Scopri gli edifici storici e i luoghi più interessanti della città.",
    "distance": "circa",
    "tag": "Vicino e oltre",
    "back": "Altri luoghi in Bassa Austria",
    "story": "La città è più antica della sua celebre abbazia. Sull’altura sopra il Danubio sorgeva dalla metà del I secolo un forte ausiliario romano, il cui nome resta sconosciuto. La prima testimonianza scritta conservata risale al 1108 e cita il luogo come Nivvenburc. Il margravio Leopoldo III vi stabilì la propria residenza intorno al 1113 e il 12 giugno 1114 pose la prima pietra della chiesa abbaziale. Nel 1133 chiamò i canonici agostiniani, facendo di Klosterneuburg un centro spirituale e culturale dei Babenberg. Completato nel 1181, l’Altare di Verdun è un capolavoro dell’arte medievale. Dopo l’incendio del 1330, le sue 51 placche smaltate furono trasformate in pala d’altare. L’abbazia custodisce anche la corona arciducale austriaca del 1616 e mantiene una tradizione vinicola medievale.",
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
    "title": "Klosterneuburg – de abdij aan de Donau | Europe Explorer",
    "description": "Ontdek Klosterneuburg bij Wenen: de meer dan 900 jaar oude abdij, het Verdun-altaar, de Oostenrijkse aartshertogelijke kroon en wijntraditie.",
    "kicker": "Meer dan 900 jaar geschiedenis aan de Donau",
    "lead": "Vlak bij Wenen ligt Klosterneuburg boven de Donau; de monumentale augustijner abdij bepaalt er het stadsbeeld en de geschiedenis.",
    "support": "Verken de abdij, het historische centrum en de omgeving van de Donau op de kaart van Europe Explorer.",
    "cta": "Ontdek Klosterneuburg op de kaart",
    "storyTitle": "Van Romeins fort tot residentie van de Babenbergers",
    "factLabel": "Wist je dat?",
    "fact": "Het Verdun-altaar werd voltooid in 1181 en bestaat uit 51 emailpanelen. Na de brand van 1330 werden ze samengevoegd tot een vleugelaltaar.",
    "imageAlt": "Westaanzicht van de monumentale augustijner abdij van Klosterneuburg in Neder-Oostenrijk.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "Ontdek meer plaatsen rond Klosterneuburg en in heel Europa.",
    "landmarksHeading": "Bezienswaardigheden in Klosterneuburg",
    "landmarksIntro": "Ontdek historische gebouwen en bijzondere plekken in de stad.",
    "distance": "ca.",
    "tag": "Dichtbij en verder weg",
    "back": "Meer plaatsen in Neder-Oostenrijk",
    "story": "De stad is ouder dan haar beroemde abdij. Op de hoogte boven de Donau lag vanaf het midden van de eerste eeuw een Romeins hulptroepenfort, waarvan de naam onbekend is. De oudste schriftelijke vermelding dateert uit 1108 en noemt de plaats Nivvenburc. Markgraaf Leopold III vestigde hier rond 1113 zijn residentie en legde op 12 juni 1114 de eerste steen van de abdijkerk. In 1133 haalde hij augustijner koorheren naar Klosterneuburg en maakte hij het tot een geestelijk en cultureel centrum van het Babenbergse land. Het Verdun-altaar, voltooid in 1181, geldt als een meesterwerk van middeleeuwse kunst. Na de brand van 1330 werden de 51 emailpanelen omgevormd tot een vleugelaltaar. De abdij bewaart ook de Oostenrijkse aartshertogelijke kroon uit 1616 en zet een middeleeuwse wijntraditie voort.",
    "typeLabels": {
      "city": "Stad",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurgebied",
      "historic_area": "Historisch gebied",
      "museum": "Museum",
      "other": "Plaats om te ontdekken"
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Klosterneuburg</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Klosterneuburg', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 48.307735, longitude: 16.326379 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Klosterneuburg', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Klosterneuburg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4960" height="2920" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
