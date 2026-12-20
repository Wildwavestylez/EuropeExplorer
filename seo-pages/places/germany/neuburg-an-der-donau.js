import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'
import { localLandmarkDiscoveryHtml } from '../../_lib/local-cluster-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/germany/neuburg-an-der-donau'
const DESTINATION_ID = 'de-neuburg-an-der-donau'
const CENTER = { lat: '48.73750', lon: '11.18500', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Neuburg_Schlosshof.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Neuburg_Schlosshof.jpg",
  "author": "Gerhard Salomon",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
}
const REGION_PATH = '/places/germany/oberbayern'
const COUNTRY_PATH = '/places/germany'
const LANGS = {
  "cs": {
    "locale": "cs_DE",
    "region": "Horní Bavorsko",
    "country": "Německo",
    "title": "Neuburg an der Donau – renesanční zámek a historické město | Europe Explorer",
    "description": "Objevte Neuburg an der Donau: bývalé sídelní město Pfalz-Neuburg s renesančním zámkem, malebným Karlsplatzem a starým městem nad Dunajem.",
    "kicker": "Horní Bavorsko · renesanční rezidence nad Dunajem",
    "lead": "Neuburg an der Donau působí jako město, které si zachovalo dvorskou eleganci. Nad Dunajem se zvedá renesanční zámek, historické ulice vedou k barokním náměstím a příběh někdejšího knížectví je stále součástí zdejšího každodenního života.",
    "support": "Prozkoumejte zámek, historické centrum a dunajské okolí Neuburgu na interaktivní mapě Europe Exploreru.",
    "cta": "Objevit Neuburg na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Zámecká kaple z roku 1543 patří k nejstarším protestantským sakrálním prostorům s luteránským obrazovým programem.",
    "imageAlt": "Renesanční nádvoří rezidenčního zámku Neuburg an der Donau",
    "storyTitle": "Rezidence, která dala městu jeho renesanční tvář",
    "story": "Neuburg se stal roku 1505 hlavním a rezidenčním městem nově vzniklého knížectví Pfalz-Neuburg. Jeho nejvýraznější podobu vtiskl falckrabě Ottheinrich, který nechal v letech 1530–1545 vybudovat mohutný renesanční zámek nad Dunajem. Nádvoří zdobí sgrafita s biblickými výjevy a zámecká kaple, kterou Hans Bocksberger v roce 1543 vymaloval luteránským obrazovým programem, patří k mimořádným památkám reformace. Východní křídlo získalo v 17. století barokní podobu s mohutnými věžemi a grottou. Nedaleko zámku se otevírá Karlsplatz, sevřený Hofkirche a historickými měšťanskými domy. Ve starém městě se tak prolíná renesanční dvorská reprezentace, barokní kultura i současný život na břehu Dunaje. Každé dva roky město ožívá Schloßfestem, slavností, která vrací ulice a náměstí do atmosféry Ottheinrichovy éry.",
    "back": "Zpět na Horní Bavorsko",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Neuburgu",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Neuburgu zatím připravujeme.",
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
    "locale": "de_DE",
    "region": "Oberbayern",
    "country": "Deutschland",
    "title": "Neuburg an der Donau – Renaissance, Residenzschloss und Altstadt | Europe Explorer",
    "description": "Entdecken Sie Neuburg an der Donau: einstige Residenz von Pfalz-Neuburg mit Renaissance-Schloss, historischem Karlsplatz und Altstadt über der Donau.",
    "kicker": "Oberbayern · Renaissance-Residenz über der Donau",
    "lead": "Neuburg an der Donau bewahrt die Eleganz einer einstigen Fürstenresidenz. Über dem Fluss erhebt sich das Renaissanceschloss; historische Gassen führen zu barocken Plätzen, und die Geschichte des ehemaligen Fürstentums ist bis heute im Stadtbild präsent.",
    "support": "Erkunden Sie Schloss, Altstadt und die Donaulandschaft Neuburgs auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Neuburg auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Die Schlosskapelle von 1543 zählt zu den frühesten Kirchenräumen mit einem lutherischen Bildprogramm.",
    "imageAlt": "Renaissance-Innenhof des Residenzschlosses Neuburg an der Donau",
    "storyTitle": "Eine Residenz prägt das Renaissancegesicht der Stadt",
    "story": "Neuburg wurde 1505 Hauptstadt und Residenz des neu entstandenen Fürstentums Pfalz-Neuburg. Seine eindrucksvollste Gestalt erhielt die Stadt unter Pfalzgraf Ottheinrich, der von 1530 bis 1545 das mächtige Renaissanceschloss über der Donau errichten ließ. Der Innenhof ist mit Sgraffiti und biblischen Szenen geschmückt. Die Schlosskapelle, 1543 von Hans Bocksberger mit einem lutherischen Bildprogramm ausgemalt, gehört zu den herausragenden Erinnerungsorten der Reformation. Im 17. Jahrhundert erhielt der Ostflügel eine barocke Erweiterung mit mächtigen Rundtürmen und Grottenanlage. Nur wenige Schritte entfernt öffnet sich der Karlsplatz, eingerahmt von der Hofkirche und historischen Bürgerhäusern. So treffen höfische Renaissance, barocke Kunst und das heutige Leben am Donauufer aufeinander. Alle zwei Jahre verwandelt das Neuburger Schloßfest die Straßen und Plätze in eine farbenreiche Szenerie aus der Zeit Ottheinrichs.",
    "back": "Zurück nach Oberbayern",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Neuburg",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigenständige Seiten zu Neuburgs Sehenswürdigkeiten sind in Vorbereitung.",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturort",
      "historic_area": "Historisches Gebiet",
      "museum": "Museum",
      "other": "Ort zum Entdecken"
    }
  },
  "en": {
    "locale": "en_DE",
    "region": "Upper Bavaria",
    "country": "Germany",
    "title": "Neuburg an der Donau – Renaissance palace and historic town | Europe Explorer",
    "description": "Explore Neuburg an der Donau, former capital of Pfalz-Neuburg, with its Renaissance palace, historic Karlsplatz and old town above the Danube.",
    "kicker": "Upper Bavaria · a Renaissance residence above the Danube",
    "lead": "Neuburg an der Donau still carries the elegance of a former princely residence. Its Renaissance palace rises above the river, historic lanes lead to Baroque squares, and the story of the old principality remains part of the town’s character.",
    "support": "Explore Neuburg’s palace, historic centre and Danube surroundings on the interactive Europe Explorer map.",
    "cta": "Discover Neuburg on the map",
    "factLabel": "Did you know?",
    "fact": "The palace chapel painted in 1543 is among the earliest Protestant worship spaces with a Lutheran pictorial programme.",
    "imageAlt": "Renaissance courtyard of Neuburg an der Donau’s former residence palace",
    "storyTitle": "A princely residence shaped the town’s Renaissance character",
    "story": "In 1505, Neuburg became the capital and residence of the newly created principality of Pfalz-Neuburg. Its most striking architectural chapter began under Count Palatine Ottheinrich, who commissioned the great Renaissance palace above the Danube between 1530 and 1545. The courtyard features sgraffito decoration with biblical scenes, while the palace chapel was painted by Hans Bocksberger in 1543 with a Lutheran programme, making it a remarkable monument of the Reformation. In the seventeenth century, the eastern wing gained a Baroque extension with monumental round towers and a grotto. Nearby, historic Karlsplatz opens between the Hofkirche and elegant town houses. Renaissance court culture, Baroque art and present-day river life meet within a compact old town. Every other year, the Neuburg Schloßfest fills its streets and squares with costumes, music and festivities inspired by the era of Ottheinrich.",
    "back": "Back to Upper Bavaria",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Neuburg",
    "landmarksIntro": "Dedicated guides to the town’s most significant places will be added gradually.",
    "emptyLandmarks": "Standalone pages for Neuburg’s landmarks are being prepared.",
    "typeLabels": {
      "city": "Town",
      "landmark": "Landmark",
      "region": "Region",
      "natural_place": "Natural place",
      "historic_area": "Historic area",
      "museum": "Museum",
      "other": "Place to discover"
    }
  },
  "es": {
    "locale": "es_DE",
    "region": "Alta Baviera",
    "country": "Alemania",
    "title": "Neuburg an der Donau – palacio renacentista y ciudad histórica | Europe Explorer",
    "description": "Descubre Neuburg an der Donau, antigua capital de Pfalz-Neuburg, con su palacio renacentista, la histórica Karlsplatz y el casco antiguo sobre el Danubio.",
    "kicker": "Alta Baviera · residencia renacentista sobre el Danubio",
    "lead": "Neuburg an der Donau conserva la elegancia de una antigua residencia principesca. El palacio renacentista domina el río, las calles históricas conducen a plazas barrocas y la memoria del antiguo principado sigue viva en la ciudad.",
    "support": "Explora el palacio, el centro histórico y el entorno del Danubio en el mapa interactivo de Europe Explorer.",
    "cta": "Descubrir Neuburg en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "La capilla del palacio, pintada en 1543, es uno de los primeros espacios religiosos protestantes con un programa iconográfico luterano.",
    "imageAlt": "Patio renacentista del palacio residencial de Neuburg an der Donau",
    "storyTitle": "Una residencia principesca dio forma renacentista a la ciudad",
    "story": "En 1505, Neuburg se convirtió en capital y residencia del recién creado principado de Pfalz-Neuburg. Su imagen más monumental nació bajo el conde palatino Ottheinrich, que mandó construir entre 1530 y 1545 el gran palacio renacentista sobre el Danubio. El patio está decorado con esgrafiados de escenas bíblicas y la capilla, pintada por Hans Bocksberger en 1543 con un programa luterano, constituye un testimonio excepcional de la Reforma. En el siglo XVII, el ala oriental se amplió en estilo barroco con torres circulares y una gruta. Cerca se abre la histórica Karlsplatz, rodeada por la Hofkirche y casas burguesas de distintas épocas. La cultura cortesana renacentista, el arte barroco y la vida actual junto al río se encuentran en un casco compacto. Cada dos años, el Schloßfest transforma calles y plazas con trajes, música y celebraciones inspiradas en la época de Ottheinrich.",
    "back": "Volver a Alta Baviera",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Neuburg",
    "landmarksIntro": "Las guías independientes de los lugares más destacados se incorporarán gradualmente.",
    "emptyLandmarks": "Se están preparando páginas independientes sobre los monumentos de Neuburg.",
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
    "locale": "fr_DE",
    "region": "Haute-Bavière",
    "country": "Allemagne",
    "title": "Neuburg an der Donau – palais Renaissance et ville historique | Europe Explorer",
    "description": "Découvrez Neuburg an der Donau, ancienne capitale de Pfalz-Neuburg, avec son palais Renaissance, la place historique Karlsplatz et la vieille ville au-dessus du Danube.",
    "kicker": "Haute-Bavière · résidence Renaissance au-dessus du Danube",
    "lead": "Neuburg an der Donau conserve l’élégance d’une ancienne résidence princière. Son palais Renaissance domine le fleuve, les ruelles historiques mènent aux places baroques et l’histoire de l’ancien principat reste visible dans la ville.",
    "support": "Explorez le palais, le centre historique et les paysages du Danube sur la carte interactive Europe Explorer.",
    "cta": "Découvrir Neuburg sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "La chapelle du palais, peinte en 1543, compte parmi les premiers espaces religieux protestants dotés d’un programme iconographique luthérien.",
    "imageAlt": "Cour Renaissance du palais résidentiel de Neuburg an der Donau",
    "storyTitle": "Une résidence princière a donné son visage Renaissance à la ville",
    "story": "En 1505, Neuburg devint la capitale et la résidence du nouveau principat de Pfalz-Neuburg. Son architecture la plus remarquable vit le jour sous le comte palatin Ottheinrich, qui fit construire de 1530 à 1545 le grand palais Renaissance au-dessus du Danube. La cour est ornée de sgraffites représentant des scènes bibliques ; la chapelle, peinte en 1543 par Hans Bocksberger selon un programme luthérien, constitue un témoignage majeur de la Réforme. Au XVIIe siècle, l’aile orientale reçut une extension baroque avec de puissantes tours rondes et une grotte. À proximité, la Karlsplatz historique s’ouvre entre la Hofkirche et des maisons bourgeoises anciennes. Culture de cour Renaissance, art baroque et vie contemporaine du fleuve se rencontrent dans une vieille ville à taille humaine. Tous les deux ans, le Schloßfest anime rues et places de costumes, musique et festivités inspirés de l’époque d’Ottheinrich.",
    "back": "Retour en Haute-Bavière",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Neuburg",
    "landmarksIntro": "Des guides dédiés aux lieux les plus importants seront ajoutés progressivement.",
    "emptyLandmarks": "Des pages indépendantes sur les monuments de Neuburg sont en préparation.",
    "typeLabels": {
      "city": "Ville",
      "landmark": "Monument",
      "region": "Région",
      "natural_place": "Site naturel",
      "historic_area": "Quartier historique",
      "museum": "Musée",
      "other": "Lieu à découvrir"
    }
  },
  "it": {
    "locale": "it_DE",
    "region": "Alta Baviera",
    "country": "Germania",
    "title": "Neuburg an der Donau – palazzo rinascimentale e città storica | Europe Explorer",
    "description": "Scopri Neuburg an der Donau, antica capitale di Pfalz-Neuburg, con il palazzo rinascimentale, la storica Karlsplatz e il centro antico sopra il Danubio.",
    "kicker": "Alta Baviera · residenza rinascimentale sul Danubio",
    "lead": "Neuburg an der Donau conserva l’eleganza di un’antica residenza principesca. Il palazzo rinascimentale domina il fiume, le vie storiche conducono a piazze barocche e la memoria dell’antico principato è ancora parte della città.",
    "support": "Esplora il palazzo, il centro storico e il paesaggio del Danubio sulla mappa interattiva Europe Explorer.",
    "cta": "Scopri Neuburg sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "La cappella del palazzo, dipinta nel 1543, è tra i primi spazi religiosi protestanti con un programma figurativo luterano.",
    "imageAlt": "Cortile rinascimentale del palazzo residenziale di Neuburg an der Donau",
    "storyTitle": "Una residenza principesca ha dato alla città il suo volto rinascimentale",
    "story": "Nel 1505 Neuburg divenne capitale e residenza del nuovo principato di Pfalz-Neuburg. La sua immagine più monumentale nacque sotto il conte palatino Ottheinrich, che fece costruire tra il 1530 e il 1545 il grande palazzo rinascimentale sopra il Danubio. Il cortile è decorato con sgraffiti di scene bibliche e la cappella, dipinta nel 1543 da Hans Bocksberger con un programma luterano, è una testimonianza straordinaria della Riforma. Nel XVII secolo l’ala orientale fu ampliata in stile barocco con imponenti torri circolari e una grotta. Poco distante si apre la storica Karlsplatz, circondata dalla Hofkirche e da case borghesi di varie epoche. Cultura di corte rinascimentale, arte barocca e vita contemporanea lungo il fiume si incontrano nel centro raccolto. Ogni due anni lo Schloßfest anima strade e piazze con costumi, musica e festeggiamenti ispirati all’epoca di Ottheinrich.",
    "back": "Torna all’Alta Baviera",
    "relatedHeading": "Continua a esplorare l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Neuburg",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Sono in preparazione pagine autonome sui monumenti di Neuburg.",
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
    "locale": "nl_DE",
    "region": "Opper-Beieren",
    "country": "Duitsland",
    "title": "Neuburg an der Donau – renaissancepaleis en historische stad | Europe Explorer",
    "description": "Ontdek Neuburg an der Donau, de voormalige hoofdstad van Pfalz-Neuburg, met het renaissancepaleis, het historische Karlsplatz en de oude stad boven de Donau.",
    "kicker": "Opper-Beieren · renaissance-residentie boven de Donau",
    "lead": "Neuburg an der Donau heeft nog altijd de elegantie van een voormalige vorstenresidentie. Het renaissancepaleis torent boven de rivier uit, historische steegjes leiden naar barokke pleinen en het verhaal van het oude vorstendom leeft voort in de stad.",
    "support": "Verken het paleis, de historische binnenstad en de Donauomgeving op de interactieve Europe Explorer-kaart.",
    "cta": "Ontdek Neuburg op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "De paleiskapel uit 1543 behoort tot de vroegste protestantse gebedsruimten met een luthers beeldprogramma.",
    "imageAlt": "Renaissancebinnenplaats van het residentiepaleis in Neuburg an der Donau",
    "storyTitle": "Een vorstenresidentie gaf de stad haar renaissancekarakter",
    "story": "In 1505 werd Neuburg de hoofdstad en residentie van het nieuw gevormde vorstendom Pfalz-Neuburg. De meest indrukwekkende architectuur ontstond onder paltsgraaf Ottheinrich, die tussen 1530 en 1545 het grote renaissancepaleis boven de Donau liet bouwen. De binnenplaats is versierd met sgraffito en Bijbelse scènes; de kapel werd in 1543 door Hans Bocksberger beschilderd met een luthers programma en is een bijzonder monument van de Reformatie. In de zeventiende eeuw kreeg de oostvleugel een barokke uitbreiding met monumentale ronde torens en een grot. Vlakbij ligt het historische Karlsplatz, omringd door de Hofkirche en oude burgerhuizen. Renaissancehofcultuur, barokke kunst en het hedendaagse leven aan de rivier komen samen in de compacte oude stad. Om de twee jaar verandert het Schloßfest de straten en pleinen met kostuums, muziek en festiviteiten die teruggrijpen op de tijd van Ottheinrich.",
    "back": "Terug naar Opper-Beieren",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen in vogelvlucht, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Neuburg",
    "landmarksIntro": "Speciale gidsen over de belangrijkste plekken van de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Afzonderlijke pagina’s over bezienswaardigheden in Neuburg worden voorbereid.",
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

function escapeHtml(value = '') { return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]) }
function mapUrl(lang) { const params = new URLSearchParams({ view: 'map', country: 'DE', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }); return '/?' + params.toString() }
function renderRelatedCards(items, lang, t) { return items.map(item => { const photo = destinationPhotoIndex.photos?.[item.id]; const image = photo ? '<img src="' + escapeHtml(photo.src) + '" alt="" loading="lazy" decoding="async" width="160" height="112"><span class="related-photo-credit">Photo: ' + escapeHtml(photo.author) + ' · <a href="' + escapeHtml(photo.filePage) + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + escapeHtml(photo.licenseUrl) + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(photo.license) + '</a></span>' : ''; return '<article class="related-item"><a class="related-card" href="/' + lang + escapeHtml(item.route) + '"><span class="related-copy"><strong>' + escapeHtml(item.name) + '</strong><span class="related-type">' + escapeHtml(t.typeLabels[item.type] || t.typeLabels.other) + '</span><span class="related-distance">' + escapeHtml(item.distance_km) + ' km</span></span>' + (photo ? '<span class="related-media">' + image.split('<span class="related-photo-credit">')[0] + '</span>' : '') + '</a>' + (photo ? '<span class="related-credit">' + image.split('<span class="related-photo-credit">')[1].replace('</span>', '') + '</span>' : '') + '</article>' }).join('') }
export async function onRequestGet({ params }) { const lang = String(params.lang || '').toLowerCase(); if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } }); const t = LANGS[lang], canonical = SITE + '/' + lang + SLUG, alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\\n'), languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join(''); const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Neuburg an der Donau</span></nav>'; const jsonLd = [{ '@context': 'https://schema.org', '@type': 'City', name: 'Neuburg an der Donau', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: Number(CENTER.lat), longitude: Number(CENTER.lon) } }, { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH }, { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH }, { '@type': 'ListItem', position: 3, name: 'Neuburg an der Donau', item: canonical }] }]; const relations = await getDestinationRelations(DESTINATION_ID), related = relations?.[lang] || [], relatedCards = renderRelatedCards(related, lang, t), landmarkSection = await localLandmarkDiscoveryHtml(lang, DESTINATION_ID); const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.landmarks,.related{padding:38px clamp(22px,5.5vw,90px);border-top:1px solid #263647}.landmarks h2,.related h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:8px 0}.landmarks p,.related p{color:#aab8c2;line-height:1.7;max-width:760px}.related-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;margin:22px 0}.related-item{min-width:0}.related-card{display:flex;align-items:stretch;justify-content:space-between;gap:12px;min-height:116px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none}.related-card:hover{border-color:#e5a45f}.related-copy{display:flex;min-width:0;flex:1;flex-direction:column;justify-content:center;gap:7px}.related-copy strong{font:650 15px Manrope,sans-serif;overflow-wrap:anywhere}.related-type,.related-distance{font-size:12px;color:#aab8c2}.related-distance{color:#e5a45f;font-family:'DM Mono',monospace}.related-media{flex:0 0 34%;max-width:180px;min-width:100px;display:flex;align-items:center}.related-media img{display:block;width:100%;height:100px;object-fit:cover;border-radius:5px}.related-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.related-credit a{color:#d5ae80;text-decoration:none}.related-credit a:hover{text-decoration:underline}.region-back{display:inline-block;margin-top:12px;color:#f2b36e;text-decoration:none;font-weight:700}.region-back:hover{text-decoration:underline}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:620px){.related-grid{grid-template-columns:1fr}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Neuburg an der Donau</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2755" height="1837" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${landmarkSection}<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag || 'DISCOVERY MAP')}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section></main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${escapeHtml(lang === 'cs' ? 'Zpět na Německo' : lang === 'de' ? 'Zurück nach Deutschland' : lang === 'en' ? 'Back to Germany' : lang === 'es' ? 'Volver a Alemania' : lang === 'fr' ? 'Retour en Allemagne' : lang === 'it' ? 'Torna in Germania' : 'Terug naar Duitsland')} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}}) }
