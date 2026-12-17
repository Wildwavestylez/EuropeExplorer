import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/grundlsee'
const DESTINATION_ID = 'at-grundlsee'
const CENTER = { lat: '47.629722', lon: '13.850833', zoom: '13' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Grundlsee alpine lake and Ausseerland natural landscape; seven localized SSR variants.
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/1/1c/View_of_Grundlsee.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:View_of_Grundlsee.jpg',
  author: 'acediscovery',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'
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
    "title": "Grundlsee – štýrské moře pod skalami Totes Gebirge | Europe Explorer",
    "description": "Objevte Grundlsee, největší jezero Štýrska v krajině Ausseerlandu. Poznejte horské scenérie, přírodní břehy a cestu k Toplitzsee a Kammersee.",
    "kicker": "Alpské jezero a přírodní krajina Ausseerlandu",
    "lead": "Pod severními vápencovými štíty Totes Gebirge se rozprostírá Grundlsee, horské jezero s přírodními břehy, malými vesnicemi a cestami do tichých údolí.",
    "support": "Prozkoumejte jezero, okolní sídla, vyhlídky a výletní trasy v mapě Europe Exploreru.",
    "cta": "Prozkoumat Grundlsee na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Grundlsee měří přibližně 5,7 km na délku a s plochou 4,22 km² je největším jezerem Štýrska.",
    "imageAlt": "Horské jezero Grundlsee s okolními alpskými svahy ve Štýrsku.",
    "back": "Zpět na průvodce Štýrskem",
    "distance": "přibližně",
    "tag": "MAPA DESTINACE",
    "storyTitle": "Jezero, horské stěny a cesta ke třem jezerům",
    "landmarksHeading": "Grundlsee",
    "landmarksIntro": "Prozkoumejte jezero, okolní sídla, vyhlídky a výletní trasy v mapě Europe Exploreru.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Prozkoumejte jezero, okolní sídla, vyhlídky a výletní trasy v mapě Europe Exploreru.",
    "story": "Grundlsee leží v Ausseerlandu na severu Štýrska, v krajině sevřené vápencovými horami Totes Gebirge. Jeho hladina se táhne téměř šest kilometrů a odráží proměny horského počasí i strmé svahy nad břehy. Jezero napájejí mimo jiné potoky Stimitz a Toplitz; odtok Grundlseer Traun pokračuje směrem k řece Traun a Dunaji. Místní obec připomíná první písemnou zmínku o názvu Grundlsee už z roku 1188. V létě lákají přírodní pláže, koupání a plavba, zatímco okolní cesty vedou k horským vyhlídkám a do chráněné krajiny. Na východním konci u Gößlu začíná pěší cesta k Toplitzsee a dál k malému Kammersee; tradiční lodě propojují výlet známý jako Tříjezerová túra. Grundlsee tak není jen vodní plocha, ale vstupní brána do klidnějšího alpského světa Ausseerlandu."
  },
  "de": {
    "locale": "de_AT",
    "region": "Steiermark",
    "country": "Österreich",
    "title": "Grundlsee – das steirische Meer am Fuße des Toten Gebirges | Europe Explorer",
    "description": "Entdecken Sie den Grundlsee, den größten See der Steiermark im Ausseerland. Erleben Sie alpine Ufer, Gößl und Ausflüge zum Toplitzsee und Kammersee.",
    "kicker": "Alpiner See und Naturraum des Ausseerlandes",
    "lead": "Unter den Kalkgipfeln des Toten Gebirges liegt der Grundlsee: ein Bergsee mit naturnahen Ufern, kleinen Ortschaften und Wegen in stille Täler.",
    "support": "Entdecken Sie See, Orte, Aussichtspunkte und Ausflugswege auf der Europe-Explorer-Karte.",
    "cta": "Grundlsee auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Der Grundlsee ist rund 5,7 Kilometer lang und mit 4,22 km² der größte See der Steiermark.",
    "imageAlt": "Der alpine Grundlsee mit den umliegenden Berghängen in der Steiermark.",
    "back": "Zurück zum Steiermark-Guide",
    "distance": "etwa",
    "tag": "ENTDECKUNGSKARTE",
    "storyTitle": "See, Kalkberge und die Route zu drei Bergseen",
    "landmarksHeading": "Grundlsee",
    "landmarksIntro": "Entdecken Sie See, Orte, Aussichtspunkte und Ausflugswege auf der Europe-Explorer-Karte.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Entdecken Sie See, Orte, Aussichtspunkte und Ausflugswege auf der Europe-Explorer-Karte.",
    "story": "Der Grundlsee liegt im Ausseerland im Norden der Steiermark, eingebettet in die Kalklandschaft des Toten Gebirges. Fast sechs Kilometer zieht sich seine Wasserfläche durch das Tal und spiegelt steile Bergflanken und den wechselnden Himmel. Zuflüsse wie Stimitz und Toplitz speisen den See; die Grundlseer Traun führt sein Wasser weiter in Richtung Traun und Donau. Die Gemeinde verweist auf eine frühe schriftliche Erwähnung des Namens Grundlsee aus dem Jahr 1188. Im Sommer locken naturnahe Badeplätze, Wassersport und Schifffahrt, während Wanderwege zu Aussichtspunkten und in geschützte alpine Landschaften führen. Am östlichen Ende bei Gößl beginnt der Weg zum Toplitzsee und weiter zum kleinen Kammersee. Traditionelle Holzboote verbinden die Gewässer bei der Drei-Seen-Tour. So ist der Grundlsee nicht nur ein beliebter See, sondern auch ein Ausgangspunkt, um das ruhigere Bergland des Ausseerlandes zu entdecken."
  },
  "en": {
    "locale": "en_AT",
    "region": "Styria",
    "country": "Austria",
    "title": "Grundlsee – Styria’s alpine lake beneath the Totes Gebirge | Europe Explorer",
    "description": "Discover Grundlsee, Styria’s largest lake in the Ausseerland. Explore alpine shores, Gößl and routes to the secluded Toplitzsee and Kammersee lakes.",
    "kicker": "Alpine lake and the natural landscape of Ausseerland",
    "lead": "Below the limestone peaks of the Totes Gebirge lies Grundlsee, a mountain lake edged by natural shores, small settlements and trails into quiet valleys.",
    "support": "Explore the lake, nearby villages, viewpoints and excursion routes on the Europe Explorer map.",
    "cta": "Explore Grundlsee on the map",
    "factLabel": "Did you know?",
    "fact": "Grundlsee is about 5.7 kilometres long and, at 4.22 square kilometres, is the largest lake in Styria.",
    "imageAlt": "The alpine lake Grundlsee and its surrounding mountain slopes in Styria.",
    "back": "Back to the Styria guide",
    "distance": "about",
    "tag": "DESTINATION MAP",
    "storyTitle": "A lake, limestone mountains and a three-lake journey",
    "landmarksHeading": "Grundlsee",
    "landmarksIntro": "Explore the lake, nearby villages, viewpoints and excursion routes on the Europe Explorer map.",
    "relatedHeading": "Keep discovering Europe",
    "relatedIntro": "Explore the lake, nearby villages, viewpoints and excursion routes on the Europe Explorer map.",
    "story": "Grundlsee lies in the Ausseerland of northern Styria, framed by the limestone mountains of the Totes Gebirge. Its water stretches for almost six kilometres through the valley, reflecting steep slopes and the changing alpine sky. Streams including the Stimitz and Toplitz feed the lake, while the Grundlseer Traun carries its waters onward toward the Traun and Danube. The local municipality records the name Grundlsee in a document as early as 1188. In summer, natural bathing shores, boating and water sports draw visitors; walking routes lead to viewpoints and protected mountain landscapes. At the eastern end near Gößl, trails continue to the Toplitzsee and then the small Kammersee. Traditional wooden boats connect the lakes on the Three Lakes excursion. Grundlsee is more than a scenic stretch of water: it is a gateway to the quieter alpine world of the Ausseerland, where lakeside villages and mountain paths share the same landscape."
  },
  "es": {
    "locale": "es_AT",
    "region": "Estiria",
    "country": "Austria",
    "title": "Grundlsee – lago alpino de Estiria al pie del Totes Gebirge | Europe Explorer",
    "description": "Descubra Grundlsee, el lago más grande de Estiria, en el Ausseerland. Explore sus orillas alpinas, Gößl y las rutas hacia Toplitzsee y Kammersee.",
    "kicker": "Lago alpino y paisaje natural del Ausseerland",
    "lead": "Bajo las cumbres calizas del Totes Gebirge se encuentra Grundlsee, un lago de montaña con orillas naturales, pequeños pueblos y senderos hacia valles tranquilos.",
    "support": "Explore el lago, pueblos cercanos, miradores y rutas en el mapa de Europe Explorer.",
    "cta": "Explorar Grundlsee en el mapa",
    "factLabel": "¿Sabía que…?",
    "fact": "Grundlsee tiene unos 5,7 kilómetros de longitud y, con 4,22 km², es el lago más grande de Estiria.",
    "imageAlt": "El lago alpino Grundlsee y las laderas montañosas que lo rodean en Estiria.",
    "back": "Volver a la guía de Estiria",
    "distance": "aproximadamente",
    "tag": "MAPA DEL DESTINO",
    "storyTitle": "Un lago, montañas calizas y la ruta de los tres lagos",
    "landmarksHeading": "Grundlsee",
    "landmarksIntro": "Explore el lago, pueblos cercanos, miradores y rutas en el mapa de Europe Explorer.",
    "relatedHeading": "Siga descubriendo Europa",
    "relatedIntro": "Explore el lago, pueblos cercanos, miradores y rutas en el mapa de Europe Explorer.",
    "story": "Grundlsee se encuentra en el Ausseerland, al norte de Estiria, rodeado por las montañas calizas del Totes Gebirge. Su superficie se extiende casi seis kilómetros por el valle y refleja las laderas escarpadas y el cambiante cielo alpino. Arroyos como el Stimitz y el Toplitz alimentan el lago; la Grundlseer Traun conduce sus aguas hacia el Traun y el Danubio. El municipio menciona una primera referencia escrita al nombre Grundlsee ya en 1188. En verano, las orillas naturales para bañarse, la navegación y los deportes acuáticos atraen visitantes, mientras los senderos llevan a miradores y paisajes montañosos protegidos. Cerca de Gößl comienza el camino al Toplitzsee y después al pequeño Kammersee. Barcas tradicionales conectan los lagos en la Ruta de los Tres Lagos. Grundlsee es mucho más que una vista pintoresca: constituye una puerta al tranquilo mundo alpino del Ausseerland."
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Styrie",
    "country": "Autriche",
    "title": "Grundlsee – lac alpin de Styrie au pied du Totes Gebirge | Europe Explorer",
    "description": "Découvrez Grundlsee, le plus grand lac de Styrie dans l’Ausseerland. Explorez ses rives alpines, Gößl et les itinéraires vers Toplitzsee et Kammersee.",
    "kicker": "Lac alpin et paysage naturel de l’Ausseerland",
    "lead": "Au pied des sommets calcaires du Totes Gebirge s’étend Grundlsee, un lac de montagne bordé de rives naturelles, de petits villages et de sentiers vers des vallées paisibles.",
    "support": "Explorez le lac, les villages voisins, les belvédères et les itinéraires sur la carte Europe Explorer.",
    "cta": "Explorer Grundlsee sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Grundlsee mesure environ 5,7 kilomètres de long et, avec 4,22 km², est le plus grand lac de Styrie.",
    "imageAlt": "Le lac alpin Grundlsee et les versants montagneux qui l’entourent en Styrie.",
    "back": "Retour au guide de Styrie",
    "distance": "environ",
    "tag": "CARTE DE DESTINATION",
    "storyTitle": "Un lac, des montagnes calcaires et la route des trois lacs",
    "landmarksHeading": "Grundlsee",
    "landmarksIntro": "Explorez le lac, les villages voisins, les belvédères et les itinéraires sur la carte Europe Explorer.",
    "relatedHeading": "Poursuivez votre découverte de l’Europe",
    "relatedIntro": "Explorez le lac, les villages voisins, les belvédères et les itinéraires sur la carte Europe Explorer.",
    "story": "Grundlsee se trouve dans l’Ausseerland, au nord de la Styrie, au milieu des montagnes calcaires du Totes Gebirge. Son plan d’eau s’étire sur près de six kilomètres dans la vallée et reflète les pentes abruptes ainsi que le ciel alpin changeant. Des cours d’eau comme le Stimitz et le Toplitz alimentent le lac ; la Grundlseer Traun entraîne ses eaux vers la Traun puis le Danube. La commune mentionne une première trace écrite du nom Grundlsee dès 1188. En été, les plages naturelles, la navigation et les activités nautiques attirent les visiteurs, tandis que les sentiers conduisent aux belvédères et aux paysages montagnards protégés. Près de Gößl, un chemin mène au Toplitzsee puis au petit Kammersee. Des bateaux traditionnels relient les lacs lors de l’excursion des Trois Lacs. Grundlsee est une porte d’entrée vers l’univers alpin paisible de l’Ausseerland."
  },
  "it": {
    "locale": "it_AT",
    "region": "Stiria",
    "country": "Austria",
    "title": "Grundlsee – lago alpino della Stiria ai piedi del Totes Gebirge | Europe Explorer",
    "description": "Scoprite Grundlsee, il lago più grande della Stiria nell’Ausseerland. Esplorate rive alpine, Gößl e i percorsi verso Toplitzsee e Kammersee.",
    "kicker": "Lago alpino e paesaggio naturale dell’Ausseerland",
    "lead": "Sotto le cime calcaree del Totes Gebirge si trova Grundlsee, un lago di montagna con rive naturali, piccoli centri abitati e sentieri verso valli tranquille.",
    "support": "Esplorate il lago, i paesi vicini, i punti panoramici e gli itinerari sulla mappa Europe Explorer.",
    "cta": "Esplora Grundlsee sulla mappa",
    "factLabel": "Lo sapevate?",
    "fact": "Grundlsee è lungo circa 5,7 chilometri e, con 4,22 km², è il lago più grande della Stiria.",
    "imageAlt": "Il lago alpino Grundlsee con i pendii montani circostanti in Stiria.",
    "back": "Torna alla guida della Stiria",
    "distance": "circa",
    "tag": "MAPPA DELLA DESTINAZIONE",
    "storyTitle": "Un lago, montagne calcaree e il percorso dei tre laghi",
    "landmarksHeading": "Grundlsee",
    "landmarksIntro": "Esplorate il lago, i paesi vicini, i punti panoramici e gli itinerari sulla mappa Europe Explorer.",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Esplorate il lago, i paesi vicini, i punti panoramici e gli itinerari sulla mappa Europe Explorer.",
    "story": "Grundlsee si trova nell’Ausseerland, nel nord della Stiria, circondato dalle montagne calcaree del Totes Gebirge. La sua superficie si allunga per quasi sei chilometri nella valle, riflettendo i ripidi versanti e il mutevole cielo alpino. Torrenti come lo Stimitz e il Toplitz alimentano il lago; la Grundlseer Traun ne porta le acque verso la Traun e il Danubio. Il comune ricorda una prima menzione scritta del nome Grundlsee già nel 1188. In estate le rive naturali per il bagno, la navigazione e gli sport acquatici attirano visitatori, mentre i sentieri conducono a punti panoramici e paesaggi montani protetti. Vicino a Gößl parte il percorso verso Toplitzsee e poi il piccolo Kammersee. Barche tradizionali collegano i laghi nel Giro dei Tre Laghi. Grundlsee è una porta verso il tranquillo mondo alpino dell’Ausseerland."
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Stiermarken",
    "country": "Oostenrijk",
    "title": "Grundlsee – het alpenmeer van Stiermarken aan de voet van het Totes Gebirge | Europe Explorer",
    "description": "Ontdek Grundlsee, het grootste meer van Stiermarken in het Ausseerland. Verken de alpine oevers, Gößl en routes naar Toplitzsee en Kammersee.",
    "kicker": "Alpenmeer en natuurgebied van het Ausseerland",
    "lead": "Onder de kalksteenpieken van het Totes Gebirge ligt Grundlsee, een bergmeer met natuurlijke oevers, kleine dorpen en wandelpaden naar stille dalen.",
    "support": "Verken het meer, omliggende dorpen, uitzichtpunten en excursieroutes op de Europe Explorer-kaart.",
    "cta": "Grundlsee op de kaart ontdekken",
    "factLabel": "Wist u dat?",
    "fact": "Grundlsee is ongeveer 5,7 kilometer lang en met 4,22 km² het grootste meer van Stiermarken.",
    "imageAlt": "Het alpine meer Grundlsee met de omliggende berghellingen in Stiermarken.",
    "back": "Terug naar de gids van Stiermarken",
    "distance": "ongeveer",
    "tag": "BESTEMMINGSKAART",
    "storyTitle": "Een meer, kalkbergen en de route langs drie meren",
    "landmarksHeading": "Grundlsee",
    "landmarksIntro": "Verken het meer, omliggende dorpen, uitzichtpunten en excursieroutes op de Europe Explorer-kaart.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "Verken het meer, omliggende dorpen, uitzichtpunten en excursieroutes op de Europe Explorer-kaart.",
    "story": "Grundlsee ligt in het Ausseerland in het noorden van Stiermarken, omringd door de kalkbergen van het Totes Gebirge. Het water strekt zich bijna zes kilometer door het dal uit en weerspiegelt steile hellingen en de wisselende alpiene hemel. Beken zoals de Stimitz en Toplitz voeden het meer; de Grundlseer Traun voert het water verder richting Traun en Donau. De gemeente vermeldt dat de naam Grundlsee al in 1188 schriftelijk werd genoemd. In de zomer trekken natuurlijke zwemoevers, varen en watersport bezoekers, terwijl wandelroutes naar uitzichtpunten en beschermde berglandschappen leiden. Bij Gößl begint het pad naar Toplitzsee en vervolgens naar het kleine Kammersee. Traditionele houten boten verbinden de meren tijdens de Drie-Meren-Tour. Grundlsee vormt een toegangspoort tot de rustige alpiene wereld van het Ausseerland."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Grundlsee</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'LakeBodyOfWater', name: 'Grundlsee', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.4869, longitude: 14.9946 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Grundlsee', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Grundlsee</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4000" height="2250" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
