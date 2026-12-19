import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
const SITE='https://europe-explorer.org',SLUG='/places/germany/oberpfalz',ID='de-oberpfalz',LANGS=['cs','de','en','es','fr','it','nl'],CENTER={lat:49.02,lon:12.10,zoom:8},REGION=regionRegistry.regions.find(x=>x.id===ID)
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Walhalla%20Luftaufnahme%20%282020%29.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Walhalla_Luftaufnahme_(2020).jpg',author:'Thomas Wolf (Der Wolf im Wald)',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const T={
  "cs": {
    "n": "Horní Falc (Regierungsbezirk Oberpfalz)",
    "title": "Horní Falc – Regensburg, Walhalla a lesy na české hranici | Europe Explorer",
    "d": "Poznejte Horní Falc: Regensburg, Walhalla nad Dunajem, historický Amberg, jezerní krajinu a lesnaté pohraničí s Českem.",
    "k": "Bavorsko mezi Dunajem, žulovými kopci a českou hranicí",
    "lead": "Horní Falc je severovýchodní kout Bavorska, kde se středověké město Regensburg a monumentální Walhalla potkávají s rybniční krajinou, starými hornickými městy a lesy Českého pohraničí. Region má vlastní výraznou kulturu i poklidný, přírodě blízký rytmus.",
    "f": "9 688 km²; přibližně 1,1 milionu obyvatel; 7 okresů, 3 samostatná města a 223 obcí.",
    "cta": "Prozkoumat Horní Falc na mapě",
    "h": "Čtyři tváře Horní Falce",
    "i": "Od dunajské metropole po žulové lesy a rybniční krajinu se zde mění historie, příroda i místní tradice:",
    "a": [
      [
        "Regensburg a Dunaj",
        "Historické město s UNESCO starým centrem a římskými kořeny představuje kulturní srdce regionu. Kamenný most a katedrála sv. Petra připomínají jeho význam na středověkých obchodních cestách."
      ],
      [
        "Walhalla nad řekou",
        "Neoklasicistní památník u Donaustaufu připomíná antický chrám a tyčí se nad širokým údolím Dunaje. Jeho síň slávy byla otevřena roku 1842 z iniciativy bavorského krále Ludvíka I."
      ],
      [
        "Amberg a hornická minulost",
        "Amberg si zachoval středověké hradby, charakteristické městské brány a stopy po dlouhé tradici těžby a zpracování železné rudy v okolí."
      ],
      [
        "Land der 1000 Teiche a pohraniční lesy",
        "Severovýchod regionu je známý rybníky u Tirschenreuthu, Zoiglovou pivní tradicí a rozsáhlými lesy Oberpfälzer Wald, které pokračují směrem k Česku."
      ]
    ],
    "sh": "Dunajská historie, rybníky a lesy na okraji Bavorska",
    "s": "Horní Falc leží na severovýchodním okraji Bavorska a její příběh se neodehrává jen v jednom městě. Regensburg, někdejší významné říšské a obchodní centrum na Dunaji, dodnes uchovává mimořádně zachovalé historické jádro zapsané na seznamu UNESCO. Nad řekou u Donaustaufu stojí Walhalla, řeckým chrámem inspirovaný památník, který nechal vybudovat král Ludvík I. Bavorský. Směrem na sever a východ se městská krajina mění v žulové vrchy, lesy a rybníky kolem Tirschenreuthu, přezdívané země tisíce rybníků. Amberg připomíná středověké obchodní a hornické dějiny, zatímco Weiden a menší města ukazují dnešní regionální život. Horní Falc je tak místem kontrastů: dunajská kultura, industriální dědictví, tradiční Zoigl a příroda, která plynule přechází do českého pohraničí.",
    "back": "Zpět na průvodce Bavorskem",
    "tag": "HORNÍ FALC · BAVORSKO",
    "imageAlt": "Walhalla nad údolím Dunaje poblíž Regensburgu"
  },
  "de": {
    "n": "Oberpfalz (Regierungsbezirk Oberpfalz)",
    "title": "Oberpfalz – Regensburg, Walhalla und Wälder an der Grenze | Europe Explorer",
    "d": "Entdecken Sie die Oberpfalz: Regensburg, die Walhalla über der Donau, Amberg, Teichlandschaften und die Wälder an der tschechischen Grenze.",
    "k": "Bayern zwischen Donau, Granithügeln und tschechischer Grenze",
    "lead": "Die Oberpfalz ist Bayerns nordöstliche Region: Hier treffen die mittelalterliche Donaustadt Regensburg und die monumentale Walhalla auf Teichlandschaften, alte Bergbaustädte und die Wälder des Grenzlandes. Die Region besitzt eine eigene Kultur und einen ruhigen, naturnahen Rhythmus.",
    "f": "9.688 km²; rund 1,1 Millionen Einwohner; 7 Landkreise, 3 kreisfreie Städte und 223 Gemeinden.",
    "cta": "Oberpfalz auf der Karte entdecken",
    "h": "Vier Gesichter der Oberpfalz",
    "i": "Von der Donaumetropole bis zu Granitwäldern und Teichlandschaften wechseln Geschichte, Natur und regionale Traditionen:",
    "a": [
      [
        "Regensburg und die Donau",
        "Die historische Stadt mit UNESCO-Altstadt und römischen Wurzeln bildet das kulturelle Herz der Region. Steinerne Brücke und Dom erinnern an ihre Bedeutung auf mittelalterlichen Handelswegen."
      ],
      [
        "Walhalla über dem Fluss",
        "Das neoklassizistische Denkmal bei Donaustauf erinnert an einen antiken Tempel und erhebt sich über dem weiten Donautal. Die Ruhmeshalle wurde 1842 auf Initiative König Ludwigs I. von Bayern eröffnet."
      ],
      [
        "Amberg und die Bergbaugeschichte",
        "Amberg bewahrt mittelalterliche Stadtmauern, markante Stadttore und Spuren der langen Tradition von Erzabbau und Eisenverarbeitung in der Umgebung."
      ],
      [
        "Land der 1000 Teiche und Grenzwälder",
        "Der Nordosten ist für die Teiche bei Tirschenreuth, die Zoigl-Biertradition und ausgedehnte Wälder des Oberpfälzer Waldes bekannt, die sich Richtung Tschechien fortsetzen."
      ]
    ],
    "sh": "Donaustädte, Teiche und Wälder am Rand Bayerns",
    "s": "Die Oberpfalz liegt im Nordosten Bayerns, und ihre Geschichte konzentriert sich nicht auf eine einzige Stadt. Regensburg, einst ein bedeutendes Reichs- und Handelszentrum an der Donau, bewahrt bis heute eine außergewöhnlich gut erhaltene Altstadt, die zum UNESCO-Welterbe gehört. Über dem Fluss bei Donaustauf steht die Walhalla, ein von griechischen Tempeln inspiriertes Denkmal, das König Ludwig I. von Bayern errichten ließ. Weiter nach Norden und Osten verwandelt sich die Stadtlandschaft in Granithügel, Wälder und Teiche rund um Tirschenreuth, die als Land der tausend Teiche bekannt sind. Amberg erinnert an mittelalterliche Handels- und Bergbaugeschichte, während Weiden und kleinere Städte den heutigen Alltag der Region zeigen. Die Oberpfalz verbindet damit Gegensätze: Danube culture, industrielles Erbe, Zoigl-Tradition und Natur, die nahtlos in das tschechische Grenzgebiet übergeht.",
    "back": "Zurück zum Bayern-Guide",
    "tag": "OBERPFALZ · BAYERN",
    "imageAlt": "Walhalla über dem Donautal bei Regensburg"
  },
  "en": {
    "n": "Upper Palatinate (Regierungsbezirk Oberpfalz)",
    "title": "Upper Palatinate – Regensburg, Walhalla and border forests | Europe Explorer",
    "d": "Explore the Upper Palatinate: Regensburg, the Walhalla above the Danube, historic Amberg, pond country and forests along the Czech border.",
    "k": "Bavaria between the Danube, granite hills and the Czech frontier",
    "lead": "The Upper Palatinate is Bavaria’s northeastern corner, where medieval Regensburg and the monumental Walhalla meet pond landscapes, old mining towns and the forests of the Czech borderlands. It has a distinct regional culture and a quiet, nature-oriented pace.",
    "f": "9,688 km²; around 1.1 million residents; 7 rural districts, 3 independent cities and 223 municipalities.",
    "cta": "Explore the Upper Palatinate on the map",
    "h": "Four sides of the Upper Palatinate",
    "i": "From the Danube capital to granite forests and pond country, history, nature and local traditions change across the region:",
    "a": [
      [
        "Regensburg and the Danube",
        "The historic city, with its UNESCO-listed old town and Roman roots, is the region’s cultural heart. The Stone Bridge and St Peter’s Cathedral recall its role on medieval trade routes."
      ],
      [
        "Walhalla above the river",
        "The neoclassical memorial near Donaustauf evokes an ancient temple and rises above the broad Danube valley. Its hall of fame opened in 1842 under King Ludwig I of Bavaria."
      ],
      [
        "Amberg and mining heritage",
        "Amberg retains medieval walls, distinctive town gates and traces of the long local history of ore mining and ironworking."
      ],
      [
        "Land of a Thousand Ponds and border woods",
        "The northeast is known for the ponds around Tirschenreuth, the Zoigl beer tradition and the extensive forests of the Upper Palatinate Forest stretching towards Czechia."
      ]
    ],
    "sh": "Danube history, ponds and forests on Bavaria’s edge",
    "s": "The Upper Palatinate lies in northeastern Bavaria, and its story is not confined to one city. Regensburg, once an important imperial and trading centre on the Danube, still preserves an exceptionally intact historic centre listed as a UNESCO World Heritage Site. Above the river near Donaustauf stands the Walhalla, a memorial inspired by Greek temples and commissioned by King Ludwig I of Bavaria. Farther north and east, the urban landscape gives way to granite hills, forests and the ponds around Tirschenreuth, known as the Land of a Thousand Ponds. Amberg recalls medieval commerce and mining, while Weiden and smaller towns reveal the region’s contemporary life. The Upper Palatinate is a place of contrasts: Danube culture, industrial heritage, the Zoigl tradition and nature that flows seamlessly into the Czech borderlands.",
    "back": "Back to the Bavaria guide",
    "tag": "UPPER PALATINATE · BAVARIA",
    "imageAlt": "Walhalla above the Danube valley near Regensburg"
  },
  "es": {
    "n": "Alto Palatinado (Regierungsbezirk Oberpfalz)",
    "title": "Alto Palatinado – Ratisbona, Walhalla y bosques fronterizos | Europe Explorer",
    "d": "Descubre el Alto Palatinado: Ratisbona, Walhalla sobre el Danubio, Amberg, tierras de estanques y bosques junto a la frontera checa.",
    "k": "Baviera entre el Danubio, colinas de granito y la frontera checa",
    "lead": "El Alto Palatinado es la esquina nororiental de Baviera: la medieval Ratisbona y la monumental Walhalla conviven con paisajes de estanques, antiguas ciudades mineras y bosques fronterizos. La región conserva una cultura propia y un ritmo tranquilo, cercano a la naturaleza.",
    "f": "9.688 km²; alrededor de 1,1 millones de habitantes; 7 distritos, 3 ciudades independientes y 223 municipios.",
    "cta": "Explorar el Alto Palatinado en el mapa",
    "h": "Cuatro caras del Alto Palatinado",
    "i": "Desde la capital del Danubio hasta los bosques de granito y los estanques, cambian la historia, la naturaleza y las tradiciones locales:",
    "a": [
      [
        "Ratisbona y el Danubio",
        "La ciudad histórica, con su casco antiguo UNESCO y raíces romanas, es el corazón cultural de la región. El puente de piedra y la catedral recuerdan su importancia en las rutas comerciales medievales."
      ],
      [
        "Walhalla sobre el río",
        "El monumento neoclásico cerca de Donaustauf evoca un templo antiguo y se alza sobre el amplio valle del Danubio. Su sala de la fama abrió en 1842 por iniciativa del rey Luis I de Baviera."
      ],
      [
        "Amberg y el pasado minero",
        "Amberg conserva murallas medievales, puertas urbanas características y huellas de la larga tradición de extracción y transformación del mineral de hierro."
      ],
      [
        "Tierra de los Mil Estanques y bosques fronterizos",
        "El noreste es conocido por los estanques de Tirschenreuth, la tradición cervecera Zoigl y los extensos bosques del Oberpfälzer Wald, que continúan hacia Chequia."
      ]
    ],
    "sh": "Historia del Danubio, estanques y bosques en el extremo de Baviera",
    "s": "El Alto Palatinado se encuentra en el noreste de Baviera y su historia no se concentra en una sola ciudad. Ratisbona, antiguo centro imperial y comercial a orillas del Danubio, conserva un casco histórico excepcionalmente bien preservado que forma parte del Patrimonio Mundial de la UNESCO. Sobre el río, cerca de Donaustauf, se levanta Walhalla, un monumento inspirado en los templos griegos y encargado por el rey Luis I de Baviera. Más al norte y al este, el paisaje urbano se transforma en colinas de granito, bosques y estanques alrededor de Tirschenreuth, conocida como la Tierra de los Mil Estanques. Amberg recuerda el comercio medieval y la minería, mientras Weiden y otras ciudades muestran la vida regional actual. El Alto Palatinado reúne contrastes: cultura del Danubio, legado industrial, tradición Zoigl y naturaleza que se prolonga sin interrupción hacia la frontera checa.",
    "back": "Volver a la guía de Baviera",
    "tag": "ALTO PALATINADO · BAVIERA",
    "imageAlt": "Walhalla sobre el valle del Danubio cerca de Ratisbona"
  },
  "fr": {
    "n": "Haut-Palatinat (Regierungsbezirk Oberpfalz)",
    "title": "Haut-Palatinat – Ratisbonne, Walhalla et forêts frontalières | Europe Explorer",
    "d": "Découvrez le Haut-Palatinat : Ratisbonne, Walhalla au-dessus du Danube, Amberg, pays des étangs et forêts près de la frontière tchèque.",
    "k": "La Bavière entre Danube, collines granitiques et frontière tchèque",
    "lead": "Le Haut-Palatinat est le coin nord-est de la Bavière, où Ratisbonne médiévale et la monumentale Walhalla côtoient des paysages d’étangs, d’anciennes villes minières et les forêts de la frontière. La région possède une culture singulière et un rythme paisible, proche de la nature.",
    "f": "9 688 km² ; environ 1,1 million d’habitants ; 7 arrondissements, 3 villes indépendantes et 223 communes.",
    "cta": "Explorer le Haut-Palatinat sur la carte",
    "h": "Quatre visages du Haut-Palatinat",
    "i": "De la capitale du Danube aux forêts granitiques et aux étangs, l’histoire, la nature et les traditions locales changent au fil du territoire :",
    "a": [
      [
        "Ratisbonne et le Danube",
        "La ville historique, avec sa vieille ville inscrite à l’UNESCO et ses racines romaines, est le cœur culturel de la région. Le pont de pierre et la cathédrale rappellent son rôle sur les routes commerciales médiévales."
      ],
      [
        "Walhalla au-dessus du fleuve",
        "Le monument néoclassique près de Donaustauf évoque un temple antique et domine la vaste vallée du Danube. Son panthéon a ouvert en 1842 à l’initiative du roi Louis Ier de Bavière."
      ],
      [
        "Amberg et l’histoire minière",
        "Amberg conserve des remparts médiévaux, des portes urbaines caractéristiques et les traces d’une longue tradition d’extraction et de travail du minerai de fer."
      ],
      [
        "Pays des mille étangs et forêts frontalières",
        "Le nord-est est connu pour les étangs autour de Tirschenreuth, la tradition brassicole Zoigl et les vastes forêts de l’Oberpfälzer Wald qui se prolongent vers la Tchéquie."
      ]
    ],
    "sh": "Histoire danubienne, étangs et forêts aux confins de la Bavière",
    "s": "Le Haut-Palatinat se situe au nord-est de la Bavière et son histoire ne se résume pas à une seule ville. Ratisbonne, autrefois grand centre impérial et commercial sur le Danube, conserve un centre historique remarquablement intact inscrit au patrimoine mondial de l’UNESCO. Au-dessus du fleuve, près de Donaustauf, se dresse la Walhalla, un monument inspiré des temples grecs et commandé par le roi Louis Ier de Bavière. Plus au nord et à l’est, les villes cèdent la place aux collines granitiques, aux forêts et aux étangs de Tirschenreuth, surnommés le pays des mille étangs. Amberg évoque le commerce médiéval et les mines, tandis que Weiden et les petites villes racontent la vie actuelle. Le Haut-Palatinat associe culture du Danube, héritage industriel, tradition Zoigl et nature qui se prolonge vers la frontière tchèque.",
    "back": "Retour au guide de Bavière",
    "tag": "HAUT-PALATINAT · BAVIÈRE",
    "imageAlt": "Walhalla au-dessus de la vallée du Danube près de Ratisbonne"
  },
  "it": {
    "n": "Alto Palatinato (Regierungsbezirk Oberpfalz)",
    "title": "Alto Palatinato – Ratisbona, Walhalla e foreste di confine | Europe Explorer",
    "d": "Scopri l’Alto Palatinato: Ratisbona, Walhalla sul Danubio, Amberg, paesaggi di stagni e foreste al confine ceco.",
    "k": "La Baviera tra Danubio, colline granitiche e confine ceco",
    "lead": "L’Alto Palatinato è l’angolo nord-orientale della Baviera, dove Ratisbona medievale e la monumentale Walhalla incontrano paesaggi di stagni, antiche città minerarie e foreste di confine. La regione conserva una cultura distinta e un ritmo tranquillo, vicino alla natura.",
    "f": "9.688 km²; circa 1,1 milioni di abitanti; 7 circondari, 3 città indipendenti e 223 comuni.",
    "cta": "Esplora l’Alto Palatinato sulla mappa",
    "h": "Quattro volti dell’Alto Palatinato",
    "i": "Dalla capitale sul Danubio ai boschi granitici e ai paesaggi di stagni, storia, natura e tradizioni locali cambiano lungo la regione:",
    "a": [
      [
        "Ratisbona e il Danubio",
        "La città storica, con il centro antico UNESCO e le radici romane, è il cuore culturale della regione. Il ponte di pietra e la cattedrale ricordano il suo ruolo nelle vie commerciali medievali."
      ],
      [
        "Walhalla sopra il fiume",
        "Il monumento neoclassico vicino a Donaustauf richiama un tempio antico e domina l’ampia valle del Danubio. La sala della fama fu inaugurata nel 1842 per iniziativa del re Ludovico I di Baviera."
      ],
      [
        "Amberg e la storia mineraria",
        "Amberg conserva mura medievali, porte cittadine caratteristiche e tracce della lunga tradizione di estrazione e lavorazione del minerale di ferro."
      ],
      [
        "Terra dei mille stagni e foreste di confine",
        "Il nord-est è noto per gli stagni di Tirschenreuth, la tradizione birraria Zoigl e le vaste foreste dell’Oberpfälzer Wald che proseguono verso la Cechia."
      ]
    ],
    "sh": "Storia del Danubio, stagni e foreste ai margini della Baviera",
    "s": "L’Alto Palatinato si trova nel nord-est della Baviera e la sua storia non ruota attorno a una sola città. Ratisbona, un tempo importante centro imperiale e commerciale sul Danubio, conserva un centro storico eccezionalmente intatto, riconosciuto patrimonio mondiale UNESCO. Sopra il fiume, vicino a Donaustauf, sorge la Walhalla, monumento ispirato ai templi greci e voluto dal re Ludovico I di Baviera. Più a nord e a est il paesaggio urbano lascia spazio a colline granitiche, foreste e stagni intorno a Tirschenreuth, nota come Terra dei Mille Stagni. Amberg ricorda il commercio medievale e l’attività mineraria, mentre Weiden e le città minori mostrano la vita regionale contemporanea. L’Alto Palatinato unisce contrasti: cultura danubiana, eredità industriale, tradizione Zoigl e natura che continua senza soluzione di continuità verso il confine ceco.",
    "back": "Torna alla guida della Baviera",
    "tag": "ALTO PALATINATO · BAVIERA",
    "imageAlt": "Walhalla sopra la valle del Danubio vicino a Ratisbona"
  },
  "nl": {
    "n": "Opper-Palts (Regierungsbezirk Oberpfalz)",
    "title": "Opper-Palts – Regensburg, Walhalla en grensbossen | Europe Explorer",
    "d": "Ontdek Opper-Palts: Regensburg, Walhalla boven de Donau, Amberg, vijverland en bossen bij de Tsjechische grens.",
    "k": "Beieren tussen de Donau, granietheuvels en de Tsjechische grens",
    "lead": "Opper-Palts is de noordoostelijke hoek van Beieren, waar middeleeuws Regensburg en de monumentale Walhalla samenkomen met vijverlandschappen, oude mijnstadjes en grensbossen. De regio heeft een eigen cultuur en een rustig, natuurgericht ritme.",
    "f": "9.688 km²; ongeveer 1,1 miljoen inwoners; 7 Landkreis, 3 zelfstandige steden en 223 gemeenten.",
    "cta": "Ontdek Opper-Palts op de kaart",
    "h": "Vier gezichten van Opper-Palts",
    "i": "Van de Donauhoofdstad tot granietbossen en vijverland veranderen geschiedenis, natuur en lokale tradities:",
    "a": [
      [
        "Regensburg en de Donau",
        "De historische stad met haar UNESCO-binnenstad en Romeinse wortels is het culturele hart van de regio. De stenen brug en de Dom herinneren aan haar rol op middeleeuwse handelsroutes."
      ],
      [
        "Walhalla boven de rivier",
        "Het neoklassieke monument bij Donaustauf doet denken aan een antieke tempel en torent boven het brede Donaudal uit. De erehal opende in 1842 op initiatief van koning Ludwig I van Beieren."
      ],
      [
        "Amberg en mijnbouwgeschiedenis",
        "Amberg bewaart middeleeuwse stadsmuren, karakteristieke stadspoorten en sporen van de lange traditie van ertswinning en ijzerbewerking."
      ],
      [
        "Land van duizend vijvers en grensbossen",
        "Het noordoosten staat bekend om de vijvers rond Tirschenreuth, de Zoigl-biertraditie en de uitgestrekte bossen van de Oberpfälzer Wald richting Tsjechië."
      ]
    ],
    "sh": "Donaugeschiedenis, vijvers en bossen aan de rand van Beieren",
    "s": "Opper-Palts ligt in het noordoosten van Beieren en zijn verhaal draait niet om één stad. Regensburg, ooit een belangrijk keizerlijk en handelscentrum aan de Donau, heeft een uitzonderlijk goed bewaard historisch centrum dat op de UNESCO-Werelderfgoedlijst staat. Boven de rivier bij Donaustauf staat de Walhalla, een monument geïnspireerd op Griekse tempels en gebouwd in opdracht van koning Ludwig I van Beieren. Verder naar het noorden en oosten maken steden plaats voor granieten heuvels, bossen en vijvers rond Tirschenreuth, bekend als het Land van Duizend Vijvers. Amberg herinnert aan middeleeuwse handel en mijnbouw, terwijl Weiden en kleinere plaatsen het huidige regionale leven laten zien. Opper-Palts brengt contrasten samen: Donaucultuur, industrieel erfgoed, Zoigl-traditie en natuur die naadloos overgaat in het Tsjechische grensgebied.",
    "back": "Terug naar de Beieren-gids",
    "tag": "OPPER-PALTS · BEIEREN",
    "imageAlt": "Walhalla boven het Donaudal bij Regensburg"
  }
}
function esc(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
export async function onRequestGet({params}){const lang=String(params.lang||'').toLowerCase();if(!LANGS.includes(lang)||!REGION||REGION.record_status!=='active'||!['source_implemented','published'].includes(REGION.publication_status))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=T[lang],canonical=SITE+'/'+lang+SLUG,parentUrl='/'+lang+'/places/germany/bayern',mapUrl='/?view=map&country=DE&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom+'&lang='+lang,alts=LANGS.map(x=>'<link rel="alternate" hreflang="'+x+'" href="'+SITE+'/'+x+SLUG+'">').join('\n'),nav=LANGS.map(x=>'<a href="/'+x+SLUG+'" hreflang="'+x+'" lang="'+x+'"'+(x===lang?' aria-current="page" class="active"':'')+'>'+x.toUpperCase()+'</a>').join(''),cards=t.a.map(([h,p])=>'<article class="card"><h3>'+esc(h)+'</h3><p>'+esc(p)+'</p></article>').join(''),ld=[{'@context':'https://schema.org','@type':'AdministrativeArea',name:t.n,containedInPlace:{'@type':'AdministrativeArea',name:'Bayern'},description:t.d,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.back,item:SITE+'/de/places/germany/bayern'},{'@type':'ListItem',position:2,name:t.n,item:canonical}]}];return new Response(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.d)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alts}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${lang}_DE"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.d)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script><style>@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${nav}</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="${parentUrl}">${esc(t.back)}</a><span aria-hidden="true">›</span><span aria-current="page">${esc(t.n)}</span></nav><div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.k)}</div><h1>${esc(t.n)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.f)} Explore the region and its towns on the Europe Explorer map.</p><a class="cta" href="${mapUrl}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2500" height="1667" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story"><h2>${esc(t.h)}</h2><p>${esc(t.i)}</p><div class="grid">${cards}</div><article class="story"><h2>${esc(t.sh)}</h2><p>${esc(t.s)}</p></article><div class="fact"><strong>${esc(t.n)}</strong> — ${esc(t.f)} ${esc(t.d)}</div></section></main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="${parentUrl}">${esc(t.back)} ↗</a></footer></div></body></html>`,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
