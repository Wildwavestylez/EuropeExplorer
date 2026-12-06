import regionRegistry from '../../../../data/geography/regions.json'
import destinationRegistry from '../../../../data/geography/registry.json'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/south-moravia'
const NAME = 'Jižní Morava'
const CENTER = { lat: 48.95, lon: 16.9, zoom: 8 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Jižní Morava – historická města, vinice a krajina Pálavy | Europe Explorer",
    "description": "Objevte Jižní Moravu: Brno, Znojmo, Mikulov, Lednicko-valtický areál, Pálavu, Slovácko a města jižní Moravy.",
    "eyebrow": "ČESKO · JIŽNÍ MORAVA",
    "kicker": "Města, víno, památky a slunce na jihu Moravy",
    "hook": "Jižní Morava je krajem otevřených obzorů, historických měst a krajiny, kterou po staletí utvářely řeky, vinohrady i lidská představivost. Brno přináší živou městskou energii a výraznou architekturu, Znojmo zve do středověkých uliček nad údolím Dyje a Mikulov vyrůstá pod vápencovými kopci Pálavy. Na jihu se rozprostírá Lednicko-valtický areál s romantickými stavbami a komponovanou krajinou, zatímco Slovácko si uchovává folklor, řemesla a vinařské tradice.",
    "support": "Jižní Morava je zde chápána jako širší turisticko-geografická oblast, nikoli jako přesně vymezená správní jednotka. Rozcestník představuje města a místa, která společně vytvářejí její rozmanitý charakter.",
    "cta": "Prozkoumat Jižní Moravu na mapě",
    "heading": "Města a místa, která stojí za objevování",
    "intro": "Od velkoměstského Brna přes historická centra Znojma a Mikulova až po vinařská městečka a zámeckou krajinu na jihu. Výběr zachycuje různé tváře jižní Moravy.",
    "back": "Zpět na Českou republiku",
    "tag": "REGIONÁLNÍ PRŮVODCE",
    "note": "Samostatné průvodce jednotlivých měst a míst budeme postupně propojovat podle jejich skutečné dostupnosti v Europe Exploreru.",
    "names": [
      "Brno",
      "Znojmo",
      "Mikulov",
      "Břeclav",
      "Hodonín",
      "Vyškov",
      "Blansko",
      "Boskovice",
      "Kyjov",
      "Strážnice",
      "Slavkov u Brna",
      "Moravský Krumlov",
      "Lednice",
      "Valtice"
    ],
    "descs": [
      "Metropole Moravy, hrad Špilberk, katedrála Petrov a výrazná moderní architektura.",
      "Historické město nad údolím Dyje, rotunda sv. Kateřiny a tradice vinařství.",
      "Zámecké město pod Pálavou s židovskou čtvrtí a výhledy z Kozího hrádku.",
      "Jižní brána Moravy u soutoku Dyje a Moravy, s historií železnice a lužní krajinou.",
      "Město na řece Moravě, folklorní tradice a brána do jihovýchodního Slovácka.",
      "Historické město s renesanční radnicí a blízkostí Drahanské vrchoviny.",
      "Brána do Moravského krasu, odkud se vyráží k propasti Macocha a jeskyním.",
      "Město s hradem, židovskou čtvrtí a příběhem významného šlechtického rodu.",
      "Slovácké město obklopené vinohrady, známé folklorem a lidovou architekturou.",
      "Živé centrum slováckých tradic, skanzenu, krojů a folklorních slavností.",
      "Město spojené s bitvou tří císařů a napoleonskou historií roku 1805.",
      "Město s monumentálním zámkem a Slovanskou epopejí Alfonse Muchy.",
      "Zámek, skleníky a park v srdci Lednicko-valtického areálu UNESCO.",
      "Historické vinařské město se zámkem a krajinou Lednicko-valtického areálu."
    ]
  },
  "de": {
    "locale": "de_DE",
    "title": "Südmähren – historische Städte, Weinberge und die Landschaft von Pálava | Europe Explorer",
    "description": "Entdecken Sie Südmähren mit Brünn, Znaim, Mikulov, dem Areal Lednice-Valtice, Pálava und den Städten der mährischen Weinregion.",
    "eyebrow": "TSCHECHIEN · SÜDMÄHREN",
    "kicker": "Städte, Wein, Kulturerbe und südliches Licht",
    "hook": "Südmähren ist eine Landschaft weiter Horizonte, historischer Städte und von Flüssen, Weinbergen und menschlicher Gestaltung geprägter Kulturräume. Brünn verbindet urbanes Leben mit markanter Architektur, Znaim lädt in mittelalterliche Gassen über dem Thayatal ein, und Mikulov liegt am Fuß der Kalkhügel von Pálava. Im Süden entfaltet sich die Kulturlandschaft Lednice-Valtice mit Schlössern und romantischen Bauwerken; in der Mährischen Slowakei leben Folklore, Handwerk und Weintraditionen weiter.",
    "support": "Südmähren wird hier als größere touristisch-geografische Region verstanden, nicht als exakt abgegrenzte Verwaltungseinheit. Dieser Wegweiser stellt Städte und Orte vor, die gemeinsam den vielfältigen Charakter der Region prägen.",
    "cta": "Südmähren auf der Karte entdecken",
    "heading": "Städte und Orte zum Entdecken",
    "intro": "Vom lebendigen Brünn über die historischen Zentren von Znaim und Mikulov bis zu Weinorten und Schlosslandschaften im Süden.",
    "back": "Zurück zu Tschechien",
    "tag": "REGIONALER REISEFÜHRER",
    "note": "Eigenständige Stadt- und Ortsführer werden schrittweise verknüpft, sobald ihre tatsächliche Verfügbarkeit auf Europe Explorer bestätigt ist.",
    "names": [
      "Brno",
      "Znojmo",
      "Mikulov",
      "Břeclav",
      "Hodonín",
      "Vyškov",
      "Blansko",
      "Boskovice",
      "Kyjov",
      "Strážnice",
      "Slavkov u Brna",
      "Moravský Krumlov",
      "Lednice",
      "Valtice"
    ],
    "descs": [
      "Mährische Metropole mit Burg Špilberk, Kathedrale Petrov und markanter moderner Architektur.",
      "Historische Stadt über dem Thayatal mit der Rotunde der heiligen Katharina und Weintradition.",
      "Schlossstadt am Fuß der Pálava-Hügel mit jüdischem Viertel und Aussicht vom Kozí hrádek.",
      "Südliches Tor Mährens am Zusammenfluss von Thaya und March, nahe Auenlandschaften.",
      "Stadt an der March mit Folkloretraditionen und Zugang zur südöstlichen Mährischen Slowakei.",
      "Historische Stadt mit Renaissance-Rathaus am Rand des Drahaner Berglands.",
      "Tor zum Mährischen Karst mit der Schlucht Macocha und eindrucksvollen Höhlen.",
      "Stadt mit Burg, jüdischem Viertel und Geschichte eines bedeutenden Adelsgeschlechts.",
      "Weinstadt der Mährischen Slowakei, bekannt für Folklore und Volksarchitektur.",
      "Zentrum der slowakischen Traditionen mit Freilichtmuseum, Trachten und Festen.",
      "Mit der Schlacht der drei Kaiser und der napoleonischen Geschichte von 1805 verbunden.",
      "Stadt mit monumentalem Schloss und Alfons Muchas Slawischem Epos.",
      "Schloss, Gewächshaus und Park im UNESCO-Kulturlandschaftsgebiet Lednice-Valtice.",
      "Historische Weinstadt mit Schloss in der Kulturlandschaft Lednice-Valtice."
    ]
  },
  "en": {
    "locale": "en_US",
    "title": "South Moravia – historic towns, vineyards and the Pálava landscape | Europe Explorer",
    "description": "Explore South Moravia through Brno, Znojmo, Mikulov, the Lednice–Valtice Cultural Landscape, Pálava and the towns of the Moravian wine country.",
    "eyebrow": "CZECHIA · SOUTH MORAVIA",
    "kicker": "Towns, wine, heritage and the southern light",
    "hook": "South Moravia is a region of open horizons, historic towns and landscapes shaped over centuries by rivers, vineyards and human imagination. Brno brings urban energy and striking architecture; Znojmo draws visitors into medieval lanes above the Dyje valley, while Mikulov sits beneath the limestone hills of Pálava. To the south, the Lednice–Valtice Cultural Landscape unfolds through romantic monuments and designed parkland, while Slovácko preserves its folklore, crafts and wine-making traditions.",
    "support": "South Moravia is presented here as a broad tourism and geographic area, not as a precisely defined administrative unit. This guide introduces the towns and places that together give the region its varied character.",
    "cta": "Explore South Moravia on the map",
    "heading": "Towns and places to discover",
    "intro": "From the lively city of Brno and the historic centres of Znojmo and Mikulov to wine towns and château landscapes in the south.",
    "back": "Back to Czechia",
    "tag": "REGIONAL GUIDE",
    "note": "Individual town and destination guides will be connected gradually, once their actual availability on Europe Explorer has been confirmed.",
    "names": [
      "Brno",
      "Znojmo",
      "Mikulov",
      "Břeclav",
      "Hodonín",
      "Vyškov",
      "Blansko",
      "Boskovice",
      "Kyjov",
      "Strážnice",
      "Slavkov u Brna",
      "Moravský Krumlov",
      "Lednice",
      "Valtice"
    ],
    "descs": [
      "Moravia’s capital, with Špilberk Castle, the Petrov Cathedral and distinctive modern architecture.",
      "Historic town above the Dyje valley, home to St Catherine’s Rotunda and a long wine-making tradition.",
      "A château town beneath the Pálava hills, with a historic Jewish quarter and views from Kozí hrádek.",
      "Moravia’s southern gateway near the confluence of the Dyje and Morava rivers and the floodplain forests.",
      "A town on the Morava River, known for folklore traditions and its links to southeastern Slovácko.",
      "Historic town with a Renaissance town hall near the Drahany Highlands.",
      "Gateway to the Moravian Karst, the Macocha Abyss and remarkable cave systems.",
      "Town with a castle, a Jewish quarter and the legacy of a prominent noble family.",
      "Slovácko town surrounded by vineyards and known for folklore and traditional architecture.",
      "A centre of Slovácko traditions, open-air heritage, folk costumes and festivals.",
      "Associated with the Battle of the Three Emperors and the Napoleonic events of 1805.",
      "Town with a monumental château and Alfons Mucha’s Slav Epic.",
      "Château, glasshouse and park at the heart of the UNESCO Lednice–Valtice landscape.",
      "Historic wine town with a château in the Lednice–Valtice cultural landscape."
    ]
  },
  "es": {
    "locale": "es_ES",
    "title": "Moravia del Sur – ciudades históricas, viñedos y el paisaje de Pálava | Europe Explorer",
    "description": "Descubre Moravia del Sur: Brno, Znojmo, Mikulov, el paisaje cultural de Lednice-Valtice, Pálava y las ciudades vinícolas moravas.",
    "eyebrow": "CHEQUIA · MORAVIA DEL SUR",
    "kicker": "Ciudades, vino, patrimonio y luz del sur",
    "hook": "Moravia del Sur es una tierra de horizontes abiertos, ciudades históricas y paisajes modelados durante siglos por ríos, viñedos y la imaginación humana. Brno combina energía urbana y arquitectura singular; Znojmo invita a recorrer sus callejuelas medievales sobre el valle del Dyje, y Mikulov se extiende bajo las colinas calizas de Pálava. Al sur aparece el paisaje cultural de Lednice-Valtice, con palacios y construcciones románticas, mientras Slovácko conserva su folclore, artesanía y tradiciones vinícolas.",
    "support": "Aquí Moravia del Sur se presenta como una amplia región turística y geográfica, no como una unidad administrativa delimitada con precisión. Esta guía reúne ciudades y lugares que expresan su diversidad.",
    "cta": "Explorar Moravia del Sur en el mapa",
    "heading": "Ciudades y lugares por descubrir",
    "intro": "Desde la animada Brno y los centros históricos de Znojmo y Mikulov hasta pueblos vinícolas y paisajes de palacios en el sur.",
    "back": "Volver a Chequia",
    "tag": "GUÍA REGIONAL",
    "note": "Las guías individuales de ciudades y lugares se enlazarán gradualmente cuando se confirme su disponibilidad real en Europe Explorer.",
    "names": [
      "Brno",
      "Znojmo",
      "Mikulov",
      "Břeclav",
      "Hodonín",
      "Vyškov",
      "Blansko",
      "Boskovice",
      "Kyjov",
      "Strážnice",
      "Slavkov u Brna",
      "Moravský Krumlov",
      "Lednice",
      "Valtice"
    ],
    "descs": [
      "Capital de Moravia, con el castillo Špilberk, la catedral de Petrov y arquitectura moderna singular.",
      "Ciudad histórica sobre el valle del Dyje, con la rotonda de Santa Catalina y tradición vinícola.",
      "Ciudad con castillo bajo las colinas de Pálava, barrio judío histórico y vistas desde Kozí hrádek.",
      "Puerta meridional de Moravia, cerca de la confluencia de los ríos Dyje y Morava.",
      "Ciudad junto al río Morava, con tradiciones folclóricas y vínculos con Slovácko.",
      "Ciudad histórica con ayuntamiento renacentista junto a las tierras altas de Drahany.",
      "Puerta al Karst de Moravia, al abismo de Macocha y a sus cuevas.",
      "Ciudad con castillo, barrio judío y legado de una importante familia noble.",
      "Localidad de Slovácko rodeada de viñedos, conocida por su folclore y arquitectura popular.",
      "Centro de las tradiciones de Slovácko, museo al aire libre, trajes y festivales.",
      "Vinculada a la Batalla de los Tres Emperadores y a la historia napoleónica de 1805.",
      "Ciudad con un palacio monumental y la Epopeya eslava de Alfons Mucha.",
      "Palacio, invernadero y parque en el corazón del paisaje UNESCO de Lednice-Valtice.",
      "Ciudad vinícola histórica con palacio en el paisaje cultural de Lednice-Valtice."
    ]
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Moravie du Sud – villes historiques, vignobles et paysages de Pálava | Europe Explorer",
    "description": "Découvrez la Moravie du Sud : Brno, Znojmo, Mikulov, le paysage culturel de Lednice-Valtice, Pálava et les villes viticoles moraves.",
    "eyebrow": "TCHÉQUIE · MORAVIE DU SUD",
    "kicker": "Villes, vin, patrimoine et lumière du sud",
    "hook": "La Moravie du Sud est une région de grands horizons, de villes historiques et de paysages façonnés au fil des siècles par les rivières, les vignobles et l’imagination humaine. Brno mêle énergie urbaine et architecture remarquable ; Znojmo invite à parcourir ses ruelles médiévales au-dessus de la vallée de la Dyje, tandis que Mikulov s’étend au pied des collines calcaires de Pálava. Plus au sud, le paysage culturel de Lednice-Valtice déploie châteaux et constructions romantiques, tandis que Slovácko préserve folklore, artisanat et traditions viticoles.",
    "support": "La Moravie du Sud est présentée ici comme une vaste région touristique et géographique, et non comme une unité administrative aux limites précises. Ce guide rassemble les villes et les lieux qui expriment sa diversité.",
    "cta": "Explorer la Moravie du Sud sur la carte",
    "heading": "Villes et lieux à découvrir",
    "intro": "De Brno, ville animée, aux centres historiques de Znojmo et Mikulov, jusqu’aux villages viticoles et aux paysages de châteaux du sud.",
    "back": "Retour en Tchéquie",
    "tag": "GUIDE RÉGIONAL",
    "note": "Les guides individuels des villes et des lieux seront reliés progressivement, une fois leur disponibilité réelle sur Europe Explorer confirmée.",
    "names": [
      "Brno",
      "Znojmo",
      "Mikulov",
      "Břeclav",
      "Hodonín",
      "Vyškov",
      "Blansko",
      "Boskovice",
      "Kyjov",
      "Strážnice",
      "Slavkov u Brna",
      "Moravský Krumlov",
      "Lednice",
      "Valtice"
    ],
    "descs": [
      "Capitale de la Moravie, avec le château du Špilberk, la cathédrale Petrov et une architecture moderne marquante.",
      "Ville historique au-dessus de la vallée de la Dyje, avec la rotonde Sainte-Catherine et une tradition viticole.",
      "Ville de château au pied des collines de Pálava, avec quartier juif historique et vue depuis Kozí hrádek.",
      "Porte méridionale de la Moravie près du confluent de la Dyje et de la Morava et de leurs forêts alluviales.",
      "Ville sur la Morava, connue pour ses traditions folkloriques et ses liens avec Slovácko.",
      "Ville historique avec hôtel de ville Renaissance près des hautes terres de Drahany.",
      "Porte du karst morave, de l’abîme de Macocha et de remarquables grottes.",
      "Ville avec château, quartier juif et héritage d’une grande famille noble.",
      "Ville de Slovácko entourée de vignobles, connue pour son folklore et son architecture populaire.",
      "Centre des traditions de Slovácko, musée en plein air, costumes et fêtes folkloriques.",
      "Liée à la bataille des Trois Empereurs et à l’histoire napoléonienne de 1805.",
      "Ville avec un château monumental et l’Épopée slave d’Alfons Mucha.",
      "Château, serre et parc au cœur du paysage UNESCO de Lednice-Valtice.",
      "Ville viticole historique avec château dans le paysage culturel de Lednice-Valtice."
    ]
  },
  "it": {
    "locale": "it_IT",
    "title": "Moravia meridionale – città storiche, vigneti e paesaggi di Pálava | Europe Explorer",
    "description": "Scopri la Moravia meridionale: Brno, Znojmo, Mikulov, il paesaggio culturale di Lednice-Valtice, Pálava e le città del vino morave.",
    "eyebrow": "CECHIA · MORAVIA MERIDIONALE",
    "kicker": "Città, vino, patrimonio e luce del sud",
    "hook": "La Moravia meridionale è una terra di orizzonti aperti, città storiche e paesaggi modellati nei secoli da fiumi, vigneti e ingegno umano. Brno unisce energia urbana e architettura distintiva; Znojmo invita a passeggiare tra vicoli medievali sopra la valle della Dyje, mentre Mikulov si distende ai piedi delle colline calcaree di Pálava. A sud si apre il paesaggio culturale di Lednice-Valtice, con castelli e architetture romantiche, mentre Slovácko custodisce folklore, artigianato e tradizioni vinicole.",
    "support": "La Moravia meridionale è presentata qui come un’ampia area turistica e geografica, non come un’unità amministrativa dai confini precisi. Questa guida raccoglie città e luoghi che ne esprimono la varietà.",
    "cta": "Esplora la Moravia meridionale sulla mappa",
    "heading": "Città e luoghi da scoprire",
    "intro": "Dalla vivace Brno ai centri storici di Znojmo e Mikulov, fino ai borghi del vino e ai paesaggi di castelli del sud.",
    "back": "Torna alla Cechia",
    "tag": "GUIDA REGIONALE",
    "note": "Le guide individuali di città e luoghi saranno collegate gradualmente, dopo averne confermato la disponibilità effettiva su Europe Explorer.",
    "names": [
      "Brno",
      "Znojmo",
      "Mikulov",
      "Břeclav",
      "Hodonín",
      "Vyškov",
      "Blansko",
      "Boskovice",
      "Kyjov",
      "Strážnice",
      "Slavkov u Brna",
      "Moravský Krumlov",
      "Lednice",
      "Valtice"
    ],
    "descs": [
      "Capitale della Moravia, con il castello dello Špilberk, la cattedrale di Petrov e architettura moderna distintiva.",
      "Città storica sopra la valle della Dyje, con la rotonda di Santa Caterina e tradizione vinicola.",
      "Città con castello ai piedi delle colline di Pálava, quartiere ebraico storico e vista da Kozí hrádek.",
      "Porta meridionale della Moravia vicino alla confluenza dei fiumi Dyje e Morava e ai boschi golenali.",
      "Città sul fiume Morava, con tradizioni folkloristiche e legami con Slovácko.",
      "Città storica con municipio rinascimentale ai margini degli altopiani di Drahany.",
      "Porta del Carso moravo, dell’abisso di Macocha e di spettacolari grotte.",
      "Città con castello, quartiere ebraico e storia di un’importante famiglia nobiliare.",
      "Città di Slovácko circondata da vigneti, nota per folklore e architettura popolare.",
      "Centro delle tradizioni di Slovácko, museo all’aperto, costumi e feste folkloristiche.",
      "Legata alla Battaglia dei Tre Imperatori e alla storia napoleonica del 1805.",
      "Città con un castello monumentale e l’Epopea slava di Alfons Mucha.",
      "Castello, serra e parco nel cuore del paesaggio UNESCO di Lednice-Valtice.",
      "Storica città del vino con castello nel paesaggio culturale di Lednice-Valtice."
    ]
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Zuid-Moravië – historische steden, wijngaarden en het landschap van Pálava | Europe Explorer",
    "description": "Ontdek Zuid-Moravië: Brno, Znojmo, Mikulov, het cultuurlandschap Lednice-Valtice, Pálava en de wijnsteden van Moravië.",
    "eyebrow": "TSJECHIË · ZUID-MORAVIË",
    "kicker": "Steden, wijn, erfgoed en zuidelijk licht",
    "hook": "Zuid-Moravië is een streek van open horizonten, historische steden en landschappen die eeuwenlang zijn gevormd door rivieren, wijngaarden en menselijke verbeelding. Brno combineert stedelijke energie met opvallende architectuur; Znojmo nodigt uit in middeleeuwse straatjes boven het Dyje-dal en Mikulov ligt aan de voet van de kalkheuvels van Pálava. In het zuiden ontvouwt het cultuurlandschap Lednice-Valtice zich met kastelen en romantische bouwwerken, terwijl Slovácko zijn folklore, ambachten en wijntradities bewaart.",
    "support": "Zuid-Moravië wordt hier opgevat als een brede toeristische en geografische streek, niet als een nauwkeurig afgebakende bestuurlijke eenheid. Deze gids introduceert steden en plaatsen die samen het veelzijdige karakter bepalen.",
    "cta": "Ontdek Zuid-Moravië op de kaart",
    "heading": "Steden en plekken om te ontdekken",
    "intro": "Van het levendige Brno en de historische centra van Znojmo en Mikulov tot wijnstadjes en kasteellandschappen in het zuiden.",
    "back": "Terug naar Tsjechië",
    "tag": "REGIONALE GIDS",
    "note": "Afzonderlijke stads- en bestemmingsgidsen worden geleidelijk gekoppeld zodra hun daadwerkelijke beschikbaarheid op Europe Explorer is bevestigd.",
    "names": [
      "Brno",
      "Znojmo",
      "Mikulov",
      "Břeclav",
      "Hodonín",
      "Vyškov",
      "Blansko",
      "Boskovice",
      "Kyjov",
      "Strážnice",
      "Slavkov u Brna",
      "Moravský Krumlov",
      "Lednice",
      "Valtice"
    ],
    "descs": [
      "Hoofdstad van Moravië, met de burcht Špilberk, de Petrov-kathedraal en opvallende moderne architectuur.",
      "Historische stad boven het Dyje-dal, met de Sint-Catharin Rotonde en een lange wijntraditie.",
      "Kasteelstad aan de voet van Pálava, met een historische Joodse wijk en uitzicht vanaf Kozí hrádek.",
      "Zuidelijke toegangspoort tot Moravië bij de samenvloeiing van de Dyje en Morava en de ooibossen.",
      "Stad aan de Morava, bekend om folkloristische tradities en de verbinding met Slovácko.",
      "Historische stad met renaissance-stadhuis aan de rand van het Drahany-hoogland.",
      "Toegangspoort tot de Moravische Karst, de Macocha-kloof en bijzondere grotten.",
      "Stad met kasteel, Joodse wijk en de geschiedenis van een voorname adellijke familie.",
      "Stad in Slovácko, omringd door wijngaarden en bekend om folklore en volksarchitectuur.",
      "Centrum van Slovácko-tradities, openluchtmuseum, klederdracht en volksfeesten.",
      "Verbonden met de Slag bij Austerlitz en de Napoleontische geschiedenis van 1805.",
      "Stad met een monumentaal kasteel en Alfons Mucha’s Slavische Epos.",
      "Kasteel, oranjerie en park in het hart van het UNESCO-cultuurlandschap Lednice-Valtice.",
      "Historische wijnstad met kasteel in het cultuurlandschap Lednice-Valtice."
    ]
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const region = regionRegistry.regions.find(item => item.id === 'cz-south-moravia')
  if (!region || region.record_status !== 'active' || !['source_implemented', 'published'].includes(region.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const countryName = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }[lang]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristDestination', name: NAME, alternateName: ['South Moravia', 'Südmähren', 'Moravia del Sur', 'Moravie du Sud', 'Moravia meridionale', 'Zuid-Moravië'], containedInPlace: { '@type': 'Country', name: 'Czechia' }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: countryName, item: SITE + '/' + lang + '/places/czechia' },
      { '@type': 'ListItem', position: 2, name: NAME, item: canonical }
    ]}
  ]
  const destinations = region.destination_ids
    .map(id => destinationRegistry.destinations.find(item => item.id === id))
    .filter(item => item && item.route && item.publication_status === 'source_implemented')
  const typeLabels = {
    cs: { city: 'Město', landmark: 'Památka', destination_cluster: 'Turistická oblast', historic_area: 'Historická oblast' },
    de: { city: 'Stadt', landmark: 'Sehenswürdigkeit', destination_cluster: 'Ausflugsregion', historic_area: 'Historisches Gebiet' },
    en: { city: 'Town / city', landmark: 'Landmark', destination_cluster: 'Destination area', historic_area: 'Historic area' },
    es: { city: 'Ciudad', landmark: 'Monumento', destination_cluster: 'Área turística', historic_area: 'Zona histórica' },
    fr: { city: 'Ville', landmark: 'Monument', destination_cluster: 'Région touristique', historic_area: 'Site historique' },
    it: { city: 'Città', landmark: 'Monumento', destination_cluster: 'Area turistica', historic_area: 'Area storica' },
    nl: { city: 'Stad', landmark: 'Bezienswaardigheid', destination_cluster: 'Toeristisch gebied', historic_area: 'Historisch gebied' }
  }
  const cards = destinations.map(place => {
    const name = place.localized_names?.[lang] || place.name
    const type = typeLabels[lang][place.type] || typeLabels[lang].city
    return '<a class="place-card" href="' + escapeHtml('/' + lang + place.route) + '"><span class="place-name">' + escapeHtml(name) + '</span><span class="place-description">' + escapeHtml(type) + ' · ' + escapeHtml(lang === 'cs' ? 'Otevřít průvodce' : lang === 'de' ? 'Reiseführer öffnen' : lang === 'en' ? 'Open guide' : lang === 'es' ? 'Abrir guía' : lang === 'fr' ? 'Ouvrir le guide' : lang === 'it' ? 'Apri la guida' : 'Gids openen') + ' ↗</span></a>'
  }).join('')

  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:500px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#294b4b 0,transparent 42%),linear-gradient(115deg,#142334,#183344 65%,#101c2b)}.copy{max-width:880px;position:relative;z-index:2}.eyebrow,.kicker,.visual-label{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.kicker{margin-top:27px;color:#9aabb7}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:800px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.78;margin:0}.support{max-width:790px;color:#91a4b1;font-size:14px;line-height:1.7;margin:15px 0 0}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#607f70,#294b4b 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid-lines{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font-size:9px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.discovery{padding:52px clamp(24px,10vw,160px) 76px}.discovery h2{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.discovery-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 28px;max-width:820px}.place-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.place-card{display:flex;flex-direction:column;justify-content:space-between;gap:8px;min-height:125px;padding:16px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none;transition:border-color .15s,background .15s,transform .15s}.place-card:hover,.place-card:focus-visible{border-color:#f2a65a;background:#192e42;transform:translateY(-2px)}.place-card:focus-visible{outline:2px solid #f2a65a;outline-offset:3px}.place-name{font:600 15px Manrope,sans-serif;line-height:1.35}.place-description{font-size:12px;line-height:1.65;color:#aab7c0}.note{margin:24px 0 0;color:#8296a4;font-size:12px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.place-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.art{right:-55px;opacity:.26}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.65}.art{right:-155px;top:52%;opacity:.18}.hero-action{margin-top:22px}.cta{width:100%;min-width:0}.discovery{padding:38px 23px 52px}.place-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.place-card{min-height:135px;padding:12px}.place-name{font-size:13px}.place-description{font-size:11px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="eyebrow" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(t.eyebrow.split(' · ')[0])}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(t.eyebrow.split(' · ')[1])}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(NAME)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">48.95° N · 16.90° E</span></div></section>
<section class="discovery" aria-labelledby="discovery-heading"><h2 id="discovery-heading">${escapeHtml(t.heading)}</h2><p class="discovery-intro">${escapeHtml(t.intro)}</p><div class="place-grid">${cards}</div><p class="note">${escapeHtml(t.note)}</p></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
