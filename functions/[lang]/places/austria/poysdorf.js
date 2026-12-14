import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/poysdorf'
const DESTINATION_ID = 'at-poysdorf'
const CENTER = { lat: '48.66902', lon: '16.62958', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Poysdorf city landing page: seven localized SSR variants and map deep link.
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Poysdorf.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Poysdorf.JPG',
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
    "title": "Poysdorf – vinařské město Weinviertelu a historické sklepní uličky | Europe Explorer",
    "description": "Objevte Poysdorf v Dolním Rakousku: barokní kostel sv. Jana Křtitele, vinařské sklepní uličky, Vino Versum a krajinu severního Weinviertelu.",
    "kicker": "Město, kde se příběh vína zapisuje do ulic i krajiny",
    "lead": "Poysdorf vyrostl mezi vinicemi severního Weinviertelu. Barokní kostel sv. Jana Křtitele, historické sklepní uličky a vinařské tradice tu vytvářejí osobitou tvář města, které žije vínem po staletí.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum, kostel sv. Jana Křtitele i vinařskou krajinu kolem Poysdorfu.",
    "cta": "Prozkoumat Poysdorf na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Vinohrad Hermannschachern je doložen už roku 1338 a patří k nejstarším písemně zaznamenaným viničním tratím v Rakousku.",
    "imageAlt": "Barokní kostel sv. Jana Křtitele nad střechami Poysdorfu",
    "back": "Zpět na Dolní Rakousko",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Víno jako součást městské identity",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na regionální a státní hranice.",
    "landmarksHeading": "Památky a místa Poysdorfu",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Poysdorfu zatím připravujeme.",
    "story": "Poysdorf leží v severní části Weinviertelu, kde se mírné svahy, pole a vinice skládají do typické krajiny Dolního Rakouska. Archeologické nálezy dokládají osídlení údolí Poybachu už v pravěku; samotná obec je písemně doložena roku 1194. Vinařství zde není novodobou turistickou značkou: pěstování révy je doloženo od počátku 14. století a viniční trať Hermannschachern už roku 1338. Díky obchodu s vínem získal Poysdorf roku 1582 tržní práva a v roce 1923 se stal městem. Historické centrum korunuje raně barokní farní kostel sv. Jana Křtitele, vystavěný v letech 1629–1635 a vysvěcený roku 1640. Pod kostelem se rozbíhají sklepní uličky s lisovnami a klenutými sklepy. Vino Versum a svět WEIN+TRAUBEN dnes přibližují místní vinařství v historických i současných souvislostech.",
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
    "title": "Poysdorf – Weinstadt im Weinviertel und historische Kellergassen | Europe Explorer",
    "description": "Entdecken Sie Poysdorf in Niederösterreich: die frühbarocke Pfarrkirche, historische Kellergassen, das Vino Versum und die Weinlandschaft des nördlichen Weinviertels.",
    "kicker": "Eine Stadt, deren Geschichte in Weinbergen und Kellergassen weiterlebt",
    "lead": "Poysdorf liegt zwischen den Weinbergen des nördlichen Weinviertels. Die frühbarocke Pfarrkirche, historische Kellergassen und eine jahrhundertealte Weintradition prägen den besonderen Charakter der Stadt.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, die Pfarrkirche St. Johannes den Täufer und die Weinlandschaft rund um Poysdorf.",
    "cta": "Poysdorf auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Die Riede Hermannschachern ist bereits 1338 urkundlich erwähnt und zählt zu den ältesten dokumentierten Weinrieden Österreichs.",
    "imageAlt": "Die frühbarocke Pfarrkirche St. Johannes der Täufer über den Dächern von Poysdorf",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Wein als Teil der städtischen Identität",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Poysdorf",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigenständige Seiten zu Poysdorfs Sehenswürdigkeiten sind in Vorbereitung.",
    "story": "Poysdorf liegt im nördlichen Weinviertel, wo sanfte Hügel, Felder und Weingärten eine typische Landschaft Niederösterreichs formen. Archäologische Funde belegen eine frühe Besiedlung des Poybachtals; der Ort selbst wurde 1194 erstmals schriftlich erwähnt. Der Weinbau ist hier keine moderne touristische Erfindung: Er ist seit dem frühen 14. Jahrhundert belegt, und die Riede Hermannschachern wurde bereits 1338 urkundlich genannt. Der Weinhandel brachte Wohlstand; am 4. Mai 1582 erhob Kaiser Rudolf II. Poysdorf zum Markt. 1923 erhielt der Ort das Stadtrecht. Über dem historischen Zentrum steht die frühbarocke Pfarrkirche St. Johannes der Täufer, die zwischen 1629 und 1635 errichtet und 1640 geweiht wurde. Unterhalb der Kirche ziehen sich Kellergassen mit Presshäusern und gewölbten Weinkellern durch den Ort. Heute erzählen das Vino Versum und die WEIN+TRAUBEN Welt von der langen Weinbaugeschichte und ihrer lebendigen Gegenwart.",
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
    "title": "Poysdorf – wine town of the Weinviertel and historic cellar lanes | Europe Explorer",
    "description": "Discover Poysdorf in Lower Austria: its early Baroque parish church, historic wine-cellar lanes, Vino Versum and the vineyard landscape of the northern Weinviertel.",
    "kicker": "A town whose story is written in vineyards and cellar lanes",
    "lead": "Poysdorf sits among the vineyards of the northern Weinviertel. Its early Baroque parish church, historic cellar lanes and centuries-old wine culture give this small Austrian town a distinctive character.",
    "support": "Explore Poysdorf’s historic centre, the parish church of St John the Baptist and the surrounding wine country on the Europe Explorer map.",
    "cta": "Explore Poysdorf on the map",
    "factLabel": "Did you know?",
    "fact": "The Hermannschachern vineyard site was documented in 1338 and is among Austria’s oldest vineyards recorded in writing.",
    "imageAlt": "The early Baroque parish church of St John the Baptist rising above Poysdorf",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "Wine at the heart of the town’s identity",
    "relatedHeading": "Keep discovering Europe",
    "relatedIntro": "The eight other closest destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Poysdorf",
    "landmarksIntro": "Dedicated guides to the town’s most significant places will be added progressively.",
    "emptyLandmarks": "Dedicated pages for Poysdorf’s landmarks are being prepared.",
    "story": "Poysdorf lies in the northern Weinviertel, where gentle slopes, fields and vineyards form one of Lower Austria’s characteristic landscapes. Archaeological finds point to settlement in the Poybach valley in prehistoric times, while the town itself first appears in written records in 1194. Viticulture is no recent tourism invention here: grape growing is documented from the early fourteenth century, and the Hermannschachern vineyard site was recorded as early as 1338. Wine trading brought prosperity, and Emperor Rudolf II granted Poysdorf market rights in 1582. The town received its municipal charter in 1923. Its historic centre is watched over by the early Baroque parish church of St John the Baptist, built between 1629 and 1635 and consecrated in 1640. Below the church, traditional cellar lanes thread between old press houses and vaulted wine cellars. Today, Vino Versum and the WEIN+TRAUBEN World interpret this long viticultural heritage, connecting historic craft with contemporary wine culture.",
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
    "title": "Poysdorf – ciudad del vino del Weinviertel y antiguas calles de bodegas | Europe Explorer",
    "description": "Descubre Poysdorf, en Baja Austria: su iglesia barroca, las históricas calles de bodegas, Vino Versum y los viñedos del norte del Weinviertel.",
    "kicker": "Una ciudad cuya historia se conserva entre viñedos y bodegas",
    "lead": "Poysdorf se encuentra entre los viñedos del norte del Weinviertel. La iglesia barroca, las antiguas calles de bodegas y una cultura vinícola centenaria definen la personalidad de esta localidad austríaca.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, la iglesia de San Juan Bautista y el paisaje vinícola que rodea Poysdorf.",
    "cta": "Explorar Poysdorf en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "La parcela vitícola Hermannschachern aparece documentada en 1338 y figura entre las más antiguas de Austria registradas por escrito.",
    "imageAlt": "La iglesia barroca de San Juan Bautista sobre los tejados de Poysdorf",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "El vino como parte de la identidad local",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Poysdorf",
    "landmarksIntro": "Las guías independientes de los lugares más importantes de la ciudad se incorporarán progresivamente.",
    "emptyLandmarks": "Estamos preparando páginas específicas sobre los monumentos de Poysdorf.",
    "story": "Poysdorf se encuentra en el norte del Weinviertel, donde suaves colinas, campos y viñedos componen uno de los paisajes característicos de Baja Austria. Los hallazgos arqueológicos muestran que el valle del Poybach estuvo habitado desde la prehistoria; la localidad aparece por primera vez en documentos en 1194. La viticultura no es aquí una invención turística reciente: está documentada desde comienzos del siglo XIV y la parcela Hermannschachern ya se menciona en 1338. El comercio del vino aportó prosperidad y el emperador Rodolfo II concedió a Poysdorf derechos de mercado en 1582. En 1923 obtuvo el título de ciudad. El centro histórico está dominado por la iglesia barroca temprana de San Juan Bautista, construida entre 1629 y 1635 y consagrada en 1640. Bajo la iglesia se extienden calles de bodegas tradicionales, con antiguas prensas y sótanos abovedados. Hoy, Vino Versum y el espacio WEIN+TRAUBEN cuentan esta larga relación con la vid y el vino.",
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
    "title": "Poysdorf – ville du vin du Weinviertel et ruelles de caves historiques | Europe Explorer",
    "description": "Découvrez Poysdorf en Basse-Autriche : son église baroque, ses ruelles de caves, le Vino Versum et les vignobles du nord du Weinviertel.",
    "kicker": "Une ville dont l’histoire se lit dans les vignes et les ruelles de caves",
    "lead": "Poysdorf s’étend au milieu des vignobles du nord du Weinviertel. Son église baroque, ses ruelles de caves et une tradition viticole séculaire donnent à cette petite ville autrichienne une identité singulière.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, l’église Saint-Jean-Baptiste et les paysages viticoles autour de Poysdorf.",
    "cta": "Explorer Poysdorf sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le vignoble Hermannschachern est attesté dès 1338 et compte parmi les plus anciennes parcelles viticoles d’Autriche mentionnées par écrit.",
    "imageAlt": "L’église baroque Saint-Jean-Baptiste dominant les toits de Poysdorf",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "Le vin au cœur de l’identité de la ville",
    "relatedHeading": "Poursuivez votre découverte de l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Poysdorf",
    "landmarksIntro": "Des guides dédiés aux principaux lieux de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments de Poysdorf sont en préparation.",
    "story": "Poysdorf se trouve dans le nord du Weinviertel, où collines douces, champs et vignobles composent un paysage typique de la Basse-Autriche. Des découvertes archéologiques attestent une occupation ancienne de la vallée du Poybach ; le village est mentionné pour la première fois par écrit en 1194. La viticulture n’y est pas une invention touristique récente : elle est documentée depuis le début du XIVe siècle, et le vignoble Hermannschachern apparaît dans les archives dès 1338. Le commerce du vin apporte la prospérité et l’empereur Rodolphe II accorde à Poysdorf le statut de marché en 1582. La localité devient une ville en 1923. Le centre historique est dominé par l’église baroque Saint-Jean-Baptiste, construite entre 1629 et 1635 et consacrée en 1640. En contrebas, les ruelles de caves alignent anciens pressoirs et celliers voûtés. Aujourd’hui, le Vino Versum et l’espace WEIN+TRAUBEN racontent cette longue histoire viticole et sa continuité contemporaine.",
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
    "title": "Poysdorf – città del vino del Weinviertel e antiche vie delle cantine | Europe Explorer",
    "description": "Scopri Poysdorf in Bassa Austria: la chiesa barocca, le storiche vie delle cantine, il Vino Versum e i vigneti del Weinviertel settentrionale.",
    "kicker": "Una città la cui storia vive tra vigneti e cantine",
    "lead": "Poysdorf sorge tra i vigneti del Weinviertel settentrionale. La chiesa barocca, le antiche vie delle cantine e una cultura del vino secolare definiscono il carattere di questa cittadina austriaca.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, la chiesa di San Giovanni Battista e il paesaggio viticolo intorno a Poysdorf.",
    "cta": "Esplora Poysdorf sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Il vigneto Hermannschachern è documentato già nel 1338 ed è tra i più antichi appezzamenti vitati d’Austria citati per iscritto.",
    "imageAlt": "La chiesa barocca di San Giovanni Battista sopra i tetti di Poysdorf",
    "back": "Torna in Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DELLE SCOPERTE",
    "storyTitle": "Il vino al centro dell’identità cittadina",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, senza considerare i confini regionali o nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Poysdorf",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti della città saranno aggiunte progressivamente.",
    "emptyLandmarks": "Le pagine dedicate ai monumenti di Poysdorf sono in preparazione.",
    "story": "Poysdorf si trova nel Weinviertel settentrionale, dove dolci colline, campi e vigneti disegnano un paesaggio tipico della Bassa Austria. I ritrovamenti archeologici attestano insediamenti preistorici nella valle del Poybach; la località compare per la prima volta nei documenti nel 1194. La viticoltura non è qui una recente invenzione turistica: è documentata dall’inizio del XIV secolo e il vigneto Hermannschachern è citato già nel 1338. Il commercio del vino portò prosperità e nel 1582 l’imperatore Rodolfo II concesse a Poysdorf i diritti di mercato. Nel 1923 il centro ottenne il titolo di città. Il nucleo storico è dominato dalla chiesa primo-barocca di San Giovanni Battista, costruita tra il 1629 e il 1635 e consacrata nel 1640. Ai piedi della chiesa si snodano le antiche vie delle cantine, tra torchi e locali voltati. Oggi il Vino Versum e il mondo WEIN+TRAUBEN raccontano questa lunga tradizione e il suo legame con la cultura contemporanea.",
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
    "title": "Poysdorf – wijnstad in het Weinviertel met historische kelderstraatjes | Europe Explorer",
    "description": "Ontdek Poysdorf in Neder-Oostenrijk: de vroegbarokke parochiekerk, historische wijnkelderstraatjes, Vino Versum en de wijngaarden van het noordelijke Weinviertel.",
    "kicker": "Een stad waar het verhaal van wijn voortleeft in wijngaarden en kelders",
    "lead": "Poysdorf ligt tussen de wijngaarden van het noordelijke Weinviertel. De vroegbarokke parochiekerk, historische kelderstraatjes en eeuwenoude wijncultuur geven het Oostenrijkse stadje een eigen karakter.",
    "support": "Verken op de Europe Explorer-kaart het historische centrum, de Sint-Johannes-de-Doperkerk en het wijnlandschap rond Poysdorf.",
    "cta": "Ontdek Poysdorf op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "De wijngaard Hermannschachern wordt al in 1338 genoemd en behoort tot de oudste schriftelijk gedocumenteerde wijngaarden van Oostenrijk.",
    "imageAlt": "De vroegbarokke Sint-Johannes-de-Doperkerk boven de daken van Poysdorf",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Wijn als onderdeel van de identiteit van de stad",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht andere dichtstbijzijnde bestemmingen in vogelvlucht, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Poysdorf",
    "landmarksIntro": "Eigen gidsen voor de belangrijkste plekken van de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "De afzonderlijke pagina’s over de bezienswaardigheden van Poysdorf worden voorbereid.",
    "story": "Poysdorf ligt in het noordelijke Weinviertel, waar zachte heuvels, akkers en wijngaarden samen een typisch landschap van Neder-Oostenrijk vormen. Archeologische vondsten wijzen op prehistorische bewoning van het Poybachtal; de plaats zelf wordt voor het eerst schriftelijk vermeld in 1194. Wijnbouw is hier geen moderne toeristische uitvinding: de teelt is vanaf het begin van de veertiende eeuw gedocumenteerd en de wijngaard Hermannschachern wordt al in 1338 genoemd. De wijnhandel bracht welvaart; in 1582 verleende keizer Rudolf II Poysdorf marktrechten. In 1923 kreeg de plaats stadsrechten. Boven het historische centrum staat de vroegbarokke parochiekerk van Johannes de Doper, gebouwd tussen 1629 en 1635 en ingewijd in 1640. Beneden de kerk lopen traditionele kelderstraatjes langs oude pershuizen en gewelfde wijnkelders. Vandaag vertellen Vino Versum en de WEIN+TRAUBEN-wereld over deze lange wijnbouwgeschiedenis en haar levendige voortzetting.",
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
};function mapUrl(lang) {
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Poysdorf</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Poysdorf', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Poysdorf', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Poysdorf</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3011" height="4516" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
