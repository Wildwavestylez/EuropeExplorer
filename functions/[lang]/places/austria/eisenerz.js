import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/eisenerz'
const DESTINATION_ID = 'at-eisenerz'
const CENTER = { lat: '47.5587', lon: '14.8832', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Eisenerz historic mining town: seven localized SSR variants and map deep link.
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Eisenerz_%286%29.JPG/960px-Eisenerz_%286%29.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Eisenerz_(6).JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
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
    "title": "Eisenerz – historické hornické město pod Erzbergem | Europe Explorer",
    "description": "Poznejte Eisenerz pod mohutným Erzbergem: hornickou historii, staré náměstí Bergmannsplatz, renesanční Schichtturm a opevněný kostel sv. Osvalda.",
    "kicker": "Město železa ve stínu rudé hory",
    "lead": "Eisenerz vyrostl z těžby železné rudy. Pod terasami Erzbergu se zachovalo historické město s hornickými domy, starou radnicí a kostelem připomínajícím pevnost.",
    "support": "Prozkoumejte historické centrum Eisenerzu a okolí Erzbergu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Eisenerz na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Těžba na Erzbergu je doložena už roku 712 a Eisenerz získal tržní právo v roce 1294.",
    "imageAlt": "Historické centrum Eisenerzu s Erzbergem a horami v pozadí.",
    "back": "Zpět na průvodce Štýrskem",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Železo, horníci a město pod Erzbergem",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Poznejte další místa v okolí i napříč Evropou.",
    "landmarksHeading": "Památky a místa Eisenerzu",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "story": "Eisenerz leží v sevřeném horském údolí pod Erzbergem, jehož stupňovitý povrch připomíná obří otevřený důl. Železná ruda se zde dobývala už v raném středověku; místní tradice klade první písemnou zmínku o těžbě do roku 712. Bohatství železa utvářelo nejen průmysl, ale i podobu města. Na Bergmannsplatz stojí stará radnice se sgrafitovou výzdobou, arkádové dvory a domy někdejších těžařských podnikatelů. Schichtturm z roku 1581 nabízí pohled na střechy města i samotný Erzberg. Nad centrem se tyčí mohutně opevněný kostel sv. Osvalda, jehož existence je doložena už ve 13. století. Eisenerz je zároveň živým nositelem hornických zvyků, písní a slavností, které UNESCO uznává jako nehmotné kulturní dědictví. Jeho příběh spojuje krajinu, práci a městskou kulturu."
  },
  "de": {
    "locale": "de_AT",
    "region": "Steiermark",
    "country": "Österreich",
    "title": "Eisenerz – historische Bergbaustadt am Erzberg | Europe Explorer",
    "description": "Entdecken Sie Eisenerz am mächtigen Erzberg: Bergbaugeschichte, den Bergmannsplatz, den Renaissance-Schichtturm und die befestigte Pfarrkirche St. Oswald.",
    "kicker": "Die Eisenstadt im Schatten des Erzbergs",
    "lead": "Eisenerz wuchs durch den Eisenerzabbau. Unter den Terrassen des Erzbergs bewahrt die Altstadt Bergmannshäuser, das Alte Rathaus und eine wehrhafte Kirche.",
    "support": "Entdecken Sie die Altstadt von Eisenerz und die Umgebung des Erzbergs auf der Europe-Explorer-Karte.",
    "cta": "Eisenerz auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Der Erzabbau ist bereits für 712 belegt; 1294 erhielt Eisenerz das Marktrecht.",
    "imageAlt": "Historisches Zentrum von Eisenerz mit Erzberg und Bergen im Hintergrund.",
    "back": "Zurück zum Steiermark-Guide",
    "distance": "etwa",
    "tag": "KARTENENTDECKUNG",
    "storyTitle": "Eisen, Bergleute und die Stadt am Erzberg",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Entdecken Sie weitere Orte in der Umgebung und in Europa.",
    "landmarksHeading": "Sehenswürdigkeiten in Eisenerz",
    "landmarksIntro": "Eigene Führer zu den bedeutenden Orten der Stadt werden nach und nach ergänzt.",
    "story": "Eisenerz liegt in einem engen Gebirgstal am Fuß des Erzbergs, dessen terrassierte Flanken wie ein riesiger Tagebau wirken. Eisenerz wurde hier bereits im frühen Mittelalter gewonnen; die örtliche Chronik nennt 712 als frühe schriftliche Erwähnung des Abbaus. Das Eisen prägte nicht nur die Wirtschaft, sondern auch das Stadtbild. Am Bergmannsplatz steht das Alte Rathaus mit Sgraffitodekor, daneben erinnern Arkadenhöfe und prächtige Häuser an die früheren Radmeister. Der 1581 errichtete Schichtturm eröffnet den Blick über die Dächer der Stadt und hinauf zum Erzberg. Über der Altstadt erhebt sich die mächtige Wehrkirche St. Oswald, deren Vorgänger bereits im 13. Jahrhundert erwähnt wurde. Eisenerz bewahrt zudem lebendige Bergmannstraditionen mit Tänzen, Liedern und Festen, die von der UNESCO als immaterielles Kulturerbe anerkannt sind. So erzählt die Stadt von einer Landschaft, in der Arbeit, Geschichte und Kultur eng miteinander verbunden blieben."
  },
  "en": {
    "locale": "en_AT",
    "region": "Styria",
    "country": "Austria",
    "title": "Eisenerz – historic mining town beneath the Erzberg | Europe Explorer",
    "description": "Discover Eisenerz beneath the mighty Erzberg: its mining heritage, Bergmannsplatz, Renaissance Schichtturm and fortified St Oswald’s church.",
    "kicker": "An iron town beneath an extraordinary mountain",
    "lead": "Eisenerz grew around iron ore mining. Below the Erzberg’s terraced slopes, its old town preserves miners’ houses, the historic town hall and a church built like a fortress.",
    "support": "Explore Eisenerz’s historic centre and the Erzberg surroundings on the Europe Explorer map.",
    "cta": "Explore Eisenerz on the map",
    "factLabel": "Did you know?",
    "fact": "Iron mining at Erzberg is recorded as early as 712, and Eisenerz received market rights in 1294.",
    "imageAlt": "Historic centre of Eisenerz with the Erzberg and surrounding mountains.",
    "back": "Back to the Styria guide",
    "distance": "about",
    "tag": "MAP DISCOVERY",
    "storyTitle": "Iron, miners and a town beneath the Erzberg",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "Discover more places nearby and across Europe.",
    "landmarksHeading": "Landmarks and places in Eisenerz",
    "landmarksIntro": "Dedicated guides to the town’s major places will be added over time.",
    "story": "Eisenerz sits in a narrow mountain valley below the Erzberg, whose stepped slopes resemble a vast open-pit mine. Iron ore was worked here in the early Middle Ages; local records cite 712 as an early written reference to mining. The mineral wealth shaped both the economy and the townscape. Around Bergmannsplatz, the Old Town Hall displays decorative sgraffito, while arcaded courtyards and substantial houses recall the former ironmasters. The Schichtturm, built in 1581, offers a view across the rooftops and toward the Erzberg itself. Above the centre rises the imposing fortified parish church of St Oswald, documented since the 13th century. Eisenerz also keeps miners’ customs, songs and celebrations alive—traditions recognised by UNESCO as intangible cultural heritage. The town’s story is therefore more than industrial history: it brings together mountain landscape, skilled work, civic pride and a culture formed over centuries around iron."
  },
  "es": {
    "locale": "es_AT",
    "region": "Estiria",
    "country": "Austria",
    "title": "Eisenerz – histórica ciudad minera al pie del Erzberg | Europe Explorer",
    "description": "Descubre Eisenerz bajo el imponente Erzberg: su pasado minero, la plaza Bergmannsplatz, la torre renacentista Schichtturm y la iglesia fortificada de San Osvaldo.",
    "kicker": "Una ciudad del hierro bajo una montaña singular",
    "lead": "Eisenerz creció gracias a la extracción de mineral de hierro. Bajo las terrazas del Erzberg, su casco antiguo conserva casas mineras, el antiguo ayuntamiento y una iglesia fortificada.",
    "support": "Explora el centro histórico de Eisenerz y los alrededores del Erzberg en el mapa de Europe Explorer.",
    "cta": "Explorar Eisenerz en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "La extracción en Erzberg está documentada desde 712 y Eisenerz obtuvo derechos de mercado en 1294.",
    "imageAlt": "Centro histórico de Eisenerz con el Erzberg y las montañas al fondo.",
    "back": "Volver a la guía de Estiria",
    "distance": "aproximadamente",
    "tag": "DESCUBRIR EL MAPA",
    "storyTitle": "Hierro, mineros y una ciudad al pie del Erzberg",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Descubre otros lugares cercanos y de toda Europa.",
    "landmarksHeading": "Monumentos y lugares de Eisenerz",
    "landmarksIntro": "Se irán incorporando guías independientes de los lugares más destacados.",
    "story": "Eisenerz se encuentra en un estrecho valle alpino bajo el Erzberg, cuyas laderas escalonadas parecen una enorme mina a cielo abierto. La extracción de hierro se remonta a la Alta Edad Media; la crónica local señala el año 712 como una temprana referencia escrita. El mineral transformó tanto la economía como el paisaje urbano. En Bergmannsplatz, el antiguo ayuntamiento luce decoración de esgrafiado, mientras los patios porticados y las casas señoriales recuerdan a los antiguos empresarios mineros. La torre Schichtturm, construida en 1581, ofrece vistas sobre los tejados y hacia el Erzberg. Sobre el casco antiguo se alza la imponente iglesia fortificada de San Osvaldo, documentada desde el siglo XIII. Eisenerz mantiene además vivas las costumbres, canciones y celebraciones de los mineros, reconocidas por la UNESCO como patrimonio cultural inmaterial. La ciudad reúne así paisaje, trabajo e identidad cultural en una historia ligada al hierro."
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Styrie",
    "country": "Autriche",
    "title": "Eisenerz – ville minière historique au pied de l’Erzberg | Europe Explorer",
    "description": "Découvrez Eisenerz au pied de l’imposant Erzberg : héritage minier, place Bergmannsplatz, tour Renaissance Schichtturm et église fortifiée Saint-Oswald.",
    "kicker": "La ville du fer à l’ombre d’une montagne spectaculaire",
    "lead": "Eisenerz s’est développée grâce à l’extraction du minerai de fer. Sous les terrasses de l’Erzberg, la vieille ville conserve maisons de mineurs, ancien hôtel de ville et église fortifiée.",
    "support": "Explorez le centre historique d’Eisenerz et les environs de l’Erzberg sur la carte Europe Explorer.",
    "cta": "Explorer Eisenerz sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’exploitation de l’Erzberg est attestée dès 712 et Eisenerz obtint le droit de marché en 1294.",
    "imageAlt": "Centre historique d’Eisenerz avec l’Erzberg et les montagnes environnantes.",
    "back": "Retour au guide de Styrie",
    "distance": "environ",
    "tag": "DÉCOUVERTE CARTOGRAPHIQUE",
    "storyTitle": "Le fer, les mineurs et la ville au pied de l’Erzberg",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Découvrez d’autres lieux des environs et de toute l’Europe.",
    "landmarksHeading": "Monuments et lieux d’Eisenerz",
    "landmarksIntro": "Des guides dédiés aux principaux sites de la ville seront ajoutés progressivement.",
    "story": "Eisenerz occupe une vallée alpine étroite au pied de l’Erzberg, dont les gradins évoquent une immense mine à ciel ouvert. Le minerai de fer y était déjà exploité au haut Moyen Âge ; la chronique locale cite 712 comme première mention écrite ancienne. Cette richesse a façonné l’économie autant que le paysage urbain. Autour de Bergmannsplatz, l’ancien hôtel de ville présente un décor de sgraffite, tandis que cours à arcades et demeures rappellent les anciens maîtres de forge. La tour Schichtturm, construite en 1581, offre une vue sur les toits et la montagne. Au-dessus du centre se dresse l’imposante église fortifiée Saint-Oswald, mentionnée dès le XIIIe siècle. Eisenerz perpétue aussi les coutumes, chants et fêtes des mineurs, reconnus par l’UNESCO comme patrimoine culturel immatériel. La ville raconte ainsi bien davantage qu’une histoire industrielle : elle relie la montagne, le travail et une identité culturelle transmise au fil des siècles."
  },
  "it": {
    "locale": "it_AT",
    "region": "Stiria",
    "country": "Austria",
    "title": "Eisenerz – storica città mineraria ai piedi dell’Erzberg | Europe Explorer",
    "description": "Scopri Eisenerz sotto il maestoso Erzberg: storia mineraria, piazza Bergmannsplatz, torre rinascimentale Schichtturm e chiesa fortificata di San Osvaldo.",
    "kicker": "La città del ferro all’ombra di una montagna straordinaria",
    "lead": "Eisenerz è cresciuta grazie all’estrazione del minerale di ferro. Sotto i terrazzamenti dell’Erzberg, il centro storico conserva case dei minatori, il vecchio municipio e una chiesa fortificata.",
    "support": "Esplora il centro storico di Eisenerz e i dintorni dell’Erzberg sulla mappa Europe Explorer.",
    "cta": "Esplora Eisenerz sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "L’attività mineraria sull’Erzberg è documentata già nel 712 e Eisenerz ottenne il diritto di mercato nel 1294.",
    "imageAlt": "Centro storico di Eisenerz con l’Erzberg e le montagne sullo sfondo.",
    "back": "Torna alla guida della Stiria",
    "distance": "circa",
    "tag": "SCOPRI LA MAPPA",
    "storyTitle": "Ferro, minatori e la città ai piedi dell’Erzberg",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Scopri altri luoghi nei dintorni e in tutta Europa.",
    "landmarksHeading": "Monumenti e luoghi di Eisenerz",
    "landmarksIntro": "Le guide dedicate ai principali luoghi della città saranno aggiunte gradualmente.",
    "story": "Eisenerz sorge in una stretta valle alpina ai piedi dell’Erzberg, le cui terrazze ricordano una gigantesca miniera a cielo aperto. Il minerale di ferro veniva estratto già nell’alto Medioevo; la cronaca locale indica il 712 come antica testimonianza scritta dell’attività. Questa ricchezza ha modellato l’economia e l’aspetto della città. Attorno a Bergmannsplatz, il vecchio municipio mostra decorazioni a sgraffito, mentre cortili porticati e dimore ricordano gli antichi imprenditori minerari. La torre Schichtturm, costruita nel 1581, offre una vista sui tetti e sull’Erzberg. Sopra il centro si innalza la poderosa chiesa fortificata di San Osvaldo, citata già nel XIII secolo. Eisenerz mantiene vive anche le tradizioni, i canti e le feste dei minatori, riconosciuti dall’UNESCO come patrimonio culturale immateriale. La città racconta così un legame duraturo fra montagna, lavoro e identità culturale."
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Stiermarken",
    "country": "Oostenrijk",
    "title": "Eisenerz – historische mijnstad aan de voet van de Erzberg | Europe Explorer",
    "description": "Ontdek Eisenerz onder de indrukwekkende Erzberg: mijnbouwgeschiedenis, Bergmannsplatz, de renaissancetoren Schichtturm en de versterkte Sint-Oswaldkerk.",
    "kicker": "De ijzerstad in de schaduw van een bijzondere berg",
    "lead": "Eisenerz groeide dankzij de winning van ijzererts. Onder de terrassen van de Erzberg bewaart de oude stad mijnwerkershuizen, het oude raadhuis en een versterkte kerk.",
    "support": "Verken het historische centrum van Eisenerz en de omgeving van de Erzberg op de Europe Explorer-kaart.",
    "cta": "Ontdek Eisenerz op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "De mijnbouw op de Erzberg is al in 712 vermeld; Eisenerz kreeg in 1294 marktrecht.",
    "imageAlt": "Historisch centrum van Eisenerz met de Erzberg en omliggende bergen.",
    "back": "Terug naar de gids van Stiermarken",
    "distance": "ongeveer",
    "tag": "KAARTONTDEKKING",
    "storyTitle": "IJzer, mijnwerkers en een stad aan de voet van de Erzberg",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "Ontdek meer plaatsen in de omgeving en in heel Europa.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Eisenerz",
    "landmarksIntro": "Eigen gidsen voor de belangrijkste plekken in de stad worden geleidelijk toegevoegd.",
    "story": "Eisenerz ligt in een smal bergdal aan de voet van de Erzberg, waarvan de getrapte hellingen doen denken aan een enorme dagbouwmijn. Hier werd al in de vroege middeleeuwen ijzererts gewonnen; de lokale kroniek noemt 712 als vroege schriftelijke vermelding van de mijnbouw. De rijkdom aan ijzer vormde zowel de economie als het stadsbeeld. Rond Bergmannsplatz staat het oude raadhuis met sgraffitodecoratie; arcadenhoven en statige huizen herinneren aan vroegere mijnbouwondernemers. De Schichtturm uit 1581 biedt uitzicht over de daken en op de Erzberg. Boven de oude stad staat de imposante versterkte Sint-Oswaldkerk, al in de 13e eeuw vermeld. Eisenerz houdt bovendien mijnwerkersgebruiken, liederen en feesten levend, die door UNESCO als immaterieel cultureel erfgoed zijn erkend. Zo verbindt de stad berglandschap, arbeid en een eeuwenoude culturele identiteit."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Eisenerz</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: 'Eisenerz', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.5587, longitude: 14.8832 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Eisenerz', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Eisenerz</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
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
