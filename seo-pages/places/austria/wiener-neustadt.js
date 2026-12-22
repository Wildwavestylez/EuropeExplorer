import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/wiener-neustadt'
const DESTINATION_ID = 'at-wiener-neustadt'
const CENTER = { lat: '47.815040', lon: '16.242840', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Wiener_Neustadt_-_Dom.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Wiener_Neustadt_-_Dom.JPG',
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
    "title": "Wiener Neustadt – císařské město s gotickým dómem | Europe Explorer",
    "description": "Objevte Wiener Neustadt: dóm Panny Marie, habsburský hrad, rodiště Maxmiliána I. a Tereziánskou vojenskou akademii.",
    "kicker": "Město založené z královského výkupného",
    "lead": "Wiener Neustadt spojuje středověký dóm, někdejší habsburskou rezidenci a vojenskou akademii, která zde působí už od 18. století.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum, dóm, hrad i další místa jižního Dolního Rakouska.",
    "cta": "Prozkoumat město na mapě",
    "storyTitle": "Od Babenberků k císařskému městu",
    "factLabel": "Věděli jste?",
    "fact": "Tereziánská vojenská akademie zahájila výuku roku 1752 a dodnes sídlí v historickém hradním areálu.",
    "imageAlt": "Pozdně románský a gotický dóm Nanebevzetí Panny Marie ve Wiener Neustadt",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Wiener Neustadt",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Wiener Neustadt zatím připravujeme.",
    "distance": "přibližně",
    "back": "Zpět na Dolní Rakousko",
    "tag": "MAPA OBJEVŮ",
    "story": "Wiener Neustadt založil roku 1192 babenberský vévoda Leopold V. jako opevněné město na jihovýchodě dnešního Dolního Rakouska. Podle tradice pomohlo stavbu financovat výkupné za anglického krále Richarda Lví srdce, kterého Leopold zajal. Kolem roku 1200 začala vyrůstat pozdně románská bazilika Panny Marie, dnešní dóm, a nedaleko vznikl hrad. V 15. století se město stalo habsburskou rezidencí. Roku 1459 se na zdejším hradě narodil budoucí císař Maxmilián I.; jeho hrob se nachází v hradní katedrále sv. Jiří. Další kapitolu otevřela Marie Terezie: roku 1751 rozhodla o založení vojenské akademie, která zahájila výuku o rok později a funguje dodnes. Historické centrum tak spojuje středověké kořeny, císařské dějiny i živou vojenskou tradici.",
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
    "title": "Wiener Neustadt – Kaiserstadt mit historischem Dom | Europe Explorer",
    "description": "Entdecken Sie Wiener Neustadt mit Dom, habsburgischer Burg, als Geburtsort Maximilians I. und der Theresianischen Militärakademie.",
    "kicker": "Eine Stadt, erbaut mit dem Lösegeld eines Königs",
    "lead": "Wiener Neustadt verbindet einen mittelalterlichen Dom, eine ehemalige habsburgische Residenz und eine Militärakademie mit langer Geschichte.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, den Dom, die Burg und weitere Orte im südlichen Niederösterreich.",
    "cta": "Stadt auf der Karte entdecken",
    "storyTitle": "Von den Babenbergern zur Kaiserstadt",
    "factLabel": "Schon gewusst?",
    "fact": "An der Theresianischen Militärakademie begann 1752 der Unterricht; sie befindet sich bis heute in der historischen Burg.",
    "imageAlt": "Der spätromanisch-gotische Dom Mariä Himmelfahrt in Wiener Neustadt",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung – unabhängig von Regional- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten in Wiener Neustadt",
    "landmarksIntro": "Eigene Guides zu bedeutenden Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigene Seiten zu den Sehenswürdigkeiten von Wiener Neustadt sind in Vorbereitung.",
    "distance": "ca.",
    "back": "Zurück nach Niederösterreich",
    "tag": "ENTDECKUNGSKARTE",
    "story": "Wiener Neustadt wurde 1192 von Babenbergerherzog Leopold V. als befestigte Stadt in Niederösterreich gegründet. Der Überlieferung nach finanzierte ein Teil des Lösegeldes für den gefangenen englischen König Richard Löwenherz den Bau. Um 1200 begann die Errichtung der spätromanischen Liebfrauenkirche, des heutigen Doms; nahebei entstand eine Burg. Im 15. Jahrhundert wurde die Stadt eine habsburgische Residenz. 1459 kam hier der spätere Kaiser Maximilian I. zur Welt; er ruht im St.-Georgs-Dom der Burg. Eine weitere Epoche begann unter Maria Theresia: 1751 beschloss sie die Gründung einer Militärakademie. Der Unterricht begann 1752, und die Institution besteht bis heute. Die Altstadt verbindet mittelalterliche Anfänge, kaiserliche Geschichte und militärische Tradition.",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturort",
      "historic_area": "Historischer Ort",
      "museum": "Museum",
      "other": "Entdeckungsort"
    }
  },
  "en": {
    "locale": "en_AT",
    "region": "Lower Austria",
    "country": "Austria",
    "title": "Wiener Neustadt – an imperial town with a medieval cathedral | Europe Explorer",
    "description": "Explore Wiener Neustadt: its cathedral, Habsburg castle, birthplace of Maximilian I and historic Theresian Military Academy.",
    "kicker": "A town built with a king’s ransom",
    "lead": "Wiener Neustadt brings together a medieval cathedral, a former Habsburg residence and a military academy with centuries of history.",
    "support": "Explore the old town, cathedral, castle and other places in southern Lower Austria on the Europe Explorer map.",
    "cta": "Explore the town on the map",
    "storyTitle": "From the Babenbergs to an imperial residence",
    "factLabel": "Did you know?",
    "fact": "The Theresian Military Academy began teaching in 1752 and still occupies the historic castle complex.",
    "imageAlt": "The late Romanesque and Gothic Cathedral of the Assumption of Mary in Wiener Neustadt",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Wiener Neustadt",
    "landmarksIntro": "Dedicated guides to significant places in the town will be added gradually.",
    "emptyLandmarks": "Standalone landmark pages for Wiener Neustadt are being prepared.",
    "distance": "approx.",
    "back": "Back to Lower Austria",
    "tag": "DISCOVERY MAP",
    "story": "Wiener Neustadt was founded in 1192 by Leopold V of the Babenberg dynasty as a fortified town in today’s Lower Austria. Tradition says that part of the ransom for the captured English king Richard the Lionheart helped pay for its construction. Around 1200, work began on the late Romanesque Church of Our Lady, now the cathedral, and a castle rose nearby. In the 15th century the town became a Habsburg residence. The future Emperor Maximilian I was born here in 1459; his tomb is in the castle’s St George’s Cathedral. Another chapter began under Maria Theresa, who decided in 1751 to establish a military academy. Teaching started in 1752, and the institution continues today. The historic centre brings together medieval foundations, imperial history and a living military tradition.",
    "typeLabels": {
      "city": "City",
      "landmark": "Landmark",
      "region": "Region",
      "natural_place": "Natural place",
      "historic_area": "Historic place",
      "museum": "Museum",
      "other": "Place to discover"
    }
  },
  "es": {
    "locale": "es_AT",
    "region": "Baja Austria",
    "country": "Austria",
    "title": "Wiener Neustadt – ciudad imperial con una catedral medieval | Europe Explorer",
    "description": "Descubre Wiener Neustadt: su catedral, el castillo de los Habsburgo, cuna de Maximiliano I y la Academia Militar Teresiana.",
    "kicker": "Una ciudad construida con el rescate de un rey",
    "lead": "Wiener Neustadt reúne una catedral medieval, una antigua residencia de los Habsburgo y una academia militar con siglos de historia.",
    "support": "Explora en el mapa de Europe Explorer el casco antiguo, la catedral, el castillo y otros lugares del sur de Baja Austria.",
    "cta": "Explorar la ciudad en el mapa",
    "storyTitle": "De los Babenberg a la residencia imperial",
    "factLabel": "¿Sabías que…?",
    "fact": "La Academia Militar Teresiana comenzó sus clases en 1752 y todavía ocupa el histórico recinto del castillo.",
    "imageAlt": "La catedral tardorrománica y gótica de la Asunción de María en Wiener Neustadt",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.",
    "landmarksHeading": "Lugares de interés de Wiener Neustadt",
    "landmarksIntro": "Las guías dedicadas a los lugares más importantes de la ciudad se incorporarán gradualmente.",
    "emptyLandmarks": "Las páginas independientes de monumentos de Wiener Neustadt están en preparación.",
    "distance": "aprox.",
    "back": "Volver a Baja Austria",
    "tag": "MAPA DE DESCUBRIMIENTOS",
    "story": "Wiener Neustadt fue fundada en 1192 por Leopoldo V de los Babenberg como ciudad fortificada en la actual Baja Austria. Según la tradición, parte del rescate del rey inglés Ricardo Corazón de León, capturado por Leopoldo, ayudó a financiar las obras. Hacia 1200 comenzó la construcción de la iglesia tardorrománica de Nuestra Señora, hoy catedral, y cerca se levantó un castillo. En el siglo XV la ciudad fue una residencia de los Habsburgo. Allí nació en 1459 el futuro emperador Maximiliano I, enterrado en la catedral de San Jorge del castillo. Otra etapa llegó con María Teresa, que en 1751 decidió fundar una academia militar. Las clases comenzaron en 1752 y la institución sigue activa. El centro histórico reúne orígenes medievales, memoria imperial y una tradición militar viva.",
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
    "title": "Wiener Neustadt – cité impériale et cathédrale médiévale | Europe Explorer",
    "description": "Découvrez Wiener Neustadt, sa cathédrale, son château des Habsbourg, berceau de Maximilien Ier, et son académie militaire historique.",
    "kicker": "Une ville bâtie grâce à la rançon d’un roi",
    "lead": "Wiener Neustadt associe une cathédrale médiévale, une ancienne résidence des Habsbourg et une académie militaire historique.",
    "support": "Explorez le centre ancien, la cathédrale, le château et les autres lieux du sud de la Basse-Autriche sur la carte Europe Explorer.",
    "cta": "Explorer la ville sur la carte",
    "storyTitle": "Des Babenberg à la résidence impériale",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’Académie militaire thérésienne a commencé ses cours en 1752 et occupe toujours le château historique.",
    "imageAlt": "La cathédrale romano-gothique de l’Assomption de Marie à Wiener Neustadt",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Lieux et monuments de Wiener Neustadt",
    "landmarksIntro": "Des guides consacrés aux lieux importants de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages indépendantes des monuments de Wiener Neustadt sont en préparation.",
    "distance": "env.",
    "back": "Retour en Basse-Autriche",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Wiener Neustadt fut fondée en 1192 par le duc babenberg Léopold V comme ville fortifiée, dans l’actuelle Basse-Autriche. Selon la tradition, une partie de la rançon du roi d’Angleterre Richard Cœur de Lion, capturé par Léopold, aurait financé sa construction. Vers 1200 débuta l’église Notre-Dame, de style roman tardif, devenue la cathédrale actuelle ; un château fut construit à proximité. Au XVe siècle, la ville devint une résidence des Habsbourg. Le futur empereur Maximilien Ier y naquit en 1459 et repose dans la cathédrale Saint-Georges du château. En 1751, Marie-Thérèse décida d’y créer une académie militaire, dont les cours commencèrent l’année suivante. Elle existe toujours. Le centre historique unit ainsi origines médiévales, mémoire impériale et tradition militaire vivante.",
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
    "title": "Wiener Neustadt – città imperiale e cattedrale medievale | Europe Explorer",
    "description": "Scopri Wiener Neustadt: la cattedrale, il castello asburgico, città natale di Massimiliano I, e l’antica accademia militare.",
    "kicker": "Una città costruita con il riscatto di un re",
    "lead": "Wiener Neustadt unisce una cattedrale medievale, un’antica residenza asburgica e un’accademia militare dalla lunga storia.",
    "support": "Sulla mappa Europe Explorer puoi esplorare il centro storico, la cattedrale, il castello e altri luoghi della Bassa Austria meridionale.",
    "cta": "Esplora la città sulla mappa",
    "storyTitle": "Dai Babenberg alla residenza imperiale",
    "factLabel": "Lo sapevi?",
    "fact": "L’Accademia militare teresiana iniziò le lezioni nel 1752 e occupa ancora oggi il castello storico.",
    "imageAlt": "La cattedrale tardoromanica e gotica dell’Assunzione di Maria a Wiener Neustadt",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le altre otto destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali o nazionali.",
    "landmarksHeading": "Luoghi e monumenti di Wiener Neustadt",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine autonome sui monumenti di Wiener Neustadt sono in preparazione.",
    "distance": "ca.",
    "back": "Torna in Bassa Austria",
    "tag": "MAPPA DELLE SCOPERTE",
    "story": "Wiener Neustadt fu fondata nel 1192 dal duca babenbergese Leopoldo V come città fortificata nell’attuale Bassa Austria. Secondo la tradizione, parte del riscatto per il re inglese Riccardo Cuor di Leone, catturato da Leopoldo, contribuì a finanziare la costruzione. Intorno al 1200 iniziò la chiesa tardoromanica di Nostra Signora, oggi cattedrale, e vicino sorse un castello. Nel XV secolo la città divenne residenza asburgica. Qui nacque nel 1459 il futuro imperatore Massimiliano I, sepolto nella cattedrale di San Giorgio del castello. Nel 1751 Maria Teresa decise di fondare un’accademia militare; le lezioni iniziarono nel 1752 e l’istituzione è ancora attiva. Il centro storico unisce così origini medievali, memoria imperiale e una viva tradizione militare.",
    "typeLabels": {
      "city": "Città",
      "landmark": "Monumento",
      "region": "Regione",
      "natural_place": "Luogo naturale",
      "historic_area": "Luogo storico",
      "museum": "Museo",
      "other": "Luogo da scoprire"
    }
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Neder-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Wiener Neustadt – keizerlijke stad met een middeleeuwse dom | Europe Explorer",
    "description": "Ontdek Wiener Neustadt met de dom, de Habsburgse burcht, geboorteplaats van Maximiliaan I en de historische militaire academie.",
    "kicker": "Een stad gebouwd met het losgeld van een koning",
    "lead": "Wiener Neustadt verenigt een middeleeuwse dom, een voormalige Habsburgse residentie en een militaire academie met een lange geschiedenis.",
    "support": "Ontdek op de Europe Explorer-kaart de historische binnenstad, de dom, de burcht en andere plekken in zuidelijk Neder-Oostenrijk.",
    "cta": "Ontdek de stad op de kaart",
    "storyTitle": "Van de Babenbergers tot keizerlijke residentie",
    "factLabel": "Wist je dat?",
    "fact": "De Theresiaanse Militaire Academie begon in 1752 met lesgeven en is nog altijd gevestigd in het historische kasteel.",
    "imageAlt": "De laatromaanse en gotische Dom van Maria-Tenhemelopneming in Wiener Neustadt",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen op basis van hemelsbrede afstand, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden in Wiener Neustadt",
    "landmarksIntro": "Speciale gidsen voor belangrijke plekken in de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Afzonderlijke pagina’s over bezienswaardigheden in Wiener Neustadt zijn in voorbereiding.",
    "distance": "ca.",
    "back": "Terug naar Neder-Oostenrijk",
    "tag": "ONTDEKKINGSKAART",
    "story": "Wiener Neustadt werd in 1192 gesticht door Babenbergse hertog Leopold V als versterkte stad in Neder-Oostenrijk. Volgens de overlevering hielp een deel van het losgeld voor de gevangengenomen Engelse koning Richard Leeuwenhart de bouw te betalen. Rond 1200 begon de bouw van de laatromaanse Onze-Lieve-Vrouwekerk, de huidige dom, en vlakbij verrees een burcht. In de vijftiende eeuw werd de stad een Habsburgse residentie. In 1459 werd hier de latere keizer Maximiliaan I geboren; hij ligt begraven in de Sint-Joriskathedraal van het kasteel. In 1751 besloot Maria Theresia een militaire academie op te richten. De lessen begonnen in 1752 en de instelling bestaat nog steeds. De historische binnenstad verbindt middeleeuwse oorsprong, keizerlijke geschiedenis en militaire traditie.",
    "typeLabels": {
      "city": "Stad",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurgebied",
      "historic_area": "Historische plaats",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Wiener Neustadt</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Wiener Neustadt', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Wiener Neustadt', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Wiener Neustadt</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3937" height="2785" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
