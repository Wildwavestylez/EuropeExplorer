import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/mautern-an-der-donau'
const DESTINATION_ID = 'at-mautern-an-der-donau'
const CENTER = { lat: '48.394356', lon: '15.574785', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mautern_an_der_Donau_-_Kastell_Favianis%2C_Westmauer.JPG?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:Mautern_an_der_Donau_-_Kastell_Favianis,_Westmauer.JPG',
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
    "title": "Mautern an der Donau – římské Favianis a Dunajský limes | Europe Explorer",
    "description": "Poznejte Mautern an der Donau: římský tábor Favianis, dochované věže Dunajského limesu a barokní kostel sv. Štěpána.",
    "kicker": "Římské Favianis a dochované hradby nad Dunajem",
    "lead": "Mautern odhaluje pozůstatky římského tábora Favianis, věže pozdně antického opevnění i barokní kostel sv. Štěpána.",
    "support": "Na mapě Europe Exploreru prozkoumáte římské hradby, historické centrum i most přes Dunaj.",
    "cta": "Prozkoumat Mautern na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Západní zeď římského tábora si uchovala podkovovitou věž i zbytek věže vějířové.",
    "imageAlt": "Západní zeď římského tábora Favianis s pozdně antickou podkovovitou věží v Mauternu",
    "back": "Zpět na Dolní Rakousko",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Římská pevnost Favianis na prahu Wachau",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Mauternu",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Mauternu zatím připravujeme.",
    "story": "Mautern leží na pravém břehu Dunaje naproti Steinu. Už v 1. století zde Římané založili vojenský tábor Favianis, bod dunajské hranice říše. Část pozdně antických hradeb se dochovala v městské zástavbě: západní zeď doprovází podkovovitá věž a zbytek věže vějířové. Favianis je od roku 2021 součástí světového dědictví UNESCO – Dunajského limesu. S městem je spojena také osobnost svatého Severina z Norika, který zde založil klášter a roku 482 zemřel. Nad historickým jádrem stojí farní kostel sv. Štěpána, gotická stavba barokně upravená Carlem Antoniem Carlone v letech 1695–1696. Její křížovou cestu tvoří čtrnáct obrazů Martina Johanna Schmidta, zvaného Kremser Schmidt. Římské dědictví doplňují vinice Wachau a ocelový dunajský most z roku 1895, který spojuje Mautern se Steinem a Kremsem.",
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
    "title": "Mautern an der Donau – Römerkastell Favianis und Donaulimes | Europe Explorer",
    "description": "Entdecken Sie Mautern an der Donau mit dem römischen Kastell Favianis, spätantiken Türmen und der barocken Pfarrkirche St. Stephan.",
    "kicker": "Das römische Favianis und erhaltene Kastellmauern an der Donau",
    "lead": "Mautern bewahrt Reste des römischen Kastells Favianis, spätantike Wehrtürme und die barocke Pfarrkirche St. Stephan.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Römermauer, die Altstadt und die Donaubrücke.",
    "cta": "Mautern auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "An der westlichen Kastellmauer sind ein Hufeisenturm und Reste eines Fächerturms erhalten.",
    "imageAlt": "Westmauer des römischen Kastells Favianis mit spätantikem Hufeisenturm in Mautern",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Das römische Kastell Favianis am Eingang zur Wachau",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Mautern",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigenständige Seiten zu Mauterns Sehenswürdigkeiten sind in Vorbereitung.",
    "story": "Mautern liegt am rechten Donauufer gegenüber dem historischen Stein. Bereits im 1. Jahrhundert errichteten die Römer hier das Militärlager Favianis, einen wichtigen Stützpunkt am Donaulimes. Teile der spätantiken Befestigung sind bis heute sichtbar: Die westliche Kastellmauer wird von einem Hufeisenturm und dem Rest eines Fächerturms begleitet. Seit 2021 gehört Favianis zum UNESCO-Welterbe Donaulimes. Über dem historischen Zentrum erhebt sich die Pfarrkirche St. Stephan. Die gotische Kirche wurde 1695–1696 von Carlo Antonio Carlone barockisiert; ihre vierzehn Kreuzwegbilder schuf Martin Johann Schmidt, der Kremser Schmidt. Römisches Erbe, die Weinlandschaft der Wachau und die 1895 errichtete Stahlfachwerkbrücke nach Stein und Krems prägen den Ort.",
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
    "locale": "en_AT",
    "region": "Lower Austria",
    "country": "Austria",
    "title": "Mautern an der Donau – Roman Favianis fort and Danube Limes | Europe Explorer",
    "description": "Explore Mautern an der Donau, home to the Roman fort of Favianis, surviving late-antique towers and the Baroque church of St Stephen.",
    "kicker": "Roman Favianis and its surviving Danube frontier walls",
    "lead": "Mautern preserves the remains of the Roman fort of Favianis, late-antique defensive towers and the Baroque parish church of St Stephen.",
    "support": "Explore the Roman walls, historic centre and Danube bridge on the Europe Explorer map.",
    "cta": "Explore Mautern on the map",
    "factLabel": "Did you know?",
    "fact": "The fort’s western wall still includes a horseshoe tower and the remains of a fan-shaped tower.",
    "imageAlt": "Western wall of the Roman fort of Favianis and its late-antique horseshoe tower in Mautern",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "The Roman fort of Favianis at the gateway to the Wachau",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Mautern",
    "landmarksIntro": "Dedicated guides to the town’s main sights will be added over time.",
    "emptyLandmarks": "Dedicated pages for Mautern’s landmarks are being prepared.",
    "story": "Mautern stands on the Danube’s right bank opposite historic Stein. In the first century AD, the Romans established the military fort of Favianis here, an important post on the imperial frontier. Sections of its late-antique defences survive in the town: the western wall is marked by a horseshoe tower and the remains of a fan-shaped tower. Since 2021, Favianis has formed part of the UNESCO-listed Danube Limes. Above the historic centre stands the parish church of St Stephen, a Gothic building remodelled in Baroque style by Carlo Antonio Carlone in 1695–1696. Its fourteen Stations of the Cross were painted by Martin Johann Schmidt, known as the Kremser Schmidt. Roman remains, Wachau vineyards and the steel bridge completed in 1895 give the town its distinctive character.",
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
    "locale": "es_AT",
    "region": "Baja Austria",
    "country": "Austria",
    "title": "Mautern an der Donau – el fuerte romano Favianis y el limes | Europe Explorer",
    "description": "Descubre Mautern an der Donau, con el fuerte romano Favianis, sus torres tardorromanas y la iglesia barroca de San Esteban.",
    "kicker": "Favianis romano y las murallas conservadas del Danubio",
    "lead": "Mautern conserva restos del campamento romano de Favianis, torres defensivas tardorromanas y la iglesia barroca de San Esteban.",
    "support": "Explora en el mapa de Europe Explorer las murallas romanas, el casco histórico y el puente del Danubio.",
    "cta": "Explorar Mautern en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "El muro occidental del fuerte conserva una torre en forma de herradura y restos de otra torre en abanico.",
    "imageAlt": "Muro occidental del fuerte romano de Favianis con su torre tardorromana en forma de herradura en Mautern",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "El fuerte romano de Favianis a las puertas de la Wachau",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Mautern",
    "landmarksIntro": "Las guías independientes de los principales lugares se incorporarán gradualmente.",
    "emptyLandmarks": "Se están preparando páginas independientes sobre los monumentos de Mautern.",
    "story": "Mautern se encuentra en la orilla derecha del Danubio, frente al histórico Stein. En el siglo I, los romanos fundaron aquí el campamento militar de Favianis, puesto de la frontera imperial. Parte de sus defensas romanas sigue integrada: el muro occidental conserva una torre en forma de herradura y restos de otra torre en abanico. Desde 2021, Favianis forma parte del Patrimonio Mundial de la UNESCO del limes del Danubio. Sobre el centro histórico se alza la iglesia parroquial de San Esteban, de origen gótico y transformada al barroco por Carlo Antonio Carlone en 1695–1696. Sus catorce estaciones del vía crucis fueron pintadas por Martin Johann Schmidt, llamado Kremser Schmidt. Los restos romanos, los viñedos de la Wachau y el puente metálico de 1895 definen esta ciudad fluvial.",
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
    "title": "Mautern an der Donau – le fort romain de Favianis et le limes | Europe Explorer",
    "description": "Découvrez Mautern et le fort romain de Favianis, ses tours antiques conservées et l’église baroque Saint-Étienne.",
    "kicker": "Favianis romain et les vestiges des fortifications du Danube",
    "lead": "Mautern conserve les vestiges du camp romain de Favianis, des tours défensives de l’Antiquité tardive et l’église baroque Saint-Étienne.",
    "support": "Explorez les murs romains, le centre historique et le pont sur le Danube sur la carte Europe Explorer.",
    "cta": "Explorer Mautern sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le mur occidental du fort conserve une tour en fer à cheval et les vestiges d’une tour en éventail.",
    "imageAlt": "Mur occidental du fort romain de Favianis et sa tour antique en fer à cheval à Mautern",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "Le fort romain de Favianis aux portes de la Wachau",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Mautern",
    "landmarksIntro": "Des guides dédiés aux principaux lieux seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments de Mautern sont en préparation.",
    "story": "Mautern se situe sur la rive droite du Danube, face au quartier historique de Stein. Au Ier siècle, les Romains y établirent le camp militaire de Favianis, poste important de la frontière impériale. Des éléments de ses défenses antiques sont encore intégrés à la ville : le mur occidental conserve une tour en fer à cheval et les vestiges d’une tour en éventail. Depuis 2021, Favianis fait partie du bien UNESCO du limes du Danube. Au-dessus du centre ancien se dresse l’église Saint-Étienne, édifice gothique remanié dans le style baroque par Carlo Antonio Carlone en 1695–1696. Son chemin de croix comprend quatorze tableaux de Martin Johann Schmidt, dit le Kremser Schmidt. Vestiges romains, vignobles de la Wachau et pont métallique de 1895 donnent son caractère à cette ville du Danube.",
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
    "title": "Mautern an der Donau – il forte romano di Favianis e il limes danubiano | Europe Explorer",
    "description": "Scopri Mautern an der Donau, con il forte romano di Favianis, le torri tardoantiche e la chiesa barocca di Santo Stefano.",
    "kicker": "Favianis romana e le mura conservate della frontiera danubiana",
    "lead": "Mautern conserva i resti del forte romano di Favianis, torri difensive tardoantiche e la chiesa barocca di Santo Stefano.",
    "support": "Esplora sulla mappa Europe Explorer le mura romane, il centro storico e il ponte sul Danubio.",
    "cta": "Esplora Mautern sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Il muro occidentale del forte conserva una torre a ferro di cavallo e i resti di una torre a ventaglio.",
    "imageAlt": "Muro occidentale del forte romano di Favianis con la torre tardoantica a ferro di cavallo a Mautern",
    "back": "Torna in Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "storyTitle": "Il forte romano di Favianis alle porte della Wachau",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto destinazioni più vicine in linea d’aria, senza considerare i confini regionali o nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Mautern",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine dedicate ai monumenti di Mautern sono in preparazione.",
    "story": "Mautern sorge sulla riva destra del Danubio, di fronte allo storico quartiere di Stein. Nel I secolo i Romani fondarono qui il campo militare di Favianis, presidio importante della frontiera imperiale. Parti delle difese tardoantiche sono ancora visibili: il muro occidentale conserva una torre a ferro di cavallo e i resti di una torre a ventaglio. Dal 2021 Favianis fa parte del Patrimonio Mondiale UNESCO del limes danubiano. Sopra il centro storico si innalza la chiesa di Santo Stefano, edificio gotico trasformato in stile barocco da Carlo Antonio Carlone nel 1695–1696. Le quattordici stazioni della Via Crucis furono dipinte da Martin Johann Schmidt, detto Kremser Schmidt. Resti romani, vigneti della Wachau e il ponte metallico del 1895 definiscono la cittadina.",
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
    "title": "Mautern an der Donau – Romeins fort Favianis en de Donaulimes | Europe Explorer",
    "description": "Ontdek Mautern an der Donau met het Romeinse fort Favianis, bewaard gebleven laat-Romeinse torens en de barokke Sint-Stefanuskerk.",
    "kicker": "Romeins Favianis en bewaard gebleven vestingmuren aan de Donau",
    "lead": "Mautern bewaart resten van het Romeinse fort Favianis, laat-Romeinse verdedigingstorens en de barokke parochiekerk van Sint-Stefanus.",
    "support": "Verken de Romeinse muren, het historische centrum en de Donaubrug op de Europe Explorer-kaart.",
    "cta": "Ontdek Mautern op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "De westelijke fortmuur heeft nog een hoefijzertoren en resten van een waaiertoren.",
    "imageAlt": "Westelijke muur van het Romeinse fort Favianis met de laat-Romeinse hoefijzertoren in Mautern",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Het Romeinse fort Favianis aan de poort van de Wachau",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht andere dichtstbijzijnde bestemmingen in vogelvlucht, ongeacht landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Mautern",
    "landmarksIntro": "Speciale gidsen voor de belangrijkste plekken worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Speciale pagina’s over de bezienswaardigheden van Mautern worden voorbereid.",
    "story": "Mautern ligt op de rechteroever van de Donau, tegenover het historische Stein. In de eerste eeuw bouwden de Romeinen hier het militaire fort Favianis, een belangrijke post aan de rijksgrens. Delen van de laat-Romeinse verdedigingswerken zijn nog zichtbaar: de westelijke muur heeft een hoefijzertoren en resten van een waaiertoren. Sinds 2021 behoort Favianis tot het UNESCO-werelderfgoed Donaulimes. Boven het historische centrum staat de gotische parochiekerk van Sint-Stefanus, die Carlo Antonio Carlone in 1695–1696 in barokstijl liet aanpassen. De veertien kruiswegschilderijen zijn van Martin Johann Schmidt, bekend als de Kremser Schmidt. Romeinse resten, wijngaarden van de Wachau en de stalen brug uit 1895 geven het stadje zijn eigen karakter.",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Mautern an der Donau</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Mautern an der Donau', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Mautern an der Donau', item: canonical }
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
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:width" content="4961"><meta property="og:image:height" content="3306"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Mautern an der Donau</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4961" height="3306" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
