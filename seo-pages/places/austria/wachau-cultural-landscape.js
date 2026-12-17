import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/wachau-cultural-landscape'
const DESTINATION_ID = 'at-wachau-cultural-landscape'
const CENTER = { lat: '48.36444444', lon: '15.43416667', zoom: '10' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Wachau_(2).JPG?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:Wachau_(2).JPG',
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
    "name": "Wachau – kulturní krajina UNESCO",
    "locale": "cs_AT",
    "region": "Dolní Rakousko",
    "country": "Rakousko",
    "title": "Wachau – kulturní krajina UNESCO mezi Melkem a Kremží | Europe Explorer",
    "description": "Objevte kulturní krajinu Wachau zapsanou na seznamu UNESCO: údolí Dunaje, terasové vinice, meruňkové sady, historická města a kláštery.",
    "kicker": "Živá kulturní krajina na březích Dunaje",
    "lead": "Wachau není jediná památka, ale celé historické údolí mezi Melkem a Kremží. Vinice, vesnice, hrady a kláštery tu společně vyprávějí příběh krajiny utvářené po staletí.",
    "support": "Prozkoumejte na mapě Europe Exploreru celé údolí Dunaje a jeho historická sídla od Melku po Kremži.",
    "cta": "Prozkoumat Wachau na mapě",
    "factLabel": "Věděli jste?",
    "fact": "UNESCO zapsalo Wachau na seznam světového dědictví roku 2000 podle kritérií (ii) a (iv). Památková oblast zahrnuje 15 obcí.",
    "imageAlt": "Panorama kulturní krajiny Wachau s Dunajem, terasovými vinicemi a historickými sídly na obou březích",
    "back": "Zpět na Dolní Rakousko",
    "distance": "přibližně",
    "tag": "KULTURNÍ KRAJINA UNESCO",
    "storyTitle": "Údolí, jehož podobu utvářely řeka, vinice a kláštery",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Města a obce kulturní krajiny Wachau",
    "landmarksIntro": "Vyberte si z míst, pro která už Europe Explorer nabízí samostatné průvodce.",
    "emptyLandmarks": "Průvodce obcemi Wachau postupně doplňujeme.",
    "story": "Wachau tvoří asi 36 km údolí Dunaje mezi Melkem a Kremží. Řeka se vine mezi skalami, terasovými vinicemi, meruňkovými sady a historickými sídly. Kamenné zídky, hrady, zříceniny a kláštery dokládají staleté soužití přírody a člověka. Osídlení sahá do pravěku; od raného středověku se svahy obdělávaly a vinařství se stalo znakem regionu. Dunaj sloužil jako dopravní cesta a část římské hranice, později spojoval obchodní města, vesnice a kláštery. Melk, Dürnstein, Weißenkirchen a Spitz uchovávají stopy minulosti; kláštery Melk a Göttweig jsou výraznými barokními dominantami. UNESCO zapsalo Wachau na seznam světového dědictví roku 2000 podle kritérií (ii) a (iv). Oblast zahrnuje 15 obcí. Je to živá krajina, kde se dědictví, zemědělství a každodenní život prolínají.",
    "typeLabels": {
      "city": "Město",
      "landmark": "Památka",
      "region": "Region",
      "natural_place": "Přírodní místo",
      "historic_area": "Kulturní krajina",
      "museum": "Muzeum",
      "other": "Místo k objevování"
    }
  },
  "de": {
    "name": "Wachau – Kulturlandschaft und UNESCO-Welterbe",
    "locale": "de_AT",
    "region": "Niederösterreich",
    "country": "Österreich",
    "title": "Wachau – UNESCO-Kulturlandschaft zwischen Melk und Krems | Europe Explorer",
    "description": "Entdecken Sie die UNESCO-Kulturlandschaft Wachau mit Donautal, Weinterrassen, Marillengärten, historischen Orten und Klöstern.",
    "kicker": "Eine lebendige Kulturlandschaft an der Donau",
    "lead": "Die Wachau ist kein einzelnes Denkmal, sondern ein historisches Flusstal zwischen Melk und Krems. Weinberge, Dörfer, Burgen und Klöster erzählen gemeinsam die Geschichte einer über Jahrhunderte gewachsenen Landschaft.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das Donautal und seine historischen Orte von Melk bis Krems.",
    "cta": "Die Wachau auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Die UNESCO nahm die Wachau 2000 anhand der Kriterien (ii) und (iv) in die Welterbeliste auf. Das Gebiet umfasst 15 Gemeinden.",
    "imageAlt": "Panorama der Wachauer Kulturlandschaft mit Donau, Weinterrassen und historischen Orten an beiden Ufern",
    "back": "Zurück zu Niederösterreich",
    "distance": "ungefähr",
    "tag": "UNESCO-KULTURLANDSCHAFT",
    "storyTitle": "Ein Tal, geprägt von Fluss, Weinbau und Klöstern",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Orte und Gemeinden der Wachau",
    "landmarksIntro": "Entdecken Sie Orte, für die Europe Explorer bereits eigene Reiseführer bietet.",
    "emptyLandmarks": "Weitere Ortsführer für die Wachau werden nach und nach ergänzt.",
    "story": "Die Wachau umfasst 36 Kilometer des Donautals zwischen Melk und Krems. Der Fluss windet sich zwischen Felsen, Weinterrassen, Marillengärten und historischen Orten. Trockensteinmauern, Burgen, Ruinen und Klöster bezeugen das Zusammenspiel von Natur und menschlicher Nutzung. Die Besiedlung reicht bis in die Vorgeschichte zurück; seit dem frühen Mittelalter wurde Weinbau zum prägenden Merkmal. Die Donau war Verkehrsweg und Teil der römischen Grenze. Melk, Dürnstein, Weißenkirchen und Spitz bewahren Spuren der Vergangenheit; die Stifte Melk und Göttweig setzen barocke Akzente. Die UNESCO nahm die Wachau 2000 anhand der Kriterien (ii) und (iv) in die Welterbeliste auf. Das Gebiet umfasst 15 Gemeinden und eine Kernzone von rund 18.462 Hektar. Die Wachau bleibt eine lebendige Kulturlandschaft.",
    "typeLabels": {
      "city": "Ort",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturort",
      "historic_area": "Kulturlandschaft",
      "museum": "Museum",
      "other": "Entdeckungsort"
    }
  },
  "en": {
    "name": "Wachau – UNESCO Cultural Landscape",
    "locale": "en_AT",
    "region": "Lower Austria",
    "country": "Austria",
    "title": "Wachau – UNESCO Cultural Landscape between Melk and Krems | Europe Explorer",
    "description": "Explore the Wachau UNESCO Cultural Landscape: the Danube valley, terraced vineyards, apricot orchards, historic towns and abbeys.",
    "kicker": "A living cultural landscape along the Danube",
    "lead": "The Wachau is not a single monument but a historic river valley between Melk and Krems. Vineyards, villages, castles and monasteries together tell the story of a landscape shaped over centuries.",
    "support": "Explore the Danube valley and its historic settlements from Melk to Krems on the Europe Explorer map.",
    "cta": "Explore the Wachau on the map",
    "factLabel": "Did you know?",
    "fact": "UNESCO inscribed the Wachau in 2000 under criteria (ii) and (iv). The World Heritage property includes 15 municipalities.",
    "imageAlt": "Panoramic view of the Wachau cultural landscape, with the Danube, terraced vineyards and historic settlements on both banks",
    "back": "Back to Lower Austria",
    "distance": "approximately",
    "tag": "UNESCO CULTURAL LANDSCAPE",
    "storyTitle": "A valley shaped by the river, vineyards and monasteries",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Towns and places in the Wachau",
    "landmarksIntro": "Explore selected settlements for which Europe Explorer already offers dedicated guides.",
    "emptyLandmarks": "More Wachau town guides will be added over time.",
    "story": "The Wachau follows 36 kilometres of the Danube between Melk and Krems. The river passes rocky slopes, vineyard terraces, apricot orchards and historic villages. Dry-stone walls, castles, ruins and monasteries show how people have shaped the valley over centuries. Settlement reaches back to prehistoric times; winegrowing expanded on the slopes in the early Middle Ages. The Danube was a Roman frontier and a trade route linking towns and monasteries. Melk, Dürnstein, Weißenkirchen and Spitz preserve traces of the past, while the abbeys of Melk and Göttweig add Baroque landmarks. UNESCO inscribed the cultural landscape in 2000 under criteria (ii) and (iv). It includes 15 municipalities and a core area of about 18,462 hectares. The Wachau remains a living landscape, not an open-air museum.",
    "typeLabels": {
      "city": "Town",
      "landmark": "Landmark",
      "region": "Region",
      "natural_place": "Natural place",
      "historic_area": "Cultural landscape",
      "museum": "Museum",
      "other": "Place to explore"
    }
  },
  "es": {
    "name": "Wachau – paisaje cultural de la UNESCO",
    "locale": "es_AT",
    "region": "Baja Austria",
    "country": "Austria",
    "title": "Wachau – paisaje cultural UNESCO entre Melk y Krems | Europe Explorer",
    "description": "Descubre el paisaje cultural de Wachau, Patrimonio Mundial de la UNESCO: valle del Danubio, viñedos, huertos y monasterios.",
    "kicker": "Un paisaje cultural vivo a orillas del Danubio",
    "lead": "Wachau no es un único monumento, sino un valle histórico entre Melk y Krems. Viñedos, pueblos, castillos y monasterios narran juntos la evolución de un paisaje habitado.",
    "support": "Explora en el mapa de Europe Explorer el valle del Danubio y sus localidades históricas, de Melk a Krems.",
    "cta": "Explorar Wachau en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "La UNESCO inscribió Wachau en 2000 según los criterios (ii) y (iv). El bien incluye 15 municipios.",
    "imageAlt": "Panorámica del paisaje cultural de Wachau, con el Danubio, viñedos en terrazas y pueblos históricos en ambas orillas",
    "back": "Volver a Baja Austria",
    "distance": "aproximadamente",
    "tag": "PAISAJE CULTURAL UNESCO",
    "storyTitle": "Un valle modelado por el río, los viñedos y los monasterios",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos por distancia en línea recta, sin atender a fronteras regionales o nacionales.",
    "landmarksHeading": "Pueblos y localidades de Wachau",
    "landmarksIntro": "Descubre una selección de localidades que ya cuentan con guías propias en Europe Explorer.",
    "emptyLandmarks": "Añadiremos progresivamente más guías de localidades de Wachau.",
    "story": "La Wachau se extiende por el valle del Danubio entre Melk y Krems. El río discurre entre laderas rocosas, viñedos en terrazas, huertos de albaricoqueros y pueblos históricos. Muros de piedra seca, castillos, ruinas y monasterios muestran cómo se ha modelado el valle. Desde la Alta Edad Media se extendieron los cultivos y la viticultura se convirtió en una tradición esencial. El Danubio fue frontera romana y ruta comercial entre ciudades y monasterios. Melk, Dürnstein, Weißenkirchen y Spitz conservan huellas del pasado; las abadías de Melk y Göttweig aportan hitos barrocos. La UNESCO inscribió este paisaje cultural en 2000 según los criterios (ii) y (iv). Incluye 15 municipios y una zona central de unas 18.462 hectáreas. La Wachau sigue siendo un paisaje vivo, no un museo al aire libre.",
    "typeLabels": {
      "city": "Localidad",
      "landmark": "Monumento",
      "region": "Región",
      "natural_place": "Lugar natural",
      "historic_area": "Paisaje cultural",
      "museum": "Museo",
      "other": "Lugar por descubrir"
    }
  },
  "fr": {
    "name": "Wachau – paysage culturel UNESCO",
    "locale": "fr_AT",
    "region": "Basse-Autriche",
    "country": "Autriche",
    "title": "Wachau – paysage culturel UNESCO entre Melk et Krems | Europe Explorer",
    "description": "Découvrez le paysage culturel de la Wachau, inscrit à l’UNESCO : vallée du Danube, vignobles en terrasses, vergers et abbayes.",
    "kicker": "Un paysage culturel vivant au bord du Danube",
    "lead": "La Wachau n’est pas un monument unique, mais une vallée historique entre Melk et Krems. Vignobles, villages, châteaux et monastères racontent ensemble l’évolution d’un paysage habité.",
    "support": "Explorez sur la carte Europe Explorer la vallée du Danube et ses localités historiques, de Melk à Krems.",
    "cta": "Explorer la Wachau sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’UNESCO a inscrit la Wachau en 2000 selon les critères (ii) et (iv). Le bien comprend 15 communes.",
    "imageAlt": "Panorama du paysage culturel de la Wachau, avec le Danube, les vignobles en terrasses et les villages historiques sur les deux rives",
    "back": "Retour en Basse-Autriche",
    "distance": "environ",
    "tag": "PAYSAGE CULTUREL UNESCO",
    "storyTitle": "Une vallée façonnée par le fleuve, les vignes et les monastères",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Villes et villages de la Wachau",
    "landmarksIntro": "Découvrez une sélection de localités qui disposent déjà de guides dédiés sur Europe Explorer.",
    "emptyLandmarks": "D’autres guides des localités de la Wachau seront ajoutés progressivement.",
    "story": "La Wachau suit 36 km de la vallée du Danube entre Melk et Krems. Le fleuve traverse des versants rocheux, des vignobles en terrasses, des vergers d’abricotiers et des villages historiques. Murs de pierre sèche, châteaux, ruines et monastères témoignent des liens entre nature et habitants. Dès le haut Moyen Âge, les coteaux furent cultivés et la viticulture devint une tradition majeure. Le Danube fut une frontière romaine puis une route commerciale. Melk, Dürnstein, Weißenkirchen et Spitz conservent les traces du passé ; les abbayes de Melk et Göttweig marquent le paysage. L’UNESCO a inscrit ce paysage culturel en 2000 selon les critères (ii) et (iv). Il comprend 15 communes et une zone centrale d’environ 18 462 hectares. La Wachau reste un paysage vivant, pas un musée à ciel ouvert.",
    "typeLabels": {
      "city": "Bourg",
      "landmark": "Monument",
      "region": "Région",
      "natural_place": "Site naturel",
      "historic_area": "Paysage culturel",
      "museum": "Musée",
      "other": "Lieu à découvrir"
    }
  },
  "it": {
    "name": "Wachau – paesaggio culturale UNESCO",
    "locale": "it_AT",
    "region": "Bassa Austria",
    "country": "Austria",
    "title": "Wachau – paesaggio culturale UNESCO tra Melk e Krems | Europe Explorer",
    "description": "Scopri il paesaggio culturale della Wachau, patrimonio UNESCO: valle del Danubio, vigneti terrazzati, frutteti e abbazie.",
    "kicker": "Un paesaggio culturale vivo lungo il Danubio",
    "lead": "La Wachau non è un singolo monumento, ma una valle storica tra Melk e Krems. Vigneti, borghi, castelli e monasteri raccontano insieme la storia di un paesaggio modellato nei secoli.",
    "support": "Esplora sulla mappa Europe Explorer la valle del Danubio e i suoi centri storici, da Melk a Krems.",
    "cta": "Esplora la Wachau sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 2000 l’UNESCO ha inserito la Wachau nella Lista del Patrimonio Mondiale secondo i criteri (ii) e (iv). Il sito comprende 15 comuni.",
    "imageAlt": "Panorama del paesaggio culturale della Wachau, con il Danubio, i vigneti terrazzati e i borghi storici su entrambe le rive",
    "back": "Torna alla Bassa Austria",
    "distance": "circa",
    "tag": "PAESAGGIO CULTURALE UNESCO",
    "storyTitle": "Una valle modellata dal fiume, dai vigneti e dai monasteri",
    "relatedHeading": "Continua a esplorare l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Borghi e località della Wachau",
    "landmarksIntro": "Scopri una selezione di località per cui Europe Explorer offre già guide dedicate.",
    "emptyLandmarks": "Aggiungeremo gradualmente altre guide dedicate ai centri della Wachau.",
    "story": "La Wachau segue per circa 36 chilometri la valle del Danubio tra Melk e Krems. Il fiume passa tra pendii rocciosi, vigneti terrazzati, frutteti di albicocchi e borghi storici. Muretti a secco, castelli, rovine e monasteri mostrano il legame tra natura e attività umana. Dall’alto Medioevo i pendii furono coltivati e la viticoltura divenne una tradizione. Il Danubio fu una frontiera romana e poi una via commerciale. Melk, Dürnstein, Weißenkirchen e Spitz conservano tracce del passato; le abbazie di Melk e Göttweig sono esempi barocchi. Nel 2000 l’UNESCO ha inserito il paesaggio culturale della Wachau nella Lista del Patrimonio Mondiale secondo i criteri (ii) e (iv). Comprende 15 comuni e una zona centrale di circa 18.462 ettari. La Wachau resta un paesaggio vivo, non un museo all’aperto.",
    "typeLabels": {
      "city": "Borgo",
      "landmark": "Monumento",
      "region": "Regione",
      "natural_place": "Luogo naturale",
      "historic_area": "Paesaggio culturale",
      "museum": "Museo",
      "other": "Luogo da scoprire"
    }
  },
  "nl": {
    "name": "Wachau – UNESCO-cultuurlandschap",
    "locale": "nl_AT",
    "region": "Neder-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Wachau – UNESCO-cultuurlandschap tussen Melk en Krems | Europe Explorer",
    "description": "Ontdek het UNESCO-cultuurlandschap Wachau: het Donaudal, wijngaardterrassen, abrikozenboomgaarden, historische plaatsen en abdijen.",
    "kicker": "Een levend cultuurlandschap langs de Donau",
    "lead": "De Wachau is niet één monument, maar een historisch rivierdal tussen Melk en Krems. Wijngaarden, dorpen, kastelen en kloosters vertellen samen het verhaal van een landschap dat eeuwenlang is gevormd.",
    "support": "Verken op de Europe Explorer-kaart het Donaudal en de historische plaatsen van Melk tot Krems.",
    "cta": "Ontdek de Wachau op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "UNESCO plaatste de Wachau in 2000 op de Werelderfgoedlijst volgens criteria (ii) en (iv). Het gebied omvat 15 gemeenten.",
    "imageAlt": "Panorama van het cultuurlandschap Wachau, met de Donau, terrasvormige wijngaarden en historische dorpen aan beide oevers",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ongeveer",
    "tag": "UNESCO-CULTUURLANDSCHAP",
    "storyTitle": "Een dal gevormd door de rivier, wijngaarden en kloosters",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Plaatsen en dorpen in de Wachau",
    "landmarksIntro": "Ontdek een selectie plaatsen waarvoor Europe Explorer al aparte gidsen aanbiedt.",
    "emptyLandmarks": "Meer gidsen over plaatsen in de Wachau worden geleidelijk toegevoegd.",
    "story": "De Wachau volgt 36 kilometer van het Don dal tussen Melk en Krems. De rivier loopt langs rotsachtige hellingen, wijngaardterrassen, abrikozenboomgaarden en historische dorpen. Droge stenen muren, kastelen, ruïnes en kloosters tonen hoe mensen het dal vormden. Vanaf de vroege middeleeuwen werden de hellingen ontgonnen en werd wijnbouw een kenmerkende traditie. De Donau was een Romeinse grens en later een handelsroute. Melk, Dürnstein, Weißenkirchen en Spitz bewaren sporen van het verleden; de abdijen van Melk en Göttweig geven het landschap barokke accenten. UNESCO plaatste dit cultuurlandschap in 2000 op de Werelderfgoedlijst volgens criteria (ii) en (iv). Het omvat 15 gemeenten en een kerngebied van ongeveer 18.462 hectare. De Wachau blijft een levend landschap, geen openluchtmuseum.",
    "typeLabels": {
      "city": "Plaats",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurgebied",
      "historic_area": "Cultuurlandschap",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(t.name) + '</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'Place', name: t.name, containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: t.name, item: canonical }
    ] }
  ]
  const relations = await getDestinationRelations(DESTINATION_ID)
  const related = relations?.[lang] || []
  const relatedCards = renderRelatedCards(related, lang, t)
  const WACHAU_TOWN_IDS = ['at-melk', 'at-krems-an-der-donau', 'at-durnstein', 'at-weissenkirchen-in-der-wachau', 'at-spitz-an-der-donau', 'at-mautern-an-der-donau']
  const towns = WACHAU_TOWN_IDS.map(id => destinationRegistry.destinations.find(item => item.id === id))
    .filter(item => item && item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status) && item.route && item.supported_languages?.includes(lang))
  const landmarkCards = towns.map(item => {
    const photo = destinationPhotoIndex.photos?.[item.id]
    const name = escapeHtml(item.localized_names?.[lang] || item.name)
    const card = '<a class="landmark-card" href="/' + lang + escapeHtml(item.route) + '"><span class="landmark-name">' + name + ' <span aria-hidden="true">↗</span></span>' + (photo ? '<img src="' + escapeHtml(photo.src) + '" alt="" loading="lazy" decoding="async" width="160" height="112">' : '') + '</a>'
    const credit = photo ? '<span class="landmark-credit">Photo: ' + escapeHtml(photo.author) + ' · <a href="' + escapeHtml(photo.filePage) + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + escapeHtml(photo.licenseUrl) + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(photo.license) + '</a></span>' : ''
    return '<article class="landmark-item">' + card + credit + '</article>'
  }).join('')
  const landmarkSection = towns.length
    ? '<section class="landmarks" aria-labelledby="landmarks-title"><h2 id="landmarks-title">' + escapeHtml(t.landmarksHeading) + '</h2><p>' + escapeHtml(t.landmarksIntro) + '</p><div class="landmark-grid">' + landmarkCards + '</div></section>'
    : ''


  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:width" content="4961"><meta property="og:image:height" content="2827"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4961" height="2827" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
