import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }

const SITE='https://europe-explorer.org'
const SLUG='/places/croatia/central-croatia-slavonia'
const REGION_ID='hr-central-croatia-slavonia'
const CENTER={lat:45.55,lon:17.1,zoom:7}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const REGION=regionRegistry.regions.find(region=>region.id===REGION_ID)
const LANGS={
  "cs": {
    "locale": "cs_HR",
    "name": "Centrální Chorvatsko a Slavonie",
    "title": "Centrální Chorvatsko a Slavonie – řeky, hrady a zlaté nížiny | Europe Explorer",
    "description": "Objevte chorvatské vnitrozemí od zelených pahorků a říčních údolí po slavonské roviny, barokní města, hrady a mokřady.",
    "kicker": "Od zelených pahorků a říčních údolí po zlaté slavonské nížiny",
    "hook": "Centrální Chorvatsko a Slavonie spojují rozmanité kontinentální krajiny: zvlněné pahorky, vinice, stará města a hrady ve střední části země i široké úrodné roviny na východě. Sáva, Dráva a Dunaj utvářejí přírodní i kulturní rámec regionu, v němž se potkává venkovská tradice s barokním dědictvím.",
    "scope": "Prozkoumejte chorvatské vnitrozemí na mapě: historická města, říční krajinu, přírodní parky a tradiční sídla.",
    "cta": "Prozkoumat region na mapě",
    "areasHeading": "Krajiny mezi řekami a nížinami",
    "areasIntro": "Od pahorkatého severozápadu po východní panonské roviny se mění příroda, architektura i místní tradice.",
    "areas": [
      [
        "Pahorky, vinice a hrady",
        "Zelené Zagorje, historická sídla, zámky, termální prameny a venkovské cesty severně od Záhřebu."
      ],
      [
        "Říční údolí a historická města",
        "Sáva, Dráva a Kupa propojují města s říčními promenádami, pevnostmi, mosty a kulturními památkami."
      ],
      [
        "Slavonie, Baranja a Srijem",
        "Úrodné roviny, vinohrady, barokní Osijek, historická města a krajina mezi Drávou, Sávou a Dunajem."
      ],
      [
        "Přírodní parky a mokřady",
        "Lonjsko polje, Kopački rit a Papuk představují odlišné tváře vnitrozemské přírody – od záplavových luk po lesnaté kopce."
      ]
    ],
    "placesHeading": "Města a místa k objevování",
    "placesIntro": "Samostatné městské průvodce se přidávají postupně; regionální mapa pomáhá orientovat se v širší krajině.",
    "emptyPlaces": "Jednotlivá města a přírodní cíle budou propojeny po dokončení vlastních průvodců.",
    "back": "Zpět na průvodce Chorvatskem",
    "tag": "CENTRAL CROATIA & SLAVONIA · CROATIA",
    "storyHeading": "Kontinentální Chorvatsko v mnoha podobách",
    "story": "Centrální Chorvatsko přechází od zelených pahorků, vinic a historických sídel k otevřeným panonským nížinám Slavonie. Řeky Sáva, Dráva a Dunaj jsou přirozenými osami krajiny i dějin: podél nich vznikala města, obchodní cesty, pevnosti a úrodné zemědělské oblasti. Varaždín připomíná barokní městskou eleganci, Sisak starověké říční dědictví a Slavonie přináší Osijek, Đakovo, Vukovar i tradici vinařství. Přírodní rezervace Lonjsko polje a Kopački rit ukazují, jak výrazně zde život formuje voda.",
    "factLabel": "Věděli jste?",
    "fact": "Slavonie leží mezi Drávou, Sávou a Dunajem; její říční mokřady patří k nejvýraznějším přírodním oblastem východního Chorvatska."
  },
  "de": {
    "locale": "de_HR",
    "name": "Zentral- und Ostkroatien: Slawonien",
    "title": "Zentral- und Ostkroatien – Flüsse, Burgen und goldene Ebenen | Europe Explorer",
    "description": "Entdecken Sie Kroatiens Binnenland von grünen Hügeln und Flusstälern bis zu Slawoniens Ebenen, Barockstädten, Burgen und Feuchtgebieten.",
    "kicker": "Von grünen Hügeln und Flusstälern bis zu Slawoniens goldenen Ebenen",
    "hook": "Zentral- und Ostkroatien vereinen vielfältige kontinentale Landschaften: sanfte Hügel, Weinberge, alte Städte und Burgen im Landesinneren sowie weite fruchtbare Ebenen im Osten. Save, Drau und Donau prägen Natur und Kultur dieser Region, in der ländliche Tradition auf barockes Erbe trifft.",
    "scope": "Entdecken Sie Kroatiens Binnenland auf der Karte: historische Städte, Flusslandschaften, Naturparks und traditionelle Orte.",
    "cta": "Die Region auf der Karte entdecken",
    "areasHeading": "Landschaften zwischen Flüssen und Ebenen",
    "areasIntro": "Vom hügeligen Nordwesten bis zu den pannonischen Ebenen im Osten verändern sich Natur, Architektur und Traditionen.",
    "areas": [
      [
        "Hügel, Weinberge und Burgen",
        "Das grüne Zagorje mit historischen Anwesen, Schlössern, Thermalquellen und ländlichen Wegen nördlich von Zagreb."
      ],
      [
        "Flusstäler und historische Städte",
        "Save, Drau und Kupa verbinden Städte mit Uferpromenaden, Festungen, Brücken und Kulturdenkmälern."
      ],
      [
        "Slawonien, Baranja und Syrmien",
        "Fruchtbare Ebenen, Weinberge, das barocke Osijek, historische Städte und die Landschaft zwischen Drau, Save und Donau."
      ],
      [
        "Naturparks und Feuchtgebiete",
        "Lonjsko polje, Kopački rit und Papuk zeigen unterschiedliche Seiten der Binnenlandnatur – von Überschwemmungswiesen bis zu bewaldeten Hügeln."
      ]
    ],
    "placesHeading": "Städte und Orte zum Entdecken",
    "placesIntro": "Eigene Stadtführer werden nach und nach ergänzt; die regionale Karte hilft bei der Orientierung in der größeren Landschaft.",
    "emptyPlaces": "Einzelne Städte und Naturziele werden verknüpft, sobald ihre eigenen Reiseführer fertig sind.",
    "back": "Zurück zum Kroatienführer",
    "tag": "CENTRAL CROATIA & SLAVONIA · CROATIA",
    "storyHeading": "Das kroatische Binnenland in vielen Facetten",
    "story": "Zentralkroatien geht von grünen Hügeln, Weinbergen und historischen Orten in die offenen pannonischen Ebenen Slawoniens über. Save, Drau und Donau sind natürliche Achsen der Landschaft und ihrer Geschichte: An ihren Ufern entstanden Städte, Handelswege, Festungen und fruchtbare Agrargebiete. Varaždin steht für barocke Eleganz, Sisak für antikes Flusserbe, während Slawonien Osijek, Đakovo, Vukovar und eine lange Weinbautradition bietet. Die Naturparks Lonjsko polje und Kopački rit zeigen, wie stark das Leben hier vom Wasser geprägt ist.",
    "factLabel": "Schon gewusst?",
    "fact": "Slawonien liegt zwischen Drau, Save und Donau; seine Flussfeuchtgebiete prägen den Osten Kroatiens."
  },
  "en": {
    "locale": "en_HR",
    "name": "Central Croatia and Slavonia",
    "title": "Central Croatia and Slavonia – Rivers, Castles and Golden Plains | Europe Explorer",
    "description": "Explore Croatia’s continental heart, from green hills and river valleys to Slavonia’s plains, baroque towns, castles and wetlands.",
    "kicker": "From green hills and river valleys to Slavonia’s golden plains",
    "hook": "Central Croatia and Slavonia bring together varied continental landscapes: rolling hills, vineyards, historic towns and castles in the centre, then broad fertile plains farther east. The Sava, Drava and Danube shape the region’s natural and cultural story, where rural traditions meet baroque heritage.",
    "scope": "Explore inland Croatia on the map: historic towns, river landscapes, nature parks and traditional settlements.",
    "cta": "Explore the region on the map",
    "areasHeading": "Landscapes between rivers and plains",
    "areasIntro": "From the hilly northwest to the eastern Pannonian plains, nature, architecture and local traditions change along the way.",
    "areas": [
      [
        "Hills, vineyards and castles",
        "Green Zagorje, historic estates, castles, thermal springs and rural routes north of Zagreb."
      ],
      [
        "River valleys and historic towns",
        "The Sava, Drava and Kupa connect towns with riverside promenades, fortresses, bridges and cultural landmarks."
      ],
      [
        "Slavonia, Baranja and Srijem",
        "Fertile plains, vineyards, baroque Osijek, historic towns and landscapes between the Drava, Sava and Danube."
      ],
      [
        "Nature parks and wetlands",
        "Lonjsko polje, Kopački rit and Papuk reveal different sides of inland nature, from floodplain meadows to wooded hills."
      ]
    ],
    "placesHeading": "Towns and places to explore",
    "placesIntro": "Dedicated town guides are being added in stages; the regional map helps visitors navigate the wider landscape.",
    "emptyPlaces": "Individual towns and nature destinations will be linked as their own guides are completed.",
    "back": "Back to the Croatia guide",
    "tag": "CENTRAL CROATIA & SLAVONIA · CROATIA",
    "storyHeading": "Croatia’s continental heart in many forms",
    "story": "Central Croatia shifts from green hills, vineyards and historic settlements to Slavonia’s open Pannonian plains. The Sava, Drava and Danube form natural axes of landscape and history: towns, trade routes, fortresses and fertile agricultural districts grew along their banks. Varaždin evokes baroque urban elegance, Sisak its ancient river heritage, while Slavonia brings Osijek, Đakovo, Vukovar and a deep wine-making tradition. Lonjsko polje and Kopački rit nature parks show how closely life here is shaped by water.",
    "factLabel": "Did you know?",
    "fact": "Slavonia lies between the Drava, Sava and Danube; its river wetlands are among the defining natural landscapes of eastern Croatia."
  },
  "es": {
    "locale": "es_HR",
    "name": "Croacia central y Eslavonia",
    "title": "Croacia central y Eslavonia – ríos, castillos y llanuras doradas | Europe Explorer",
    "description": "Descubre el interior continental de Croacia, desde colinas verdes y valles fluviales hasta las llanuras, ciudades barrocas, castillos y humedales de Eslavonia.",
    "kicker": "De las colinas verdes y los valles fluviales a las llanuras doradas de Eslavonia",
    "hook": "Croacia central y Eslavonia reúnen paisajes continentales diversos: colinas suaves, viñedos, ciudades antiguas y castillos en el centro, y amplias llanuras fértiles hacia el este. Los ríos Sava, Drava y Danubio definen el entorno natural y cultural, donde las tradiciones rurales conviven con el patrimonio barroco.",
    "scope": "Explora el interior croata en el mapa: ciudades históricas, paisajes fluviales, parques naturales y pueblos tradicionales.",
    "cta": "Explorar la región en el mapa",
    "areasHeading": "Paisajes entre ríos y llanuras",
    "areasIntro": "Del noroeste ondulado a las llanuras panónicas del este cambian la naturaleza, la arquitectura y las tradiciones.",
    "areas": [
      [
        "Colinas, viñedos y castillos",
        "El verde Zagorje, fincas históricas, castillos, aguas termales y caminos rurales al norte de Zagreb."
      ],
      [
        "Valles fluviales y ciudades históricas",
        "El Sava, el Drava y el Kupa enlazan ciudades con paseos ribereños, fortalezas, puentes y patrimonio cultural."
      ],
      [
        "Eslavonia, Baranja y Srijem",
        "Llanuras fértiles, viñedos, la barroca Osijek, ciudades históricas y paisajes entre el Drava, el Sava y el Danubio."
      ],
      [
        "Parques naturales y humedales",
        "Lonjsko polje, Kopački rit y Papuk muestran distintas caras de la naturaleza interior, desde praderas inundables hasta colinas boscosas."
      ]
    ],
    "placesHeading": "Ciudades y lugares por descubrir",
    "placesIntro": "Las guías de ciudades se incorporan por etapas; el mapa regional ayuda a orientarse por el paisaje más amplio.",
    "emptyPlaces": "Las ciudades y los destinos naturales se enlazarán cuando estén listas sus guías propias.",
    "back": "Volver a la guía de Croacia",
    "tag": "CENTRAL CROATIA & SLAVONIA · CROATIA",
    "storyHeading": "El interior continental croata en múltiples paisajes",
    "story": "Croacia central pasa de colinas verdes, viñedos y pueblos históricos a las abiertas llanuras panónicas de Eslavonia. El Sava, el Drava y el Danubio son ejes naturales del paisaje y de la historia: junto a sus orillas surgieron ciudades, rutas comerciales, fortalezas y fértiles zonas agrícolas. Varaždin evoca la elegancia barroca, Sisak conserva su herencia fluvial antigua y Eslavonia reúne Osijek, Đakovo, Vukovar y una larga tradición vitivinícola. Los parques naturales de Lonjsko polje y Kopački rit muestran cuánto influye el agua en la vida de esta región.",
    "factLabel": "¿Sabías que…?",
    "fact": "Eslavonia se extiende entre el Drava, el Sava y el Danubio; sus humedales fluviales caracterizan el este de Croacia."
  },
  "fr": {
    "locale": "fr_HR",
    "name": "Croatie centrale et Slavonie",
    "title": "Croatie centrale et Slavonie – rivières, châteaux et plaines dorées | Europe Explorer",
    "description": "Découvrez l’intérieur continental de la Croatie, des collines verdoyantes et vallées fluviales aux plaines de Slavonie, villes baroques, châteaux et zones humides.",
    "kicker": "Des collines verdoyantes et vallées fluviales aux plaines dorées de Slavonie",
    "hook": "La Croatie centrale et la Slavonie réunissent des paysages continentaux variés : collines douces, vignobles, villes anciennes et châteaux au centre, puis vastes plaines fertiles à l’est. La Save, la Drave et le Danube façonnent l’identité naturelle et culturelle de cette région où les traditions rurales rencontrent le patrimoine baroque.",
    "scope": "Explorez l’intérieur croate sur la carte : villes historiques, paysages fluviaux, parcs naturels et villages traditionnels.",
    "cta": "Explorer la région sur la carte",
    "areasHeading": "Paysages entre rivières et plaines",
    "areasIntro": "Des collines du nord-ouest aux plaines pannoniennes orientales, la nature, l’architecture et les traditions évoluent.",
    "areas": [
      [
        "Collines, vignobles et châteaux",
        "Le Zagorje verdoyant, domaines historiques, châteaux, sources thermales et routes rurales au nord de Zagreb."
      ],
      [
        "Vallées fluviales et villes historiques",
        "La Save, la Drave et la Kupa relient des villes, promenades au bord de l’eau, forteresses, ponts et patrimoine culturel."
      ],
      [
        "Slavonie, Baranja et Syrmie",
        "Plaines fertiles, vignobles, Osijek baroque, villes historiques et paysages entre la Drave, la Save et le Danube."
      ],
      [
        "Parcs naturels et zones humides",
        "Lonjsko polje, Kopački rit et Papuk révèlent différentes facettes de la nature intérieure, des prairies inondables aux collines boisées."
      ]
    ],
    "placesHeading": "Villes et lieux à découvrir",
    "placesIntro": "Les guides consacrés aux villes sont ajoutés progressivement ; la carte régionale permet de situer ce vaste paysage.",
    "emptyPlaces": "Les villes et sites naturels seront reliés lorsque leurs guides dédiés seront disponibles.",
    "back": "Retour au guide de la Croatie",
    "tag": "CENTRAL CROATIA & SLAVONIA · CROATIA",
    "storyHeading": "Le cœur continental croate aux multiples visages",
    "story": "La Croatie centrale passe des collines vertes, vignobles et bourgs historiques aux vastes plaines pannoniennes de Slavonie. La Save, la Drave et le Danube forment les axes naturels du paysage et de l’histoire : villes, routes commerciales, forteresses et terres agricoles fertiles se sont développées sur leurs rives. Varaždin évoque l’élégance baroque, Sisak son héritage fluvial antique, tandis que la Slavonie réunit Osijek, Đakovo, Vukovar et une longue tradition viticole. Les parcs naturels de Lonjsko polje et Kopački rit montrent combien l’eau façonne la vie régionale.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La Slavonie se situe entre la Drave, la Save et le Danube ; ses zones humides fluviales marquent l’est de la Croatie."
  },
  "it": {
    "locale": "it_HR",
    "name": "Croazia centrale e Slavonia",
    "title": "Croazia centrale e Slavonia – fiumi, castelli e pianure dorate | Europe Explorer",
    "description": "Scopri l’entroterra continentale croato, dalle colline verdi e valli fluviali alle pianure della Slavonia, città barocche, castelli e zone umide.",
    "kicker": "Dalle colline verdi e valli fluviali alle pianure dorate della Slavonia",
    "hook": "La Croazia centrale e la Slavonia riuniscono paesaggi continentali diversi: dolci colline, vigneti, città antiche e castelli nella parte centrale, poi ampie pianure fertili verso est. Sava, Drava e Danubio definiscono il paesaggio naturale e culturale, dove le tradizioni rurali incontrano il patrimonio barocco.",
    "scope": "Esplora l’entroterra croato sulla mappa: città storiche, paesaggi fluviali, parchi naturali e borghi tradizionali.",
    "cta": "Esplora la regione sulla mappa",
    "areasHeading": "Paesaggi tra fiumi e pianure",
    "areasIntro": "Dalle colline del nord-ovest alle pianure pannoniche orientali cambiano natura, architettura e tradizioni.",
    "areas": [
      [
        "Colline, vigneti e castelli",
        "Il verde Zagorje, dimore storiche, castelli, sorgenti termali e strade rurali a nord di Zagabria."
      ],
      [
        "Valli fluviali e città storiche",
        "Sava, Drava e Kupa collegano città, passeggiate lungo i fiumi, fortezze, ponti e patrimonio culturale."
      ],
      [
        "Slavonia, Baranja e Srijem",
        "Pianure fertili, vigneti, Osijek barocca, città storiche e paesaggi tra Drava, Sava e Danubio."
      ],
      [
        "Parchi naturali e zone umide",
        "Lonjsko polje, Kopački rit e Papuk mostrano diverse forme della natura continentale, dai prati allagabili alle colline boscose."
      ]
    ],
    "placesHeading": "Città e luoghi da scoprire",
    "placesIntro": "Le guide dedicate alle città vengono aggiunte gradualmente; la mappa regionale aiuta a orientarsi nel paesaggio più ampio.",
    "emptyPlaces": "Le città e le destinazioni naturali saranno collegate quando saranno pronte le rispettive guide.",
    "back": "Torna alla guida della Croazia",
    "tag": "CENTRAL CROATIA & SLAVONIA · CROATIA",
    "storyHeading": "L’entroterra croato, un mosaico di paesaggi",
    "story": "La Croazia centrale passa da colline verdi, vigneti e borghi storici alle aperte pianure pannoniche della Slavonia. Sava, Drava e Danubio sono assi naturali del paesaggio e della storia: lungo le loro rive sono nate città, vie commerciali, fortezze e fertili aree agricole. Varaždin richiama l’eleganza barocca, Sisak conserva l’antico patrimonio fluviale, mentre la Slavonia offre Osijek, Đakovo, Vukovar e una lunga tradizione vinicola. I parchi naturali di Lonjsko polje e Kopački rit mostrano quanto l’acqua influenzi la vita della regione.",
    "factLabel": "Lo sapevi?",
    "fact": "La Slavonia si trova tra Drava, Sava e Danubio; le sue zone umide fluviali caratterizzano la Croazia orientale."
  },
  "nl": {
    "locale": "nl_HR",
    "name": "Centraal-Kroatië en Slavonië",
    "title": "Centraal-Kroatië en Slavonië – rivieren, kastelen en gouden vlaktes | Europe Explorer",
    "description": "Ontdek het continentale binnenland van Kroatië, van groene heuvels en rivierdalen tot de vlaktes, barokke steden, kastelen en wetlands van Slavonië.",
    "kicker": "Van groene heuvels en rivierdalen tot de gouden vlaktes van Slavonië",
    "hook": "Centraal-Kroatië en Slavonië combineren uiteenlopende continentale landschappen: glooiende heuvels, wijngaarden, oude steden en kastelen in het midden, gevolgd door uitgestrekte vruchtbare vlaktes in het oosten. De Sava, Drava en Donau bepalen de natuurlijke en culturele identiteit van dit gebied, waar landelijke tradities en barok erfgoed samenkomen.",
    "scope": "Verken het Kroatische binnenland op de kaart: historische steden, rivierlandschappen, natuurparken en traditionele dorpen.",
    "cta": "Verken de regio op de kaart",
    "areasHeading": "Landschappen tussen rivieren en vlaktes",
    "areasIntro": "Van het heuvelachtige noordwesten tot de oostelijke Pannonische vlaktes veranderen natuur, architectuur en tradities.",
    "areas": [
      [
        "Heuvels, wijngaarden en kastelen",
        "Het groene Zagorje, historische landhuizen, kastelen, thermale bronnen en landelijke routes ten noorden van Zagreb."
      ],
      [
        "Rivierdalen en historische steden",
        "De Sava, Drava en Kupa verbinden steden met rivierpromenades, vestingen, bruggen en cultureel erfgoed."
      ],
      [
        "Slavonië, Baranja en Srijem",
        "Vruchtbare vlaktes, wijngaarden, het barokke Osijek, historische steden en landschappen tussen Drava, Sava en Donau."
      ],
      [
        "Natuurparken en wetlands",
        "Lonjsko polje, Kopački rit en Papuk tonen verschillende kanten van de binnenlandse natuur, van overstromingsweiden tot beboste heuvels."
      ]
    ],
    "placesHeading": "Steden en plekken om te ontdekken",
    "placesIntro": "Stadsgidsen worden stap voor stap toegevoegd; de regionale kaart helpt bij het verkennen van het grotere landschap.",
    "emptyPlaces": "Steden en natuurgebieden worden gekoppeld zodra hun eigen gidsen klaar zijn.",
    "back": "Terug naar de Kroatië-gids",
    "tag": "CENTRAL CROATIA & SLAVONIA · CROATIA",
    "storyHeading": "Het continentale Kroatië in vele landschappen",
    "story": "Centraal-Kroatië loopt van groene heuvels, wijngaarden en historische plaatsen over in de open Pannonische vlaktes van Slavonië. De Sava, Drava en Donau vormen natuurlijke lijnen in het landschap en de geschiedenis: langs hun oevers ontstonden steden, handelsroutes, forten en vruchtbare landbouwgebieden. Varaždin staat voor barokke elegantie, Sisak voor eeuwenoud riviererfgoed, terwijl Slavonië Osijek, Đakovo, Vukovar en een lange wijntraditie biedt. De natuurparken Lonjsko polje en Kopački rit laten zien hoe sterk het leven hier door water wordt gevormd.",
    "factLabel": "Wist je dat?",
    "fact": "Slavonië ligt tussen de Drava, Sava en Donau; de riviermoerassen kenmerken het oosten van Kroatië."
  }
}

const esc=s=>String(s??'').replace(/[&<>\"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',"'":'&#39;'}[c]));
function mapUrl(lang){return '/?view=map&country=HR&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
export async function onRequestGet({request,params={}}) {
 const requested=params.lang||(request?new URL(request.url).searchParams.get('lang'):null);const lang=SUPPORTED.includes(requested)?requested:'en';const t=LANGS[lang]
 const languageLinks=SUPPORTED.map(code=>'<a href="'+SLUG+'?lang='+code+'"'+(code===lang?' aria-current="page"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const areaCards=t.areas.map(([name,description])=>'<article class="area-card"><h3>'+esc(name)+'</h3><p>'+esc(description)+'</p></article>').join('')
 const destinations=REGION?.destination_ids||[]
 const places=destinations.map(id=>destinationRegistry.destinations.find(d=>d.id===id)).filter(d=>d&&d.record_status==='active'&&d.route&&d.supported_languages?.includes(lang))
 const placesContent=places.length?places.map(d=>'<a class="place-card" href="'+esc(d.route)+'?lang='+lang+'"><span class="place-name">'+esc(d.localized_names?.[lang]||d.name)+'</span><span class="place-description">'+esc(d.editorial_notes||'')+'</span><span class="card-arrow" aria-hidden="true">↗</span></a>').join(''):'<p class="empty">'+esc(t.emptyPlaces)+'</p>'
 const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(t.title)+'</title><meta name="description" content="'+esc(t.description)+'"><link rel="canonical" href="'+SITE+'/'+lang+SLUG+'"><meta property="og:type" content="website"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+SITE+'/'+lang+SLUG+'"><meta name="robots" content="index,follow"><link rel="alternate" hreflang="cs" href="'+SITE+SLUG+'?lang=cs"><link rel="alternate" hreflang="de" href="'+SITE+SLUG+'?lang=de"><link rel="alternate" hreflang="en" href="'+SITE+SLUG+'?lang=en"><link rel="alternate" hreflang="es" href="'+SITE+SLUG+'?lang=es"><link rel="alternate" hreflang="fr" href="'+SITE+SLUG+'?lang=fr"><link rel="alternate" hreflang="it" href="'+SITE+SLUG+'?lang=it"><link rel="alternate" hreflang="nl" href="'+SITE+SLUG+'?lang=nl"><link rel="alternate" hreflang="x-default" href="'+SITE+SLUG+'?lang=en"><meta name="theme-color" content="#101d2b"><style>*{box-sizing:border-box}body{margin:0;background:#101d2b;color:#f0eee8;font-family:Manrope,system-ui,sans-serif}.shell{max-width:1440px;margin:auto}.topbar{padding:21px clamp(22px,5.5vw,90px);display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #293b4c}.brand{display:flex;gap:12px;align-items:center;color:#e9edf0;text-decoration:none;font:700 11px "DM Mono",monospace;letter-spacing:1.2px}.mark{color:#f2a65a;font-size:19px}.brand-light{color:#8294a2}.languages{display:flex;gap:8px;flex-wrap:wrap}.languages a{color:#aab7c0;text-decoration:none;font:10px "DM Mono",monospace;padding:7px 8px;border:1px solid #293b4c}.languages a[aria-current=page]{color:#f2a65a;border-color:#f2a65a}.hero{position:relative;overflow:hidden;padding:74px clamp(24px,10vw,160px) 78px;border-bottom:1px solid #293b4c;min-height:440px;background:radial-gradient(ellipse at 85% 20%,#263d50 0,#101d2b 50%)}.copy{position:relative;z-index:2;max-width:850px}.breadcrumb{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase}.breadcrumb:before{content:"";width:25px;height:1px;background:#f2a65a}.kicker{margin-top:27px;color:#9aabb7;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.support{font-size:14px;color:#9eafb9;margin-top:18px;line-height:1.7}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px}.cta:hover{background:#ffc17d}.cta:focus-visible,.place-card:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span,.card-arrow{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid-lines{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font:9px "DM Mono",monospace;letter-spacing:1px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.content{padding:48px clamp(24px,10vw,160px) 74px}.section-heading{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:850px}.area-grid,.place-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.area-card,.place-card{position:relative;display:flex;flex-direction:column;gap:10px;min-height:132px;padding:21px 20px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none}.area-card h3{font:600 16px Manrope,sans-serif;margin:0}.area-card p,.place-description{color:#aab7c0;font-size:13px;line-height:1.6;margin:0}.place-card[href]:hover{border-color:#f2a65a;transform:translateY(-2px)}.place-name{font:600 16px Manrope,sans-serif;padding-right:24px}.card-arrow{position:absolute;right:18px;top:18px;color:#f2a65a}.places-section{padding-top:55px}.empty{color:#aab7c0;line-height:1.7;border:1px dashed #34495b;padding:20px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px "DM Mono",monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.art{right:-55px;opacity:.26}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.68}.art{right:-155px;top:52%;opacity:.18}.cta{width:100%;min-width:0}.content{padding:38px 23px 52px}.area-grid,.place-grid{grid-template-columns:1fr}.foot{align-items:flex-start;flex-direction:column}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header><main><section class="hero"><div class="copy"><nav class="breadcrumb" aria-label="Breadcrumb"><span aria-current="page">'+esc(t.name)+'</span></nav><div class="kicker">'+esc(t.kicker)+'</div><h1>'+esc(t.name)+'</h1><p class="hook">'+esc(t.hook)+'</p><p class="support">'+esc(t.scope)+'</p><div class="hero-action"><a class="cta" href="'+esc(mapUrl(lang))+'">'+esc(t.cta)+' <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">'+esc(t.tag)+'</span><span class="visual-label b">'+CENTER.lat+'° · '+CENTER.lon+'°</span></div></section><section class="content" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">'+esc(t.areasHeading)+'</h2><p class="section-intro">'+esc(t.areasIntro)+'</p><div class="area-grid">'+areaCards+'</div><section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">'+esc(t.placesHeading)+'</h2><p class="section-intro">'+esc(t.placesIntro)+'</p><div class="place-grid">'+placesContent+'</div></section><section class="places-section" aria-labelledby="story-heading"><h2 class="section-heading" id="story-heading">'+esc(t.storyHeading)+'</h2><p class="section-intro">'+esc(t.story)+'</p><div class="empty"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></section></section></main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/slovenia">'+esc(t.back)+' ↗</a></footer></div></body></html>'
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
