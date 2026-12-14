import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/poechlarn'
const DESTINATION_ID = 'at-poechlarn'
const CENTER = { lat: '48.2133', lon: '15.2075', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/7/74/P%C3%B6chlarn_an_der_Donau.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:P%C3%B6chlarn_an_der_Donau.jpg',
  author: 'Stadtgemeinde Pöchlarn',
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
    "title": "Pöchlarn – město Nibelungů a rodiště Oskara Kokoschky | Europe Explorer",
    "description": "Objevte Pöchlarn na Dunaji: město spojované s Písní o Nibelunzích, římským Arelape a rodným domem malíře Oskara Kokoschky.",
    "kicker": "Město na Dunaji, kde se potkává legenda s moderním uměním",
    "lead": "Pöchlarn leží na pravém břehu Dunaje v krajině Nibelungengau. Jeho příběh sahá od římského přístavu Arelape přes středověké Bechelaren až k rodnému domu malíře Oskara Kokoschky.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum, dunajské nábřeží i další místa v okolí.",
    "cta": "Prozkoumat Pöchlarn na mapě",
    "storyTitle": "Od římského Arelape k městu Nibelungů",
    "factLabel": "Věděli jste?",
    "fact": "Pöchlarn je tradičně spojováno s Bechelaren, sídlem markraběte Rüdigera v Písni o Nibelunzích.",
    "imageAlt": "Letecký pohled na historické centrum Pöchlarnu s farním kostelem a Dunajem",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na regionální a státní hranice.",
    "landmarksHeading": "Památky a místa Pöchlarnu",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Pöchlarnu zatím připravujeme.",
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
    },
    "story": "Pöchlarn má za sebou mnohem delší minulost, než napovídá jeho poklidná dunajská podoba. Už v římské době tu při ústí Erlaufu stálo opevněné Arelape, které chránilo hranici říše a sloužilo také dunajskému loďstvu. Roku 832 daroval Ludvík Němec zdejší území řezenskému biskupství a jméno Bechlare se v písemných pramenech objevuje roku 1043. Do širšího povědomí vstoupilo město také díky Písni o Nibelunzích: bývá ztotožňováno s Bechelaren, sídlem markraběte Rüdigera. V 16. století přinášel prosperitu obchod se železem z oblasti Erzbergu a také víno z okolního Podunají. Velký požár roku 1766 však zničil značnou část města včetně kostela a zámku. Nový rozvoj přinesla železnice a spojení s údolím Erlaufu. Dnes připomínají vrstevnatou historii farní kostel, Welserturm i renesanční zámek. Pöchlarn je zároveň rodištěm Oskara Kokoschky, jehož někdejší rodný dům dnes slouží umění a výstavám."
  },
  "de": {
    "locale": "de_AT",
    "region": "Niederösterreich",
    "country": "Österreich",
    "title": "Pöchlarn – Nibelungenstadt und Geburtsort Oskar Kokoschkas | Europe Explorer",
    "description": "Entdecken Sie Pöchlarn an der Donau: das sagenumwobene Bechelaren, das römische Arelape und das Geburtshaus des Malers Oskar Kokoschka.",
    "kicker": "Eine Donaustadt zwischen mittelalterlicher Sage und moderner Kunst",
    "lead": "Pöchlarn liegt am rechten Donauufer im Nibelungengau. Seine Geschichte reicht vom römischen Kastell Arelape über das mittelalterliche Bechelaren bis zum Geburtshaus des Malers Oskar Kokoschka.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie die Altstadt, das Donauufer und weitere Orte der Umgebung.",
    "cta": "Pöchlarn auf der Karte entdecken",
    "storyTitle": "Von Arelape zur Stadt der Nibelungensage",
    "factLabel": "Schon gewusst?",
    "fact": "Pöchlarn wird traditionell mit Bechelaren gleichgesetzt, dem Sitz Markgraf Rüdigers im Nibelungenlied.",
    "imageAlt": "Luftaufnahme der historischen Altstadt von Pöchlarn mit Pfarrkirche und Donau",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele in Luftlinie, unabhängig von Regions- und Landesgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Pöchlarn",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigenständige Seiten zu den Sehenswürdigkeiten von Pöchlarn werden vorbereitet.",
    "distance": "ca.",
    "back": "Zurück zu Niederösterreich",
    "tag": "ENTDECKUNGSKARTE",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturgebiet",
      "historic_area": "Historisches Gebiet",
      "museum": "Museum",
      "other": "Entdeckungsort"
    },
    "story": "Pöchlarns Geschichte reicht weit über das beschauliche Bild einer Donaustadt hinaus. In römischer Zeit entstand nahe der Erlaufmündung das Kastell Arelape, das die Grenze des Reiches sicherte und auch als Stützpunkt der Donauflotte diente. Im Jahr 832 schenkte Ludwig der Deutsche das Gebiet dem Bistum Regensburg; der Name Bechlare ist 1043 erstmals urkundlich belegt. Bekannt wurde der Ort auch durch das Nibelungenlied: Pöchlarn wird traditionell mit Bechelaren gleichgesetzt, dem Sitz des Markgrafen Rüdiger. Im 16. Jahrhundert brachte vor allem der Handel mit Eisen vom Erzberg Wohlstand, daneben spielte der Weinbau im Donauraum eine wichtige Rolle. Ein verheerender Stadtbrand zerstörte 1766 große Teile des Ortes, darunter Pfarrkirche und Schloss. Mit der Eisenbahn begann später ein neuer wirtschaftlicher Aufschwung; 1877 wurde die Strecke ins Erlauftal eröffnet. Heute erzählen der Welserturm, die Pfarrkirche und das Renaissanceschloss von den wechselvollen Jahrhunderten. Eine besondere kulturelle Verbindung ist Oskar Kokoschka: Der bedeutende Maler wurde 1886 in Pöchlarn geboren, sein Geburtshaus ist heute ein Ausstellungszentrum."
  },
  "en": {
    "locale": "en_AT",
    "region": "Lower Austria",
    "country": "Austria",
    "title": "Pöchlarn – the Nibelung town and Oskar Kokoschka’s birthplace | Europe Explorer",
    "description": "Discover Pöchlarn on the Danube: the legendary Bechelaren, the Roman settlement of Arelape and the birthplace of artist Oskar Kokoschka.",
    "kicker": "A Danube town where medieval legend meets modern art",
    "lead": "Pöchlarn stands on the Danube’s right bank in the Nibelungengau. Its story runs from the Roman fort of Arelape and medieval Bechelaren to the birthplace of painter Oskar Kokoschka.",
    "support": "Explore Pöchlarn’s historic centre, riverside and nearby places on the Europe Explorer map.",
    "cta": "Explore Pöchlarn on the map",
    "storyTitle": "From Roman Arelape to the Nibelung legend",
    "factLabel": "Did you know?",
    "fact": "Pöchlarn is traditionally identified with Bechelaren, the home of Margrave Rüdiger in the Nibelungenlied.",
    "imageAlt": "Aerial view of Pöchlarn’s historic centre, parish church and the Danube",
    "relatedHeading": "Keep discovering Europe",
    "relatedIntro": "The eight nearest other destinations in a straight line, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Pöchlarn",
    "landmarksIntro": "Dedicated guides to the town’s principal places will be added gradually.",
    "emptyLandmarks": "Standalone pages for Pöchlarn’s landmarks are being prepared.",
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
    },
    "story": "Pöchlarn’s past reaches far beyond the quiet riverside character visible today. In Roman times, the fortified settlement of Arelape stood near the mouth of the Erlauf, guarding the imperial frontier and serving the Danube fleet. In 832, Louis the German granted the surrounding territory to the Bishopric of Regensburg, while the name Bechlare appears in written records in 1043. The town also entered cultural memory through the Nibelungenlied: Pöchlarn is traditionally associated with Bechelaren, the seat of Margrave Rüdiger. Trade brought prosperity in the sixteenth century, especially iron transported from the Erzberg region, alongside wine from the Danube valley. A major fire in 1766 destroyed much of the town, including its parish church and castle. The arrival of the railway later encouraged a new period of growth, with the line into the Erlauf valley opening in 1877. Today, the Welserturm, parish church and Renaissance castle preserve traces of these changing eras. Pöchlarn has another remarkable connection: Oskar Kokoschka, one of the leading artists of the twentieth century, was born here in 1886. His birthplace now houses a cultural and exhibition centre."
  },
  "es": {
    "locale": "es_AT",
    "region": "Baja Austria",
    "country": "Austria",
    "title": "Pöchlarn – la ciudad de los Nibelungos y cuna de Oskar Kokoschka | Europe Explorer",
    "description": "Descubre Pöchlarn, junto al Danubio: la legendaria Bechelaren, el asentamiento romano de Arelape y la casa natal de Oskar Kokoschka.",
    "kicker": "Una ciudad del Danubio entre leyenda medieval y arte moderno",
    "lead": "Pöchlarn se encuentra en la orilla derecha del Danubio, en el Nibelungengau. Su historia une el fuerte romano de Arelape, la medieval Bechelaren y el nacimiento del pintor Oskar Kokoschka.",
    "support": "Explora en el mapa de Europe Explorer el casco histórico, la ribera del Danubio y los lugares cercanos.",
    "cta": "Explorar Pöchlarn en el mapa",
    "storyTitle": "De la Arelape romana a la leyenda de los Nibelungos",
    "factLabel": "¿Sabías que…?",
    "fact": "Pöchlarn se identifica tradicionalmente con Bechelaren, la sede del margrave Rüdiger en el Cantar de los Nibelungos.",
    "imageAlt": "Vista aérea del centro histórico de Pöchlarn, su iglesia parroquial y el Danubio",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta fronteras regionales ni nacionales.",
    "landmarksHeading": "Monumentos y lugares de Pöchlarn",
    "landmarksIntro": "Las guías dedicadas a los principales lugares de la ciudad se incorporarán progresivamente.",
    "emptyLandmarks": "Estamos preparando páginas independientes sobre los monumentos de Pöchlarn.",
    "distance": "aprox.",
    "back": "Volver a Baja Austria",
    "tag": "MAPA DE DESCUBRIMIENTOS",
    "typeLabels": {
      "city": "Ciudad",
      "landmark": "Monumento",
      "region": "Región",
      "natural_place": "Espacio natural",
      "historic_area": "Lugar histórico",
      "museum": "Museo",
      "other": "Lugar por descubrir"
    },
    "story": "El pasado de Pöchlarn es mucho más profundo que la tranquila imagen que ofrece hoy junto al Danubio. En época romana, cerca de la desembocadura del Erlauf se levantó el fuerte de Arelape, destinado a proteger la frontera imperial y apoyar a la flota del río. En el año 832, Luis el Germánico donó el territorio al obispado de Ratisbona; el nombre Bechlare aparece documentado por primera vez en 1043. La ciudad también pasó a la memoria literaria gracias al Cantar de los Nibelungos: tradicionalmente se la relaciona con Bechelaren, residencia del margrave Rüdiger. En el siglo XVI prosperó mediante el comercio de hierro procedente de la región del Erzberg y el vino del valle del Danubio. Un gran incendio destruyó buena parte de la ciudad en 1766, incluida la iglesia parroquial y el castillo. El ferrocarril impulsó después una nueva etapa económica; la línea hacia el valle del Erlauf se inauguró en 1877. Hoy, la torre Welserturm, la iglesia y el castillo renacentista conservan huellas de aquel pasado. Pöchlarn es también la ciudad natal de Oskar Kokoschka, nacido aquí en 1886. Su casa natal alberga actualmente un centro cultural y expositivo."
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Basse-Autriche",
    "country": "Autriche",
    "title": "Pöchlarn – la ville des Nibelungen et le berceau d’Oskar Kokoschka | Europe Explorer",
    "description": "Découvrez Pöchlarn sur le Danube : l’ancienne Arelape romaine, la légendaire Bechelaren et la maison natale du peintre Oskar Kokoschka.",
    "kicker": "Une ville du Danube entre légende médiévale et art moderne",
    "lead": "Pöchlarn se trouve sur la rive droite du Danube, dans le Nibelungengau. Son histoire relie le fort romain d’Arelape, la Bechelaren médiévale et la naissance du peintre Oskar Kokoschka.",
    "support": "Explorez le centre historique, les berges du Danube et les environs sur la carte Europe Explorer.",
    "cta": "Explorer Pöchlarn sur la carte",
    "storyTitle": "De l’Arelape romaine à la légende des Nibelungen",
    "factLabel": "Le saviez-vous ?",
    "fact": "Pöchlarn est traditionnellement identifiée à Bechelaren, résidence du margrave Rüdiger dans la Chanson des Nibelungen.",
    "imageAlt": "Vue aérienne du centre historique de Pöchlarn, de son église paroissiale et du Danube",
    "relatedHeading": "Poursuivez votre découverte de l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Pöchlarn",
    "landmarksIntro": "Des guides consacrés aux principaux lieux de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Des pages indépendantes sur les monuments de Pöchlarn sont en préparation.",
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
    },
    "story": "Le passé de Pöchlarn dépasse largement l’image paisible que la ville offre aujourd’hui au bord du Danube. À l’époque romaine, le fort d’Arelape fut établi près de l’embouchure de l’Erlauf afin de protéger la frontière impériale et de soutenir la flotte du fleuve. En 832, Louis le Germanique donna le territoire à l’évêché de Ratisbonne ; le nom Bechlare apparaît dans les sources écrites en 1043. La ville est également entrée dans la mémoire littéraire grâce à la Chanson des Nibelungen : elle est traditionnellement associée à Bechelaren, résidence du margrave Rüdiger. Au XVIe siècle, le commerce du fer venu de la région de l’Erzberg et celui du vin du Danube apportèrent la prospérité. Un grand incendie détruisit une partie importante de la ville en 1766, notamment l’église paroissiale et le château. Le chemin de fer favorisa ensuite son renouveau ; la ligne vers la vallée de l’Erlauf ouvrit en 1877. Aujourd’hui, la tour Welserturm, l’église et le château Renaissance témoignent de ces siècles mouvementés. Pöchlarn est aussi la ville natale d’Oskar Kokoschka, né ici en 1886 ; sa maison natale accueille désormais un centre culturel et des expositions."
  },
  "it": {
    "locale": "it_AT",
    "region": "Bassa Austria",
    "country": "Austria",
    "title": "Pöchlarn – la città dei Nibelunghi e luogo natale di Oskar Kokoschka | Europe Explorer",
    "description": "Scopri Pöchlarn sul Danubio: l’antica Arelape romana, la leggendaria Bechelaren e la casa natale del pittore Oskar Kokoschka.",
    "kicker": "Una città sul Danubio tra leggenda medievale e arte moderna",
    "lead": "Pöchlarn sorge sulla riva destra del Danubio, nel Nibelungengau. La sua storia unisce il forte romano di Arelape, la medievale Bechelaren e la nascita del pittore Oskar Kokoschka.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, le rive del Danubio e i luoghi vicini.",
    "cta": "Esplora Pöchlarn sulla mappa",
    "storyTitle": "Dall’Arelape romana alla leggenda dei Nibelunghi",
    "factLabel": "Lo sapevi?",
    "fact": "Pöchlarn è tradizionalmente identificata con Bechelaren, sede del margravio Rüdiger nella Canzone dei Nibelunghi.",
    "imageAlt": "Veduta aerea del centro storico di Pöchlarn, della chiesa parrocchiale e del Danubio",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Pöchlarn",
    "landmarksIntro": "Le guide dedicate ai principali luoghi della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Sono in preparazione pagine autonome sui monumenti di Pöchlarn.",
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
    },
    "story": "La storia di Pöchlarn va ben oltre l’immagine tranquilla che la città offre oggi lungo il Danubio. In epoca romana, vicino alla foce dell’Erlauf sorse il forte di Arelape, destinato a difendere il confine dell’Impero e a sostenere la flotta fluviale. Nell’832 Ludovico il Germanico donò il territorio al vescovado di Ratisbona; il nome Bechlare compare per la prima volta nei documenti nel 1043. La città entrò anche nell’immaginario letterario grazie alla Canzone dei Nibelunghi: viene tradizionalmente associata a Bechelaren, sede del margravio Rüdiger. Nel Cinquecento il commercio del ferro proveniente dalla regione dell’Erzberg e quello del vino lungo il Danubio portarono prosperità. Un grande incendio nel 1766 distrusse gran parte dell’abitato, compresi la chiesa parrocchiale e il castello. La ferrovia favorì in seguito una nuova crescita; la linea verso la valle dell’Erlauf fu inaugurata nel 1877. Oggi la torre Welserturm, la chiesa e il castello rinascimentale raccontano queste epoche. Pöchlarn è inoltre la città natale di Oskar Kokoschka, nato qui nel 1886: la sua casa natale ospita oggi un centro culturale e mostre."
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Neder-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Pöchlarn – de Nibelungenstad en geboorteplaats van Oskar Kokoschka | Europe Explorer",
    "description": "Ontdek Pöchlarn aan de Donau: het Romeinse Arelape, het legendarische Bechelaren en het geboortehuis van schilder Oskar Kokoschka.",
    "kicker": "Een Donauplaats waar middeleeuwse legende en moderne kunst samenkomen",
    "lead": "Pöchlarn ligt op de rechteroever van de Donau in het Nibelungengau. De geschiedenis loopt van het Romeinse fort Arelape en het middeleeuwse Bechelaren tot de geboorteplaats van schilder Oskar Kokoschka.",
    "support": "Verken het historische centrum, de Donau-oever en andere plaatsen in de omgeving op de Europe Explorer-kaart.",
    "cta": "Ontdek Pöchlarn op de kaart",
    "storyTitle": "Van Romeins Arelape tot de Nibelungenlegende",
    "factLabel": "Wist je dat?",
    "fact": "Pöchlarn wordt traditioneel vereenzelvigd met Bechelaren, de residentie van markgraaf Rüdiger in het Nibelungenlied.",
    "imageAlt": "Luchtfoto van het historische centrum van Pöchlarn met de parochiekerk en de Donau",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen in vogelvlucht, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Pöchlarn",
    "landmarksIntro": "Gidsen over de belangrijkste plekken van de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Afzonderlijke pagina’s over bezienswaardigheden in Pöchlarn worden voorbereid.",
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
    },
    "story": "De geschiedenis van Pöchlarn reikt veel verder terug dan het rustige beeld dat de stad tegenwoordig aan de Donau biedt. In de Romeinse tijd verrees bij de monding van de Erlauf het versterkte Arelape, dat de rijksgrens bewaakte en ook de Donauvloot ondersteunde. In 832 schonk Lodewijk de Duitser het gebied aan het bisdom Regensburg; de naam Bechlare werd in 1043 voor het eerst schriftelijk vermeld. Ook kreeg de stad een plaats in de literaire herinnering: Pöchlarn wordt traditioneel verbonden met Bechelaren, de woonplaats van markgraaf Rüdiger in het Nibelungenlied. In de zestiende eeuw zorgde vooral de handel in ijzer uit de Erzbergstreek voor welvaart, naast de wijnhandel langs de Donau. Een grote stadsbrand verwoestte in 1766 een belangrijk deel van Pöchlarn, waaronder de parochiekerk en het kasteel. De spoorweg bracht later nieuwe economische impulsen; de lijn naar het Erlauftal werd in 1877 geopend. De Welserturm, de parochiekerk en het renaissancekasteel herinneren aan dat verleden. Pöchlarn is bovendien de geboorteplaats van Oskar Kokoschka, die hier in 1886 werd geboren. Zijn geboortehuis is nu een cultureel centrum met tentoonstellingen."
  }
}
  "cs": {
    "locale": "cs_AT",
    "region": "Dolní Rakousko",
    "country": "Rakousko",
    "title": "Pöchlarn – historické dunajské město a jeho nábřeží | Europe Explorer",
    "description": "Objevte Pöchlarn, středověké mýtní město na Dunaji. Poznejte historický Hauptplatz, renesanční zámek, gotický kostel a říční nábřeží.",
    "kicker": "Středověké obchodní město, které zůstalo blízko Dunaji",
    "lead": "Pöchlarn vyrostlo z obchodu na jedné z nejdůležitějších evropských řek. Historické náměstí, staré měšťanské domy a nábřeží téměř navazující na centrum dodnes připomínají jeho dunajskou minulost.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum, nábřeží i další místa v okolí.",
    "cta": "Prozkoumat Pöchlarn na mapě",
    "storyTitle": "Město, které žilo z Dunaje",
    "factLabel": "Věděli jste?",
    "fact": "Listina z roku 1317 je důležitým dokladem, že Pöchlarn už tehdy mělo městský status.",
    "imageAlt": "Hauptplatz v Pöchlarn s kašnou a sochou Prangermandl",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na regionální a státní hranice.",
    "landmarksHeading": "Památky a místa Pöchlarn",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Pöchlarn zatím připravujeme.",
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
    },
    "story": "Pöchlarn vyrostlo tam, kde se obchodní cesty setkávaly s Dunajem. Ve středověku tu lodě zastavovaly před mělčinami Strudengau a město vybíralo clo. Roku 1274 patřilo mezi hlavní mýtní místa na řece; listina z roku 1317 je už označila za město. Obchodní minulost připomínají domy kolem Hauptplatzu, renesanční zámek a gotický farní kostel dokončený roku 1512 na místě staršího opevnění. V 19. století vedla železnice Westbahn mimo centrum a lodní obchod ztrácel význam. Pöchlarn však mělo vlastní elektrickou tramvaj, která v letech 1907 až 1953 spojovala náměstí s nádražím. Dnešní nábřeží leží těsně u historických ulic a zve k procházce podél řeky. Město tak spojuje stopy někdejší obchodní slávy s klidnou atmosférou dunajského břehu."
  },
  "de": {
    "locale": "de_AT",
    "region": "Niederösterreich",
    "country": "Österreich",
    "title": "Pöchlarn – historische Handelsstadt am Strom | Europe Explorer",
    "description": "Entdecken Sie Pöchlarn: mittelalterliche Mautstadt, Hauptplatz, Renaissance-Schloss, gotische Pfarrkirche und die Uferpromenade.",
    "kicker": "Eine mittelalterliche Handelsstadt in unmittelbarer Nähe zur Donau",
    "lead": "Pöchlarn verdankte seine Bedeutung dem Handel auf einer der großen europäischen Wasserstraßen. Hauptplatz, Bürgerhäuser und die Altstadt nahe am Fluss erzählen bis heute von dieser Vergangenheit.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie die Altstadt, die Donaulände und weitere Orte in der Umgebung.",
    "cta": "Pöchlarn auf der Karte entdecken",
    "storyTitle": "Eine Stadt, deren Geschichte vom Strom geprägt wurde",
    "factLabel": "Schon gewusst?",
    "fact": "Eine Urkunde aus dem Jahr 1317 bezeichnet Pöchlarn ausdrücklich als Stadt.",
    "imageAlt": "Hauptplatz in Pöchlarn mit Brunnen und Prangermandl-Statue",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele in Luftlinie, unabhängig von Regions- und Landesgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Pöchlarn",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigenständige Seiten zu den Sehenswürdigkeiten von Pöchlarn werden vorbereitet.",
    "distance": "ca.",
    "back": "Zurück zu Niederösterreich",
    "tag": "ENTDECKUNGSKARTE",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturgebiet",
      "historic_area": "Historisches Gebiet",
      "museum": "Museum",
      "other": "Entdeckungsort"
    },
    "story": "Pöchlarn entstand dort, wo Handelswege auf die Donau trafen. Im Mittelalter legten Schiffe hier vor den Untiefen des Strudengaus an. 1274 gehörte die Stadt zu den wichtigsten Mautorten an der Donau; 1317 wurde Pöchlarn urkundlich als Stadt bezeichnet. An die Handelszeit erinnern Bürgerhäuser am Hauptplatz, das Renaissance-Schloss und die gotische Pfarrkirche, die 1512 an der Stelle einer älteren Befestigung fertiggestellt wurde. Im 19. Jahrhundert führte die Westbahn am Zentrum vorbei, während die Schifffahrt an Bedeutung verlor. Eine eigene elektrische Straßenbahn verband jedoch von 1907 bis 1953 den Hauptplatz mit dem Bahnhof. Heute reicht die gestaltete Donaulände ungewöhnlich nah an die Altstadt heran. Pöchlarn verbindet so seine Geschichte mit einer ruhigen Landschaft am Strom."
  },
  "en": {
    "locale": "en_AT",
    "region": "Lower Austria",
    "country": "Austria",
    "title": "Pöchlarn – a historic trading town on the Danube | Europe Explorer",
    "description": "Explore Pöchlarn, a medieval Danube toll town with a characterful main square, Renaissance castle, Gothic church and riverside promenade.",
    "kicker": "A medieval trading town that still meets the Danube",
    "lead": "Pöchlarn grew through trade on one of Europe’s great rivers. Its historic square, old burghers’ houses and riverbank close to the town centre still reveal that Danube heritage.",
    "support": "Explore the historic centre, riverside promenade and nearby places on the Europe Explorer map.",
    "cta": "Explore Pöchlarn on the map",
    "storyTitle": "A town shaped by the river",
    "factLabel": "Did you know?",
    "fact": "A charter issued in 1317 is an important record explicitly describing Pöchlarn as a town.",
    "imageAlt": "Hauptplatz in Pöchlarn with its fountain and Prangermandl statue",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Pöchlarn",
    "landmarksIntro": "Dedicated guides to the town’s main landmarks will be added gradually.",
    "emptyLandmarks": "Individual landmark pages for Pöchlarn are being prepared.",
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
    },
    "story": "Pöchlarn grew where trading routes met the Danube. In the Middle Ages, boats stopped here before navigating the shallows of the Strudengau. By 1274 Pöchlarn was among the Danube’s toll stations; a charter of 1317 described it as a town. Its trading past remains visible in the burghers’ houses around the Hauptplatz, the Renaissance castle and the Gothic parish church, completed in 1512 on the site of an earlier stronghold. In the nineteenth century, the Westbahn railway bypassed the centre and river commerce declined. Yet an electric tram linked the main square with the railway station from 1907 to 1953. Today, the landscaped riverbank reaches unusually close to the historic streets. Pöchlarn brings together traces of its commercial past and the unhurried atmosphere of the Danube."
  },
  "es": {
    "locale": "es_AT",
    "region": "Baja Austria",
    "country": "Austria",
    "title": "Pöchlarn – ciudad histórica de comercio junto al Danubio | Europe Explorer",
    "description": "Descubre Pöchlarn, antigua ciudad aduanera del Danubio, con su plaza histórica, castillo renacentista, iglesia gótica y paseo fluvial.",
    "kicker": "Una ciudad medieval de comercio junto al Danubio",
    "lead": "Pöchlarn prosperó gracias al comercio en una de las grandes rutas fluviales de Europa. Su plaza histórica, las casas burguesas y el paseo junto al río conservan esa herencia.",
    "support": "Explora en el mapa de Europe Explorer el casco histórico, la ribera y otros lugares cercanos.",
    "cta": "Explorar Pöchlarn en el mapa",
    "storyTitle": "Una ciudad marcada por el río",
    "factLabel": "¿Sabías que…?",
    "fact": "Un documento de 1317 es una prueba importante de que Pöchlarn ya tenía entonces condición de ciudad.",
    "imageAlt": "Hauptplatz de Pöchlarn con su fuente y la estatua Prangermandl",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Pöchlarn",
    "landmarksIntro": "Iremos incorporando guías propias de los principales lugares de la ciudad.",
    "emptyLandmarks": "Las páginas independientes de los monumentos de Pöchlarn están en preparación.",
    "distance": "aprox.",
    "back": "Volver a Baja Austria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "typeLabels": {
      "city": "Ciudad",
      "landmark": "Monumento",
      "region": "Región",
      "natural_place": "Espacio natural",
      "historic_area": "Zona histórica",
      "museum": "Museo",
      "other": "Lugar por descubrir"
    },
    "story": "Pöchlarn creció donde las rutas comerciales se encontraban con el Danubio. En la Edad Media, los barcos hacían escala aquí antes de atravesar los bajos del Strudengau. En 1274 figuraba entre los puntos aduaneros del río; un documento de 1317 la mencionaba como ciudad. Su pasado comercial se percibe en las casas burguesas de la Hauptplatz, el castillo renacentista y la iglesia parroquial, terminada en 1512 sobre una fortificación. En el siglo XIX, el ferrocarril Westbahn pasó lejos del centro y el tráfico fluvial perdió importancia. Sin embargo, un tranvía eléctrico unió la plaza principal con la estación entre 1907 y 1953. Hoy, el paseo junto al Danubio llega casi hasta las calles históricas. Pöchlarn combina las huellas de su pasado mercantil con una vida junto al agua."
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Basse-Autriche",
    "country": "Autriche",
    "title": "Pöchlarn – ville historique de commerce sur le Danube | Europe Explorer",
    "description": "Découvrez Pöchlarn, ancienne ville de péage du Danube, sa place historique, son château Renaissance, son église gothique et ses quais.",
    "kicker": "Une ville marchande médiévale restée proche du Danube",
    "lead": "Pöchlarn s’est développée grâce au commerce sur l’un des grands fleuves d’Europe. Sa place historique, ses maisons anciennes et ses quais proches du centre témoignent encore de cet héritage.",
    "support": "Explorez le centre historique, les quais et les environs sur la carte Europe Explorer.",
    "cta": "Explorer Pöchlarn sur la carte",
    "storyTitle": "Une ville façonnée par le fleuve",
    "factLabel": "Le saviez-vous ?",
    "fact": "Un acte de 1317 constitue un témoignage important du statut urbain de Pöchlarn à cette époque.",
    "imageAlt": "Hauptplatz de Pöchlarn avec sa fontaine et la statue Prangermandl",
    "relatedHeading": "Poursuivez votre découverte de l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Pöchlarn",
    "landmarksIntro": "Des guides dédiés aux principaux lieux de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments de Pöchlarn sont en préparation.",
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
    },
    "story": "Pöchlarn s’est développée là où les routes commerciales rejoignaient le Danube. Au Moyen Âge, les bateaux y faisaient escale avant les hauts-fonds dangereux du Strudengau. En 1274, Pöchlarn comptait parmi les postes de péage du fleuve ; un acte de 1317 la désignait déjà comme ville. Son passé marchand se lit dans les maisons bourgeoises autour de la Hauptplatz, le château Renaissance et l’église paroissiale gothique, achevée en 1512 sur une ancienne fortification. Au XIXe siècle, le chemin de fer Westbahn contourna le centre et le transport fluvial déclina. Un tramway électrique relia pourtant la place principale à la gare de 1907 à 1953. Aujourd’hui, la promenade du Danube touche presque la vieille ville. Pöchlarn associe mémoire commerciale et douceur des paysages riverains."
  },
  "it": {
    "locale": "it_AT",
    "region": "Bassa Austria",
    "country": "Austria",
    "title": "Pöchlarn – storica città commerciale sul Danubio | Europe Explorer",
    "description": "Scopri Pöchlarn, antica città doganale sul Danubio, con la piazza storica, il castello rinascimentale, la chiesa gotica e il lungofiume.",
    "kicker": "Una città mercantile medievale ancora vicina al Danubio",
    "lead": "Pöchlarn prosperò grazie ai traffici lungo uno dei grandi fiumi d’Europa. La piazza storica, le case dei cittadini e il lungofiume vicino al centro raccontano ancora questa eredità.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, il lungofiume e i luoghi vicini.",
    "cta": "Esplora Pöchlarn sulla mappa",
    "storyTitle": "Una città plasmata dal fiume",
    "factLabel": "Lo sapevi?",
    "fact": "Un documento del 1317 è una testimonianza importante del fatto che Pöchlarn fosse già allora una città.",
    "imageAlt": "Hauptplatz a Pöchlarn con la fontana e la statua Prangermandl",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Pöchlarn",
    "landmarksIntro": "Le guide dedicate ai principali luoghi della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine autonome sui monumenti di Pöchlarn sono in preparazione.",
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
    },
    "story": "Pöchlarn si sviluppò dove le vie commerciali incontravano il Danubio. Nel Medioevo le imbarcazioni sostavano qui prima dei bassifondi dello Strudengau. Nel 1274 era tra i centri doganali del fiume; un documento del 1317 la definiva già città. Il passato mercantile si riconosce nelle case intorno alla Hauptplatz, nel castello rinascimentale e nella chiesa parrocchiale gotica, completata nel 1512 sul sito di una fortificazione precedente. Nell’Ottocento la ferrovia Westbahn passò lontano dal centro e il commercio fluviale perse importanza. Un tram elettrico collegò però la piazza principale alla stazione dal 1907 al 1953. Oggi la passeggiata lungo il Danubio arriva quasi alle vie del centro storico. Pöchlarn unisce memoria commerciale e quiete del paesaggio fluviale."
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Neder-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Pöchlarn – historische handelsstad aan de Donau | Europe Explorer",
    "description": "Ontdek Pöchlarn, een middeleeuwse tolstad aan de Donau met een historisch plein, renaissancekasteel, gotische kerk en promenade langs het water.",
    "kicker": "Een middeleeuwse handelsstad vlak bij de Donau",
    "lead": "Pöchlarn groeide dankzij de handel op een van Europa’s grote rivieren. Het historische plein, de oude burgerhuizen en de kade vlak bij het centrum herinneren aan dat verleden.",
    "support": "Verken de oude binnenstad, de Donaupromenade en andere plaatsen in de omgeving op de Europe Explorer-kaart.",
    "cta": "Ontdek Pöchlarn op de kaart",
    "storyTitle": "Een stad gevormd door de rivier",
    "factLabel": "Wist je dat?",
    "fact": "Een oorkonde uit 1317 is een belangrijk bewijs dat Pöchlarn toen al stadsrechten had.",
    "imageAlt": "Hauptplatz in Pöchlarn met fontein en het Prangermandl-beeld",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen in vogelvlucht, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Pöchlarn",
    "landmarksIntro": "Gidsen over de belangrijkste plekken van de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Afzonderlijke pagina’s over bezienswaardigheden in Pöchlarn worden voorbereid.",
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
    },
    "story": "Pöchlarn groeide waar handelsroutes de Donau bereikten. In de middeleeuwen legden schepen hier aan voordat ze de ondiepten van de Strudengau passeerden. In 1274 gold Pöchlarn als een van de tolplaatsen aan de Donau; een oorkonde uit 1317 noemde de plaats al een stad. Het handelsverleden is zichtbaar in de burgerhuizen rond de Hauptplatz, het renaissancekasteel en de gotische parochiekerk, die in 1512 op de plek van een oudere versterking werd voltooid. In de negentiende eeuw liep de Westbahn buiten het centrum om en verloor de scheepvaart aan belang. Toch verbond een elektrische tram van 1907 tot 1953 het marktplein met het station. Tegenwoordig ligt de wandelpromenade langs de Donau dicht bij de oude stad. Pöchlarn verbindt handelsgeschiedenis met rust aan het water."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Pöchlarn</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Pöchlarn', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Pöchlarn', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Pöchlarn</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1024" height="683" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
