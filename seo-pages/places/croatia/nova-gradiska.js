import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/croatia/nova-gradiska'
const DESTINATION_ID='hr-nova-gradiska'
const CENTER={lat:'45.2550',lon:'17.3830',zoom:'16'}
const REGION_PATH='/places/croatia/central-croatia-slavonia'
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Crkva_sv._Terezije_Avilske_u_N._Gradi%C5%A1ki.jpg?width=960',filePage:'https://commons.wikimedia.org/wiki/File:Crkva_sv._Terezije_Avilske_u_N._Gradi%C5%A1ki.jpg',author:'Fraxinus',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const T={
  "cs": {
    "locale": "cs_HR",
    "country": "Chorvatsko",
    "region": "Slavonie",
    "title": "Nova Gradiška – plánované barokní město západní Slavonie | Europe Explorer",
    "description": "Poznejte Nova Gradišku, mladé slavonské město založené roku 1748 s barokním kostelem sv. Terezie, historickým náměstím a promenádou.",
    "eyebrow": "CHORVATSKO · SLAVONIE",
    "kicker": "Město s pravoúhlým plánem a barokní dominantou",
    "lead": "Nova Gradiška vznikla jako vojenské pohraniční město, ale její příběh dnes vypráví především pravidelné ulice, barokní kostel sv. Terezie a živé slavonské centrum.",
    "hook": "Nova Gradiška patří k nejmladším historickým městům Chorvatska. Založena byla 1. května 1748 jako nové velitelství Gradišského pohraničního pluku v rámci habsburské Vojenské hranice, která chránila jižní okraj říše. Původní jméno Friedrichsdorf připomínalo prvního velitele, už roku 1750 se však začalo používat dnešní Nova Gradiška. Město vznikalo plánovitě: rovné, navzájem kolmé ulice se sbíhají k prostornému pravoúhlému náměstí, kolem něhož vyrostly hlavní veřejné budovy. Nejvýraznější památkou je pozdně barokní kostel sv. Terezie z Ávily s charakteristickou vysokou věží; poblíž stojí historická hlavní stráž, bývalý soud a dnešní městské muzeum. Další vrstvu příběhu představuje kostel Panny Marie s malbami chorvatského umělce Celestina Medoviće. Město doplňuje městský park a Promenáda zajímavostí u potoka Šumetlica, která přibližuje místní historii i osobnosti. Nova Gradiška tak spojuje plán vojenského sídla s barokní architekturou a poklidným slavonským životem.",
    "factLabel": "Věděli jste?",
    "fact": "Nova Gradiška byla založena 1. května 1748 jako plánované velitelství pohraničního pluku.",
    "support": "Na mapě Europe Exploreru objevte barokní kostel, historické náměstí, muzeum i promenádu u Šumetlice.",
    "cta": "Objevte Nova Gradišku na mapě",
    "imageAlt": "Barokní kostel svaté Terezie v centru Nova Gradišky",
    "back": "Slavonie"
  },
  "de": {
    "locale": "de_HR",
    "country": "Kroatien",
    "region": "Slawonien",
    "title": "Nova Gradiška – geplante Barockstadt im westlichen Slawonien | Europe Explorer",
    "description": "Entdecken Sie Nova Gradiška, die 1748 gegründete Stadt mit der barocken St.-Theresia-Kirche, historischem Platz und Promenade.",
    "eyebrow": "KROATIEN · SLAWONIEN",
    "kicker": "Stadt mit rechtwinkligem Grundriss und barockem Wahrzeichen",
    "lead": "Nova Gradiška entstand als militärischer Grenzort. Heute prägen regelmäßige Straßen, die barocke St.-Theresia-Kirche und ein lebendiges slawonisches Zentrum ihr Bild.",
    "hook": "Nova Gradiška zählt zu den jüngsten historischen Städten Kroatiens. Am 1. Mai 1748 wurde sie als neuer Kommandostandort des Gradiska-Grenzregiments innerhalb der habsburgischen Militärgrenze gegründet, die den südlichen Rand des Reiches sichern sollte. Der ursprüngliche Name Friedrichsdorf erinnerte an den ersten Kommandanten; bereits 1750 setzte sich der Name Nova Gradiška durch. Die Stadt wurde planmäßig angelegt: Gerade, rechtwinklig kreuzende Straßen führen zu einem großzügigen rechteckigen Hauptplatz, um den sich die wichtigsten öffentlichen Gebäude gruppieren. Das markanteste Bauwerk ist die spätbarocke St.-Theresia-von-Ávila-Kirche mit ihrem charakteristischen hohen Turm. In der Nähe stehen das historische Hauptwachgebäude, das ehemalige Gericht und das heutige Stadtmuseum. Eine weitere geschichtliche Schicht bietet die Marienkirche mit Gemälden des kroatischen Künstlers Celestin Medović. Der Stadtpark und die Promenade der Sehenswürdigkeiten am Bach Šumetlica ergänzen das Zentrum und erzählen von lokalen Ereignissen und Persönlichkeiten. So verbindet Nova Gradiška den planmäßigen Aufbau einer Grenzstadt mit barocker Architektur und ruhigem slawonischem Alltag.",
    "factLabel": "Schon gewusst?",
    "fact": "Nova Gradiška wurde am 1. Mai 1748 als geplanter Kommandostandort eines Grenzregiments gegründet.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Barockkirche, den historischen Platz, das Museum und die Promenade am Šumetlica.",
    "cta": "Nova Gradiška auf der Karte entdecken",
    "imageAlt": "Barocke St.-Theresia-Kirche im Zentrum von Nova Gradiška",
    "back": "Slawonien"
  },
  "en": {
    "locale": "en_HR",
    "country": "Croatia",
    "region": "Slavonia",
    "title": "Nova Gradiška – a planned Baroque town in western Slavonia | Europe Explorer",
    "description": "Explore Nova Gradiška, founded in 1748, with its Baroque St Theresa church, historic square and riverside promenade.",
    "eyebrow": "CROATIA · SLAVONIA",
    "kicker": "A town of right-angled streets and a Baroque landmark",
    "lead": "Nova Gradiška began as a military frontier settlement. Today, its orderly streets, Baroque St Theresa church and lively Slavonian centre tell a different story.",
    "hook": "Nova Gradiška is among Croatia’s youngest historic towns. It was founded on 1 May 1748 as a new headquarters for the Gradiška Border Regiment within the Habsburg Military Frontier, established to secure the empire’s southern border. Its first name, Friedrichsdorf, honoured the regiment’s commander; by 1750 the name Nova Gradiška was in use. The settlement was planned from the outset: straight streets crossing at right angles lead to a spacious rectangular main square, around which the key public buildings were placed. The most distinctive landmark is the late-Baroque Church of St Theresa of Ávila, crowned by its unusual tall tower. Nearby are the historic main guard building, the former court and today’s town museum. Another chapter is told by the Church of the Blessed Virgin Mary, which houses paintings by Croatian artist Celestin Medović. The town park and the Promenade of Curiosities beside the Šumetlica stream add a green, everyday dimension while sharing stories of local history and notable residents. Nova Gradiška brings together the planned layout of a frontier garrison, Baroque architecture and the quieter rhythm of Slavonian life.",
    "factLabel": "Did you know?",
    "fact": "Nova Gradiška was founded on 1 May 1748 as a planned headquarters for a border regiment.",
    "support": "Explore the Baroque church, historic square, museum and Šumetlica promenade on the Europe Explorer map.",
    "cta": "Explore Nova Gradiška on the map",
    "imageAlt": "Baroque Church of St Theresa in central Nova Gradiška",
    "back": "Slavonia"
  },
  "es": {
    "locale": "es_HR",
    "country": "Croacia",
    "region": "Eslavonia",
    "title": "Nova Gradiška – ciudad barroca planificada en Eslavonia occidental | Europe Explorer",
    "description": "Descubre Nova Gradiška, fundada en 1748, con la iglesia barroca de Santa Teresa, su plaza histórica y el paseo urbano.",
    "eyebrow": "CROACIA · ESLAVONIA",
    "kicker": "Una ciudad de calles rectas y un emblema barroco",
    "lead": "Nova Gradiška nació como asentamiento militar fronterizo. Hoy la definen sus calles ordenadas, la iglesia barroca de Santa Teresa y un animado centro eslavonio.",
    "hook": "Nova Gradiška es una de las ciudades históricas más jóvenes de Croacia. Fue fundada el 1 de mayo de 1748 como nuevo cuartel general del Regimiento Fronterizo de Gradiška, dentro de la Frontera Militar de los Habsburgo, creada para proteger el límite meridional del imperio. Su primer nombre, Friedrichsdorf, recordaba al comandante del regimiento; en 1750 ya se utilizaba Nova Gradiška. La población se trazó de forma planificada: calles rectas que se cruzan en ángulo recto conducen a una amplia plaza principal rectangular, alrededor de la cual se levantaron los edificios públicos más importantes. Su monumento más característico es la iglesia tardobarroca de Santa Teresa de Ávila, con una torre alta y singular. Cerca se encuentran la antigua guardia principal, el viejo tribunal y el actual museo municipal. La iglesia de la Virgen María, con pinturas del artista croata Celestin Medović, añade otra capa cultural. El parque urbano y el Paseo de las Curiosidades junto al arroyo Šumetlica completan el centro y cuentan historias locales y de sus personajes. Nova Gradiška combina así el trazado de una guarnición fronteriza con la arquitectura barroca y el ritmo sereno de la vida eslavonia.",
    "factLabel": "¿Sabías que…?",
    "fact": "Nova Gradiška se fundó el 1 de mayo de 1748 como sede planificada de un regimiento fronterizo.",
    "support": "Explora en el mapa de Europe Explorer la iglesia barroca, la plaza histórica, el museo y el paseo junto al Šumetlica.",
    "cta": "Descubre Nova Gradiška en el mapa",
    "imageAlt": "Iglesia barroca de Santa Teresa en el centro de Nova Gradiška",
    "back": "Eslavonia"
  },
  "fr": {
    "locale": "fr_HR",
    "country": "Croatie",
    "region": "Slavonie",
    "title": "Nova Gradiška – ville baroque planifiée de Slavonie occidentale | Europe Explorer",
    "description": "Découvrez Nova Gradiška, fondée en 1748, avec son église baroque Sainte-Thérèse, sa place historique et sa promenade.",
    "eyebrow": "CROATIE · SLAVONIE",
    "kicker": "Une ville aux rues orthogonales et au monument baroque",
    "lead": "Nova Gradiška est née comme poste militaire frontalier. Aujourd’hui, ses rues régulières, l’église baroque Sainte-Thérèse et son centre animé racontent une autre histoire.",
    "hook": "Nova Gradiška compte parmi les villes historiques les plus jeunes de Croatie. Elle fut fondée le 1er mai 1748 comme nouveau siège du régiment-frontière de Gradiška, au sein de la frontière militaire des Habsbourg chargée de protéger le sud de l’empire. Son premier nom, Friedrichsdorf, rendait hommage au commandant du régiment ; dès 1750, Nova Gradiška était déjà employé. La ville fut conçue selon un plan régulier : des rues droites se croisant à angle droit mènent à une vaste place principale rectangulaire, autour de laquelle se dressent les édifices publics essentiels. Son monument le plus remarquable est l’église baroque tardive Sainte-Thérèse-d’Avila, reconnaissable à sa haute tour singulière. À proximité se trouvent l’ancienne garde principale, l’ancien tribunal et le musée municipal actuel. L’église de la Vierge Marie, qui conserve des peintures de l’artiste croate Celestin Medović, ajoute une autre dimension culturelle. Le parc municipal et la Promenade des curiosités le long du ruisseau Šumetlica complètent le centre et évoquent l’histoire locale ainsi que ses figures marquantes. Nova Gradiška associe ainsi l’organisation d’une garnison frontalière, l’architecture baroque et le rythme paisible de la vie slavone.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Nova Gradiška fut fondée le 1er mai 1748 comme siège planifié d’un régiment-frontière.",
    "support": "Explorez sur la carte Europe Explorer l’église baroque, la place historique, le musée et la promenade du Šumetlica.",
    "cta": "Découvrir Nova Gradiška sur la carte",
    "imageAlt": "Église baroque Sainte-Thérèse au centre de Nova Gradiška",
    "back": "Slavonie"
  },
  "it": {
    "locale": "it_HR",
    "country": "Croazia",
    "region": "Slavonia",
    "title": "Nova Gradiška – città barocca progettata nella Slavonia occidentale | Europe Explorer",
    "description": "Scopri Nova Gradiška, fondata nel 1748, con la chiesa barocca di Santa Teresa, la piazza storica e il percorso urbano.",
    "eyebrow": "CROAZIA · SLAVONIA",
    "kicker": "Una città dalle vie ortogonali e dal monumento barocco",
    "lead": "Nova Gradiška nacque come insediamento militare di frontiera. Oggi la caratterizzano le strade regolari, la chiesa barocca di Santa Teresa e un vivace centro slavone.",
    "hook": "Nova Gradiška è una delle città storiche più giovani della Croazia. Fu fondata il 1º maggio 1748 come nuovo quartier generale del reggimento di frontiera di Gradiška, nell’ambito della Frontiera Militare asburgica che proteggeva il confine meridionale dell’impero. Il primo nome, Friedrichsdorf, ricordava il comandante del reggimento; già nel 1750 si affermò il nome Nova Gradiška. La città fu progettata con ordine: strade rettilinee che si incrociano ad angolo retto conducono a una grande piazza principale quadrangolare, attorno alla quale sorsero gli edifici pubblici più importanti. Il monumento più caratteristico è la chiesa tardo-barocca di Santa Teresa d’Ávila, con la sua alta torre dalla forma singolare. Nei dintorni si trovano l’antico corpo di guardia, il vecchio tribunale e l’attuale museo cittadino. Un altro capitolo culturale è raccontato dalla chiesa della Beata Vergine Maria, che conserva dipinti dell’artista croato Celestin Medović. Il parco cittadino e la Passeggiata delle curiosità lungo il torrente Šumetlica arricchiscono il centro e narrano la storia locale e i suoi personaggi. Nova Gradiška unisce così l’impianto di una guarnigione di confine, l’architettura barocca e il ritmo tranquillo della vita slavone.",
    "factLabel": "Lo sapevi?",
    "fact": "Nova Gradiška fu fondata il 1º maggio 1748 come sede pianificata di un reggimento di frontiera.",
    "support": "Esplora sulla mappa Europe Explorer la chiesa barocca, la piazza storica, il museo e la passeggiata lungo lo Šumetlica.",
    "cta": "Scopri Nova Gradiška sulla mappa",
    "imageAlt": "Chiesa barocca di Santa Teresa nel centro di Nova Gradiška",
    "back": "Slavonia"
  },
  "nl": {
    "locale": "nl_HR",
    "country": "Kroatië",
    "region": "Slavonië",
    "title": "Nova Gradiška – geplande barokstad in West-Slavonië | Europe Explorer",
    "description": "Ontdek Nova Gradiška, gesticht in 1748, met de barokke Sint-Theresiakerk, het historische plein en de stadswandeling.",
    "eyebrow": "KROATIË · SLAVONIË",
    "kicker": "Een stad met rechte straten en een barok herkenningspunt",
    "lead": "Nova Gradiška begon als militaire grensplaats. Tegenwoordig bepalen regelmatige straten, de barokke Sint-Theresiakerk en een levendig Slavonisch centrum haar karakter.",
    "hook": "Nova Gradiška behoort tot de jongste historische steden van Kroatië. De stad werd op 1 mei 1748 gesticht als nieuw hoofdkwartier van het Gradiška-grensregiment binnen de Habsburgse Militaire Grens, die de zuidelijke rand van het rijk moest beschermen. De eerste naam, Friedrichsdorf, verwees naar de regimentscommandant; al in 1750 werd Nova Gradiška gebruikt. De plaats werd planmatig aangelegd: rechte straten die elkaar haaks kruisen leiden naar een ruim rechthoekig hoofdplein, waar de belangrijkste openbare gebouwen omheen staan. Het opvallendste monument is de laatbarokke Sint-Theresia-van-Ávila-kerk met haar karakteristieke hoge toren. In de buurt liggen het historische hoofdwachthuis, het voormalige gerecht en het huidige stadsmuseum. De Mariakerk, met schilderijen van de Kroatische kunstenaar Celestin Medović, vertelt een ander cultureel verhaal. Het stadspark en de Promenade van Bezienswaardigheden langs de beek Šumetlica geven het centrum een groene aanvulling en brengen lokale geschiedenis en bekende inwoners tot leven. Zo verenigt Nova Gradiška de planmatige opzet van een grensgarnizoen, barokke architectuur en het rustige ritme van Slavonisch dagelijks leven.",
    "factLabel": "Wist je dat?",
    "fact": "Nova Gradiška werd op 1 mei 1748 gesticht als geplande hoofdkwartierplaats van een grensregiment.",
    "support": "Ontdek op de Europe Explorer-kaart de barokke kerk, het historische plein, het museum en de promenade langs de Šumetlica.",
    "cta": "Ontdek Nova Gradiška op de kaart",
    "imageAlt": "Barokke Sint-Theresiakerk in het centrum van Nova Gradiška",
    "back": "Slavonië"
  }
}

  "cs": {
    "locale": "cs_HR",
    "country": "Chorvatsko",
    "region": "Slavonie",
    "title": "Slavonski Brod – barokní pevnost na Sávě a slavonská promenáda | Europe Explorer",
    "description": "Poznejte Slavonski Brod, město na Sávě s mohutnou barokní pevností Brod, říční promenádou a kulturním dědictvím Slavonie.",
    "eyebrow": "CHORVATSKO · SLAVONIE",
    "kicker": "Město na Sávě s hvězdicovou barokní pevností",
    "lead": "Slavonski Brod vyrůstá na břehu Sávy, kde monumentální pevnost Brod, dlouhá říční promenáda a slavonská kulturní tradice dávají městu osobitou tvář.",
    "hook": "Slavonski Brod leží na Sávě, na místě důležitého římského sídla Marsonia a historického přechodu přes řeku. Jeho nejvýraznější dominantou je pevnost Brod, rozsáhlá barokní pohraniční stavba budovaná v letech 1715 až 1780 jako součást obranného systému habsburské monarchie. Hvězdicový půdorys, bastiony a vodní příkopy dodnes připomínají strategický význam tohoto území na hranici směrem k Osmanské říši. Uvnitř areálu stojí kostel sv. Anny a bývalá kasárna, která dnes slouží také kulturním a vzdělávacím účelům. Město však není jen pevnost: jeho život se obrací k řece, podél níž vede oblíbená promenáda, a k náměstí Ivany Brlić-Mažuranić. Slavonski Brod je spojen také s chorvatskou spisovatelkou Ivana Brlić-Mažuranić, tamburickou hudbou a tradicí slavonské Posaviny. Historie, řeka a živé kulturní dědictví se tu potkávají v přirozeném městském měřítku.",
    "factLabel": "Věděli jste?",
    "fact": "Pevnost Brod vznikala v letech 1715–1780 a její hvězdicový obranný systém s vodními příkopy je dodnes výraznou součástí centra města.",
    "support": "Na mapě Europe Exploreru prozkoumejte pevnost Brod, historické centrum, náměstí i promenádu podél Sávy.",
    "cta": "Objevte Slavonski Brod na mapě",
    "imageAlt": "Hvězdicová barokní pevnost Brod ve Slavonském Brodu",
    "back": "Slavonie"
  },
  "de": {
    "locale": "de_HR",
    "country": "Kroatien",
    "region": "Slawonien",
    "title": "Slavonski Brod – Barockfestung an der Save und slawonische Uferpromenade | Europe Explorer",
    "description": "Entdecken Sie Slavonski Brod an der Save mit der monumentalen barocken Festung Brod, der Uferpromenade und dem Kulturerbe Slawoniens.",
    "eyebrow": "KROATIEN · SLAWONIEN",
    "kicker": "Stadt an der Save mit sternförmiger Barockfestung",
    "lead": "Slavonski Brod liegt am Ufer der Save, wo die monumentale Festung Brod, eine lange Flusspromenade und slawonische Kulturtradition der Stadt ihren besonderen Charakter verleihen.",
    "hook": "Slavonski Brod liegt an der Save, am Standort der bedeutenden römischen Siedlung Marsonia und einer historischen Flussquerung. Das markanteste Wahrzeichen ist die Festung Brod, eine weitläufige barocke Grenzfestung, die zwischen 1715 und 1780 als Teil des habsburgischen Verteidigungssystems errichtet wurde. Ihr sternförmiger Grundriss, die Bastionen und wassergefüllten Gräben erinnern an die strategische Bedeutung der Region an der Grenze zum Osmanischen Reich. Im Inneren befinden sich die St.-Anna-Kirche und ehemalige Kasernen, die heute auch kulturellen und Bildungszwecken dienen. Doch die Stadt ist mehr als ihre Festung: Das Leben richtet sich auch zum Fluss, an dem eine beliebte Promenade verläuft, und zum Ivana-Brlić-Mažuranić-Platz. Slavonski Brod ist außerdem mit der kroatischen Schriftstellerin Ivana Brlić-Mažuranić, der Tamburica-Musik und der Tradition der slawonischen Posavina verbunden. Geschichte, Flusslandschaft und lebendiges Kulturerbe treffen hier in einer offenen, städtischen Atmosphäre zusammen.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Festung Brod entstand zwischen 1715 und 1780. Ihr sternförmiges Verteidigungssystem mit Wassergräben prägt bis heute das Stadtzentrum.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Festung Brod, die Altstadt, den Platz und die Save-Promenade.",
    "cta": "Slavonski Brod auf der Karte entdecken",
    "imageAlt": "Sternförmige barocke Festung Brod in Slavonski Brod",
    "back": "Slawonien"
  },
  "en": {
    "locale": "en_HR",
    "country": "Croatia",
    "region": "Slavonia",
    "title": "Slavonski Brod – Baroque fortress on the Sava and riverside promenade | Europe Explorer",
    "description": "Discover Slavonski Brod on the Sava, with its monumental Brod Fortress, riverside promenade and distinctive Slavonian heritage.",
    "eyebrow": "CROATIA · SLAVONIA",
    "kicker": "A Sava-side city with a star-shaped Baroque fortress",
    "lead": "Slavonski Brod stands on the Sava, where the monumental Brod Fortress, a long riverside promenade and Slavonian cultural traditions give the city its distinctive character.",
    "hook": "Slavonski Brod lies on the Sava, near the site of the important Roman settlement of Marsonia and a historic river crossing. Its most striking landmark is Brod Fortress, a vast Baroque border stronghold built between 1715 and 1780 as part of the Habsburg defensive system. Its star-shaped layout, bastions and water-filled moats still recall the strategic importance of this frontier facing the Ottoman Empire. Inside the complex stand the Church of St Anne and former barracks, now also used for cultural and educational purposes. Yet the city is more than its fortress: everyday life turns towards the river, beside which a popular promenade runs, and towards Ivana Brlić-Mažuranić Square. Slavonski Brod is also linked with Croatian writer Ivana Brlić-Mažuranić, tamburica music and the traditions of Slavonian Posavina. History, river scenery and living cultural heritage meet here in an approachable, lively urban setting.",
    "factLabel": "Did you know?",
    "fact": "Brod Fortress was built between 1715 and 1780; its star-shaped defences and water moats remain a defining feature of the city centre.",
    "support": "Explore Brod Fortress, the historic centre, the main square and the Sava riverside promenade on the Europe Explorer map.",
    "cta": "Explore Slavonski Brod on the map",
    "imageAlt": "Star-shaped Baroque Brod Fortress in Slavonski Brod",
    "back": "Slavonia"
  },
  "es": {
    "locale": "es_HR",
    "country": "Croacia",
    "region": "Eslavonia",
    "title": "Slavonski Brod – fortaleza barroca junto al Sava y paseo fluvial | Europe Explorer",
    "description": "Descubre Slavonski Brod, junto al Sava, con la monumental fortaleza barroca de Brod, su paseo ribereño y el patrimonio eslavo.",
    "eyebrow": "CROACIA · ESLAVONIA",
    "kicker": "Ciudad junto al Sava con una fortaleza barroca estrellada",
    "lead": "Slavonski Brod se extiende a orillas del Sava, donde la monumental fortaleza de Brod, un largo paseo fluvial y la cultura eslava dan personalidad a la ciudad.",
    "hook": "Slavonski Brod se encuentra junto al Sava, cerca del emplazamiento del importante asentamiento romano de Marsonia y de un antiguo paso sobre el río. Su monumento más destacado es la fortaleza de Brod, una extensa construcción barroca fronteriza levantada entre 1715 y 1780 como parte del sistema defensivo de los Habsburgo. Su planta estrellada, los bastiones y los fosos de agua recuerdan la importancia estratégica de esta frontera frente al Imperio otomano. En el interior se encuentran la iglesia de Santa Ana y antiguos cuarteles que hoy también acogen actividades culturales y educativas. Pero la ciudad no se limita a la fortaleza: la vida se orienta hacia el río, junto al que discurre un paseo muy apreciado, y hacia la plaza Ivana Brlić-Mažuranić. Slavonski Brod también está ligado a la escritora croata Ivana Brlić-Mažuranić, a la música de tamburica y a las tradiciones de la Posavina eslava. Historia, paisaje fluvial y patrimonio cultural vivo se encuentran en una ciudad abierta y cercana.",
    "factLabel": "¿Sabías que…?",
    "fact": "La fortaleza de Brod se construyó entre 1715 y 1780. Su sistema defensivo en forma de estrella y los fosos siguen definiendo el centro urbano.",
    "support": "Explora en el mapa de Europe Explorer la fortaleza de Brod, el centro histórico, la plaza y el paseo junto al Sava.",
    "cta": "Descubre Slavonski Brod en el mapa",
    "imageAlt": "Fortaleza barroca de Brod con planta estrellada en Slavonski Brod",
    "back": "Eslavonia"
  },
  "fr": {
    "locale": "fr_HR",
    "country": "Croatie",
    "region": "Slavonie",
    "title": "Slavonski Brod – forteresse baroque sur la Save et promenade fluviale | Europe Explorer",
    "description": "Découvrez Slavonski Brod sur la Save, sa monumentale forteresse baroque de Brod, sa promenade riveraine et son patrimoine slave.",
    "eyebrow": "CROATIE · SLAVONIE",
    "kicker": "Ville de la Save et forteresse baroque en étoile",
    "lead": "Slavonski Brod s’étend sur les rives de la Save, entre la monumentale forteresse de Brod, une longue promenade au bord de l’eau et les traditions culturelles de Slavonie.",
    "hook": "Slavonski Brod se trouve sur la Save, près de l’emplacement de l’importante cité romaine de Marsonia et d’un ancien passage du fleuve. Son monument le plus remarquable est la forteresse de Brod, vaste ouvrage baroque de frontière construit entre 1715 et 1780 dans le cadre du système défensif des Habsbourg. Son plan étoilé, ses bastions et ses fossés remplis d’eau rappellent l’importance stratégique de cette région face à l’Empire ottoman. À l’intérieur se trouvent l’église Sainte-Anne et d’anciennes casernes, aujourd’hui également utilisées à des fins culturelles et éducatives. Mais la ville ne se résume pas à sa forteresse : la vie se tourne aussi vers le fleuve, bordé d’une promenade appréciée, et vers la place Ivana Brlić-Mažuranić. Slavonski Brod est aussi lié à l’écrivaine croate Ivana Brlić-Mažuranić, à la musique de tamburica et aux traditions de la Posavina slavonne. Histoire, paysage fluvial et patrimoine vivant s’y rencontrent dans une atmosphère urbaine accueillante.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La forteresse de Brod fut construite entre 1715 et 1780. Son système défensif en étoile et ses douves marquent toujours le centre-ville.",
    "support": "Explorez sur la carte Europe Explorer la forteresse de Brod, le centre historique, la place et la promenade de la Save.",
    "cta": "Découvrir Slavonski Brod sur la carte",
    "imageAlt": "Forteresse baroque de Brod en étoile à Slavonski Brod",
    "back": "Slavonie"
  },
  "it": {
    "locale": "it_HR",
    "country": "Croazia",
    "region": "Slavonia",
    "title": "Slavonski Brod – fortezza barocca sulla Sava e passeggiata sul fiume | Europe Explorer",
    "description": "Scopri Slavonski Brod sulla Sava, con la monumentale fortezza barocca di Brod, la passeggiata lungo il fiume e il patrimonio slavone.",
    "eyebrow": "CROAZIA · SLAVONIA",
    "kicker": "Città sulla Sava con una fortezza barocca a stella",
    "lead": "Slavonski Brod sorge sulle rive della Sava, dove la monumentale fortezza di Brod, una lunga passeggiata fluviale e le tradizioni culturali slavone definiscono il carattere della città.",
    "hook": "Slavonski Brod si trova sulla Sava, nei pressi dell’importante insediamento romano di Marsonia e di un antico attraversamento del fiume. Il suo monumento più riconoscibile è la fortezza di Brod, una vasta fortificazione barocca di confine costruita tra il 1715 e il 1780 come parte del sistema difensivo asburgico. La pianta a stella, i bastioni e i fossati pieni d’acqua ricordano l’importanza strategica di questa frontiera verso l’Impero ottomano. All’interno si trovano la chiesa di Sant’Anna e le ex caserme, oggi utilizzate anche per attività culturali e formative. La città, però, non è soltanto la fortezza: la vita si affaccia sul fiume, lungo il quale corre una passeggiata molto frequentata, e sulla piazza Ivana Brlić-Mažuranić. Slavonski Brod è legata anche alla scrittrice croata Ivana Brlić-Mažuranić, alla musica della tamburica e alle tradizioni della Posavina slavone. Storia, paesaggio fluviale e patrimonio culturale vivo si incontrano in un ambiente urbano accogliente.",
    "factLabel": "Lo sapevi?",
    "fact": "La fortezza di Brod fu costruita tra il 1715 e il 1780; il suo sistema difensivo a stella e i fossati restano un tratto distintivo del centro.",
    "support": "Esplora sulla mappa Europe Explorer la fortezza di Brod, il centro storico, la piazza e la passeggiata lungo la Sava.",
    "cta": "Scopri Slavonski Brod sulla mappa",
    "imageAlt": "Fortezza barocca di Brod a pianta stellata a Slavonski Brod",
    "back": "Slavonia"
  },
  "nl": {
    "locale": "nl_HR",
    "country": "Kroatië",
    "region": "Slavonië",
    "title": "Slavonski Brod – barokke vesting aan de Sava en rivierpromenade | Europe Explorer",
    "description": "Ontdek Slavonski Brod aan de Sava, met de monumentale barokke vesting Brod, de promenade langs de rivier en Slavonisch erfgoed.",
    "eyebrow": "KROATIË · SLAVONIË",
    "kicker": "Stad aan de Sava met een stervormige barokke vesting",
    "lead": "Slavonski Brod ligt aan de Sava, waar de monumentale vesting Brod, een lange promenade langs het water en Slavonische culturele tradities de stad haar eigen karakter geven.",
    "hook": "Slavonski Brod ligt aan de Sava, nabij de belangrijke Romeinse nederzetting Marsonia en een historische oversteekplaats van de rivier. Het meest opvallende monument is de vesting Brod, een omvangrijk barok grensfort dat tussen 1715 en 1780 werd gebouwd als onderdeel van het Habsburgse verdedigingssysteem. De stervormige aanleg, bastions en met water gevulde grachten herinneren aan het strategische belang van deze grens tegenover het Ottomaanse Rijk. Binnen het complex staan de Sint-Annakerk en voormalige kazernes, die tegenwoordig ook culturele en educatieve functies hebben. De stad is echter meer dan haar vesting: het dagelijkse leven richt zich ook op de rivier, waar een geliefde promenade loopt, en op het plein Ivana Brlić-Mažuranić. Slavonski Brod is bovendien verbonden met de Kroatische schrijfster Ivana Brlić-Mažuranić, tamburicamuziek en de tradities van Slavonische Posavina. Geschiedenis, rivierlandschap en levend cultureel erfgoed komen hier samen in een toegankelijke, levendige stad.",
    "factLabel": "Wist je dat?",
    "fact": "De vesting Brod werd tussen 1715 en 1780 gebouwd. Het stervormige verdedigingsstelsel en de watergrachten bepalen nog altijd het stadscentrum.",
    "support": "Verken op de Europe Explorer-kaart de vesting Brod, de historische binnenstad, het plein en de promenade langs de Sava.",
    "cta": "Ontdek Slavonski Brod op de kaart",
    "imageAlt": "Stervormige barokke vesting Brod in Slavonski Brod",
    "back": "Slavonië"
  }
}
function escapeHtml(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function mapUrl(lang){return '/?view=map&country=HR&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
export async function onRequestGet({params}){
 const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null
 if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=T[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Nova Gradiška',alternateName:['Nova Gradiska'],containedInPlace:{'@type':'AdministrativeArea',name:'Brod-Posavina County'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Nova Gradiška',item:canonical}]}]
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.hero-media{margin:0;min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb"><div class="eyebrow"><span>${escapeHtml(t.eyebrow)}</span> · <span aria-current="page">Nova Gradiška</span></div></div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Nova Gradiška</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1200" height="1600" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.kicker)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${discovery}</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
