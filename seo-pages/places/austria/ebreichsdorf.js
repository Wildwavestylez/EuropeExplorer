import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/ebreichsdorf'
const DESTINATION_ID = 'at-ebreichsdorf'
const CENTER = { lat: '47.962430', lon: '16.399633', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Ebreichsdorf city landing page: seven localized SSR variants and map deep link.
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/c/cd/Ebreichsdorf_Castle_01.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Ebreichsdorf_Castle_01.jpg',
  author: 'Herzi Pinki',
  license: 'CC BY-SA 3.0 AT',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/at/'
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
    "title": "Ebreichsdorf – vodní zámek a průmyslové dědictví Vídeňské pánve | Europe Explorer",
    "description": "Objevte Ebreichsdorf: vodní zámek s kořeny ve 13. století, historické textilní továrny, staré centrum i sklářské umění ve Weigelsdorfu.",
    "kicker": "Město, v němž se potkává vodní hrad a průmyslová minulost",
    "lead": "Jen kousek od Vídně vypráví Ebreichsdorf příběh vodního zámku, textilních manufaktur a proměny někdejšího venkovského sídla v moderní dolnorakouské město.",
    "support": "Na mapě Europe Exploreru prozkoumejte historické centrum, zámecký areál i místa spojená s textilní a sklářskou tradicí.",
    "cta": "Prozkoumat Ebreichsdorf na mapě",
    "storyTitle": "Od středověké vodní pevnosti k městu textilu",
    "factLabel": "Věděli jste?",
    "fact": "Ebreichsdorf získal městská práva teprve v roce 2001; tržním městečkem byl už od roku 1912.",
    "imageAlt": "Historická budova vodního zámku Ebreichsdorf s dlouhou střechou a kamennou fasádou",
    "back": "Zpět na Dolní Rakousko",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Ebreichsdorfu",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Ebreichsdorfu zatím připravujeme.",
    "story": "Ebreichsdorf leží ve Vídeňské pánvi, v krajině kdysi formované mokřady. Jako Iberrichesdorf je doložen už roku 1120. Nejvýraznější památkou je vodní zámek s počátky v polovině 13. století. Pevnost chráněná bažinatým terénem stála na pomezí rakouských zemí a Uher; po středověkých konfliktech byla obnovena jako renesanční sídlo. Město však formovala i textilní výroba. V 18. století zde vznikaly manufaktury a roku 1837 bavlnářská přádelna. Průmyslovou minulost připomíná dnešní radnice, původně továrna na prýmky a stuhy z roku 1902. Zachovala si cihlovou architekturu i turbínovou technologii. Ebreichsdorf byl tržním městečkem od roku 1912 a městská práva získal roku 2001. K místní identitě patří také sklářské umění ve Weigelsdorfu a muzeum v Unterwaltersdorfu.",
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
    "title": "Ebreichsdorf – Wasserschloss und Textilgeschichte im Wiener Becken | Europe Explorer",
    "description": "Entdecken Sie Ebreichsdorf: ein Wasserschloss aus dem 13. Jahrhundert, historische Textilbetriebe, das alte Zentrum und Glaskunst in Weigelsdorf.",
    "kicker": "Eine Stadt zwischen Wasserburg und Industriegeschichte",
    "lead": "Unweit von Wien erzählt Ebreichsdorf von einer mittelalterlichen Wasserburg, frühen Textilmanufakturen und dem Wandel eines ländlichen Ortes zur jungen Stadt Niederösterreichs.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das historische Zentrum, das Schloss und Orte der Textil- und Glastradition.",
    "cta": "Ebreichsdorf auf der Karte entdecken",
    "storyTitle": "Von der mittelalterlichen Wasserburg zur Textilstadt",
    "factLabel": "Schon gewusst?",
    "fact": "Ebreichsdorf erhielt das Stadtrecht erst 2001; bereits seit 1912 war der Ort Marktgemeinde.",
    "imageAlt": "Historischer Gebäudeflügel des Wasserschlosses Ebreichsdorf mit langem Ziegeldach und steinerner Fassade",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten in Ebreichsdorf",
    "landmarksIntro": "Eigene Führer zu wichtigen Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigene Seiten zu den Sehenswürdigkeiten von Ebreichsdorf sind in Vorbereitung.",
    "story": "Ebreichsdorf liegt im Wiener Becken, einer einst von Feuchtgebieten geprägten Landschaft. Als Iberrichesdorf ist der Ort seit 1120 belegt. Das markanteste Bauwerk ist das Wasserschloss mit Ursprüngen in der Mitte des 13. Jahrhunderts. Die durch sumpfiges Gelände geschützte Festung lag an der Grenze zu Ungarn und wurde nach mittelalterlichen Konflikten als Renaissanceanlage wiederhergestellt. Auch die Textilproduktion prägte den Ort: Im 18. Jahrhundert entstanden Manufakturen, 1837 kam eine Baumwollspinnerei hinzu. Das heutige Rathaus erinnert daran. Es wurde 1902 als Börtel- und Litzenfabrik errichtet und bewahrt Ziegelarchitektur sowie Turbinentechnik. Zur heutigen Identität gehören auch die Glaskunst in Weigelsdorf und das Heimatmuseum in Unterwaltersdorf.",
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
    "title": "Ebreichsdorf – a moated castle and textile heritage in the Vienna Basin | Europe Explorer",
    "description": "Discover Ebreichsdorf: a moated castle rooted in the 13th century, historic textile works, an industrial town hall and glass art in Weigelsdorf.",
    "kicker": "A town shaped by a moated castle and industrial heritage",
    "lead": "A short distance from Vienna, Ebreichsdorf brings together a medieval water castle, early textile manufacturing and the story of a rural settlement that became a modern Lower Austrian town.",
    "support": "Explore the historic centre, castle grounds and places connected with the town’s textile and glassmaking traditions on the Europe Explorer map.",
    "cta": "Explore Ebreichsdorf on the map",
    "storyTitle": "From medieval stronghold to textile town",
    "factLabel": "Did you know?",
    "fact": "Ebreichsdorf became a town only in 2001; it had already held market-town status since 1912.",
    "imageAlt": "Historic wing of Ebreichsdorf moated castle with a long tiled roof and stone facade",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Ebreichsdorf",
    "landmarksIntro": "Dedicated guides to the town’s notable places will be added over time.",
    "emptyLandmarks": "Dedicated landmark pages for Ebreichsdorf are being prepared.",
    "story": "Ebreichsdorf lies in the Vienna Basin, a landscape once shaped by wetlands. The settlement is documented as Iberrichesdorf in 1120. Its best-known landmark is the moated castle, whose recorded origins reach back to the mid-thirteenth century. Protected by marshy ground, it stood on the frontier with Hungary and was rebuilt as a Renaissance residence after medieval conflicts. Textile production also shaped the town: manufactories developed in the eighteenth century, followed by a cotton-spinning mill in 1837. The present town hall preserves this industrial memory. Built in 1902 as a factory for braids and ribbons, it retains its brick architecture and turbine technology. Its identity today also includes glass art in Weigelsdorf and the local-history museum in Unterwaltersdorf.",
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
    "title": "Ebreichsdorf – castillo de agua y pasado textil en la cuenca de Viena | Europe Explorer",
    "description": "Descubre Ebreichsdorf: un castillo de agua con orígenes en el siglo XIII, antiguas fábricas textiles, un ayuntamiento industrial y arte del vidrio en Weigelsdorf.",
    "kicker": "Una ciudad entre un castillo de agua y la historia industrial",
    "lead": "Cerca de Viena, Ebreichsdorf reúne un castillo medieval rodeado de agua, antiguas manufacturas textiles y la transformación de un núcleo rural en una joven ciudad de Baja Austria.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, el castillo y los lugares ligados a la tradición textil y vidriera.",
    "cta": "Explorar Ebreichsdorf en el mapa",
    "storyTitle": "De fortaleza medieval a ciudad textil",
    "factLabel": "¿Sabías que…?",
    "fact": "Ebreichsdorf obtuvo el título de ciudad en 2001; desde 1912 ya era municipio de mercado.",
    "imageAlt": "Ala histórica del castillo de agua de Ebreichsdorf, con tejado de tejas y fachada de piedra",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Ebreichsdorf",
    "landmarksIntro": "Añadiremos progresivamente guías independientes de los lugares más destacados.",
    "emptyLandmarks": "Estamos preparando páginas independientes sobre los monumentos de Ebreichsdorf.",
    "story": "Ebreichsdorf se encuentra en la cuenca de Viena, un paisaje antiguamente marcado por humedales. El lugar aparece documentado como Iberrichesdorf en 1120. Su monumento más destacado es el castillo de agua, cuyos orígenes se remontan a mediados del siglo XIII. Protegida por terrenos pantanosos, la fortaleza se alzaba en la frontera con Hungría y fue reconstruida como residencia renacentista tras los conflictos medievales. La industria textil también marcó la localidad: en el siglo XVIII surgieron manufacturas y en 1837 una hilandería de algodón. El actual ayuntamiento conserva esa memoria. Se construyó en 1902 como fábrica de trenzas y cintas y mantiene su arquitectura de ladrillo y la tecnología de su turbina. El vidrio de Weigelsdorf y el museo de Unterwaltersdorf completan su identidad.",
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
    "title": "Ebreichsdorf – château d’eau et héritage textile dans le bassin de Vienne | Europe Explorer",
    "description": "Découvrez Ebreichsdorf : un château d’eau aux origines médiévales, l’histoire du textile, un ancien bâtiment industriel devenu mairie et l’art du verre à Weigelsdorf.",
    "kicker": "Une ville entre château d’eau et mémoire industrielle",
    "lead": "À proximité de Vienne, Ebreichsdorf associe un château médiéval entouré d’eau, les premières manufactures textiles et l’évolution d’un village en jeune ville de Basse-Autriche.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, le château et les lieux liés aux traditions du textile et du verre.",
    "cta": "Explorer Ebreichsdorf sur la carte",
    "storyTitle": "De la forteresse médiévale à la ville textile",
    "factLabel": "Le saviez-vous ?",
    "fact": "Ebreichsdorf n’a obtenu le statut de ville qu’en 2001 ; la localité était déjà un bourg depuis 1912.",
    "imageAlt": "Aile historique du château d’eau d’Ebreichsdorf, avec son long toit de tuiles et sa façade de pierre",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux d’Ebreichsdorf",
    "landmarksIntro": "Des guides dédiés aux lieux remarquables de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments d’Ebreichsdorf sont en préparation.",
    "story": "Ebreichsdorf se situe dans le bassin de Vienne, un paysage autrefois marqué par les marécages. Le lieu est attesté sous le nom d’Iberrichesdorf dès 1120. Son monument le plus remarquable est le château d’eau, dont les origines remontent au milieu du XIIIe siècle. Protégée par les terrains marécageux, la forteresse se trouvait à la frontière hongroise et fut reconstruite en résidence Renaissance après les conflits médiévaux. L’industrie textile a aussi façonné la ville : des manufactures apparurent au XVIIIe siècle, puis une filature de coton en 1837. L’actuelle mairie en témoigne. Construite en 1902 comme usine de galons et de rubans, elle conserve sa façade de brique et sa technologie de turbine. Son identité comprend l’art du verre à Weigelsdorf et le musée local d’Unterwaltersdorf.",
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
    "title": "Ebreichsdorf – castello d’acqua e storia tessile nel bacino di Vienna | Europe Explorer",
    "description": "Scopri Ebreichsdorf: un castello d’acqua dalle origini duecentesche, antiche manifatture tessili, un municipio industriale e l’arte del vetro a Weigelsdorf.",
    "kicker": "Una città tra castello d’acqua e memoria industriale",
    "lead": "A breve distanza da Vienna, Ebreichsdorf racconta un castello medievale circondato dall’acqua, le prime manifatture tessili e la trasformazione di un centro rurale in una giovane città della Bassa Austria.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, il castello e i luoghi legati alle tradizioni tessili e vetrarie.",
    "cta": "Esplora Ebreichsdorf sulla mappa",
    "storyTitle": "Da fortezza medievale a città tessile",
    "factLabel": "Lo sapevi?",
    "fact": "Ebreichsdorf ha ottenuto il titolo di città soltanto nel 2001; dal 1912 era già un comune di mercato.",
    "imageAlt": "Ala storica del castello d’acqua di Ebreichsdorf, con lungo tetto di tegole e facciata in pietra",
    "back": "Torna alla Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DELLE SCOPERTE",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Ebreichsdorf",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti della città saranno aggiunte progressivamente.",
    "emptyLandmarks": "Le pagine dedicate ai monumenti di Ebreichsdorf sono in preparazione.",
    "story": "Ebreichsdorf si trova nel bacino di Vienna, un paesaggio un tempo segnato da zone umide. L’insediamento è documentato come Iberrichesdorf già nel 1120. Il monumento più caratteristico è il castello d’acqua, le cui origini risalgono alla metà del XIII secolo. Protetta dal terreno paludoso, la fortezza sorgeva sul confine con l’Ungheria e fu ricostruita come residenza rinascimentale dopo i conflitti medievali. Anche l’industria tessile ha segnato la località: nel XVIII secolo nacquero manifatture e nel 1837 una filanda di cotone. L’attuale municipio ne conserva la memoria. Costruito nel 1902 come fabbrica di nastri e passamanerie, mantiene la facciata in mattoni e la tecnologia della turbina. La sua identità comprende l’arte del vetro a Weigelsdorf e il museo locale di Unterwaltersdorf.",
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
    "title": "Ebreichsdorf – waterkasteel en textielgeschiedenis in het Weense Bekken | Europe Explorer",
    "description": "Ontdek Ebreichsdorf: een waterkasteel met wortels in de 13e eeuw, historische textielnijverheid, een industrieel stadhuis en glaskunst in Weigelsdorf.",
    "kicker": "Een stad tussen een waterkasteel en industrieel erfgoed",
    "lead": "Vlak bij Wenen vertelt Ebreichsdorf het verhaal van een middeleeuws waterkasteel, vroege textielmanufacturen en de groei van een landelijke nederzetting tot een jonge stad in Neder-Oostenrijk.",
    "support": "Ontdek op de Europe Explorer-kaart het historische centrum, het kasteel en plekken die verbonden zijn met textiel en glaskunst.",
    "cta": "Ontdek Ebreichsdorf op de kaart",
    "storyTitle": "Van middeleeuwse vesting tot textielstad",
    "factLabel": "Wist je dat?",
    "fact": "Ebreichsdorf kreeg pas in 2001 stadsrechten; sinds 1912 was het al een marktplaats.",
    "imageAlt": "Historische vleugel van het waterkasteel Ebreichsdorf met een lang pannendak en stenen gevel",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen op basis van hemelsbrede afstand, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden in Ebreichsdorf",
    "landmarksIntro": "Speciale gidsen voor belangrijke plekken in de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Speciale pagina’s over bezienswaardigheden in Ebreichsdorf zijn in voorbereiding.",
    "story": "Ebreichsdorf ligt in het Weense Bekken, een landschap dat ooit door moerassen werd gevormd. De plaats wordt al in 1120 vermeld als Iberrichesdorf. Het opvallendste monument is het waterkasteel, waarvan de oorsprong teruggaat tot het midden van de dertiende eeuw. De vesting werd door drassig terrein beschermd, lag aan de grens met Hongarije en werd na middeleeuwse conflicten herbouwd als renaissancekasteel. Ook de textielnijverheid vormde de plaats: in de achttiende eeuw ontstonden manufacturen en in 1837 kwam er een katoenspinnerij. Het huidige stadhuis bewaart die herinnering. Het werd in 1902 gebouwd als fabriek voor band en lint en heeft zijn bakstenen architectuur en turbinetechniek behouden. Ook glaskunst in Weigelsdorf en het lokale museum in Unterwaltersdorf horen bij de stad.",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Ebreichsdorf</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Ebreichsdorf', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Ebreichsdorf', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Ebreichsdorf</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4736" height="2520" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
