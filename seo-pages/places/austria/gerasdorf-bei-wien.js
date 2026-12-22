// Shared SSR contract: this route is checked in all seven locales by destination-page-contract.test.mjs. The map opens on the historic centre and the parish church of Saints Peter and Paul.
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/gerasdorf-bei-wien'
const DESTINATION_ID = 'at-gerasdorf-bei-wien'
const CENTER = { lat: '48.294840', lon: '16.471380', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/b/b6/Gerasdorf_bei_Wien_-_Kirche_hll._Petrus_und_Paulus_%282%29.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Gerasdorf_bei_Wien_-_Kirche_hll._Petrus_und_Paulus_%282%29.JPG',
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
    "country": "Rakousko",
    "region": "Dolní Rakousko",
    "title": "Gerasdorf bei Wien – pět míst, zámek Seyring a Marchfeldkanal | Europe Explorer",
    "description": "Poznejte Gerasdorf bei Wien: pět historických míst, kostel sv. Petra a Pavla, zámek Seyring a krajinu kolem Marchfeldkanalu.",
    "kicker": "Pět míst, jedna obec na severním okraji Vídně",
    "lead": "Gerasdorf bei Wien spojuje pět historických míst, starý farní kostel, zámek v Seyringu a otevřenou krajinu Marchfeldu.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické jádro Gerasdorfu i okolní sídla směrem k Seyringu.",
    "cta": "Prozkoumat Gerasdorf na mapě",
    "storyTitle": "Pět míst s vlastní historií na okraji Vídně",
    "factLabel": "Věděli jste?",
    "fact": "Marchfeldkanal protéká územím města v délce přibližně pěti kilometrů.",
    "imageAlt": "Historický farní kostel svatého Petra a Pavla v Gerasdorfu bei Wien",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti bez ohledu na státní hranice.",
    "landmarksHeading": "Památky a místa v Gerasdorfu bei Wien",
    "landmarksIntro": "Samostatné průvodce jednotlivými památkami Gerasdorfu a Seyringu budeme doplňovat postupně.",
    "distance": "cca",
    "back": "Zpět do Dolního Rakouska",
    "tag": "MAPA OBJEVOVÁNÍ",
    "story": "Gerasdorf bei Wien leží na severním okraji Vídně, kde se městská zástavba otevírá do polí Marchfeldu. Jeho příběh tvoří pět míst: Gerasdorf, Seyring a sídla Kapellerfeld, Oberlisse a Föhrenhain. Gerasdorf se v písemných pramenech objevuje kolem roku 1200 jako Gerhartesdorf; Seyring je doložen roku 1240. Seyring býval samostatným panským sídlem a jeho zámek získal dnešní klasicistní podobu na konci 18. století. Dějiny obou obcí poznamenaly opakované vpády i napoleonské války. Roku 1938 bylo Gerasdorf připojeno k Vídni, samostatnost v Dolním Rakousku obnovilo roku 1954 a v roce 1972 se spojilo se Seyringem. Tržní obcí se stalo roku 1992 a městský status získalo v roce 1999. Krajinu dnes protíná Marchfeldkanal, jehož okolní stezky zvou k procházkám a jízdě na kole."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Niederösterreich",
    "title": "Gerasdorf bei Wien – fünf Orte, Schloss Seyring und Marchfeldkanal | Europe Explorer",
    "description": "Entdecken Sie Gerasdorf bei Wien: fünf Ortsteile, die Pfarrkirche St. Peter und Paul, Schloss Seyring und die Landschaft am Marchfeldkanal.",
    "kicker": "Fünf Orte – eine Stadt am nördlichen Rand Wiens",
    "lead": "Gerasdorf bei Wien verbindet fünf gewachsene Orte, eine historische Pfarrkirche, das Schloss Seyring und die offene Landschaft des Marchfelds.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie den historischen Ortskern von Gerasdorf und die Umgebung bis Seyring.",
    "cta": "Gerasdorf auf der Karte entdecken",
    "storyTitle": "Fünf Orte mit eigener Geschichte vor den Toren Wiens",
    "factLabel": "Schon gewusst?",
    "fact": "Der Marchfeldkanal durchzieht das Stadtgebiet auf einer Länge von rund fünf Kilometern.",
    "imageAlt": "Die historische Pfarrkirche St. Peter und Paul in Gerasdorf bei Wien",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen anderen Ziele nach Luftlinienentfernung, unabhängig von Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Gerasdorf bei Wien",
    "landmarksIntro": "Eigene Führer zu den Sehenswürdigkeiten in Gerasdorf und Seyring werden schrittweise ergänzt.",
    "distance": "ca.",
    "back": "Zurück nach Niederösterreich",
    "tag": "ENTDECKUNGSKARTE",
    "story": "Gerasdorf bei Wien liegt am nördlichen Stadtrand Wiens, wo die Siedlungen in die Landschaft des Marchfelds übergehen. Die Stadtgemeinde vereint fünf Orte: Gerasdorf, Seyring, Kapellerfeld, Oberlisse und Föhrenhain. Gerasdorf ist um 1200 als „Gerhartesdorf“ im Traditionsbuch des Stifts Klosterneuburg belegt; Seyring wird 1240 erstmals genannt. Das Schloss Seyring erhielt seine klassizistische Gestalt Ende des 18. Jahrhunderts. Beide Orte erlebten im Laufe der Jahrhunderte Kriegszerstörungen. 1938 wurde Gerasdorf Wien eingemeindet, 1954 kehrte es nach Niederösterreich zurück. 1972 vereinigte sich Seyring mit Gerasdorf. 1992 wurde Gerasdorf Marktgemeinde, seit 1999 ist es Stadtgemeinde. Der Marchfeldkanal durchzieht heute das Gemeindegebiet; seine Wege laden zum Spazieren und Radfahren ein."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Lower Austria",
    "title": "Gerasdorf bei Wien – five places, Seyring Castle and the Marchfeld Canal | Europe Explorer",
    "description": "Explore Gerasdorf bei Wien: five localities, St Peter and Paul’s Church, Seyring Castle and the landscape around the Marchfeld Canal.",
    "kicker": "Five places, one town on Vienna’s northern edge",
    "lead": "Gerasdorf bei Wien brings together five historic localities, a landmark parish church, Seyring Castle and the open Marchfeld countryside.",
    "support": "Explore Gerasdorf’s historic centre and the surrounding localities towards Seyring on the Europe Explorer map.",
    "cta": "Explore Gerasdorf on the map",
    "storyTitle": "Five places with distinct histories beside Vienna",
    "factLabel": "Did you know?",
    "fact": "The Marchfeld Canal runs for around five kilometres through the municipal area.",
    "imageAlt": "The historic parish church of Saints Peter and Paul in Gerasdorf bei Wien",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of national borders.",
    "landmarksHeading": "Landmarks and places in Gerasdorf bei Wien",
    "landmarksIntro": "Dedicated guides to landmarks in Gerasdorf and Seyring will be added gradually.",
    "distance": "approx.",
    "back": "Back to Lower Austria",
    "tag": "DISCOVERY MAP",
    "story": "Gerasdorf bei Wien sits on Vienna’s northern edge, where suburban streets give way to the open fields of the Marchfeld. The municipality brings together five places: Gerasdorf, Seyring and the settlements of Kapellerfeld, Oberlisse and Föhrenhain. Gerasdorf appears in a Klosterneuburg monastery record around 1200 as “Gerhartesdorf”; Seyring is documented from 1240. Seyring was once the seat of a landed estate, and its château took on its present Classical appearance towards the end of the eighteenth century. Both villages experienced repeated invasions and wartime destruction. Gerasdorf was incorporated into Vienna in 1938, returned to Lower Austria in 1954 and merged with Seyring in 1972. It became a market town in 1992 and received town status in 1999."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Baja Austria",
    "title": "Gerasdorf bei Wien – cinco núcleos, el castillo de Seyring y el canal Marchfeld | Europe Explorer",
    "description": "Descubre Gerasdorf bei Wien: cinco núcleos, la iglesia de San Pedro y San Pablo, el castillo de Seyring y el canal Marchfeld.",
    "kicker": "Cinco núcleos, una ciudad al norte de Viena",
    "lead": "Gerasdorf bei Wien reúne cinco núcleos históricos, una iglesia parroquial monumental, el castillo de Seyring y los campos del Marchfeld.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico de Gerasdorf y los núcleos cercanos hacia Seyring.",
    "cta": "Explorar Gerasdorf en el mapa",
    "storyTitle": "Cinco núcleos con historia propia junto a Viena",
    "factLabel": "¿Sabías que…?",
    "fact": "El canal Marchfeld recorre unos cinco kilómetros del término municipal.",
    "imageAlt": "La histórica iglesia parroquial de San Pedro y San Pablo en Gerasdorf bei Wien",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras nacionales.",
    "landmarksHeading": "Monumentos y lugares de Gerasdorf bei Wien",
    "landmarksIntro": "Las guías independientes de los monumentos de Gerasdorf y Seyring se incorporarán gradualmente.",
    "distance": "aprox.",
    "back": "Volver a Baja Austria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "Gerasdorf bei Wien se encuentra en el extremo norte de Viena, donde las calles suburbanas dan paso a los campos del Marchfeld. El municipio reúne cinco núcleos: Gerasdorf, Seyring y los asentamientos de Kapellerfeld, Oberlisse y Föhrenhain. Gerasdorf aparece hacia 1200 en un documento del monasterio de Klosterneuburg con el nombre «Gerhartesdorf»; Seyring está documentado desde 1240. Seyring fue sede de un señorío y su castillo adquirió su aspecto clasicista actual a finales del siglo XVIII. Ambos pueblos sufrieron invasiones y destrucciones durante distintas guerras. Gerasdorf fue incorporado a Viena en 1938, volvió a Baja Austria en 1954 y se unió a Seyring en 1972. Obtuvo el rango de mercado en 1992 y el título de ciudad en 1999."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Basse-Autriche",
    "title": "Gerasdorf bei Wien – cinq localités, le château de Seyring et le canal du Marchfeld | Europe Explorer",
    "description": "Découvrez Gerasdorf bei Wien : cinq localités, l’église Saints-Pierre-et-Paul, le château de Seyring et le canal du Marchfeld.",
    "kicker": "Cinq localités, une ville au nord de Vienne",
    "lead": "Gerasdorf bei Wien réunit cinq localités historiques, une église paroissiale remarquable, le château de Seyring et les paysages ouverts du Marchfeld.",
    "support": "Explorez sur la carte Europe Explorer le centre historique de Gerasdorf et les localités voisines en direction de Seyring.",
    "cta": "Explorer Gerasdorf sur la carte",
    "storyTitle": "Cinq localités à l’histoire singulière aux portes de Vienne",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le canal du Marchfeld traverse le territoire communal sur environ cinq kilomètres.",
    "imageAlt": "L’église paroissiale historique Saints-Pierre-et-Paul à Gerasdorf bei Wien",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières nationales.",
    "landmarksHeading": "Monuments et lieux de Gerasdorf bei Wien",
    "landmarksIntro": "Des guides dédiés aux monuments de Gerasdorf et Seyring seront ajoutés progressivement.",
    "distance": "env.",
    "back": "Retour en Basse-Autriche",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Gerasdorf bei Wien se trouve à la limite nord de Vienne, là où les quartiers résidentiels s’ouvrent sur les champs du Marchfeld. La commune rassemble cinq lieux : Gerasdorf, Seyring et les quartiers de Kapellerfeld, Oberlisse et Föhrenhain. Gerasdorf apparaît vers 1200 dans un document de l’abbaye de Klosterneuburg sous la forme « Gerhartesdorf » ; Seyring est attesté dès 1240. Seyring fut autrefois le siège d’une seigneurie, et son château prit son aspect classique actuel à la fin du XVIIIe siècle. Les deux localités subirent plusieurs invasions et destructions liées aux guerres. Gerasdorf fut rattachée à Vienne en 1938, retrouva son autonomie en Basse-Autriche en 1954, puis fusionna avec Seyring en 1972. Elle devint bourg en 1992 et obtint le statut de ville en 1999."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Bassa Austria",
    "title": "Gerasdorf bei Wien – cinque località, il castello di Seyring e il canale Marchfeld | Europe Explorer",
    "description": "Scopri Gerasdorf bei Wien: cinque località, la chiesa dei Santi Pietro e Paolo, il castello di Seyring e il canale Marchfeld.",
    "kicker": "Cinque località, una città a nord di Vienna",
    "lead": "Gerasdorf bei Wien riunisce cinque località storiche, una chiesa parrocchiale significativa, il castello di Seyring e gli spazi aperti del Marchfeld.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico di Gerasdorf e le località vicine verso Seyring.",
    "cta": "Esplora Gerasdorf sulla mappa",
    "storyTitle": "Cinque località con una storia propria alle porte di Vienna",
    "factLabel": "Lo sapevi?",
    "fact": "Il canale Marchfeld attraversa il territorio comunale per circa cinque chilometri.",
    "imageAlt": "La storica chiesa parrocchiale dei Santi Pietro e Paolo a Gerasdorf bei Wien",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le altre otto destinazioni più vicine in linea d’aria, senza considerare i confini nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Gerasdorf bei Wien",
    "landmarksIntro": "Le guide dedicate ai monumenti di Gerasdorf e Seyring saranno aggiunte gradualmente.",
    "distance": "ca.",
    "back": "Torna in Bassa Austria",
    "tag": "MAPPA DI SCOPERTA",
    "story": "Gerasdorf bei Wien si trova al margine settentrionale di Vienna, dove i quartieri residenziali lasciano spazio ai campi del Marchfeld. Il comune riunisce cinque località: Gerasdorf, Seyring e gli insediamenti di Kapellerfeld, Oberlisse e Föhrenhain. Gerasdorf compare intorno al 1200 in un documento dell’abbazia di Klosterneuburg con il nome «Gerhartesdorf»; Seyring è attestata dal 1240. Seyring fu sede di una signoria e il suo castello assunse l’attuale aspetto classicista verso la fine del XVIII secolo. Entrambi i villaggi subirono invasioni e distruzioni durante i conflitti. Gerasdorf fu incorporata a Vienna nel 1938, tornò alla Bassa Austria nel 1954 e nel 1972 si unì a Seyring. Ottenne il titolo di borgo nel 1992 e quello di città nel 1999."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Neder-Oostenrijk",
    "title": "Gerasdorf bei Wien – vijf plaatsen, kasteel Seyring en het Marchfeldkanaal | Europe Explorer",
    "description": "Ontdek Gerasdorf bei Wien: vijf plaatsen, de Sint-Petrus-en-Pauluskerk, kasteel Seyring en het landschap rond het Marchfeldkanaal.",
    "kicker": "Vijf plaatsen, één stad aan de noordrand van Wenen",
    "lead": "Gerasdorf bei Wien brengt vijf historische plaatsen samen, met een markante parochiekerk, kasteel Seyring en het open landschap van het Marchfeld.",
    "support": "Verken op de Europe Explorer-kaart het historische centrum van Gerasdorf en de omliggende plaatsen richting Seyring.",
    "cta": "Ontdek Gerasdorf op de kaart",
    "storyTitle": "Vijf plaatsen met een eigen geschiedenis bij Wenen",
    "factLabel": "Wist je dat?",
    "fact": "Het Marchfeldkanaal loopt ongeveer vijf kilometer door het gemeentelijke gebied.",
    "imageAlt": "De historische parochiekerk van Sint-Petrus en Paulus in Gerasdorf bei Wien",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht andere dichtstbijzijnde bestemmingen in vogelvlucht, ongeacht landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Gerasdorf bei Wien",
    "landmarksIntro": "Aparte gidsen voor bezienswaardigheden in Gerasdorf en Seyring worden geleidelijk toegevoegd.",
    "distance": "ca.",
    "back": "Terug naar Neder-Oostenrijk",
    "tag": "ONTDEKKINGSKAART",
    "story": "Gerasdorf bei Wien ligt aan de noordrand van Wenen, waar woonwijken overgaan in de open akkers van het Marchfeld. De gemeente bestaat uit vijf plaatsen: Gerasdorf, Seyring en de nederzettingen Kapellerfeld, Oberlisse en Föhrenhain. Gerasdorf wordt rond 1200 in een oorkonde van het klooster Klosterneuburg genoemd als ‘Gerhartesdorf’; Seyring is vanaf 1240 schriftelijk bekend. Seyring was ooit het centrum van een heerlijkheid en het kasteel kreeg tegen het einde van de achttiende eeuw zijn huidige classicistische vorm. Beide dorpen kregen door de eeuwen heen te maken met invallen en oorlogsverwoestingen. Gerasdorf werd in 1938 bij Wenen gevoegd, keerde in 1954 terug naar Neder-Oostenrijk en fuseerde in 1972 met Seyring. In 1992 kreeg het marktstatus en sinds 1999 is het een stad."
  }
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

function typeLabel(type, t) {
  const localized = {
    cs: {city:'Město',landmark:'Památka',region:'Region',natural_place:'Přírodní místo',historic_area:'Historická oblast',museum:'Muzeum',other:'Místo k objevování'},
    de: {city:'Stadt',landmark:'Sehenswürdigkeit',region:'Region',natural_place:'Naturort',historic_area:'Historisches Gebiet',museum:'Museum',other:'Ort zum Entdecken'},
    en: {city:'City',landmark:'Landmark',region:'Region',natural_place:'Natural place',historic_area:'Historic area',museum:'Museum',other:'Place to discover'},
    es: {city:'Ciudad',landmark:'Monumento',region:'Región',natural_place:'Lugar natural',historic_area:'Zona histórica',museum:'Museo',other:'Lugar por descubrir'},
    fr: {city:'Ville',landmark:'Monument',region:'Région',natural_place:'Site naturel',historic_area:'Site historique',museum:'Musée',other:'Lieu à découvrir'},
    it: {city:'Città',landmark:'Monumento',region:'Regione',natural_place:'Luogo naturale',historic_area:'Area storica',museum:'Museo',other:'Luogo da scoprire'},
    nl: {city:'Stad',landmark:'Bezienswaardigheid',region:'Regio',natural_place:'Natuurgebied',historic_area:'Historisch gebied',museum:'Museum',other:'Plek om te ontdekken'}
  }
  const labels = localized[t.locale.slice(0,2)] || localized.en
  return labels[type] || labels.other
}

function renderRelatedCards(items, lang, t) {
  return items.map(item => {
    const photo = destinationPhotoIndex.photos?.[item.id]
    const image = photo
      ? '<img src="' + escapeHtml(photo.src) + '" alt="" loading="lazy" decoding="async" width="6000" height="4000"><span class="related-photo-credit">Photo: ' + escapeHtml(photo.author) + ' · <a href="' + escapeHtml(photo.filePage) + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + escapeHtml(photo.licenseUrl) + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(photo.license) + '</a></span>'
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Gerasdorf bei Wien</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Gerasdorf bei Wien', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Gerasdorf bei Wien', item: canonical }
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
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.landmarks,.related{padding:38px clamp(22px,5.5vw,90px);border-top:1px solid #263647}.landmarks h2,.related h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:8px 0}.landmarks p,.related p{color:#aab8c2;line-height:1.7;max-width:760px}.landmark-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}.landmark-item{min-width:0}.landmark-card{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none}.landmark-card img{width:34%;max-width:160px;min-width:100px;height:92px;object-fit:cover;border-radius:5px}.landmark-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.landmark-credit a,.related-credit a{color:#d5ae80;text-decoration:none}
.related-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;margin:22px 0}.related-item{min-width:0}.related-card{display:flex;align-items:stretch;justify-content:space-between;gap:12px;min-height:116px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none}.related-card:focus-visible{outline:2px solid #f2a65a;outline-offset:3px}.related-copy{display:flex;min-width:0;flex:1;flex-direction:column;justify-content:center;gap:7px}.related-copy strong{font:650 15px Manrope,sans-serif;overflow-wrap:anywhere}.related-type,.related-distance{font-size:12px;color:#aab8c2}.related-distance{color:#e5a45f;font-family:'DM Mono',monospace}.related-media{flex:0 0 34%;max-width:180px;min-width:100px;display:flex;align-items:center}.related-media img{display:block;width:100%;height:100px;object-fit:cover;border-radius:5px}.related-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.region-back{display:inline-block;margin-top:12px;color:#f2b36e;text-decoration:none;font-weight:700}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:620px){.related-grid{grid-template-columns:1fr}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="eyebrow">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Gerasdorf bei Wien</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" width="3937" height="2784" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${escapeHtml(PHOTO.author)} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
