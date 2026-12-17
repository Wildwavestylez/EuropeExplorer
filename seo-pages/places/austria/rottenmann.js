import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/rottenmann'
const DESTINATION_ID = 'at-rottenmann'
const CENTER = { lat: '47.52334', lon: '14.35851', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Rottenmann medieval market town: seven localized SSR variants and map deep link.
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Rottenmann_-_Burgtor.JPG?width=960",
  "filePage": "https://commons.wikimedia.org/wiki/File:Rottenmann_-_Burgtor.JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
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
    "title": "Rottenmann – středověké město s historickou bránou | Europe Explorer",
    "description": "Objevte Rottenmann ve Štýrsku: středověký půdorys, starou městskou bránu, tržní ulici a dědictví solné i železné obchodní cesty.",
    "kicker": "Město, jehož středověký plán přežil v ulicích",
    "lead": "Rottenmann se rozvinul na staré obchodní cestě v Paltentalu. Široká tržní ulice, úzké příčné uličky a dochovaná Burgtor připomínají jeho středověký původ.",
    "support": "Prozkoumejte historické centrum Rottenmannu a jeho památky na mapě Europe Exploreru.",
    "cta": "Prozkoumat Rottenmann na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Jižní Burgtor je jedinou dochovanou historickou městskou branou Rottenmannu.",
    "imageAlt": "Středověká městská brána Burgtor v Rottenmannu ve Štýrsku.",
    "back": "Zpět na průvodce Štýrskem",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Středověké město na cestě soli a železa",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Poznejte další místa v okolí i napříč Evropou.",
    "landmarksHeading": "Památky a místa Rottenmannu",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně",
    "story": "Rottenmann leží v Paltentalu na historické obchodní trase, která spojovala alpské oblasti a sloužila také přepravě soli. Místo je písemně doloženo už roku 927, ale dnešní městské jádro vzniklo později jako promyšleně založené sídlo. Široká hlavní tržní ulice a úzké uličky, které z ní odbočují v pravých úhlech, dodnes prozrazují středověký urbanistický plán. Na počátku 13. století město chránila hradba se čtyřmi branami; z nich se dochovala jižní Burgtor, která se stala jedním z nejvýraznějších symbolů Rottenmannu. Farní kostel sv. Mikuláše je připomínán od roku 1266 a roku 1320 král Friedrich der Schöne potvrdil městu práva a svobody srovnatelné s Grazem, Judenburgem a Bruckem. Pozdější dějiny přinesly hornictví, zpracování železa, klášterní život i proměny hospodářství. Rottenmann tak není jen alpským městečkem, ale čitelnou stopou středověkého městského plánování.",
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
    "title": "Rottenmann – mittelalterliche Stadt mit historischem Stadttor | Europe Explorer",
    "description": "Entdecken Sie Rottenmann in der Steiermark: mittelalterlicher Stadtplan, Burgtor, Marktstraße und Geschichte an alten Salz- und Eisenhandelswegen.",
    "kicker": "Eine Stadt, deren mittelalterlicher Plan bis heute sichtbar ist",
    "lead": "Rottenmann entstand an einer alten Handelsroute im Paltental. Die breite Marktstraße, schmale Seitengassen und das erhaltene Burgtor erinnern an die mittelalterliche Stadtanlage.",
    "support": "Entdecken Sie Rottenmanns historische Altstadt und ihre Denkmäler auf der Europe-Explorer-Karte.",
    "cta": "Rottenmann auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Das südliche Burgtor ist das einzige erhaltene historische Stadttor Rottenmanns.",
    "imageAlt": "Das mittelalterliche Burgtor in Rottenmann in der Steiermark.",
    "back": "Zurück zum Steiermark-Guide",
    "distance": "etwa",
    "tag": "KARTENENTDECKUNG",
    "storyTitle": "Eine mittelalterliche Stadt an Salz- und Eisenwegen",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Entdecken Sie weitere Orte in der Umgebung und in Europa.",
    "landmarksHeading": "Sehenswürdigkeiten in Rottenmann",
    "landmarksIntro": "Eigene Führer zu den bedeutenden Orten der Stadt werden nach und nach ergänzt",
    "story": "Rottenmann liegt im Paltental an einer historischen Handelsroute, die alpine Regionen verband und auch dem Salztransport diente. Der Ort ist bereits 927 urkundlich belegt, doch das heutige Stadtzentrum entstand später als planmäßig angelegte Siedlung. Die breite Marktstraße und die schmalen, rechtwinklig abzweigenden Gassen lassen den mittelalterlichen Stadtplan noch heute erkennen. Anfang des 13. Jahrhunderts schützte eine Stadtmauer mit vier Toren den Ort; erhalten blieb das südliche Burgtor, heute eines der markantesten Wahrzeichen Rottenmanns. Die Pfarrkirche St. Nikolaus wird seit 1266 erwähnt. 1320 bestätigte König Friedrich der Schöne der Stadt Rechte und Freiheiten, die jenen von Graz, Judenburg und Bruck entsprachen. Später prägten Bergbau, Eisenverarbeitung, das Chorherrenstift und wirtschaftliche Veränderungen die Stadt. Rottenmann ist damit nicht nur ein Alpenstädtchen, sondern ein anschauliches Zeugnis mittelalterlicher Stadtplanung.",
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
    "title": "Rottenmann – medieval town with a historic city gate | Europe Explorer",
    "description": "Discover Rottenmann in Styria: its medieval street plan, old Burgtor gate, market street and heritage along historic salt and iron trade routes.",
    "kicker": "A town whose medieval plan still shapes its streets",
    "lead": "Rottenmann grew along an old trade route through the Paltental. Its broad market street, narrow lanes and surviving Burgtor reveal the town’s medieval origins.",
    "support": "Explore Rottenmann’s historic centre and heritage on the Europe Explorer map.",
    "cta": "Explore Rottenmann on the map",
    "factLabel": "Did you know?",
    "fact": "The southern Burgtor is Rottenmann’s only surviving historic city gate.",
    "imageAlt": "The medieval Burgtor city gate in Rottenmann, Styria.",
    "back": "Back to the Styria guide",
    "distance": "about",
    "tag": "DISCOVERY MAP",
    "storyTitle": "A medieval town on the salt and iron routes",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "Discover more places nearby and across Europe.",
    "landmarksHeading": "Landmarks and places in Rottenmann",
    "landmarksIntro": "Dedicated guides to the town’s major places will be added over time",
    "story": "Rottenmann lies in the Paltental on a historic trade route linking Alpine regions and carrying salt as well as other goods. The settlement is documented as early as 927, while its present town centre developed later as a deliberately planned urban foundation. The broad main market street and narrow lanes branching off at right angles still reveal the medieval layout. By the early thirteenth century, a wall with four gates protected the town; only the southern Burgtor survives, now one of Rottenmann’s most distinctive landmarks. The parish church of St Nicholas is recorded from 1266, and in 1320 King Frederick the Fair confirmed civic rights and freedoms comparable to those of Graz, Judenburg and Bruck. Later chapters included mining, ironworking, the Augustinian canons’ monastery and changing fortunes in trade and industry. Rottenmann is therefore more than an Alpine town: its streets preserve a tangible story of medieval urban planning.",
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
    "title": "Rottenmann – ciudad medieval con una antigua puerta | Europe Explorer",
    "description": "Descubra Rottenmann en Estiria: trazado medieval, puerta Burgtor, calle del mercado y legado de las rutas históricas de la sal y el hierro.",
    "kicker": "Una ciudad cuyo trazado medieval sigue visible",
    "lead": "Rottenmann creció junto a una antigua ruta comercial del valle de Paltental. La amplia calle del mercado, los callejones y la Burgtor conservada evocan sus orígenes medievales.",
    "support": "Explore el centro histórico y el patrimonio de Rottenmann en el mapa de Europe Explorer.",
    "cta": "Explorar Rottenmann en el mapa",
    "factLabel": "¿Sabía que…?",
    "fact": "La Burgtor meridional es la única puerta histórica de la ciudad que se conserva.",
    "imageAlt": "La puerta medieval Burgtor de Rottenmann, en Estiria.",
    "back": "Volver a la guía de Estiria",
    "distance": "aproximadamente",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "Una ciudad medieval en las rutas de la sal y el hierro",
    "relatedHeading": "Siga descubriendo Europa",
    "relatedIntro": "Descubra otros lugares cercanos y de toda Europa.",
    "landmarksHeading": "Monumentos y lugares de Rottenmann",
    "landmarksIntro": "Se añadirán progresivamente guías propias de los principales lugares de la ciudad",
    "story": "Rottenmann se encuentra en el valle de Paltental, junto a una ruta comercial histórica que conectaba regiones alpinas y transportaba también sal. El asentamiento aparece documentado en 927, aunque el centro actual se desarrolló después como una ciudad planificada. La amplia calle del mercado y los callejones estrechos que salen en ángulo recto aún muestran su trazado medieval. A comienzos del siglo XIII, una muralla con cuatro puertas protegía la población; solo se conserva la Burgtor meridional, hoy uno de sus símbolos más reconocibles. La iglesia parroquial de San Nicolás se menciona desde 1266 y, en 1320, el rey Federico el Hermoso confirmó derechos y libertades comparables a los de Graz, Judenburg y Bruck. Más tarde, la minería, la transformación del hierro, el monasterio de canónigos agustinos y los cambios económicos marcaron su historia. Rottenmann conserva así una huella tangible de la planificación urbana medieval.",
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
    "region": "Styrie",
    "country": "Autriche",
    "title": "Rottenmann – ville médiévale et ancienne porte fortifiée | Europe Explorer",
    "description": "Découvrez Rottenmann en Styrie : plan médiéval, porte Burgtor, rue du marché et héritage des anciennes routes du sel et du fer.",
    "kicker": "Une ville dont le plan médiéval se lit encore dans les rues",
    "lead": "Rottenmann s’est développée sur une ancienne route commerciale du Paltental. Sa large rue du marché, ses ruelles et la Burgtor conservée témoignent de ses origines médiévales.",
    "support": "Explorez le centre historique et le patrimoine de Rottenmann sur la carte Europe Explorer.",
    "cta": "Explorer Rottenmann sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "La Burgtor méridionale est la seule porte historique de la ville encore conservée.",
    "imageAlt": "La porte médiévale Burgtor à Rottenmann, en Styrie.",
    "back": "Retour au guide de Styrie",
    "distance": "environ",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "Une ville médiévale sur les routes du sel et du fer",
    "relatedHeading": "Continuer à découvrir l’Europe",
    "relatedIntro": "Découvrez d’autres lieux des environs et de toute l’Europe.",
    "landmarksHeading": "Monuments et lieux de Rottenmann",
    "landmarksIntro": "Des guides dédiés aux principaux lieux de la ville seront ajoutés progressivement",
    "story": "Rottenmann se situe dans le Paltental, sur une ancienne route commerciale reliant les régions alpines et servant aussi au transport du sel. Le lieu est attesté dès 927, mais le centre actuel s’est développé plus tard comme une ville planifiée. La large rue du marché et les ruelles étroites qui en partent à angle droit rendent encore lisible son plan médiéval. Au début du XIIIe siècle, une enceinte percée de quatre portes protégeait la ville ; seule la Burgtor méridionale subsiste, devenue l’un de ses monuments les plus caractéristiques. L’église paroissiale Saint-Nicolas est mentionnée dès 1266 et, en 1320, le roi Frédéric le Bel confirma des droits et libertés comparables à ceux de Graz, Judenburg et Bruck. L’exploitation minière, le travail du fer, le monastère des chanoines augustins et les évolutions économiques ont ensuite marqué son histoire. Rottenmann offre ainsi une trace concrète de l’urbanisme médiéval.",
    "typeLabels": {
      "city": "Ville",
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
    "title": "Rottenmann – città medievale con un’antica porta | Europe Explorer",
    "description": "Scoprite Rottenmann in Stiria: impianto medievale, porta Burgtor, via del mercato e storia delle antiche rotte del sale e del ferro.",
    "kicker": "Una città il cui impianto medievale è ancora leggibile",
    "lead": "Rottenmann si sviluppò lungo un’antica via commerciale della valle Paltental. La larga strada del mercato, i vicoli e la Burgtor conservata raccontano le sue origini medievali.",
    "support": "Esplorate il centro storico e il patrimonio di Rottenmann sulla mappa Europe Explorer.",
    "cta": "Esplora Rottenmann sulla mappa",
    "factLabel": "Lo sapevate?",
    "fact": "La Burgtor meridionale è l’unica porta storica della città ancora conservata.",
    "imageAlt": "La porta medievale Burgtor a Rottenmann, in Stiria.",
    "back": "Torna alla guida della Stiria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "storyTitle": "Una città medievale sulle vie del sale e del ferro",
    "relatedHeading": "Continuate a scoprire l’Europa",
    "relatedIntro": "Scoprite altri luoghi nei dintorni e in tutta Europa.",
    "landmarksHeading": "Monumenti e luoghi di Rottenmann",
    "landmarksIntro": "Guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente",
    "story": "Rottenmann si trova nella valle Paltental lungo un’antica via commerciale che collegava le regioni alpine e serviva anche al trasporto del sale. L’insediamento è documentato già nel 927, mentre il centro attuale si sviluppò in seguito come città pianificata. La larga strada del mercato e i vicoli stretti che si diramano ad angolo retto rendono ancora riconoscibile la struttura medievale. All’inizio del XIII secolo una cinta muraria con quattro porte proteggeva la città; oggi resta soltanto la Burgtor meridionale, uno dei suoi monumenti più caratteristici. La chiesa parrocchiale di San Nicola è citata dal 1266 e nel 1320 il re Federico il Bello confermò diritti e libertà paragonabili a quelli di Graz, Judenburg e Bruck. In seguito la storia fu segnata da miniere, lavorazione del ferro, monastero dei canonici agostiniani e mutamenti economici. Rottenmann conserva così una testimonianza concreta dell’urbanistica medievale.",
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
    "region": "Stiermarken",
    "country": "Oostenrijk",
    "title": "Rottenmann – middeleeuwse stad met historische stadspoort | Europe Explorer",
    "description": "Ontdek Rottenmann in Stiermarken: middeleeuws stratenplan, Burgtor, marktstraat en erfgoed langs oude zout- en ijzerhandelsroutes.",
    "kicker": "Een stad waar het middeleeuwse stratenplan nog herkenbaar is",
    "lead": "Rottenmann groeide langs een oude handelsroute door het Paltental. De brede marktstraat, smalle stegen en bewaard gebleven Burgtor herinneren aan de middeleeuwse oorsprong.",
    "support": "Verken het historische centrum en erfgoed van Rottenmann op de Europe Explorer-kaart.",
    "cta": "Ontdek Rottenmann op de kaart",
    "factLabel": "Wist u dat?",
    "fact": "De zuidelijke Burgtor is de enige historische stadspoort van Rottenmann die bewaard bleef.",
    "imageAlt": "De middeleeuwse Burgtor-stadspoort in Rottenmann, Stiermarken.",
    "back": "Terug naar de Stiermarken-gids",
    "distance": "ongeveer",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Een middeleeuwse stad aan zout- en ijzerwegen",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "Ontdek meer plaatsen in de omgeving en in heel Europa.",
    "landmarksHeading": "Bezienswaardigheden in Rottenmann",
    "landmarksIntro": "Eigen gidsen voor de belangrijkste plekken in de stad worden geleidelijk toegevoegd",
    "story": "Rottenmann ligt in het Paltental aan een historische handelsroute die Alpengebieden verbond en ook voor zouttransport werd gebruikt. De plaats wordt al in 927 vermeld, maar het huidige centrum ontwikkelde zich later als een bewust geplande stad. De brede marktstraat en smalle stegen die er haaks op aansluiten, laten de middeleeuwse plattegrond nog altijd zien. Aan het begin van de dertiende eeuw beschermde een stadsmuur met vier poorten de plaats; alleen de zuidelijke Burgtor bleef behouden en is nu een herkenbaar symbool. De parochiekerk van Sint-Nicolaas wordt vanaf 1266 genoemd. In 1320 bevestigde koning Frederik de Schone stadsrechten en vrijheden die vergelijkbaar waren met die van Graz, Judenburg en Bruck. Later bepaalden mijnbouw, ijzerbewerking, het augustijner koorherenstift en economische veranderingen de geschiedenis. Rottenmann bewaart zo een tastbaar voorbeeld van middeleeuwse stadsplanning.",
    "typeLabels": {
      "city": "Stad",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurplek",
      "historic_area": "Historisch gebied",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Rottenmann</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Radmer', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.52334, longitude: 14.35851 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Rottenmann', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Rottenmann</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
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
