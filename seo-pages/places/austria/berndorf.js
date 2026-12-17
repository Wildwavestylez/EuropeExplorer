import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/berndorf'
const DESTINATION_ID = 'at-berndorf'
const CENTER = { lat: '47.94534', lon: '16.10981', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Berndorf city landing page: seven localized SSR variants and map deep link.
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/f/f9/Berndorf_-_Stadttheater_%28b%29.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Berndorf_-_Stadttheater_(b).JPG',
  author: 'C.Stadler/Bwag',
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
    "title": "Berndorf – město Kruppů, historického divadla a neobyčejných školních tříd | Europe Explorer",
    "description": "Poznejte Berndorf v údolí Triestingu: město průmyslového dědictví, divadla Fellner & Helmer, unikátních Stilklassen a lesních cest na Guglzipf.",
    "kicker": "Město, které vyrostlo kolem průmyslu a architektury",
    "lead": "V údolí Triestingu zanechala rodina Kruppů mimořádnou stopu: od dělnických čtvrtí a škol až po divadlo a dvanáct učeben v historických slozích.",
    "support": "Na mapě Europe Exploreru objevte historické jádro, Kruppovo dědictví i zelené svahy Guglzipfu.",
    "cta": "Prozkoumat Berndorf na mapě",
    "storyTitle": "Kruppovo město v údolí Triestingu",
    "factLabel": "Věděli jste?",
    "fact": "Berndorfské Stilklassen tvoří dvanáct učeben, z nichž každá je zařízena v jiném historickém stylu.",
    "imageAlt": "Průčelí historického městského divadla v Berndorfu s červenou střechou a zahradou",
    "back": "Zpět na Dolní Rakousko",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Berndorfu",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Berndorfu zatím připravujeme.",
    "story": "Berndorf se v údolí Triestingu proměnilo z malé venkovské osady v pozoruhodné průmyslové město. Jméno Perindorf se objevuje už roku 1133, skutečný zlom však přišel v 19. století, kdy se zde rozvíjela kovovýroba a roku 1843 vznikla továrna na kovové zboží. Podnik spojený s rodinami Schoellerů a Kruppů se pod vedením Arthura Kruppa rozrostl ve světově známou firmu a proměnil také podobu města. Vznikaly dělnické čtvrti, školy, kostely i divadlo; architekt Ludwig Baumann vtiskl Berndorfu osobitý městský charakter. Zvláštností jsou Stilklassen – dvanáct školních tříd zařízených v různých historických slozích. Příběh průmyslu dnes připomíná muzeum Krupp a okolní lesy s vyhlídkami na Guglzipfu ukazují, že Berndorf není jen industriální památkou, ale také příjemným výletním cílem.",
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
    "region": "Niederösterreich",
    "country": "Österreich",
    "title": "Berndorf – Krupp-Stadt mit historischem Theater und Stilklassen | Europe Explorer",
    "description": "Entdecken Sie Berndorf im Triestingtal: Industriegeschichte, das Stadttheater von Fellner & Helmer, die einzigartigen Stilklassen und den Guglzipf.",
    "kicker": "Eine Stadt geprägt von Industrie und Architektur",
    "lead": "Im Triestingtal hinterließ die Familie Krupp deutliche Spuren – von Arbeitersiedlungen und Schulen bis zum Theater und zwölf historischen Stilklassen.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, das Krupp-Erbe und die grünen Hänge des Guglzipf.",
    "cta": "Berndorf auf der Karte entdecken",
    "storyTitle": "Die Krupp-Stadt im Triestingtal",
    "factLabel": "Schon gewusst?",
    "fact": "Die Berndorfer Stilklassen umfassen zwölf Unterrichtsräume, die jeweils in einem anderen historischen Stil gestaltet sind.",
    "imageAlt": "Historische Fassade des Stadttheaters Berndorf mit rotem Dach und Gartenanlage",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten in Berndorf",
    "landmarksIntro": "Eigene Führer zu wichtigen Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigene Seiten zu den Sehenswürdigkeiten von Berndorf sind in Vorbereitung.",
    "story": "Berndorf im Tal der Triesting wurde von einer ländlichen Siedlung zu einer Industriestadt. Der Name Perindorf ist 1133 belegt; den Wandel brachte das 19. Jahrhundert, als die Metallverarbeitung wuchs und 1843 eine Metallwarenfabrik entstand. Das mit den Familien Schoeller und Krupp verbundene Unternehmen wurde unter Arthur Krupp international bekannt. Es entstanden Arbeitersiedlungen, Schulen, Kirchen und ein Theater. Architekt Ludwig Baumann gab Berndorf ein eigenes Gesicht. Besonders bemerkenswert sind die Stilklassen: zwölf Unterrichtsräume, jeder in einem anderen historischen Stil gestaltet. Das krupp stadt museum erzählt von der Industriegeschichte. Am Hausberg Guglzipf führen Wege durch Föhrenwälder zu Aussichtspunkten. Berndorf verbindet Industriekultur, Architektur und Natur.",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturort",
      "historic_area": "Historischer Ort",
      "museum": "Museum",
      "other": "Entdeckungsort"
    }
  },
  "en": {
    "locale": "en_AT",
    "region": "Lower Austria",
    "country": "Austria",
    "title": "Berndorf – Krupp industrial heritage, historic theatre and unique schoolrooms | Europe Explorer",
    "description": "Explore Berndorf in the Triesting Valley: its industrial heritage, Fellner & Helmer theatre, remarkable historic schoolrooms and Guglzipf woodland.",
    "kicker": "A town shaped by industry and architecture",
    "lead": "The Krupp family left a remarkable mark on the Triesting Valley town, from workers’ housing and schools to a theatre and twelve historic-style classrooms.",
    "support": "Explore Berndorf’s historic centre, Krupp heritage and the green slopes of Guglzipf on the Europe Explorer map.",
    "cta": "Explore Berndorf on the map",
    "storyTitle": "The Krupp town in the Triesting Valley",
    "factLabel": "Did you know?",
    "fact": "Berndorf’s Stilklassen comprise twelve schoolrooms, each furnished in a different historical style.",
    "imageAlt": "Historic facade of Berndorf town theatre with red roof and garden",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Berndorf",
    "landmarksIntro": "Dedicated guides to the town’s notable places will be added over time.",
    "emptyLandmarks": "Dedicated landmark pages for Berndorf are being prepared.",
    "story": "Berndorf in the Triesting Valley grew from a rural settlement into an industrial town. The name Perindorf appears in records in 1133; its transformation came in the nineteenth century, when metalworking expanded and a metalware factory was founded in 1843. Linked with the Schoeller and Krupp families, the enterprise became known internationally under Arthur Krupp. Workers’ neighbourhoods, schools, churches and a theatre followed. Architect Ludwig Baumann gave Berndorf a distinctive character. Its most unusual feature is the Stilklassen: twelve schoolrooms, each decorated in a different historical style. The krupp stadt museum explores the industrial past. Nearby, paths climb the wooded Guglzipf to viewpoints across the valley. Berndorf brings heritage, architecture and nature together.",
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
    "region": "Baja Austria",
    "country": "Austria",
    "title": "Berndorf – legado industrial de los Krupp, teatro histórico y aulas singulares | Europe Explorer",
    "description": "Descubre Berndorf, en el valle del Triesting: su patrimonio industrial, el teatro de Fellner y Helmer, las aulas históricas y los bosques de Guglzipf.",
    "kicker": "Una ciudad marcada por la industria y la arquitectura",
    "lead": "La familia Krupp dejó una huella extraordinaria en Berndorf: barrios obreros, escuelas, un teatro y doce aulas decoradas en estilos históricos.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, el legado Krupp y las laderas verdes de Guglzipf.",
    "cta": "Explorar Berndorf en el mapa",
    "storyTitle": "La ciudad Krupp en el valle del Triesting",
    "factLabel": "¿Sabías que…?",
    "fact": "Las Stilklassen de Berndorf reúnen doce aulas, cada una amueblada en un estilo histórico diferente.",
    "imageAlt": "Fachada histórica del teatro municipal de Berndorf con tejado rojo y jardín",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Berndorf",
    "landmarksIntro": "Añadiremos progresivamente guías independientes de los lugares más destacados.",
    "emptyLandmarks": "Estamos preparando páginas independientes sobre los monumentos de Berndorf.",
    "story": "Berndorf, en el valle del río Triesting, pasó de ser un núcleo rural a una ciudad industrial. El nombre Perindorf aparece en documentos de 1133; la transformación llegó en el siglo XIX, cuando creció la metalurgia y en 1843 se fundó una fábrica de artículos metálicos. Vinculada a las familias Schoeller y Krupp, la empresa alcanzó fama internacional bajo Arthur Krupp. Surgieron barrios obreros, escuelas, iglesias y un teatro. El arquitecto Ludwig Baumann dio a Berndorf una identidad urbana propia. Destacan las Stilklassen: doce aulas decoradas cada una en un estilo histórico diferente. El krupp stadt museum recuerda el pasado industrial. Los senderos del cercano Guglzipf atraviesan pinares y conducen a miradores sobre el valle. Berndorf combina industria, arquitectura y naturaleza.",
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
    "region": "Basse-Autriche",
    "country": "Autriche",
    "title": "Berndorf – héritage industriel des Krupp, théâtre historique et classes uniques | Europe Explorer",
    "description": "Découvrez Berndorf, dans la vallée de la Triesting : patrimoine industriel, théâtre historique, salles de classe décorées et sentiers du Guglzipf.",
    "kicker": "Une ville façonnée par l’industrie et l’architecture",
    "lead": "La famille Krupp a profondément marqué Berndorf : cités ouvrières, écoles, théâtre et douze salles de classe aux styles historiques.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, l’héritage Krupp et les pentes verdoyantes du Guglzipf.",
    "cta": "Explorer Berndorf sur la carte",
    "storyTitle": "La ville Krupp dans la vallée de la Triesting",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les Stilklassen de Berndorf comptent douze salles de classe, chacune aménagée dans un style historique différent.",
    "imageAlt": "Façade historique du théâtre municipal de Berndorf, toit rouge et jardin",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Berndorf",
    "landmarksIntro": "Des guides dédiés aux lieux remarquables de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments de Berndorf sont en préparation.",
    "story": "Berndorf, dans la vallée de la Triesting, est passée d’un village rural à une ville industrielle. Le nom Perindorf est attesté en 1133 ; la transformation survient au XIXe siècle, avec l’essor du travail des métaux et la création d’une manufacture en 1843. Liée aux familles Schoeller et Krupp, l’entreprise devient célèbre sous Arthur Krupp. Des quartiers ouvriers, des écoles, des églises et un théâtre sont construits. L’architecte Ludwig Baumann donne à Berndorf une identité singulière. Les Stilklassen sont remarquables : douze salles de classe, chacune aménagée dans un style historique différent. Le krupp stadt museum raconte cette histoire. Les sentiers du Guglzipf traversent les pinèdes et offrent des vues sur la vallée. Berndorf réunit industrie, architecture et nature.",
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
    "region": "Bassa Austria",
    "country": "Austria",
    "title": "Berndorf – eredità industriale dei Krupp, teatro storico e aule uniche | Europe Explorer",
    "description": "Scopri Berndorf nella valle della Triesting: patrimonio industriale, teatro storico, aule in stili d’epoca e sentieri del Guglzipf.",
    "kicker": "Una città plasmata dall’industria e dall’architettura",
    "lead": "La famiglia Krupp ha lasciato un segno profondo a Berndorf: quartieri operai, scuole, un teatro e dodici aule arredate in stili storici.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, l’eredità Krupp e i pendii verdi del Guglzipf.",
    "cta": "Esplora Berndorf sulla mappa",
    "storyTitle": "La città Krupp nella valle della Triesting",
    "factLabel": "Lo sapevi?",
    "fact": "Le Stilklassen di Berndorf comprendono dodici aule, ciascuna allestita in un diverso stile storico.",
    "imageAlt": "Facciata storica del teatro comunale di Berndorf con tetto rosso e giardino",
    "back": "Torna alla Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DELLE SCOPERTE",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Berndorf",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine dedicate ai monumenti di Berndorf sono in preparazione.",
    "story": "Berndorf, nella valle della Triesting, passò da insediamento rurale a città industriale. Il nome Perindorf è attestato nel 1133; la svolta arrivò nel XIX secolo, quando crebbe la lavorazione dei metalli e nel 1843 nacque una fabbrica di articoli metallici. Legata alle famiglie Schoeller e Krupp, l’impresa divenne famosa sotto Arthur Krupp e trasformò la città. Sorsero quartieri operai, scuole, chiese e un teatro. L’architetto Ludwig Baumann diede a Berndorf una fisionomia urbana particolare. Spiccano le Stilklassen: dodici aule, ciascuna decorata in un diverso stile storico. Il krupp stadt museum racconta il passato industriale. I sentieri del vicino Guglzipf attraversano boschi di pini e raggiungono punti panoramici sulla valle. Berndorf unisce industria, architettura e natura.",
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
    "region": "Neder-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Berndorf – industrieel erfgoed van de Krupps, historisch theater en bijzondere klaslokalen | Europe Explorer",
    "description": "Ontdek Berndorf in het dal van de Triesting: industrieel erfgoed, het historische theater, unieke historische klaslokalen en de bossen van de Guglzipf.",
    "kicker": "Een stad gevormd door industrie en architectuur",
    "lead": "De familie Krupp drukte een bijzonder stempel op Berndorf: arbeiderswijken, scholen, een theater en twaalf klaslokalen in historische stijlen.",
    "support": "Ontdek op de Europe Explorer-kaart het historische centrum, het Krupp-erfgoed en de groene hellingen van de Guglzipf.",
    "cta": "Ontdek Berndorf op de kaart",
    "storyTitle": "De Krupp-stad in het dal van de Triesting",
    "factLabel": "Wist je dat?",
    "fact": "De Stilklassen van Berndorf bestaan uit twaalf schoollokalen, elk ingericht in een andere historische stijl.",
    "imageAlt": "Historische gevel van het stadstheater van Berndorf met rood dak en tuin",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden in Berndorf",
    "landmarksIntro": "Gidsen over bijzondere plekken in de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Speciale pagina’s over bezienswaardigheden van Berndorf worden voorbereid.",
    "story": "Berndorf in het dal van de Triesting groeide van een landelijke nederzetting uit tot een industriestad. De naam Perindorf wordt al in 1133 vermeld; de verandering kwam in de negentiende eeuw, toen de metaalbewerking groeide en hier in 1843 een fabriek werd opgericht. Het bedrijf, verbonden met de families Schoeller en Krupp, werd onder Arthur Krupp internationaal bekend. Er kwamen arbeiderswijken, scholen, kerken en een theater. Architect Ludwig Baumann gaf Berndorf een herkenbaar stadsbeeld. Bijzonder zijn de Stilklassen: twaalf schoollokalen, elk ingericht in een andere historische stijl. Het krupp stadt museum vertelt over het industriële verleden. Op de Guglzipf lopen wandelpaden door dennenbossen naar uitzichtpunten. Berndorf verenigt industrieel erfgoed, architectuur en natuur.",
    "typeLabels": {
      "city": "Stad",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurplek",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Berndorf</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Berndorf', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Berndorf', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Berndorf</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="5440" height="3060" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
