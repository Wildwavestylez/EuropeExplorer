import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org',SLUG='/places/germany/voelklingen',ID='de-voelklingen'
const CENTER={lat:'49.2472',lon:'6.8439',zoom:'16'},LANGS=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Voelklinger_Huette-aussen-02-2013-gje.jpg?width=1280',filePage:'https://commons.wikimedia.org/wiki/File:Voelklinger_Huette-aussen-02-2013-gje.jpg',author:'Gerd Eichmann',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',width:1280,height:776}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const T={
  "cs": {
    "locale": "cs_DE",
    "country": "Německo",
    "region": "Saarland",
    "title": "Völklingen – průmyslová katedrála UNESCO a město oceli | Europe Explorer",
    "description": "Objevte Völklingen: světové dědictví Völklinger Hütte, industriální historii, starou radnici, kostel sv. Eligiuse i zelené okolí Saaru.",
    "kicker": "Sársko · město formované železem a ocelí",
    "lead": "Völklingen vyrostlo kolem železáren, které proměnily celé údolí Saaru. Dnes jeho siluetu stále určují vysoké pece a ocelové konstrukce Völklinger Hütte – mimořádně zachovaný industriální areál zapsaný na seznam UNESCO.",
    "support": "Na mapě Europe Exploreru prozkoumáte Völklinger Hütte, historické centrum, starou radnici, kostely i zelené okolí města.",
    "cta": "Objevit Völklingen na mapě",
    "storyTitle": "Od franské královské osady k industriální památce UNESCO",
    "story": "Jméno Völklingen se objevuje už v listině z 27. října 822, kdy se místo nazývalo Fulcolingas a sloužilo jako královský dvůr i správní centrum. Po staletí zůstávalo zemědělskou obcí na břehu Saaru, než průmysl změnil jeho osud. Železárny založil Julius Buch roku 1873; jejich rozhodující rozmach začal po převzetí rodinou Röchling v roce 1881. V době největšího provozu zaměstnávala huť až 17 000 lidí a její vliv zasahoval do každodenního života celého města. Poslední vysoká pec vyhasla v roce 1986, ale rozsáhlý areál zůstal zachován jako svědectví techniky a práce. Roku 1994 se Völklinger Hütte stala první průmyslovou památkou z období vrcholné industrializace zapsanou na seznam UNESCO. Dnes se mezi pecemi, dopravníky a plynovou halou konají výstavy, koncerty i kulturní akce. Městské centrum doplňuje stará radnice, kostel sv. Eligiuse a neobarokní Versöhnungskirche.",
    "factLabel": "Věděli jste?",
    "fact": "Völklinger Hütte je jediným kompletně zachovaným železářským závodem z rozkvětu průmyslové éry svého druhu.",
    "alt": "Monumentální vysoké pece a ocelové konstrukce UNESCO areálu Völklinger Hütte",
    "back": "Zpět do Německa"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Saarland",
    "title": "Völklingen – UNESCO-Industriekathedrale und Stadt des Stahls | Europe Explorer",
    "description": "Entdecken Sie Völklingen: das UNESCO-Welterbe Völklinger Hütte, Industriegeschichte, Altes Rathaus, St. Eligius und grüne Saarlandschaft.",
    "kicker": "Saarland · eine Stadt geprägt von Eisen und Stahl",
    "lead": "Völklingen wuchs rund um ein Eisenwerk, das das gesamte Saartal veränderte. Bis heute prägen die Hochöfen und Stahlkonstruktionen der Völklinger Hütte das Stadtbild – ein außergewöhnlich vollständig erhaltenes Industriedenkmal und UNESCO-Welterbe.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie die Völklinger Hütte, die Innenstadt, das Alte Rathaus, Kirchen und grüne Umgebung.",
    "cta": "Völklingen auf der Karte entdecken",
    "storyTitle": "Vom Königshof zur UNESCO-Stätte der Industriegeschichte",
    "story": "Der Name Völklingen ist bereits in einer Urkunde vom 27. Oktober 822 belegt: Der Ort Fulcolingas diente damals als Königshof und Verwaltungszentrum. Jahrhundertelang blieb die Siedlung an der Saar landwirtschaftlich geprägt, bis die Industrie ihre Entwicklung grundlegend veränderte. Der Ingenieur Julius Buch gründete die Eisenhütte 1873; ihr entscheidender Aufstieg begann mit der Übernahme durch die Familie Röchling im Jahr 1881. In der Hochphase arbeiteten bis zu 17.000 Menschen im Werk, dessen Einfluss weit über die Werkstore hinaus das städtische Leben prägte. 1986 wurde der letzte Hochofen stillgelegt, doch die weitläufige Anlage blieb erhalten. 1994 nahm die UNESCO die Völklinger Hütte als erstes Industriedenkmal aus der Blütezeit der Industrialisierung in die Welterbeliste auf. Heute führen Wege zwischen Hochöfen, Förderanlagen und Gebläsehalle durch die Technikgeschichte; Ausstellungen, Konzerte und Kulturveranstaltungen beleben das Gelände. Die Innenstadt ergänzt den industriellen Charakter mit dem Alten Rathaus, der St.-Eligius-Kirche und der neobarocken Versöhnungskirche.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Völklinger Hütte gilt als weltweit einziges vollständig erhaltenes Eisenwerk aus der Blütezeit der Industrie.",
    "alt": "Monumentale Hochöfen und Stahlkonstruktionen des UNESCO-Welterbes Völklinger Hütte",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_DE",
    "country": "Germany",
    "region": "Saarland",
    "title": "Völklingen – UNESCO’s industrial cathedral and city of steel | Europe Explorer",
    "description": "Discover Völklingen: the UNESCO-listed Völklinger Hütte, industrial heritage, the Old Town Hall, St Eligius Church and green Saar surroundings.",
    "kicker": "Saarland · a city shaped by iron and steel",
    "lead": "Völklingen grew around an ironworks that transformed the Saar Valley. Its skyline is still marked by the blast furnaces and steel structures of the Völklinger Hütte, an exceptionally preserved industrial complex and UNESCO World Heritage Site.",
    "support": "Explore the Völklinger Hütte, historic centre, Old Town Hall, churches and green surroundings on the Europe Explorer map.",
    "cta": "Explore Völklingen on the map",
    "storyTitle": "From royal estate to UNESCO industrial heritage",
    "story": "Völklingen’s name appears in a document dated 27 October 822, when the settlement called Fulcolingas served as a royal estate and administrative centre. For centuries it remained an agricultural village on the Saar, until industry reshaped its destiny. Engineer Julius Buch founded the ironworks in 1873; its decisive expansion began after the Röchling family acquired it in 1881. At its peak, the works employed as many as 17,000 people and influenced life throughout the town and surrounding region. The final blast furnace was shut down in 1986, yet the vast complex survived as a remarkable record of industrial technology and labour. In 1994, Völklinger Hütte became the first industrial monument from the heyday of industrialisation to be inscribed on the UNESCO World Heritage List. Today, paths wind among furnaces, conveyor systems and the blower hall, while exhibitions, concerts and cultural events bring the site to life. The town centre offers a different layer of history, with the Old Town Hall, St Eligius Church and the Neo-Baroque Reconciliation Church.",
    "factLabel": "Did you know?",
    "fact": "Völklinger Hütte is the world’s only fully preserved ironworks from the peak of industrialisation.",
    "alt": "Monumental blast furnaces and steel structures at UNESCO-listed Völklinger Hütte",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_DE",
    "country": "Alemania",
    "region": "Saarland",
    "title": "Völklingen – la catedral industrial de la UNESCO y la ciudad del acero | Europe Explorer",
    "description": "Descubre Völklingen: la Völklinger Hütte, Patrimonio Mundial de la UNESCO, su historia industrial, el antiguo ayuntamiento y los paisajes del Sarre.",
    "kicker": "Sarre · una ciudad forjada por el hierro y el acero",
    "lead": "Völklingen creció alrededor de una siderurgia que transformó todo el valle del Sarre. Su perfil urbano aún está marcado por los altos hornos y las estructuras metálicas de Völklinger Hütte, un complejo industrial excepcionalmente conservado y declarado Patrimonio Mundial por la UNESCO.",
    "support": "Explora en el mapa de Europe Explorer Völklinger Hütte, el centro histórico, el antiguo ayuntamiento, las iglesias y los espacios verdes.",
    "cta": "Descubrir Völklingen en el mapa",
    "storyTitle": "De finca real a patrimonio industrial de la UNESCO",
    "story": "El nombre Völklingen aparece en un documento del 27 de octubre de 822: el asentamiento llamado Fulcolingas era entonces una finca real y un centro administrativo. Durante siglos fue una localidad agrícola junto al Sarre, hasta que la industria cambió su destino. El ingeniero Julius Buch fundó la siderurgia en 1873; su gran expansión comenzó cuando la familia Röchling la adquirió en 1881. En su época de mayor actividad trabajaban allí hasta 17.000 personas, y la fábrica marcó la vida de toda la ciudad. El último alto horno se apagó en 1986, pero el enorme conjunto quedó preservado como testimonio de la tecnología y el trabajo industrial. En 1994, Völklinger Hütte se convirtió en el primer monumento industrial de la época de auge de la industrialización inscrito en la lista del Patrimonio Mundial de la UNESCO. Hoy, los recorridos atraviesan hornos, cintas transportadoras y la sala de soplantes, mientras exposiciones, conciertos y eventos culturales dan nueva vida al recinto. En el centro urbano destacan el antiguo ayuntamiento, la iglesia de San Eligius y la neobarroca iglesia de la Reconciliación.",
    "factLabel": "¿Sabías que…?",
    "fact": "Völklinger Hütte es la única siderurgia del mundo totalmente conservada de la época de máximo esplendor industrial.",
    "alt": "Altos hornos monumentales y estructuras de acero de Völklinger Hütte, Patrimonio UNESCO",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_DE",
    "country": "Allemagne",
    "region": "Sarre",
    "title": "Völklingen – la cathédrale industrielle de l’UNESCO et la ville de l’acier | Europe Explorer",
    "description": "Découvrez Völklingen : la Völklinger Hütte classée à l’UNESCO, son patrimoine industriel, l’ancien hôtel de ville, Saint-Éligius et les paysages de la Sarre.",
    "kicker": "Sarre · une ville façonnée par le fer et l’acier",
    "lead": "Völklingen s’est développée autour d’une usine sidérurgique qui a transformé toute la vallée de la Sarre. Sa silhouette reste dominée par les hauts fourneaux et les structures métalliques de la Völklinger Hütte, un ensemble industriel exceptionnellement préservé et inscrit au patrimoine mondial de l’UNESCO.",
    "support": "Explorez sur la carte Europe Explorer la Völklinger Hütte, le centre historique, l’ancien hôtel de ville, les églises et les espaces verts.",
    "cta": "Découvrir Völklingen sur la carte",
    "storyTitle": "D’un domaine royal à un patrimoine industriel mondial",
    "story": "Le nom de Völklingen apparaît dans un acte du 27 octobre 822 : le lieu appelé Fulcolingas était alors un domaine royal et un centre administratif. Pendant des siècles, le village des bords de la Sarre conserva une vocation agricole, jusqu’à ce que l’industrie transforme son destin. L’ingénieur Julius Buch fonda l’usine sidérurgique en 1873 ; son essor décisif commença après son rachat par la famille Röchling en 1881. À son apogée, l’usine employait jusqu’à 17 000 personnes et façonnait la vie de toute la ville. Le dernier haut fourneau s’éteignit en 1986, mais le vaste site fut préservé comme témoignage de la technologie et du travail industriels. En 1994, la Völklinger Hütte devint le premier monument industriel de l’âge d’or de l’industrialisation inscrit au patrimoine mondial de l’UNESCO. Aujourd’hui, les visiteurs parcourent les hauts fourneaux, convoyeurs et la halle des soufflantes ; expositions, concerts et événements culturels animent les lieux. Le centre-ville révèle une autre facette avec l’ancien hôtel de ville, l’église Saint-Éligius et la néobaroque église de la Réconciliation.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La Völklinger Hütte est la seule usine sidérurgique au monde entièrement conservée de l’apogée de l’industrialisation.",
    "alt": "Hauts fourneaux monumentaux et structures métalliques de la Völklinger Hütte, site UNESCO",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_DE",
    "country": "Germania",
    "region": "Saarland",
    "title": "Völklingen – la cattedrale industriale UNESCO e la città dell’acciaio | Europe Explorer",
    "description": "Scopri Völklingen: la Völklinger Hütte patrimonio UNESCO, la storia industriale, il vecchio municipio, la chiesa di Sant’Eligio e il verde della Saar.",
    "kicker": "Saarland · una città plasmata da ferro e acciaio",
    "lead": "Völklingen è cresciuta attorno a un’acciaieria che trasformò l’intera valle della Saar. Il suo profilo è ancora dominato dagli altiforni e dalle strutture metalliche della Völklinger Hütte, un complesso industriale eccezionalmente conservato e patrimonio mondiale UNESCO.",
    "support": "Esplora sulla mappa Europe Explorer la Völklinger Hütte, il centro storico, il vecchio municipio, le chiese e i dintorni verdi.",
    "cta": "Scopri Völklingen sulla mappa",
    "storyTitle": "Da residenza reale a patrimonio industriale UNESCO",
    "story": "Il nome Völklingen compare in un documento del 27 ottobre 822: l’insediamento chiamato Fulcolingas era allora una residenza reale e un centro amministrativo. Per secoli rimase un villaggio agricolo sulla Saar, finché l’industria ne cambiò il destino. L’ingegnere Julius Buch fondò l’acciaieria nel 1873; la sua crescita decisiva iniziò dopo l’acquisizione da parte della famiglia Röchling nel 1881. Nel periodo di massima attività vi lavoravano fino a 17.000 persone e lo stabilimento influenzava la vita dell’intera città. L’ultimo altoforno fu spento nel 1986, ma il vasto complesso è rimasto intatto come testimonianza della tecnologia e del lavoro industriale. Nel 1994 la Völklinger Hütte divenne il primo monumento industriale dell’epoca d’oro dell’industrializzazione inserito nella lista del patrimonio mondiale UNESCO. Oggi i percorsi attraversano altiforni, trasportatori e la sala dei compressori, mentre mostre, concerti ed eventi culturali animano l’area. Nel centro cittadino spiccano il vecchio municipio, la chiesa di Sant’Eligio e la neobarocca chiesa della Riconciliazione.",
    "factLabel": "Lo sapevi?",
    "fact": "La Völklinger Hütte è l’unica acciaieria al mondo conservata integralmente dall’apogeo dell’industrializzazione.",
    "alt": "Altiforni monumentali e strutture metalliche della Völklinger Hütte, patrimonio UNESCO",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_DE",
    "country": "Duitsland",
    "region": "Saarland",
    "title": "Völklingen – UNESCO’s industriële kathedraal en staalstad | Europe Explorer",
    "description": "Ontdek Völklingen: de Völklinger Hütte op de UNESCO-Werelderfgoedlijst, industriële geschiedenis, het oude stadhuis, St. Eligius en groene Saarlandschappen.",
    "kicker": "Saarland · een stad gevormd door ijzer en staal",
    "lead": "Völklingen groeide rond een ijzerfabriek die het hele Saardal veranderde. De skyline wordt nog altijd bepaald door de hoogovens en staalconstructies van de Völklinger Hütte, een uitzonderlijk goed bewaard industrieel complex en UNESCO-werelderfgoed.",
    "support": "Verken op de Europe Explorer-kaart de Völklinger Hütte, het historische centrum, het oude stadhuis, kerken en groene omgeving.",
    "cta": "Völklingen op de kaart ontdekken",
    "storyTitle": "Van koninklijk domein tot UNESCO-industrie-erfgoed",
    "story": "De naam Völklingen staat al in een oorkonde van 27 oktober 822: de plaats Fulcolingas was toen een koninklijk domein en bestuurlijk centrum. Eeuwenlang bleef het een agrarisch dorp aan de Saar, totdat de industrie de ontwikkeling veranderde. Ingenieur Julius Buch stichtte de ijzerfabriek in 1873; de beslissende groei begon nadat de familie Röchling haar in 1881 overnam. Op het hoogtepunt werkten er tot 17.000 mensen en bepaalde de fabriek het leven in de hele stad. De laatste hoogoven werd in 1986 stilgelegd, maar het enorme complex bleef behouden als getuigenis van industriële techniek en arbeid. In 1994 werd de Völklinger Hütte het eerste industriële monument uit de bloeitijd van de industrialisatie op de UNESCO-Werelderfgoedlijst. Tegenwoordig lopen routes langs hoogovens, transportbanden en de blaas hal, terwijl tentoonstellingen, concerten en culturele evenementen het terrein tot leven brengen. In het stadscentrum vormen het oude stadhuis, de St. Eligiuskerk en de neobarokke Verzoeningskerk een ander historisch gezicht.",
    "factLabel": "Wist je dat?",
    "fact": "De Völklinger Hütte is wereldwijd de enige volledig bewaard gebleven ijzerfabriek uit de bloeitijd van de industrialisatie.",
    "alt": "Monumentale hoogovens en staalconstructies van UNESCO-werelderfgoed Völklinger Hütte",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=LANGS.includes(params.lang)?params.lang:'en',t=T[lang],canonical=SITE+'/'+lang+SLUG;const alternates=LANGS.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join(''),languageLinks=LANGS.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Saarbrücken','url':canonical,'description':t.description,'containedInPlace':{'@type':'AdministrativeArea','name':'Saarland'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+'/places/germany'},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+'/places/germany/saarland'},{'@type':'ListItem','position':3,'name':'Saarbrücken','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+'/places/germany">'+esc(t.country)+'</a> · <a href="/'+lang+'/places/germany/saarland">'+esc(t.region)+'</a> · <span aria-current="page">Saarbrücken</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border-radius:4px;border:1px solid #33495b}.credit{margin:10px 0 0;color:#9aabb7;font-size:11px;line-height:1.6}.credit a{color:#d4a36f}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Saarbrücken</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="/?view=map&country=DE&lang=${lang}&lat=${CENTER.lat}&lon=${CENTER.lon}&zoom=${CENTER.zoom}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><div class="hero-photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.alt)}" width="${PHOTO.width}" height="${PHOTO.height}" loading="eager" decoding="async"><p class="photo-credit credit">Photo: <a href="${PHOTO.filePage}" rel="noopener noreferrer">Flocci Nivis / Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="noopener noreferrer">CC BY 4.0</a></p></div></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/germany">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
