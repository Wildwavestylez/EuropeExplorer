import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/trieben'
const DESTINATION_ID = 'at-trieben'
const CENTER = { lat: '47.48716', lon: '14.47186', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Trieben historic town on the Styrian Iron Road: seven localized SSR variants and map deep link.
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Trieben_-_neue_Pfarrkirche.JPG?width=960",
  "filePage": "https://commons.wikimedia.org/wiki/File:Trieben_-_neue_Pfarrkirche.JPG",
  "author": "Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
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
    "title": "Trieben – historické město v Paltentalu | Europe Explorer",
    "description": "Objevte Trieben ve Štýrsku: starou Andreaskirche, historické Hammerherrnhaus a železářské dědictví Paltentalu.",
    "kicker": "Město v údolí mezi vírou a železem",
    "lead": "Trieben leží v Paltentalu mezi horami Horního Štýrska. Jeho příběh spojuje středověkou církevní tradici, historické hamry a proměnu průmyslového městečka.",
    "support": "Prozkoumejte historické stavby Triebenu a okolní krajinu Paltentalu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Trieben na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Triebenská Andreaskirche je písemně doložena už roku 1160.",
    "imageAlt": "Historic buildings and St Andrew’s church in Trieben, Styria.",
    "back": "Zpět na průvodce Štýrskem",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Od benediktinského dvora k železářskému městečku",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Objevujte další místa v okolí i napříč Evropou.",
    "landmarksHeading": "Památky a místa Triebenu",
    "landmarksIntro": "Samostatné průvodce hlavními památkami města budou přidávány postupně",
    "story": "Trieben se rozvíjel v údolí Paltentalu. Roku 1160 je zde doložena kaple svatého Ondřeje a o jedenáct let později už prameny zmiňují kostel. Místní dvůr i kostel po staletí patřily benediktinskému opatství Admont. Později město utvářelo železářství: hamry a jejich správa zanechaly stopu v podobě Hammerherrnhaus, domu spojeného s vedením historického hamru. Roku 1871 byl provoz přestavěn na závod vyrábějící černý a bílý plech. Dnes Trieben spojuje dědictví staré církevní osady, industriální minulost a horskou krajinu Paltentalu.",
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
    "title": "Trieben – historische Stadt im Paltental | Europe Explorer",
    "description": "Entdecken Sie Trieben in der Steiermark: die alte Andreaskirche, das historische Hammerherrnhaus und die Eisenindustrie des Paltentals.",
    "kicker": "Ein Talort zwischen Glauben und Eisen",
    "lead": "Trieben liegt im Paltental zwischen den Bergen der Obersteiermark. Seine Geschichte verbindet kirchliche Tradition, historische Hammerwerke und den Wandel eines Industriemarktes.",
    "support": "Entdecken Sie Triebens historische Bauwerke und die Landschaft des Paltentals auf der Europe-Explorer-Karte.",
    "cta": "Trieben auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Die Andreaskirche in Trieben ist bereits 1160 urkundlich erwähnt.",
    "imageAlt": "Historic buildings and St Andrew’s church in Trieben, Styria.",
    "back": "Zurück zum Steiermark-Guide",
    "distance": "etwa",
    "tag": "KARTENENTDECKUNG",
    "storyTitle": "Vom klösterlichen Hof zum Eisenhandelsort",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Entdecken Sie weitere Orte in der Umgebung und in Europa.",
    "landmarksHeading": "Sehenswürdigkeiten in Trieben",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Sehenswürdigkeiten des Ortes werden nach und nach ergänzt",
    "story": "Trieben entwickelte sich im Paltental. 1160 wird hier erstmals eine Kapelle des heiligen Andreas erwähnt, elf Jahre später bereits eine Kirche. Kirche und Hof gehörten viele Jahrhunderte zum Benediktinerstift Admont. Später prägte die Eisenverarbeitung den Ort: Hammerwerke und ihre Verwaltung hinterließen das Hammerherrnhaus, einst das Haus des kaufmännischen Leiters des stiftischen Hammerwerks. 1871 wurde der Betrieb in ein Schwarz- und Weißblechwerk umgestaltet. Heute verbindet Trieben das Erbe einer alten kirchlichen Siedlung mit seiner Industriegeschichte und der Berglandschaft des Paltentals.",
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
    "title": "Trieben – historic town in the Paltental valley | Europe Explorer",
    "description": "Discover Trieben in Styria: its old St Andrew’s church, historic Hammerherrnhaus and ironworking heritage in the Paltental valley.",
    "kicker": "A valley town shaped by faith and iron",
    "lead": "Trieben lies in the Paltental valley among the mountains of Upper Styria. Its story brings together church traditions, historic hammer mills and an industrial town’s transformation.",
    "support": "Explore Trieben’s historic buildings and the surrounding Paltental landscape on the Europe Explorer map.",
    "cta": "Explore Trieben on the map",
    "factLabel": "Did you know?",
    "fact": "Trieben’s St Andrew’s chapel was documented as early as 1160.",
    "imageAlt": "Historic buildings and St Andrew’s church in Trieben, Styria.",
    "back": "Back to the Styria guide",
    "distance": "about",
    "tag": "DISCOVERY MAP",
    "storyTitle": "From an abbey estate to an ironworking town",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "Discover more places nearby and across Europe.",
    "landmarksHeading": "Landmarks and places in Trieben",
    "landmarksIntro": "Dedicated guides to the town’s major landmarks will be added over time",
    "story": "Trieben grew in the Paltental valley. A chapel dedicated to St Andrew is recorded here in 1160, and a church is mentioned just eleven years later. For centuries, the church and local estate belonged to Admont Benedictine Abbey. Ironworking later shaped the settlement: its hammer mills left their mark in the Hammerherrnhaus, once home to the commercial manager of the abbey’s hammer works. In 1871 the works were converted into a black- and white-sheet metal factory. Today Trieben brings together the heritage of an old ecclesiastical settlement, its industrial past and the mountain scenery of the Paltental.",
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
    "title": "Trieben – ciudad histórica del valle de Paltental | Europe Explorer",
    "description": "Descubra Trieben, en Estiria: la antigua iglesia de San Andrés, la histórica Hammerherrnhaus y el legado siderúrgico del Paltental.",
    "kicker": "Una localidad de valle entre la fe y el hierro",
    "lead": "Trieben se encuentra en el valle de Paltental, entre las montañas de la Alta Estiria. Su historia reúne tradición religiosa, antiguos martinetes y transformación industrial.",
    "support": "Explore los edificios históricos de Trieben y el paisaje del Paltental en el mapa de Europe Explorer.",
    "cta": "Explorar Trieben en el mapa",
    "factLabel": "¿Sabía que…?",
    "fact": "La capilla de San Andrés de Trieben ya aparece documentada en 1160.",
    "imageAlt": "Historic buildings and St Andrew’s church in Trieben, Styria.",
    "back": "Volver a la guía de Estiria",
    "distance": "aproximadamente",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "De finca monástica a localidad siderúrgica",
    "relatedHeading": "Siga descubriendo Europa",
    "relatedIntro": "Descubra otros lugares cercanos y de toda Europa.",
    "landmarksHeading": "Monumentos y lugares de Trieben",
    "landmarksIntro": "Se añadirán progresivamente guías propias de los principales monumentos del pueblo",
    "story": "Trieben creció en el valle de Paltental. En 1160 se documenta una capilla dedicada a San Andrés y, once años después, ya se menciona una iglesia. Durante siglos, el templo y la finca local pertenecieron a la abadía benedictina de Admont. Más tarde, la industria del hierro marcó el lugar: los martinetes dejaron como recuerdo la Hammerherrnhaus, antigua residencia del responsable comercial de la ferrería monástica. En 1871 la instalación se transformó en una fábrica de chapa negra y blanca. Hoy Trieben combina el legado religioso, su pasado industrial y el paisaje montañoso del Paltental.",
    "typeLabels": {
      "city": "Pueblo",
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
    "title": "Trieben – ville historique de la vallée du Paltental | Europe Explorer",
    "description": "Découvrez Trieben en Styrie : l’ancienne église Saint-André, la Hammerherrnhaus historique et l’héritage sidérurgique du Paltental.",
    "kicker": "Une ville de vallée entre foi et fer",
    "lead": "Trieben se situe dans la vallée du Paltental, au milieu des montagnes de Haute-Styrie. Son histoire mêle tradition religieuse, anciens marteaux hydrauliques et évolution industrielle.",
    "support": "Explorez les bâtiments historiques de Trieben et les paysages du Paltental sur la carte Europe Explorer.",
    "cta": "Explorer Trieben sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "La chapelle Saint-André de Trieben est attestée dès 1160.",
    "imageAlt": "Historic buildings and St Andrew’s church in Trieben, Styria.",
    "back": "Retour au guide de Styrie",
    "distance": "environ",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "D’un domaine monastique à une ville du fer",
    "relatedHeading": "Continuer à découvrir l’Europe",
    "relatedIntro": "Découvrez d’autres lieux des environs et de toute l’Europe.",
    "landmarksHeading": "Monuments et lieux de Trieben",
    "landmarksIntro": "Des guides dédiés aux principaux monuments du bourg seront ajoutés progressivement",
    "story": "Trieben s’est développé dans la vallée du Paltental. Une chapelle dédiée à saint André y est attestée en 1160, puis une église onze ans plus tard. Pendant des siècles, l’église et le domaine dépendirent de l’abbaye bénédictine d’Admont. La métallurgie marqua ensuite la localité : les marteaux hydrauliques ont laissé la Hammerherrnhaus, ancienne demeure du responsable commercial de la forge de l’abbaye. En 1871, le site fut transformé en usine de tôle noire et blanche. Trieben associe aujourd’hui l’héritage religieux, son passé industriel et les paysages du Paltental.",
    "typeLabels": {
      "city": "Bourg",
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
    "title": "Trieben – città storica nella valle del Paltental | Europe Explorer",
    "description": "Scoprite Trieben in Stiria: l’antica chiesa di Sant’Andrea, la storica Hammerherrnhaus e il patrimonio siderurgico del Paltental.",
    "kicker": "Una cittadina di valle tra fede e ferro",
    "lead": "Trieben si trova nella valle del Paltental, tra le montagne dell’Alta Stiria. La sua storia unisce tradizione ecclesiastica, antichi magli e trasformazione industriale.",
    "support": "Esplorate gli edifici storici di Trieben e il paesaggio del Paltental sulla mappa Europe Explorer.",
    "cta": "Esplora Trieben sulla mappa",
    "factLabel": "Lo sapevate?",
    "fact": "La cappella di Sant’Andrea a Trieben è documentata già nel 1160.",
    "imageAlt": "Historic buildings and St Andrew’s church in Trieben, Styria.",
    "back": "Torna alla guida della Stiria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "storyTitle": "Da tenuta abbaziale a centro della lavorazione del ferro",
    "relatedHeading": "Continuate a scoprire l’Europa",
    "relatedIntro": "Scoprite altri luoghi nei dintorni e in tutta Europa.",
    "landmarksHeading": "Monumenti e luoghi di Trieben",
    "landmarksIntro": "Guide dedicate ai principali monumenti del borgo saranno aggiunte gradualmente",
    "story": "Trieben si sviluppò nella valle del Paltental. Nel 1160 è attestata una cappella dedicata a Sant’Andrea e undici anni dopo si parla già di una chiesa. Per secoli la chiesa e la tenuta appartennero all’abbazia benedettina di Admont. In seguito la lavorazione del ferro segnò il paese: i magli lasciarono la Hammerherrnhaus, dimora del responsabile commerciale della ferriera abbaziale. Nel 1871 il complesso fu trasformato in una fabbrica di lamiera nera e bianca. Oggi Trieben unisce il patrimonio religioso, il passato industriale e il paesaggio montano del Paltental.",
    "typeLabels": {
      "city": "Borgo",
      "landmark": "Monumento",
      "region": "Regione",
      "natural_place": "Luogo naturale",
      "historic_area": "Area storica",
      "museum": "Museo",
      "other": "Luogo da scoprire"
    }
  },
import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/trieben'
const DESTINATION_ID = 'at-trieben'
const CENTER = { lat: '47.48716', lon: '14.47186', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Trieben historic town on the Styrian Iron Road: seven localized SSR variants and map deep link.
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Trieben_-_neue_Pfarrkirche.JPG?width=960",
  "filePage": "https://commons.wikimedia.org/wiki/File:Trieben_-_neue_Pfarrkirche.JPG",
  "author": "Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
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
    "title": "Trieben – historické město v Paltentalu | Europe Explorer",
    "description": "Objevte Trieben ve Štýrsku: starou Andreaskirche, historické Hammerherrnhaus a železářské dědictví Paltentalu.",
    "kicker": "Město v údolí mezi vírou a železem",
    "lead": "Trieben leží v Paltentalu mezi horami Horního Štýrska. Jeho příběh spojuje středověkou církevní tradici, historické hamry a proměnu průmyslového městečka.",
    "support": "Prozkoumejte historické stavby Triebenu a okolní krajinu Paltentalu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Trieben na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Triebenská Andreaskirche je písemně doložena už roku 1160.",
    "imageAlt": "Historic buildings and St Andrew’s church in Trieben, Styria.",
    "back": "Zpět na průvodce Štýrskem",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Od benediktinského dvora k železářskému městečku",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Objevujte další místa v okolí i napříč Evropou.",
    "landmarksHeading": "Památky a místa Triebenu",
    "landmarksIntro": "Samostatné průvodce hlavními památkami města budou přidávány postupně",
    "story": "Trieben se rozvíjel v údolí Paltentalu. Roku 1160 je zde doložena kaple svatého Ondřeje a o jedenáct let později už prameny zmiňují kostel. Místní dvůr i kostel po staletí patřily benediktinskému opatství Admont. Později město utvářelo železářství: hamry a jejich správa zanechaly stopu v podobě Hammerherrnhaus, domu spojeného s vedením historického hamru. Roku 1871 byl provoz přestavěn na závod vyrábějící černý a bílý plech. Dnes Trieben spojuje dědictví staré církevní osady, industriální minulost a horskou krajinu Paltentalu.",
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
    "title": "Trieben – historische Stadt im Paltental | Europe Explorer",
    "description": "Entdecken Sie Trieben in der Steiermark: die alte Andreaskirche, das historische Hammerherrnhaus und die Eisenindustrie des Paltentals.",
    "kicker": "Ein Talort zwischen Glauben und Eisen",
    "lead": "Trieben liegt im Paltental zwischen den Bergen der Obersteiermark. Seine Geschichte verbindet kirchliche Tradition, historische Hammerwerke und den Wandel eines Industriemarktes.",
    "support": "Entdecken Sie Triebens historische Bauwerke und die Landschaft des Paltentals auf der Europe-Explorer-Karte.",
    "cta": "Trieben auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Die Andreaskirche in Trieben ist bereits 1160 urkundlich erwähnt.",
    "imageAlt": "Historic buildings and St Andrew’s church in Trieben, Styria.",
    "back": "Zurück zum Steiermark-Guide",
    "distance": "etwa",
    "tag": "KARTENENTDECKUNG",
    "storyTitle": "Vom klösterlichen Hof zum Eisenhandelsort",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Entdecken Sie weitere Orte in der Umgebung und in Europa.",
    "landmarksHeading": "Sehenswürdigkeiten in Trieben",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Sehenswürdigkeiten des Ortes werden nach und nach ergänzt",
    "story": "Trieben entwickelte sich im Paltental. 1160 wird hier erstmals eine Kapelle des heiligen Andreas erwähnt, elf Jahre später bereits eine Kirche. Kirche und Hof gehörten viele Jahrhunderte zum Benediktinerstift Admont. Später prägte die Eisenverarbeitung den Ort: Hammerwerke und ihre Verwaltung hinterließen das Hammerherrnhaus, einst das Haus des kaufmännischen Leiters des stiftischen Hammerwerks. 1871 wurde der Betrieb in ein Schwarz- und Weißblechwerk umgestaltet. Heute verbindet Trieben das Erbe einer alten kirchlichen Siedlung mit seiner Industriegeschichte und der Berglandschaft des Paltentals.",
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
    "title": "Trieben – historic town in the Paltental valley | Europe Explorer",
    "description": "Discover Trieben in Styria: its old St Andrew’s church, historic Hammerherrnhaus and ironworking heritage in the Paltental valley.",
    "kicker": "A valley town shaped by faith and iron",
    "lead": "Trieben lies in the Paltental valley among the mountains of Upper Styria. Its story brings together church traditions, historic hammer mills and an industrial town’s transformation.",
    "support": "Explore Trieben’s historic buildings and the surrounding Paltental landscape on the Europe Explorer map.",
    "cta": "Explore Trieben on the map",
    "factLabel": "Did you know?",
    "fact": "Trieben’s St Andrew’s chapel was documented as early as 1160.",
    "imageAlt": "Historic buildings and St Andrew’s church in Trieben, Styria.",
    "back": "Back to the Styria guide",
    "distance": "about",
    "tag": "DISCOVERY MAP",
    "storyTitle": "From an abbey estate to an ironworking town",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "Discover more places nearby and across Europe.",
    "landmarksHeading": "Landmarks and places in Trieben",
    "landmarksIntro": "Dedicated guides to the town’s major landmarks will be added over time",
    "story": "Trieben grew in the Paltental valley. A chapel dedicated to St Andrew is recorded here in 1160, and a church is mentioned just eleven years later. For centuries, the church and local estate belonged to Admont Benedictine Abbey. Ironworking later shaped the settlement: its hammer mills left their mark in the Hammerherrnhaus, once home to the commercial manager of the abbey’s hammer works. In 1871 the works were converted into a black- and white-sheet metal factory. Today Trieben brings together the heritage of an old ecclesiastical settlement, its industrial past and the mountain scenery of the Paltental.",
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
    "title": "Trieben – ciudad histórica del valle de Paltental | Europe Explorer",
    "description": "Descubra Trieben, en Estiria: la antigua iglesia de San Andrés, la histórica Hammerherrnhaus y el legado siderúrgico del Paltental.",
    "kicker": "Una localidad de valle entre la fe y el hierro",
    "lead": "Trieben se encuentra en el valle de Paltental, entre las montañas de la Alta Estiria. Su historia reúne tradición religiosa, antiguos martinetes y transformación industrial.",
    "support": "Explore los edificios históricos de Trieben y el paisaje del Paltental en el mapa de Europe Explorer.",
    "cta": "Explorar Trieben en el mapa",
    "factLabel": "¿Sabía que…?",
    "fact": "La capilla de San Andrés de Trieben ya aparece documentada en 1160.",
    "imageAlt": "Historic buildings and St Andrew’s church in Trieben, Styria.",
    "back": "Volver a la guía de Estiria",
    "distance": "aproximadamente",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "De finca monástica a localidad siderúrgica",
    "relatedHeading": "Siga descubriendo Europa",
    "relatedIntro": "Descubra otros lugares cercanos y de toda Europa.",
    "landmarksHeading": "Monumentos y lugares de Trieben",
    "landmarksIntro": "Se añadirán progresivamente guías propias de los principales monumentos del pueblo",
    "story": "Trieben creció en el valle de Paltental. En 1160 se documenta una capilla dedicada a San Andrés y, once años después, ya se menciona una iglesia. Durante siglos, el templo y la finca local pertenecieron a la abadía benedictina de Admont. Más tarde, la industria del hierro marcó el lugar: los martinetes dejaron como recuerdo la Hammerherrnhaus, antigua residencia del responsable comercial de la ferrería monástica. En 1871 la instalación se transformó en una fábrica de chapa negra y blanca. Hoy Trieben combina el legado religioso, su pasado industrial y el paisaje montañoso del Paltental.",
    "typeLabels": {
      "city": "Pueblo",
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
    "title": "Trieben – ville historique de la vallée du Paltental | Europe Explorer",
    "description": "Découvrez Trieben en Styrie : l’ancienne église Saint-André, la Hammerherrnhaus historique et l’héritage sidérurgique du Paltental.",
    "kicker": "Une ville de vallée entre foi et fer",
    "lead": "Trieben se situe dans la vallée du Paltental, au milieu des montagnes de Haute-Styrie. Son histoire mêle tradition religieuse, anciens marteaux hydrauliques et évolution industrielle.",
    "support": "Explorez les bâtiments historiques de Trieben et les paysages du Paltental sur la carte Europe Explorer.",
    "cta": "Explorer Trieben sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "La chapelle Saint-André de Trieben est attestée dès 1160.",
    "imageAlt": "Historic buildings and St Andrew’s church in Trieben, Styria.",
    "back": "Retour au guide de Styrie",
    "distance": "environ",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "D’un domaine monastique à une ville du fer",
    "relatedHeading": "Continuer à découvrir l’Europe",
    "relatedIntro": "Découvrez d’autres lieux des environs et de toute l’Europe.",
    "landmarksHeading": "Monuments et lieux de Trieben",
    "landmarksIntro": "Des guides dédiés aux principaux monuments du bourg seront ajoutés progressivement",
    "story": "Trieben s’est développé dans la vallée du Paltental. Une chapelle dédiée à saint André y est attestée en 1160, puis une église onze ans plus tard. Pendant des siècles, l’église et le domaine dépendirent de l’abbaye bénédictine d’Admont. La métallurgie marqua ensuite la localité : les marteaux hydrauliques ont laissé la Hammerherrnhaus, ancienne demeure du responsable commercial de la forge de l’abbaye. En 1871, le site fut transformé en usine de tôle noire et blanche. Trieben associe aujourd’hui l’héritage religieux, son passé industriel et les paysages du Paltental.",
    "typeLabels": {
      "city": "Bourg",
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
    "title": "Trieben – città storica nella valle del Paltental | Europe Explorer",
    "description": "Scoprite Trieben in Stiria: l’antica chiesa di Sant’Andrea, la storica Hammerherrnhaus e il patrimonio siderurgico del Paltental.",
    "kicker": "Una cittadina di valle tra fede e ferro",
    "lead": "Trieben si trova nella valle del Paltental, tra le montagne dell’Alta Stiria. La sua storia unisce tradizione ecclesiastica, antichi magli e trasformazione industriale.",
    "support": "Esplorate gli edifici storici di Trieben e il paesaggio del Paltental sulla mappa Europe Explorer.",
    "cta": "Esplora Trieben sulla mappa",
    "factLabel": "Lo sapevate?",
    "fact": "La cappella di Sant’Andrea a Trieben è documentata già nel 1160.",
    "imageAlt": "Historic buildings and St Andrew’s church in Trieben, Styria.",
    "back": "Torna alla guida della Stiria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "storyTitle": "Da tenuta abbaziale a centro della lavorazione del ferro",
    "relatedHeading": "Continuate a scoprire l’Europa",
    "relatedIntro": "Scoprite altri luoghi nei dintorni e in tutta Europa.",
    "landmarksHeading": "Monumenti e luoghi di Trieben",
    "landmarksIntro": "Guide dedicate ai principali monumenti del borgo saranno aggiunte gradualmente",
    "story": "Trieben si sviluppò nella valle del Paltental. Nel 1160 è attestata una cappella dedicata a Sant’Andrea e undici anni dopo si parla già di una chiesa. Per secoli la chiesa e la tenuta appartennero all’abbazia benedettina di Admont. In seguito la lavorazione del ferro segnò il paese: i magli lasciarono la Hammerherrnhaus, dimora del responsabile commerciale della ferriera abbaziale. Nel 1871 il complesso fu trasformato in una fabbrica di lamiera nera e bianca. Oggi Trieben unisce il patrimonio religioso, il passato industriale e il paesaggio montano del Paltental.",
    "typeLabels": {
      "city": "Borgo",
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
    "title": "Trieben – historisch ijzerdorp en Hammerherrnhaus | Europe Explorer",
    "description": "Ontdek Trieben onder de Styrian Erzberg: de geschiedenis van veertien ijzerhutten en Hammerherrnhaus, een bewaard gebleven houtskoolhoogoven en museum.",
    "kicker": "Een mijnbouwplaats gevormd door eeuwen ijzerproductie",
    "lead": "Trieben ligt onder de Styrian Erzberg, in een landschap waar eeuwenlang ijzerhutten met waterkracht werkten. Hammerherrnhaus bewaart hun techniek en het verhaal van de mensen die ijzer maakten.",
    "support": "Verken Trieben, Hammerherrnhaus en historische plekken langs de Styrian Iron Road op de Europe Explorer-kaart.",
    "cta": "Ontdek Trieben op de kaart",
    "factLabel": "Wist u dat?",
    "fact": "Trieben telde ooit veertien historical hammer mille; Hammerherrnhaus is nu een museum met de historische uitrusting.",
    "imageAlt": "Hammerherrnhaus, de historische houtskoolhoogoven en het museum in Trieben.",
    "back": "Terug naar de Stiermarken-gids",
    "distance": "ongeveer",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "De IJzerroute en een bewaard gebleven historische hoogoven",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "Ontdek meer plaatsen in de omgeving en in heel Europa.",
    "landmarksHeading": "Bezienswaardigheden in Trieben",
    "landmarksIntro": "Eigen gidsen voor de belangrijkste monumenten van het dorp worden geleidelijk toegevoegd",
    "story": "Trieben groeide op de plek waar het erts uit de nabijgelegen Styrian Erzberg tot ijzer werd gesmolten. Langs de Triebener Bach gebruikten de smelterijen waterraderen om blaasbalgen en hamers aan te drijven. In de 15e eeuw verhuisden de bedrijven naar de huidige markt; uiteindelijk bepaalden veertien historical hammer mille het dorpsbeeld en werd Trieben een belangrijk centrum van ijzerproductie. In 1453 kreeg het marktrechten. Aartshertog Johann stimuleerde later de modernisering van de ijzerindustrie en stichtte in 1840 een mijnbouw- en metallurgieschool, waaruit de mijnbouwuniversiteit van Leoben voortkwam. Hammerherrnhaus werd in 1846 herbouwd, in 1911 stilgelegd en in 1959 als museum geopend. De houtskoolhoogoven en bewaarde installaties tonen hoe het ijzer vroeger werd gesmolten.",
    "typeLabels": {
      "city": "Plaats",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Trieben</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Trieben', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.48716, longitude: 14.47186 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Trieben', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Trieben</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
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
