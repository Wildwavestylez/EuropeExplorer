import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/gross-siegharts'
const DESTINATION_ID = 'at-gross-siegharts'
const CENTER = { lat: '48.7914', lon: '15.4057', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/lower-austria'
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Schloss_Schlossplatz_1_-_Gro%C3%9F_Siegharts_-_11-09-2011.JPG?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:Schloss_Schlossplatz_1_-_Gro%C3%9F_Siegharts_-_11-09-2011.JPG',
  author: 'Epiktetos',
  license: 'CC BY-SA 3.0 AT',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Dolní Rakousko",
    "title": "Groß-Siegharts – město stuh a textilní historie | Europe Explorer",
    "description": "Objevte Groß-Siegharts, někdejší centrum výroby stuh ve Waldviertelu, jeho zámek, barokní kostel a živé textilní muzeum.",
    "kicker": "Město, které proslavily stuhy a tkalci",
    "lead": "V srdci Waldviertelu vyrostlo z malé vesnice centrum textilní výroby, jehož obchodníci dali kraji jméno Bandlkramerlandl.",
    "support": "Na mapě Europe Exploreru si prohlédněte historické centrum a objevujte okolní Waldviertel.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od manufaktury k živému textilnímu dědictví",
    "factLabel": "Věděli jste?",
    "fact": "V roce 1727 získalo Groß-Siegharts tržní práva; jeho textilní minulost dnes přibližuje živé muzeum s historickými stavy a stroji.",
    "imageAlt": "Renesanční zámek Groß-Siegharts s výraznou věží a opevněným nádvořím.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Objevte další města a památky ve Waldviertelu, Dolním Rakousku i za hranicemi.",
    "landmarksHeading": "Památky a místa v Groß-Siegharts",
    "landmarksIntro": "Poznejte historické stavby a kulturní dědictví města.",
    "distance": "přibližně",
    "tag": "V okolí i dál",
    "back": "Další místa v Dolním Rakousku",
    "story": "Groß-Siegharts patří k nejstarším sídlům Waldviertelu a písemně je doloženo už v 11. století. Jeho dnešní tvář však utvářela především textilní výroba. Kolem roku 1720 začal hrabě Johann Christoph Ferdinand von Mallenthein proměňovat malou ves v manufakturní centrum a přiváděl sem zkušené řemeslníky ze Švábska, Saska a Moravy. Roku 1727 získalo sídlo tržní práva. Stuhy a další textilní zboží pak obchodníci prodávali po celé habsburské monarchii; okolí se proto začalo nazývat Bandlkramerlandl, kraj obchodníků se stuhami. Zámek, který obec koupila roku 1891 a od roku 1897 slouží jako radnice, připomíná dobu vrchnostenského panství. V jeho někdejší kapli se dochovaly fresky Carla Carloneho z roku 1717. Textilní dědictví dnes přibližuje živé muzeum s historickými tkalcovskými stavy a stroji.",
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
    "title": "Groß-Siegharts – Stadt der Bandweber | Europe Explorer",
    "description": "Entdecken Sie Groß-Siegharts, das historische Zentrum des Waldviertler Bandlkramerlandls mit Schloss, Barockkirche und Textilmuseum.",
    "kicker": "Eine Stadt, geprägt von Bändern und Webkunst",
    "lead": "Im Herzen des Waldviertels wurde aus einem kleinen Dorf ein Zentrum der Textilherstellung – und gab der Region ihren Namen als Bandlkramerlandl.",
    "support": "Entdecken Sie den historischen Ortskern und das Waldviertel auf der Karte von Europe Explorer.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Vom Manufakturort zum lebendigen Textilerbe",
    "factLabel": "Wussten Sie schon?",
    "fact": "1727 wurde Siegharts zum Markt erhoben. Das Lebende Textilmuseum zeigt heute historische Webstühle und Maschinen.",
    "imageAlt": "Das Renaissanceschloss Groß-Siegharts mit seinem markanten Turm und dem historischen Hof.",
    "relatedHeading": "Entdecken Sie weiter in Europa",
    "relatedIntro": "Entdecken Sie weitere Orte im Waldviertel, in Niederösterreich und darüber hinaus.",
    "landmarksHeading": "Sehenswürdigkeiten in Groß-Siegharts",
    "landmarksIntro": "Entdecken Sie historische Bauwerke und das kulturelle Erbe der Stadt.",
    "distance": "ca.",
    "tag": "In der Nähe und darüber hinaus",
    "back": "Weitere Orte in Niederösterreich",
    "story": "Groß-Siegharts gehört zu den ältesten Orten des Waldviertels und ist seit dem 11. Jahrhundert urkundlich erwähnt. Seine Identität entstand durch die Textilherstellung. Um 1720 baute Graf Johann Christoph Ferdinand von Mallenthein den Ort zum Manufakturzentrum aus und holte Fachkräfte aus Schwaben, Sachsen und Mähren. 1727 wurde Siegharts zum Markt erhoben. Händler verkauften Bänder und Textilien in der Habsburgermonarchie; so erhielt die Gegend den Namen „Bandlkramerlandl“, das Land der Bandwarenhändler. Das Schloss, das die Gemeinde 1891 erwarb und seit 1897 als Rathaus nutzt, erinnert an die Grundherrschaft. In der ehemaligen Kapelle sind Fresken von Carlo Carlone aus dem Jahr 1717 erhalten. Das Lebende Textilmuseum zeigt dieses Erbe mit historischen Webstühlen und Maschinen.",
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
    "title": "Groß-Siegharts – the Waldviertel’s ribbon-weaving town | Europe Explorer",
    "description": "Discover Groß-Siegharts, a historic textile and ribbon-making centre in the Waldviertel, with its castle, Baroque church and living textile museum.",
    "kicker": "A town shaped by ribbon makers and weavers",
    "lead": "In the heart of the Waldviertel, a small village grew into a textile-making centre whose traders gave the region its distinctive name, Bandlkramerlandl.",
    "support": "Explore the historic centre and the surrounding Waldviertel on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "From textile manufactory to living heritage",
    "factLabel": "Did you know?",
    "fact": "Siegharts was granted market status in 1727. Its textile story is still brought to life by a museum of historic looms and machinery.",
    "imageAlt": "Renaissance castle of Groß-Siegharts, with its distinctive tower and historic courtyard.",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "Discover more places across the Waldviertel, Lower Austria and beyond.",
    "landmarksHeading": "Landmarks and places in Groß-Siegharts",
    "landmarksIntro": "Explore the town’s historic buildings and cultural heritage.",
    "distance": "approx.",
    "tag": "Nearby and beyond",
    "back": "More places in Lower Austria",
    "story": "Groß-Siegharts is one of the Waldviertel’s oldest settlements, recorded as early as the 11th century. Its identity was later shaped by textile making. Around 1720, Count Johann Christoph Ferdinand von Mallenthein began turning the village into a manufacturing centre, bringing skilled workers from Swabia, Saxony and Moravia. In 1727, Siegharts gained market status. Travelling merchants sold ribbons and textiles across the Habsburg lands, giving the area its name, Bandlkramerlandl – the land of ribbon traders. The castle, bought by the municipality in 1891 and used as the town hall since 1897, recalls the age of estate rule. Its former chapel preserves frescoes by Carlo Carlone from 1717. The Living Textile Museum keeps this heritage alive with historic looms and machinery.",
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
    "title": "Groß-Siegharts – la ciudad de los tejedores de cintas | Europe Explorer",
    "description": "Descubre Groß-Siegharts, antiguo centro textil del Waldviertel, con su castillo, iglesia barroca y museo textil vivo.",
    "kicker": "Una localidad marcada por los tejedores y las cintas",
    "lead": "En el corazón del Waldviertel, una pequeña aldea se convirtió en un centro textil y dio a la región el nombre de Bandlkramerlandl.",
    "support": "Explora el centro histórico y los paisajes del Waldviertel en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De manufactura textil a patrimonio vivo",
    "factLabel": "¿Sabías que…?",
    "fact": "Siegharts obtuvo el rango de mercado en 1727. El Museo Textil Vivo conserva telares y máquinas históricas.",
    "imageAlt": "Castillo renacentista de Groß-Siegharts, con su torre característica y patio histórico.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Descubre otros lugares del Waldviertel, Baja Austria y más allá.",
    "landmarksHeading": "Monumentos y lugares de Groß-Siegharts",
    "landmarksIntro": "Descubre los edificios históricos y el patrimonio cultural de la localidad.",
    "distance": "aprox.",
    "tag": "Cerca y más allá",
    "back": "Más lugares de Baja Austria",
    "story": "Groß-Siegharts es uno de los asentamientos más antiguos del Waldviertel y aparece en documentos desde el siglo XI. Su identidad se forjó gracias a la industria textil. Hacia 1720, el conde Johann Christoph Ferdinand von Mallenthein convirtió la pequeña localidad en un centro manufacturero y atrajo a trabajadores especializados de Suabia, Sajonia y Moravia. En 1727 obtuvo el rango de mercado. Los comerciantes vendían cintas y tejidos por los territorios de los Habsburgo; así surgió el nombre Bandlkramerlandl, la tierra de los vendedores de cintas. El castillo, adquirido por el municipio en 1891 y usado como ayuntamiento desde 1897, recuerda la antigua señoría. Su capilla conserva frescos de Carlo Carlone de 1717. El Museo Textil Vivo mantiene este legado con telares y máquinas históricas.",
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
    "title": "Groß-Siegharts – la ville du ruban dans le Waldviertel | Europe Explorer",
    "description": "Découvrez Groß-Siegharts, ancien centre textile du Waldviertel, son château, son église baroque et son musée vivant du textile.",
    "kicker": "Une ville façonnée par les rubaniers et les tisserands",
    "lead": "Au cœur du Waldviertel, un petit village devint un centre textile qui donna à toute la région le nom de Bandlkramerlandl.",
    "support": "Explorez le centre historique et les paysages du Waldviertel sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "De la manufacture au patrimoine textile vivant",
    "factLabel": "Le saviez-vous ?",
    "fact": "Siegharts obtint le statut de bourg en 1727. Son musée vivant présente encore des métiers à tisser et des machines historiques.",
    "imageAlt": "Le château Renaissance de Groß-Siegharts, avec sa tour caractéristique et sa cour historique.",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Découvrez d’autres lieux du Waldviertel, de Basse-Autriche et au-delà.",
    "landmarksHeading": "Monuments et lieux de Groß-Siegharts",
    "landmarksIntro": "Découvrez les bâtiments historiques et le patrimoine culturel de la ville.",
    "distance": "env.",
    "tag": "À proximité et ailleurs",
    "back": "Autres lieux en Basse-Autriche",
    "story": "Groß-Siegharts est l’un des plus anciens villages du Waldviertel et apparaît dans les sources dès le XIe siècle. Son identité s’est construite autour du textile. Vers 1720, le comte Johann Christoph Ferdinand von Mallenthein transforma le village en centre manufacturier et fit venir des ouvriers de Souabe, de Saxe et de Moravie. En 1727, Siegharts obtint le statut de bourg. Des marchands vendaient rubans et étoffes dans la monarchie des Habsbourg ; la région prit le nom de Bandlkramerlandl, le pays des marchands de rubans. Le château, acheté par la commune en 1891 et utilisé comme mairie depuis 1897, rappelle l’époque seigneuriale. Son ancienne chapelle conserve des fresques de Carlo Carlone datant de 1717. Le Musée vivant du textile perpétue cette mémoire avec des métiers à tisser.",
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
    "title": "Groß-Siegharts – la città dei nastri tessuti | Europe Explorer",
    "description": "Scopri Groß-Siegharts, storico centro tessile del Waldviertel, con il castello, la chiesa barocca e il Museo Tessile Vivente.",
    "kicker": "Una città plasmata da nastri e tessitura",
    "lead": "Nel cuore del Waldviertel, un piccolo villaggio divenne un centro tessile e diede alla regione il nome di Bandlkramerlandl.",
    "support": "Esplora il centro storico e il paesaggio del Waldviertel sulla mappa di Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Dalla manifattura al patrimonio tessile vivente",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1727 Siegharts ottenne il titolo di borgo di mercato. Il Museo Tessile Vivente conserva telai e macchinari storici.",
    "imageAlt": "Il castello rinascimentale di Groß-Siegharts, con la sua torre caratteristica e il cortile storico.",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Scopri altri luoghi nel Waldviertel, in Bassa Austria e oltre.",
    "landmarksHeading": "Monumenti e luoghi di Groß-Siegharts",
    "landmarksIntro": "Scopri gli edifici storici e il patrimonio culturale della città.",
    "distance": "circa",
    "tag": "Vicino e oltre",
    "back": "Altri luoghi in Bassa Austria",
    "story": "Groß-Siegharts è uno degli insediamenti più antichi del Waldviertel, documentato dall’XI secolo. La sua identità si è formata attorno alla produzione tessile. Intorno al 1720 il conte Johann Christoph Ferdinand von Mallenthein trasformò il villaggio in un centro manifatturiero, attirando artigiani dalla Svevia, dalla Sassonia e dalla Moravia. Nel 1727 Siegharts ottenne il titolo di borgo di mercato. Commercianti vendevano nastri e tessuti nei territori asburgici; da qui il nome Bandlkramerlandl, la terra dei venditori di nastri. Il castello, acquistato dal comune nel 1891 e usato come municipio dal 1897, ricorda l’epoca della signoria. Nell’antica cappella si conservano affreschi di Carlo Carlone del 1717. Il Museo Tessile Vivente racconta questa eredità con telai e macchinari storici.",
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
    "title": "Groß-Siegharts – stad van de lintwevers | Europe Explorer",
    "description": "Ontdek Groß-Siegharts, het historische textielcentrum van het Waldviertel, met kasteel, barokke kerk en levend textielmuseum.",
    "kicker": "Een stad gevormd door linten en weefkunst",
    "lead": "In het hart van het Waldviertel groeide een klein dorp uit tot een textielcentrum dat de streek de naam Bandlkramerlandl gaf.",
    "support": "Verken het historische centrum en het Waldviertel op de kaart van Europe Explorer.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van textielmanufactuur tot levend erfgoed",
    "factLabel": "Wist je dat?",
    "fact": "Siegharts kreeg in 1727 marktrechten. Het Levende Textielmuseum toont nog altijd historische weefgetouwen en machines.",
    "imageAlt": "Het renaissancekasteel van Groß-Siegharts met zijn markante toren en historische binnenplaats.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "Ontdek meer plaatsen in het Waldviertel, Neder-Oostenrijk en daarbuiten.",
    "landmarksHeading": "Bezienswaardigheden in Groß-Siegharts",
    "landmarksIntro": "Ontdek historische gebouwen en het culturele erfgoed van de stad.",
    "distance": "ca.",
    "tag": "Dichtbij en verder weg",
    "back": "Meer plaatsen in Neder-Oostenrijk",
    "story": "Groß-Siegharts behoort tot de oudste nederzettingen van het Waldviertel en wordt al in bronnen uit de elfde eeuw genoemd. Het karakter van de plaats ontstond later door de textielnijverheid. Rond 1720 bouwde graaf Johann Christoph Ferdinand von Mallenthein het dorp uit tot productiecentrum en haalde vaklieden uit Zwaben, Saksen en Moravië. In 1727 kreeg Siegharts marktrechten. Handelaren verkochten linten en textiel in het Habsburgse rijk; zo ontstond de naam Bandlkramerlandl, het land van de lintverkopers. Het kasteel, dat de gemeente in 1891 kocht en sinds 1897 als gemeentehuis gebruikt, herinnert aan de heerlijkheid. In de voormalige kapel zijn fresco’s van Carlo Carlone uit 1717 bewaard. Het Levende Textielmuseum toont dit erfgoed met historische weefgetouwen.",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Groß-Siegharts</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Groß-Siegharts', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 48.79180, longitude: 15.40429 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Groß-Siegharts', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Groß-Siegharts</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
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
