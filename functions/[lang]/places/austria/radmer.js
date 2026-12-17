import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/radmer'
const DESTINATION_ID = 'at-radmer'
const CENTER = { lat: '47.545898', lon: '14.760582', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Radmer alpine valley and pilgrimage church: seven localized SSR variants and map deep link.
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Radmer_Kirche.JPG?width=960",
  "filePage": "https://commons.wikimedia.org/wiki/File:Radmer_Kirche.JPG",
  "author": "HermannSchachner",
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
    "title": "Radmer – historické město na Štýrské železné cestě | Europe Explorer",
    "description": "Objevte Radmer na Štýrské železné cestě: staré kostely, železářskou historii, radnici a městské muzeum v zámku Stibichhofen.",
    "kicker": "Město železa a starých obchodních cest",
    "lead": "Radmer vyrostl na cestě železa z Erzbergu. Jeho historické jádro spojuje středověké kostely, starou radnici a muzeum v zámku Stibichhofen.",
    "support": "Prozkoumejte historické Radmer a krajinu Štýrské železné cesty na mapě Europe Exploreru.",
    "cta": "Prozkoumat Radmer na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Farní kostel sv. Ruperta je písemně doložen už roku 1195.",
    "imageAlt": "Hlavní náměstí historického města Radmer ve Štýrsku.",
    "back": "Zpět na průvodce Štýrskem",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Železo, obchod a středověké městské jádro",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Poznejte další místa v okolí i napříč Evropou.",
    "landmarksHeading": "Památky a místa Radmeru",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně",
    "story": "Radmer leží v odlehlém horském údolí Horního Štýrska mezi Gesäuse a Eisenerzerskými Alpami, pod výrazným vrcholem Lugaueru. Jeho dějiny se neodehrávaly jen na pastvinách a lesních cestách: měď se zde těžila už v pravěku a důlní práce po staletí formovala život místních. V 16. století se těžba rozvíjela a přivedla do údolí další osadníky i řemesla. Radmer si oblíbili také Habsburkové jako loveckou krajinu; jejich přítomnost připomíná staré sídlo Greifenberg a tematická Habsburská míle. Nejvýraznější stavbou je poutní kostel sv. Antonína z let 1600–1602, založený za Ferdinanda II. a vysvěcený 10. srpna 1602. Dvojice věží získala dnešní cibulové helmice v 18. století. Uvnitř poutá pozornost bohatý barokní oltář, fresky a kazatelna. Radmer spojuje horskou samotu, průmyslovou paměť a mimořádné sakrální umění.",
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
    "title": "Radmer – historische Stadt an der Steirischen Eisenstraße | Europe Explorer",
    "description": "Entdecken Sie Radmer an der Steirischen Eisenstraße: alte Kirchen, Eisenhandel, Rathaus und Stadtmuseum im Schloss Stibichhofen.",
    "kicker": "Eine Stadt geprägt von Eisen und Handelswegen",
    "lead": "Radmer wuchs an der Eisenstraße vom Erzberg. Die Altstadt verbindet mittelalterliche Kirchen, das historische Rathaus und das Museum im Schloss Stibichhofen.",
    "support": "Entdecken Sie Radmers Geschichte und die Landschaft der Steirischen Eisenstraße auf der Europe-Explorer-Karte.",
    "cta": "Radmer auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Die Pfarrkirche St. Rupert ist bereits 1195 urkundlich erwähnt.",
    "imageAlt": "Der Hauptplatz der historischen steirischen Stadt Radmer.",
    "back": "Zurück zum Steiermark-Guide",
    "distance": "etwa",
    "tag": "KARTENENTDECKUNG",
    "storyTitle": "Eisen, Handel und ein mittelalterlicher Stadtkern",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Entdecken Sie weitere Orte in der Umgebung und in Europa.",
    "landmarksHeading": "Sehenswürdigkeiten in Radmer",
    "landmarksIntro": "Eigene Führer zu den bedeutenden Orten der Stadt werden nach und nach ergänzt",
    "story": "Radmer liegt in einem abgelegenen Hochtal der Obersteiermark zwischen Gesäuse und Eisenerzer Alpen, am Fuß des markanten Lugauers. Kupfer wurde hier bereits in vorgeschichtlicher Zeit gewonnen, und der Bergbau prägte das Leben im Tal über Jahrhunderte. Im 16. Jahrhundert nahm die Förderung zu und brachte neue Siedler und Gewerbe. Auch die Habsburger schätzten Radmer als Jagdgebiet; Schloss Greifenberg und die Habsburg-Meile erinnern daran. Das markanteste Bauwerk ist die Wallfahrtskirche St. Antonius, die 1600–1602 unter Ferdinand II. errichtet und am 10. August 1602 geweiht wurde. Die beiden Türme erhielten im 18. Jahrhundert ihre heutigen Doppelzwiebelhelme. Im Inneren beeindrucken der reich gestaltete Barockaltar, Fresken und Kanzel. Radmer verbindet alpine Abgeschiedenheit, Bergbaugeschichte und außergewöhnliche sakrale Kunst.",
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
    "title": "Radmer – historic town on the Styrian Iron Road | Europe Explorer",
    "description": "Explore Radmer on the Styrian Iron Road: historic churches, iron-trade heritage, town hall and the museum at Schloss Stibichhofen.",
    "kicker": "A town shaped by iron and old trade routes",
    "lead": "Radmer grew along the iron route from Erzberg. Its historic core brings together medieval churches, the old town hall and a museum in Schloss Stibichhofen.",
    "support": "Explore historic Radmer and the landscapes of the Styrian Iron Road on the Europe Explorer map.",
    "cta": "Explore Radmer on the map",
    "factLabel": "Did you know?",
    "fact": "St Rupert’s parish church was first documented in 1195.",
    "imageAlt": "The main square in the historic Styrian town of Radmer.",
    "back": "Back to the Styria guide",
    "distance": "about",
    "tag": "DISCOVERY MAP",
    "storyTitle": "Iron, trade and a medieval town centre",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "Discover more places nearby and across Europe.",
    "landmarksHeading": "Landmarks and places in Radmer",
    "landmarksIntro": "Dedicated guides to the town’s major places will be added over time",
    "story": "Radmer lies in a secluded Alpine valley in Upper Styria, between Gesäuse and the Eisenerz Alps, beneath the striking Lugauer peak. Copper was mined here in prehistoric times, and the industry shaped local life for centuries. Extraction expanded in the sixteenth century, bringing new settlers and crafts into the valley. The Habsburgs also favoured Radmer as a hunting ground; Greifenberg and the Habsburg Mile trail recall that chapter. The valley’s landmark is the pilgrimage church of St Anthony, built between 1600 and 1602 under Ferdinand II and consecrated on 10 August 1602. Its twin towers received their distinctive double onion domes in the eighteenth century. Inside, a richly decorated Baroque high altar, frescoes and pulpit reward a closer look. Radmer brings together Alpine solitude, mining heritage and remarkable sacred art.",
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
    "title": "Radmer – ciudad histórica en la Ruta del Hierro de Estiria | Europe Explorer",
    "description": "Descubra Radmer en la Ruta del Hierro de Estiria: iglesias históricas, comercio del hierro, ayuntamiento y museo en Stibichhofen.",
    "kicker": "Una ciudad marcada por el hierro y las antiguas rutas",
    "lead": "Radmer creció junto a la ruta del hierro procedente del Erzberg. Su centro histórico reúne iglesias medievales, el antiguo ayuntamiento y un museo en Stibichhofen.",
    "support": "Explore Radmer y los paisajes de la Ruta del Hierro de Estiria en el mapa de Europe Explorer.",
    "cta": "Explorar Radmer en el mapa",
    "factLabel": "¿Sabía que…?",
    "fact": "La iglesia parroquial de San Ruperto aparece documentada en 1195.",
    "imageAlt": "La plaza principal de la histórica ciudad estiria de Radmer.",
    "back": "Volver a la guía de Estiria",
    "distance": "aproximadamente",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "Hierro, comercio y un núcleo urbano medieval",
    "relatedHeading": "Siga descubriendo Europa",
    "relatedIntro": "Descubra otros lugares cercanos y de toda Europa.",
    "landmarksHeading": "Monumentos y lugares de Radmer",
    "landmarksIntro": "Se añadirán progresivamente guías propias de los principales lugares de la ciudad",
    "story": "Radmer se encuentra en un valle alpino apartado de la Alta Estiria, entre Gesäuse y los Alpes de Eisenerz, al pie del Lugauer. El cobre se extraía aquí desde tiempos prehistóricos y la minería marcó la vida local durante siglos. La explotación creció en el siglo XVI y atrajo nuevos pobladores y oficios. Los Habsburgo también apreciaron Radmer como territorio de caza; el antiguo castillo de Greifenberg y la ruta Habsburg Mile recuerdan aquella época. El monumento más destacado es la iglesia de peregrinación de San Antonio, construida entre 1600 y 1602 bajo Fernando II y consagrada el 10 de agosto de 1602. Sus dos torres recibieron las actuales cúpulas bulbosas dobles en el siglo XVIII. En el interior llaman la atención el altar barroco, los frescos y el púlpito. Radmer reúne quietud alpina, memoria minera y notable arte sacro.",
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
    "title": "Radmer – ville historique sur la Route du fer de Styrie | Europe Explorer",
    "description": "Découvrez Radmer sur la Route du fer de Styrie : églises anciennes, commerce du fer, hôtel de ville et musée de Stibichhofen.",
    "kicker": "Une ville façonnée par le fer et les routes anciennes",
    "lead": "Radmer s’est développée sur la route du fer venant de l’Erzberg. Son centre historique réunit églises médiévales, ancien hôtel de ville et musée au château Stibichhofen.",
    "support": "Explorez Radmer et les paysages de la Route du fer de Styrie sur la carte Europe Explorer.",
    "cta": "Explorer Radmer sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’église paroissiale Saint-Rupert est mentionnée dès 1195.",
    "imageAlt": "La place principale de la ville historique de Radmer en Styrie.",
    "back": "Retour au guide de Styrie",
    "distance": "environ",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "Fer, commerce et cœur urbain médiéval",
    "relatedHeading": "Continuer à découvrir l’Europe",
    "relatedIntro": "Découvrez d’autres lieux des environs et de toute l’Europe.",
    "landmarksHeading": "Monuments et lieux de Radmer",
    "landmarksIntro": "Des guides dédiés aux principaux lieux de la ville seront ajoutés progressivement",
    "story": "Radmer se situe dans une vallée alpine isolée de Haute-Styrie, entre le Gesäuse et les Alpes d’Eisenerz, au pied du Lugauer. Le cuivre y était extrait dès la préhistoire et l’activité minière a façonné la vie locale pendant des siècles. L’exploitation prit de l’ampleur au XVIe siècle, attirant habitants et artisans. Les Habsbourg appréciaient aussi Radmer comme territoire de chasse ; l’ancien château de Greifenberg et le parcours Habsburg Mile en gardent le souvenir. Le monument principal est l’église de pèlerinage Saint-Antoine, construite entre 1600 et 1602 sous Ferdinand II et consacrée le 10 août 1602. Ses deux tours reçurent leurs doubles bulbes caractéristiques au XVIIIe siècle. À l’intérieur, le maître-autel baroque, les fresques et la chaire méritent l’attention. Radmer réunit solitude alpine, mémoire minière et remarquable art religieux.",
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
    "title": "Radmer – città storica sulla Strada del Ferro della Stiria | Europe Explorer",
    "description": "Scoprite Radmer sulla Strada del Ferro della Stiria: chiese storiche, commercio del ferro, municipio e museo a Stibichhofen.",
    "kicker": "Una città plasmata dal ferro e dalle antiche vie",
    "lead": "Radmer nacque lungo la via del ferro proveniente dall’Erzberg. Il centro storico riunisce chiese medievali, municipio antico e museo nel castello Stibichhofen.",
    "support": "Esplorate Radmer e i paesaggi della Strada del Ferro della Stiria sulla mappa Europe Explorer.",
    "cta": "Esplora Radmer sulla mappa",
    "factLabel": "Lo sapevate?",
    "fact": "La chiesa parrocchiale di San Ruperto è documentata già nel 1195.",
    "imageAlt": "La piazza principale della storica città stiriana di Radmer.",
    "back": "Torna alla guida della Stiria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "storyTitle": "Ferro, commercio e un centro medievale",
    "relatedHeading": "Continuate a scoprire l’Europa",
    "relatedIntro": "Scoprite altri luoghi nei dintorni e in tutta Europa.",
    "landmarksHeading": "Monumenti e luoghi di Radmer",
    "landmarksIntro": "Guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente",
    "story": "Radmer si trova in una valle alpina appartata dell’Alta Stiria, tra il Gesäuse e le Alpi di Eisenerz, ai piedi del Lugauer. Il rame veniva estratto qui già in epoca preistorica e l’attività mineraria ha segnato la vita locale per secoli. Nel XVI secolo lo sfruttamento si intensificò, attirando nuovi abitanti e mestieri. Anche gli Asburgo apprezzavano Radmer come territorio di caccia; Greifenberg e il percorso tematico Habsburg Mile ne conservano la memoria. Il monumento principale è la chiesa di pellegrinaggio di Sant’Antonio, costruita tra il 1600 e il 1602 sotto Ferdinando II e consacrata il 10 agosto 1602. Le due torri ricevettero le doppie cupole a cipolla nel XVIII secolo. All’interno colpiscono l’altare barocco, gli affreschi e il pulpito. Radmer unisce quiete alpina, memoria mineraria e notevole arte sacra.",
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
    "title": "Radmer – historische stad aan de Styrian Iron Road | Europe Explorer",
    "description": "Ontdek Radmer aan de Styrian Iron Road: oude kerken, ijzerhandel, het stadhuis en het stadsmuseum in Stibichhofen.",
    "kicker": "Een stad gevormd door ijzer en oude handelsroutes",
    "lead": "Radmer groeide langs de ijzerroute vanaf de Erzberg. Het historische centrum verbindt middeleeuwse kerken, het oude stadhuis en een museum in Schloss Stibichhofen.",
    "support": "Verken historisch Radmer en het landschap van de Styrian Iron Road op de Europe Explorer-kaart.",
    "cta": "Ontdek Radmer op de kaart",
    "factLabel": "Wist u dat?",
    "fact": "De parochiekerk van Sint-Rupert wordt al in 1195 vermeld.",
    "imageAlt": "Het centrale plein van de historische stad Radmer in Stiermarken.",
    "back": "Terug naar de Stiermarken-gids",
    "distance": "ongeveer",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "IJzer, handel en een middeleeuwse stadskern",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "Ontdek meer plaatsen in de omgeving en in heel Europa.",
    "landmarksHeading": "Bezienswaardigheden in Radmer",
    "landmarksIntro": "Eigen gidsen voor de belangrijkste plekken in de stad worden geleidelijk toegevoegd",
    "story": "Radmer ligt in een afgelegen Alpenvallei in Opper-Stiermarken, tussen Gesäuse en de Eisenerzer Alpen, aan de voet van de Lugauer. Hier werd al in de prehistorie koper gewonnen en de mijnbouw bepaalde eeuwenlang het leven in het dal. In de zestiende eeuw nam de winning toe en kwamen nieuwe bewoners en ambachten naar de streek. Ook de Habsburgers waardeerden Radmer als jachtgebied; slot Greifenberg en de thematische Habsburg-mile herinneren daaraan. Het belangrijkste monument is de bedevaartskerk van Sint-Antonius, gebouwd tussen 1600 en 1602 onder Ferdinand II en ingewijd op 10 augustus 1602. De twee torens kregen in de achttiende eeuw hun dubbele uivormige koepels. Binnen vallen het rijk versierde barokke hoofdaltaar, de fresco’s en de preekstoel op. Radmer verenigt alpine rust, mijnbouwerfgoed en bijzondere religieuze kunst.",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Radmer</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Radmer', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.424843, longitude: 15.009808 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Radmer', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Radmer</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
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
