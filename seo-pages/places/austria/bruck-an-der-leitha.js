import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/bruck-an-der-leitha'
const DESTINATION_ID = 'at-bruck-an-der-leitha'
const CENTER = { lat: '48.02605', lon: '16.77935', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/f/f9/Bruck_an_der_Leitha_-_Schloss_Prugg_%283%29.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Bruck_an_der_Leitha_-_Schloss_Prugg_(3).JPG',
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
    "title": "Bruck an der Leitha – historické pohraniční město a zámek Prugg | Europe Explorer",
    "description": "Objevte Bruck an der Leitha: středověké hradby, zámek Prugg, Harrachpark a historické náměstí na někdejší hranici Rakouska a Uher.",
    "kicker": "Město na historické hranici u řeky Leithy",
    "lead": "Bruck an der Leitha vyrostl na důležitém přechodu přes řeku a dodnes si uchovává půdorys opevněného středověkého města. Nad historickým centrem se zvedá zámek Prugg s rozsáhlým Harrachparkem.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické jádro, hlavní náměstí i zámecký areál.",
    "cta": "Prozkoumat Bruck na mapě",
    "storyTitle": "Pohraniční město mezi pevností a zámeckým parkem",
    "story": "Bruck an der Leitha vyrostl u přechodu přes řeku Leithu, která po staletí tvořila hranici mezi Dolními Rakousy a Uhrami. Osada Ascherichsbrugge je doložena roku 1074, jako město se Bruck připomíná od roku 1239. Kolem roku 1200 zde vzniklo opevněné sídlo; zbytky hradeb a věží dodnes utvářejí historické jádro. Nad městem stojí Schloss Prugg, původně pevnost z 12. století. Rod Harrachů jej získal roku 1625 a proměnil v zámek, barokně přestavěl Johann Lukas von Hildebrandt; v 19. století získal tudorovskou podobu. K zámku přiléhá Harrachpark, anglický krajinářský park. Srdcem města je Hauptplatz s barokním kostelem Nejsvětější Trojice, mariánským sloupem a kašnami. Bruck tak připomíná pohraniční město, kde se potkával obchod, obrana a šlechtická reprezentace.",
    "factLabel": "Věděli jste?",
    "fact": "Podle města se dochovalo přibližně 80 % někdejšího opevnění, které stále vymezuje historické jádro.",
    "imageAlt": "Jihozápadní pohled na zámek Schloss Prugg v Bruck an der Leitha",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Brucku",
    "landmarksIntro": "Samostatné průvodce významnými památkami Brucku budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Brucku zatím připravujeme.",
    "distance": "přibližně",
    "back": "Zpět na Dolní Rakousko",
    "tag": "MAPA OBJEVŮ",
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
    "title": "Bruck an der Leitha – historische Grenzstadt und Schloss Prugg | Europe Explorer",
    "description": "Entdecken Sie Bruck an der Leitha: mittelalterliche Stadtmauern, Schloss Prugg, Harrachpark und den historischen Hauptplatz an der alten Grenze zu Ungarn.",
    "kicker": "Eine historische Grenzstadt an der Leitha",
    "lead": "Bruck an der Leitha entstand an einem wichtigen Flussübergang und bewahrt bis heute den Grundriss einer befestigten mittelalterlichen Stadt. Über der Altstadt erhebt sich Schloss Prugg mit dem weitläufigen Harrachpark.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie die Altstadt, den Hauptplatz und das Schlossareal.",
    "cta": "Bruck auf der Karte entdecken",
    "storyTitle": "Eine Grenzstadt zwischen Wehrmauern und Schlosspark",
    "story": "Bruck an der Leitha entstand an einem Übergang über die Leitha, zwischen Niederösterreich und Ungarn. Ascherichsbrugge ist 1074 erstmals belegt; 1239 wird Bruck als Stadt erwähnt. Um 1200 entstand eine befestigte Siedlung, deren Mauern prägen bis heute die Altstadt. Über der Stadt liegt Schloss Prugg, eine Burg des 12. Jahrhunderts. Die Familie Harrach erwarb es 1625 und baute es zum Schloss aus. Johann Lukas von Hildebrandt prägte den Barockumbau; im 19. Jahrhundert erhielt das Schloss Tudorstil-Elemente. Der angrenzende Harrachpark ist ein englischer Landschaftsgarten. Im Zentrum liegt der Hauptplatz mit Dreifaltigkeitskirche, Mariensäule und Brunnen. Bruck erzählt von einer Grenzstadt, in der Handel, Verteidigung und adelige Kultur aufeinandertrafen.",
    "factLabel": "Schon gewusst?",
    "fact": "Laut Stadtgemeinde sind rund 80 Prozent der historischen Befestigungsanlage bis heute erhalten.",
    "imageAlt": "Südwestansicht von Schloss Prugg in Bruck an der Leitha",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung – unabhängig von Regional- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten in Bruck an der Leitha",
    "landmarksIntro": "Eigene Guides zu bedeutenden Sehenswürdigkeiten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigene Seiten zu den Sehenswürdigkeiten von Bruck sind in Vorbereitung.",
    "distance": "ca.",
    "back": "Zurück zu Niederösterreich",
    "tag": "ENTDECKUNGSKARTE",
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
    "region": "Lower Austria",
    "country": "Austria",
    "title": "Bruck an der Leitha – a historic frontier town and Prugg Castle | Europe Explorer",
    "description": "Discover Bruck an der Leitha: medieval fortifications, Prugg Castle, Harrachpark and the historic main square on the former Austrian-Hungarian border.",
    "kicker": "A historic frontier town on the River Leitha",
    "lead": "Bruck an der Leitha grew around an important crossing of the River Leitha and still preserves the layout of a fortified medieval town. Prugg Castle and its extensive Harrachpark rise beside the historic centre.",
    "support": "Explore the old town, main square and castle grounds on the Europe Explorer map.",
    "cta": "Explore Bruck on the map",
    "storyTitle": "A frontier town between fortress walls and a castle garden",
    "story": "Bruck an der Leitha grew beside a crossing of the River Leitha, on the Lower Austrian-Hungarian border. The settlement, recorded as Ascherichsbrugge in 1074, is first described as a town in 1239. Around 1200, a fortified town took shape; parts of its walls still frame the old centre. Above the town stands Schloss Prugg, a stronghold dating from the twelfth century. The Harrach family acquired the estate in 1625 and rebuilt it. Johann Lukas von Hildebrandt shaped its Baroque form; in the nineteenth century it was remodelled in a romantic Tudor style. The adjoining Harrachpark is an English landscape garden. The old town’s Hauptplatz features the Baroque Church of the Holy Trinity, a Marian column and fountains. Bruck recalls a frontier town shaped by trade and aristocratic life.",
    "factLabel": "Did you know?",
    "fact": "The town says that around 80 per cent of its historic fortifications have survived and still define the old centre.",
    "imageAlt": "Southwest view of Prugg Castle in Bruck an der Leitha",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight closest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Places and landmarks in Bruck an der Leitha",
    "landmarksIntro": "Dedicated guides to the town’s major landmarks will be added gradually.",
    "emptyLandmarks": "Standalone landmark pages for Bruck are being prepared.",
    "distance": "approx.",
    "back": "Back to Lower Austria",
    "tag": "DISCOVERY MAP",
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
    "title": "Bruck an der Leitha – ciudad fronteriza histórica y castillo Prugg | Europe Explorer",
    "description": "Descubre Bruck an der Leitha: murallas medievales, castillo Prugg, Harrachpark y la plaza histórica junto a la antigua frontera con Hungría.",
    "kicker": "Una ciudad histórica junto al río Leitha",
    "lead": "Bruck an der Leitha nació junto a un importante paso sobre el río Leitha y conserva el trazado de una ciudad medieval fortificada. El castillo Prugg y el extenso Harrachpark dominan el entorno del casco antiguo.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, la plaza principal y el recinto del castillo.",
    "cta": "Explorar Bruck en el mapa",
    "storyTitle": "Una ciudad fronteriza entre murallas y jardines señoriales",
    "story": "Bruck an der Leitha creció junto a un paso sobre el río Leitha, en la frontera entre Baja Austria y Hungría. El asentamiento aparece como Ascherichsbrugge en 1074 y se menciona como ciudad en 1239. Hacia 1200 se construyó una ciudad fortificada; parte de sus murallas aún rodea el casco antiguo. Sobre la ciudad se alza Schloss Prugg, una fortaleza medieval. La familia Harrach adquirió la propiedad en 1625 y lo convirtió en palacio. Johann Lukas von Hildebrandt dirigió la reforma barroca; en el siglo XIX adquirió rasgos románticos de estilo Tudor. El Harrachpark, junto al palacio, es un jardín paisajístico inglés. La Hauptplatz reúne la iglesia barroca de la Santísima Trinidad, una columna mariana y fuentes. Bruck recuerda una ciudad fronteriza de comercio y poder señorial.",
    "factLabel": "¿Sabías que…?",
    "fact": "Según el municipio, se conserva cerca del 80 % del antiguo sistema de fortificaciones de la ciudad.",
    "imageAlt": "Vista suroeste del castillo Prugg en Bruck an der Leitha",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.",
    "landmarksHeading": "Lugares de interés de Bruck an der Leitha",
    "landmarksIntro": "Las guías dedicadas a los principales monumentos de la ciudad se incorporarán gradualmente.",
    "emptyLandmarks": "Las páginas independientes de monumentos de Bruck están en preparación.",
    "distance": "aprox.",
    "back": "Volver a Baja Austria",
    "tag": "MAPA DE DESCUBRIMIENTOS",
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
    "title": "Bruck an der Leitha – ville frontière historique et château de Prugg | Europe Explorer",
    "description": "Découvrez Bruck an der Leitha : remparts médiévaux, château de Prugg, Harrachpark et place historique sur l’ancienne frontière austro-hongroise.",
    "kicker": "Une ville historique au bord de la Leitha",
    "lead": "Bruck an der Leitha s’est développée autour d’un passage important sur la Leitha et conserve le plan d’une ville médiévale fortifiée. Le château de Prugg et le vaste Harrachpark dominent les abords du centre historique.",
    "support": "Explorez le centre ancien, la place principale et le domaine du château sur la carte Europe Explorer.",
    "cta": "Explorer Bruck sur la carte",
    "storyTitle": "Une ville frontière entre remparts et parc de château",
    "story": "Bruck an der Leitha s’est développée près d’un passage sur la Leitha, à la frontière austro-hongroise. Le lieu apparaît en 1074 sous le nom d’Ascherichsbrugge ; Bruck est mentionnée comme ville en 1239. Vers 1200, une cité fortifiée fut aménagée ; ses remparts marquent encore le centre. Au-dessus de la ville se trouve le château de Prugg, une forteresse médiévale. La famille Harrach acquit le domaine en 1625 et le transforma. Johann Lukas von Hildebrandt signa sa transformation baroque ; au XIXe siècle, le château adopta le style Tudor. Le Harrachpark voisin est un jardin paysager à l’anglaise. La Hauptplatz réunit l’église de la Sainte-Trinité, une colonne mariale et des fontaines. Bruck évoque une ville de frontière et de pouvoir aristocratique.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La commune indique qu’environ 80 % de l’ancien système de fortifications est encore conservé.",
    "imageAlt": "Vue sud-ouest du château de Prugg à Bruck an der Leitha",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Bruck an der Leitha",
    "landmarksIntro": "Des guides consacrés aux principaux monuments de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments de Bruck sont en préparation.",
    "distance": "env.",
    "back": "Retour en Basse-Autriche",
    "tag": "CARTE DE DÉCOUVERTE",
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
    "title": "Bruck an der Leitha – città di confine e castello di Prugg | Europe Explorer",
    "description": "Scopri Bruck an der Leitha: mura medievali, castello di Prugg, Harrachpark e piazza storica sull’antico confine tra Austria e Ungheria.",
    "kicker": "Una città storica sulle rive della Leitha",
    "lead": "Bruck an der Leitha nacque presso un importante attraversamento del fiume Leitha e conserva ancora l’impianto di una città medievale fortificata. Il castello di Prugg e il vasto Harrachpark dominano il centro storico.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico, la piazza principale e il complesso del castello.",
    "cta": "Esplora Bruck sulla mappa",
    "storyTitle": "Una città di confine tra mura e giardini nobiliari",
    "story": "Bruck an der Leitha si sviluppò presso un passaggio sul fiume Leitha, sull’antico confine tra Bassa Austria e Ungheria. L’insediamento è citato nel 1074 come Ascherichsbrugge e viene indicato come città nel 1239. Intorno al 1200 nacque una città fortificata; resti delle mura segnano ancora il centro. Sopra la città sorge Schloss Prugg, una fortezza del XII secolo. La famiglia Harrach acquistò la proprietà nel 1625 e ne fece una residenza. Johann Lukas von Hildebrandt ne curò la veste barocca; nell’Ottocento il castello fu rinnovato in stile Tudor. Il vicino Harrachpark è un giardino paesaggistico all’inglese. La Hauptplatz ospita la chiesa della Santissima Trinità, una colonna mariana e fontane. Bruck conserva la memoria di una città di confine, commercio e cultura aristocratica.",
    "factLabel": "Lo sapevi?",
    "fact": "Secondo il comune, è conservato circa l’80 per cento dell’antico sistema di fortificazioni.",
    "imageAlt": "Veduta sud-occidentale del castello Prugg a Bruck an der Leitha",
    "relatedHeading": "Continua a esplorare l’Europa",
    "relatedIntro": "Le altre otto destinazioni più vicine in linea d’aria, senza considerare i confini regionali o nazionali.",
    "landmarksHeading": "Luoghi e monumenti di Bruck an der Leitha",
    "landmarksIntro": "Le guide dedicate ai principali monumenti della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine autonome dei monumenti di Bruck sono in preparazione.",
    "distance": "circa",
    "back": "Torna alla Bassa Austria",
    "tag": "MAPPA DELLE SCOPERTE",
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
    "title": "Bruck an der Leitha – historische grensstad en Schloss Prugg | Europe Explorer",
    "description": "Ontdek Bruck an der Leitha: middeleeuwse stadsmuren, Schloss Prugg, Harrachpark en het historische plein aan de vroegere grens met Hongarije.",
    "kicker": "Een historische stad aan de rivier de Leitha",
    "lead": "Bruck an der Leitha ontstond bij een belangrijke oversteek van de rivier de Leitha en heeft nog steeds de structuur van een versterkte middeleeuwse stad. Schloss Prugg en het uitgestrekte Harrachpark liggen naast het historische centrum.",
    "support": "Verken op de Europe Explorer-kaart de oude stad, het centrale plein en het kasteelterrein.",
    "cta": "Ontdek Bruck op de kaart",
    "storyTitle": "Een grensstad tussen vestingmuren en kasteeltuinen",
    "story": "Bruck an der Leitha groeide bij een oversteek van de rivier de Leitha, op de historische grens van Neder-Oostenrijk en Hongarije. De plaats wordt in 1074 vermeld als Ascherichsbrugge en in 1239 als stad aangeduid. Rond 1200 werd een versterkte stad aangelegd; delen van de muren zijn nog zichtbaar. Boven de stad ligt Schloss Prugg, een burcht uit de twaalfde eeuw. De familie Harrach verwierf het domein in 1625 en verbouwde het tot slot. Johann Lukas von Hildebrandt bepaalde de barokke vorm; in de negentiende eeuw kreeg het kasteel Tudorstijl-elementen. Het aangrenzende Harrachpark is een Engelse landschapstuin. Het Hauptplatz heeft de Drievuldigheidskerk, een Mariakolom en fonteinen. Bruck vertelt het verhaal van een grensstad waar handel, verdediging en adellijke cultuur samenkwamen.",
    "factLabel": "Wist je dat?",
    "fact": "Volgens de gemeente is ongeveer 80 procent van de vroegere stadsversterking bewaard gebleven.",
    "imageAlt": "Zuidwestelijk aanzicht van Schloss Prugg in Bruck an der Leitha",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen in vogelvlucht, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden in Bruck an der Leitha",
    "landmarksIntro": "Eigen gidsen voor de belangrijkste bezienswaardigheden van de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Zelfstandige pagina’s over bezienswaardigheden van Bruck worden voorbereid.",
    "distance": "ca.",
    "back": "Terug naar Neder-Oostenrijk",
    "tag": "ONTDEKKINGSKAART",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Bruck an der Leitha</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Bruck an der Leitha', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Bruck an der Leitha', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Bruck an der Leitha</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4640" height="2712" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
