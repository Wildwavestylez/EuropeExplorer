import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
const SITE='https://europe-explorer.org',SLUG='/places/germany/schwaben',ID='de-schwaben',LANGS=['cs','de','en','es','fr','it','nl'],CENTER={lat:48.37,lon:10.90,zoom:8},REGION=regionRegistry.regions.find(x=>x.id===ID)
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Wassert%C3%BCrme3%2C%20Foto%20Christine%20Pemsl.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Wassert%C3%BCrme3,_Foto_Christine_Pemsl.jpg',author:'Regio Augsburg Tourismus GmbH, Fotograf: Christine Pemsl',license:'VRT Wikimedia (free use)',licenseUrl:'https://commons.wikimedia.org/wiki/File:Wassert%C3%BCrme3,_Foto_Christine_Pemsl.jpg'}
const T={
  "cs": {
    "n": "Švábsko (Regierungsbezirk Schwaben)",
    "title": "Švábsko – Augsburg, Allgäu a kráter Ries | Europe Explorer",
    "d": "Poznejte bavorský správní okrsek Švábsko: Augsburg s UNESCO vodohospodářským dědictvím, historická města, kráter Ries a alpské Allgäu.",
    "k": "Jihozápadní Bavorsko od dunajské krajiny po Alpy",
    "lead": "Švábsko je jedním z nejrozmanitějších koutů Bavorska. Na severu leží města a krajina kolem Dunaje, uprostřed historický Augsburg s mimořádným vodním dědictvím a na jihu se zvedá podhůří i alpské Allgäu. Řeky Lech a Iller, jezera, stará města a horské výhledy spojují region, který překračuje běžnou představu o jediném turistickém cíli.",
    "f": "Přibližně 10 000 km²; kolem 1,9 milionu obyvatel; 10 okresů a 4 samostatná města.",
    "cta": "Prozkoumat Švábsko na mapě",
    "h": "Města, voda a krajina s vlastním příběhem",
    "i": "Švábsko spojuje technické dědictví, středověká centra, geologickou zvláštnost i alpskou přírodu:",
    "a": [
      [
        "Augsburg a jeho vodní systém",
        "Historické kanály, vodárenské věže, fontány a vodní elektrárny tvoří systém, který byl roku 2019 zapsán na seznam UNESCO. Město připomíná také římské kořeny, Fuggerovskou rodinu a Fuggerei."
      ],
      [
        "Nördlingen a kráter Ries",
        "Nördlingen si uchovalo téměř souvislé středověké hradby s věžemi. Město leží uvnitř obrovské impaktní struktury Ries, kterou vysvětlují místní geologická muzea a geopark."
      ],
      [
        "Allgäu a alpské podhůří",
        "Jižní Švábsko přechází do zelených údolí, jezer a hor Allgäu. Füssen, Kempten a okolí nabízejí historická místa, horské výlety i výhledy směrem k Alpám."
      ]
    ],
    "sh": "Od římského Augsburgu k alpským loukám Allgäu",
    "s": "Bavorský správní okrsek Švábsko se táhne od kráterové krajiny Ries na severu až k Allgäu a alpskému předhůří na jihu. Jeho největším městským centrem je Augsburg, jehož římské kořeny, renesanční obchodní rodiny Fuggerů a historický vodohospodářský systém vytvářejí pozoruhodnou městskou vrstvu. UNESCO ocenilo roku 2019 soubor kanálů, vodárenských věží, fontán a technických staveb, který dokumentuje staletí práce s vodou. Nördlingen leží v kruhové krajině vzniklé dopadem meteoritu a dodnes nabízí pěší okruh po středověkých hradbách. Na jihu se obraz mění: Kempten připomíná římskou minulost, Füssen uchovává historické centrum u Lechu a Allgäu otevírá cestu k jezerům, horským pastvinám a alpským vrcholům. Mezi těmito póly leží údolí Dunaje, menší města, kláštery a zemědělská krajina. Švábsko tak není jen region kolem Augsburgu, ale široký přechod mezi historickým městským dědictvím a jižními horami.",
    "back": "Zpět na průvodce Bavorskem",
    "tag": "ŠVÁBSKO · BAVORSKO",
    "imageAlt": "Historické vodárenské věže u Červené brány v Augsburgu"
  },
  "de": {
    "n": "Schwaben (Regierungsbezirk Schwaben)",
    "title": "Schwaben – Augsburg, Allgäu und das Ries | Europe Explorer",
    "d": "Entdecken Sie den bayerischen Regierungsbezirk Schwaben: Augsburgs UNESCO-Wassererbe, historische Städte, den Rieskrater und das alpine Allgäu.",
    "k": "Südwestbayern von der Donau bis zu den Alpen",
    "lead": "Schwaben gehört zu den vielfältigsten Landschaftsräumen Bayerns. Im Norden liegen Städte und Flusslandschaften an der Donau, im Zentrum Augsburg mit seinem außergewöhnlichen Wassererbe und im Süden das Voralpenland und das Allgäu. Lech und Iller, Seen, historische Altstädte und Bergblicke verbinden eine Region, die weit mehr ist als ein einzelnes Reiseziel.",
    "f": "Rund 10.000 km²; etwa 1,9 Millionen Einwohner; 10 Landkreise und 4 kreisfreie Städte.",
    "cta": "Schwaben auf der Karte entdecken",
    "h": "Städte, Wasser und Landschaft mit eigener Geschichte",
    "i": "Schwaben verbindet technisches Erbe, mittelalterliche Stadtbilder, geologische Besonderheiten und alpine Natur:",
    "a": [
      [
        "Augsburg und sein Wassersystem",
        "Historische Kanäle, Wassertürme, Brunnen und Wasserkraftwerke bilden ein Ensemble, das 2019 zum UNESCO-Welterbe erklärt wurde. Die Stadt erzählt außerdem von römischen Ursprüngen, den Fuggern und der Fuggerei."
      ],
      [
        "Nördlingen und der Rieskrater",
        "Nördlingen bewahrt eine nahezu geschlossene mittelalterliche Stadtmauer mit Türmen. Die Stadt liegt im riesigen Einschlagsbecken Ries, dessen Entstehung Museen und Geopark anschaulich erklären."
      ],
      [
        "Allgäu und das Alpenvorland",
        "Im Süden geht Schwaben in grüne Täler, Seen und die Berge des Allgäus über. Füssen, Kempten und die Umgebung verbinden historische Orte, Wanderwege und Ausblicke auf die Alpen."
      ]
    ],
    "sh": "Vom römischen Augsburg zu den Alpenwiesen des Allgäus",
    "s": "Der bayerische Regierungsbezirk Schwaben reicht von der Kraterlandschaft des Ries im Norden bis zum Allgäu und dem Alpenvorland im Süden. Sein wichtigstes urbanes Zentrum ist Augsburg: römische Wurzeln, die Renaissance-Kaufmannsfamilie Fugger und die historische Wasserwirtschaft prägen die Stadt bis heute. 2019 würdigte die UNESCO ein Ensemble aus Kanälen, Wassertürmen, Brunnen und technischen Anlagen, das jahrhundertelange Wasserbaukunst dokumentiert. Nördlingen liegt in einer kreisförmigen Landschaft, die durch einen Meteoriteneinschlag entstand, und bietet einen Rundgang auf der mittelalterlichen Stadtmauer. Im Süden erinnert Kempten an die Römerzeit, Füssen bewahrt seine Altstadt am Lech und das Allgäu öffnet den Weg zu Seen, Bergweiden und alpinen Gipfeln. Dazwischen liegen das Donautal, kleinere Städte, Klöster und landwirtschaftlich geprägte Landschaften. Schwaben ist damit nicht nur die Region um Augsburg, sondern ein weiter Übergang zwischen historischem Stadterbe und südlichen Bergen.",
    "back": "Zurück zum Bayern-Guide",
    "tag": "SCHWABEN · BAYERN",
    "imageAlt": "Historische Wassertürme am Roten Tor in Augsburg"
  },
  "en": {
    "n": "Swabia (Regierungsbezirk Schwaben)",
    "title": "Swabia – Augsburg, Allgäu and the Ries Crater | Europe Explorer",
    "d": "Explore Bavaria’s Swabia district: Augsburg’s UNESCO water heritage, historic towns, the Ries crater and the alpine Allgäu.",
    "k": "Southwest Bavaria from the Danube to the Alps",
    "lead": "Swabia is one of Bavaria’s most varied regions. In the north, towns and river landscapes follow the Danube; at its heart, Augsburg preserves an extraordinary water heritage; and in the south, foothills rise into the Allgäu Alps. The Lech and Iller rivers, lakes, old towns and mountain views make this a region far more varied than a single destination.",
    "f": "Around 10,000 km²; about 1.9 million residents; 10 districts and 4 independent cities.",
    "cta": "Explore Swabia on the map",
    "h": "Cities, water and landscapes with stories of their own",
    "i": "Swabia brings together engineering heritage, medieval townscapes, geological wonders and alpine nature:",
    "a": [
      [
        "Augsburg and its water system",
        "Historic canals, water towers, fountains and hydroelectric works form a system inscribed on the UNESCO World Heritage List in 2019. The city also recalls its Roman roots, the Fugger merchants and the Fuggerei."
      ],
      [
        "Nördlingen and the Ries crater",
        "Nördlingen preserves an almost complete medieval town wall with towers. It stands inside the vast Ries impact structure, whose geological story is explored by local museums and the geopark."
      ],
      [
        "Allgäu and the Alpine foothills",
        "Southern Swabia opens into green valleys, lakes and the Allgäu mountains. Füssen, Kempten and their surroundings offer historic places, walking routes and views towards the Alps."
      ]
    ],
    "sh": "From Roman Augsburg to the alpine meadows of Allgäu",
    "s": "The Bavarian district of Swabia stretches from the Ries crater landscape in the north to Allgäu and the Alpine foothills in the south. Its main urban centre is Augsburg, where Roman origins, the Renaissance merchant family Fugger and historic water management shape the city’s identity. In 2019 UNESCO recognised a network of canals, water towers, fountains and engineering sites that documents centuries of water expertise. Nördlingen lies within a circular landscape created by a meteorite impact and still offers a walk along its medieval walls. In the south, Kempten recalls Roman times, Füssen preserves its old town beside the Lech, and Allgäu leads towards lakes, mountain pastures and Alpine peaks. Between these contrasting areas are the Danube valley, smaller towns, monasteries and farming landscapes. Swabia is therefore not simply the area around Augsburg, but a broad transition from historic urban heritage to the mountains of the south.",
    "back": "Back to the Bavaria guide",
    "tag": "SWABIA · BAVARIA",
    "imageAlt": "Historic water towers at the Red Gate in Augsburg"
  },
  "es": {
    "n": "Suabia (Regierungsbezirk Schwaben)",
    "title": "Suabia – Augsburgo, Allgäu y el cráter Ries | Europe Explorer",
    "d": "Descubre el distrito bávaro de Suabia: el patrimonio hidráulico UNESCO de Augsburgo, ciudades históricas, el cráter Ries y el Allgäu alpino.",
    "k": "El suroeste de Baviera, del Danubio a los Alpes",
    "lead": "Suabia es una de las regiones más variadas de Baviera. En el norte aparecen ciudades y paisajes fluviales junto al Danubio; en el centro, Augsburgo conserva un extraordinario patrimonio del agua; y al sur, las estribaciones alpinas dan paso al Allgäu. Los ríos Lech e Iller, lagos, cascos antiguos y vistas de montaña hacen de esta zona mucho más que un único destino.",
    "f": "Aproximadamente 10.000 km²; unos 1,9 millones de habitantes; 10 distritos y 4 ciudades independientes.",
    "cta": "Explorar Suabia en el mapa",
    "h": "Ciudades, agua y paisajes con historia propia",
    "i": "Suabia reúne patrimonio técnico, centros medievales, singularidades geológicas y naturaleza alpina:",
    "a": [
      [
        "Augsburgo y su sistema hidráulico",
        "Canales históricos, torres de agua, fuentes y centrales hidroeléctricas forman un conjunto inscrito en la UNESCO en 2019. La ciudad también conserva sus raíces romanas, la historia de los Fugger y la Fuggerei."
      ],
      [
        "Nördlingen y el cráter Ries",
        "Nördlingen mantiene una muralla medieval casi completa con torres. La ciudad se encuentra dentro de la enorme estructura de impacto Ries, cuya geología explican museos y geoparque."
      ],
      [
        "Allgäu y las estribaciones alpinas",
        "El sur de Suabia se transforma en valles verdes, lagos y montañas del Allgäu. Füssen, Kempten y sus alrededores combinan historia, rutas de senderismo y panorámicas alpinas."
      ]
    ],
    "sh": "De la Augsburgo romana a los prados alpinos del Allgäu",
    "s": "El distrito bávaro de Suabia se extiende desde el paisaje del cráter Ries en el norte hasta Allgäu y las estribaciones alpinas en el sur. Su principal centro urbano es Augsburgo, donde las raíces romanas, la familia mercantil Fugger del Renacimiento y la histórica gestión del agua siguen definiendo la ciudad. En 2019 la UNESCO reconoció un conjunto de canales, torres de agua, fuentes e instalaciones técnicas que documenta siglos de ingeniería hidráulica. Nördlingen se sitúa en una cuenca circular formada por el impacto de un meteorito y permite recorrer su muralla medieval. Al sur, Kempten recuerda la época romana, Füssen conserva su casco antiguo junto al Lech y Allgäu abre el camino hacia lagos, pastos de montaña y cumbres alpinas. Entre ambos extremos se encuentran el valle del Danubio, pequeñas ciudades, monasterios y paisajes agrícolas. Suabia es así una transición amplia entre el patrimonio urbano histórico y las montañas del sur.",
    "back": "Volver a la guía de Baviera",
    "tag": "SUABIA · BAVIERA",
    "imageAlt": "Torres históricas de agua junto a la Puerta Roja de Augsburgo"
  },
  "fr": {
    "n": "Souabe (Regierungsbezirk Schwaben)",
    "title": "Souabe – Augsbourg, Allgäu et le cratère du Ries | Europe Explorer",
    "d": "Découvrez la Souabe bavaroise : patrimoine hydraulique UNESCO d’Augsbourg, villes historiques, cratère du Ries et Allgäu alpin.",
    "k": "Le sud-ouest de la Bavière, du Danube aux Alpes",
    "lead": "La Souabe est l’une des régions les plus variées de Bavière. Au nord, villes et paysages fluviaux accompagnent le Danube ; au centre, Augsbourg conserve un patrimoine hydraulique remarquable ; au sud, les contreforts préalpins rejoignent l’Allgäu. Le Lech et l’Iller, les lacs, les vieilles villes et les panoramas de montagne composent une région bien plus diverse qu’une destination unique.",
    "f": "Environ 10 000 km² ; près de 1,9 million d’habitants ; 10 districts et 4 villes indépendantes.",
    "cta": "Explorer la Souabe sur la carte",
    "h": "Villes, eau et paysages chargés d’histoire",
    "i": "La Souabe associe patrimoine technique, centres médiévaux, curiosités géologiques et nature alpine :",
    "a": [
      [
        "Augsbourg et son système hydraulique",
        "Canaux historiques, châteaux d’eau, fontaines et centrales hydroélectriques forment un ensemble inscrit à l’UNESCO en 2019. La ville évoque aussi ses origines romaines, les Fugger et la Fuggerei."
      ],
      [
        "Nördlingen et le cratère du Ries",
        "Nördlingen conserve une enceinte médiévale presque complète ponctuée de tours. La ville se trouve dans l’immense structure d’impact du Ries, expliquée par ses musées et son géoparc."
      ],
      [
        "Allgäu et les Préalpes",
        "Au sud, la Souabe s’ouvre sur les vallées verdoyantes, les lacs et les montagnes de l’Allgäu. Füssen, Kempten et leurs environs mêlent patrimoine historique, randonnée et vues alpines."
      ]
    ],
    "sh": "De l’Augsbourg romaine aux prairies alpines de l’Allgäu",
    "s": "Le district bavarois de Souabe s’étend du paysage du cratère du Ries au nord jusqu’à l’Allgäu et aux Préalpes au sud. Son principal centre urbain est Augsbourg, dont les racines romaines, la famille marchande Fugger de la Renaissance et la gestion historique de l’eau façonnent encore l’identité. En 2019, l’UNESCO a reconnu un ensemble de canaux, châteaux d’eau, fontaines et ouvrages techniques témoignant de siècles de savoir hydraulique. Nördlingen se trouve dans une dépression circulaire formée par l’impact d’une météorite et permet de parcourir ses remparts médiévaux. Au sud, Kempten rappelle l’époque romaine, Füssen préserve son centre ancien au bord du Lech et l’Allgäu ouvre sur les lacs, les pâturages et les sommets alpins. Entre ces paysages se succèdent vallée du Danube, petites villes, monastères et terres agricoles. La Souabe forme ainsi une vaste transition entre patrimoine urbain historique et montagnes méridionales.",
    "back": "Retour au guide de Bavière",
    "tag": "SOuABE · BAVIÈRE",
    "imageAlt": "Tours d’eau historiques près de la Porte Rouge à Augsbourg"
  },
  "it": {
    "n": "Svevia (Regierungsbezirk Schwaben)",
    "title": "Svevia – Augusta, Allgäu e il cratere del Ries | Europe Explorer",
    "d": "Scopri il distretto bavarese della Svevia: il patrimonio idrico UNESCO di Augusta, città storiche, il cratere del Ries e l’Allgäu alpino.",
    "k": "La Baviera sud-occidentale, dal Danubio alle Alpi",
    "lead": "La Svevia è una delle regioni più varie della Baviera. A nord città e paesaggi fluviali accompagnano il Danubio; al centro Augusta custodisce uno straordinario patrimonio legato all’acqua; a sud le colline prealpine si aprono verso l’Allgäu. Le fiumane Lech e Iller, i laghi, i centri storici e le montagne rendono questa zona molto più di una singola destinazione.",
    "f": "Circa 10.000 km²; quasi 1,9 milioni di abitanti; 10 circondari e 4 città autonome.",
    "cta": "Esplora la Svevia sulla mappa",
    "h": "Città, acqua e paesaggi dalla storia unica",
    "i": "La Svevia unisce patrimonio tecnico, centri medievali, curiosità geologiche e natura alpina:",
    "a": [
      [
        "Augusta e il suo sistema idrico",
        "Canali storici, torri d’acqua, fontane e centrali idroelettriche formano un sistema inserito nell’UNESCO nel 2019. La città racconta anche le origini romane, i Fugger e la Fuggerei."
      ],
      [
        "Nördlingen e il cratere del Ries",
        "Nördlingen conserva una cinta muraria medievale quasi completa con torri. Sorge nell’enorme struttura d’impatto del Ries, la cui geologia è illustrata da musei e geoparco."
      ],
      [
        "Allgäu e le Prealpi",
        "La Svevia meridionale si trasforma in valli verdi, laghi e montagne dell’Allgäu. Füssen, Kempten e i dintorni offrono storia, sentieri e panorami alpini."
      ]
    ],
    "sh": "Dalla Augusta romana ai prati alpini dell’Allgäu",
    "s": "Il distretto bavarese della Svevia si estende dal paesaggio del cratere del Ries a nord fino all’Allgäu e alle Prealpi a sud. Il suo principale centro urbano è Augusta, dove origini romane, la famiglia mercantile Fugger del Rinascimento e la storica gestione dell’acqua definiscono ancora il carattere della città. Nel 2019 l’UNESCO ha riconosciuto un insieme di canali, torri d’acqua, fontane e impianti tecnici che documenta secoli di ingegneria idraulica. Nördlingen si trova in una conca circolare formata dall’impatto di un meteorite e permette di percorrere le mura medievali. A sud, Kempten ricorda l’epoca romana, Füssen conserva il centro storico lungo il Lech e l’Allgäu conduce verso laghi, pascoli e vette alpine. Tra questi estremi si trovano la valle del Danubio, piccoli centri, monasteri e paesaggi agricoli. La Svevia è dunque un’ampia transizione tra patrimonio urbano storico e montagne meridionali.",
    "back": "Torna alla guida della Baviera",
    "tag": "SVEVIA · BAVIERA",
    "imageAlt": "Torri idriche storiche presso la Porta Rossa ad Augusta"
  },
  "nl": {
    "n": "Zwaben (Regierungsbezirk Schwaben)",
    "title": "Zwaben – Augsburg, Allgäu en de Rieskrater | Europe Explorer",
    "d": "Ontdek het Beierse district Zwaben: UNESCO-watererfgoed in Augsburg, historische steden, de Rieskrater en het alpine Allgäu.",
    "k": "Zuidwest-Beieren van de Donau tot de Alpen",
    "lead": "Zwaben is een van de meest afwisselende regio’s van Beieren. In het noorden liggen steden en rivierlandschappen langs de Donau, centraal bewaart Augsburg een bijzonder watererfgoed en in het zuiden lopen de uitlopers van de Alpen over in het Allgäu. De rivieren Lech en Iller, meren, oude stadskernen en bergpanorama’s maken dit gebied veel veelzijdiger dan één bestemming.",
    "f": "Ongeveer 10.000 km²; circa 1,9 miljoen inwoners; 10 districten en 4 zelfstandige steden.",
    "cta": "Zwaben op de kaart ontdekken",
    "h": "Steden, water en landschappen met een eigen verhaal",
    "i": "Zwaben brengt technisch erfgoed, middeleeuwse stadskernen, geologische bijzonderheden en alpiene natuur samen:",
    "a": [
      [
        "Augsburg en het historische watersysteem",
        "Historische kanalen, watertorens, fonteinen en waterkrachtcentrales vormen een systeem dat in 2019 UNESCO-werelderfgoed werd. De stad vertelt ook over haar Romeinse oorsprong, de Fugger-familie en de Fuggerei."
      ],
      [
        "Nördlingen en de Rieskrater",
        "Nördlingen heeft een vrijwel complete middeleeuwse stadsmuur met torens. De stad ligt in de enorme inslagstructuur Ries, die door musea en het geopark wordt toegelicht."
      ],
      [
        "Allgäu en de Alpenvoorlanden",
        "Zuid-Zwaben gaat over in groene dalen, meren en bergen van het Allgäu. Füssen, Kempten en omgeving combineren historie, wandelroutes en uitzicht op de Alpen."
      ]
    ],
    "sh": "Van Romeins Augsburg tot de alpenweiden van het Allgäu",
    "s": "Het Beierse district Zwaben loopt van het kraterlandschap Ries in het noorden tot Allgäu en de Alpenvoorlanden in het zuiden. Het belangrijkste stedelijke centrum is Augsburg, waar Romeinse wortels, de renaissancekoopmansfamilie Fugger en de historische waterhuishouding nog altijd het karakter bepalen. In 2019 erkende UNESCO een netwerk van kanalen, watertorens, fonteinen en technische gebouwen dat eeuwen waterbouwkunde laat zien. Nördlingen ligt in een ronde kom die door een meteorietinslag is ontstaan en biedt een wandeling over de middeleeuwse stadsmuur. In het zuiden herinnert Kempten aan de Romeinse tijd, bewaart Füssen zijn oude centrum aan de Lech en leidt het Allgäu naar meren, bergweiden en alpiene toppen. Daartussen liggen het Donaugebied, kleinere steden, kloosters en landbouwlandschappen. Zwaben vormt zo een brede overgang tussen historisch stedelijk erfgoed en de zuidelijke bergen.",
    "back": "Terug naar de Beieren-gids",
    "tag": "ZWABEN · BEIEREN",
    "imageAlt": "Historische watertorens bij de Rode Poort in Augsburg"
  }
}
function esc(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
export async function onRequestGet({params}){const lang=String(params.lang||'').toLowerCase();if(!LANGS.includes(lang)||!REGION||REGION.record_status!=='active'||!['source_implemented','published'].includes(REGION.publication_status))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=T[lang],canonical=SITE+'/'+lang+SLUG,parentUrl='/'+lang+'/places/germany/bayern',mapUrl='/?view=map&country=DE&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom+'&lang='+lang,alts=LANGS.map(x=>'<link rel="alternate" hreflang="'+x+'" href="'+SITE+'/'+x+SLUG+'">').join('\n'),nav=LANGS.map(x=>'<a href="/'+x+SLUG+'" hreflang="'+x+'" lang="'+x+'"'+(x===lang?' aria-current="page" class="active"':'')+'>'+x.toUpperCase()+'</a>').join(''),cards=t.a.map(([h,p])=>'<article class="card"><h3>'+esc(h)+'</h3><p>'+esc(p)+'</p></article>').join(''),ld=[{'@context':'https://schema.org','@type':'AdministrativeArea',name:t.n,containedInPlace:{'@type':'AdministrativeArea',name:'Bayern'},description:t.d,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.back,item:SITE+'/de/places/germany/bayern'},{'@type':'ListItem',position:2,name:t.n,item:canonical}]}];return new Response(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.d)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alts}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${lang}_DE"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.d)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script><style>@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.card{padding:22px;border:1px solid #304658;background:#172b3e}.card h3{margin:0 0 10px;color:#f2c08a;font:600 17px Manrope,sans-serif}.card p{margin:0}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.grid{grid-template-columns:1fr}.foot{align-items:flex-start;flex-direction:column}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${nav}</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="${parentUrl}">${esc(t.back)}</a><span aria-hidden="true">›</span><span aria-current="page">${esc(t.n)}</span></nav><div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.k)}</div><h1>${esc(t.n)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.f)} Explore the region and its towns on the Europe Explorer map.</p><a class="cta" href="${mapUrl}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3840" height="2688" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story"><h2>${esc(t.h)}</h2><p>${esc(t.i)}</p><div class="grid">${cards}</div><article class="story"><h2>${esc(t.sh)}</h2><p>${esc(t.s)}</p></article><div class="fact"><strong>${esc(t.n)}</strong> — ${esc(t.f)} ${esc(t.d)}</div></section></main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="${parentUrl}">${esc(t.back)} ↗</a></footer></div></body></html>`,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
