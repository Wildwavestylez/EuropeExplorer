import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/vordernberg'
const DESTINATION_ID = 'at-vordernberg'
const CENTER = { lat: '47.4869', lon: '14.9946', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Vordernberg historic town on the Styrian Iron Road: seven localized SSR variants and map deep link.
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Radwerk_IV%2C_Vordernberg.jpg/960px-Radwerk_IV%2C_Vordernberg.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Radwerk_IV,_Vordernberg.jpg",
  "author": "E.mil.mil",
  "license": "CC BY-SA 3.0 AT",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/at/"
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
    "title": "Vordernberg – historické hornické městečko a Radwerk IV | Europe Explorer",
    "description": "Objevte Vordernberg pod Štýrským Erzbergem: čtrnáct historických Radwerke, hornickou tradici a Radwerk IV, zachovaný dřevouhelný vysoký pecní provoz a muzeum.",
    "kicker": "Hornické městečko, kde železo utvářelo krajinu",
    "lead": "Vordernberg leží pod Štýrským Erzbergem, v krajině, kde po staletí pracovaly vodou poháněné železářské hutě. Radwerk IV uchovává jejich techniku i příběh lidí, kteří železo vyráběli.",
    "support": "Prozkoumejte Vordernberg, Radwerk IV a historická místa Štýrské železné cesty přímo na mapě Europe Exploreru.",
    "cta": "Prozkoumat Vordernberg na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Vordernberg míval čtrnáct Radwerke; Radwerk IV je dnes muzeem dochovaným včetně původního zařízení.",
    "imageAlt": "Radwerk IV, historická dřevouhelná vysoká pec a muzeum ve Vordernbergu.",
    "back": "Zpět na průvodce Štýrskem",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Železná cesta a zachovaný vysoký pecní provoz",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Objevujte další místa v okolí i napříč Evropou.",
    "landmarksHeading": "Památky a místa Vordernbergu",
    "landmarksIntro": "Samostatné průvodce hlavními památkami města budou přidávány postupně",
    "story": "Vordernberg vznikal tam, kde se ruda z nedalekého Štýrského Erzbergu tavila na železo. Podél potoka Vordernberger Bach využívaly hutě vodní kola k pohonu měchů a kladiv. V 15. století se provozy přesunuly do dnešního městečka; postupně tu vzniklo čtrnáct Radwerke a Vordernberg se stal významným centrem výroby železa. Roku 1453 získal tržní práva. Arcivévoda Jan později podporoval modernizaci železářství a roku 1840 založil báňskou a hutnickou školu, z níž se vyvinula Montanuniversität v Leobenu. Radwerk IV byl přestavěn roku 1846, odstaven v roce 1911 a jako muzeum otevřen roku 1959. Zachovaný dřevouhelný vysoký pecní provoz ukazuje historickou technologii i každodenní práci hutníků. Jeho vodní kolo, pražírna rudy i odlévací hala zachovávají příběh průmyslové krajiny.",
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
    "title": "Vordernberg – historischer Bergbauort mit Radwerk IV | Europe Explorer",
    "description": "Entdecken Sie Vordernberg am Steirischen Erzberg: die Geschichte der vierzehn Radwerke und Radwerk IV, den erhaltenen Holzkohlehochofen mit Museum.",
    "kicker": "Ein Bergbauort, dessen Landschaft vom Eisen geprägt ist",
    "lead": "Vordernberg liegt unter dem Steirischen Erzberg, in einer Gegend, in der jahrhundertelang wasserbetriebene Eisenhütten arbeiteten. Radwerk IV bewahrt ihre Technik und die Geschichte der Menschen, die Eisen erzeugten.",
    "support": "Entdecken Sie Vordernberg, Radwerk IV und die historischen Orte der Steirischen Eisenstraße auf der Europe-Explorer-Karte.",
    "cta": "Vordernberg auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Vordernberg besaß einst vierzehn Radwerke; Radwerk IV ist heute samt historischer Ausstattung ein Museum.",
    "imageAlt": "Radwerk IV, der historische Holzkohlehochofen und das Museum in Vordernberg.",
    "back": "Zurück zum Steiermark-Guide",
    "distance": "etwa",
    "tag": "KARTENENTDECKUNG",
    "storyTitle": "Eisenstraße und ein vollständig erhaltenes Hüttenwerk",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Entdecken Sie weitere Orte in der Umgebung und in Europa.",
    "landmarksHeading": "Sehenswürdigkeiten in Vordernberg",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Sehenswürdigkeiten des Ortes werden nach und nach ergänzt",
    "story": "Vordernberg wuchs dort, wo das Erz des nahen Steirischen Erzbergs zu Eisen verhüttet wurde. Entlang des Vordernberger Baches nutzten die Schmelzwerke Wasserräder, um Gebläse und Hämmer anzutreiben. Im 15. Jahrhundert verlegte man die Hütten in den heutigen Markt; bald prägten vierzehn Radwerke den Ort und machten ihn zu einem wichtigen Zentrum der Eisenproduktion. 1453 erhielt Vordernberg das Marktrecht. Erzherzog Johann unterstützte später die Modernisierung des Eisenwesens und gründete 1840 eine Berg- und Hüttenlehranstalt, aus der sich die Montanuniversität Leoben entwickelte. Das Radwerk IV wurde 1846 neu errichtet, 1911 stillgelegt und 1959 als Museum eröffnet. Die vollständig erhaltene Anlage macht die alte Schmelztechnik anschaulich.",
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
    "title": "Vordernberg – historic ironmaking town and Radwerk IV | Europe Explorer",
    "description": "Explore Vordernberg below the Styrian Erzberg: the story of fourteen ironworks and Radwerk IV, a preserved charcoal blast furnace and museum.",
    "kicker": "A mining town shaped by centuries of ironmaking",
    "lead": "Vordernberg lies below the Styrian Erzberg, in a landscape where water-powered ironworks operated for centuries. Radwerk IV preserves their technology and the story of the people who made iron.",
    "support": "Explore Vordernberg, Radwerk IV and historic sites along the Styrian Iron Road on the Europe Explorer map.",
    "cta": "Explore Vordernberg on the map",
    "factLabel": "Did you know?",
    "fact": "Vordernberg once had fourteen Radwerke; Radwerk IV survives as a museum with its historic equipment.",
    "imageAlt": "Radwerk IV, the historic charcoal blast furnace and museum in Vordernberg.",
    "back": "Back to the Styria guide",
    "distance": "about",
    "tag": "DISCOVERY MAP",
    "storyTitle": "The Iron Road and a preserved historic furnace works",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "Discover more places nearby and across Europe.",
    "landmarksHeading": "Landmarks and places in Vordernberg",
    "landmarksIntro": "Dedicated guides to the town’s major landmarks will be added over time",
    "story": "Vordernberg grew where ore from the nearby Styrian Erzberg was smelted into iron. Along the Vordernberger Bach, ironworks used water wheels to power bellows and hammers. In the 15th century, the works moved into today’s market town; eventually fourteen Radwerke shaped the settlement and made it a major centre of iron production. Vordernberg received market rights in 1453. Archduke Johann later helped modernise the iron industry and founded a mining and metallurgy school here in 1840, an institution that developed into Leoben’s mining university. Radwerk IV was rebuilt in 1846, shut down in 1911 and opened as a museum in 1959. Its intact charcoal furnace and equipment bring the historic smelting process to life.",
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
    "title": "Vordernberg – pueblo histórico del hierro y Radwerk IV | Europe Explorer",
    "description": "Descubra Vordernberg bajo el Erzberg de Estiria: la historia de catorce ferrerías y Radwerk IV, un alto horno de carbón vegetal conservado como museo.",
    "kicker": "Un pueblo minero marcado por siglos de producción de hierro",
    "lead": "Vordernberg se encuentra bajo el Erzberg de Estiria, en un paisaje donde durante siglos funcionaron ferrerías movidas por agua. Radwerk IV conserva su tecnología y la historia de quienes producían hierro.",
    "support": "Explore Vordernberg, Radwerk IV y los lugares históricos de la Ruta del Hierro de Estiria en el mapa de Europe Explorer.",
    "cta": "Explorar Vordernberg en el mapa",
    "factLabel": "¿Sabía que…?",
    "fact": "Vordernberg llegó a tener catorce Radwerke; Radwerk IV conserva hoy sus instalaciones históricas como museo.",
    "imageAlt": "Radwerk IV, el antiguo alto horno de carbón vegetal y museo de Vordernberg.",
    "back": "Volver a la guía de Estiria",
    "distance": "aproximadamente",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "La Ruta del Hierro y una ferrería histórica conservada",
    "relatedHeading": "Siga descubriendo Europa",
    "relatedIntro": "Descubra otros lugares cercanos y de toda Europa.",
    "landmarksHeading": "Monumentos y lugares de Vordernberg",
    "landmarksIntro": "Se añadirán progresivamente guías propias de los principales monumentos del pueblo",
    "story": "Vordernberg creció donde se fundía el mineral del cercano Erzberg de Estiria para producir hierro. A lo largo del arroyo Vordernberger Bach, las ferrerías utilizaban ruedas hidráulicas para accionar fuelles y martillos. En el siglo XV, las instalaciones se trasladaron al actual núcleo urbano; con el tiempo, catorce Radwerke dieron forma al lugar y lo convirtieron en un importante centro siderúrgico. En 1453 Vordernberg obtuvo derechos de mercado. Más tarde, el archiduque Juan impulsó la modernización de la industria del hierro y fundó en 1840 una escuela de minería y metalurgia, precursora de la Universidad de Minería de Leoben. Radwerk IV fue reconstruido en 1846, dejó de funcionar en 1911 y abrió como museo en 1959. Su horno y maquinaria conservados muestran cómo se fundía el hierro.",
    "typeLabels": {
      "city": "Pueblo",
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
    "title": "Vordernberg – bourg historique du fer et Radwerk IV | Europe Explorer",
    "description": "Découvrez Vordernberg au pied de l’Erzberg styrien : l’histoire des quatorze forges et le Radwerk IV, haut-fourneau au charbon de bois préservé en musée.",
    "kicker": "Un bourg minier façonné par des siècles de production du fer",
    "lead": "Vordernberg se situe au pied de l’Erzberg styrien, dans un paysage où des forges hydrauliques ont fonctionné pendant des siècles. Le Radwerk IV conserve leur technique et la mémoire des ouvriers du fer.",
    "support": "Explorez Vordernberg, le Radwerk IV et les sites historiques de la Route du fer de Styrie sur la carte Europe Explorer.",
    "cta": "Explorer Vordernberg sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Vordernberg comptait autrefois quatorze Radwerke ; le Radwerk IV est aujourd’hui un musée avec ses équipements historiques.",
    "imageAlt": "Le Radwerk IV, ancien haut-fourneau au charbon de bois et musée de Vordernberg.",
    "back": "Retour au guide de Styrie",
    "distance": "environ",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "La Route du fer et une forge historique préservée",
    "relatedHeading": "Continuer à découvrir l’Europe",
    "relatedIntro": "Découvrez d’autres lieux des environs et de toute l’Europe.",
    "landmarksHeading": "Monuments et lieux de Vordernberg",
    "landmarksIntro": "Des guides dédiés aux principaux monuments du bourg seront ajoutés progressivement",
    "story": "Vordernberg se développa là où le minerai du proche Erzberg styrien était fondu pour produire du fer. Le long du Vordernberger Bach, les ateliers utilisaient des roues hydrauliques pour actionner soufflets et marteaux. Au XVe siècle, les installations furent déplacées vers le bourg actuel ; quatorze Radwerke finirent par façonner le lieu et en faire un centre important de la sidérurgie. Vordernberg obtint le droit de marché en 1453. Plus tard, l’archiduc Jean favorisa la modernisation de l’industrie du fer et fonda en 1840 une école des mines et de la métallurgie, à l’origine de l’Université des mines de Leoben. Le Radwerk IV fut reconstruit en 1846, arrêté en 1911 puis transformé en musée en 1959. Son four et ses équipements conservés racontent l’ancien procédé sidérurgique.",
    "typeLabels": {
      "city": "Bourg",
      "landmark": "Monument",
      "region": "Région",
      "natural_place": "Site naturel",
      "historic_area": "Zone historique",
      "museum": "Musée",
      "other": "Lieu à découvrir"
    }
  },
  "it": {
    "locale": "it_AT",
    "region": "Stiria",
    "country": "Austria",
    "title": "Vordernberg – borgo storico del ferro e Radwerk IV | Europe Explorer",
    "description": "Scoprite Vordernberg ai piedi dell’Erzberg stiriano: la storia delle quattordici ferriere e il Radwerk IV, altoforno a carbone di legna conservato come museo.",
    "kicker": "Un borgo minerario segnato da secoli di produzione del ferro",
    "lead": "Vordernberg sorge ai piedi dell’Erzberg stiriano, in un paesaggio dove per secoli operarono ferriere alimentate dall’acqua. Il Radwerk IV conserva la loro tecnologia e la storia di chi produceva ferro.",
    "support": "Esplorate Vordernberg, il Radwerk IV e i luoghi storici della Strada del Ferro della Stiria sulla mappa Europe Explorer.",
    "cta": "Esplora Vordernberg sulla mappa",
    "factLabel": "Lo sapevate?",
    "fact": "Vordernberg contava un tempo quattordici Radwerke; oggi il Radwerk IV è un museo con le attrezzature storiche conservate.",
    "imageAlt": "Il Radwerk IV, antico altoforno a carbone di legna e museo di Vordernberg.",
    "back": "Torna alla guida della Stiria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "storyTitle": "La Strada del Ferro e un’antica ferriera conservata",
    "relatedHeading": "Continuate a scoprire l’Europa",
    "relatedIntro": "Scoprite altri luoghi nei dintorni e in tutta Europa.",
    "landmarksHeading": "Monumenti e luoghi di Vordernberg",
    "landmarksIntro": "Guide dedicate ai principali monumenti del borgo saranno aggiunte gradualmente",
    "story": "Vordernberg crebbe nel luogo in cui il minerale del vicino Erzberg stiriano veniva fuso per produrre ferro. Lungo il torrente Vordernberger Bach, le ferriere utilizzavano ruote idrauliche per azionare mantici e martelli. Nel XV secolo gli impianti furono trasferiti nell’attuale centro del paese; nel tempo quattordici Radwerke caratterizzarono l’abitato, rendendolo un importante polo siderurgico. Nel 1453 Vordernberg ottenne il diritto di mercato. In seguito l’arciduca Giovanni promosse la modernizzazione dell’industria del ferro e fondò nel 1840 una scuola mineraria e metallurgica, da cui si sviluppò l’Università mineraria di Leoben. Il Radwerk IV fu ricostruito nel 1846, fermato nel 1911 e aperto come museo nel 1959. Il forno e gli impianti mostrano l’antico processo siderurgico.",
    "typeLabels": {
      "city": "Borgo",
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
    "title": "Vordernberg – historisch ijzerdorp en Radwerk IV | Europe Explorer",
    "description": "Ontdek Vordernberg onder de Styrian Erzberg: de geschiedenis van veertien ijzerhutten en Radwerk IV, een bewaard gebleven houtskoolhoogoven en museum.",
    "kicker": "Een mijnbouwplaats gevormd door eeuwen ijzerproductie",
    "lead": "Vordernberg ligt onder de Styrian Erzberg, in een landschap waar eeuwenlang ijzerhutten met waterkracht werkten. Radwerk IV bewaart hun techniek en het verhaal van de mensen die ijzer maakten.",
    "support": "Verken Vordernberg, Radwerk IV en historische plekken langs de Styrian Iron Road op de Europe Explorer-kaart.",
    "cta": "Ontdek Vordernberg op de kaart",
    "factLabel": "Wist u dat?",
    "fact": "Vordernberg telde ooit veertien Radwerke; Radwerk IV is nu een museum met de historische uitrusting.",
    "imageAlt": "Radwerk IV, de historische houtskoolhoogoven en het museum in Vordernberg.",
    "back": "Terug naar de Stiermarken-gids",
    "distance": "ongeveer",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "De IJzerroute en een bewaard gebleven historische hoogoven",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "Ontdek meer plaatsen in de omgeving en in heel Europa.",
    "landmarksHeading": "Bezienswaardigheden in Vordernberg",
    "landmarksIntro": "Eigen gidsen voor de belangrijkste monumenten van het dorp worden geleidelijk toegevoegd",
    "story": "Vordernberg groeide op de plek waar het erts uit de nabijgelegen Styrian Erzberg tot ijzer werd gesmolten. Langs de Vordernberger Bach gebruikten de smelterijen waterraderen om blaasbalgen en hamers aan te drijven. In de 15e eeuw verhuisden de bedrijven naar de huidige markt; uiteindelijk bepaalden veertien Radwerke het dorpsbeeld en werd Vordernberg een belangrijk centrum van ijzerproductie. In 1453 kreeg het marktrechten. Aartshertog Johann stimuleerde later de modernisering van de ijzerindustrie en stichtte in 1840 een mijnbouw- en metallurgieschool, waaruit de mijnbouwuniversiteit van Leoben voortkwam. Radwerk IV werd in 1846 herbouwd, in 1911 stilgelegd en in 1959 als museum geopend. De houtskoolhoogoven en bewaarde installaties tonen hoe het ijzer vroeger werd gesmolten.",
    "typeLabels": {
      "city": "Plaats",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurplek",
      "historic_area": "Historisch gebied",
      "museum": "Museum",
      "other": "Ontdekplek"
    }
  }
};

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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Vordernberg</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Vordernberg', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.4869, longitude: 14.9946 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Vordernberg', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Vordernberg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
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
