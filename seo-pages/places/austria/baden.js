import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/baden'
const DESTINATION_ID = 'at-baden'
const CENTER = { lat: '48.01018', lon: '16.23207', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/e/e7/Baden_bei_Wien_-_Casino_%284%29.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Baden_bei_Wien_-_Casino_%284%29.JPG',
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
    "title": "Baden – císařské lázně a kulturní dědictví UNESCO | Europe Explorer",
    "description": "Poznejte Baden u Vídně: historické lázně, Kurpark, biedermeierovské centrum, Beethovenovu hudební stopu a světové dědictví UNESCO.",
    "kicker": "Císařské lázně na okraji Vídeňského lesa",
    "lead": "Baden spojuje římské sirné prameny, elegantní lázeňskou architekturu a zelené parky v městě, kam se za odpočinkem vracela habsburská dvorská společnost. Jeho historické lázeňské jádro je součástí světového dědictví UNESCO.",
    "support": "Na mapě Europe Exploreru prozkoumáte lázeňskou čtvrť, historické centrum i cesty do Helenentalu.",
    "cta": "Prozkoumat Baden na mapě",
    "storyTitle": "Město, které vyrostlo kolem léčivých pramenů",
    "story": "Baden leží na okraji Vídeňského lesa, kde se Helenental otevírá do Vídeňské pánve. Jeho sirné prameny znali už Římané a lázeňská tradice proměnila město v lázně. Na počátku 19. století zde císař František I. trávil letní měsíce a následovala jej aristokracie i umělci. Po požáru roku 1812 získalo centrum jednotnější klasicistní a biedermeierovskou podobu, spojenou s architektem Josephem Kornhäuselem. Lázeňský život se soustředil kolem Kurparku, Kurhausu, Trinkhalle a divadel; pás vil a zahrad propojil město s okolní krajinou. Baden je také městem hudby: Beethoven zde opakovaně pobýval a pracoval mimo jiné na Deváté symfonii. Roku 2021 se město stalo součástí světového dědictví UNESCO Great Spa Towns of Europe. Příběh města propojuje prameny, architekturu a kulturu.",
    "factLabel": "Věděli jste?",
    "fact": "Baden je jedním z jedenácti evropských lázeňských měst společně zapsaných na seznamu UNESCO v roce 2021.",
    "imageAlt": "Historický lázeňský Kurhaus v Badenu, dnes kasino a kongresové centrum",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Badenu",
    "landmarksIntro": "Samostatné průvodce významnými památkami Badenu budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Badenu zatím připravujeme.",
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
    "title": "Baden bei Wien – kaiserliche Kurstadt und UNESCO-Erbe | Europe Explorer",
    "description": "Entdecken Sie Baden bei Wien: historische Thermen, Kurpark, Biedermeier-Altstadt, Beethovens musikalisches Erbe und UNESCO-Welterbe.",
    "kicker": "Kaiserliche Kurstadt am Rand des Wienerwaldes",
    "lead": "Baden verbindet römische Schwefelquellen, elegante Kurarchitektur und weitläufige Parks. Hier erholte sich einst der Habsburger Hof; heute erzählt das historische Kurviertel von Europas großer Badekultur und gehört zum UNESCO-Welterbe.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie das Kurviertel, die Altstadt und die Wege ins Helenental.",
    "cta": "Baden auf der Karte entdecken",
    "storyTitle": "Eine Stadt, die aus ihren Thermalquellen gewachsen ist",
    "story": "Baden liegt am Rand des Wienerwaldes, wo sich das Helenental zum Wiener Becken öffnet. Seine Schwefelquellen kannten schon die Römer; später wurde der Ort ein beliebtes Kurbad der Habsburger. Zu Beginn des 19. Jahrhunderts verbrachte Kaiser Franz I. hier die Sommermonate, ihm folgten Adel und Künstler. Nach dem Brand von 1812 erhielt das Zentrum sein klassizistisches und Biedermeier-Gepräge, verbunden mit Joseph Kornhäusel. Kurpark, Kurhaus, Trinkhalle, Theater, Villen und Gärten prägten das Stadtbild. Auch die Musik prägt Baden: Beethoven hielt sich wiederholt hier auf und arbeitete an Teilen seiner Neunten Symphonie. 2021 wurde die Stadt Teil der UNESCO-Welterbestätte Great Spa Towns of Europe. Thermalquellen, Architektur und Kultur bestimmen bis heute ihren Charakter.",
    "factLabel": "Schon gewusst?",
    "fact": "Baden ist eine von elf europäischen Kurstädten, die 2021 gemeinsam in die UNESCO-Welterbeliste aufgenommen wurden.",
    "imageAlt": "Das historische Kurhaus in Baden, heute Casino und Kongresszentrum",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung – unabhängig von Regional- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten in Baden",
    "landmarksIntro": "Eigene Guides zu bedeutenden Sehenswürdigkeiten Badens werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigene Seiten zu Badens Sehenswürdigkeiten sind in Vorbereitung.",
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
    "title": "Baden bei Wien – an imperial spa town and UNESCO heritage | Europe Explorer",
    "description": "Discover Baden near Vienna: historic thermal baths, the Kurpark, Biedermeier streets, Beethoven’s legacy and UNESCO World Heritage.",
    "kicker": "An imperial spa town on the edge of the Vienna Woods",
    "lead": "Baden brings together Roman sulphur springs, elegant spa architecture and leafy parks. Once a summer retreat for the Habsburg court, its historic spa quarter now forms part of a UNESCO World Heritage site.",
    "support": "Explore Baden’s spa quarter, historic centre and routes into the Helenental valley on the Europe Explorer map.",
    "cta": "Explore Baden on the map",
    "storyTitle": "A town shaped by its thermal springs",
    "story": "Baden stands on the edge of the Vienna Woods, where the Helenental opens towards the Vienna Basin. Its sulphur springs were known in Roman times; later, the town became a fashionable Habsburg spa. In the early nineteenth century Emperor Francis I spent summers here, followed by aristocrats and artists. After the fire of 1812, the centre gained a Neoclassical and Biedermeier character shaped by Joseph Kornhäusel. Social life gathered around the Kurpark, Kurhaus, Trinkhalle and theatres. Villas and gardens extended into the wooded hills. Baden is also a city of music: Beethoven stayed here repeatedly and worked on parts of his Ninth Symphony. In 2021, it joined the UNESCO-listed Great Spa Towns of Europe. Thermal springs, architecture and culture still define the town.",
    "factLabel": "Did you know?",
    "fact": "Baden is one of eleven European spa towns jointly inscribed on the UNESCO World Heritage List in 2021.",
    "imageAlt": "The historic Kurhaus in Baden, now home to a casino and conference centre",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight closest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Places and landmarks in Baden",
    "landmarksIntro": "Dedicated guides to Baden’s major landmarks will be added gradually.",
    "emptyLandmarks": "Standalone landmark pages for Baden are being prepared.",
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
    "title": "Baden bei Wien – balneario imperial y patrimonio UNESCO | Europe Explorer",
    "description": "Descubre Baden, cerca de Viena: sus termas históricas, el Kurpark, el centro Biedermeier, Beethoven y el patrimonio mundial de la UNESCO.",
    "kicker": "Balneario imperial a las puertas del Bosque de Viena",
    "lead": "Baden reúne manantiales sulfurosos de origen romano, arquitectura termal elegante y parques frondosos. Fue refugio estival de la corte de los Habsburgo y hoy su barrio termal histórico forma parte del Patrimonio Mundial de la UNESCO.",
    "support": "Explora en el mapa de Europe Explorer el barrio termal, el centro histórico y los caminos del valle de Helenental.",
    "cta": "Explorar Baden en el mapa",
    "storyTitle": "Una ciudad nacida alrededor de sus aguas termales",
    "story": "Baden se encuentra al borde del Bosque de Viena, donde el Helenental se abre hacia la cuenca vienesa. Los romanos ya conocían sus manantiales sulfurosos; más tarde, la localidad se convirtió en un balneario de los Habsburgo. A comienzos del siglo XIX, el emperador Francisco I pasaba aquí el verano, seguido por aristócratas y artistas. Tras el incendio de 1812, el centro adquirió un carácter neoclásico y Biedermeier, ligado a Joseph Kornhäusel. Kurpark, Kurhaus, Trinkhalle, teatros, villas y jardines dieron forma a la ciudad. Baden también es una ciudad de música: Beethoven residió aquí varias veces y trabajó en su Novena sinfonía. En 2021 pasó a formar parte del Patrimonio Mundial de la UNESCO Great Spa Towns of Europe. Aguas termales, arquitectura y cultura definen su identidad.",
    "factLabel": "¿Sabías que…?",
    "fact": "Baden es una de las once ciudades balnearias europeas inscritas conjuntamente en la lista de la UNESCO en 2021.",
    "imageAlt": "El histórico Kurhaus de Baden, hoy casino y centro de congresos",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.",
    "landmarksHeading": "Lugares de interés de Baden",
    "landmarksIntro": "Las guías dedicadas a los principales monumentos de Baden se incorporarán gradualmente.",
    "emptyLandmarks": "Las páginas independientes de monumentos de Baden están en preparación.",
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
    "title": "Baden bei Wien – ville thermale impériale et patrimoine UNESCO | Europe Explorer",
    "description": "Découvrez Baden près de Vienne : thermes historiques, Kurpark, centre Biedermeier, héritage de Beethoven et patrimoine mondial UNESCO.",
    "kicker": "Une ville thermale impériale aux portes du Wienerwald",
    "lead": "Baden réunit des sources sulfureuses connues depuis l’époque romaine, une élégante architecture thermale et de grands parcs. Ancien séjour estival de la cour des Habsbourg, son quartier thermal historique appartient aujourd’hui au patrimoine mondial de l’UNESCO.",
    "support": "Explorez le quartier thermal, le centre historique et les chemins de l’Helenental sur la carte Europe Explorer.",
    "cta": "Explorer Baden sur la carte",
    "storyTitle": "Une ville façonnée par ses sources thermales",
    "story": "Baden se situe à la lisière du Wienerwald, là où l’Helenental s’ouvre sur le bassin de Vienne. Ses sources sulfureuses étaient connues des Romains ; la ville devint ensuite une station thermale prisée des Habsbourg. Au début du XIXe siècle, l’empereur François Ier y passait l’été, attirant aristocrates et artistes. Après l’incendie de 1812, le centre adopta un caractère classique et Biedermeier, lié à Joseph Kornhäusel. Kurpark, Kurhaus, Trinkhalle, théâtres, villas et jardins façonnaient la ville. Baden est aussi une ville de musique : Beethoven y séjourna plusieurs fois et travailla à sa Neuvième Symphonie. En 2021, elle a rejoint le patrimoine UNESCO des Great Spa Towns of Europe. Sources, architecture et culture façonnent son identité.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Baden est l’une des onze villes thermales européennes inscrites ensemble au patrimoine mondial de l’UNESCO en 2021.",
    "imageAlt": "L’ancien Kurhaus de Baden, aujourd’hui casino et centre de congrès",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Baden",
    "landmarksIntro": "Des guides consacrés aux principaux monuments de Baden seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments de Baden sont en préparation.",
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
    "title": "Baden bei Wien – terme imperiali e patrimonio UNESCO | Europe Explorer",
    "description": "Scopri Baden vicino a Vienna: terme storiche, Kurpark, centro Biedermeier, Beethoven e il patrimonio mondiale UNESCO.",
    "kicker": "Una città termale imperiale ai margini del Wienerwald",
    "lead": "Baden unisce sorgenti sulfuree di epoca romana, raffinata architettura termale e parchi alberati. Fu una residenza estiva della corte asburgica e oggi il suo quartiere termale storico fa parte del Patrimonio mondiale UNESCO.",
    "support": "Esplora sulla mappa di Europe Explorer il quartiere termale, il centro storico e i sentieri dell’Helenental.",
    "cta": "Esplora Baden sulla mappa",
    "storyTitle": "Una città cresciuta attorno alle sorgenti termali",
    "story": "Baden sorge ai margini del Wienerwald, dove l’Helenental si apre verso il bacino di Vienna. Le sorgenti sulfuree erano note ai Romani; in seguito la città divenne una rinomata località termale degli Asburgo. All’inizio del XIX secolo l’imperatore Francesco I vi trascorreva l’estate, attirando aristocratici e artisti. Dopo l’incendio del 1812, il centro assunse un carattere neoclassico e Biedermeier, legato a Joseph Kornhäusel. La vita mondana ruotava attorno al Kurpark, al Kurhaus, alla Trinkhalle e ai teatri. Ville e giardini si estendevano sui pendii boscosi. Baden è anche una città della musica: Beethoven vi soggiornò più volte e lavorò alla Nona Sinfonia. Nel 2021 è entrata nel sito UNESCO Great Spa Towns of Europe. Acque termali, architettura e cultura ne definiscono l’identità.",
    "factLabel": "Lo sapevi?",
    "fact": "Baden è una delle undici città termali europee iscritte insieme nella Lista del Patrimonio mondiale UNESCO nel 2021.",
    "imageAlt": "Lo storico Kurhaus di Baden, oggi casinò e centro congressi",
    "relatedHeading": "Continua a esplorare l’Europa",
    "relatedIntro": "Le altre otto destinazioni più vicine in linea d’aria, senza considerare i confini regionali o nazionali.",
    "landmarksHeading": "Luoghi e monumenti di Baden",
    "landmarksIntro": "Le guide dedicate ai principali monumenti di Baden saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine autonome dei monumenti di Baden sono in preparazione.",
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
    "title": "Baden bei Wenen – keizerlijke kuurstad en UNESCO-erfgoed | Europe Explorer",
    "description": "Ontdek Baden bij Wenen: historische thermen, het Kurpark, Biedermeier-centrum, Beethovens muzikale erfenis en UNESCO-werelderfgoed.",
    "kicker": "Keizerlijke kuurstad aan de rand van het Wienerwald",
    "lead": "Baden brengt Romeinse zwavelbronnen, elegante kuurarchitectuur en groene parken samen. Ooit was het een zomerverblijf van het Habsburgse hof; het historische kuurkwartier maakt nu deel uit van UNESCO-werelderfgoed.",
    "support": "Verken op de Europe Explorer-kaart het kuurkwartier, het historische centrum en de routes door het Helenental.",
    "cta": "Ontdek Baden op de kaart",
    "storyTitle": "Een stad die rond haar thermale bronnen groeide",
    "story": "Baden ligt aan de rand van het Wienerwald, waar het Helenental uitkomt op het Weense Bekken. De zwavelbronnen waren al bij de Romeinen bekend; later werd Baden een geliefd kuuroord van de Habsburgers. Begin negentiende eeuw bracht keizer Frans I hier de zomer door, gevolgd door adel en kunstenaars. Na de brand van 1812 kreeg het centrum een classicistische en Biedermeier-uitstraling, verbonden met Joseph Kornhäusel. Kurpark, Kurhaus, Trinkhalle, theaters, villa’s en tuinen bepaalden het stadsbeeld. Baden is ook een stad van muziek: Beethoven verbleef er meermaals en werkte aan delen van zijn Negende symfonie. In 2021 werd Baden opgenomen in het UNESCO-werelderfgoed Great Spa Towns of Europe. Bronnen, architectuur en cultuur bepalen nog steeds het karakter.",
    "factLabel": "Wist je dat?",
    "fact": "Baden is een van elf Europese kuursteden die in 2021 gezamenlijk op de UNESCO-Werelderfgoedlijst zijn geplaatst.",
    "imageAlt": "Het historische Kurhaus in Baden, tegenwoordig casino en congrescentrum",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen in vogelvlucht, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden in Baden",
    "landmarksIntro": "Eigen gidsen voor de belangrijkste bezienswaardigheden van Baden worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Zelfstandige pagina’s over bezienswaardigheden van Baden worden voorbereid.",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Baden</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Baden', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Baden', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Baden</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4959" height="2367" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
