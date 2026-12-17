import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/haslach-an-der-muehl'
const DESTINATION_ID = 'at-haslach-an-der-muehl'
const CENTER = { lat: '48.575367', lon: '14.041382', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Haslach an der Mühl city landing page: seven localized SSR variants and map deep link.
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/a/a7/Haslach_Fabrik.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Haslach_Fabrik.JPG",
  "author": "Hjanko",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
}
const REGION_PATH = '/places/austria/upper-austria'
const COUNTRY_PATH = '/places/austria'

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "region": "Horní Rakousko",
    "country": "Rakousko",
    "title": "Haslach an der Mühl – městečko tkalců, plátna a živých muzeí | Europe Explorer",
    "description": "Poznejte Haslach an der Mühl v Horním Rakousku: bývalou továrnu Vonwiller, Textilní centrum, muzeum tkalcovství i historické centrum.",
    "kicker": "Městečko, kde se historie stále tká",
    "lead": "Na okraji Šumavy, mezi Velkou a Kamennou Mühl, leží městečko, jehož identitu po generace utvářelo plátno. V bývalé továrně Vonwiller dnes textilní příběh pokračuje v muzeu, dílnách i současném designu.",
    "support": "Na mapě Europe Exploreru prozkoumejte historické centrum, textilní areál i místa v okolní krajině.",
    "cta": "Prozkoumat Haslach na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Tkalcovna Vonwiller vznikla roku 1833 a před rokem 1900 vyvážela jemné žakárové látky do mnoha zemí.",
    "imageAlt": "Bývalá textilní továrna Vonwiller, dnes Textilní centrum Haslach, s věží kostela v pozadí",
    "back": "Zpět do Horního Rakouska",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Od lněného plátna k současné textilní kultuře",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Haslachu",
    "landmarksIntro": "Samostatné stránky místních památek budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Haslachu zatím připravujeme.",
    "story": "Haslach je písemně doložen roku 1256. Na soutoku Velké a Kamenné Mühl se po staletí rozvíjel obchod i plátenictví, které městečku vtisklo jeho osobitou tvář. Tkalcovnu Vonwiller založil roku 1833 švýcarský podnikatel; jemné žakárové látky odtud mířily do mnoha zemí už před rokem 1900. Továrna zaměstnávala celé generace místních obyvatel. Po jejím uzavření roku 1999 areál koupila obec a proměnila jej v kulturní centrum. Webereimuseum dnes ukazuje cestu od zpracování lnu k hotovému plátnu i vývoj tkalcovských stavů až k žakárovému stroji. V sousedství sídlí Mechanische Klangfabrik s historickými hracími automaty a orchestriony. Textilní tradici dál rozvíjejí dílny, kurzy a mezinárodní Webermarkt, který každé léto přivádí do starých uliček tvůrce z celé Evropy.",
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
    "region": "Oberösterreich",
    "country": "Österreich",
    "title": "Haslach an der Mühl – Leinenweberei, Textilmuseum und lebendige Handwerkskultur | Europe Explorer",
    "description": "Entdecken Sie Haslach an der Mühl: die ehemalige Weberei Vonwiller, das Textile Zentrum, das Webereimuseum und den historischen Markt.",
    "kicker": "Ein Weberort, dessen Geschichte weiterlebt",
    "lead": "Am Rand des Böhmerwaldes, zwischen Großer und Steinerner Mühl, erzählt Haslach von Leinen, Handwerk und Wandel. In der ehemaligen Vonwiller-Fabrik wird die textile Geschichte heute im Museum, in Werkstätten und im zeitgenössischen Design fortgeschrieben.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den historischen Markt, das Textilareal und weitere Orte in der Umgebung.",
    "cta": "Haslach auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Die Weberei Vonwiller wurde 1833 gegründet und exportierte vor 1900 feine Jacquardstoffe in zahlreiche Länder.",
    "imageAlt": "Ehemalige Textilfabrik Vonwiller, heute Textiles Zentrum Haslach, mit Kirchturm im Hintergrund",
    "back": "Zurück nach Oberösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Vom Leinenhandel zur lebendigen Textilkultur",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Haslach",
    "landmarksIntro": "Eigene Seiten zu den örtlichen Sehenswürdigkeiten werden nach und nach ergänzt.",
    "emptyLandmarks": "Eigene Seiten zu Haslachs Sehenswürdigkeiten sind in Vorbereitung.",
    "story": "Haslach ist seit 1256 urkundlich belegt. Am Zusammenfluss von Großer und Steinernen Mühl entwickelte sich der Markt zu einem Zentrum des Leinenhandels im oberen Mühlviertel. Die 1833 von einem Schweizer Unternehmer gegründete Weberei Vonwiller stellte feine Jacquardstoffe her, die vor 1900 in viele Länder exportiert wurden. Nach der Schließung 1999 kaufte die Gemeinde das Areal und verwandelte es in einen Kulturstandort. Das Webereimuseum zeigt den Weg vom Flachs bis zum fertigen Leinen und die Entwicklung der Webstühle bis zur Jacquardmaschine. Nebenan begeistert die Mechanische Klangfabrik mit Musikautomaten und Orchestrien. Werkstätten, Kurse und der internationale Webermarkt halten das textile Erbe lebendig und bringen jeden Sommer Gestalter aus vielen Ländern in die alten Gassen.",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturort",
      "historic_area": "Historischer Ort",
      "museum": "Museum",
      "other": "Ort zum Entdecken"
    }
  },
  "en": {
    "locale": "en_AT",
    "region": "Upper Austria",
    "country": "Austria",
    "title": "Haslach an der Mühl – a historic weaving town and its textile museums | Europe Explorer",
    "description": "Explore Haslach an der Mühl in Upper Austria: the Vonwiller mill, Textile Centre, Museum of Weaving and historic market town.",
    "kicker": "A weaving town where the craft is still alive",
    "lead": "On the edge of the Bohemian Forest, between the Große Mühl and Steinerne Mühl, Haslach has long been shaped by linen. The former Vonwiller mill now carries that story forward through its museum, workshops and contemporary textile design.",
    "support": "Explore Haslach’s historic centre, former textile works and places in the surrounding landscape on the Europe Explorer map.",
    "cta": "Explore Haslach on the map",
    "factLabel": "Did you know?",
    "fact": "The Vonwiller weaving mill was founded in 1833 and exported fine Jacquard fabrics to many countries before 1900.",
    "imageAlt": "Former Vonwiller textile factory, now the Textile Centre Haslach, with a church tower behind it",
    "back": "Back to Upper Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "From linen weaving to contemporary textile culture",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Haslach",
    "landmarksIntro": "Dedicated pages for local landmarks will be added over time.",
    "emptyLandmarks": "Standalone pages for Haslach’s landmarks are being prepared.",
    "story": "Haslach was first recorded in 1256. At the meeting of the Große Mühl and Steinerne Mühl, the market town grew into a centre of linen weaving and trade in the Upper Mühlviertel. The Vonwiller mill, founded in 1833 by a Swiss entrepreneur, made fine Jacquard fabrics exported to many countries before 1900. After it closed in 1999, the municipality acquired the site and turned it into a cultural centre. The Museum of Weaving traces the process from preparing flax to finished linen and the evolution of looms up to the Jacquard machine. Nearby, the Mechanical Sound Factory presents music boxes, automata and orchestrions. Workshops, courses and the international Weavers’ Market keep the textile heritage alive, bringing makers from across Europe into Haslach’s old lanes each summer.",
    "typeLabels": {
      "city": "Town",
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
    "region": "Alta Austria",
    "country": "Austria",
    "title": "Haslach an der Mühl – tradición del lino, tejeduría y museos textiles | Europe Explorer",
    "description": "Descubre Haslach an der Mühl, en Alta Austria: la antigua fábrica Vonwiller, el Centro Textil, el Museo del Tejido y su casco histórico.",
    "kicker": "Un pueblo tejedor donde el oficio sigue vivo",
    "lead": "En el límite del Bosque de Bohemia, entre los ríos Große Mühl y Steinerne Mühl, Haslach conserva una identidad ligada al lino. La antigua fábrica Vonwiller mantiene viva esa historia mediante su museo, talleres y diseño textil actual.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, el antiguo recinto textil y otros lugares del entorno.",
    "cta": "Explorar Haslach en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "La fábrica textil Vonwiller se fundó en 1833 y exportaba tejidos jacquard a numerosos países antes de 1900.",
    "imageAlt": "Antigua fábrica textil Vonwiller, hoy Centro Textil de Haslach, con la torre de una iglesia al fondo",
    "back": "Volver a Alta Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "Del lino histórico a la cultura textil contemporánea",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Haslach",
    "landmarksIntro": "Añadiremos progresivamente páginas propias para los monumentos locales.",
    "emptyLandmarks": "Las páginas independientes de los monumentos de Haslach están en preparación.",
    "story": "Haslach aparece documentado por primera vez en 1256. En la confluencia de los ríos Große Mühl y Steinerne Mühl, el mercado se convirtió en un centro del comercio y del tejido de lino. La fábrica Vonwiller, fundada en 1833 por un empresario suizo, producía tejidos jacquard que ya se exportaban a numerosos países antes de 1900. Tras su cierre en 1999, el municipio adquirió el recinto y lo transformó en un centro cultural. El Museo del Tejido muestra el proceso desde la preparación del lino hasta la tela terminada y la evolución de los telares hasta la máquina jacquard. Cerca se encuentra la Mechanische Klangfabrik, con autómatas musicales y orquestiones. Talleres, cursos y el mercado internacional de tejedores mantienen viva la tradición y reúnen cada verano a creadores de toda Europa.",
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
    "region": "Haute-Autriche",
    "country": "Autriche",
    "title": "Haslach an der Mühl – tissage du lin et patrimoine textile | Europe Explorer",
    "description": "Découvrez Haslach an der Mühl en Haute-Autriche : l’ancienne usine Vonwiller, le Centre textile, le musée du tissage et le vieux bourg.",
    "kicker": "Un bourg de tisserands où le savoir-faire perdure",
    "lead": "Aux portes de la forêt de Bohême, entre la Große Mühl et la Steinerne Mühl, Haslach reste profondément liée au lin. L’ancienne usine Vonwiller prolonge aujourd’hui cette histoire grâce à son musée, ses ateliers et la création textile contemporaine.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, l’ancien site textile et les lieux des environs.",
    "cta": "Explorer Haslach sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Fondée en 1833, l’usine Vonwiller exportait ses étoffes jacquard raffinées dans de nombreux pays avant 1900.",
    "imageAlt": "Ancienne usine textile Vonwiller, aujourd’hui Centre textile de Haslach, avec un clocher en arrière-plan",
    "back": "Retour en Haute-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "Du tissage du lin à la culture textile actuelle",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Haslach",
    "landmarksIntro": "Des pages dédiées aux monuments locaux seront ajoutées progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments de Haslach sont en préparation.",
    "story": "Haslach est mentionnée pour la première fois en 1256. Au confluent de la Große Mühl et de la Steinerne Mühl, la ville est devenue un centre du commerce et du tissage du lin. L’usine Vonwiller, fondée en 1833 par un entrepreneur suisse, fabriquait des étoffes jacquard exportées dans de nombreux pays avant 1900. Après sa fermeture en 1999, la commune a acquis le site pour le transformer en pôle culturel. Le musée du tissage retrace le parcours du lin, de sa préparation à la toile achevée, et l’évolution des métiers jusqu’à la machine Jacquard. À proximité, la Mechanische Klangfabrik présente des automates musicaux et des orchestrions. Ateliers, cours et marché international des tisserands prolongent cette tradition et réunissent chaque été des créateurs venus de toute l’Europe.",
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
    "region": "Alta Austria",
    "country": "Austria",
    "title": "Haslach an der Mühl – la tradizione del lino e i musei tessili | Europe Explorer",
    "description": "Scopri Haslach an der Mühl, in Alta Austria: l’ex fabbrica Vonwiller, il Centro Tessile, il Museo della Tessitura e il borgo storico.",
    "kicker": "Un borgo di tessitori dove l’artigianato vive ancora",
    "lead": "Ai margini della Foresta Boema, tra la Große Mühl e la Steinerne Mühl, Haslach conserva un’identità legata al lino. L’ex fabbrica Vonwiller continua oggi questa storia con un museo, laboratori e design tessile contemporaneo.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico, l’area dell’ex fabbrica tessile e i luoghi nei dintorni.",
    "cta": "Esplora Haslach sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Fondata nel 1833, la tessitura Vonwiller esportava tessuti jacquard in molti paesi già prima del 1900.",
    "imageAlt": "Ex fabbrica tessile Vonwiller, oggi Centro Tessile di Haslach, con il campanile sullo sfondo",
    "back": "Torna in Alta Austria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "storyTitle": "Dalla tessitura del lino alla cultura tessile contemporanea",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Haslach",
    "landmarksIntro": "Aggiungeremo gradualmente pagine dedicate ai luoghi più significativi.",
    "emptyLandmarks": "Le pagine autonome sui monumenti di Haslach sono in preparazione.",
    "story": "Haslach è attestata per la prima volta nel 1256. Alla confluenza della Große Mühl e della Steinerne Mühl, il borgo divenne un centro del commercio e della tessitura del lino. La fabbrica Vonwiller, fondata nel 1833 da un imprenditore svizzero, produceva tessuti jacquard esportati in molti paesi già prima del 1900. Dopo la chiusura nel 1999, il comune acquistò l’area e la trasformò in un centro culturale. Il Museo della Tessitura racconta il percorso dal trattamento del lino al tessuto finito e l’evoluzione dei telai fino alla macchina Jacquard. Nelle vicinanze si trova la Mechanische Klangfabrik, con automi musicali e orchestrion. Laboratori, corsi e il mercato internazionale dei tessitori mantengono viva la tradizione e richiamano ogni estate creativi da tutta Europa.",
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
    "region": "Opper-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Haslach an der Mühl – linnenweverij, textielerfgoed en musea | Europe Explorer",
    "description": "Ontdek Haslach an der Mühl in Opper-Oostenrijk: de voormalige weverij Vonwiller, het Textielcentrum, het Weverijmuseum en het historische marktplein.",
    "kicker": "Een weversplaats waar het ambacht voortleeft",
    "lead": "Aan de rand van het Bohemer Woud, tussen de Große Mühl en de Steinerne Mühl, is Haslach al generaties met linnen verbonden. De voormalige fabriek Vonwiller vertelt dat verhaal vandaag verder met een museum, werkplaatsen en hedendaags textielontwerp.",
    "support": "Verken op de Europe Explorer-kaart het historische centrum, het voormalige fabrieksterrein en plekken in de omgeving.",
    "cta": "Ontdek Haslach op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "De weverij Vonwiller werd in 1833 opgericht en exporteerde vóór 1900 al fijn jacquardweefsel naar vele landen.",
    "imageAlt": "Voormalige textielfabriek Vonwiller, nu het Textielcentrum Haslach, met een kerktoren op de achtergrond",
    "back": "Terug naar Opper-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Van linnenweverij naar hedendaagse textielcultuur",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Haslach",
    "landmarksIntro": "Speciale pagina’s voor lokale bezienswaardigheden worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Zelfstandige pagina’s over de bezienswaardigheden van Haslach worden voorbereid.",
    "story": "Haslach wordt voor het eerst vermeld in een oorkonde uit 1256. Bij de samenvloeiing van de Große Mühl en de Steinerne Mühl groeide de plaats uit tot een centrum van linnenhandel en weverij. De weverij Vonwiller, in 1833 opgericht door een Zwitserse ondernemer, maakte fijn jacquardweefsel dat al vóór 1900 naar veel landen werd uitgevoerd. Na de sluiting in 1999 kocht de gemeente het terrein en maakte er een cultureel centrum van. Het Weverijmuseum toont het traject van vlasbewerking tot linnen en de ontwikkeling van weefgetouwen tot de jacquardmachine. Vlakbij ligt de Mechanische Klangfabrik met muziekautomaten en orchestrions. Werkplaatsen, cursussen en de internationale Webermarkt houden het textiele erfgoed levend en brengen elke zomer makers uit heel Europa naar Haslach.",
    "typeLabels": {
      "city": "Stad",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurgebied",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Haslach an der Mühl</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Haslach an der Mühl', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Haslach an der Mühl', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Haslach an der Mühl</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3552" height="2368" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
