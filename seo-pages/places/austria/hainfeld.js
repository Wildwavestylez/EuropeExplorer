import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/hainfeld'
const DESTINATION_ID = 'at-hainfeld'
const CENTER = { lat: '48.034750', lon: '15.773160', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Hainfeld destination: seven-locale SSR, verified Rathaus photography and the map deep link.
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/c/c9/Rathaus_Hainfeld_02.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Rathaus_Hainfeld_02.jpg',
  author: 'Herzi Pinki',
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
    "title": "Hainfeld – příběh obnovy v údolí Gölsen | Europe Explorer",
    "description": "Poznejte Hainfeld v Dolním Rakousku: město železářské tradice, sjezd sociální demokracie z let 1888–1889 a příběh obnovy po roce 1945.",
    "kicker": "Město, které vstalo z popela v údolí Gölsen",
    "lead": "Hainfeld spojuje dlouhou tradici železářského řemesla s politickým setkáním, které ovlivnilo rakouské dějiny. Jeho centrum vypráví také příběh obnovy po ničivém závěru druhé světové války.",
    "support": "Na mapě Europe Exploreru prozkoumáte radnici, historické centrum i okolní krajinu Gölsentalu.",
    "cta": "Prozkoumat Hainfeld na mapě",
    "factLabel": "Věděli jste?",
    "fact": "V letech 1888–1889 se v Hainfeldu konal sjednocovací sjezd rakouské sociální demokracie vedený Victorem Adlerem.",
    "imageAlt": "Historická radnice Hainfeld na hlavním náměstí, postavená v letech 1906–1907.",
    "back": "Zpět do Dolního Rakouska",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Město s příběhem obnovy a politického setkání",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Hainfeldu",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Hainfeldu zatím připravujeme.",
    "story": "Hainfeld se v pramenech objevuje už roku 1122 a o několik desetiletí později je připomínán jako tržní místo v údolí Gölsen. Jeho vývoj dlouho určovalo zpracování železa a výroba kos: právě zkřížené kosy se dostaly do městského znaku, který roku 1583 udělil Rudolf II. Mnohem širší politický význam získal Hainfeld na přelomu let 1888 a 1889, kdy se v hostinci Zehetner konal sjednocovací sjezd rakouské sociální demokracie vedený Victorem Adlerem. Roku 1928 se někdejší tržní obec stala městem. Závěr druhé světové války však přinesl rozsáhlé zničení a požáry; radnice v budově bývalé spořitelny i městský archiv utrpěly těžké škody. Dnešní Hainfeld propojuje připomínky této minulosti s kulturní stezkou Kulturmeile, muzeem městských dějin a krajinou Gölsentalu.",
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
    "title": "Hainfeld – Geschichte, Aufbruch und Gölsental | Europe Explorer",
    "description": "Entdecken Sie Hainfeld in Niederösterreich: Sensenschmiede-Tradition, den sozialdemokratischen Einigungsparteitag von 1888/89 und den Wiederaufbau nach 1945.",
    "kicker": "Eine Stadt, die im Gölsental neu aufblühte",
    "lead": "Hainfeld verbindet die Tradition der Eisenverarbeitung mit einem politischen Ereignis von österreichweiter Bedeutung. Das Zentrum erzählt auch von Zerstörung und Wiederaufbau am Ende des Zweiten Weltkriegs.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das Rathaus, den historischen Ortskern und das Gölsental.",
    "cta": "Hainfeld auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "1888/89 fand in Hainfeld unter Victor Adler der Einigungsparteitag der österreichischen Sozialdemokratie statt.",
    "imageAlt": "Das historische Rathaus von Hainfeld am Hauptplatz, erbaut 1906/07.",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Eine Stadt zwischen politischem Aufbruch und Wiederaufbau",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Hainfeld",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigenständige Seiten zu Hainfelds Sehenswürdigkeiten sind in Vorbereitung.",
    "story": "Hainfeld ist seit 1122 urkundlich erwähnt; 1180 erscheint es als Markt im Gölsental. Lange prägten Eisenverarbeitung und Sensenschmieden die Wirtschaft. Gekreuzte Sensen finden sich im Stadtwappen, das Rudolf II. 1583 verlieh. Weit über die Region hinaus bekannt wurde Hainfeld 1888/89: Im Gasthof Zehetner tagte unter Victor Adler der Einigungsparteitag der österreichischen Sozialdemokratie. 1928 erhielt der Markt das Stadtrecht. Das Ende des Zweiten Weltkriegs brachte schwere Zerstörungen und Brände. Das Rathaus im ehemaligen Sparkassengebäude wurde beschädigt, das Stadtarchiv ging verloren. Heute erzählen die Kulturmeile und das HAINFELD|MUSEUM von dieser Vergangenheit; das Gölsental bildet den landschaftlichen Rahmen der Stadt.",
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
    "title": "Hainfeld – history and renewal in the Gölsen Valley | Europe Explorer",
    "description": "Discover Hainfeld in Lower Austria: its ironworking heritage, the 1888–89 congress of Austrian Social Democracy and its post-war renewal.",
    "kicker": "A town rebuilt in the Gölsen Valley",
    "lead": "Hainfeld brings together a long tradition of ironworking and a political gathering that helped shape modern Austria. Its centre also tells a story of destruction and renewal at the end of the Second World War.",
    "support": "Explore Hainfeld’s town hall, historic centre and the surrounding Gölsen Valley on the Europe Explorer map.",
    "cta": "Explore Hainfeld on the map",
    "factLabel": "Did you know?",
    "fact": "Victor Adler chaired the Unification Party Congress of Austrian Social Democracy in Hainfeld in 1888–89.",
    "imageAlt": "Hainfeld’s historic town hall on the main square, built in 1906–07.",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "A town shaped by political history and renewal",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Hainfeld",
    "landmarksIntro": "Dedicated guides to the town’s most significant places will be added gradually.",
    "emptyLandmarks": "Standalone pages for Hainfeld’s landmarks are being prepared.",
    "story": "Hainfeld appears in records from 1122 and was described as a market settlement in the Gölsen Valley by 1180. Ironworking and scythe-making later shaped its economy; crossed scythes became part of the town arms granted by Rudolf II in 1583. Hainfeld gained wider political significance in 1888/89, when Victor Adler chaired the Unification Party Congress of Austrian Social Democracy at the Zehetner inn. The former market town received city status in 1928. The end of the Second World War brought severe destruction and fires. The town hall in the former savings-bank building was damaged, and the municipal archive was lost. Today, the Kulturmeile trail and HAINFELD|MUSEUM interpret this past in the setting of the Gölsen Valley.",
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
    "title": "Hainfeld – historia y renacimiento en el valle del Gölsen | Europe Explorer",
    "description": "Descubre Hainfeld, en Baja Austria: su tradición metalúrgica, el congreso socialdemócrata de 1888–1889 y la reconstrucción tras 1945.",
    "kicker": "Una ciudad renacida en el valle del Gölsen",
    "lead": "Hainfeld une una larga tradición de trabajo del hierro con un encuentro político decisivo para la historia austríaca. Su centro también recuerda la destrucción y la reconstrucción al final de la Segunda Guerra Mundial.",
    "support": "Explora en el mapa de Europe Explorer el ayuntamiento, el centro histórico y el paisaje del valle del Gölsen.",
    "cta": "Explorar Hainfeld en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "Victor Adler presidió en Hainfeld el congreso de unificación de la socialdemocracia austríaca de 1888–1889.",
    "imageAlt": "El histórico ayuntamiento de Hainfeld en la plaza principal, construido en 1906–1907.",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "Una ciudad marcada por la política y la reconstrucción",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Hainfeld",
    "landmarksIntro": "Las guías independientes de los lugares más destacados se incorporarán gradualmente.",
    "emptyLandmarks": "Se están preparando páginas independientes sobre los monumentos de Hainfeld.",
    "story": "Hainfeld aparece en documentos desde 1122 y en 1180 ya figura como mercado en el valle del Gölsen. La siderurgia y la fabricación de guadañas marcaron su economía; las guadañas cruzadas pasaron al escudo concedido por Rodolfo II en 1583. La localidad adquirió relevancia política en 1888/89, cuando la posada Zehetner acogió, bajo Victor Adler, el congreso de unificación de la socialdemocracia austríaca. El antiguo mercado obtuvo el título de ciudad en 1928. El final de la Segunda Guerra Mundial trajo graves daños e incendios: el ayuntamiento, instalado en el antiguo edificio de la caja de ahorros, sufrió daños y el archivo municipal desapareció. Hoy, la ruta Kulturmeile y el HAINFELD|MUSEUM cuentan esta historia en el valle del Gölsen.",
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
    "title": "Hainfeld – histoire et renouveau dans le val de la Gölsen | Europe Explorer",
    "description": "Découvrez Hainfeld en Basse-Autriche : tradition métallurgique, congrès social-démocrate de 1888–1889 et reconstruction après 1945.",
    "kicker": "Une ville reconstruite dans le val de la Gölsen",
    "lead": "Hainfeld associe une longue tradition du travail du fer à un événement politique important pour l’Autriche. Son centre raconte aussi la destruction puis le renouveau à la fin de la Seconde Guerre mondiale.",
    "support": "Explorez sur la carte Europe Explorer la mairie, le centre historique et le paysage du val de la Gölsen.",
    "cta": "Explorer Hainfeld sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Victor Adler présida à Hainfeld le congrès d’unification de la social-démocratie autrichienne en 1888–1889.",
    "imageAlt": "L’hôtel de ville historique de Hainfeld sur la place principale, construit en 1906–1907.",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "Une ville entre histoire politique et reconstruction",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Hainfeld",
    "landmarksIntro": "Des guides dédiés aux lieux les plus importants de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments de Hainfeld sont en préparation.",
    "story": "Hainfeld est mentionné dès 1122 et apparaît comme marché du val de la Gölsen en 1180. Le travail du fer et la fabrication de faux ont marqué son économie ; les faux croisées figurent dans les armoiries accordées par Rodolphe II en 1583. Hainfeld acquit une portée politique en 1888/89, lorsque l’auberge Zehetner accueillit, sous Victor Adler, le congrès d’unification de la social-démocratie autrichienne. L’ancien bourg obtint le statut de ville en 1928. La fin de la Seconde Guerre mondiale apporta destructions et incendies. La mairie, installée dans l’ancien bâtiment de la caisse d’épargne, fut endommagée et les archives municipales disparurent. Aujourd’hui, la Kulturmeile et le HAINFELD|MUSEUM racontent ce passé dans le val de la Gölsen.",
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
    "title": "Hainfeld – storia e rinascita nella valle del Gölsen | Europe Explorer",
    "description": "Scopri Hainfeld in Bassa Austria: tradizione siderurgica, congresso socialdemocratico del 1888–1889 e ricostruzione dopo il 1945.",
    "kicker": "Una città rinata nella valle del Gölsen",
    "lead": "Hainfeld unisce una lunga tradizione nella lavorazione del ferro a un incontro politico che segnò la storia austriaca. Il centro racconta anche la distruzione e la rinascita alla fine della Seconda guerra mondiale.",
    "support": "Esplora sulla mappa di Europe Explorer il municipio, il centro storico e il paesaggio della valle del Gölsen.",
    "cta": "Esplora Hainfeld sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1888–1889 Victor Adler presiedette a Hainfeld il congresso di unificazione della socialdemocrazia austriaca.",
    "imageAlt": "Il municipio storico di Hainfeld sulla piazza principale, costruito nel 1906–1907.",
    "back": "Torna alla Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "storyTitle": "Una città tra storia politica e ricostruzione",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Hainfeld",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine autonome sui monumenti di Hainfeld sono in preparazione.",
    "story": "Hainfeld compare nelle fonti dal 1122 e nel 1180 è citata come mercato nella valle del Gölsen. La lavorazione del ferro e la produzione di falci hanno segnato l’economia locale; le falci incrociate entrarono nello stemma concesso da Rodolfo II nel 1583. Hainfeld assunse rilievo politico nel 1888/89, quando la locanda Zehetner ospitò, sotto Victor Adler, il congresso di unificazione della socialdemocrazia austriaca. L’antico mercato ottenne lo status di città nel 1928. La fine della Seconda guerra mondiale portò distruzioni e incendi: il municipio nell’ex edificio della cassa di risparmio fu danneggiato e l’archivio comunale andò perduto. Oggi la Kulturmeile e il museo HAINFELD|MUSEUM raccontano questa storia nella valle del Gölsen.",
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
    "title": "Hainfeld – geschiedenis en wederopbouw in het Gölsendal | Europe Explorer",
    "description": "Ontdek Hainfeld in Neder-Oostenrijk: ijzerbewerkingstraditie, het sociaaldemocratische congres van 1888–1889 en de wederopbouw na 1945.",
    "kicker": "Een stad die in het Gölsendal opnieuw opbloeide",
    "lead": "Hainfeld verbindt een lange traditie van ijzerbewerking met een politieke bijeenkomst die de Oostenrijkse geschiedenis mede vormgaf. Het centrum vertelt ook over verwoesting en wederopbouw aan het einde van de Tweede Wereldoorlog.",
    "support": "Ontdek op de kaart van Europe Explorer het stadhuis, de historische kern en het landschap van het Gölsendal.",
    "cta": "Ontdek Hainfeld op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Victor Adler leidde in 1888–1889 in Hainfeld het eenheidscongres van de Oostenrijkse sociaaldemocratie.",
    "imageAlt": "Het historische stadhuis van Hainfeld aan het centrale plein, gebouwd in 1906–1907.",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Een stad gevormd door politieke geschiedenis en wederopbouw",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Hainfeld",
    "landmarksIntro": "Speciale gidsen voor de belangrijkste plekken van de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Zelfstandige pagina’s over de bezienswaardigheden van Hainfeld worden voorbereid.",
    "story": "Hainfeld wordt al in 1122 genoemd en verschijnt in 1180 als marktplaats in het Gölsendal. IJzerbewerking en zeisenproductie bepaalden lange tijd de economie; gekruiste zeisen kwamen in het gemeentewapen dat Rudolf II in 1583 verleende. Hainfeld kreeg politieke betekenis in 1888/89. In herberg Zehetner vond onder leiding van Victor Adler het eenheidscongres van de Oostenrijkse sociaaldemocratie plaats. De voormalige marktplaats kreeg in 1928 stadsrechten. Het einde van de Tweede Wereldoorlog bracht zware verwoestingen en branden. Het stadhuis in het voormalige spaarbankgebouw raakte beschadigd en het gemeentearchief ging verloren. Tegenwoordig vertellen de Kulturmeile en het HAINFELD|MUSEUM dit verleden in het Gölsendal.",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Hainfeld</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Hainfeld', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Hainfeld', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Hainfeld</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4224" height="3080" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
