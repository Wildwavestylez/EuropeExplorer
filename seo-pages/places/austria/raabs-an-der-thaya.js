import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/raabs-an-der-thaya'
const DESTINATION_ID = 'at-raabs-an-der-thaya'
const CENTER = { lat: '48.8474', lon: '15.4934', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/lower-austria'
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Raabs_an_der_Thaya_-_Burg.JPG?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:Raabs_an_der_Thaya_-_Burg.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Dolní Rakousko",
    "title": "Raabs an der Thaya – hrad nad soutokem Dyjí | Europe Explorer",
    "description": "Objevte Raabs an der Thaya: hrad na skalním ostrohu, středověké hradby a historické město na soutoku dvou větví Dyje.",
    "kicker": "Středověký hrad nad soutokem dvou řek",
    "lead": "Na severu Dolního Rakouska se nad soutokem Německé a Moravské Dyje zvedá hrad, který po staletí střežil důležitou pohraniční krajinu.",
    "support": "Prozkoumejte hrad, historické centrum a údolí Dyje na mapě Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Pohraniční hrad, který dal jméno celé zemi",
    "factLabel": "Věděli jste?",
    "fact": "Raabs získalo městská práva až v roce 1926; jeho hrad patří k nejstarším kamenným hradům na území dnešního Rakouska.",
    "imageAlt": "Hrad Raabs na skalním ostrohu nad údolím a soutokem Německé a Moravské Dyje.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Objevte další města a místa v okolí Raabsu i napříč Evropou.",
    "landmarksHeading": "Památky a místa v Raabs an der Thaya",
    "landmarksIntro": "Objevte historické stavby a zajímavá místa města.",
    "distance": "přibližně",
    "tag": "V okolí i dál",
    "back": "Další místa v Dolním Rakousku",
    "story": "Raabs an der Thaya vyrostlo v místě, kde se setkávají dvě větve řeky Dyje – Německá a Moravská Dyje. Nad jejich soutokem se na skalním ostrohu zvedá hrad, jehož počátky sahají do poslední čtvrtiny 11. století. Hrad i tržní osada jsou písemně doloženy kolem roku 1100 a společně se staly centrem významného pohraničního panství. Tržiště dostalo promyšlený trojúhelníkový půdorys a už ve středověku je chránily hradby, z nichž se podstatná část dochovala dodnes. Roku 1358 získali panství Puchheimové a jejich přestavby vtiskly hradu další podobu. Po zrušení vrchnostenské správy se Raabs roku 1848 osamostatnilo a v roce 1926 získalo městská práva. Dějiny hradu, řek a pohraničního obchodu tu zůstávají čitelné v samotné krajině.",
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
    "country": "Österreich",
    "region": "Niederösterreich",
    "title": "Raabs an der Thaya – Burg am Zusammenfluss der Thaya | Europe Explorer",
    "description": "Entdecken Sie Raabs an der Thaya: eine mittelalterliche Burg auf dem Felsen, erhaltene Stadtmauern und eine historische Grenzstadt.",
    "kicker": "Eine mittelalterliche Burg über zwei Flüssen",
    "lead": "Im nördlichen Niederösterreich erhebt sich über dem Zusammenfluss von Deutscher und Mährischer Thaya eine Burg, die seit Jahrhunderten die Grenzlandschaft prägt.",
    "support": "Entdecken Sie Burg, Altstadt und das Thayatal auf der Karte von Europe Explorer.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Eine Grenzburg mit weitreichender Namensgeschichte",
    "factLabel": "Wussten Sie schon?",
    "fact": "Raabs erhielt erst 1926 das Stadtrecht; seine Burg zählt zu den frühesten Steinburgen auf dem Gebiet des heutigen Österreich.",
    "imageAlt": "Burg Raabs auf einem Felsrücken über dem Tal und dem Zusammenfluss der Deutschen und Mährischen Thaya.",
    "relatedHeading": "Entdecken Sie weiter in Europa",
    "relatedIntro": "Entdecken Sie weitere Orte rund um Raabs und in ganz Europa.",
    "landmarksHeading": "Sehenswürdigkeiten in Raabs an der Thaya",
    "landmarksIntro": "Entdecken Sie historische Bauwerke und besondere Orte der Stadt.",
    "distance": "ca.",
    "tag": "In der Nähe und darüber hinaus",
    "back": "Weitere Orte in Niederösterreich",
    "story": "Raabs an der Thaya entstand dort, wo die Deutsche und die Mährische Thaya zusammenfließen. Auf einem Felsrücken über dem Zusammenfluss erhebt sich die Burg, deren Anfänge in das letzte Viertel des 11. Jahrhunderts zurückreichen. Burg und Marktort sind um 1100 erstmals belegt und wurden zum Zentrum einer Grenzherrschaft. Der Markt erhielt einen dreieckigen Grundriss und war früh von einer Stadtmauer umgeben, von der bis heute große Teile erhalten sind. 1358 erwarben die Puchheimer die Herrschaft; ihre Umbauten prägten das Erscheinungsbild der Burg. Nach Aufhebung der Grundherrschaft wurde Raabs 1848 eine freie Gemeinde. 1926 folgte die Erhebung zur Stadt. Die Geschichte von Burg, Flüssen und Grenzhandel lässt sich im Stadtgrundriss und in der Landschaft des Thayatals ablesen.",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturort",
      "historic_area": "Historisches Gebiet",
      "museum": "Museum",
      "other": "Entdeckenswerter Ort"
    }
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Lower Austria",
    "title": "Raabs an der Thaya – a castle above two rivers | Europe Explorer",
    "description": "Explore Raabs an der Thaya, with its medieval castle, surviving town walls and historic setting where two branches of the Thaya meet.",
    "kicker": "A medieval stronghold above the meeting of two rivers",
    "lead": "In northern Lower Austria, a castle crowns the rocky ridge above the meeting of the German and Moravian Thaya, shaping this borderland for centuries.",
    "support": "Explore the castle, historic centre and Thaya valley on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "A frontier castle with a far-reaching legacy",
    "factLabel": "Did you know?",
    "fact": "Raabs received town status only in 1926; its castle is among the earliest stone castles built in what is now Austria.",
    "imageAlt": "Raabs Castle standing on a rocky ridge above the valley and the confluence of the German and Moravian Thaya.",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "Discover more places around Raabs and across Europe.",
    "landmarksHeading": "Landmarks and places in Raabs an der Thaya",
    "landmarksIntro": "Discover the town’s historic buildings and distinctive places.",
    "distance": "approx.",
    "tag": "Nearby and beyond",
    "back": "More places in Lower Austria",
    "story": "Raabs an der Thaya grew where the German and Moravian branches of the Thaya meet. Above their confluence, a castle rises from a rocky ridge; its origins reach back to the final quarter of the 11th century. The castle and market settlement are first recorded around 1100 and became the centre of a border lordship. The market was laid out around a triangular square and enclosed by town walls at an early date; sections still survive. In 1358 the Puchheim family acquired the estate, and their alterations helped shape the castle seen today. When feudal lordship was abolished, Raabs became an independent municipality in 1848. It received town status in 1926. The story of this frontier stronghold remains visible in the old market plan, surviving walls and the castle-topped rock above the valley.",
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
    "country": "Austria",
    "region": "Baja Austria",
    "title": "Raabs an der Thaya – un castillo entre dos ríos | Europe Explorer",
    "description": "Descubre Raabs an der Thaya, su castillo medieval sobre una roca, las murallas conservadas y su historia fronteriza.",
    "kicker": "Una fortaleza medieval sobre el encuentro de dos ríos",
    "lead": "En el norte de Baja Austria, un castillo corona el espolón rocoso donde confluyen el Thaya alemán y el moravo, en una frontera histórica.",
    "support": "Explora el castillo, el casco histórico y el valle del Thaya en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Un castillo fronterizo con una historia singular",
    "factLabel": "¿Sabías que…?",
    "fact": "Raabs obtuvo el título de ciudad en 1926; su castillo figura entre las primeras fortalezas de piedra del territorio de la Austria actual.",
    "imageAlt": "Castillo de Raabs sobre un espolón rocoso junto al valle y la confluencia de los dos brazos del Thaya.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Descubre otros lugares cerca de Raabs y en toda Europa.",
    "landmarksHeading": "Monumentos y lugares de Raabs an der Thaya",
    "landmarksIntro": "Descubre los edificios históricos y rincones destacados de la localidad.",
    "distance": "aprox.",
    "tag": "Cerca y más allá",
    "back": "Más lugares de Baja Austria",
    "story": "Raabs an der Thaya nació donde confluyen el Thaya alemán y el moravo. Sobre la unión de sus aguas se alza un castillo en un espolón rocoso, cuyos orígenes se remontan al último cuarto del siglo XI. El castillo y el núcleo mercantil aparecen documentados hacia 1100 y se convirtieron en el centro de un señorío fronterizo. El mercado se trazó con una planta triangular y pronto quedó protegido por murallas, de las que quedan amplios tramos. En 1358 la familia Puchheim adquirió el señorío y sus reformas dieron al castillo buena parte de su aspecto actual. Tras la abolición del régimen señorial, Raabs se convirtió en municipio libre en 1848 y obtuvo el título de ciudad en 1926. La historia de esta plaza fronteriza sigue presente en el trazado antiguo, las murallas y la roca que domina el valle.",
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
    "country": "Autriche",
    "region": "Basse-Autriche",
    "title": "Raabs an der Thaya – un château au confluent de deux rivières | Europe Explorer",
    "description": "Découvrez Raabs an der Thaya, son château médiéval sur un rocher, ses remparts conservés et son histoire frontalière.",
    "kicker": "Une forteresse médiévale au-dessus de deux rivières",
    "lead": "Au nord de la Basse-Autriche, un château domine l’éperon rocheux où se rejoignent la Thaya allemande et la Thaya morave.",
    "support": "Explorez le château, le centre historique et la vallée de la Thaya sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Un château de frontière au passé remarquable",
    "factLabel": "Le saviez-vous ?",
    "fact": "Raabs n’a reçu le statut de ville qu’en 1926 ; son château compte parmi les premiers châteaux de pierre du territoire de l’Autriche actuelle.",
    "imageAlt": "Le château de Raabs sur un éperon rocheux dominant la vallée et le confluent des deux Thaya.",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Découvrez d’autres lieux autour de Raabs et partout en Europe.",
    "landmarksHeading": "Monuments et lieux de Raabs an der Thaya",
    "landmarksIntro": "Découvrez les bâtiments historiques et les lieux remarquables de la ville.",
    "distance": "env.",
    "tag": "À proximité et ailleurs",
    "back": "Autres lieux en Basse-Autriche",
    "story": "Raabs an der Thaya s’est développé au confluent de la Thaya allemande et de la Thaya morave. Sur un éperon rocheux dominant les deux cours d’eau se dresse un château dont les origines remontent au dernier quart du XIe siècle. Le château et le bourg marchand sont attestés vers 1100 et devinrent le centre d’une seigneurie frontalière. Le marché fut organisé selon un plan triangulaire et entouré très tôt de remparts, dont des tronçons subsistent. En 1358, la famille Puchheim acquit la seigneurie ; ses travaux transformèrent l’aspect du château. Après l’abolition du régime seigneurial, Raabs devint une commune libre en 1848, puis reçut le statut de ville en 1926. L’histoire de cette place forte reste inscrite dans le plan ancien du bourg, les fortifications et le paysage de la vallée.",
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
    "country": "Austria",
    "region": "Bassa Austria",
    "title": "Raabs an der Thaya – un castello tra due fiumi | Europe Explorer",
    "description": "Scopri Raabs an der Thaya: il castello medievale sulla rupe, le mura conservate e la storia di una città di confine.",
    "kicker": "Una fortezza medievale sopra l’incontro di due fiumi",
    "lead": "Nel nord della Bassa Austria, un castello domina lo sperone roccioso dove si incontrano la Thaya tedesca e quella morava.",
    "support": "Esplora il castello, il centro storico e la valle della Thaya sulla mappa di Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Un castello di confine dalla lunga storia",
    "factLabel": "Lo sapevi?",
    "fact": "Raabs ottenne il titolo di città soltanto nel 1926; il suo castello è tra i primi castelli in pietra costruiti nell’attuale Austria.",
    "imageAlt": "Il castello di Raabs su uno sperone roccioso sopra la valle e la confluenza dei due rami della Thaya.",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Scopri altri luoghi nei dintorni di Raabs e in tutta Europa.",
    "landmarksHeading": "Monumenti e luoghi di Raabs an der Thaya",
    "landmarksIntro": "Scopri gli edifici storici e i luoghi caratteristici della città.",
    "distance": "circa",
    "tag": "Vicino e oltre",
    "back": "Altri luoghi in Bassa Austria",
    "story": "Raabs an der Thaya si sviluppò nel punto in cui si incontrano la Thaya tedesca e quella morava. Su uno sperone roccioso sopra la confluenza sorge il castello, le cui origini risalgono all’ultimo quarto dell’XI secolo. Castello e borgo di mercato sono attestati intorno al 1100 e divennero il centro di una signoria di confine. Il mercato fu progettato con una pianta triangolare e presto circondato da mura, di cui restano ampi tratti. Nel 1358 la famiglia Puchheim acquisì la signoria; i suoi interventi contribuirono a definire l’aspetto del castello. Con l’abolizione dei diritti signorili, nel 1848 Raabs divenne un comune libero e nel 1926 ottenne il titolo di città. La storia di questa roccaforte è leggibile nella pianta del centro, nelle mura e nella posizione dominante del castello.",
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
    "country": "Oostenrijk",
    "region": "Neder-Oostenrijk",
    "title": "Raabs an der Thaya – een kasteel boven twee rivieren | Europe Explorer",
    "description": "Ontdek Raabs an der Thaya met zijn middeleeuwse kasteel, bewaarde stadsmuren en geschiedenis aan de Oostenrijkse grens.",
    "kicker": "Een middeleeuwse burcht boven twee rivieren",
    "lead": "In het noorden van Neder-Oostenrijk torent een kasteel uit boven de rotsrichel waar de Duitse en Moravische Thaya samenkomen.",
    "support": "Verken het kasteel, het historische centrum en het Thayadal op de kaart van Europe Explorer.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Een grensburcht met een lange geschiedenis",
    "factLabel": "Wist je dat?",
    "fact": "Raabs kreeg pas in 1926 stadsrechten; het kasteel behoort tot de vroegste stenen burchten op het grondgebied van het huidige Oostenrijk.",
    "imageAlt": "Kasteel Raabs op een rotsrichel boven het dal en de samenvloeiing van de Duitse en Moravische Thaya.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "Ontdek meer plaatsen rond Raabs en in heel Europa.",
    "landmarksHeading": "Bezienswaardigheden in Raabs an der Thaya",
    "landmarksIntro": "Ontdek historische gebouwen en bijzondere plekken in de stad.",
    "distance": "ca.",
    "tag": "Dichtbij en verder weg",
    "back": "Meer plaatsen in Neder-Oostenrijk",
    "story": "Raabs an der Thaya ontstond waar de Duitse en Moravische Thaya samenvloeien. Boven de samenkomst staat op een rotsrichel een kasteel waarvan de oorsprong teruggaat tot het laatste kwart van de elfde eeuw. Het kasteel en de markt werden rond 1100 voor het eerst vermeld en vormden het centrum van een grensgebied. De markt kreeg een driehoekige plattegrond en werd door stadsmuren beschermd; grote delen daarvan zijn nog te zien. In 1358 verwierf de familie Puchheim het landgoed. Hun verbouwingen bepaalden mede het huidige aanzien van het kasteel. Na de afschaffing van de heerlijke rechten werd Raabs in 1848 een zelfstandige gemeente. In 1926 kreeg het stadsrechten. De geschiedenis van deze grensvesting is afleesbaar in het oude stratenplan, de bewaarde muren en het kasteel boven het Thayadal.",
    "typeLabels": {
      "city": "Stad",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurgebied",
      "historic_area": "Historisch gebied",
      "museum": "Museum",
      "other": "Plaats om te ontdekken"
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Raabs an der Thaya</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Raabs an der Thaya', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 48.8474, longitude: 15.4934 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Raabs an der Thaya', item: canonical }
    ] }
  ]
  const relations = await getDestinationRelations(DESTINATION_ID)
  const relatedCards = renderRelatedCards(relations?.[lang] || [], lang, t)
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
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover{text-decoration:underline}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Raabs an der Thaya</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="5900" height="3720" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
