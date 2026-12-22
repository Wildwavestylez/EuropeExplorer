import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/gesaeuse'
const DESTINATION_ID = 'at-gesaeuse'
const CENTER = { lat: '47.5834', lon: '14.6350', zoom: '12' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Gröbming town and Benedictine abbey: seven localized SSR variants and map deep link.
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nationalpark_Ges%C3%A4use_CF9A8989.jpg?width=960',
  filePage: 'https://commons.wikimedia.org/wiki/File:Nationalpark_Ges%C3%A4use_CF9A8989.jpg',
  author: 'Christian Pirkl',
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
    "title": "Národní park Gesäuse – divoká Enns a strmé vápencové štíty | Europe Explorer",
    "description": "Poznejte jediný národní park Štýrska: hlubokou soutěsku řeky Enns, vápencové vrcholy, divokou přírodu a mimořádnou druhovou rozmanitost.",
    "kicker": "Divoká soutěska v srdci Štýrska",
    "lead": "Řeka Enns se tu zařezává do vápencových Alp a vytváří jednu z nejdramatičtějších soutěsek východních Alp. Národní park chrání krajinu, kde příroda zůstává divoká.",
    "support": "Prozkoumejte krajinu Gesäuse a horské zajímavosti na mapě Europe Exploreru.",
    "cta": "Prozkoumat Gesäuse na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Park byl založen 26. října 2002 a je jediným národním parkem Štýrska.",
    "imageAlt": "Soutěska Gesäuse s řekou Enns a strmými vápencovými horami",
    "back": "Zpět na průvodce Štýrskem",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Kde se řeka setkává s vápencovými horami",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Poznejte další místa v okolí i napříč Evropou.",
    "landmarksHeading": "Místa a návštěvnická centra Gesäuse",
    "landmarksIntro": "Průvodce jednotlivými místy parku budou doplňovány postupně.",
    "story": "Gesäuse je krajina, kde se Enns po širokém údolí sevře mezi strmé vápencové stěny a vytvoří divokou soutěsku. Národní park vznikl 26. října 2002 a chrání přibližně 11 tisíc hektarů hor, lesů, sutí, alpinských luk i říčních niv. Je jediným národním parkem Štýrska a jeho jádro tvoří masivy Buchsteinu a skupina Hochtor. Výškový rozdíl od řeky k nejvyšším vrcholům dosahuje zhruba 1 800 metrů, takže se na krátké vzdálenosti střídají zcela odlišná stanoviště. Zdejší příroda zůstává ponechána přirozenému vývoji a ukrývá mimořádné množství endemických druhů. Gesäuse není jen panoramatem pro fotografii: je to živé území, kde voda, skála a les stále utvářejí vlastní pravidla. Weidendom a pavilon Gstatterboden pomáhají tuto křehkou rozmanitost poznávat.",
    "typeLabels": {
      "city": "City",
      "landmark": "Landmark",
      "region": "Region",
      "natural_place": "Nature",
      "historic_area": "Historic area",
      "museum": "Museum",
      "other": "Place"
    }
  },
  "de": {
    "locale": "de_AT",
    "region": "Steiermark",
    "country": "Österreich",
    "title": "Nationalpark Gesäuse – wilde Enns und steile Kalkgipfel | Europe Explorer",
    "description": "Entdecken Sie den einzigen Nationalpark der Steiermark: die Enns-Durchbruchsschlucht, steile Kalkberge, wilde Natur und außergewöhnliche Artenvielfalt.",
    "kicker": "Wildes Wasser und steiler Fels im Herzen der Steiermark",
    "lead": "Hier gräbt sich die Enns tief in die Kalkalpen und formt eine der eindrucksvollsten Schluchten der Ostalpen. Der Nationalpark bewahrt eine Landschaft, in der die Natur wild bleiben darf.",
    "support": "Entdecken Sie die Landschaft des Gesäuses und alpine Ziele auf der Europe-Explorer-Karte.",
    "cta": "Gesäuse auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Der Park wurde am 26. Oktober 2002 gegründet und ist der einzige Nationalpark der Steiermark.",
    "imageAlt": "Nationalpark Gesäuse mit Enns und steilen Kalkbergen",
    "back": "Zurück zum Steiermark-Guide",
    "distance": "etwa",
    "tag": "KARTENENTDECKUNG",
    "storyTitle": "Wo der Fluss auf die Kalkberge trifft",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Entdecken Sie weitere Orte in der Umgebung und in Europa.",
    "landmarksHeading": "Orte und Besucherzentren im Gesäuse",
    "landmarksIntro": "Eigene Führer zu einzelnen Orten im Nationalpark werden nach und nach ergänzt.",
    "story": "Im Gesäuse zwängt sich die Enns aus dem weiten Tal in eine enge Durchbruchsschlucht zwischen steilen Kalkwänden. Der Nationalpark wurde am 26. Oktober 2002 gegründet und schützt rund 11.000 Hektar Gebirge, Wälder, Schutthalden, alpine Matten und Flussauen. Er ist der einzige Nationalpark der Steiermark; zu seinem Kern gehören der Buchsteinstock und die Hochtorgruppe. Zwischen Fluss und Gipfeln liegen auf kurzer Strecke etwa 1.800 Höhenmeter – ein Wechsel unterschiedlichster Lebensräume. Die Natur darf sich hier weitgehend selbst entwickeln und beherbergt viele endemische Arten. Das Gesäuse ist mehr als eine eindrucksvolle Kulisse: Wasser, Fels und Wald bewahren ihre eigene Dynamik. The park’s protected landscape invites careful discovery.",
    "typeLabels": {
      "city": "City",
      "landmark": "Landmark",
      "region": "Region",
      "natural_place": "Nature",
      "historic_area": "Historic area",
      "museum": "Museum",
      "other": "Place"
    }
  },
  "en": {
    "locale": "en_AT",
    "region": "Styria",
    "country": "Austria",
    "title": "Gesäuse National Park – wild waters and steep limestone cliffs | Europe Explorer",
    "description": "Discover Styria’s only national park, where the Enns cuts a dramatic gorge through limestone mountains and wild habitats shelter rare endemic species.",
    "kicker": "Wild water and steep rock in the heart of Styria",
    "lead": "Here the Enns cuts deep into the Limestone Alps, shaping one of the most dramatic gorges in the Eastern Alps. The national park protects a landscape where nature is allowed to remain wild.",
    "support": "Explore Gesäuse landscapes and Alpine points of interest on the Europe Explorer map.",
    "cta": "Explore Gesäuse on the map",
    "factLabel": "Did you know?",
    "fact": "The park was founded on 26 October 2002 and is the only national park in Styria.",
    "imageAlt": "Gesäuse National Park gorge with the Enns river and steep limestone mountains",
    "back": "Back to the Styria guide",
    "distance": "about",
    "tag": "DISCOVERY MAP",
    "storyTitle": "Where the river meets the limestone mountains",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "Discover more places nearby and across Europe.",
    "landmarksHeading": "Places and visitor centres in Gesäuse",
    "landmarksIntro": "Dedicated guides to individual park locations will be added over time.",
    "story": "In Gesäuse, the Enns leaves its broad valley and cuts through the Northern Limestone Alps in a dramatic gorge framed by steep rock walls. The national park was founded on 26 October 2002 and protects around 11,000 hectares of mountains, forests, scree slopes, alpine meadows and river floodplains. It is Styria’s only national park, centred on the Buchstein massif and the Hochtor group. Across a short horizontal distance, the elevation rises by roughly 1,800 metres from the river to the highest summits, creating a remarkable succession of habitats. Nature is largely left to evolve on its own, supporting an exceptional wealth of endemic species. Gesäuse is more than a spectacular backdrop: water, rock and forest continue to shape their own rhythms.",
    "typeLabels": {
      "city": "City",
      "landmark": "Landmark",
      "region": "Region",
      "natural_place": "Nature",
      "historic_area": "Historic area",
      "museum": "Museum",
      "other": "Place"
    }
  },
  "es": {
    "locale": "es_AT",
    "region": "Estiria",
    "country": "Austria",
    "title": "Parque Nacional de Gesäuse – aguas salvajes y montañas calizas | Europe Explorer",
    "description": "Descubra el único parque nacional de Estiria: la garganta del Enns, escarpadas montañas calizas, naturaleza intacta y especies endémicas.",
    "kicker": "Agua salvaje y roca escarpada en el corazón de Estiria",
    "lead": "Aquí el Enns se abre paso entre los Alpes Calcáreos y forma una de las gargantas más impresionantes de los Alpes orientales. El parque protege una naturaleza que conserva su carácter salvaje.",
    "support": "Explore los paisajes de Gesäuse y los lugares alpinos en el mapa de Europe Explorer.",
    "cta": "Explorar Gesäuse en el mapa",
    "factLabel": "¿Sabía que…?",
    "fact": "El parque se fundó el 26 de octubre de 2002 y es el único parque nacional de Estiria.",
    "imageAlt": "Garganta del Parque Nacional de Gesäuse con el río Enns y montañas calizas",
    "back": "Volver a la guía de Estiria",
    "distance": "aproximadamente",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "Donde el río se encuentra con las montañas calizas",
    "relatedHeading": "Siga descubriendo Europa",
    "relatedIntro": "Descubra otros lugares cercanos y de toda Europa.",
    "landmarksHeading": "Lugares y centros de visitantes de Gesäuse",
    "landmarksIntro": "Se añadirán progresivamente guías de los lugares del parque.",
    "story": "En Gesäuse, el río Enns abandona el valle abierto y atraviesa los Alpes Calcáreos septentrionales por una espectacular garganta rodeada de paredes escarpadas. El parque nacional se fundó el 26 de octubre de 2002 y protege unas 11.000 hectáreas de montañas, bosques, canchales, praderas alpinas y riberas. Es el único parque nacional de Estiria y su núcleo comprende el macizo de Buchstein y el grupo del Hochtor. En una distancia horizontal muy corta se alcanza un desnivel de unos 1.800 metros entre el río y las cumbres, lo que crea hábitats muy diversos. Aquí la naturaleza evoluciona en gran medida por sí misma y alberga numerosas especies endémicas. Gesäuse no es solo un paisaje espectacular: agua, roca y bosque mantienen su propia dinámica.",
    "typeLabels": {
      "city": "City",
      "landmark": "Landmark",
      "region": "Region",
      "natural_place": "Nature",
      "historic_area": "Historic area",
      "museum": "Museum",
      "other": "Place"
    }
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Styrie",
    "country": "Autriche",
    "title": "Parc national du Gesäuse – eaux sauvages et falaises calcaires | Europe Explorer",
    "description": "Découvrez le seul parc national de Styrie, où l’Enns creuse une gorge spectaculaire au milieu des montagnes calcaires et d’une nature riche en espèces rares.",
    "kicker": "Eaux sauvages et falaises abruptes au cœur de la Styrie",
    "lead": "Ici, l’Enns s’enfonce dans les Alpes calcaires et dessine l’une des gorges les plus spectaculaires des Alpes orientales. Le parc protège une nature qui demeure sauvage.",
    "support": "Explorez les paysages du Gesäuse et les sites alpins sur la carte Europe Explorer.",
    "cta": "Explorer le Gesäuse sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le parc a été créé le 26 octobre 2002 et c’est le seul parc national de Styrie.",
    "imageAlt": "Gorge du parc national du Gesäuse avec l’Enns et les falaises calcaires",
    "back": "Retour au guide de Styrie",
    "distance": "environ",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "Là où la rivière rencontre les montagnes calcaires",
    "relatedHeading": "Continuer à découvrir l’Europe",
    "relatedIntro": "Découvrez d’autres lieux des environs et de toute l’Europe.",
    "landmarksHeading": "Lieux et centres d’accueil du Gesäuse",
    "landmarksIntro": "Des guides dédiés aux sites du parc seront ajoutés progressivement.",
    "story": "Dans le Gesäuse, l’Enns quitte la large vallée et s’enfonce dans les Alpes calcaires du Nord en formant une gorge spectaculaire bordée de parois abruptes. Le parc national, créé le 26 octobre 2002, protège environ 11 000 hectares de montagnes, forêts, éboulis, prairies alpines et zones alluviales. C’est le seul parc national de Styrie ; son cœur comprend le massif du Buchstein et le groupe du Hochtor. Sur une courte distance horizontale, le dénivelé entre la rivière et les plus hauts sommets atteint près de 1 800 mètres, faisant se succéder des habitats très différents. La nature y évolue largement sans intervention et abrite de nombreuses espèces endémiques. Le Gesäuse est plus qu’un décor grandiose : l’eau, la roche et la forêt gardent leur dynamique propre.",
    "typeLabels": {
      "city": "City",
      "landmark": "Landmark",
      "region": "Region",
      "natural_place": "Nature",
      "historic_area": "Historic area",
      "museum": "Museum",
      "other": "Place"
    }
  },
  "it": {
    "locale": "it_AT",
    "region": "Stiria",
    "country": "Austria",
    "title": "Parco nazionale del Gesäuse – acque selvagge e pareti calcaree | Europe Explorer",
    "description": "Scoprite l’unico parco nazionale della Stiria: la gola dell’Enns, ripide montagne calcaree, ambienti selvaggi e una straordinaria biodiversità.",
    "kicker": "Acque selvagge e pareti ripide nel cuore della Stiria",
    "lead": "Qui l’Enns si incunea nelle Alpi Calcaree e crea una delle gole più spettacolari delle Alpi orientali. Il parco tutela un paesaggio dove la natura conserva il suo carattere selvaggio.",
    "support": "Esplorate i paesaggi del Gesäuse e i luoghi alpini sulla mappa Europe Explorer.",
    "cta": "Esplora il Gesäuse sulla mappa",
    "factLabel": "Lo sapevate?",
    "fact": "Il parco è stato istituito il 26 ottobre 2002 ed è l’unico parco nazionale della Stiria.",
    "imageAlt": "Gola del parco nazionale del Gesäuse con il fiume Enns e le montagne calcaree",
    "back": "Torna alla guida della Stiria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "storyTitle": "Dove il fiume incontra le montagne calcaree",
    "relatedHeading": "Continuate a scoprire l’Europa",
    "relatedIntro": "Scoprite altri luoghi nei dintorni e in tutta Europa.",
    "landmarksHeading": "Luoghi e centri visitatori del Gesäuse",
    "landmarksIntro": "Le guide dedicati ai singoli luoghi del parco saranno aggiunte gradualmente.",
    "story": "Nel Gesäuse l’Enns lascia la valle aperta e attraversa le Alpi Calcaree settentrionali formando una spettacolare gola tra pareti rocciose ripide. Il parco nazionale, istituito il 26 ottobre 2002, protegge circa 11.000 ettari di montagne, foreste, ghiaioni, prati alpini e zone ripariali. È l’unico parco nazionale della Stiria e comprende il massiccio del Buchstein e il gruppo dell’Hochtor. In una breve distanza orizzontale il dislivello tra il fiume e le cime più alte raggiunge circa 1.800 metri, creando habitat molto diversi. Qui la natura può evolversi in gran parte senza interventi e custodisce molte specie endemiche. Il Gesäuse non è soltanto uno scenario spettacolare: acqua, roccia e foresta seguono ancora la propria dinamica.",
    "typeLabels": {
      "city": "City",
      "landmark": "Landmark",
      "region": "Region",
      "natural_place": "Nature",
      "historic_area": "Historic area",
      "museum": "Museum",
      "other": "Place"
    }
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Stiermarken",
    "country": "Oostenrijk",
    "title": "Nationaal Park Gesäuse – wild water en steile kalkrotsen | Europe Explorer",
    "description": "Ontdek het enige nationale park van Stiermarken, met de diepe Ennskloof, steile kalkbergen, ongerepte natuur en bijzondere endemische soorten.",
    "kicker": "Wild water en steile rotsen in het hart van Stiermarken",
    "lead": "Hier snijdt de Enns diep door de Kalkalpen en vormt een van de indrukwekkendste kloven van de oostelijke Alpen. Het nationale park beschermt een landschap waar de natuur wild mag blijven.",
    "support": "Verken het landschap van Gesäuse en alpine bezienswaardigheden op de Europe Explorer-kaart.",
    "cta": "Ontdek Gesäuse op de kaart",
    "factLabel": "Wist u dat?",
    "fact": "Het park werd op 26 oktober 2002 opgericht en is het enige nationale park van Stiermarken.",
    "imageAlt": "Kloof in Nationaal Park Gesäuse met de Enns en steile kalkbergen",
    "back": "Terug naar de Stiermarken-gids",
    "distance": "ongeveer",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Waar de rivier de kalkbergen ontmoet",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "Ontdek meer plaatsen in de omgeving en in heel Europa.",
    "landmarksHeading": "Plekken en bezoekerscentra in Gesäuse",
    "landmarksIntro": "Gidsen voor afzonderlijke plekken in het park worden geleidelijk toegevoegd.",
    "story": "In het Gesäuse verlaat de Enns het brede dal en snijdt hij een indrukwekkende kloof door de Noordelijke Kalkalpen, tussen steile rotswanden. Het nationale park werd op 26 oktober 2002 opgericht en beschermt ongeveer 11.000 hectare bergen, bossen, puinhellingen, alpenweiden en rivieroevers. Het is het enige nationale park van Stiermarken en omvat het Buchsteinmassief en de Hochtorgroep. Over een korte horizontale afstand bedraagt het hoogteverschil tussen de rivier en de hoogste toppen ongeveer 1.800 meter, waardoor uiteenlopende leefgebieden dicht bij elkaar liggen. De natuur krijgt hier grotendeels de ruimte om zich zelfstandig te ontwikkelen en herbergt veel endemische soorten. Gesäuse is meer dan een indrukwekkend decor: water, rots en bos behouden hun eigen dynamiek.",
    "typeLabels": {
      "city": "City",
      "landmark": "Landmark",
      "region": "Region",
      "natural_place": "Nature",
      "historic_area": "Historic area",
      "museum": "Museum",
      "other": "Place"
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Nationalpark Gesäuse</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'Place', name: 'Nationalpark Gesäuse', alternateName: ['Gesäuse National Park'], containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.5834, longitude: 14.6350 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Gröbming', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Nationalpark Gesäuse</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="640" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
