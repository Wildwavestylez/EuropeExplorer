import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/flavia-solva'
const DESTINATION_ID = 'at-flavia-solva'
const CENTER = { lat: '46.76915', lon: '15.56931', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Flavia Solva archaeological destination: seven localized SSR variants and map deep link.
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Flavia_Solva_%281%29.JPG/960px-Flavia_Solva_%281%29.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Flavia_Solva_(1).JPG',
  author: 'Norbert Radtke (Dramburg)',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const REGION_PATH = '/places/austria/steiermark'
const COUNTRY_PATH = '/places/austria'

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "region": "Štýrsko",
    "country": "Rakousko",
    "title": "Flavia Solva – římské město u Wagna | Europe Explorer",
    "description": "Objevte Flavia Solva u Wagna: římské municipium v Noriku, pravoúhlý půdorys ulic, amfiteátr a archeologické dědictví jižního Štýrska.",
    "kicker": "Římské město v jižním Štýrsku",
    "lead": "Flavia Solva připomíná římské město provincie Noricum: pravidelné ulice, domy, dílny a amfiteátr u dnešního Wagna.",
    "support": "Na mapě Europe Exploreru prozkoumáte archeologickou lokalitu Flavia Solva a její okolí.",
    "cta": "Prozkoumat Flavia Solva na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Flavia Solva získala městská práva kolem roku 70 n. l. za císaře Vespasiana.",
    "imageAlt": "Základy římského domu v archeologické lokalitě Flavia Solva u Wagna.",
    "back": "Zpět na průvodce Horním Rakouskem",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Římské město v jižním Štýrsku",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Poznejte další místa v okolí i napříč Evropou.",
    "landmarksHeading": "Památky a místa Flavia Solva",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "story": "Flavia Solva leží u dnešního Wagna v jižním Štýrsku, mezi řekami Mur a Sulm. Kolem roku 70 n. l. získala za císaře Vespasiana municipální práva a stala se významným centrem římské provincie Noricum. Město mělo plánovaný půdorys: rovné ulice se protínaly v pravém úhlu a vymezovaly pravidelné bloky domů, dílen i veřejných prostor. Archeologové odkryli obytné části, hrobová pole a četné doklady každodenního života. Nálezy ukazují spojení místních keltských tradic s římskou kulturou a obchodem. V terénu je patrný také amfiteátr s dřevěnými řadami hlediště, jehož počátky se kladou do první poloviny 2. století. Dnešní lokalita přibližuje někdejší rozsah města a více než století výzkumu. Expozice pod širým nebem vypráví o dávném životě. Europe Explorer brengt dit erfgoed samen met de omgeving op één interactieve kaart.",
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
    "region": "Steiermark",
    "country": "Österreich",
    "title": "Flavia Solva – Römerstadt bei Wagna | Europe Explorer",
    "description": "Entdecken Sie Flavia Solva bei Wagna: römisches Municipium in Noricum, rechtwinkliges Straßennetz, Amphitheater und archäologisches Erbe der Südsteiermark.",
    "kicker": "Römische Stadt in der Südsteiermark",
    "lead": "Flavia Solva erzählt von einer Römerstadt in Noricum – mit regelmäßigem Straßennetz, Häusern, Werkstätten und Amphitheater nahe Wagna.",
    "support": "Auf der Europe-Explorer-Karte erkunden Sie die archäologische Stätte Flavia Solva und ihre Umgebung.",
    "cta": "Flavia Solva auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Flavia Solva erhielt um 70 n. Chr. unter Kaiser Vespasian das Stadtrecht.",
    "imageAlt": "Fundamente eines römischen Hauses in der archäologischen Stätte Flavia Solva bei Wagna.",
    "back": "Zurück zum Oberösterreich-Guide",
    "distance": "etwa",
    "tag": "KARTENENTDECKUNG",
    "storyTitle": "Römische Stadt in der Südsteiermark",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Entdecken Sie weitere Orte in der Umgebung und in Europa.",
    "landmarksHeading": "Sehenswürdigkeiten in Flavia Solva",
    "landmarksIntro": "Eigene Führer zu den bedeutenden Orten der Stadt werden nach und nach ergänzt.",
    "story": "Flavia Solva liegt beim heutigen Wagna in der Südsteiermark, zwischen Mur und Sulm. Um 70 n. Chr. erhielt die Stadt unter Kaiser Vespasian das Muniziprecht und wurde zu einem bedeutenden Zentrum der römischen Provinz Noricum. Ihr geplanter Stadtgrundriss bestand aus geraden Straßen, die sich rechtwinklig kreuzten und regelmäßige Blöcke mit Wohnhäusern, Werkstätten und öffentlichen Räumen bildeten. Archäologische Forschungen erschlossen Wohnbereiche, Gräberfelder und Spuren des Alltags. Die Funde zeigen das Zusammenspiel keltischer Traditionen und römischer Kultur sowie die Bedeutung von Handel und Handwerk. Im Gelände ist auch das Amphitheater erkennbar, dessen hölzerne Zuschauerreihen auf die erste Hälfte des 2. Jahrhunderts weisen. Die heutige Stätte vermittelt die einstige Ausdehnung und mehr als ein Jahrhundert Forschung. Die Freiluftpräsentation erzählt vom Leben der einstigen Bewohner. Die Freiluftpräsentation verbindet Forschung mit einem anschaulichen Blick auf die antike Stadt.",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturort",
      "historic_area": "Historisches Gebiet",
      "museum": "Museum",
      "other": "Entdeckungsort"
    }
  },
  "en": {
    "locale": "en_AT",
    "region": "Styria",
    "country": "Austria",
    "title": "Flavia Solva – Roman city near Wagna | Europe Explorer",
    "description": "Explore Flavia Solva near Wagna: a Roman municipium in Noricum, its grid of streets, amphitheatre and archaeological heritage in southern Styria.",
    "kicker": "A Roman town in southern Styria",
    "lead": "Flavia Solva evokes a Roman town in Noricum, with planned streets, homes, workshops and an amphitheatre near modern Wagna.",
    "support": "Explore the Flavia Solva archaeological site and its surroundings on the Europe Explorer map.",
    "cta": "Explore Flavia Solva on the map",
    "factLabel": "Did you know?",
    "fact": "Flavia Solva received municipal rights around AD 70 under Emperor Vespasian.",
    "imageAlt": "Foundation walls of a Roman house at the Flavia Solva archaeological site near Wagna.",
    "back": "Back to the Upper Austria guide",
    "distance": "about",
    "tag": "MAP DISCOVERY",
    "storyTitle": "A Roman town in southern Styria",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "Discover more places nearby and across Europe.",
    "landmarksHeading": "Landmarks and places in Flavia Solva",
    "landmarksIntro": "Dedicated guides to the town’s major places will be added over time.",
    "story": "Flavia Solva lies near present-day Wagna in southern Styria, between the Mur and Sulm rivers. Around AD 70, under Emperor Vespasian, it received municipal rights and became an important centre of the Roman province of Noricum. Its planned town layout used straight streets crossing at right angles to form regular blocks of homes, workshops and public spaces. Archaeological research uncovered residential areas, cemeteries and details of everyday life. Finds reveal how local Celtic traditions blended with Roman culture and how trade and crafts connected the town to the wider Alpine region. The amphitheatre is also visible in the terrain; its wooden seating is associated with the first half of the second century. Today the archaeological site helps visitors understand the town’s former extent and more than a century of research. The outdoor display shares the story of its former residents. The site links archaeological evidence with a clear picture of ancient urban life.",
    "typeLabels": {
      "city": "City",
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
    "region": "Estiria",
    "country": "Austria",
    "title": "Flavia Solva – ciudad romana cerca de Wagna | Europe Explorer",
    "description": "Descubre Flavia Solva cerca de Wagna: municipio romano de Nórico, calles en cuadrícula, anfiteatro y patrimonio arqueológico del sur de Estiria.",
    "kicker": "Una ciudad romana en el sur de Estiria",
    "lead": "Flavia Solva evoca una ciudad romana de Nórico, con calles planificadas, viviendas, talleres y anfiteatro junto a Wagna.",
    "support": "Explora el yacimiento arqueológico de Flavia Solva y sus alrededores en el mapa de Europe Explorer.",
    "cta": "Explorar Flavia Solva en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "Flavia Solva recibió derechos municipales hacia el año 70 d. C. bajo Vespasiano.",
    "imageAlt": "Cimientos de una casa romana en el yacimiento arqueológico de Flavia Solva, cerca de Wagna.",
    "back": "Volver a la guía de Alta Austria",
    "distance": "aprox.",
    "tag": "DESCUBRIR EL MAPA",
    "storyTitle": "Una ciudad romana en el sur de Estiria",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Descubre otros lugares cercanos y de toda Europa.",
    "landmarksHeading": "Monumentos y lugares de Flavia Solva",
    "landmarksIntro": "Añadiremos progresivamente guías propias de los principales lugares de la localidad.",
    "story": "Flavia Solva se encuentra junto a la actual Wagna, en el sur de Estiria, entre los ríos Mur y Sulm. Hacia el año 70 d. C., bajo el emperador Vespasiano, recibió derechos municipales y se convirtió en un centro importante de la provincia romana de Nórico. Su trazado planificado se organizaba mediante calles rectas que se cruzaban en ángulo recto y formaban manzanas regulares con viviendas, talleres y espacios públicos. Las investigaciones arqueológicas descubrieron barrios residenciales, cementerios y testimonios de la vida cotidiana. Los hallazgos muestran la mezcla de tradiciones celtas locales y cultura romana, además del papel del comercio y la artesanía. También se distingue el anfiteatro, con gradas de madera y un origen situado en la primera mitad del siglo II. El yacimiento actual permite comprender su antigua extensión y más de un siglo de investigación. La exposición al aire libre cuenta la vida de sus antiguos habitantes. La visita relaciona los restos con una visión clara de la vida urbana romana.",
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
    "region": "Styrie",
    "country": "Autriche",
    "title": "Flavia Solva – cité romaine près de Wagna | Europe Explorer",
    "description": "Découvrez Flavia Solva près de Wagna : municipe romain du Norique, rues orthogonales, amphithéâtre et patrimoine archéologique de la Styrie méridionale.",
    "kicker": "Une cité romaine en Styrie méridionale",
    "lead": "Flavia Solva évoque une cité romaine du Norique, avec rues régulières, maisons, ateliers et amphithéâtre près de Wagna.",
    "support": "Explorez le site archéologique de Flavia Solva et ses environs sur la carte Europe Explorer.",
    "cta": "Explorer Flavia Solva sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Flavia Solva reçut le droit municipal vers 70 apr. J.-C. sous Vespasien.",
    "imageAlt": "Fondations d’une maison romaine sur le site archéologique de Flavia Solva près de Wagna.",
    "back": "Retour au guide de Haute-Autriche",
    "distance": "environ",
    "tag": "DÉCOUVERTE CARTOGRAPHIQUE",
    "storyTitle": "Une cité romaine en Styrie méridionale",
    "relatedHeading": "Poursuivez votre découverte de l’Europe",
    "relatedIntro": "Découvrez d’autres lieux proches et partout en Europe.",
    "landmarksHeading": "Monuments et lieux de Flavia Solva",
    "landmarksIntro": "Des guides dédiés aux principaux lieux de la commune seront ajoutés progressivement.",
    "story": "Flavia Solva se trouve près de Wagna, dans le sud de la Styrie, entre les rivières Mur et Sulm. Vers 70 apr. J.-C., sous l’empereur Vespasien, la cité obtint le statut de municipe et devint un centre important de la province romaine de Norique. Son plan régulier reposait sur des rues droites se croisant à angle droit et formant des îlots de maisons, d’ateliers et d’espaces publics. Les recherches archéologiques ont révélé des quartiers d’habitation, des nécropoles et des traces de la vie quotidienne. Les découvertes témoignent du mélange des traditions celtiques locales et de la culture romaine, ainsi que du rôle des échanges et des métiers. L’amphithéâtre reste perceptible ; ses gradins en bois sont associés à la première moitié du IIe siècle. Le site permet de comprendre l’ancienne étendue de la cité et plus d’un siècle de recherches. La présentation en plein air raconte la vie de ses anciens habitants. La visite relie les vestiges à une lecture concrète de la vie urbaine romaine.",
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
    "region": "Stiria",
    "country": "Austria",
    "title": "Flavia Solva – città romana presso Wagna | Europe Explorer",
    "description": "Scopri Flavia Solva presso Wagna: municipium romano del Norico, strade ortogonali, anfiteatro e patrimonio archeologico della Stiria meridionale.",
    "kicker": "Una città romana nella Stiria meridionale",
    "lead": "Flavia Solva racconta una città romana del Norico, con strade regolari, case, laboratori e anfiteatro vicino a Wagna.",
    "support": "Esplora il sito archeologico di Flavia Solva e i dintorni sulla mappa Europe Explorer.",
    "cta": "Esplora Flavia Solva sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Flavia Solva ottenne i diritti municipali intorno al 70 d.C. sotto Vespasiano.",
    "imageAlt": "Fondamenta di una casa romana nel sito archeologico di Flavia Solva presso Wagna.",
    "back": "Torna alla guida dell’Alta Austria",
    "distance": "circa",
    "tag": "SCOPRI LA MAPPA",
    "storyTitle": "Una città romana nella Stiria meridionale",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Scopri altri luoghi vicini e in tutta Europa.",
    "landmarksHeading": "Monumenti e luoghi di Flavia Solva",
    "landmarksIntro": "Aggiungeremo gradualmente guide dedicate ai luoghi più importanti della località.",
    "story": "Flavia Solva sorge presso l’attuale Wagna, nella Stiria meridionale, tra i fiumi Mur e Sulm. Intorno al 70 d.C., sotto l’imperatore Vespasiano, ottenne i diritti municipali e divenne un centro importante della provincia romana del Norico. La struttura urbana pianificata era composta da strade rettilinee che si incrociavano ad angolo retto formando isolati con abitazioni, laboratori e spazi pubblici. Le ricerche archeologiche hanno portato alla luce aree residenziali, necropoli e tracce della vita quotidiana. I reperti mostrano l’incontro tra tradizioni celtiche locali e cultura romana, oltre al ruolo di commerci e artigianato. Nel terreno si riconosce l’anfiteatro, con gradinate in legno, la cui costruzione viene collocata nella prima metà del II secolo. Il sito aiuta a comprendere l’antica estensione della città e oltre un secolo di ricerche. L’esposizione all’aperto racconta la vita degli antichi abitanti. Il percorso collega i resti a una visione concreta della vita urbana romana.",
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
    "region": "Stiermarken",
    "country": "Oostenrijk",
    "title": "Flavia Solva – Romeinse stad bij Wagna | Europe Explorer",
    "description": "Ontdek Flavia Solva bij Wagna: een Romeins municipium in Noricum, een recht stratenplan, amfitheater en archeologisch erfgoed in Zuid-Stiermarken.",
    "kicker": "Een Romeinse stad in Zuid-Stiermarken",
    "lead": "Flavia Solva laat een Romeinse stad in Noricum zien, met geplande straten, huizen, werkplaatsen en een amfitheater bij Wagna.",
    "support": "Verken de archeologische site Flavia Solva en de omgeving op de Europe Explorer-kaart.",
    "cta": "Flavia Solva op de kaart ontdekken",
    "factLabel": "Wist je dat?",
    "fact": "Flavia Solva kreeg rond 70 na Chr. stadsrechten onder keizer Vespasianus.",
    "imageAlt": "Fundamenten van een Romeins huis op de archeologische site Flavia Solva bij Wagna.",
    "back": "Terug naar de gids voor Opper-Oostenrijk",
    "distance": "ongeveer",
    "tag": "KAARTONTDEKKING",
    "storyTitle": "Een Romeinse stad in Zuid-Stiermarken",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "Ontdek meer plaatsen in de buurt en door heel Europa.",
    "landmarksHeading": "Bezienswaardigheden in Flavia Solva",
    "landmarksIntro": "Speciale gidsen over de belangrijkste plekken van de plaats worden geleidelijk toegevoegd.",
    "story": "Flavia Solva ligt bij het huidige Wagna in Zuid-Stiermarken, tussen de rivieren Mur en Sulm. Rond 70 na Chr. kreeg de nederzetting onder keizer Vespasianus stadsrechten en werd zij een belangrijk centrum in de Romeinse provincie Noricum. Het geplande stratenplan bestond uit rechte wegen die elkaar haaks kruisten en regelmatige blokken met huizen, werkplaatsen en openbare ruimten vormden. Archeologisch onderzoek bracht woonwijken, begraafplaatsen en sporen van het dagelijks leven aan het licht. De vondsten tonen hoe lokale Keltische tradities samengingen met de Romeinse cultuur en hoe handel en ambacht de stad met de Alpenregio verbonden. Ook het amfitheater is herkenbaar; de houten zitplaatsen wijzen op een bouwtijd in de eerste helft van de tweede eeuw. De huidige site maakt de vroegere omvang zichtbaar en vertelt over ruim een eeuw onderzoek. De openluchtpresentatie vertelt over het leven van vroegere bewoners. De site verbindt archeologische sporen met een helder beeld van het Romeinse stadsleven.",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Flavia Solva</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Flavia Solva', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 46.768972, longitude: 15.568722 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Flavia Solva', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Flavia Solva</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="679" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
