export const SUPPORTED_DESTINATION_LOCALES = Object.freeze(['cs', 'de', 'en', 'es', 'fr', 'it', 'nl'])

/**
 * Destination pages already aligned with the current editorial/visual contract.
 * Add a route here only after its seven localized SSR variants satisfy the
 * contract. Legacy pages remain publishable while they are migrated.
 */
export const CURRENT_DESTINATION_PAGES = Object.freeze([
  { file: 'czechia/bezdez.js', slug: '/places/czechia/bezdez', name: 'Hrad Bezděz', lat: '50.5390411', lon: '14.7198908', entityType: 'TouristAttraction' },
  { file: 'czechia/hrensko.js', slug: '/places/czechia/hrensko', name: 'Hřensko', lat: '50.8744056', lon: '14.2425028', mapLat: '50.8744056', mapLon: '14.2425028', entityType: 'Place' },
  { file: 'czechia/pravcicka-brana.js', slug: '/places/czechia/pravcicka-brana', name: 'Pravčická brána', lat: '50.883978', lon: '14.281381', mapLat: '50.883978', mapLon: '14.281381', entityType: 'Landform' },
  { file: 'czechia/jilemnice.js', slug: '/places/czechia/jilemnice', name: 'Jilemnice', lat: '50.60901', lon: '15.50669' },
  { file: 'czechia/lysa-nad-labem.js', slug: '/places/czechia/lysa-nad-labem', name: 'Lysá nad Labem', lat: '50.201886', lon: '14.839581' },
  { file: 'czechia/tyn-nad-vltavou.js', slug: '/places/czechia/tyn-nad-vltavou', name: 'Týn nad Vltavou', lat: '49.2231932', lon: '14.4212106' },
  { file: 'czechia/litvinov.js', slug: '/places/czechia/litvinov', name: 'Litvínov', lat: '50.599369', lon: '13.613830', entityType: 'City' },
  { file: 'czechia/duchcov.js', slug: '/places/czechia/duchcov', name: 'Duchcov', lat: '50.6021667', lon: '13.7446031', entityType: 'City' },
  { file: 'czechia/bilina.js', slug: '/places/czechia/bilina', name: 'Bílina', lat: '50.54854', lon: '13.77536', entityType: 'City' },
  { file: 'czechia/lovosice.js', slug: '/places/czechia/lovosice', name: 'Lovosice', lat: '50.5152742', lon: '14.0510895', mapLat: '50.51527', mapLon: '14.05109', entityType: 'City' },
  { file: 'czechia/klasterec-nad-ohri.js', slug: '/places/czechia/klasterec-nad-ohri', name: 'Klášterec nad Ohří', lat: '50.3846367', lon: '13.1711136', mapLat: '50.38464', mapLon: '13.17111', entityType: 'City' },
  { file: 'czechia/terezin.js', slug: '/places/czechia/terezin', name: 'Terezín', lat: '50.5107181', lon: '14.1497106', mapLat: '50.51072', mapLon: '14.14971', entityType: 'City' },
  { file: 'czechia/podborany.js', slug: '/places/czechia/podborany', name: 'Podbořany', lat: '50.22947', lon: '13.41199', entityType: 'City' },
  { file: 'czechia/bechyne.js', slug: '/places/czechia/bechyne', name: 'Bechyně', lat: '49.2953', lon: '14.4687' },
  { file: 'czechia/veseli-nad-luznici.js', slug: '/places/czechia/veseli-nad-luznici', name: 'Veselí nad Lužnicí', lat: '49.1874', lon: '14.6990' },
  { file: 'austria/belvedere.js', slug: '/places/austria/belvedere', name: 'Belvedere', lat: '48.1915', lon: '16.3808', mapLat: '48.1915', mapLon: '16.3808', entityType: 'TouristAttraction' },
  { file: 'austria/stephansdom.js', slug: '/places/austria/stephansdom', name: 'St. Stephen’s Cathedral', lat: '48.208333', lon: '16.372778', mapLat: '48.2084', mapLon: '16.3730', entityType: 'TouristAttraction' },
  { file: 'austria/hofburg.js', slug: '/places/austria/hofburg', name: 'Hofburg', lat: '48.2066', lon: '16.3665', entityType: 'TouristAttraction' },
  { file: 'italy/prato.js', slug: '/places/italy/prato', name: 'Prato', lat: '43.8808', lon: '11.0967', mapLat: '43.88209', mapLon: '11.097585' },
  { file: 'italy/rome.js', slug: '/places/italy/rome', name: 'Rome', lat: '41.9009', lon: '12.4833', mapLat: '41.9009', mapLon: '12.4833' },
  { file: 'italy/rome/colosseum.js', slug: '/places/italy/rome/colosseum', name: 'Colosseum', lat: '41.8902', lon: '12.4922', entityType: 'TouristAttraction' },
  { file: 'italy/rome/pantheon.js', slug: '/places/italy/rome/pantheon', name: 'Pantheon', lat: '41.898996', lon: '12.476993', entityType: 'TouristAttraction' },
  { file: 'italy/rome/roman-forum.js', slug: '/places/italy/rome/roman-forum', name: 'Roman Forum', lat: '41.892461', lon: '12.483667', entityType: 'TouristAttraction' },
  { file: 'italy/rome/piazza-navona.js', slug: '/places/italy/rome/piazza-navona', name: 'Piazza Navona', lat: '41.899004', lon: '12.473061', entityType: 'TouristAttraction' },
  { file: 'italy/rome/vatican-museums.js', slug: '/places/italy/rome/vatican-museums', name: 'Vatican Museums', lat: '41.906994', lon: '12.453481', entityType: 'TouristAttraction' },
  { file: 'italy/rome/st-peters-basilica.js', slug: '/places/italy/rome/st-peters-basilica', name: 'St Peter’s Basilica', lat: '41.902236', lon: '12.456911', entityType: 'TouristAttraction' },
  { file: 'italy/rome/st-peters-square.js', slug: '/places/italy/rome/st-peters-square', name: 'St Peter’s Square', lat: '41.9022', lon: '12.4565', entityType: 'TouristAttraction' },
  { file: 'italy/rome/spanish-steps.js', slug: '/places/italy/rome/spanish-steps', name: 'Spanish Steps', lat: '41.9061', lon: '12.4828', entityType: 'TouristAttraction' },
  { file: 'italy/rome/santa-maria-maggiore.js', slug: '/places/italy/rome/santa-maria-maggiore', name: 'Santa Maria Maggiore', lat: '41.897515', lon: '12.499443', entityType: 'TouristAttraction' },
  { file: 'italy/rome/trastevere.js', slug: '/places/italy/rome/trastevere', name: 'Trastevere', lat: '41.8897', lon: '12.4692', entityType: 'Place' },
  { file: 'italy/rome/sistine-chapel.js', slug: '/places/italy/rome/sistine-chapel', name: 'Sistine Chapel', lat: '41.903056', lon: '12.454444', entityType: 'TouristAttraction' },
  { file: 'italy/tivoli.js', slug: '/places/italy/tivoli', name: 'Tivoli', lat: '41.96309', lon: '12.79972', mapLat: '41.96309', mapLon: '12.79972' },
  { file: 'italy/cerveteri.js', slug: '/places/italy/cerveteri', name: 'Cerveteri', lat: '41.998362', lon: '12.099153', mapLat: '41.998362', mapLon: '12.099153' },
  { file: 'italy/ladispoli.js', slug: '/places/italy/ladispoli', name: 'Ladispoli', lat: '41.95372', lon: '12.07346', mapLat: '41.95372', mapLon: '12.07346' },
  { file: 'italy/bracciano.js', slug: '/places/italy/bracciano', name: 'Bracciano', lat: '42.10305', lon: '12.17600', mapLat: '42.10305', mapLon: '12.17600' },
  { file: 'italy/civitavecchia.js', slug: '/places/italy/civitavecchia', name: 'Civitavecchia', lat: '42.0934', lon: '11.7921', mapLat: '42.09340', mapLon: '11.79210' },
  { file: 'italy/santa-marinella.js', slug: '/places/italy/santa-marinella', name: 'Santa Marinella', lat: '42.03474', lon: '11.87017', mapLat: '42.03474', mapLon: '11.87017' },
  { file: 'italy/fiumicino.js', slug: '/places/italy/fiumicino', name: 'Fiumicino', lat: '41.7706', lon: '12.2050', mapLat: '41.7706', mapLon: '12.2050' },
  { file: 'italy/castel-gandolfo.js', slug: '/places/italy/castel-gandolfo', name: 'Castel Gandolfo', lat: '41.747147', lon: '12.650297', mapLat: '41.747147', mapLon: '12.650297', entityType: 'City' },
  { file: 'italy/albano-laziale.js', slug: '/places/italy/albano-laziale', name: 'Albano Laziale', lat: '41.73105', lon: '12.65813', mapLat: '41.73105', mapLon: '12.65813', entityType: 'City' },
  { file: 'italy/frascati.js', slug: '/places/italy/frascati', name: 'Frascati', lat: '41.80766', lon: '12.68034', mapLat: '41.80766', mapLon: '12.68034', entityType: 'City' },
  { file: 'italy/palestrina.js', slug: '/places/italy/palestrina', name: 'Palestrina', lat: '41.8390', lon: '12.8912', mapLat: '41.8405', mapLon: '12.8925', entityType: 'City' },
  { file: 'italy/anzio.js', slug: '/places/italy/anzio', name: 'Anzio', lat: '41.447333', lon: '12.628600', mapLat: '41.447333', mapLon: '12.628600', entityType: 'City' },
  { file: 'slovakia/kosice.js', slug: '/places/slovakia/kosice', name: 'Košice', lat: '48.7209', lon: '21.2577', mapLat: '48.7209', mapLon: '21.2577' },
  { file: 'slovakia/trnava.js', slug: '/places/slovakia/trnava', name: 'Trnava', lat: '48.3779', lon: '17.5855' },
  { file: 'slovakia/nove-mesto-nad-vahom.js', slug: '/places/slovakia/nove-mesto-nad-vahom', name: 'Nové Mesto nad Váhom', lat: '48.75623', lon: '17.83283' },
  { file: 'slovakia/prievidza.js', slug: '/places/slovakia/prievidza', name: 'Prievidza', lat: '48.772653', lon: '18.621214', mapLat: '48.7729', mapLon: '18.6213' },
  { file: 'slovakia/bojnice.js', slug: '/places/slovakia/bojnice', name: 'Bojnice', lat: '48.781129', lon: '18.577720', mapLat: '48.7805', mapLon: '18.5776' },
  { file: 'slovakia/senica.js', slug: '/places/slovakia/senica', name: 'Senica', lat: '48.6800', lon: '17.3675', mapLat: '48.6815', mapLon: '17.3683' },
  { file: 'slovakia/skalica.js', slug: '/places/slovakia/skalica', name: 'Skalica', lat: '48.8428', lon: '17.2258', mapLat: '48.8460', mapLon: '17.2260' },
  { file: 'slovakia/piestany.js', slug: '/places/slovakia/piestany', name: 'Piešťany', lat: '48.5893', lon: '17.8351', mapLat: '48.5890', mapLon: '17.8375' },
  { file: 'slovakia/senec.js', slug: '/places/slovakia/senec', name: 'Senec', lat: '48.220740', lon: '17.399670' },
  { file: 'slovakia/pezinok.js', slug: '/places/slovakia/pezinok', name: 'Pezinok', lat: '48.28572561', lon: '17.26947575' },
  { file: 'blansko.js', slug: '/places/czechia/blansko', name: 'Blansko', lat: '49.36175', lon: '16.64461', mapLat: '49.36175', mapLon: '16.64461' },
  { file: 'tisnov.js', slug: '/places/czechia/tisnov', name: 'Tišnov', lat: '49.34872', lon: '16.42438', mapLat: '49.34915', mapLon: '16.42364' },
  { file: 'ivancice.js', slug: '/places/czechia/ivancice', name: 'Ivančice', lat: '49.1014447', lon: '16.3775183', mapLat: '49.1014447', mapLon: '16.3775183' },
  { file: 'rosice.js', slug: '/places/czechia/rosice', name: 'Rosice', lat: '49.182445', lon: '16.386256' },
  { file: 'cesky-tesin.js', slug: '/places/czechia/cesky-tesin', name: 'Český Těšín', lat: '49.746317', lon: '18.625572' },
  { file: 'trinec.js', slug: '/places/czechia/trinec', name: 'Třinec', lat: '49.6775', lon: '18.6708' },
  { file: 'novy-jicin.js', slug: '/places/czechia/novy-jicin', name: 'Nový Jičín', lat: '49.595', lon: '18.0105', mapLat: '49.5950' },
  { file: 'koprivnice.js', slug: '/places/czechia/koprivnice', name: 'Kopřivnice', lat: '49.59323', lon: '18.14439' },
  { file: 'frydek-mistek.js', slug: '/places/czechia/frydek-mistek', name: 'Frýdek-Místek', lat: '49.685816', lon: '18.345829' },
  { file: 'havirov.js', slug: '/places/czechia/havirov', name: 'Havířov', lat: '49.78', lon: '18.430064', mapLat: '49.780000', mapLon: '18.430064' },
  { file: 'plzen.js', slug: '/places/czechia/plzen', name: 'Plzeň', lat: '49.7475', lon: '13.3776' },
  { file: 'brno.js', slug: '/places/czechia/brno', name: 'Brno', lat: '49.1947', lon: '16.6059' },
  { file: 'brno/spilberk.js', slug: '/places/czechia/brno/spilberk', name: 'Špilberk', lat: '49.1945', lon: '16.5997', entityType: 'TouristAttraction' },
  { file: 'ostrava.js', slug: '/places/czechia/ostrava', name: 'Ostrava', lat: '49.835894', lon: '18.292448' },
  { file: 'opava.js', slug: '/places/czechia/opava', name: 'Opava', lat: '49.93886', lon: '17.90264' },
  { file: 'bruntal.js', slug: '/places/czechia/bruntal', name: 'Bruntál', lat: '49.9903794', lon: '17.4647331' },
  { file: 'jesenik.js', slug: '/places/czechia/jesenik', name: 'Jeseník', lat: '50.2297', lon: '17.2069' },
  { file: 'sumperk.js', slug: '/places/czechia/sumperk', name: 'Šumperk', lat: '49.96537', lon: '16.97058' },
  { file: 'zabreh.js', slug: '/places/czechia/zabreh', name: 'Zábřeh', lat: '49.8819', lon: '16.872' },
  { file: 'prostejov.js', slug: '/places/czechia/prostejov', name: 'Prostějov', lat: '49.472214', lon: '17.109372' },
  { file: 'olomouc.js', slug: '/places/czechia/olomouc', name: 'Olomouc', lat: '49.593933', lon: '17.250458' },
  { file: 'unicov.js', slug: '/places/czechia/unicov', name: 'Uničov', lat: '49.7709167', lon: '17.1214361' },
  { file: 'hranice.js', slug: '/places/czechia/hranice', name: 'Hranice', lat: '49.5486', lon: '17.7343' },
  { file: 'valasske-mezirici.js', slug: '/places/czechia/valasske-mezirici', name: 'Valašské Meziříčí', lat: '49.471944', lon: '17.971667' },
  { file: 'vsetin.js', slug: '/places/czechia/vsetin', name: 'Vsetín', lat: '49.34089454103963', lon: '17.99941618562994' },
  { file: 'roznov-pod-radhostem.js', slug: '/places/czechia/roznov-pod-radhostem', name: 'Rožnov pod Radhoštěm', lat: '49.45811369127332', lon: '18.142359272300606' },
  { file: 'holesov.js', slug: '/places/czechia/holesov', name: 'Holešov', lat: '49.33331', lon: '17.57832' },
  { file: 'prerov.js', slug: '/places/czechia/prerov', name: 'Přerov', lat: '49.455792', lon: '17.451161' },
  { file: 'litovel.js', slug: '/places/czechia/litovel', name: 'Litovel', lat: '49.701600', lon: '17.075200' },
  { file: 'bohumin.js', slug: '/places/czechia/bohumin', name: 'Bohumín', lat: '49.903203', lon: '18.357958' },
  { file: 'most.js', slug: '/places/czechia/most', name: 'Most', lat: '50.5075', lon: '13.6440' },
  { file: 'teplice.js', slug: '/places/czechia/teplice', name: 'Teplice', lat: '50.637778', lon: '13.825306' },
  { file: 'litomerice.js', slug: '/places/czechia/litomerice', name: 'Litoměřice', lat: '50.53348', lon: '14.13181' },
  { file: 'decin.js', slug: '/places/czechia/decin', name: 'Děčín', lat: '50.78066', lon: '14.21346' },
  { file: 'ceska-lipa.js', slug: '/places/czechia/ceska-lipa', name: 'Česká Lípa', lat: '50.6864319', lon: '14.5378875' },
  { file: 'liberec.js', slug: '/places/czechia/liberec', name: 'Liberec', lat: '50.7698611', lon: '15.0583056' },
  { file: 'jablonec-nad-nisou.js', slug: '/places/czechia/jablonec-nad-nisou', name: 'Jablonec nad Nisou', lat: '50.72405', lon: '15.17045' },
  { file: 'turnov.js', slug: '/places/czechia/turnov', name: 'Turnov', lat: '50.5874406', lon: '15.1581' },
  { file: 'semily.js', slug: '/places/czechia/semily', name: 'Semily', lat: '50.602897', lon: '15.334678' },
  { file: 'rumburk.js', slug: '/places/czechia/rumburk', name: 'Rumburk', lat: '50.9515918', lon: '14.5593316', entityType: 'TouristDestination' },
  { file: 'varnsdorf.js', slug: '/places/czechia/varnsdorf', name: 'Varnsdorf', lat: '50.9121494', lon: '14.6205708', entityType: 'TouristDestination' },
  { file: 'usti-nad-labem.js', slug: '/places/czechia/usti-nad-labem', name: 'Ústí nad Labem', lat: '50.66016', lon: '14.04105' },
  { file: 'chomutov.js', slug: '/places/czechia/chomutov', name: 'Chomutov', lat: '50.46083', lon: '13.41722' },
  { file: 'kadan.js', slug: '/places/czechia/kadan', name: 'Kadaň', lat: '50.375918', lon: '13.270654' },
  { file: 'zatec.js', slug: '/places/czechia/zatec', name: 'Žatec', lat: '50.33004', lon: '13.54424' },
  { file: 'louny.js', slug: '/places/czechia/louny', name: 'Louny', lat: '50.35712', lon: '13.79571' },
  { file: 'cheb.js', slug: '/places/czechia/cheb', name: 'Cheb', lat: '50.0796', lon: '12.3739' },
  { file: 'karlovy-vary.js', slug: '/places/czechia/karlovy-vary', name: 'Karlovy Vary', lat: '50.22585', lon: '12.8820' },
  { file: 'marianske-lazne.js', slug: '/places/czechia/marianske-lazne', name: 'Mariánské Lázně', lat: '49.9773', lon: '12.7065' },
  { file: 'domazlice.js', slug: '/places/czechia/domazlice', name: 'Domažlice', lat: '49.4405', lon: '12.9298' },
  { file: 'ceske-budejovice.js', slug: '/places/czechia/ceske-budejovice', name: 'České Budějovice', lat: '48.97456', lon: '14.47428' },
  { file: 'trebic.js', slug: '/places/czechia/trebic', name: 'Třebíč', lat: '49.2149', lon: '15.8817', mapLat: '49.2172', mapLon: '15.8789' },
  { file: 'jicin.js', slug: '/places/czechia/jicin', name: 'Jičín', lat: '50.4368836', lon: '15.3516667' },
  { file: 'cesky-krumlov.js', slug: '/places/czechia/cesky-krumlov', name: 'Český Krumlov', lat: '48.8106', lon: '14.3150' },
  { file: 'hluboka-nad-vltavou.js', slug: '/places/czechia/hluboka-nad-vltavou', name: 'Zámek Hluboká nad Vltavou', lat: '49.050848', lon: '14.4390453' },
  { file: 'tabor.js', slug: '/places/czechia/tabor', name: 'Tábor', lat: '49.4141', lon: '14.6587' },
  { file: 'jindrichuv-hradec.js', slug: '/places/czechia/jindrichuv-hradec', name: 'Jindřichův Hradec', lat: '49.1440', lon: '15.0030' },
  { file: 'slavonice.js', slug: '/places/czechia/slavonice', name: 'Slavonice', lat: '48.9979', lon: '15.3512' },
  { file: 'pisek.js', slug: '/places/czechia/pisek', name: 'Písek', lat: '49.3085', lon: '14.1469' },
  { file: 'strakonice.js', slug: '/places/czechia/strakonice', name: 'Strakonice', lat: '49.25816', lon: '13.90104' },
  { file: 'prachatice.js', slug: '/places/czechia/prachatice', name: 'Prachatice', lat: '49.012797', lon: '13.997767' },
  { file: 'vimperk.js', slug: '/places/czechia/vimperk', name: 'Vimperk', lat: '49.05232', lon: '13.77316', mapLat: '49.05232', mapLon: '13.77316', entityType: 'City' },
  { file: 'prague/old-town-square.js', slug: '/places/czechia/prague/old-town-square', name: 'Staroměstské náměstí', lat: '50.0870', lon: '14.4206', entityType: 'TouristAttraction' },
  { file: 'prague/castle.js', slug: '/places/czechia/prague/castle', name: 'Pražský hrad', lat: '50.0909', lon: '14.4005', entityType: 'TouristAttraction' },
  { file: 'prague/wenceslas-square.js', slug: '/places/czechia/prague/wenceslas-square', name: 'Václavské náměstí', lat: '50.0798', lon: '14.4297', entityType: 'TouristAttraction' },
  { file: 'prague/charles-bridge.js', slug: '/places/czechia/prague/charles-bridge', name: 'Karlův most', lat: '50.0865', lon: '14.4114', entityType: 'TouristAttraction' },
  { file: 'holasovice.js', slug: '/places/czechia/holasovice', name: 'Holašovice', lat: '48.9696389', lon: '14.2726111', entityType: 'TouristAttraction' },
  { file: 'kutna-hora.js', slug: '/places/czechia/kutna-hora', name: 'Kutná Hora', lat: '49.9489', lon: '15.2683', entityType: 'TouristDestination' },
  { file: 'kolin.js', slug: '/places/czechia/kolin', name: 'Kolín', lat: '50.02663', lon: '15.20177', entityType: 'TouristDestination' },
  { file: 'podebrady.js', slug: '/places/czechia/podebrady', name: 'Poděbrady', lat: '50.1420', lon: '15.1184', entityType: 'TouristDestination' },
  { file: 'nymburk.js', slug: '/places/czechia/nymburk', name: 'Nymburk', lat: '50.1862', lon: '15.0411', entityType: 'TouristDestination' },
  { file: 'mlada-boleslav.js', slug: '/places/czechia/mlada-boleslav', name: 'Mladá Boleslav', lat: '50.4102', lon: '14.9026', entityType: 'TouristDestination' },
  { file: 'melnik.js', slug: '/places/czechia/melnik', name: 'Mělník', lat: '50.35056', lon: '14.47417', entityType: 'TouristDestination' },
  { file: 'kladno.js', slug: '/places/czechia/kladno', name: 'Kladno', lat: '50.14731', lon: '14.10345', entityType: 'TouristDestination' },
  { file: 'pribram.js', slug: '/places/czechia/pribram', name: 'Příbram', lat: '49.688514', lon: '14.009773', entityType: 'TouristDestination' },
  { file: 'benesov.js', slug: '/places/czechia/benesov', name: 'Benešov', lat: '49.7831', lon: '14.68976', entityType: 'TouristDestination' },
  { file: 'prestice.js', slug: '/places/czechia/prestice', name: 'Přeštice', lat: '49.570022', lon: '13.328608' },
  { file: 'horazdovice.js', slug: '/places/czechia/horazdovice', name: 'Horažďovice', lat: '49.320687', lon: '13.701002', mapLat: '49.32124', mapLon: '13.70044', entityType: 'City' },
  { file: 'susice.js', slug: '/places/czechia/susice', name: 'Sušice', lat: '49.23127', lon: '13.51978', mapLat: '49.23127', mapLon: '13.51978', entityType: 'City' },
  { file: 'plasy.js', slug: '/places/czechia/plasy', name: 'Plasy', lat: '49.934548', lon: '13.390104', entityType: 'TouristDestination' },
  { file: 'rokycany.js', slug: '/places/czechia/rokycany', name: 'Rokycany', lat: '49.742278', lon: '13.596000' },
  { file: 'tachov.js', slug: '/places/czechia/tachov', name: 'Tachov', lat: '49.7950', lon: '12.6335' },
  { file: 'sokolov.js', slug: '/places/czechia/sokolov', name: 'Sokolov', lat: '50.180583', lon: '12.639028' },
  { file: 'czechia/kraslice.js', slug: '/places/czechia/kraslice', name: 'Kraslice', lat: '50.323722', lon: '12.517469', mapLat: '50.32946', mapLon: '12.508842' },
  { file: 'frantiskovy-lazne.js', slug: '/places/czechia/frantiskovy-lazne', name: 'Františkovy Lázně', lat: '50.1200', lon: '12.3515' },
  { file: 'usti-nad-orlici.js', slug: '/places/czechia/usti-nad-orlici', name: 'Ústí nad Orlicí', lat: '49.97363', lon: '16.39391' },
  { file: 'jihlava.js', slug: '/places/czechia/jihlava', name: 'Jihlava', lat: '49.395736', lon: '15.590197' },
  { file: 'telc.js', slug: '/places/czechia/telc', name: 'Telč', lat: '49.183808', lon: '15.454158' },
  { file: 'kromeriz.js', slug: '/places/czechia/kromeriz', name: 'Kroměříž', lat: '49.2994', lon: '17.3932' },
  { file: 'zlin.js', slug: '/places/czechia/zlin', name: 'Zlín', lat: '49.222775', lon: '17.659306' },
  { file: 'vizovice.js', slug: '/places/czechia/vizovice', name: 'Vizovice', lat: '49.2199086', lon: '17.8506533' },
  { file: 'luhacovice.js', slug: '/places/czechia/luhacovice', name: 'Luhačovice', lat: '49.106225', lon: '17.761664' },
  { file: 'uherske-hradiste.js', slug: '/places/czechia/uherske-hradiste', name: 'Uherské Hradiště', lat: '49.06975', lon: '17.45969', mapLat: '49.068600', mapLon: '17.460200' },
  { file: 'uhersky-brod.js', slug: '/places/czechia/uhersky-brod', name: 'Uherský Brod', lat: '49.024923', lon: '17.647382' },
  { file: 'bitva-u-slavkova.js', slug: '/places/czechia/bitva-u-slavkova', name: 'Bitva u Slavkova', lat: '49.12827', lon: '16.76233', mapLat: '49.12827', mapLon: '16.76233', entityType: 'Place' },
  { file: 'kyjov.js', slug: '/places/czechia/kyjov', name: 'Kyjov', lat: '49.010278', lon: '17.1225' },
  { file: 'hodonin.js', slug: '/places/czechia/hodonin', name: 'Hodonín', lat: '48.848319', lon: '17.128369' },
  { file: 'breclav.js', slug: '/places/czechia/breclav', name: 'Břeclav', lat: '48.758950', lon: '16.880646' },
  { file: 'lednicko-valticky-areal.js', slug: '/places/czechia/lednicko-valticky-areal', name: 'Lednicko-valtický areál', lat: '48.799944', lon: '16.803386', mapLat: '48.799944', mapLon: '16.803386', entityType: 'Place' },
  { file: 'mikulov.js', slug: '/places/czechia/mikulov', name: 'Mikulov', lat: '48.80556', lon: '16.63730', mapLat: '48.80556', mapLon: '16.63730' },
  { file: 'bratislava.js', slug: '/places/slovakia/bratislava', name: 'Bratislava', lat: '48.1436', lon: '17.1098' },
  { file: 'castle.js', slug: '/places/slovakia/bratislava/castle', name: 'Bratislavský hrad', lat: '48.14232', lon: '17.10014', entityType: 'TouristAttraction' },
  { file: 'malacky.js', slug: '/places/slovakia/malacky', name: 'Malacky', lat: '48.4370', lon: '17.0205' },
  { file: 'slovakia/ilava.js', slug: '/places/slovakia/ilava', name: 'Ilava', lat: '48.997906', lon: '18.23223' },
  { file: 'slovakia/povazska-bystrica.js', slug: '/places/slovakia/povazska-bystrica', name: 'Považská Bystrica', lat: '49.116944', lon: '18.448333' },
  { file: 'austria/vienna.js', slug: '/places/austria/vienna', name: 'Vienna', lat: '48.2083', lon: '16.3731', mapLat: '48.2084', mapLon: '16.3731' },
  { file: 'austria/salzburg.js', slug: '/places/austria/salzburg', name: 'Salzburg', lat: '47.7984', lon: '13.0467', mapLat: '47.7984', mapLon: '13.0467' },
  { file: 'austria/schoenbrunn.js', slug: '/places/austria/schoenbrunn', name: 'Schönbrunn Palace', lat: '48.18575', lon: '16.31275', mapLat: '48.18575', mapLon: '16.31275', entityType: 'TouristAttraction' },
  { file: 'czechia/ostrov.js', slug: '/places/czechia/ostrov', name: 'Ostrov', lat: '50.305926', lon: '12.939067', mapLat: '50.3046564', mapLon: '12.9398539', entityType: 'City' },
  { file: 'stribro.js', slug: '/places/czechia/stribro', name: 'Stříbro', lat: '49.75295', lon: '13.00392', mapLat: '49.75295', mapLon: '13.00392', entityType: 'City' },
  { file: 'horsovsky-tyn.js', slug: '/places/czechia/horsovsky-tyn', name: 'Horšovský Týn', lat: '49.5294417', lon: '12.9443', mapLat: '49.5294417', mapLon: '12.9443', entityType: 'City' },
  { file: 'blatna.js', slug: '/places/czechia/blatna', name: 'Blatná', lat: '49.42472', lon: '13.88194', mapLat: '49.42472', mapLon: '13.88194', entityType: 'City' },
  { file: 'vodnany.js', slug: '/places/czechia/vodnany', name: 'Vodňany', lat: '49.148164', lon: '14.175874', mapLat: '49.148164', mapLon: '14.175874', entityType: 'City' },
  { file: 'milevsko.js', slug: '/places/czechia/milevsko', name: 'Milevsko', lat: '49.450300', lon: '14.359322', mapLat: '49.450300', mapLon: '14.359322', entityType: 'City' },
  { file: 'czechia/sobeslav.js', slug: '/places/czechia/sobeslav', name: 'Soběslav', lat: '49.2599', lon: '14.7194', mapLat: '49.2599', mapLon: '14.7194' },
  { file: 'czechia/dobris.js', slug: '/places/czechia/dobris', name: 'Dobříš', lat: '49.78135', lon: '14.17875' },
  { file: 'czechia/sedlcany.js', slug: '/places/czechia/sedlcany', name: 'Sedlčany', lat: '49.66065', lon: '14.426686', mapLat: '49.6589', mapLon: '14.4260' },
  { file: 'czechia/cernosice.js', slug: '/places/czechia/cernosice', name: 'Černošice', lat: '49.9635262', lon: '14.3226802' },
  { file: 'czechia/prague/strahov-monastery.js', slug: '/places/czechia/prague/strahov-monastery', name: 'Strahov Monastery', lat: '50.085964', lon: '14.389280', entityType: 'TouristAttraction' },
  { file: 'czechia/prague/loreta.js', slug: '/places/czechia/prague/loreta', name: 'Prague Loreto', lat: '50.0892717', lon: '14.3917633', entityType: 'TouristAttraction' },
  { file: 'czechia/prague/klementinum.js', slug: '/places/czechia/prague/klementinum', name: 'Clementinum', lat: '50.086590', lon: '14.416713', entityType: 'TouristAttraction' },
  { file: 'czechia/novy-bor.js', slug: '/places/czechia/novy-bor', name: 'Nový Bor', lat: '50.759731', lon: '14.557217', mapLat: '50.75973', mapLon: '14.55722', entityType: 'City' },
  { file: 'czechia/tanvald.js', slug: '/places/czechia/tanvald', name: 'Tanvald', lat: '50.7375', lon: '15.30583' },
  { file: 'czechia/zelezny-brod.js', slug: '/places/czechia/zelezny-brod', name: 'Železný Brod', lat: '50.6430', lon: '15.2558', mapLat: '50.6430', mapLon: '15.2558' },
])

export function inspectDestinationHtml(html, { locale, slug, name, lat, lon, mapLat = lat, mapLon = lon, entityType = 'City' }) {
  const failures = []
  const requireMatch = (pattern, label) => {
    if (!pattern.test(html)) failures.push(label)
  }
  const count = (pattern) => (html.match(pattern) || [  { file: 'trutnov.js', slug: '/places/czechia/trutnov', name: 'Trutnov', lat: '50.5611078', lon: '15.9132431', mapLat: '50.5611078', mapLon: '15.9132431' },
  { file: 'dvur-kralove-nad-labem.js', slug: '/places/czechia/dvur-kralove-nad-labem', name: 'Dvůr Králové nad Labem', lat: '50.4339', lon: '15.8136' },
  { file: 'jaromer.js', slug: '/places/czechia/jaromer', name: 'Jaroměř', lat: '50.356', lon: '15.9213' },
  { file: 'rychnov-nad-kneznou.js', slug: '/places/czechia/rychnov-nad-kneznou', name: 'Rychnov nad Kněžnou', lat: '50.16617', lon: '16.27537' },
  { file: 'pardubice.js', slug: '/places/czechia/pardubice', name: 'Pardubice', lat: '50.0383643', lon: '15.7790772' },
  { file: 'chrudim.js', slug: '/places/czechia/chrudim', name: 'Chrudim', lat: '49.95127', lon: '15.79532' },
  { file: 'litomysl.js', slug: '/places/czechia/litomysl', name: 'Litomyšl', lat: '49.87361', lon: '16.31444' },
  { file: 'zidlochovice.js', slug: '/places/czechia/zidlochovice', name: 'Židlochovice', lat: '49.03725', lon: '16.61793', mapLat: '49.03725', mapLon: '16.61793', entityType: 'City' },
  { file: 'slovakia/zilina.js', slug: '/places/slovakia/zilina', name: 'Žilina', lat: '49.2231', lon: '18.7394', mapLat: '49.22386', mapLon: '18.739616', entityType: 'City' },
  { file: 'slovakia/bytca.js', slug: '/places/slovakia/bytca', name: 'Bytča', lat: '49.2233', lon: '18.55883', mapLat: '49.2233', mapLon: '18.55883', entityType: 'City' },
  { file: 'czechia/zelezna-ruda.js', slug: '/places/czechia/zelezna-ruda', name: 'Železná Ruda', lat: '49.1375', lon: '13.2337', mapLat: '49.1375', mapLon: '13.2337', entityType: 'City' },
]).length

  if (!html.includes('<html lang="' + locale + '"')) failures.push('localized html lang')
  requireMatch(/<title>[^<]+<\/title>/, 'non-empty SEO title')
  requireMatch(/<meta name=["']description["'] content=["'][^"']+["']/, 'non-empty meta description')
  if (!html.includes('https://europe-explorer.org/' + locale + slug)) failures.push('localized canonical URL')
  if (!html.includes('hreflang="x-default"')) failures.push('x-default alternate')
  requireMatch(/<meta property=["']og:title["']/, 'Open Graph title')
  requireMatch(/<meta property=["']og:description["']/, 'Open Graph description')
  if (count(/<h1(?:\s|>)/g) !== 1) failures.push('exactly one H1')
  requireMatch(/<section class=["']hero["']/, 'shared hero section')
  requireMatch(/class=["'][^"']*map-support[^"']*["']/, 'map support sentence')
  requireMatch(/<a class=["']cta["'][^>]+href=["'][^"']*view=map[^"']*["']/, 'one primary map CTA with existing deep link')
  if (count(/<a class=["']cta["']/g) !== 1) failures.push('exactly one primary CTA')
  requireMatch(/<img[^>]+class=["'][^"']*hero-photo[^"']*["'][^>]+alt=["'][^"']+["']/, 'representative hero photo with alt text')
  requireMatch(/class=["'][^"']*photo-credit[^"']*["']/, 'photo attribution and license')
  requireMatch(/<section class=["']story["']/, 'editorial story section')
  requireMatch(/"@type":"BreadcrumbList"/, 'breadcrumb structured data')
  requireMatch(new RegExp('"@type":"' + entityType + '"'), 'destination structured data')
  if (!html.includes('lat=' + mapLat + '&')) failures.push('destination-specific map latitude')
  if (!html.includes('lon=' + mapLon + '&')) failures.push('destination-specific map longitude')

  const supportIndex = html.indexOf('map-support')
  const ctaIndex = html.indexOf('class="cta"')
  if (supportIndex < 0 || ctaIndex < 0 || supportIndex > ctaIndex) failures.push('map support appears before the CTA')
  const heroEnd = html.indexOf('</section>', html.indexOf('<section class="hero"'))
  const storyStart = html.indexOf('<section class="story"')
  if (heroEnd < 0 || storyStart < 0 || heroEnd > storyStart) failures.push('editorial story follows the hero')

  return failures
}
