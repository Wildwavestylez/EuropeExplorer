import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/north-bohemia'
const NAME = 'Severní Čechy'
const CENTER = { lat: 50.72, lon: 14.2, zoom: 7.5 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

const LANGS = {
  cs: {
    locale: 'cs_CZ', eyebrow: 'ČESKO · SEVERNÍ ČECHY', tag: 'TURISTICKÝ REGION',
    title: 'Severní Čechy – skalní města, hory, Labe a historická města | Europe Explorer',
    description: 'Objevte Severní Čechy: České Švýcarsko, Labské pískovce, České středohoří, Krušné a Jizerské hory, Ještěd i Máchův kraj.',
    kicker: 'Krajina skalních bran, sopečných vrchů a horských lesů',
    hook: 'Severní Čechy nejsou jedním správním krajem. Jako turistická oblast spojují Ústecký a Liberecký kraj – dva sousední regiony, které dohromady nabízejí mimořádně pestrou část severu Česka. Řeka Labe tu proráží Českým středohořím a Labskými pískovci, na severu se zvedají Lužické a Jizerské hory a západní obzor uzavírá dlouhý hřeben Krušných hor. Mezi nimi leží skalní města, sopečné kužely, historická města, hrady, zámky, přehrady i krajina spojená se sklářstvím. Sever Čech tak není jen cílem horských výprav: je to území, kde se na krátké vzdálenosti střídají dramatické výhledy, průmyslové dědictví a klidná rekreační místa.',
    support: 'Mapa Europe Exploreru otevírá sever Česka v širším měřítku. Jde o turistický přehled oblasti, nikoli o oficiální správní hranici nebo samostatně vykreslený polygon.',
    cta: 'Prozkoumat Severní Čechy na mapě',
    areasHeading: 'Oblasti, které stojí za objevování',
    intro: 'Severní Čechy se dají objevovat po jednotlivých oblastech. Každá má jiný charakter – od pískovcových soutěsek po horské hřebeny a jezerní rekreaci.',
    areas: [
      ['České Švýcarsko a Labské pískovce', 'Pískovcová skalní města, hluboké soutěsky a Pravčická brána nad krajinou u Hřenska.'],
      ['České středohoří a Porta Bohemica', 'Sopečné kužely, vinice a vyhlídky nad Labem v krajině, kterou řeka rozděluje do výrazných svahů.'],
      ['Krušné hory a Podkrušnohoří', 'Horské pláně, lesy a hornická krajina s památkami připomínajícími staletí těžby.'],
      ['Jizerské a Lužické hory', 'Horské louky, rozhledny, lesní cesty, sklářská tradice a výrazná silueta Ještědu nad Libercem.'],
      ['Máchův kraj', 'Máchovo jezero, borové lesy, pískovcové útvary a hrady v krajině spojené s romantickou tradicí.'],
      ['Křišťálové údolí', 'Sklářská a šperkařská tradice Liberecka a Jablonecka propojuje dílny, muzea, školy i současné tvůrce.']
    ],
    placesHeading: 'Města s průvodcem Europe Explorer',
    placesIntro: "Průvodce městy a dalšími cíli v obou krajích postupně rozšiřujeme. Pokračovat můžete do Ústí nad Labem, Chomutova, Kadaně, Žatce, Loun, Litoměřic, Děčína, České Lípy i Liberce. Pokračovat můžete také do Frýdlantu, historického města pod hradem a renesančním zámkem. Do průvodce nově patří také Jablonec nad Nisou, město skla a bižuterie. Do průvodce nově patří také Turnov, srdce Českého ráje a město českých granátů.",
    cards: [['Ústí nad Labem', 'Město nad Labem pod výšinami Českého středohoří.', '/places/czechia/usti-nad-labem'], ['Chomutov', 'Historické město s komendou německých rytířů a Kamencovým jezerem.', '/places/czechia/chomutov'], ['Kadaň', 'Středověké královské město s hradem, hradbami a Katovou uličkou.', '/places/czechia/kadan'], ['Žatec', 'Královské město s chmelařskou tradicí a krajinou UNESCO.', '/places/czechia/zatec'], ['Louny', 'Královské město na Ohři s pozdně gotickým chrámem sv. Mikuláše.', '/places/czechia/louny'], ['Litoměřice', 'Královské město na soutoku Labe a Ohře s katedrálou sv. Štěpána.', '/places/czechia/litomerice'], ['Děčín', 'Zámek nad soutokem Labe a Ploučnice, Pastýřská stěna a vstup do Labského kaňonu.', '/places/czechia/decin'], ['Česká Lípa', 'Město s hradem Lipý, renesančním Červeným domem a valdštejnským klášterem.', '/places/czechia/ceska-lipa'], ['Liberec', 'Historické textilní centrum pod Ještědem s novorenesanční radnicí.', '/places/czechia/liberec'], ['Frýdlant', 'Historické město s hradem, renesančním zámkem a valdštejnskou Terra Felix.', '/places/czechia/frydlant'], ['Jablonec nad Nisou', 'Světové centrum skla a bižuterie s Novou radnicí a přehradou Mšeno.', '/places/czechia/jablonec-nad-nisou'], ['Turnov', 'Srdce Českého ráje a historické centrum broušení drahokamů a šperků s českými granáty.', '/places/czechia/turnov'], ['Semily', 'Srdce Horního Pojizeří s kostelem sv. Petra a Pavla, Jíloveckými roubenkami a příběhy Riegra a Olbrachta.', '/places/czechia/semily'], ['Rumburk', 'Město ve Šluknovském výběžku s barokní Loretou, podstávkovými domy a rozhlednou na Dymníku.', '/places/czechia/rumburk']],
    back: 'Zpět na Českou republiku'
  },
  de: {
    locale: 'de_DE', eyebrow: 'TSCHECHIEN · NORDBÖHMEN', tag: 'TOURISTISCHE REGION',
    title: 'Nordböhmen – Felsenstädte, Gebirge, Elbe und historische Orte | Europe Explorer',
    description: 'Entdecken Sie Nordböhmen mit der Böhmischen Schweiz, dem Elbsandsteingebirge, dem Böhmischen Mittelgebirge, Erzgebirge und Isergebirge.',
    kicker: 'Eine Landschaft aus Felsentoren, Vulkankegeln und Bergwäldern',
    hook: 'Nordböhmen ist keine einheitliche Verwaltungseinheit. Als touristische Region verbindet es die Aussiger und die Reichenberger Region – zwei benachbarte Landesteile mit einer außergewöhnlich abwechslungsreichen Landschaft. Die Elbe durchbricht das Böhmische Mittelgebirge und das Elbsandsteingebirge; weiter nördlich erheben sich Lausitzer und Isergebirge, während sich im Westen das Erzgebirge entlangzieht. Dazwischen liegen Felsenstädte, vulkanische Kegel, historische Städte, Burgen, Schlösser, Stauseen und Orte mit einer langen Glastradition. Nordböhmen ist deshalb weit mehr als ein Ziel für Bergwanderungen: Auf engem Raum treffen eindrucksvolle Aussichten, industrielles Erbe und ruhige Erholungslandschaften aufeinander.',
    support: 'Die Europe-Explorer-Karte öffnet den Norden Tschechiens in einer überregionalen Ansicht. Sie zeigt eine touristische Region, keine amtliche Verwaltungsgrenze und kein eigenes Grenzpolygon.',
    cta: 'Nordböhmen auf der Karte entdecken',
    areasHeading: 'Landschaften, die es zu entdecken lohnt',
    intro: 'Nordböhmen lässt sich in mehreren Landschaftsräumen entdecken. Jeder besitzt seinen eigenen Charakter – von Sandsteinschluchten bis zu Gebirgskämmen und Seenlandschaften.',
    areas: [
      ['Böhmische Schweiz und Elbsandsteingebirge', 'Sandsteinfelsen, tiefe Schluchten und das Prebischtor oberhalb der Landschaft bei Herrnskretschen.'],
      ['Böhmisches Mittelgebirge und Porta Bohemica', 'Vulkankegel, Weinberge und Aussichten über die Elbe in einer markanten Flusslandschaft.'],
      ['Erzgebirge und Vorland', 'Hochflächen, Wälder und Bergbaulandschaften mit Zeugnissen einer jahrhundertealten Montangeschichte.'],
      ['Iser- und Lausitzer Gebirge', 'Bergwiesen, Aussichtstürme, Waldwege, Glastradition und die Silhouette des Jeschken über Reichenberg.'],
      ['Mácha-Region', 'Der Mácha-See, Kiefernwälder, Sandsteinformationen und Burgen in einer romantisch geprägten Landschaft.'],
      ['Kristalltal', 'Die Glas- und Schmucktradition der Region Liberec und Gablonz verbindet Werkstätten, Museen, Schulen und Kunsthandwerker.']
    ],
    placesHeading: 'Städte mit einem Europe-Explorer-Reiseführer',
    placesIntro: "Wir erweitern die Reiseführer zu Städten und Zielen in beiden Regionen schrittweise. Entdecken Sie bereits Aussig an der Elbe, Komotau, Kaaden, Saaz, Laun, Leitmeritz, Tetschen und Reichenberg. Entdecken Sie auch Friedland mit seiner mittelalterlichen Burg und dem Renaissance-Schloss. Neu im Reiseführer ist auch Gablonz, die Stadt des Glases und Schmucks. Neu im Reiseführer ist auch Turnov, das Herz des Böhmischen Paradieses und die Stadt der böhmischen Granatschmuckkunst.",
    cards: [['Aussig an der Elbe', 'Eine Stadt an der Elbe am Fuß des Böhmischen Mittelgebirges.', '/places/czechia/usti-nad-labem'], ['Komotau', 'Eine historische Stadt mit Ordenskommende und Alaunsee.', '/places/czechia/chomutov'], ['Kaaden', 'Eine mittelalterliche Königsstadt mit Burg, Stadtmauer und Henkergässchen.', '/places/czechia/kadan'], ['Saaz', 'Königsstadt mit Hopfentradition und UNESCO-Kulturlandschaft.', '/places/czechia/zatec'], ['Laun', 'Königsstadt an der Eger mit spätgotischer St.-Nikolaus-Kirche.', '/places/czechia/louny'], ['Leitmeritz', 'Königsstadt am Zusammenfluss von Elbe und Eger mit der St.-Stephans-Kathedrale.', '/places/czechia/litomerice'], ['Tetschen', 'Schloss am Zusammenfluss von Elbe und Polzen, Schäferwand und Tor zum Elbtal.', '/places/czechia/decin'], ['Böhmisch Leipa', 'Eine Stadt mit der Wasserburg Lipý, dem Renaissancebau Rotes Haus und dem Wallenstein-Kloster.', '/places/czechia/ceska-lipa'], ['Reichenberg', 'Historisches Textilzentrum am Fuß des Jeschken mit prächtigem Rathaus.', '/places/czechia/liberec'], ['Friedland', 'Historische Stadt mit Burg, Renaissance-Schloss und Wallensteins Terra Felix.', '/places/czechia/frydlant'], ['Gablonz an der Neiße', 'Weltbekanntes Zentrum für Glas und Schmuck mit Neuem Rathaus und Mšeno-Stausee.', '/places/czechia/jablonec-nad-nisou'], ['Turnau', 'Das Herz des Böhmischen Paradieses und ein historisches Zentrum für Edelsteinschliff und Granatschmuck.', '/places/czechia/turnov'], ['Semily', 'Das Herz des oberen Isertals mit der Kirche St. Peter und Paul, historischen Blockhäusern und den Geschichten von Rieger und Olbracht.', '/places/czechia/semily'], ['Rumburk', 'Grenzstadt im Schluckenauer Zipfel mit barocker Loreto-Kapelle, Umgebindehäusern und Aussichtsturm auf dem Dymník.', '/places/czechia/rumburk']],
    back: 'Zurück zu Tschechien'
  },
  en: {
    locale: 'en_US', eyebrow: 'CZECHIA · NORTHERN BOHEMIA', tag: 'TRAVEL REGION',
    title: 'Northern Bohemia – rock landscapes, mountains, the Elbe and historic towns | Europe Explorer',
    description: 'Explore Northern Bohemia: Bohemian Switzerland, the Elbe Sandstone Mountains, Bohemian Central Uplands, Ore and Jizera Mountains, Ještěd and Lake Mácha.',
    kicker: 'A landscape of sandstone gateways, volcanic hills and mountain forests',
    hook: 'Northern Bohemia is not a single administrative region. As a travel area, it brings together the Ústí nad Labem and Liberec regions – neighbouring parts of Czechia with an unusually varied landscape. The Elbe cuts through the Bohemian Central Uplands and the Elbe Sandstone Mountains; farther north rise the Lusatian and Jizera Mountains, while the long ridge of the Ore Mountains frames the west. Between them are sandstone rock cities, volcanic cones, historic towns, castles, reservoirs and places shaped by centuries of glassmaking. Northern Bohemia is therefore more than a destination for mountain walks: dramatic viewpoints, industrial heritage and peaceful holiday landscapes sit remarkably close together.',
    support: 'The Europe Explorer map opens on northern Czechia at a regional scale. This is a travel overview, not an official administrative region or a separately drawn boundary polygon.',
    cta: 'Explore Northern Bohemia on the map',
    areasHeading: 'Areas worth discovering',
    intro: 'Northern Bohemia is best explored through its distinct subregions. Each has a different feel, from sandstone gorges to mountain ridges and lakeside escapes.',
    areas: [
      ['Bohemian Switzerland and the Elbe Sandstones', 'Sandstone rock cities, deep gorges and the Pravčická Gate above the landscape around Hřensko.'],
      ['Bohemian Central Uplands and Porta Bohemica', 'Volcanic hills, vineyards and views over the Elbe in a dramatic river landscape.'],
      ['Ore Mountains and their foothills', 'Open uplands, forests and mining landscapes marked by centuries of mineral extraction.'],
      ['Jizera and Lusatian Mountains', 'Mountain meadows, lookout towers, forest trails, glassmaking heritage and the distinctive Ještěd ridge above Liberec.'],
      ['Mácha’s Region', 'Lake Mácha, pine forests, sandstone formations and castles in a landscape associated with Czech Romanticism.'],
      ['Crystal Valley', 'The glassmaking and jewellery heritage of the Liberec and Jablonec area connects workshops, museums, schools and contemporary makers.']
    ],
    placesHeading: 'Cities with a Europe Explorer guide',
    placesIntro: "We are gradually expanding our guides to towns and destinations across both regions. Explore Ústí nad Labem, Chomutov, Kadaň, Žatec, Louny, Litoměřice, Děčín, Česká Lípa and Liberec. You can also explore Frýdlant, a historic town beneath its medieval castle and Renaissance château. The guide now also includes Jablonec nad Nisou, the city of glass and jewellery. The guide now also includes Turnov, the heart of Bohemian Paradise and a historic centre of Czech garnet craftsmanship.",
    cards: [['Ústí nad Labem', 'A city on the Elbe beneath the heights of the Bohemian Central Uplands.', '/places/czechia/usti-nad-labem'], ['Chomutov', 'A historic town with a Teutonic commandery and Alum Lake.', '/places/czechia/chomutov'], ['Kadaň', 'A medieval royal town with a castle, fortifications and Executioner’s Lane.', '/places/czechia/kadan'], ['Žatec', 'A royal town shaped by hops and a UNESCO-listed landscape.', '/places/czechia/zatec'], ['Louny', 'Ciudad real junto al Ohře con una iglesia gótica tardía excepcional.', '/places/czechia/louny'], ['Litoměřice', 'Ciudad real en la confluencia del Elba y el Ohře, con la catedral de San Esteban.', '/places/czechia/litomerice'], ['Děčín', 'A castle above the Elbe–Ploučnice confluence, Shepherd’s Wall and gateway to the Elbe canyon.', '/places/czechia/decin'], ['Česká Lípa', 'A historic town with Lipý Castle, the Renaissance Red House and Wallenstein’s monastery.', '/places/czechia/ceska-lipa'], ['Liberec', 'A historic textile city beneath Ještěd, crowned by its Neo-Renaissance Town Hall.', '/places/czechia/liberec'], ['Frýdlant', 'A historic town with a medieval castle, Renaissance château and Wallenstein’s Terra Felix.', '/places/czechia/frydlant'], ['Jablonec nad Nisou', 'A world-renowned glass and jewellery centre with its landmark town hall and Mšeno Reservoir.', '/places/czechia/jablonec-nad-nisou'], ['Turnov', 'The heart of Bohemian Paradise and a historic centre of gemstone cutting and Czech garnet jewellery.', '/places/czechia/turnov'], ['Semily', 'The heart of the Upper Jizera region, with its Neo-Romanesque church, traditional timber houses and the stories of Rieger and Olbracht.', '/places/czechia/semily'], ['Rumburk', 'A borderland town with a Baroque Loreto Chapel, traditional timber houses and a lookout tower on Dymník Hill.', '/places/czechia/rumburk']],
    back: 'Back to Czechia'
  },
  es: {
    locale: 'es_ES', eyebrow: 'CHEQUIA · BOHEMIA DEL NORTE', tag: 'REGIÓN TURÍSTICA',
    title: 'Bohemia del Norte – paisajes rocosos, montañas, Elba y ciudades históricas | Europe Explorer',
    description: 'Descubre Bohemia del Norte: la Suiza Checa, los Montes de Arenisca del Elba, las montañas Jizera y Krušné, Ještěd y el lago Mácha.',
    kicker: 'Un paisaje de puertas de roca, colinas volcánicas y bosques de montaña',
    hook: 'Bohemia del Norte no es una única región administrativa. Como territorio turístico reúne las regiones de Ústí nad Labem y Liberec, dos zonas vecinas de Chequia con una diversidad paisajística excepcional. El río Elba atraviesa las Tierras Altas Centrales de Bohemia y los Montes de Arenisca del Elba; más al norte se elevan las montañas Lužické y Jizerské, mientras que los Montes Metálicos dibujan el horizonte occidental. Entre ellos aparecen ciudades de roca, conos volcánicos, localidades históricas, castillos, embalses y lugares marcados por siglos de tradición vidriera. El norte de Bohemia ofrece mucho más que excursiones de montaña: miradores espectaculares, patrimonio industrial y tranquilos destinos de descanso conviven a poca distancia.',
    support: 'El mapa de Europe Explorer se abre sobre el norte de Chequia a escala regional. Es una visión turística, no una región administrativa oficial ni un polígono fronterizo independiente.',
    cta: 'Explorar Bohemia del Norte en el mapa',
    areasHeading: 'Zonas que merece la pena descubrir',
    intro: 'Bohemia del Norte se descubre a través de sus distintas zonas, desde gargantas de arenisca hasta cordilleras y paisajes lacustres.',
    areas: [
      ['Suiza Checa y areniscas del Elba', 'Ciudades rocosas de arenisca, gargantas profundas y la Puerta de Pravčice sobre el paisaje de Hřensko.'],
      ['Tierras Altas Centrales y Porta Bohemica', 'Colinas volcánicas, viñedos y miradores sobre el Elba en un paisaje fluvial espectacular.'],
      ['Montes Metálicos y sus estribaciones', 'Mesetas, bosques y paisajes mineros que conservan la huella de siglos de extracción.'],
      ['Montañas Jizera y Lužické', 'Prados de montaña, miradores, senderos forestales, tradición vidriera y la silueta de Ještěd sobre Liberec.'],
      ['Región de Mácha', 'El lago Mácha, pinares, formaciones de arenisca y castillos en un paisaje ligado al romanticismo checo.'],
      ['Valle del Cristal', 'La tradición del vidrio y la joyería de Liberec y Jablonec conecta talleres, museos, escuelas y creadores actuales.']
    ],
    placesHeading: 'Ciudades con guía de Europe Explorer',
    placesIntro: "Estamos ampliando poco a poco las guías de ciudades y destinos de ambas regiones. Descubre Ústí nad Labem, Chomutov, Kadaň, Žatec, Louny, Litoměřice, Děčín, Česká Lípa y Liberec. También puedes descubrir Frýdlant, una ciudad histórica bajo su castillo medieval y palacio renacentista.La guía incluye ahora también Jablonec nad Nisou, la ciudad del vidrio y la bisutería. La guía incluye ahora también Turnov, el corazón del Paraíso de Bohemia y un centro histórico de la artesanía del granate checo.",
    cards: [['Ústí nad Labem', 'Una ciudad junto al Elba bajo las alturas de las Tierras Altas Centrales de Bohemia.', '/places/czechia/usti-nad-labem'], ['Chomutov', 'Una ciudad histórica con una encomienda teutónica y un lago de alumbre.', '/places/czechia/chomutov'], ['Kadaň', 'Una ciudad real medieval con castillo, murallas y el Callejón del Verdugo.', '/places/czechia/kadan'], ['Žatec', 'Ciudad real marcada por el lúpulo y un paisaje declarado Patrimonio Mundial por la UNESCO.', '/places/czechia/zatec'], ['Louny', 'Ville royale sur l’Ohře avec une remarquable église gothique tardive.', '/places/czechia/louny'], ['Litoměřice', 'Cité royale au confluent de l’Elbe et de l’Ohře, dominée par la cathédrale Saint-Étienne.', '/places/czechia/litomerice'], ['Děčín', 'Castillo sobre la confluencia del Elba y el Ploučnice, Muro del Pastor y puerta al cañón del Elba.', '/places/czechia/decin'], ['Česká Lípa', 'Una ciudad histórica con el castillo de Lipý, la Casa Roja renacentista y el monasterio de Wallenstein.', '/places/czechia/ceska-lipa'], ['Liberec', 'Ciudad textil histórica bajo Ještěd, con un ayuntamiento neorrenacentista.', '/places/czechia/liberec'], ['Frýdlant', 'Una ciudad histórica con castillo medieval, palacio renacentista y la Terra Felix de Wallenstein.', '/places/czechia/frydlant'], ['Jablonec nad Nisou', 'Centro internacional del vidrio y la bisutería, con su ayuntamiento y el embalse de Mšeno.', '/places/czechia/jablonec-nad-nisou'], ['Turnov', 'El corazón del Paraíso de Bohemia y un centro histórico de talla de gemas y joyería con granates checos.', '/places/czechia/turnov'], ['Semily', 'El corazón del Alto Pojizeří, con su iglesia neorrománica, casas tradicionales de madera y las historias de Rieger y Olbracht.', '/places/czechia/semily'], ['Rumburk', 'Ciudad fronteriza con una capilla barroca de Loreto, casas tradicionales y una torre mirador en Dymník.', '/places/czechia/rumburk']],
    back: 'Volver a Chequia'
  },
  fr: {
    locale: 'fr_FR', eyebrow: 'TCHÉQUIE · BOHÊME DU NORD', tag: 'RÉGION TOURISTIQUE',
    title: 'Bohême du Nord – paysages rocheux, montagnes, Elbe et villes historiques | Europe Explorer',
    description: 'Découvrez la Bohême du Nord : Suisse bohémienne, monts gréseux de l’Elbe, monts Métallifères et monts Jizera, Ještěd et lac Mácha.',
    kicker: 'Un paysage de portes rocheuses, de collines volcaniques et de forêts de montagne',
    hook: 'La Bohême du Nord ne constitue pas une seule région administrative. En tant que destination touristique, elle réunit les régions d’Ústí nad Labem et de Liberec, deux territoires voisins de Tchéquie aux paysages remarquablement variés. L’Elbe traverse les hautes terres centrales de Bohême et les monts gréseux de l’Elbe ; plus au nord s’élèvent les monts de Lusace et de Jizera, tandis que la longue crête des monts Métallifères ferme l’horizon occidental. Entre ces reliefs se succèdent cités de grès, cônes volcaniques, villes historiques, châteaux, retenues d’eau et lieux marqués par des siècles de savoir-faire verrier. Panoramas spectaculaires, patrimoine industriel et lieux de villégiature paisibles se côtoient à faible distance.',
    support: 'La carte Europe Explorer s’ouvre sur le nord de la Tchéquie à l’échelle régionale. Il s’agit d’un aperçu touristique, et non d’une région administrative officielle ou d’un polygone frontalier indépendant.',
    cta: 'Explorer la Bohême du Nord sur la carte',
    areasHeading: 'Des territoires à découvrir',
    intro: 'La Bohême du Nord se découvre par grands ensembles paysagers, des gorges de grès aux crêtes montagneuses et aux paysages lacustres.',
    areas: [
      ['Suisse bohémienne et grès de l’Elbe', 'Cités rocheuses de grès, gorges profondes et porte de Pravčice au-dessus des paysages de Hřensko.'],
      ['Hautes terres centrales et Porta Bohemica', 'Collines volcaniques, vignobles et points de vue sur l’Elbe dans un paysage fluvial spectaculaire.'],
      ['Monts Métallifères et piémont', 'Plateaux, forêts et paysages miniers marqués par des siècles d’extraction.'],
      ['Monts Jizera et de Lusace', 'Prairies d’altitude, belvédères, chemins forestiers, tradition verrière et silhouette du Ještěd au-dessus de Liberec.'],
      ['Région de Mácha', 'Lac Mácha, forêts de pins, formations de grès et châteaux dans un paysage associé au romantisme tchèque.'],
      ['Vallée du Cristal', 'Le patrimoine du verre et de la bijouterie autour de Liberec et Jablonec relie ateliers, musées, écoles et créateurs contemporains.']
    ],
    placesHeading: 'Villes avec un guide Europe Explorer',
    placesIntro: "Nous enrichissons progressivement les guides des villes et destinations des deux régions. Découvrez Ústí nad Labem, Chomutov, Kadaň, Žatec, Louny, Litoměřice, Děčín, Česká Lípa et Liberec. Découvrez également Frýdlant, ville historique dominée par son château médiéval et son palais Renaissance.Le guide présente désormais aussi Jablonec nad Nisou, la ville du verre et de la bijouterie. Le guide présente désormais aussi Turnov, cœur du Paradis de Bohême et centre historique du travail du grenat tchèque.",
    cards: [['Ústí nad Labem', 'Une ville sur l’Elbe au pied des hauteurs centrales de Bohême.', '/places/czechia/usti-nad-labem'], ['Chomutov', 'Une ville historique avec une ancienne commanderie teutonique et un lac d’alun.', '/places/czechia/chomutov'], ['Kadaň', 'Une cité royale médiévale avec château, remparts et ruelle du Bourreau.', '/places/czechia/kadan'], ['Žatec', 'Ville royale façonnée par le houblon et un paysage inscrit à l’UNESCO.', '/places/czechia/zatec'], ['Louny', 'Città regia sull’Ohře con una notevole chiesa tardogotica.', '/places/czechia/louny'], ['Litoměřice', 'Città reale alla confluenza tra Elba e Ohře, dominata dalla cattedrale di Santo Stefano.', '/places/czechia/litomerice'], ['Děčín', 'Château au confluent de l’Elbe et de la Ploučnice, mur du Berger et porte du canyon de l’Elbe.', '/places/czechia/decin'], ['Česká Lípa', 'Une ville historique avec le château de Lipý, la Maison rouge Renaissance et le monastère de Wallenstein.', '/places/czechia/ceska-lipa'], ['Liberec', 'Ancienne cité textile au pied du Ještěd, célèbre pour son hôtel de ville néo-Renaissance.', '/places/czechia/liberec'], ['Frýdlant', 'Une ville historique avec château médiéval, palais Renaissance et la Terra Felix de Wallenstein.', '/places/czechia/frydlant'], ['Jablonec nad Nisou', 'Centre international du verre et de la bijouterie, avec son hôtel de ville et le réservoir de Mšeno.', '/places/czechia/jablonec-nad-nisou'], ['Turnov', 'Le cœur du Paradis de Bohême et un centre historique de taille des gemmes et de joaillerie au grenat tchèque.', '/places/czechia/turnov'], ['Semily', 'Le cœur du Haut-Pojizeří, avec son église néoromane, ses maisons traditionnelles en bois et les histoires de Rieger et Olbracht.', '/places/czechia/semily'], ['Rumburk', 'Ville frontalière avec une chapelle baroque de Lorette, des maisons à colombages et une tour au Dymník.', '/places/czechia/rumburk']],
    back: 'Retour à la Tchéquie'
  },
  it: {
    locale: 'it_IT', eyebrow: 'CECHIA · BOEMIA SETTENTRIONALE', tag: 'REGIONE TURISTICA',
    title: 'Boemia settentrionale – paesaggi rocciosi, montagne, Elba e città storiche | Europe Explorer',
    description: 'Scopri la Boemia settentrionale: Svizzera Boema, montagne di arenaria dell’Elba, Monti Metalliferi e Jizera, Ještěd e lago Mácha.',
    kicker: 'Un paesaggio di porte rocciose, colline vulcaniche e foreste montane',
    hook: 'La Boemia settentrionale non è un’unica regione amministrativa. Come area turistica riunisce le regioni di Ústí nad Labem e Liberec, due territori confinanti della Cechia caratterizzati da paesaggi straordinariamente vari. L’Elba attraversa gli Altipiani centrali boemi e le montagne di arenaria dell’Elba; più a nord si innalzano i Monti Lusaziani e Jizera, mentre a ovest si distende la lunga dorsale dei Monti Metalliferi. Tra questi rilievi si trovano città di roccia, coni vulcanici, centri storici, castelli, bacini artificiali e luoghi legati a secoli di tradizione vetraria. Panorami spettacolari, patrimonio industriale e tranquille località di villeggiatura convivono a breve distanza.',
    support: 'La mappa di Europe Explorer si apre sulla Cechia settentrionale a scala regionale. È una panoramica turistica, non una regione amministrativa ufficiale né un poligono di confine autonomo.',
    cta: 'Esplora la Boemia settentrionale sulla mappa',
    areasHeading: 'Aree da scoprire',
    intro: 'La Boemia settentrionale si scopre attraverso le sue diverse aree, dalle gole di arenaria alle creste montuose e ai paesaggi lacustri.',
    areas: [
      ['Svizzera Boema e arenarie dell’Elba', 'Città rocciose di arenaria, gole profonde e la Porta di Pravčice sopra il paesaggio di Hřensko.'],
      ['Altipiani centrali boemi e Porta Bohemica', 'Colline vulcaniche, vigneti e punti panoramici sull’Elba in un paesaggio fluviale spettacolare.'],
      ['Monti Metalliferi e pedemontana', 'Altipiani, foreste e paesaggi minerari che conservano la memoria di secoli di estrazione.'],
      ['Monti Jizera e Lusaziani', 'Prati montani, torri panoramiche, sentieri nei boschi, tradizione del vetro e la sagoma dello Ještěd sopra Liberec.'],
      ['Regione di Mácha', 'Il lago Mácha, pinete, formazioni di arenaria e castelli in un paesaggio legato al romanticismo ceco.'],
      ['Valle del Cristallo', 'La tradizione del vetro e della gioielleria tra Liberec e Jablonec unisce laboratori, musei, scuole e creatori contemporanei.']
    ],
    placesHeading: 'Città con una guida Europe Explorer',
    placesIntro: "Stiamo ampliando gradualmente le guide delle città e delle destinazioni delle due regioni. Scopri Ústí nad Labem, Chomutov, Kadaň, Žatec, Louny, Litoměřice, Děčín, Česká Lípa e Liberec. Puoi scoprire anche Frýdlant, città storica dominata dal castello medievale e dal palazzo rinascimentale.La guida comprende ora anche Jablonec nad Nisou, la città del vetro e della bigiotteria. La guida comprende ora anche Turnov, il cuore del Paradiso Boemo e centro storico della lavorazione dei granati cechi.",
    cards: [['Ústí nad Labem', 'Una città sull’Elba ai piedi degli altipiani centrali boemi.', '/places/czechia/usti-nad-labem'], ['Chomutov', 'Una città storica con una commenda teutonica e un lago di allume.', '/places/czechia/chomutov'], ['Kadaň', 'Una città regia medievale con castello, mura e il Vicolo del Boia.', '/places/czechia/kadan'], ['Žatec', 'Città regia legata al luppolo e a un paesaggio patrimonio UNESCO.', '/places/czechia/zatec'], ['Louny', 'Koninklijke stad aan de Ohře met een bijzondere laatgotische kerk.', '/places/czechia/louny'], ['Litoměřice', 'Koninklijke stad aan de samenvloeiing van Elbe en Ohře, met de Sint-Stefanuskathedraal.', '/places/czechia/litomerice'], ['Děčín', 'Castello alla confluenza tra Elba e Ploučnice, Parete del Pastore e porta del canyon dell’Elba.', '/places/czechia/decin'], ['Česká Lípa', 'Una città storica con il castello di Lipý, la Casa Rossa rinascimentale e il monastero di Wallenstein.', '/places/czechia/ceska-lipa'], ['Liberec', 'Storica città tessile ai piedi dello Ještěd, con il municipio neorinascimentale.', '/places/czechia/liberec'], ['Frýdlant', 'Una città storica con castello medievale, palazzo rinascimentale e la Terra Felix di Wallenstein.', '/places/czechia/frydlant'], ['Jablonec nad Nisou', 'Centro internazionale del vetro e della bigiotteria, con il municipio e il bacino di Mšeno.', '/places/czechia/jablonec-nad-nisou'], ['Turnov', 'Il cuore del Paradiso Boemo e un centro storico del taglio delle gemme e della gioielleria con granati cechi.', '/places/czechia/turnov'], ['Semily', 'Il cuore dell’Alto Pojizeří, con la chiesa neoromanica, le case tradizionali in legno e le storie di Rieger e Olbracht.', '/places/czechia/semily'], ['Rumburk', 'Città di confine con la cappella barocca di Loreto, case tradizionali a graticcio e una torre sul Dymník.', '/places/czechia/rumburk']],
    back: 'Torna alla Cechia'
  },
  nl: {
    locale: 'nl_NL', eyebrow: 'TSJECHIË · NOORD-BOHEMEN', tag: 'TOERISTISCHE REGIO',
    title: 'Noord-Bohemen – rotslandschappen, bergen, de Elbe en historische steden | Europe Explorer',
    description: 'Ontdek Noord-Bohemen: Boheems Zwitserland, het Elbezandsteengebergte, het Boheems Middelgebergte, het Erts- en IJzergebergte, Ještěd en het Mácha-meer.',
    kicker: 'Een landschap van rotspoorten, vulkanische heuvels en bergbossen',
    hook: 'Noord-Bohemen is geen afzonderlijke bestuurlijke regio. Als toeristisch gebied verbindt het de regio’s Ústí nad Labem en Liberec, twee aangrenzende delen van Tsjechië met een uitzonderlijk afwisselend landschap. De Elbe snijdt door het Boheems Middelgebergte en het Elbezandsteengebergte; verder naar het noorden rijzen het Lausitzer en IJzergebergte op, terwijl de lange kam van het Ertsgebergte de westelijke horizon vormt. Daartussen liggen rotssteden, vulkanische kegels, historische plaatsen, kastelen, stuwmeren en gebieden met een eeuwenoude glasbewerkingstraditie. Indrukwekkende uitzichtpunten, industrieel erfgoed en rustige recreatiegebieden liggen dicht bij elkaar.',
    support: 'De kaart van Europe Explorer opent op Noord-Tsjechië op regionale schaal. Dit is een toeristisch overzicht, geen officiële bestuurlijke regio of afzonderlijk ingetekende grens.',
    cta: 'Ontdek Noord-Bohemen op de kaart',
    areasHeading: 'Gebieden die het ontdekken waard zijn',
    intro: 'Noord-Bohemen ontdek je via de verschillende landschappen, van zandsteengkloven tot bergruggen en meren.',
    areas: [
      ['Boheems Zwitserland en het Elbezandsteen', 'Zandstenen rotssteden, diepe kloven en de Pravčická-poort boven het landschap bij Hřensko.'],
      ['Boheems Middelgebergte en Porta Bohemica', 'Vulkanische heuvels, wijngaarden en uitzicht over de Elbe in een indrukwekkend rivierlandschap.'],
      ['Ertsgebergte en het voorland', 'Hoogvlaktes, bossen en mijnlandschappen met sporen van eeuwenlange winning.'],
      ['IJzergebergte en Lausitzer Gebergte', 'Bergweiden, uitkijktorens, bospaden, glastraditie en de herkenbare Ještěd boven Liberec.'],
      ['Mácha-gebied', 'Het Mácha-meer, dennenbossen, zandsteenformaties en kastelen in een landschap dat met de Tsjechische romantiek verbonden is.'],
      ['Kristalvallei', 'De glas- en sieradentraditie rond Liberec en Jablonec verbindt werkplaatsen, musea, scholen en hedendaagse makers.']
    ],
    placesHeading: 'Steden met een Europe Explorer-gids',
    placesIntro: "We breiden de gidsen voor steden en bestemmingen in beide regio’s geleidelijk uit. Ontdek Ústí nad Labem, Chomutov, Kadaň, Žatec, Louny, Litoměřice, Děčín, Böhmisch Leipa en Liberec. Ontdek ook Frýdlant, een historische stad onder het middeleeuwse kasteel en renaissancepaleis.Nieuw in de gids is ook Jablonec nad Nisou, de stad van glas en sieraden. Nieuw in de gids is ook Turnov, het hart van het Boheems Paradijs en een historisch centrum van Tsjechisch granaatambacht.",
    cards: [['Ústí nad Labem', 'Een stad aan de Elbe onder de hoogten van het Boheems Middelgebergte.', '/places/czechia/usti-nad-labem'], ['Chomutov', 'Een historische stad met een commanderij van de Duitse Orde en het Aluinmeer.', '/places/czechia/chomutov'], ['Kadaň', 'Een middeleeuwse koninklijke stad met kasteel, stadsmuren en de Beulsteeg.', '/places/czechia/kadan'], ['Žatec', 'Koninklijke stad van de hop met een UNESCO-cultuurlandschap.', '/places/czechia/zatec'], ['Louny', 'A royal town on the Ohře with a remarkable late-Gothic church.', '/places/czechia/louny'], ['Litoměřice', 'A royal town at the Elbe–Ohře confluence, crowned by St Stephen’s Cathedral.', '/places/czechia/litomerice'], ['Děčín', 'Kasteel aan de samenvloeiing van de Elbe en Ploučnice, Herderswand en toegang tot de Elbekloof.', '/places/czechia/decin'], ['Böhmisch Leipa', 'Een historische stad met kasteel Lipý, het renaissancegebouw het Rode Huis en het klooster van Wallenstein.', '/places/czechia/ceska-lipa'], ['Liberec', 'Historische textielstad onder Ještěd, met een neorenaissance-stadhuis.', '/places/czechia/liberec'], ['Frýdlant', 'Een historische stad met een middeleeuws kasteel, renaissancepaleis en Wallensteins Terra Felix.', '/places/czechia/frydlant'], ['Jablonec nad Nisou', 'Internationaal centrum voor glas en sieraden, met het Nieuwe Stadhuis en het stuwmeer van Mšeno.', '/places/czechia/jablonec-nad-nisou'], ['Turnov', 'Het hart van het Boheems Paradijs en een historisch centrum van edelsteenslijpen en Tsjechische granaatsieraden.', '/places/czechia/turnov'], ['Semily', 'Het hart van het Boven-Pojizeří, met de neoromaanse kerk, traditionele houten huizen en de verhalen van Rieger en Olbracht.', '/places/czechia/semily'], ['Rumburk', 'Grensstad met een barokke Loreto-kapel, vakwerkhuizen en een uitkijktoren op de Dymník.', '/places/czechia/rumburk']],
    back: 'Terug naar Tsjechië'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: String(CENTER.lat), lon: String(CENTER.lon), zoom: String(CENTER.zoom), lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const region = regionRegistry.regions.find(item => item.id === 'cz-north-bohemia')
  if (!region || region.record_status !== 'active' || region.publication_status !== 'source_implemented') {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristDestination', name: NAME, alternateName: ['Northern Bohemia', 'Nordböhmen', 'Bohemia del Norte', 'Bohême du Nord', 'Boemia settentrionale', 'Noord-Bohemen'], containedInPlace: { '@type': 'Country', name: 'Czechia' }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.eyebrow.split(' · ')[0], item: SITE + '/' + lang + '/places/czechia' },
      { '@type': 'ListItem', position: 2, name: NAME, item: canonical }
    ]}
  ]
  const areas = t.areas.map(([name, description]) => '<article class="area-card"><h3>' + escapeHtml(name) + '</h3><p>' + escapeHtml(description) + '</p></article>').join('')
  const cards = t.cards.map(([name, description, route]) => '<a class="place-card" href="/' + lang + route + '"><span class="place-name">' + escapeHtml(name) + '</span><span class="place-arrow" aria-hidden="true">↗</span></a>').join('')

  const css = [
    "@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');",
    ":root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}",
    ".topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}",
    ".hero{position:relative;overflow:hidden;min-height:500px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:850px;position:relative;z-index:2}.eyebrow,.kicker,.visual-label{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.kicker{margin-top:27px;color:#9aabb7}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.map-support{max-width:790px;color:#9eafb9;font-size:14px;line-height:1.7;margin:18px 0 0}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible,.place-card:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span{font-size:19px}",
    ".art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid-lines{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font:9px 'DM Mono',monospace;letter-spacing:1px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}",
    ".content{padding:48px clamp(24px,10vw,160px) 74px}.section-heading{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:850px}.area-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.area-card{padding:18px 17px;border:1px solid #2b4052;border-radius:4px;background:linear-gradient(145deg,#172b3e,#142437);min-height:140px}.area-card h3{font:600 14px/1.4 Manrope,sans-serif;color:#f0eee8;margin:0 0 9px}.area-card p{font-size:13px;line-height:1.65;color:#aab7c0;margin:0}.places{padding-top:46px}.place-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;max-width:1080px}.place-card{position:relative;display:flex;align-items:center;min-height:50px;padding:11px 38px 11px 15px;border:1px solid #795c3e;border-radius:4px;background:linear-gradient(110deg,#1a2c3d,#172638);color:#f0eee8;text-decoration:none;transition:border-color .15s,transform .15s}.place-card:hover{border-color:#f2a65a;transform:translateY(-2px)}.place-name{font:600 14px Manrope,sans-serif}.place-arrow{position:absolute;right:14px;top:50%;transform:translateY(-50%);color:#f2a65a;font-size:18px}",
    ".foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}",
    "@media(max-width:950px){.art{right:-55px;opacity:.26}.area-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.place-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}",
    "@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.68}.art{right:-155px;top:52%;opacity:.18}.cta{width:100%;min-width:0}.content{padding:38px 23px 52px}.area-grid{grid-template-columns:1fr;gap:8px}.area-card{min-height:0;padding:15px}.places{padding-top:34px}.place-grid{grid-template-columns:1fr}.place-card{padding:10px 32px 10px 12px}.place-name{font-size:13px}.foot{align-items:flex-start;flex-direction:column}}"
  ].join('')

  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '">',
    '<meta name="twitter:card" content="summary">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>' + css + '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="copy"><nav class="eyebrow" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(t.eyebrow.split(' · ')[0]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(t.eyebrow.split(' · ')[1]) + '</span></nav><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>' + escapeHtml(NAME) + '</h1><p class="hook">' + escapeHtml(t.hook) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">' + escapeHtml(t.tag) + '</span><span class="visual-label b">50.72° N · 14.20° E</span></div></section>',
    '<section class="content" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">' + escapeHtml(t.areasHeading) + '</h2><p class="section-intro">' + escapeHtml(t.intro) + '</p><div class="area-grid">' + areas + '</div>',
    '<div class="places"><h2 class="section-heading" id="places-heading">' + escapeHtml(t.placesHeading) + '</h2><p class="section-intro">' + escapeHtml(t.placesIntro) + '</p><div class="place-grid">' + cards + '</div></div></section></main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
