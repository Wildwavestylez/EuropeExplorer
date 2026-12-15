import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/burgenland'
const REGION_ID = 'at-burgenland'
const CENTER = { lat: 47.45, lon: 16.55, zoom: 8 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "name": "Burgenlandsko",
    "title": "Burgenlandsko – Neziderské jezero, panonská krajina a vinařské regiony | Europe Explorer",
    "description": "Objevte Burgenlandsko: Neziderské jezero, stepní krajinu Seewinkel, Eisenstadt, vinařské oblasti středního Burgenlandu i termální jih.",
    "kicker": "Panonská krajina slunce, jezer, vinic a pohraničních příběhů",
    "hook": "Na východním okraji Rakouska se Burgenlandsko otevírá do široké panonské krajiny. Na severu leží Neziderské jezero s rákosinami a stepními mokřady Seewinkelu, středem se táhnou vinice a mírné pahorkatiny a jih přechází do lesnatých kopců, termálních pramenů a klidných údolí. Zemské hlavní město Eisenstadt připomíná kulturní dědictví rodu Esterházy.",
    "scope": "Burgenlandsko je nejvýchodnější rakouskou spolkovou zemí. Rozkládá se na přibližně 3 965 km² a zahrnuje devět politických okresů včetně dvou statutárních měst a 171 obcí. Zemským hlavním městem je Eisenstadt. Turistické členění na severní, střední a jižní Burgenlandsko se liší od správního rozdělení.",
    "cta": "Prozkoumat Burgenlandsko na mapě",
    "areasHeading": "Tři turistické oblasti Burgenlandska",
    "areasIntro": "Oficiální turistické členění vede od břehů Neziderského jezera přes vinařské pahorkatiny až k termálním a lesnatým krajinám jihu.",
    "areas": [
      [
        "Severní Burgenlandsko – Neziderské jezero a Seewinkel",
        "Neziderské jezero a okolní kulturní krajina UNESCO propojují rákosiny, slané mokřady, vinice a otevřené panonské pláně. Národní park Neusiedler See–Seewinkel je známý bohatým ptačím životem; města a vinařské obce jako Rust, Mörbisch či Podersdorf přidávají přístavy, historické uličky a tradici vína."
      ],
      [
        "Střední Burgenlandsko – vinice a mírné pahorkatiny",
        "Střed regionu je krajinou sklepních uliček, sadů, lesů a vinařských svahů. Zvláštní postavení má Blaufränkischland, spojený s červenou odrůdou Blaufränkisch. Menší města, hrady a vesnice ukazují venkovský charakter Burgenlandska mimo jezerní sever."
      ],
      [
        "Jižní Burgenlandsko – termální prameny a klidná krajina",
        "Jih nabízí zvlněnou krajinu, lesy, louky, vinařské oblasti a termální lázně. Okolí Güssingu a Jennersdorfu propojuje hrady a místní tradice s pěší turistikou, cyklostezkami a odpočinkem v termálních areálech."
      ]
    ],
    "mapHeading": "Objevujte Burgenlandsko v mapě",
    "mapText": "Mapa Europe Exploreru nabízí přehled dlouhého území spolkové země od Neziderského jezera na severu po jižní pohraničí. Přibližte si jednotlivé oblasti a navazující města podle toho, zda hledáte přírodu, kulturní dědictví, vinařskou krajinu nebo termální odpočinek.",
    "placesHeading": "Města a místa k objevování",
    "placesIntro": "Samostatné průvodce městy a zajímavostmi Burgenlandska doplňujeme postupně. Zde se zobrazí pouze destinace, které už mají vlastní dokončenou stránku Europe Exploreru.",
    "emptyPlaces": "Průvodce městy Burgenlandska právě připravujeme. Odkazy přibudou po dokončení jednotlivých destinací.",
    "back": "Zpět na průvodce Rakouskem",
    "tag": "REGIONÁLNÍ PRŮVODCE",
    "breadcrumbHome": "Rakousko"
  },
  "de": {
    "locale": "de_AT",
    "name": "Burgenland",
    "title": "Burgenland – Neusiedler See, pannonische Landschaft und Weinregionen | Europe Explorer",
    "description": "Entdecken Sie das Burgenland: den Neusiedler See, die Steppenlandschaft des Seewinkels, Eisenstadt, Weinberge und das Thermenland im Süden.",
    "kicker": "Pannonisches Land zwischen Sonne, Seen, Weingärten und Grenzgeschichte",
    "hook": "Am östlichen Rand Österreichs öffnet sich das Burgenland zur weiten pannonischen Landschaft. Im Norden prägen der Neusiedler See, Schilfgürtel und die Salzlacken des Seewinkels das Bild; in der Mitte wechseln Weingärten und sanfte Hügel, während der Süden von Wäldern, Thermalquellen und stillen Tälern geprägt ist. Die Landeshauptstadt Eisenstadt bewahrt das kulturelle Erbe der Familie Esterházy.",
    "scope": "Das Burgenland ist das östlichste Bundesland Österreichs. Es umfasst rund 3.965 km² und gliedert sich in neun politische Bezirke, darunter zwei Freistädte, sowie 171 Gemeinden. Landeshauptstadt ist Eisenstadt. Die touristische Einteilung in Nord-, Mittel- und Südburgenland ist nicht mit der Verwaltungsstruktur gleichzusetzen.",
    "cta": "Burgenland auf der Karte entdecken",
    "areasHeading": "Die drei Tourismusregionen des Burgenlands",
    "areasIntro": "Die touristische Gliederung führt vom Ufer des Neusiedler Sees über die Weinlandschaften der Mitte bis zu den Thermen- und Waldgebieten im Süden.",
    "areas": [
      [
        "Nordburgenland – Neusiedler See und Seewinkel",
        "Der Neusiedler See und die umliegende UNESCO-Welterbelandschaft verbinden Schilfgürtel, Salzlacken, Weingärten und offene pannonische Ebenen. Der Nationalpark Neusiedler See–Seewinkel ist für seine Vogelwelt bekannt; Orte wie Rust, Mörbisch und Podersdorf ergänzen die Natur mit Häfen, historischen Gassen und Weinkultur."
      ],
      [
        "Mittelburgenland – Weinberge und sanfte Hügel",
        "Die Mitte des Landes ist geprägt von Kellergassen, Obstgärten, Wäldern und Weinbergen. Eine besondere Rolle spielt das Blaufränkischland, das mit der Rotweinsorte Blaufränkisch verbunden ist. Kleine Städte, Burgen und Dörfer zeigen den ländlichen Charakter des Burgenlands abseits des Sees."
      ],
      [
        "Südburgenland – Thermen und stille Landschaften",
        "Der Süden bietet eine sanft hügelige Landschaft mit Wäldern, Wiesen, Weinbau und Thermalquellen. Rund um Güssing und Jennersdorf verbinden sich Burgen und regionale Traditionen mit Wanderwegen, Radrouten und Erholung in Thermen."
      ]
    ],
    "mapHeading": "Das Burgenland auf der Karte entdecken",
    "mapText": "Die Europe-Explorer-Karte zeigt das lang gestreckte Bundesland vom Neusiedler See im Norden bis zum südlichen Grenzgebiet. Erkunden Sie die einzelnen Landschaften und die dazugehörigen Städte – ob Natur, Kulturerbe, Wein oder Thermalurlaub.",
    "placesHeading": "Städte und Orte zum Entdecken",
    "placesIntro": "Eigene Reiseführer für Städte und Sehenswürdigkeiten im Burgenland ergänzen wir nach und nach. Hier erscheinen nur Ziele mit einer bereits veröffentlichten Europe-Explorer-Seite.",
    "emptyPlaces": "Weitere Burgenland-Reiseführer sind in Vorbereitung. Direkte Links folgen mit der Fertigstellung der einzelnen Ziele.",
    "back": "Zurück zum Österreich-Reiseführer",
    "tag": "REGIONALER REISEFÜHRER",
    "breadcrumbHome": "Österreich"
  },
  "en": {
    "locale": "en_AT",
    "name": "Burgenland",
    "title": "Burgenland – Lake Neusiedl, Pannonian landscapes and wine country | Europe Explorer",
    "description": "Explore Burgenland: Lake Neusiedl, the Seewinkel wetlands, Eisenstadt, central wine country and the thermal landscapes of the south.",
    "kicker": "Pannonian landscapes shaped by sunshine, lakes, vineyards and borderland history",
    "hook": "On Austria’s eastern edge, Burgenland opens into a broad Pannonian landscape. In the north, Lake Neusiedl, reed beds and the salt ponds of the Seewinkel define the scenery; the centre rolls through vineyards and gentle hills, while the south is marked by forests, thermal springs and quiet valleys. The state capital, Eisenstadt, preserves the cultural legacy of the Esterházy family.",
    "scope": "Burgenland is Austria’s easternmost federal state. It covers about 3,965 km² and comprises nine political districts, including two statutory towns, and 171 municipalities. Its capital is Eisenstadt. The tourism division into Northern, Central and Southern Burgenland is distinct from the administrative structure.",
    "cta": "Explore Burgenland on the map",
    "areasHeading": "Burgenland’s three tourism regions",
    "areasIntro": "The official tourism regions lead from the shores of Lake Neusiedl through the central wine hills to the thermal and wooded landscapes of the south.",
    "areas": [
      [
        "Northern Burgenland – Lake Neusiedl and Seewinkel",
        "Lake Neusiedl and its UNESCO World Heritage cultural landscape bring together reed beds, salt ponds, vineyards and open Pannonian plains. Neusiedler See–Seewinkel National Park is renowned for its birdlife, while towns such as Rust, Mörbisch and Podersdorf add harbours, historic lanes and wine traditions."
      ],
      [
        "Central Burgenland – vineyards and gentle hills",
        "The centre is a landscape of cellar lanes, orchards, forests and rolling vineyards. The Blaufränkischland is especially associated with the region’s signature red grape, Blaufränkisch. Small towns, castles and villages reveal a rural side of Burgenland beyond the lakeshore."
      ],
      [
        "Southern Burgenland – thermal springs and quiet countryside",
        "The south offers softly rolling hills, forests, meadows, vineyards and thermal springs. Around Güssing and Jennersdorf, castles and local traditions meet walking routes, cycling paths and relaxing thermal resorts."
      ]
    ],
    "mapHeading": "Discover Burgenland on the map",
    "mapText": "The Europe Explorer map gives you an overview of this long, narrow federal state, from Lake Neusiedl in the north to the southern borderlands. Explore its landscapes and towns for nature, cultural heritage, wine or thermal relaxation.",
    "placesHeading": "Towns and places to explore",
    "placesIntro": "We are adding dedicated guides to Burgenland’s towns and sights step by step. Only destinations with their own completed Europe Explorer page will appear here.",
    "emptyPlaces": "More Burgenland guides are being prepared. Direct links will appear as each destination page is completed.",
    "back": "Back to the Austria guide",
    "tag": "REGIONAL GUIDE",
    "breadcrumbHome": "Austria"
  },
  "es": {
    "locale": "es_AT",
    "name": "Burgenland",
    "title": "Burgenland – lago Neusiedl, paisaje panónico y regiones vinícolas | Europe Explorer",
    "description": "Descubre Burgenland: el lago Neusiedl, los humedales de Seewinkel, Eisenstadt, los viñedos del centro y las aguas termales del sur.",
    "kicker": "Paisajes panónicos de sol, lagos, viñedos e historia fronteriza",
    "hook": "En el extremo oriental de Austria, Burgenland se abre a un amplio paisaje panónico. Al norte, el lago Neusiedl, los carrizales y las lagunas salinas de Seewinkel definen el entorno; el centro alterna viñedos y colinas suaves, mientras que el sur está marcado por bosques, aguas termales y valles tranquilos. La capital regional, Eisenstadt, conserva el legado cultural de la familia Esterházy.",
    "scope": "Burgenland es el estado federado más oriental de Austria. Tiene unos 3.965 km² y comprende nueve distritos políticos, incluidas dos ciudades estatutarias, y 171 municipios. Su capital es Eisenstadt. La división turística en Burgenland del Norte, Central y del Sur es distinta de la organización administrativa.",
    "cta": "Explorar Burgenland en el mapa",
    "areasHeading": "Las tres regiones turísticas de Burgenland",
    "areasIntro": "La división turística oficial recorre desde las orillas del lago Neusiedl, pasando por las colinas vinícolas centrales, hasta los paisajes termales y boscosos del sur.",
    "areas": [
      [
        "Burgenland del Norte – lago Neusiedl y Seewinkel",
        "El lago Neusiedl y su paisaje cultural declarado Patrimonio Mundial de la UNESCO reúnen carrizales, lagunas salinas, viñedos y llanuras panónicas abiertas. El parque nacional Neusiedler See–Seewinkel destaca por su avifauna; localidades como Rust, Mörbisch y Podersdorf añaden puertos, calles históricas y tradición vinícola."
      ],
      [
        "Burgenland Central – viñedos y colinas suaves",
        "El centro es un paisaje de callejuelas de bodegas, huertos, bosques y laderas cubiertas de viñedos. Blaufränkischland destaca por su vínculo con la variedad tinta Blaufränkisch. Pequeñas ciudades, castillos y pueblos muestran el carácter rural de Burgenland más allá de la zona lacustre."
      ],
      [
        "Burgenland del Sur – aguas termales y campo tranquilo",
        "El sur ofrece colinas onduladas, bosques, prados, viñedos y manantiales termales. En torno a Güssing y Jennersdorf, los castillos y las tradiciones locales se combinan con rutas de senderismo, ciclismo y descanso en balnearios termales."
      ]
    ],
    "mapHeading": "Descubre Burgenland en el mapa",
    "mapText": "El mapa de Europe Explorer ofrece una visión general de este estado alargado, desde el lago Neusiedl en el norte hasta la frontera meridional. Explora sus paisajes y localidades en busca de naturaleza, patrimonio cultural, vino o descanso termal.",
    "placesHeading": "Ciudades y lugares por descubrir",
    "placesIntro": "Añadimos poco a poco guías propias para las ciudades y los lugares de interés de Burgenland. Aquí solo aparecerán destinos con una página propia ya terminada en Europe Explorer.",
    "emptyPlaces": "Estamos preparando más guías de Burgenland. Los enlaces directos se añadirán cuando se complete cada destino.",
    "back": "Volver a la guía de Austria",
    "tag": "GUÍA REGIONAL",
    "breadcrumbHome": "Austria"
  },
  "fr": {
    "locale": "fr_AT",
    "name": "Burgenland",
    "title": "Burgenland – lac de Neusiedl, paysages pannoniens et vignobles | Europe Explorer",
    "description": "Découvrez le Burgenland : le lac de Neusiedl, les zones humides du Seewinkel, Eisenstadt, les vignobles du centre et les thermes du sud.",
    "kicker": "Paysages de Pannonie entre soleil, lacs, vignobles et histoire frontalière",
    "hook": "À l’extrême est de l’Autriche, le Burgenland s’ouvre sur un vaste paysage pannonien. Au nord, le lac de Neusiedl, les roselières et les mares salées du Seewinkel dessinent le décor ; le centre alterne vignobles et collines douces, tandis que le sud se distingue par ses forêts, ses sources thermales et ses vallées paisibles. Eisenstadt, capitale régionale, conserve l’héritage culturel de la famille Esterházy.",
    "scope": "Le Burgenland est le Land le plus oriental d’Autriche. Il couvre environ 3 965 km² et comprend neuf districts politiques, dont deux villes à statut particulier, ainsi que 171 communes. Sa capitale est Eisenstadt. Le découpage touristique entre nord, centre et sud du Burgenland est distinct de l’organisation administrative.",
    "cta": "Explorer le Burgenland sur la carte",
    "areasHeading": "Les trois régions touristiques du Burgenland",
    "areasIntro": "Le découpage touristique officiel mène des rives du lac de Neusiedl aux collines viticoles du centre, puis aux paysages boisés et thermaux du sud.",
    "areas": [
      [
        "Nord du Burgenland – lac de Neusiedl et Seewinkel",
        "Le lac de Neusiedl et son paysage culturel inscrit au patrimoine mondial de l’UNESCO associent roselières, mares salées, vignobles et vastes plaines pannoniennes. Le parc national Neusiedler See–Seewinkel est réputé pour ses oiseaux ; Rust, Mörbisch et Podersdorf ajoutent ports, ruelles historiques et traditions viticoles."
      ],
      [
        "Centre du Burgenland – vignobles et collines douces",
        "Le centre présente des ruelles de caves, des vergers, des forêts et des coteaux viticoles. Le Blaufränkischland est particulièrement lié au cépage rouge Blaufränkisch. Petites villes, châteaux et villages révèlent le caractère rural du Burgenland au-delà du littoral lacustre."
      ],
      [
        "Sud du Burgenland – sources thermales et campagne paisible",
        "Le sud offre des collines douces, des forêts, des prairies, des vignobles et des sources thermales. Autour de Güssing et de Jennersdorf, châteaux et traditions locales se mêlent aux sentiers de randonnée, aux itinéraires cyclables et aux séjours dans les thermes."
      ]
    ],
    "mapHeading": "Découvrir le Burgenland sur la carte",
    "mapText": "La carte Europe Explorer donne une vue d’ensemble de ce Land tout en longueur, du lac de Neusiedl au nord jusqu’à la frontière méridionale. Explorez ses paysages et ses villes selon vos envies de nature, de patrimoine, de vin ou de détente thermale.",
    "placesHeading": "Villes et lieux à découvrir",
    "placesIntro": "Nous ajoutons progressivement des guides consacrés aux villes et aux sites du Burgenland. Seules les destinations disposant déjà de leur propre page Europe Explorer apparaîtront ici.",
    "emptyPlaces": "D’autres guides du Burgenland sont en préparation. Les liens directs seront ajoutés à mesure que chaque destination sera terminée.",
    "back": "Retour au guide de l’Autriche",
    "tag": "GUIDE RÉGIONAL",
    "breadcrumbHome": "Autriche"
  },
  "it": {
    "locale": "it_AT",
    "name": "Burgenland",
    "title": "Burgenland – lago di Neusiedl, paesaggi pannonici e territori del vino | Europe Explorer",
    "description": "Scopri il Burgenland: il lago di Neusiedl, le zone umide del Seewinkel, Eisenstadt, i vigneti centrali e le terme del sud.",
    "kicker": "Paesaggi pannonici tra sole, laghi, vigneti e storia di confine",
    "hook": "All’estremità orientale dell’Austria, il Burgenland si apre in un ampio paesaggio pannonico. A nord dominano il lago di Neusiedl, i canneti e le saline del Seewinkel; al centro si alternano vigneti e dolci colline, mentre il sud è caratterizzato da boschi, sorgenti termali e valli tranquille. Il capoluogo Eisenstadt custodisce l’eredità culturale della famiglia Esterházy.",
    "scope": "Il Burgenland è il Land più orientale dell’Austria. Si estende per circa 3.965 km² e comprende nove distretti politici, tra cui due città statutarie, e 171 comuni. Il capoluogo è Eisenstadt. La suddivisione turistica in Burgenland settentrionale, centrale e meridionale è distinta dall’organizzazione amministrativa.",
    "cta": "Esplora il Burgenland sulla mappa",
    "areasHeading": "Le tre regioni turistiche del Burgenland",
    "areasIntro": "La suddivisione turistica ufficiale conduce dalle rive del lago di Neusiedl alle colline vitate del centro, fino ai paesaggi termali e boschivi del sud.",
    "areas": [
      [
        "Burgenland settentrionale – lago di Neusiedl e Seewinkel",
        "Il lago di Neusiedl e il paesaggio culturale UNESCO circostante riuniscono canneti, saline, vigneti e vaste pianure pannoniche. Il parco nazionale Neusiedler See–Seewinkel è noto per l’avifauna; località come Rust, Mörbisch e Podersdorf aggiungono porti, vicoli storici e tradizioni vinicole."
      ],
      [
        "Burgenland centrale – vigneti e dolci colline",
        "La parte centrale è un paesaggio di vicoli delle cantine, frutteti, boschi e pendii vitati. Il Blaufränkischland è particolarmente legato al vitigno rosso Blaufränkisch. Piccole città, castelli e villaggi raccontano il volto rurale del Burgenland lontano dalle rive del lago."
      ],
      [
        "Burgenland meridionale – sorgenti termali e campagna tranquilla",
        "Il sud offre colline ondulate, boschi, prati, vigneti e sorgenti termali. Nei dintorni di Güssing e Jennersdorf, castelli e tradizioni locali si uniscono a sentieri escursionistici, percorsi ciclabili e momenti di relax nelle terme."
      ]
    ],
    "mapHeading": "Scopri il Burgenland sulla mappa",
    "mapText": "La mappa di Europe Explorer offre una panoramica di questo Land allungato, dal lago di Neusiedl a nord fino al confine meridionale. Esplora paesaggi e località per trovare natura, patrimonio culturale, vino o relax termale.",
    "placesHeading": "Città e luoghi da scoprire",
    "placesIntro": "Stiamo aggiungendo gradualmente guide dedicate alle città e ai luoghi d’interesse del Burgenland. Qui appariranno soltanto destinazioni con una propria pagina Europe Explorer già completata.",
    "emptyPlaces": "Altre guide del Burgenland sono in preparazione. I collegamenti diretti saranno aggiunti con il completamento delle singole destinazioni.",
    "back": "Torna alla guida dell’Austria",
    "tag": "GUIDA REGIONALE",
    "breadcrumbHome": "Austria"
  },
  "nl": {
    "locale": "nl_AT",
    "name": "Burgenland",
    "title": "Burgenland – Neusiedler Meer, Pannonische landschappen en wijnstreken | Europe Explorer",
    "description": "Ontdek Burgenland: het Neusiedler Meer, de wetlands van Seewinkel, Eisenstadt, de centrale wijnheuvels en de thermen in het zuiden.",
    "kicker": "Pannonische landschappen van zon, meren, wijngaarden en grensgeschiedenis",
    "hook": "Aan de oostrand van Oostenrijk opent Burgenland zich naar het uitgestrekte Pannonische landschap. In het noorden bepalen het Neusiedler Meer, rietvelden en de zoute poelen van Seewinkel het beeld; in het midden golven wijngaarden en zachte heuvels, terwijl het zuiden wordt gekenmerkt door bossen, thermale bronnen en stille dalen. De hoofdstad Eisenstadt bewaart het culturele erfgoed van de familie Esterházy.",
    "scope": "Burgenland is de meest oostelijke deelstaat van Oostenrijk. De deelstaat beslaat ongeveer 3.965 km² en omvat negen politieke districten, waaronder twee steden met een eigen statuut, en 171 gemeenten. De hoofdstad is Eisenstadt. De toeristische indeling in Noord-, Midden- en Zuid-Burgenland verschilt van de bestuurlijke indeling.",
    "cta": "Ontdek Burgenland op de kaart",
    "areasHeading": "De drie toeristische regio’s van Burgenland",
    "areasIntro": "De officiële toeristische indeling loopt van de oevers van het Neusiedler Meer via de wijnheuvels in het midden naar de thermale en bosrijke landschappen in het zuiden.",
    "areas": [
      [
        "Noord-Burgenland – Neusiedler Meer en Seewinkel",
        "Het Neusiedler Meer en het omliggende UNESCO-cultuurlandschap combineren rietvelden, zoute poelen, wijngaarden en open Pannonische vlaktes. Het Nationaal Park Neusiedler See–Seewinkel staat bekend om zijn vogelwereld; plaatsen als Rust, Mörbisch en Podersdorf voegen havens, historische straatjes en wijntradities toe."
      ],
      [
        "Midden-Burgenland – wijngaarden en glooiende heuvels",
        "Het midden bestaat uit oude wijnkelderstraatjes, boomgaarden, bossen en glooiende wijngaarden. Blaufränkischland is nauw verbonden met de rode druif Blaufränkisch. Kleine steden, kastelen en dorpen laten het landelijke karakter van Burgenland buiten de oevers van het meer zien."
      ],
      [
        "Zuid-Burgenland – thermale bronnen en rustig landschap",
        "Het zuiden biedt glooiende heuvels, bossen, weiden, wijngaarden en thermale bronnen. Rond Güssing en Jennersdorf komen kastelen en lokale tradities samen met wandelroutes, fietspaden en ontspanning in thermale baden."
      ]
    ],
    "mapHeading": "Ontdek Burgenland op de kaart",
    "mapText": "De kaart van Europe Explorer geeft een overzicht van deze langgerekte deelstaat, van het Neusiedler Meer in het noorden tot de zuidelijke grensstreek. Verken de landschappen en plaatsen voor natuur, cultureel erfgoed, wijn of thermale ontspanning.",
    "placesHeading": "Steden en plekken om te ontdekken",
    "placesIntro": "We voegen stap voor stap aparte gidsen toe voor steden en bezienswaardigheden in Burgenland. Hier verschijnen alleen bestemmingen met een eigen voltooide Europe Explorer-pagina.",
    "emptyPlaces": "Meer gidsen voor Burgenland zijn in voorbereiding. Directe links volgen zodra de afzonderlijke bestemmingen zijn afgerond.",
    "back": "Terug naar de gids voor Oostenrijk",
    "tag": "REGIONALE GIDS",
    "breadcrumbHome": "Oostenrijk"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang) || !REGION || REGION.record_status !== 'active' || !['source_implemented', 'published'].includes(REGION.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const countryUrl = '/' + lang + '/places/austria'
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const destinations = REGION.destination_ids
    .map(id => destinationRegistry.destinations.find(item => item.id === id))
    .filter(item => item && item.route && item.source_file && item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status))
  const placeCards = destinations.map(item => '<a class="place-card" href="/' + lang + item.route + '"><span class="place-name">' + escapeHtml(item.localized_names?.[lang] || item.name) + '</span><span class="card-arrow" aria-hidden="true">↗</span></a>').join('')
  const placesSection = '<section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">' + escapeHtml(t.placesHeading) + '</h2><p class="section-intro">' + escapeHtml(t.placesIntro) + '</p>' + (placeCards ? '<div class="place-grid">' + placeCards + '</div>' : '<p class="empty">' + escapeHtml(t.emptyPlaces) + '</p>') + '</section>'
  const areaCards = t.areas.map(([name, description]) => '<article class="area-card"><h3>' + escapeHtml(name) + '</h3><p>' + escapeHtml(description) + '</p></article>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'AdministrativeArea', name: t.name, containedInPlace: { '@type': 'Country', name: 'Austria' }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t.breadcrumbHome, item: SITE + countryUrl }, { '@type': 'ListItem', position: 2, name: t.name, item: canonical }] }
  ]
  return new Response(`<!doctype html>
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
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:470px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:850px;position:relative;z-index:2}.breadcrumb{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.breadcrumb a{color:#f2a65a;text-decoration:none}.breadcrumb a:hover{text-decoration:underline}.kicker{margin-top:27px;color:#9aabb7;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.support{font-size:14px;color:#9eafb9;margin-top:18px;line-height:1.7}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible,.place-card:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span,.card-arrow{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid-lines{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font:9px 'DM Mono',monospace;letter-spacing:1px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.content{padding:48px clamp(24px,10vw,160px) 74px}.section-heading{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:850px}.area-grid,.place-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.area-card,.place-card{position:relative;display:flex;flex-direction:column;gap:10px;min-height:132px;padding:21px 20px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none}.area-card h3{font:600 16px Manrope,sans-serif;margin:0;color:#f2a65a}.area-card p,.place-description{color:#aab7c0;font-size:13px;line-height:1.6;margin:0}.place-card[href]:hover{border-color:#f2a65a;transform:translateY(-2px)}.place-name{font:600 16px Manrope,sans-serif;padding-right:24px}.card-arrow{position:absolute;right:18px;top:18px;color:#f2a65a}.places-section{padding-top:55px}.empty{color:#aab7c0;line-height:1.7;border:1px dashed #34495b;padding:20px}.map-note{margin-top:42px;padding:28px;border:1px solid #34495a;background:#142334;border-radius:5px}.map-note h2{font:600 23px Manrope,sans-serif;color:#f4f1e9;margin:0 0 10px}.map-note p{color:#aebdc6;line-height:1.7;margin:0;max-width:760px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.art{right:-55px;opacity:.26}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.68}.art{right:-155px;top:52%;opacity:.18}.cta{width:100%;min-width:0}.content{padding:38px 23px 52px}.area-grid,.place-grid{grid-template-columns:1fr}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="${countryUrl}">${escapeHtml(t.breadcrumbHome)}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(t.name)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="support">${escapeHtml(t.scope)}</p><div class="hero-action"><a class="cta" href="/?view=map&amp;country=AT&amp;lat=${CENTER.lat}&amp;lon=${CENTER.lon}&amp;zoom=${CENTER.zoom}&amp;lang=${lang}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">47.45° N · 16.55° E</span></div></section>
<section class="content" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">${escapeHtml(t.areasHeading)}</h2><p class="section-intro">${escapeHtml(t.areasIntro)}</p><div class="area-grid">${areaCards}</div>
<section class="map-note" aria-labelledby="map-heading"><h2 id="map-heading">${escapeHtml(t.mapHeading)}</h2><p>${escapeHtml(t.mapText)}</p></section>
<section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">${escapeHtml(t.placesHeading)}</h2><p class="section-intro">${escapeHtml(t.placesIntro)}</p>${placeCards ? '<div class="place-grid">' + placeCards + '</div>' : '<p class="empty">' + escapeHtml(t.emptyPlaces) + '</p>'}</section>
</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="${countryUrl}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
