import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }

const SITE='https://europe-explorer.org'
const SLUG='/places/croatia/krapinsko-zagorska-zupanija'
const REGION_ID='hr-krapinsko-zagorska-zupanija'
const CENTER={lat:46.05,lon:15.85,zoom:8}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const REGION=regionRegistry.regions.find(region=>region.id===REGION_ID)
const LANGS={
  "cs": {
    "locale": "cs_HR",
    "name": "Krapinsko-zagorska županija",
    "title": "Krapinsko-zagorska županija – hrady, lázně a zelené Zagorje | Europe Explorer",
    "description": "Objevte Krapinsko-zagorskou župu severně od Záhřebu: zelené pahorky, hrady, lázně, Krapinu a tradiční vesnice.",
    "kicker": "Zelené pahorky, historické hrady a lázeňská tradice",
    "hook": "Krapinsko-zagorska županija leží severně od Záhřebu v krajině zelených pahorků, vinic, vesnic a historických sídel. Zagorje láká na hrady, termální lázně, místní gastronomii a Krapinu s významným muzeem neandertálců.",
    "scope": "Poznejte chorvatské Zagorje: malebnou krajinu, kulturní dědictví a klidné výletní cíle nedaleko hlavního města.",
    "cta": "Prozkoumat župu na mapě",
    "areasHeading": "Krajiny a zážitky Zagorje",
    "areasIntro": "Zagorje spojuje zvlněné pahorky, údolí, vinice a městečka s bohatou historií.",
    "areas": [
      [
        "Green hills",
        "Rolling countryside and wooded ridges."
      ],
      [
        "Castles",
        "Historic fortresses and manor houses."
      ],
      [
        "Krapina",
        "Neanderthal heritage and museum."
      ],
      [
        "Thermal spas",
        "Wellness, local cuisine and village traditions."
      ]
    ],
    "placesHeading": "Města a místa k objevování",
    "placesIntro": "Městské průvodce a zajímavosti budou propojovány po dokončení vlastních landing pages.",
    "emptyPlaces": "Městské průvodce a zajímavosti budou propojovány po dokončení vlastních landing pages.",
    "back": "Zpět na průvodce Chorvatskem",
    "tag": "KRAPINSKO-ZAGORSKA ŽUPANIJA · CROATIA",
    "storyHeading": "Zagorje – zelené srdce severního Chorvatska",
    "story": "Krapinsko-zagorska županija je správní župa severně od Záhřebu a patří k malebným oblastem chorvatského vnitrozemí. Krajinu charakterizují zelené pahorky, údolí, vinice a drobná sídla, nad nimiž se zvedají hrady a zámky. Krapina proslula archeologickými nálezy neandertálců a muzeem pravěku, zatímco lázeňská střediska navazují na tradici termálních vod. Zagorje si uchovává venkovský charakter, místní gastronomii a kulturní dědictví a nabízí přírodu, historii i jednodenní výlety ze Záhřebu.",
    "factLabel": "Věděli jste?",
    "fact": "Krapina patří mezi evropsky proslulé lokality neandertálských nálezů."
  },
  "de": {
    "locale": "de_HR",
    "name": "Krapinsko-zagorska županija",
    "title": "Krapinsko-zagorska županija – Burgen, Thermalbäder und grüne Hügel | Europe Explorer",
    "description": "Entdecken Sie Krapina-Zagorje nördlich von Zagreb: grüne Hügel, Burgen, Thermalbäder, Krapina und traditionelle Dörfer.",
    "kicker": "Grüne Hügel, historische Burgen und Thermaltradition",
    "hook": "Die Gespanschaft Krapina-Zagorje liegt nördlich von Zagreb zwischen grünen Hügeln, Weinbergen, Dörfern und historischen Anwesen. Zagorje lockt mit Burgen, Thermalbädern, regionaler Küche und Krapinas bekanntem Neandertaler-Museum.",
    "scope": "Entdecken Sie Kroatiens Zagorje: Landschaft, kulturelles Erbe und ruhige Ausflugsziele nahe der Hauptstadt.",
    "cta": "Die Gespanschaft auf der Karte entdecken",
    "areasHeading": "Landschaften und Erlebnisse in Zagorje",
    "areasIntro": "Sanfte Hügel, Täler, Weinberge und kleine Orte verbinden Natur und Geschichte.",
    "areas": [
      [
        "Green hills",
        "Rolling countryside and wooded ridges."
      ],
      [
        "Castles",
        "Historic fortresses and manor houses."
      ],
      [
        "Krapina",
        "Neanderthal heritage and museum."
      ],
      [
        "Thermal spas",
        "Wellness, local cuisine and village traditions."
      ]
    ],
    "placesHeading": "Städte und Orte zum Entdecken",
    "placesIntro": "Stadtführer und Sehenswürdigkeiten werden nach Fertigstellung ihrer eigenen Landingpages verknüpft.",
    "emptyPlaces": "Stadtführer und Sehenswürdigkeiten werden nach Fertigstellung ihrer eigenen Landingpages verknüpft.",
    "back": "Zurück zum Kroatienführer",
    "tag": "KRAPINA-ZAGORJE · CROATIA",
    "storyHeading": "Zagorje – das grüne Herz Nordkroatiens",
    "story": "Die Gespanschaft Krapina-Zagorje liegt nördlich von Zagreb und zählt zu den malerischen Regionen des kroatischen Binnenlands. Grüne Hügel, Täler, Weinberge und kleine Siedlungen prägen die Landschaft, über der Burgen und Schlösser thronen. Krapina ist für Neandertalerfunde und ein Museum zur Urgeschichte bekannt, während Thermalorte eine lange Tradition warmer Quellen fortsetzen. Zagorje bewahrt ländlichen Charakter, regionale Küche und kulturelles Erbe und bietet Natur, Geschichte und entspannte Tagesausflüge.",
    "factLabel": "Schon gewusst?",
    "fact": "Krapina zählt zu den bekannten Neandertaler-Fundorten Europas."
  },
  "en": {
    "locale": "en_HR",
    "name": "Krapina-Zagorje County",
    "title": "Krapina-Zagorje County – castles, thermal spas and green hills | Europe Explorer",
    "description": "Explore Krapina-Zagorje County north of Zagreb: green hills, castles, thermal spas, Krapina and traditional villages.",
    "kicker": "Green hills, historic castles and thermal traditions",
    "hook": "Krapina-Zagorje County lies north of Zagreb among rolling green hills, vineyards, villages and historic estates. Zagorje is known for castles, thermal spas, local food and Krapina’s renowned Neanderthal museum.",
    "scope": "Discover Croatia’s Zagorje: scenic countryside, cultural heritage and peaceful day trips close to the capital.",
    "cta": "Explore the county on the map",
    "areasHeading": "Landscapes and experiences in Zagorje",
    "areasIntro": "Gentle hills, valleys, vineyards and small towns bring nature and history together.",
    "areas": [
      [
        "Green hills",
        "Rolling countryside and wooded ridges."
      ],
      [
        "Castles",
        "Historic fortresses and manor houses."
      ],
      [
        "Krapina",
        "Neanderthal heritage and museum."
      ],
      [
        "Thermal spas",
        "Wellness, local cuisine and village traditions."
      ]
    ],
    "placesHeading": "Towns and places to discover",
    "placesIntro": "Town guides and highlights will be linked as dedicated landing pages are completed.",
    "emptyPlaces": "Town guides and highlights will be linked as dedicated landing pages are completed.",
    "back": "Back to the Croatia guide",
    "tag": "KRAPINA-ZAGORJE COUNTY · CROATIA",
    "storyHeading": "Zagorje – the green heart of northern Croatia",
    "story": "Krapina-Zagorje County lies north of Zagreb and is one of the picturesque areas of Croatia’s inland region. Green hills, valleys, vineyards and small settlements shape the countryside, with castles and manor houses above. Krapina is famous for Neanderthal discoveries and its prehistoric museum, while spa towns continue a tradition of thermal waters. Zagorje retains its rural character, local cuisine and cultural heritage, offering a mix of history, nature and relaxed day trips.",
    "factLabel": "Did you know?",
    "fact": "Krapina is one of Europe’s renowned Neanderthal discovery sites."
  },
  "es": {
    "locale": "es_HR",
    "name": "Condado de Krapina-Zagorje",
    "title": "Condado de Krapina-Zagorje – castillos, balnearios y colinas verdes | Europe Explorer",
    "description": "Descubre Krapina-Zagorje al norte de Zagreb: colinas verdes, castillos, balnearios, Krapina y pueblos tradicionales.",
    "kicker": "Colinas verdes, castillos históricos y tradición termal",
    "hook": "El condado de Krapina-Zagorje está al norte de Zagreb, entre colinas verdes, viñedos, pueblos y fincas históricas. Zagorje destaca por sus castillos, balnearios, gastronomía local y el museo neandertal de Krapina.",
    "scope": "Descubre el Zagorje croata: paisajes, patrimonio cultural y excursiones tranquilas cerca de la capital.",
    "cta": "Explorar el condado en el mapa",
    "areasHeading": "Paisajes y experiencias de Zagorje",
    "areasIntro": "Colinas suaves, valles, viñedos y pequeñas localidades unen naturaleza e historia.",
    "areas": [
      [
        "Green hills",
        "Rolling countryside and wooded ridges."
      ],
      [
        "Castles",
        "Historic fortresses and manor houses."
      ],
      [
        "Krapina",
        "Neanderthal heritage and museum."
      ],
      [
        "Thermal spas",
        "Wellness, local cuisine and village traditions."
      ]
    ],
    "placesHeading": "Ciudades y lugares por descubrir",
    "placesIntro": "Los guías urbanos y lugares destacados se enlazarán cuando estén listas sus páginas específicas.",
    "emptyPlaces": "Los guías urbanos y lugares destacados se enlazarán cuando estén listas sus páginas específicas.",
    "back": "Volver a la guía de Croacia",
    "tag": "KRAPINA-ZAGORJE · CROACIA",
    "storyHeading": "Zagorje, el corazón verde del norte de Croacia",
    "story": "El condado de Krapina-Zagorje se sitúa al norte de Zagreb y es una región pintoresca del interior croata. Colinas verdes, valles, viñedos y pueblos caracterizan el paisaje, coronado por castillos. Krapina es conocida por sus hallazgos neandertales y su museo prehistórico, mientras que los balnearios mantienen una larga tradición de aguas termales. Zagorje conserva su carácter rural, gastronomía y patrimonio, y ofrece historia, naturaleza y excursiones relajadas.",
    "factLabel": "¿Sabías que…?",
    "fact": "Krapina es uno de los yacimientos neandertales más conocidos de Europa."
  },
  "fr": {
    "locale": "fr_HR",
    "name": "Comitat de Krapina-Zagorje",
    "title": "Comitat de Krapina-Zagorje – châteaux, thermes et collines verdoyantes | Europe Explorer",
    "description": "Découvrez Krapina-Zagorje au nord de Zagreb : collines, châteaux, thermes, Krapina et villages traditionnels.",
    "kicker": "Collines vertes, châteaux historiques et tradition thermale",
    "hook": "Le comitat de Krapina-Zagorje se trouve au nord de Zagreb, dans un paysage de collines vertes, de vignobles, de villages et de domaines historiques. Zagorje attire par ses châteaux, ses thermes, sa cuisine locale et le musée néandertalien de Krapina.",
    "scope": "Découvrez le Zagorje croate : paysages pittoresques, patrimoine culturel et excursions paisibles près de la capitale.",
    "cta": "Explorer le comitat sur la carte",
    "areasHeading": "Paysages et expériences du Zagorje",
    "areasIntro": "Collines douces, vallées, vignobles et petites villes mêlent nature et histoire.",
    "areas": [
      [
        "Green hills",
        "Rolling countryside and wooded ridges."
      ],
      [
        "Castles",
        "Historic fortresses and manor houses."
      ],
      [
        "Krapina",
        "Neanderthal heritage and museum."
      ],
      [
        "Thermal spas",
        "Wellness, local cuisine and village traditions."
      ]
    ],
    "placesHeading": "Villes et lieux à découvrir",
    "placesIntro": "Les guides et sites remarquables seront reliés à mesure que leurs pages dédiées seront achevées.",
    "emptyPlaces": "Les guides et sites remarquables seront reliés à mesure que leurs pages dédiées seront achevées.",
    "back": "Retour au guide de la Croatie",
    "tag": "KRAPINA-ZAGORJE · CROATIE",
    "storyHeading": "Le Zagorje, cœur vert du nord de la Croatie",
    "story": "Le comitat de Krapina-Zagorje se situe au nord de Zagreb et compte parmi les régions pittoresques de l’intérieur croate. Collines vertes, vallées, vignobles et villages composent le paysage, dominé par des châteaux. Krapina est connue pour ses découvertes néandertaliennes et son musée de la préhistoire, tandis que les stations thermales perpétuent la tradition des eaux chaudes. Zagorje conserve son caractère rural, sa cuisine et son patrimoine, avec un mélange d’histoire, de nature et d’excursions paisibles.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Krapina est l’un des sites néandertaliens les plus connus d’Europe."
  },
  "it": {
    "locale": "it_HR",
    "name": "Contea di Krapina-Zagorje",
    "title": "Contea di Krapina-Zagorje – castelli, terme e colline verdi | Europe Explorer",
    "description": "Scoprite Krapina-Zagorje a nord di Zagabria: colline verdi, castelli, terme, Krapina e borghi tradizionali.",
    "kicker": "Colline verdi, castelli storici e tradizione termale",
    "hook": "La contea di Krapina-Zagorje si trova a nord di Zagabria, tra colline verdi, vigneti, borghi e dimore storiche. Zagorje è nota per castelli, terme, cucina locale e il museo dei Neanderthal di Krapina.",
    "scope": "Scoprite lo Zagorje croato: paesaggi suggestivi, patrimonio culturale e tranquille gite vicino alla capitale.",
    "cta": "Esplora la contea sulla mappa",
    "areasHeading": "Paesaggi ed esperienze dello Zagorje",
    "areasIntro": "Dolci colline, valli, vigneti e piccoli centri uniscono natura e storia.",
    "areas": [
      [
        "Green hills",
        "Rolling countryside and wooded ridges."
      ],
      [
        "Castles",
        "Historic fortresses and manor houses."
      ],
      [
        "Krapina",
        "Neanderthal heritage and museum."
      ],
      [
        "Thermal spas",
        "Wellness, local cuisine and village traditions."
      ]
    ],
    "placesHeading": "Città e luoghi da scoprire",
    "placesIntro": "Le guide e i luoghi di interesse saranno collegati quando le landing page dedicate saranno completate.",
    "emptyPlaces": "Le guide e i luoghi di interesse saranno collegati quando le landing page dedicate saranno completate.",
    "back": "Torna alla guida della Croazia",
    "tag": "KRAPINA-ZAGORJE · CROAZIA",
    "storyHeading": "Zagorje, il cuore verde della Croazia settentrionale",
    "story": "La contea di Krapina-Zagorje si trova a nord di Zagabria ed è una zona pittoresca dell’entroterra croato. Colline verdi, valli, vigneti e piccoli centri caratterizzano il paesaggio, punteggiato da castelli. Krapina è famosa per i ritrovamenti neandertaliani e il museo della preistoria, mentre le località termali conservano una lunga tradizione di acque calde. Zagorje mantiene il carattere rurale, la cucina locale e il patrimonio culturale, offrendo storia, natura e rilassanti escursioni.",
    "factLabel": "Lo sapevate?",
    "fact": "Krapina è uno dei siti neandertaliani più noti d’Europa."
  },
  "nl": {
    "locale": "nl_HR",
    "name": "Krapina-Zagorje County",
    "title": "Krapina-Zagorje County – kastelen, thermale baden en groene heuvels | Europe Explorer",
    "description": "Ontdek Krapina-Zagorje ten noorden van Zagreb: groene heuvels, kastelen, thermale baden, Krapina en traditionele dorpen.",
    "kicker": "Groene heuvels, historische kastelen en thermale tradities",
    "hook": "Krapina-Zagorje County ligt ten noorden van Zagreb tussen groene heuvels, wijngaarden, dorpen en historische landgoederen. Zagorje staat bekend om kastelen, thermale baden, lokale gerechten en het Neanderthalermuseum in Krapina.",
    "scope": "Ontdek het Kroatische Zagorje: schilderachtige landschappen, cultureel erfgoed en rustige uitstapjes vlak bij de hoofdstad.",
    "cta": "Ontdek de county op de kaart",
    "areasHeading": "Landschappen en belevenissen in Zagorje",
    "areasIntro": "Glooiende heuvels, valleien, wijngaarden en kleine plaatsen brengen natuur en geschiedenis samen.",
    "areas": [
      [
        "Green hills",
        "Rolling countryside and wooded ridges."
      ],
      [
        "Castles",
        "Historic fortresses and manor houses."
      ],
      [
        "Krapina",
        "Neanderthal heritage and museum."
      ],
      [
        "Thermal spas",
        "Wellness, local cuisine and village traditions."
      ]
    ],
    "placesHeading": "Steden en plekken om te ontdekken",
    "placesIntro": "Stadsgidsen en highlights worden gekoppeld zodra hun eigen landingpages klaar zijn.",
    "emptyPlaces": "Stadsgidsen en highlights worden gekoppeld zodra hun eigen landingpages klaar zijn.",
    "back": "Terug naar de Kroatië-gids",
    "tag": "KRAPINA-ZAGORJE COUNTY · CROATIA",
    "storyHeading": "Zagorje – het groene hart van Noord-Kroatië",
    "story": "Krapina-Zagorje County ligt ten noorden van Zagreb en is een schilderachtige streek van het Kroatische binnenland. Groene heuvels, valleien, wijngaarden en kleine dorpen vormen het landschap, met kastelen op de heuvels. Krapina staat bekend om Neanderthaler-vondsten en het prehistorische museum, terwijl kuuroorden een lange traditie van thermale bronnen voortzetten. Zagorje behoudt zijn landelijke karakter, lokale keuken en cultureel erfgoed en biedt geschiedenis, natuur en ontspannen dagtochten.",
    "factLabel": "Wist u dat?",
    "fact": "Krapina is een van Europa’s bekende Neanderthaler-vindplaatsen."
  }
}
function mapUrl(lang){return '/?view=map&country=HR&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
function esc(value){return String(value??'').replace(/[&<>\"]/g,char=>char==='&'?'&amp;':char==='<'?'&lt;':char==='>'?'&gt;':'&quot;').replace(/'/g,'&#39;')}
export async function onRequestGet({request,params={}}) {
 const requested=params.lang||(request?new URL(request.url).searchParams.get('lang'):null);const lang=SUPPORTED.includes(requested)?requested:'en';const t=LANGS[lang]
 const languageLinks=SUPPORTED.map(code=>'<a href="'+SLUG+'?lang='+code+'"'+(code===lang?' aria-current="page"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const areaCards=t.areas.map(([name,description])=>'<article class="area-card"><h3>'+esc(name)+'</h3><p>'+esc(description)+'</p></article>').join('')
 const destinations=REGION?.destination_ids||[]
 const places=destinations.map(id=>destinationRegistry.destinations.find(d=>d.id===id)).filter(d=>d&&d.record_status==='active'&&d.route&&d.supported_languages?.includes(lang))
 const placesContent=places.length?places.map(d=>'<a class="place-card" href="'+esc(d.route)+'?lang='+lang+'"><span class="place-name">'+esc(d.localized_names?.[lang]||d.name)+'</span><span class="place-description">'+esc(d.editorial_notes||'')+'</span><span class="card-arrow" aria-hidden="true">↗</span></a>').join(''):'<p class="empty">'+esc(t.emptyPlaces)+'</p>'
 const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(t.title)+'</title><meta name="description" content="'+esc(t.description)+'"><link rel="canonical" href="'+SITE+'/'+lang+SLUG+'"><meta property="og:type" content="website"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+SITE+'/'+lang+SLUG+'"><meta name="robots" content="index,follow"><link rel="alternate" hreflang="cs" href="'+SITE+SLUG+'?lang=cs"><link rel="alternate" hreflang="de" href="'+SITE+SLUG+'?lang=de"><link rel="alternate" hreflang="en" href="'+SITE+SLUG+'?lang=en"><link rel="alternate" hreflang="es" href="'+SITE+SLUG+'?lang=es"><link rel="alternate" hreflang="fr" href="'+SITE+SLUG+'?lang=fr"><link rel="alternate" hreflang="it" href="'+SITE+SLUG+'?lang=it"><link rel="alternate" hreflang="nl" href="'+SITE+SLUG+'?lang=nl"><link rel="alternate" hreflang="x-default" href="'+SITE+SLUG+'?lang=en"><meta name="theme-color" content="#101d2b"><style>*{box-sizing:border-box}body{margin:0;background:#101d2b;color:#f0eee8;font-family:Manrope,system-ui,sans-serif}.shell{max-width:1440px;margin:auto}.topbar{padding:21px clamp(22px,5.5vw,90px);display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #293b4c}.brand{display:flex;gap:12px;align-items:center;color:#e9edf0;text-decoration:none;font:700 11px "DM Mono",monospace;letter-spacing:1.2px}.mark{color:#f2a65a;font-size:19px}.brand-light{color:#8294a2}.languages{display:flex;gap:8px;flex-wrap:wrap}.languages a{color:#aab7c0;text-decoration:none;font:10px "DM Mono",monospace;padding:7px 8px;border:1px solid #293b4c}.languages a[aria-current=page]{color:#f2a65a;border-color:#f2a65a}.hero{position:relative;overflow:hidden;padding:74px clamp(24px,10vw,160px) 78px;border-bottom:1px solid #293b4c;min-height:440px;background:radial-gradient(ellipse at 85% 20%,#263d50 0,#101d2b 50%)}.copy{position:relative;z-index:2;max-width:850px}.breadcrumb{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase}.breadcrumb:before{content:"";width:25px;height:1px;background:#f2a65a}.kicker{margin-top:27px;color:#9aabb7;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.support{font-size:14px;color:#9eafb9;margin-top:18px;line-height:1.7}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px}.cta:hover{background:#ffc17d}.cta:focus-visible,.place-card:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span,.card-arrow{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid-lines{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font:9px "DM Mono",monospace;letter-spacing:1px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.content{padding:48px clamp(24px,10vw,160px) 74px}.section-heading{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:850px}.area-grid,.place-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.area-card,.place-card{position:relative;display:flex;flex-direction:column;gap:10px;min-height:132px;padding:21px 20px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none}.area-card h3{font:600 16px Manrope,sans-serif;margin:0}.area-card p,.place-description{color:#aab7c0;font-size:13px;line-height:1.6;margin:0}.place-card[href]:hover{border-color:#f2a65a;transform:translateY(-2px)}.place-name{font:600 16px Manrope,sans-serif;padding-right:24px}.card-arrow{position:absolute;right:18px;top:18px;color:#f2a65a}.places-section{padding-top:55px}.empty{color:#aab7c0;line-height:1.7;border:1px dashed #34495b;padding:20px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px "DM Mono",monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.art{right:-55px;opacity:.26}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.68}.art{right:-155px;top:52%;opacity:.18}.cta{width:100%;min-width:0}.content{padding:38px 23px 52px}.area-grid,.place-grid{grid-template-columns:1fr}.foot{align-items:flex-start;flex-direction:column}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header><main><section class="hero"><div class="copy"><nav class="breadcrumb" aria-label="Breadcrumb"><span aria-current="page">'+esc(t.name)+'</span></nav><div class="kicker">'+esc(t.kicker)+'</div><h1>'+esc(t.name)+'</h1><p class="hook">'+esc(t.hook)+'</p><p class="support">'+esc(t.scope)+'</p><div class="hero-action"><a class="cta" href="'+esc(mapUrl(lang))+'">'+esc(t.cta)+' <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">'+esc(t.tag)+'</span><span class="visual-label b">'+CENTER.lat+'° · '+CENTER.lon+'°</span></div></section><section class="content" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">'+esc(t.areasHeading)+'</h2><p class="section-intro">'+esc(t.areasIntro)+'</p><div class="area-grid">'+areaCards+'</div><section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">'+esc(t.placesHeading)+'</h2><p class="section-intro">'+esc(t.placesIntro)+'</p><div class="place-grid">'+placesContent+'</div></section><section class="places-section" aria-labelledby="story-heading"><h2 class="section-heading" id="story-heading">'+esc(t.storyHeading)+'</h2><p class="section-intro">'+esc(t.story)+'</p><div class="empty"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></section></section></main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/croatia">'+esc(t.back)+' ↗</a></footer></div></body></html>'
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
