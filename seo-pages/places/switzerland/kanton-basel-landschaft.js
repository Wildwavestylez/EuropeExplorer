import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/switzerland/kanton-basel-landschaft'
const REGION_ID = 'ch-kanton-basel-landschaft'
const CENTER = { lat: 47.45, lon: 7.72, zoom: 9 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Augst_Augusta_Raurica.jpg?width=1600',
  filePage: 'https://commons.wikimedia.org/wiki/File:Augst_Augusta_Raurica.jpg',
  author: 'Uwelino',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const LANGS = {
  "cs": {
    "locale": "cs_CH",
    "name": "Kanton Basel-Landschaft",
    "title": "Kanton Basel-Landschaft – římské dědictví, hrady a jurská krajina | Europe Explorer",
    "description": "Objevte Kanton Basel-Landschaft: římskou Augustu Rauricu, historický Liestal, katedrálu v Arlesheimu, hrady a kopcovitou krajinu severozápadního Švýcarska.",
    "kicker": "Švýcarský kraj, kde římské město střídají hrady a zelené hřebeny Jury",
    "hook": "Basel-Landschaft leží mezi Rýnem a prvními hřebeny Jury. Na první pohled působí jako klidné zázemí Basileje, ale jeho krajina skrývá mimořádně dlouhé dějiny: v Augustě Raurice vzniklo už v římské době významné sídlo s divadlem, chrámy i lázněmi. Nad údolími se zvedají středověké hrady a zříceniny, zatímco Liestal si uchovává kompaktní historické centrum. Arlesheim překvapí katedrálou a zahradní krajinou Ermitage. Kanton tak spojuje archeologii, kulturní památky a pěší výlety v severozápadním Švýcarsku.",
    "scope": "Kanton má rozlohu 518 km², pět okresů a 86 obcí. Hlavním městem je Liestal; na severu a západě sousedí také s Německem a Francií.",
    "cta": "Prozkoumat kanton na mapě",
    "areasHeading": "Čtyři tváře Basel-Landschaft",
    "areasIntro": "Od římského amfiteátru po historická města a zalesněné hřebeny Jury.",
    "areas": [
      [
        "Augusta Raurica – římské město u Rýna",
        "U Augstu založil roku 44 př. n. l. Lucius Munatius Plancus římský opěrný bod, z něhož vyrostlo regionální centrum s tržišti, divadly, lázněmi a chrámy. Dnešní archeologický areál patří k nejvýznamnějším římským lokalitám ve Švýcarsku."
      ],
      [
        "Liestal a historická městečka",
        "Hlavní město Liestal si zachovalo půdorys starého města s výraznou branou Törli. V údolích navazují menší historická sídla, například Laufen s městským jádrem a zbytky opevnění."
      ],
      [
        "Arlesheim, katedrála a Ermitage",
        "Arlesheim spojuje barokní katedrálu s krajinářskou zahradou Ermitage. Její jezírka, skály a romantické cesty vytvářejí nečekaný kontrast k hustěji osídlenému okolí Basileje."
      ],
      [
        "Hrady, Jura a Wasserfallen",
        "Kanton je posetý hrady, zříceninami a vyhlídkami. Hřebeny Jury, oblast Wasserfallen i hrad Wildenstein u Bubendorfu nabízejí pěší trasy a pohledy na zvlněnou krajinu Baselbietu."
      ]
    ],
    "mapHeading": "Objevujte Basel-Landschaft na mapě",
    "mapText": "Mapa Europe Exploreru otevírá širší pohled na kanton mezi Rýnem, Liestalem a jurskými kopci. Přibližte si římské památky, historická městečka, hrady i přírodní místa.",
    "placesHeading": "Města a místa k objevování",
    "placesIntro": "Samostatné průvodce destinacemi kantonu budeme doplňovat postupně. Zobrazí se zde pouze stránky Europe Exploreru, které jsou skutečně implementované.",
    "emptyPlaces": "Další průvodci pro Basel-Landschaft přibudou po dokončení vlastních lokalizovaných landing pages.",
    "back": "Zpět na průvodce Švýcarskem",
    "tag": "REGIONÁLNÍ PRŮVODCE",
    "breadcrumbHome": "Švýcarsko",
    "imageAlt": "Římské divadlo Augusta Raurica v Augstu v kantonu Basel-Landschaft"
  },
  "de": {
    "locale": "de_CH",
    "name": "Kanton Basel-Landschaft",
    "title": "Kanton Basel-Landschaft – Römerstadt, Burgen und Jurahügel | Europe Explorer",
    "description": "Entdecken Sie Basel-Landschaft mit Augusta Raurica, der Altstadt von Liestal, dem Dom von Arlesheim, Burgen und den Hügeln des Jura.",
    "kicker": "Eine Schweizer Landschaft zwischen römischem Erbe, Burgen und Jura",
    "hook": "Basel-Landschaft erstreckt sich vom Rheintal bis zu den ersten Juraketten. Die Region wirkt oft wie das ruhige Umland von Basel, bewahrt aber eine aussergewöhnlich lange Geschichte. In Augusta Raurica entstand in römischer Zeit eine bedeutende Siedlung mit Theater, Tempeln und Thermen. Über den Tälern liegen mittelalterliche Burgen und Ruinen, während Liestal seine kompakte Altstadt bewahrt hat. Arlesheim verbindet einen eindrucksvollen Dom mit der romantischen Parklandschaft Ermitage. So treffen Archäologie, Kulturdenkmäler und Wanderwege im Nordwesten der Schweiz aufeinander.",
    "scope": "Der Kanton umfasst 518 km², fünf Bezirke und 86 Gemeinden. Hauptort ist Liestal; im Norden und Westen grenzt er auch an Deutschland und Frankreich.",
    "cta": "Kanton auf der Karte entdecken",
    "areasHeading": "Vier Facetten von Basel-Landschaft",
    "areasIntro": "Vom römischen Amphitheater über historische Kleinstädte bis zu den bewaldeten Höhen des Jura.",
    "areas": [
      [
        "Augusta Raurica – die Römerstadt am Rhein",
        "Bei Augst gründete Lucius Munatius Plancus 44 v. Chr. einen römischen Stützpunkt. Daraus entwickelte sich ein regionales Zentrum mit Märkten, Theatern, Thermen und Tempeln. Heute zählt der archäologische Park zu den bedeutendsten römischen Fundstätten der Schweiz."
      ],
      [
        "Liestal und historische Städtchen",
        "Der Hauptort Liestal bewahrt einen historischen Stadtkern mit dem markanten Stadttor Törli. In den Tälern liegen weitere gewachsene Orte, darunter Laufen mit seiner Altstadt und Resten der Befestigung."
      ],
      [
        "Arlesheim, Dom und Ermitage",
        "Arlesheim verbindet den barocken Dom mit der Landschaftsgartenanlage Ermitage. Teiche, Felsen und romantische Wege bilden einen überraschenden Kontrast zum dichter besiedelten Raum bei Basel."
      ],
      [
        "Burgen, Jura und Wasserfallen",
        "Burgen, Ruinen und Aussichtspunkte prägen den Kanton. Die Jurahöhen, das Gebiet Wasserfallen und Schloss Wildenstein bei Bubendorf laden zu Wanderungen und weiten Blicken über das Baselbiet ein."
      ]
    ],
    "mapHeading": "Basel-Landschaft auf der Karte entdecken",
    "mapText": "Die Europe-Explorer-Karte zeigt den Kanton zwischen Rhein, Liestal und den Jurahügeln. Erkunden Sie römische Stätten, historische Orte, Burgen und Naturlandschaften.",
    "placesHeading": "Städte und Orte zum Entdecken",
    "placesIntro": "Eigenständige Destinationsführer für den Kanton ergänzen wir nach und nach. Hier erscheinen nur tatsächlich implementierte Europe-Explorer-Seiten.",
    "emptyPlaces": "Weitere Reiseführer für Basel-Landschaft folgen, sobald ihre eigenen lokalisierten Landingpages fertig sind.",
    "back": "Zurück zum Schweiz-Guide",
    "tag": "REGIONALER GUIDE",
    "breadcrumbHome": "Schweiz",
    "imageAlt": "Das römische Theater von Augusta Raurica in Augst im Kanton Basel-Landschaft"
  },
  "en": {
    "locale": "en_CH",
    "name": "Canton of Basel-Landschaft",
    "title": "Basel-Landschaft – Roman heritage, castles and the Jura hills | Europe Explorer",
    "description": "Explore the Canton of Basel-Landschaft: Roman Augusta Raurica, historic Liestal, Arlesheim Cathedral, castles and the rolling Jura landscape.",
    "kicker": "A Swiss region where Roman history meets castles and green Jura hills",
    "hook": "Basel-Landschaft stretches from the Rhine valley towards the first ridges of the Jura. Often seen as Basel’s quieter hinterland, it holds a remarkably deep history. At Augusta Raurica, a major Roman settlement grew around a theatre, temples and baths. Medieval castles and ruins rise above the valleys, while Liestal retains a compact historic centre. Arlesheim pairs a striking cathedral with the romantic landscape garden of the Ermitage. The canton brings archaeology, cultural heritage and walking country together in north-western Switzerland.",
    "scope": "The canton covers 518 km² and is divided into five districts and 86 municipalities. Its capital is Liestal; it also borders Germany and France.",
    "cta": "Explore the canton on the map",
    "areasHeading": "Four sides of Basel-Landschaft",
    "areasIntro": "From a Roman amphitheatre to historic towns and the wooded ridges of the Jura.",
    "areas": [
      [
        "Augusta Raurica – a Roman city on the Rhine",
        "Near Augst, Lucius Munatius Plancus established a Roman foothold in 44 BC. It grew into a regional centre with marketplaces, theatres, baths and temples. Today the archaeological site is among Switzerland’s most important Roman heritage landscapes."
      ],
      [
        "Liestal and historic towns",
        "The cantonal capital of Liestal preserves a compact old town marked by the Törli gate. Other valleys hold historic settlements, including Laufen with its old-town streets and remnants of defensive walls."
      ],
      [
        "Arlesheim, its cathedral and the Ermitage",
        "Arlesheim combines a Baroque cathedral with the landscaped garden of the Ermitage. Ponds, rocks and winding paths create an unexpected contrast with the more built-up area around Basel."
      ],
      [
        "Castles, the Jura and Wasserfallen",
        "Castles, ruins and viewpoints shape the canton’s character. The Jura ridges, the Wasserfallen area and Wildenstein Castle near Bubendorf offer walking routes and wide views across Baselbiet."
      ]
    ],
    "mapHeading": "Discover Basel-Landschaft on the map",
    "mapText": "The Europe Explorer map opens a broad view of the canton between the Rhine, Liestal and the Jura hills. Explore Roman remains, historic towns, castles and natural places.",
    "placesHeading": "Towns and places to discover",
    "placesIntro": "Individual destination guides across the canton will be added gradually. Only genuinely implemented Europe Explorer pages appear here.",
    "emptyPlaces": "More Basel-Landschaft guides will be added when their own localized landing pages are complete.",
    "back": "Back to the Switzerland guide",
    "tag": "REGIONAL GUIDE",
    "breadcrumbHome": "Switzerland",
    "imageAlt": "The Roman theatre of Augusta Raurica in Augst, Canton of Basel-Landschaft"
  },
  "es": {
    "locale": "es_CH",
    "name": "Cantón de Basilea-Campiña",
    "title": "Basilea-Campiña – legado romano, castillos y colinas del Jura | Europe Explorer",
    "description": "Descubre el cantón de Basilea-Campiña: Augusta Raurica, la histórica Liestal, la catedral de Arlesheim, castillos y paisajes del Jura.",
    "kicker": "Una región suiza entre el legado romano, los castillos y el Jura verde",
    "hook": "Basilea-Campiña se extiende desde el valle del Rin hasta las primeras crestas del Jura. A menudo se considera el tranquilo entorno de Basilea, pero conserva una historia muy antigua. En Augusta Raurica surgió una importante ciudad romana con teatro, templos y termas. Sobre los valles se alzan castillos y ruinas medievales, mientras Liestal conserva un compacto casco histórico. Arlesheim combina una catedral destacada con el romántico jardín paisajístico de Ermitage. El cantón reúne arqueología, patrimonio cultural y rutas de senderismo en el noroeste de Suiza.",
    "scope": "El cantón tiene 518 km², cinco distritos y 86 municipios. Su capital es Liestal; al norte y al oeste también limita con Alemania y Francia.",
    "cta": "Explorar el cantón en el mapa",
    "areasHeading": "Cuatro caras de Basilea-Campiña",
    "areasIntro": "Del anfiteatro romano a las pequeñas ciudades históricas y las crestas boscosas del Jura.",
    "areas": [
      [
        "Augusta Raurica – ciudad romana junto al Rin",
        "Cerca de Augst, Lucius Munatius Plancus estableció un puesto romano en el año 44 a. C. De allí surgió un centro regional con mercados, teatros, termas y templos. Hoy el parque arqueológico es uno de los grandes conjuntos romanos de Suiza."
      ],
      [
        "Liestal y las ciudades históricas",
        "La capital cantonal, Liestal, conserva un casco antiguo compacto marcado por la puerta Törli. En otros valles se encuentran localidades históricas como Laufen, con calles antiguas y restos de fortificaciones."
      ],
      [
        "Arlesheim, la catedral y Ermitage",
        "Arlesheim combina una catedral barroca con el jardín paisajístico de Ermitage. Estanques, rocas y senderos románticos crean un contraste inesperado con el entorno más urbanizado de Basilea."
      ],
      [
        "Castillos, Jura y Wasserfallen",
        "Castillos, ruinas y miradores definen el cantón. Las crestas del Jura, la zona de Wasserfallen y el castillo de Wildenstein, cerca de Bubendorf, ofrecen rutas a pie y amplias vistas."
      ]
    ],
    "mapHeading": "Descubre Basilea-Campiña en el mapa",
    "mapText": "El mapa de Europe Explorer muestra el cantón entre el Rin, Liestal y las colinas del Jura. Explora restos romanos, ciudades históricas, castillos y espacios naturales.",
    "placesHeading": "Ciudades y lugares por descubrir",
    "placesIntro": "Añadiremos gradualmente guías individuales de destinos del cantón. Aquí solo aparecen páginas de Europe Explorer realmente implementadas.",
    "emptyPlaces": "Se incorporarán más guías de Basilea-Campiña cuando estén listas sus propias landing pages localizadas.",
    "back": "Volver a la guía de Suiza",
    "tag": "GUÍA REGIONAL",
    "breadcrumbHome": "Suiza",
    "imageAlt": "El teatro romano de Augusta Raurica en Augst, cantón de Basilea-Campiña"
  },
  "fr": {
    "locale": "fr_CH",
    "name": "Canton de Bâle-Campagne",
    "title": "Bâle-Campagne – héritage romain, châteaux et collines du Jura | Europe Explorer",
    "description": "Découvrez Bâle-Campagne : Augusta Raurica, la vieille ville de Liestal, la cathédrale d’Arlesheim, les châteaux et les paysages du Jura.",
    "kicker": "Une région suisse entre héritage romain, châteaux et collines verdoyantes du Jura",
    "hook": "Bâle-Campagne s’étend de la vallée du Rhin vers les premiers reliefs du Jura. Souvent considérée comme l’arrière-pays paisible de Bâle, la région possède pourtant une histoire très ancienne. À Augusta Raurica, une importante cité romaine s’est développée autour d’un théâtre, de temples et de thermes. Des châteaux et ruines médiévales dominent les vallées, tandis que Liestal conserve un centre historique compact. Arlesheim associe une cathédrale remarquable au jardin paysager romantique de l’Ermitage. Le canton réunit archéologie, patrimoine culturel et randonnée au nord-ouest de la Suisse.",
    "scope": "Le canton couvre 518 km² et comprend cinq districts et 86 communes. Son chef-lieu est Liestal ; il est également frontalier de l’Allemagne et de la France.",
    "cta": "Explorer le canton sur la carte",
    "areasHeading": "Quatre facettes de Bâle-Campagne",
    "areasIntro": "De l’amphithéâtre romain aux petites villes historiques et aux crêtes boisées du Jura.",
    "areas": [
      [
        "Augusta Raurica – cité romaine sur le Rhin",
        "Près d’Augst, Lucius Munatius Plancus établit un premier poste romain en 44 av. J.-C. Il devient un centre régional doté de marchés, théâtres, thermes et temples. Aujourd’hui, le parc archéologique compte parmi les grands sites romains de Suisse."
      ],
      [
        "Liestal et les villes historiques",
        "Le chef-lieu cantonal de Liestal conserve un centre ancien compact marqué par la porte Törli. D’autres vallées abritent des localités historiques, dont Laufen avec ses rues anciennes et des vestiges de fortifications."
      ],
      [
        "Arlesheim, sa cathédrale et l’Ermitage",
        "Arlesheim associe une cathédrale baroque au jardin paysager de l’Ermitage. Étangs, rochers et chemins romantiques créent un contraste inattendu avec l’espace plus urbanisé autour de Bâle."
      ],
      [
        "Châteaux, Jura et Wasserfallen",
        "Châteaux, ruines et belvédères caractérisent le canton. Les crêtes du Jura, la région de Wasserfallen et le château de Wildenstein près de Bubendorf offrent promenades et vastes panoramas."
      ]
    ],
    "mapHeading": "Découvrir Bâle-Campagne sur la carte",
    "mapText": "La carte Europe Explorer ouvre une vue d’ensemble du canton entre le Rhin, Liestal et les collines du Jura. Explorez vestiges romains, villes historiques, châteaux et espaces naturels.",
    "placesHeading": "Villes et lieux à découvrir",
    "placesIntro": "Les guides individuels des destinations du canton seront ajoutés progressivement. Seules les pages Europe Explorer réellement implémentées apparaissent ici.",
    "emptyPlaces": "D’autres guides de Bâle-Campagne seront ajoutés lorsque leurs landing pages localisées seront prêtes.",
    "back": "Retour au guide de la Suisse",
    "tag": "GUIDE RÉGIONAL",
    "breadcrumbHome": "Suisse",
    "imageAlt": "Le théâtre romain d’Augusta Raurica à Augst, canton de Bâle-Campagne"
  },
  "it": {
    "locale": "it_CH",
    "name": "Cantone di Basilea Campagna",
    "title": "Basilea Campagna – eredità romana, castelli e colline del Giura | Europe Explorer",
    "description": "Scopri il cantone di Basilea Campagna: Augusta Raurica, la storica Liestal, la cattedrale di Arlesheim, castelli e paesaggi del Giura.",
    "kicker": "Una regione svizzera tra eredità romana, castelli e colline verdi del Giura",
    "hook": "Basilea Campagna si estende dalla valle del Reno verso i primi rilievi del Giura. Spesso considerata la tranquilla periferia di Basilea, custodisce una storia molto antica. Ad Augusta Raurica sorse un importante insediamento romano con teatro, templi e terme. Sopra le valli si ergono castelli e rovine medievali, mentre Liestal conserva un compatto centro storico. Arlesheim unisce una notevole cattedrale al romantico giardino paesaggistico dell’Ermitage. Il cantone riunisce archeologia, patrimonio culturale e itinerari escursionistici nella Svizzera nord-occidentale.",
    "scope": "Il cantone si estende su 518 km² ed è suddiviso in cinque distretti e 86 comuni. Il capoluogo è Liestal; a nord e a ovest confina anche con Germania e Francia.",
    "cta": "Esplora il cantone sulla mappa",
    "areasHeading": "Quattro volti di Basilea Campagna",
    "areasIntro": "Dall’anfiteatro romano ai borghi storici e ai crinali boscosi del Giura.",
    "areas": [
      [
        "Augusta Raurica – città romana sul Reno",
        "Vicino ad Augst, Lucius Munatius Plancus fondò un presidio romano nel 44 a.C. Si sviluppò così un centro regionale con mercati, teatri, terme e templi. Oggi il parco archeologico è uno dei principali siti romani della Svizzera."
      ],
      [
        "Liestal e i centri storici",
        "Liestal, capoluogo del cantone, conserva un compatto centro storico segnato dalla porta Törli. Nelle altre valli si trovano località storiche come Laufen, con vicoli antichi e resti delle fortificazioni."
      ],
      [
        "Arlesheim, la cattedrale e l’Ermitage",
        "Arlesheim unisce una cattedrale barocca al giardino paesaggistico dell’Ermitage. Laghetti, rocce e sentieri romantici creano un contrasto con le zone più urbanizzate intorno a Basilea."
      ],
      [
        "Castelli, Giura e Wasserfallen",
        "Castelli, rovine e punti panoramici caratterizzano il cantone. I crinali del Giura, la zona di Wasserfallen e il castello di Wildenstein vicino a Bubendorf offrono escursioni e ampie vedute."
      ]
    ],
    "mapHeading": "Scopri Basilea Campagna sulla mappa",
    "mapText": "La mappa Europe Explorer mostra il cantone tra il Reno, Liestal e le colline del Giura. Esplora siti romani, centri storici, castelli e luoghi naturali.",
    "placesHeading": "Città e luoghi da scoprire",
    "placesIntro": "Le guide dedicate alle destinazioni del cantone saranno aggiunte gradualmente. Qui compaiono solo pagine Europe Explorer realmente implementate.",
    "emptyPlaces": "Altre guide di Basilea Campagna arriveranno quando saranno pronte le relative landing page localizzate.",
    "back": "Torna alla guida della Svizzera",
    "tag": "GUIDA REGIONALE",
    "breadcrumbHome": "Svizzera",
    "imageAlt": "Il teatro romano di Augusta Raurica ad Augst, nel cantone di Basilea Campagna"
  },
  "nl": {
    "locale": "nl_CH",
    "name": "Kanton Basel-Landschaft",
    "title": "Basel-Landschaft – Romeins erfgoed, kastelen en de Juraheuvels | Europe Explorer",
    "description": "Ontdek kanton Basel-Landschaft met Augusta Raurica, de historische binnenstad van Liestal, de kathedraal van Arlesheim, kastelen en het Juragebergte.",
    "kicker": "Een Zwitserse streek waar Romeinse geschiedenis, kastelen en groene Juraheuvels samenkomen",
    "hook": "Basel-Landschaft strekt zich uit van het Rijndal tot de eerste bergkammen van de Jura. Het gebied wordt vaak gezien als het rustige achterland van Basel, maar heeft een bijzonder lange geschiedenis. In Augusta Raurica groeide in de Romeinse tijd een belangrijke nederzetting met een theater, tempels en thermen. Boven de dalen liggen middeleeuwse kastelen en ruïnes, terwijl Liestal een compacte historische binnenstad heeft behouden. Arlesheim combineert een markante kathedraal met de romantische landschapstuin Ermitage. Zo komen archeologie, cultureel erfgoed en wandelroutes samen in noordwestelijk Zwitserland.",
    "scope": "Het kanton beslaat 518 km² en telt vijf districten en 86 gemeenten. De hoofdstad is Liestal; in het noorden en westen grenst het ook aan Duitsland en Frankrijk.",
    "cta": "Ontdek het kanton op de kaart",
    "areasHeading": "Vier gezichten van Basel-Landschaft",
    "areasIntro": "Van een Romeins amfitheater tot historische stadjes en beboste Jura-ruggen.",
    "areas": [
      [
        "Augusta Raurica – Romeinse stad aan de Rijn",
        "Bij Augst stichtte Lucius Munatius Plancus in 44 v.Chr. een Romeinse steunpost. Die groeide uit tot een regionaal centrum met markten, theaters, thermen en tempels. Tegenwoordig is het archeologische park een van de belangrijkste Romeinse locaties van Zwitserland."
      ],
      [
        "Liestal en historische stadjes",
        "De kantonshoofdstad Liestal heeft een compacte historische binnenstad met de markante stadspoort Törli. In andere dalen liggen historische plaatsen, waaronder Laufen met oude straten en resten van verdedigingsmuren."
      ],
      [
        "Arlesheim, de kathedraal en Ermitage",
        "Arlesheim verbindt een barokke kathedraal met de landschapstuin Ermitage. Vijvers, rotsen en romantische paden vormen een bijzonder contrast met de dichter bebouwde omgeving van Basel."
      ],
      [
        "Kastelen, de Jura en Wasserfallen",
        "Kastelen, ruïnes en uitzichtpunten bepalen het karakter van het kanton. De Jura-ruggen, het gebied Wasserfallen en Schloss Wildenstein bij Bubendorf bieden wandelroutes en weidse uitzichten over Baselbiet."
      ]
    ],
    "mapHeading": "Ontdek Basel-Landschaft op de kaart",
    "mapText": "De Europe Explorer-kaart toont het kanton tussen de Rijn, Liestal en de Juraheuvels. Verken Romeinse resten, historische stadjes, kastelen en natuurgebieden.",
    "placesHeading": "Steden en plekken om te ontdekken",
    "placesIntro": "Eigen bestemmingengidsen voor het kanton worden geleidelijk toegevoegd. Hier verschijnen alleen daadwerkelijk geïmplementeerde Europe Explorer-pagina’s.",
    "emptyPlaces": "Meer gidsen voor Basel-Landschaft volgen zodra hun eigen gelokaliseerde landingpages klaar zijn.",
    "back": "Terug naar de Zwitserland-gids",
    "tag": "REGIONALE GIDS",
    "breadcrumbHome": "Zwitserland",
    "imageAlt": "Het Romeinse theater van Augusta Raurica in Augst, kanton Basel-Landschaft"
  }
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang) || !REGION || REGION.record_status !== 'active' || !['source_implemented', 'published'].includes(REGION.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const countryUrl = '/' + lang + '/places/switzerland'
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const destinations = REGION.destination_ids
    .map(id => destinationRegistry.destinations.find(item => item.id === id))
    .filter(item => item && item.route && item.source_file && item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status))
  const placeCards = destinations.map(item => '<a class="place-card" href="/' + lang + item.route + '"><span class="place-name">' + escapeHtml(item.localized_names?.[lang] || item.name) + '</span><span class="card-arrow" aria-hidden="true">↗</span></a>').join('')
  const areaCards = t.areas.map(([name, description]) => '<article class="area-card"><h3>' + escapeHtml(name) + '</h3><p>' + escapeHtml(description) + '</p></article>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'AdministrativeArea', name: t.name, containedInPlace: { '@type': 'Country', name: 'Switzerland' }, description: t.description, url: canonical, image: PHOTO.src },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.breadcrumbHome, item: SITE + countryUrl },
      { '@type': 'ListItem', position: 2, name: t.name, item: canonical }
    ]}
  ]
  const placesSection = '<section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">' + escapeHtml(t.placesHeading) + '</h2><p class="section-intro">' + escapeHtml(t.placesIntro) + '</p>' + (placeCards ? '<div class="place-grid">' + placeCards + '</div>' : '<p class="empty">' + escapeHtml(t.emptyPlaces) + '</p>') + '</section>'

  return new Response(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
:root{font-family:system-ui,-apple-system,'Segoe UI',sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}.topbar{min-height:72px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{color:#f4f1e9;text-decoration:none;font-weight:800;letter-spacing:1.5px}.brand span{color:#f2a65a}.languages{display:flex;gap:4px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:11px monospace}.languages a.active{color:#f2a65a;background:#263647}.hero{padding:clamp(48px,8vw,95px) clamp(24px,8vw,130px);background:radial-gradient(ellipse at 78% 45%,#20394d 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(280px,.8fr);gap:clamp(28px,5vw,70px);align-items:center}.copy{max-width:900px}.breadcrumb,.kicker,.tag{font:11px monospace;letter-spacing:1.2px;text-transform:uppercase}.breadcrumb{color:#f2a65a}.breadcrumb a{color:inherit;text-decoration:none}.kicker{margin-top:24px;color:#9aabb7}.hero h1{font:600 clamp(40px,6vw,72px)/1.08 system-ui,sans-serif;letter-spacing:-2px;color:#f4f1e9;margin:17px 0 20px}.hook{color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.support{font-size:14px;color:#9eafb9;margin-top:18px;line-height:1.7}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:700;border-radius:3px;min-width:250px;min-height:52px}.cta:hover{background:#ffc17d}.hero-photo{margin:0}.hero-photo img{display:block;width:100%;height:auto;border-radius:5px}.hero-photo figcaption{font-size:11px;color:#93a5b1;line-height:1.5;margin-top:9px}.hero-photo a{color:inherit}.content{padding:48px clamp(24px,8vw,130px) 74px}.section-heading{font-size:clamp(22px,3vw,31px);color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:850px}.area-grid,.place-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.area-card,.place-card{display:flex;flex-direction:column;gap:10px;min-height:132px;padding:21px 20px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none}.area-card h3{font-size:16px;margin:0;color:#f2a65a}.area-card p{color:#aab7c0;font-size:13px;line-height:1.65;margin:0}.places-section{padding-top:55px}.empty{color:#aab7c0;line-height:1.7;border:1px dashed #34495b;padding:20px}.map-note{margin-top:42px;padding:28px;border:1px solid #34495a;background:#142334;border-radius:5px}.map-note h2{font-size:23px;color:#f4f1e9;margin:0 0 10px}.map-note p{color:#aebdc6;line-height:1.7;margin:0;max-width:760px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;color:#81919d;font:10px monospace;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:720px){.hero-grid{grid-template-columns:1fr}.hero-photo{order:2}.copy{order:1}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:45px 22px}.cta{width:100%;min-width:0}.content{padding:38px 22px 52px}.area-grid,.place-grid{grid-template-columns:1fr}.foot{flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER <span>/ DISCOVER</span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><div class="hero-grid"><div class="copy"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="${countryUrl}">${escapeHtml(t.breadcrumbHome)}</a> › <span aria-current="page">${escapeHtml(t.name)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="support">${escapeHtml(t.scope)}</p><div class="hero-action"><a class="cta" href="/?view=map&amp;country=CH&amp;lat=${CENTER.lat}&amp;lon=${CENTER.lon}&amp;zoom=${CENTER.zoom}&amp;lang=${lang}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><figure class="hero-photo"><img src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" loading="eager" decoding="async" width="3456" height="1944"><figcaption><a href="${PHOTO.filePage}">© ${PHOTO.author}</a> · <a href="${PHOTO.licenseUrl}">${PHOTO.license}</a> · Wikimedia Commons</figcaption></figure></div></section><section class="content" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">${escapeHtml(t.areasHeading)}</h2><p class="section-intro">${escapeHtml(t.areasIntro)}</p><div class="area-grid">${areaCards}</div><section class="map-note" aria-labelledby="map-heading"><h2 id="map-heading">${escapeHtml(t.mapHeading)}</h2><p>${escapeHtml(t.mapText)}</p></section>${placesSection}</section></main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="${countryUrl}">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
