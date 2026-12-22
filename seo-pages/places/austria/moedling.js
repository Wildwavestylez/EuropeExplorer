import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/moedling'
const DESTINATION_ID = 'at-moedling'
const CENTER = { lat: '48.085533', lon: '16.281657', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Mödling city landing page: seven localized SSR variants and map deep link.
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/M%C3%B6dling_-_St.-Othmar-Kirche.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:M%C3%B6dling_-_St.-Othmar-Kirche.JPG',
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
    "title": "Mödling – Babenberské město na okraji Vídeňského lesa | Europe Explorer",
    "description": "Objevte Mödling v Dolním Rakousku: gotický kostel sv. Otmara, románský karner a hudební příběh Beethovena a Schönberga.",
    "kicker": "Babenberské město, kde se gotika potkává s hudební historií",
    "lead": "Kousek jižně od Vídně se historické uličky Mödlingu opírají o zelené svahy Wienerwaldu. Nad starým centrem dominuje kostel sv. Otmara s románským karnerem – a za fasádami se skrývá příběh Beethovena i Schönberga.",
    "support": "Prozkoumejte na mapě Europe Exploreru historické centrum, kostel sv. Otmara i kulturní místa na okraji Wienerwaldu.",
    "cta": "Prozkoumat Mödling na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Mödling byl poprvé písemně zmíněn 8. září 903 jako Medilihha.",
    "imageAlt": "Pozdně gotický kostel sv. Otmara v Mödlingu s historickým sloupem v popředí",
    "back": "Zpět na Dolní Rakousko",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Od babenberského sídla k hudebnímu městu",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Mödlingu",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Mödlingu zatím připravujeme.",
    "story": "Mödling má kořeny hluboko ve středověku, jeho jméno se však objevuje už v listině z 8. září 903 jako Medilihha. Ve 12. století se stal sídlem vedlejší větve Babenberků a rozvíjel se jako obchodní a řemeslné centrum na okraji Vídeňského lesa. Nad historickými uličkami se zvedá pozdně gotický kostel sv. Otmara, budovaný v letech 1454–1523. Vedle něj stojí románský karner, nejstarší dochovaná stavba města. Mödling má také mimořádný hudební příběh: Ludwig van Beethoven zde pobýval v letech 1818–1820 a pracoval na Missa solemnis i dalších skladbách. O století později žil v Bernhardgasse Arnold Schönberg, který právě zde rozvíjel dvanáctitónovou kompoziční metodu. Mödling získal městská práva roku 1875 a jeho historické jádro dodnes přirozeně přechází do zelených svahů Wienerwaldu.",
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
    "title": "Mödling – Babenbergerstadt am Wienerwald | Europe Explorer",
    "description": "Entdecken Sie Mödling in Niederösterreich: die spätgotische Kirche St. Othmar, das romanische Karner und die Musikgeschichte Beethovens und Schönbergs.",
    "kicker": "Babenbergerstadt zwischen gotischer Architektur und Musikgeschichte",
    "lead": "Südlich von Wien treffen in Mödling historische Gassen auf die grünen Hänge des Wienerwaldes. Über der Altstadt prägen St. Othmar und das romanische Karner das Stadtbild – dazu kommt eine besondere Geschichte mit Beethoven und Schönberg.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, St. Othmar und die Kulturorte am Wienerwald.",
    "cta": "Mödling auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Mödling wurde am 8. September 903 erstmals als „Medilihha“ urkundlich erwähnt.",
    "imageAlt": "Die spätgotische Pfarrkirche St. Othmar in Mödling mit einer historischen Bildsäule im Vordergrund",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Vom Babenberger Sitz zur Musikstadt",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Mödling",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigenständige Seiten zu Mödlings Sehenswürdigkeiten sind in Vorbereitung.",
    "story": "Mödling blickt auf eine lange Geschichte zurück: Der Name des Ortes erscheint bereits am 8. September 903 als „Medilihha“ in einer Urkunde. Im 12. Jahrhundert wurde Mödling zum Sitz einer Nebenlinie der Babenberger und entwickelte sich zu einem Handels- und Handwerkszentrum am Rand des Wienerwaldes. Über den Gassen der Altstadt erhebt sich die spätgotische Pfarrkirche St. Othmar, die zwischen 1454 und 1523 errichtet wurde. Gleich daneben steht das romanische Karnergebäude, das älteste erhaltene Bauwerk der Stadt. Mödling besitzt auch eine außergewöhnliche Musikgeschichte: Ludwig van Beethoven verbrachte hier die Sommermonate 1818 bis 1820 und arbeitete unter anderem an der Missa solemnis. Am 18. November 1875 wurde Mödling zur Stadt erhoben.",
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
    "region": "Lower Austria",
    "country": "Austria",
    "title": "Mödling – Babenberg heritage on the edge of the Vienna Woods | Europe Explorer",
    "description": "Explore Mödling in Lower Austria: the Gothic church of St Othmar, its Romanesque charnel house, and the musical legacy of Beethoven and Schoenberg.",
    "kicker": "A Babenberg town shaped by Gothic architecture and music",
    "lead": "Just south of Vienna, Mödling’s historic lanes meet the green slopes of the Vienna Woods. The church of St Othmar and its Romanesque charnel house define the old town, while Beethoven and Schoenberg add an unexpected musical chapter.",
    "support": "Explore Mödling’s historic centre, St Othmar and its cultural landmarks on the Europe Explorer map.",
    "cta": "Explore Mödling on the map",
    "factLabel": "Did you know?",
    "fact": "Mödling was first recorded on 8 September 903 under the name “Medilihha”.",
    "imageAlt": "The late-Gothic church of St Othmar in Mödling with a historic wayside column in front",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "From a Babenberg seat to a town of music",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Mödling",
    "landmarksIntro": "Dedicated guides to the town’s most significant places will be added gradually.",
    "emptyLandmarks": "Standalone pages for Mödling’s landmarks are being prepared.",
    "story": "Mödling’s story reaches back well beyond its modern townscape: the settlement was first recorded on 8 September 903 under the name “Medilihha”. In the twelfth century it became the seat of a junior branch of the Babenberg dynasty and grew as a centre of trade and crafts on the edge of the Vienna Woods. The late-Gothic parish church of St Othmar, built between 1454 and 1523, rises above the old streets; beside it stands the Romanesque charnel house, the oldest surviving building in town. Mödling also has an unusual place in music history. Ludwig van Beethoven spent summers here from 1818 to 1820, working on the Missa solemnis and other compositions. A century later, Arnold Schoenberg lived in Bernhardgasse from 1918 to 1925 and developed his twelve-tone method in the town.",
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
    "region": "Baja Austria",
    "country": "Austria",
    "title": "Mödling – legado de los Babenberg junto al Bosque de Viena | Europe Explorer",
    "description": "Descubre Mödling, en Baja Austria: la iglesia gótica de San Otmario, el osario románico y el legado musical de Beethoven y Schönberg.",
    "kicker": "Una ciudad de los Babenberg entre arquitectura gótica y música",
    "lead": "Al sur de Viena, las calles históricas de Mödling se encuentran con las laderas verdes del Bosque de Viena. La iglesia de San Otmario y su osario románico dominan el casco antiguo, mientras Beethoven y Schönberg aportan una historia musical singular.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, San Otmario y los lugares culturales junto al Wienerwald.",
    "cta": "Explorar Mödling en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "Mödling aparece por primera vez en un documento del 8 de septiembre de 903 como «Medilihha».",
    "imageAlt": "La iglesia gótica tardía de San Otmario en Mödling con una columna histórica en primer plano",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "De residencia de los Babenberg a ciudad de la música",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Mödling",
    "landmarksIntro": "Las guías independientes de los lugares más destacados se incorporarán gradualmente.",
    "emptyLandmarks": "Se están preparando páginas independientes sobre los monumentos de Mödling.",
    "story": "La historia de Mödling se remonta mucho más allá de su aspecto actual: el asentamiento aparece documentado el 8 de septiembre de 903 con el nombre de «Medilihha». En el siglo XII fue residencia de una rama secundaria de los Babenberg y creció como centro de comercio y artesanía junto al Bosque de Viena. Sobre las calles del casco antiguo se alza la iglesia gótica tardía de San Otmario, construida entre 1454 y 1523. A su lado se conserva el osario románico, el edificio más antiguo que ha llegado hasta nuestros días en la ciudad. Mödling también ocupa un lugar singular en la historia de la música. Ludwig van Beethoven pasó aquí los veranos de 1818 a 1820 y trabajó, entre otras obras, en la Missa solemnis.",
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
    "title": "Mödling – héritage des Babenberg aux portes du Wienerwald | Europe Explorer",
    "description": "Découvrez Mödling en Basse-Autriche : l’église gothique Saint-Othmar, son karner roman et l’histoire musicale de Beethoven et Schönberg.",
    "kicker": "Une ville des Babenberg entre gothique et histoire musicale",
    "lead": "Au sud de Vienne, les ruelles historiques de Mödling rejoignent les pentes verdoyantes du Wienerwald. L’église Saint-Othmar et son karner roman dominent le vieux centre, tandis que Beethoven et Schönberg y ont laissé une empreinte musicale inattendue.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, Saint-Othmar et les lieux culturels du Wienerwald.",
    "cta": "Explorer Mödling sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Mödling apparaît pour la première fois dans un document du 8 septembre 903 sous le nom de « Medilihha ».",
    "imageAlt": "L’église gothique tardive Saint-Othmar à Mödling et un pilier historique au premier plan",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "D’un siège des Babenberg à une ville de musique",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Mödling",
    "landmarksIntro": "Des guides dédiés aux lieux les plus importants de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments de Mödling sont en préparation.",
    "story": "L’histoire de Mödling remonte bien avant son paysage urbain actuel : la localité est mentionnée dans un document du 8 septembre 903 sous le nom de « Medilihha ». Au XIIe siècle, elle devient le siège d’une branche cadette des Babenberg et se développe comme centre de commerce et d’artisanat aux portes du Wienerwald, le bois viennois. L’église gothique tardive Saint-Othmar, construite entre 1454 et 1523, domine les ruelles anciennes. À ses côtés se trouve le karner roman, le plus ancien édifice conservé de la ville. Mödling possède aussi une histoire musicale remarquable. Ludwig van Beethoven y séjourna pendant les étés 1818 à 1820 et y travailla notamment à la Missa solemnis. En 1875, elle devient officiellement une ville.",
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
    "title": "Mödling – eredità dei Babenberg ai margini del Bosco Viennese | Europe Explorer",
    "description": "Scopri Mödling, in Bassa Austria: la chiesa gotica di San Othmar, il karner romanico e la storia musicale di Beethoven e Schönberg.",
    "kicker": "Una città dei Babenberg tra architettura gotica e musica",
    "lead": "A sud di Vienna, le vie storiche di Mödling incontrano i pendii verdi del Bosco Viennese. La chiesa di San Othmar e il suo karner romanico caratterizzano il centro antico, mentre Beethoven e Schönberg aggiungono una storia musicale sorprendente.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico, San Othmar e i luoghi culturali del Wienerwald.",
    "cta": "Esplora Mödling sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Mödling compare per la prima volta in un documento dell’8 settembre 903 con il nome di «Medilihha».",
    "imageAlt": "La chiesa tardogotica di San Othmar a Mödling con una colonna storica in primo piano",
    "back": "Torna alla Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "storyTitle": "Da sede dei Babenberg a città della musica",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Mödling",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine autonome sui monumenti di Mödling sono in preparazione.",
    "story": "La storia di Mödling è molto più antica del suo attuale volto urbano: il centro abitato è documentato per la prima volta l’8 settembre 903 con il nome di «Medilihha». Nel XII secolo divenne sede di un ramo cadetto dei Babenberg e si sviluppò come centro di commerci e mestieri ai margini del Bosco Viennese. Sopra le strade del centro storico si distingue la chiesa tardogotica di San Othmar, costruita tra il 1454 e il 1523. Accanto sorge il karner romanico, il più antico edificio conservato della città. Mödling vanta anche una storia musicale speciale. Ludwig van Beethoven vi trascorse le estati dal 1818 al 1820, lavorando tra l’altro alla Missa solemnis. Un secolo più tardi Arnold Schönberg abitò in Bernhardgasse dal 1918 al 1925 e qui sviluppò il suo metodo dodecafonico.",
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
    "title": "Mödling – Babenbergs erfgoed aan de rand van het Wienerwald | Europe Explorer",
    "description": "Ontdek Mödling in Neder-Oostenrijk: de gotische Sint-Othmarkerk, het romaanse knekelhuis en de muzikale geschiedenis van Beethoven en Schönberg.",
    "kicker": "Een Babenbergse stad vol gotiek en muziekgeschiedenis",
    "lead": "Ten zuiden van Wenen sluiten de historische straten van Mödling aan op de groene hellingen van het Wienerwald. De kerk van St. Othmar en het romaanse knekelhuis bepalen het oude centrum; Beethoven en Schönberg geven de stad bovendien een bijzondere muzikale geschiedenis.",
    "support": "Ontdek op de kaart van Europe Explorer het historische centrum, St. Othmar en culturele plekken aan het Wienerwald.",
    "cta": "Ontdek Mödling op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Mödling werd op 8 september 903 voor het eerst vermeld onder de naam ‘Medilihha’.",
    "imageAlt": "De laatgotische kerk van St. Othmar in Mödling met een historische zuil op de voorgrond",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Van Babenbergse residentie tot muziekstad",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Mödling",
    "landmarksIntro": "Speciale gidsen voor de belangrijkste plekken van de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Zelfstandige pagina’s over de bezienswaardigheden van Mödling worden voorbereid.",
    "story": "De geschiedenis van Mödling gaat veel verder terug dan het huidige stadsbeeld: de plaats werd op 8 september 903 voor het eerst vermeld als ‘Medilihha’. In de twaalfde eeuw werd Mödling de zetel van een zijtak van de Babenbergers en groeide het uit tot een handels- en ambachtscentrum aan de rand van het Wienerwald. Boven de oude straten verrijst de laatgotische parochiekerk St. Othmar, gebouwd tussen 1454 en 1523. Ernaast staat het romaanse knekelhuis, het oudste bewaard gebleven gebouw van de stad. Mödling heeft ook een bijzondere muziekgeschiedenis. Ludwig van Beethoven bracht hier de zomers van 1818 tot 1820 door en werkte onder meer aan de Missa solemnis. Een eeuw later woonde Arnold Schönberg van 1918 tot 1925 in de Bernhardgasse; in Mödling ontwikkelde hij zijn twaalftoonstechniek.",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Mödling</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Mödling', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Mödling', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Mödling</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3543" height="3016" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
