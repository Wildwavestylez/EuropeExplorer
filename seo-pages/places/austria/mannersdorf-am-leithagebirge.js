import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/mannersdorf-am-leithagebirge'
const DESTINATION_ID = 'at-mannersdorf-am-leithagebirge'
const CENTER = { lat: '47.974310', lon: '16.603940', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Mannersdorf am Leithagebirge city landing page: seven localized SSR variants and map deep link.
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mannersdorf_am_Leithagebirge_-_ehem._Klosterkirche_St._Anna.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Mannersdorf_am_Leithagebirge_-_ehem._Klosterkirche_St._Anna.JPG',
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
    "title": "Mannersdorf am Leithagebirge – zámek, lázně a přírodní park Wüste | Europe Explorer",
    "description": "Objevte Mannersdorf am Leithagebirge: zámek spojený s Marií Terezií, historické lázně, přírodní park Wüste a vápennou pec BAXA.",
    "kicker": "Město mezi císařskými lázněmi, kamenem a lesy",
    "lead": "Mannersdorf na úpatí Leithagebirge spojuje příběh historických lázní, zámku navštěvovaného Marií Terezií a přírodního parku s pozůstatky klášterní poustevny.",
    "support": "Na mapě Europe Exploreru prozkoumejte historické centrum, zámek i cestu k přírodnímu parku Wüste.",
    "cta": "Prozkoumat Mannersdorf na mapě",
    "storyTitle": "Od císařských koupelí k poustevně v lesích",
    "factLabel": "Věděli jste?",
    "fact": "Místní lázeňská tradice sahá do roku 1517; Mannersdorf získal městská práva až v roce 1989.",
    "imageAlt": "Bývalý klášterní kostel svaté Anny v přírodním parku Wüste u Mannersdorfu",
    "back": "Zpět na Dolní Rakousko",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států",
    "landmarksHeading": "Památky a místa v Mannersdorfu",
    "landmarksIntro": "Průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Mannersdorfu zatím připravujeme.",
    "story": "Mannersdorf leží na severním okraji Leithagebirge, kde dějiny utvářely voda, kámen a blízkost Vídně. Osídlení je starší než tisíc let a tržní práva získalo před více než pěti stoletími. Zámek, doložený jako šlechtický dvorec před rokem 1500, se roku 1555 stal sídlem panství Scharfeneck. V 18. století jej vlastnila Maria Karoline Fuchs, přítelkyně Marie Terezie, která sem přijížděla za léčivými koupelemi. Lázeňská tradice sahá až do roku 1517. Jižně od centra leží přírodní park Wüste s pozůstatky karmelitánské poustevny svaté Anny, založené roku 1644 a zrušené roku 1783. Vápenná pec BAXA, otevřená roku 1893, připomíná kamenickou tradici. Mannersdorf získal městská práva roku 1989 a dodnes propojuje lázeňskou minulost, řemeslo a lesnaté svahy pohoří.",
    "typeLabels": {
      "city": "Město",
      "landmark": "Památka",
      "region": "Region",
      "natural_place": "Přírodní místo",
      "historic_area": "Historické místo",
      "museum": "Muzeum",
      "other": "Místo k objevování"
    }
  },
  "de": {
    "locale": "de_AT",
    "region": "Niederösterreich",
    "country": "Österreich",
    "title": "Mannersdorf am Leithagebirge – Schloss, Kurgeschichte und Naturpark Wüste | Europe Explorer",
    "description": "Entdecken Sie Mannersdorf am Leithagebirge mit seinem Schloss, der alten Badetradition, dem Naturpark Wüste und dem Kalkofen BAXA.",
    "kicker": "Eine Stadt zwischen kaiserlicher Kurtradition, Stein und Wald",
    "lead": "Am Fuß des Leithagebirges verbindet Mannersdorf eine lange Bädergeschichte mit einem Schloss, das Maria Theresia besuchte, und dem Naturpark Wüste mit seiner Klosterruine.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das historische Zentrum, das Schloss und den Weg zum Naturpark Wüste.",
    "cta": "Mannersdorf auf der Karte entdecken",
    "storyTitle": "Von kaiserlichen Kuren zur Einsiedelei im Wald",
    "factLabel": "Schon gewusst?",
    "fact": "Die örtliche Bädertradition reicht bis 1517 zurück; das Stadtrecht erhielt Mannersdorf erst 1989.",
    "imageAlt": "Die ehemalige Klosterkirche St. Anna im Naturpark Wüste bei Mannersdorf",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen",
    "landmarksHeading": "Sehenswürdigkeiten in Mannersdorf",
    "landmarksIntro": "Eigene Führer zu wichtigen Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigene Seiten zu Sehenswürdigkeiten von Mannersdorf sind in Vorbereitung.",
    "story": "Mannersdorf liegt am Nordrand des Leithagebirges. Wasser, Stein und die Nähe zu Wien prägten die Stadt. Der Ort ist über tausend Jahre alt und erhielt vor fünf Jahrhunderten Marktrecht. Das Schloss, vor 1500 als Edelhof belegt, wurde 1555 Sitz der Herrschaft Scharfeneck. Im 18. Jahrhundert gehörte es Maria Karoline Fuchs, einer Freundin Maria Theresias, die Mannersdorf mehrfach zur Kur besuchte. Die Bädertradition reicht bis 1517 zurück. Südlich des Zentrums bewahrt der Naturpark Wüste die Reste der 1644 gestifteten Karmeliten-Einsiedelei St. Anna, die 1783 aufgehoben wurde. Der 1893 eröffnete Kalkofen BAXA erinnert an das Steinhandwerk. 1989 erhielt Mannersdorf das Stadtrecht. Bis heute verbinden sich hier Kurgeschichte, Handwerk und die bewaldeten Hänge des Leithagebirges.",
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
    "title": "Mannersdorf am Leithagebirge – castle, spa heritage and Wüste nature park | Europe Explorer",
    "description": "Explore Mannersdorf am Leithagebirge, with its Maria Theresa-era castle, historic spa tradition, Wüste nature park and BAXA lime kiln.",
    "kicker": "A town of imperial spa history, stone and woodland",
    "lead": "At the foot of the Leitha Mountains, Mannersdorf brings together a historic spa tradition, a castle visited by Maria Theresa and the woodland ruins of the Wüste nature park.",
    "support": "Explore Mannersdorf’s historic centre, castle and the route towards Wüste nature park on the Europe Explorer map.",
    "cta": "Explore Mannersdorf on the map",
    "storyTitle": "From imperial spa visits to a woodland hermitage",
    "factLabel": "Did you know?",
    "fact": "Mannersdorf’s bathing tradition dates back to 1517; it did not receive town status until 1989.",
    "imageAlt": "The former monastery church of St Anne in Wüste nature park near Mannersdorf",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders",
    "landmarksHeading": "Landmarks and places in Mannersdorf",
    "landmarksIntro": "Dedicated guides to notable places will be added over time.",
    "emptyLandmarks": "Dedicated landmark pages for Mannersdorf are being prepared.",
    "story": "Mannersdorf lies on the northern edge of the Leitha Mountains, where water, stone and proximity to Vienna have shaped life. The settlement is over a thousand years old and gained market rights five centuries ago. Its castle, recorded before 1500, became the seat of the Scharfeneck estate in 1555. In the eighteenth century it belonged to Maria Karoline Fuchs, a friend of Maria Theresa, who came for spa treatments. The bathing tradition dates back to 1517. South of the centre, Wüste nature park preserves the remains of the Carmelite hermitage of St Anne, founded in 1644 and dissolved in 1783. The BAXA lime kiln, opened in 1893, recalls local stonework. Mannersdorf became a town in 1989. Its character joins spa history, craftsmanship and the wooded slopes of the Leitha range.",
    "typeLabels": {
      "city": "City",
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
    "title": "Mannersdorf am Leithagebirge – castillo, balnearios y parque Wüste | Europe Explorer",
    "description": "Descubre Mannersdorf am Leithagebirge, su castillo vinculado a María Teresa, la tradición termal, el parque natural Wüste y el horno BAXA.",
    "kicker": "Una ciudad entre baños imperiales, piedra y bosques",
    "lead": "A los pies de los montes Leitha, Mannersdorf reúne una antigua tradición termal, un castillo visitado por María Teresa y las ruinas monásticas del parque natural Wüste.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, el castillo y el camino hacia el parque natural Wüste.",
    "cta": "Explorar Mannersdorf en el mapa",
    "storyTitle": "De los baños imperiales a la ermita del bosque",
    "factLabel": "¿Sabías que…?",
    "fact": "La tradición termal de Mannersdorf se remonta a 1517; la localidad obtuvo el título de ciudad en 1989.",
    "imageAlt": "La antigua iglesia monástica de Santa Ana en el parque natural Wüste, cerca de Mannersdorf",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales",
    "landmarksHeading": "Monumentos y lugares de Mannersdorf",
    "landmarksIntro": "Añadiremos progresivamente guías de los lugares más destacados.",
    "emptyLandmarks": "Estamos preparando páginas independientes sobre los monumentos de Mannersdorf.",
    "story": "Mannersdorf se encuentra al norte de los montes Leitha, donde el agua, la piedra y la cercanía de Viena han marcado la vida local. El lugar tiene más de mil años y obtuvo derechos de mercado hace cinco siglos. Su castillo, documentado como casa señorial antes de 1500, fue desde 1555 sede del señorío de Scharfeneck. En el siglo XVIII perteneció a Maria Karoline Fuchs, amiga de María Teresa, que visitó la localidad para tratamientos termales. La tradición de baños se remonta a 1517. Al sur del centro, el parque natural Wüste conserva los restos de la ermita carmelita de Santa Ana, fundada en 1644 y suprimida en 1783. El horno de cal BAXA, abierto en 1893, recuerda el trabajo de la piedra. Mannersdorf obtuvo el título de ciudad en 1989 y reúne historia termal, artesanía y laderas boscosas.",
    "typeLabels": {
      "city": "Ciudad",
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
    "title": "Mannersdorf am Leithagebirge – château, thermes et parc naturel Wüste | Europe Explorer",
    "description": "Découvrez Mannersdorf am Leithagebirge, son château lié à Marie-Thérèse, son histoire thermale, le parc naturel de Wüste et le four BAXA.",
    "kicker": "Une ville entre thermalisme impérial, pierre et forêts",
    "lead": "Au pied du massif du Leitha, Mannersdorf associe une longue tradition thermale, un château visité par Marie-Thérèse et les vestiges monastiques du parc naturel de Wüste.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, le château et le chemin vers le parc naturel de Wüste.",
    "cta": "Explorer Mannersdorf sur la carte",
    "storyTitle": "Des cures impériales à l’ermitage dans les bois",
    "factLabel": "Le saviez-vous ?",
    "fact": "La tradition thermale de Mannersdorf remonte à 1517 ; la localité n’a obtenu le statut de ville qu’en 1989.",
    "imageAlt": "L’ancienne église conventuelle Sainte-Anne dans le parc naturel de Wüste, près de Mannersdorf",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, indépendamment des frontières régionales ou nationales",
    "landmarksHeading": "Monuments et lieux à Mannersdorf",
    "landmarksIntro": "Des guides dédiés aux lieux remarquables seront ajoutés progressivement.",
    "emptyLandmarks": "Des pages dédiées aux monuments de Mannersdorf sont en préparation.",
    "story": "Mannersdorf se situe au nord du massif du Leitha, dans un paysage marqué par l’eau, la pierre et la proximité de Vienne. Le village existe depuis mille ans et a obtenu ses droits de marché il y a cinq siècles. Son château, domaine attesté avant 1500, devint en 1555 le siège de la seigneurie de Scharfeneck. Au XVIIIe siècle, il appartenait à Maria Karoline Fuchs, amie de Marie-Thérèse, qui venait à Mannersdorf pour des cures thermales. La tradition des bains remonte à 1517. Au sud du centre, le parc naturel de Wüste conserve les vestiges de l’ermitage carmélite Sainte-Anne, fondé en 1644 puis supprimé en 1783. Le four à chaux BAXA, ouvert en 1893, témoigne du travail de la pierre. Mannersdorf a reçu le statut de ville en 1989 et associe mémoire thermale, artisanat et versants boisés.",
    "typeLabels": {
      "city": "Ville",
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
    "title": "Mannersdorf am Leithagebirge – castello, terme e parco naturale Wüste | Europe Explorer",
    "description": "Scopri Mannersdorf am Leithagebirge, il castello legato a Maria Teresa, la tradizione termale, il parco Wüste e la fornace BAXA.",
    "kicker": "Una città tra terme imperiali, pietra e boschi",
    "lead": "Ai piedi dei monti Leitha, Mannersdorf unisce una lunga tradizione termale, un castello visitato da Maria Teresa e i resti monastici del parco naturale Wüste.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico, il castello e il percorso verso il parco naturale Wüste.",
    "cta": "Esplora Mannersdorf sulla mappa",
    "storyTitle": "Dalle cure imperiali all’eremo nel bosco",
    "factLabel": "Lo sapevi?",
    "fact": "La tradizione termale di Mannersdorf risale al 1517; il titolo di città arrivò soltanto nel 1989.",
    "imageAlt": "L’antica chiesa conventuale di Sant’Anna nel parco naturale Wüste, vicino a Mannersdorf",
    "back": "Torna in Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DELLE SCOPERTE",
    "relatedHeading": "Continua a esplorare l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali",
    "landmarksHeading": "Monumenti e luoghi a Mannersdorf",
    "landmarksIntro": "Aggiungeremo gradualmente guide dedicate ai luoghi più importanti.",
    "emptyLandmarks": "Le pagine dedicate ai monumenti di Mannersdorf sono in preparazione.",
    "story": "Mannersdorf sorge sul margine settentrionale dei monti Leitha, dove acqua, pietra e vicinanza a Vienna hanno segnato la vita. L’insediamento ha più di mille anni e ottenne i diritti di mercato oltre cinque secoli fa. Il castello, attestato come residenza signorile prima del 1500, dal 1555 fu sede della signoria di Scharfeneck. Nel Settecento appartenne a Maria Karoline Fuchs, amica di Maria Teresa, che visitò Mannersdorf per le cure termali. La tradizione dei bagni risale al 1517. A sud del centro, il parco naturale Wüste conserva i resti dell’eremo carmelitano di Sant’Anna, fondato nel 1644 e soppresso nel 1783. La fornace BAXA, aperta nel 1893, ricorda la lavorazione della pietra. Mannersdorf ottenne il titolo di città nel 1989 e unisce storia termale, artigianato e pendii boscosi.",
    "typeLabels": {
      "city": "Città",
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
    "title": "Mannersdorf am Leithagebirge – kasteel, kuurgeschiedenis en natuurpark Wüste | Europe Explorer",
    "description": "Ontdek Mannersdorf am Leithagebirge met het kasteel, de historische badtraditie, natuurpark Wüste en de kalkoven BAXA.",
    "kicker": "Een stad van keizerlijke kuurgeschiedenis, steen en bos",
    "lead": "Aan de voet van het Leithagebergte verenigt Mannersdorf een oude badtraditie, een kasteel dat Maria Theresia bezocht en de kloosterruïnes in natuurpark Wüste.",
    "support": "Ontdek op de Europe Explorer-kaart het historische centrum, het kasteel en de route naar natuurpark Wüste.",
    "cta": "Ontdek Mannersdorf op de kaart",
    "storyTitle": "Van keizerlijke kuurbezoeken tot een kluizenaarsplek in het bos",
    "factLabel": "Wist je dat?",
    "fact": "De badtraditie van Mannersdorf gaat terug tot 1517; stadsrechten kreeg de plaats pas in 1989.",
    "imageAlt": "De voormalige kloosterkerk Sint-Anna in natuurpark Wüste bij Mannersdorf",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen op basis van hemelsbrede afstand, ongeacht regionale of landsgrenzen",
    "landmarksHeading": "Bezienswaardigheden in Mannersdorf",
    "landmarksIntro": "Gidsen over belangrijke plekken worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Pagina’s over bezienswaardigheden in Mannersdorf zijn in voorbereiding.",
    "story": "Mannersdorf ligt aan de noordrand van het Leithagebergte, waar water, steen en Wenen het leven vormden. De nederzetting is meer dan duizend jaar oud en kreeg ruim vijf eeuwen geleden marktrechten. Het kasteel, vóór 1500 vermeld als landgoed, werd in 1555 de zetel van de heerlijkheid Scharfeneck. In de achttiende eeuw was het eigendom van Maria Karoline Fuchs, een vriendin van Maria Theresia, die Mannersdorf bezocht voor kuurbehandelingen. De badtraditie gaat terug tot 1517. Ten zuiden van het centrum bewaart natuurpark Wüste de resten van de karmelietenkluizenarij Sint-Anna, gesticht in 1644 en opgeheven in 1783. De kalkoven BAXA, geopend in 1893, herinnert aan steenambacht. Mannersdorf kreeg in 1989 stadsrechten en verbindt kuurgeschiedenis, vakmanschap en beboste berghellingen.",
    "typeLabels": {
      "city": "Stad",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurplek",
      "historic_area": "Historische plek",
      "museum": "Museum",
      "other": "Ontdekplek"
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Mannersdorf am Leithagebirge</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Mannersdorf am Leithagebirge', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Mannersdorf am Leithagebirge', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Mannersdorf am Leithagebirge</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4180" height="2787" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
