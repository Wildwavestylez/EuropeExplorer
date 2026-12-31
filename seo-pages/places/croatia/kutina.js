import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/croatia/kutina'
const DESTINATION_ID='hr-kutina'
const CENTER={lat:'45.4817',lon:'16.7817',zoom:'15'}
const COUNTRY_PATH='/places/croatia/central-croatia-slavonia'
const REGION_PATH='/places/croatia/central-croatia-slavonia'
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Petrokemija%20Kutina.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Petrokemija%20Kutina.jpg","author":"Ex13","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":1511,"height":1016}
const T={
  "cs": {
    "locale": "cs_HR",
    "country": "Chorvatsko",
    "region": "Moslavina",
    "title": "Kutina – historické srdce Moslaviny mezi vinicemi a Lonjským poljem | Europe Explorer",
    "description": "Objevte Kutinu, centrum Moslaviny s kostelem Panny Marie Sněžné, Muzeem Moslaviny, tradiční architekturou a vinařskými kopci.",
    "kicker": "Město, kde se historie Moslaviny potkává s vinicemi a přírodou",
    "lead": "Kutina je největším centrem Moslaviny, kraje, který propojuje historické městečko, tradiční stavby, vinařské svahy i rozsáhlou mokřadní krajinu Lonjského polje. Její příběh sahá od středověkého tržiště k modernímu průmyslovému městu.",
    "support": "Prozkoumejte Kutinu, památky Moslaviny i okolní přírodu na interaktivní mapě Europe Explorer.",
    "cta": "Prozkoumat Kutinu na mapě",
    "storyTitle": "Od středověkého tržiště k centru Moslaviny",
    "story": "Jméno Kutiny se v písemných pramenech objevuje už roku 1256, kdy byla zaznamenána v listině uhersko-chorvatského krále Bély IV. Osada ležela na důležitých cestách a postupně se proměnila v obchodní a řemeslné centrum Moslaviny. V 18. století se zde usadil šlechtický rod Erdődy a jeho někdejší barokní zámeček dnes hostí Muzeum Moslaviny, které uchovává archeologické, historické i etnografické dědictví regionu. Dominantou města je kostel Panny Marie Sněžné z 18. století; okolní ulice připomínají tradiční moslavinskou architekturu a starší městskou podobu. Kutina se ve 20. století rozvinula také jako průmyslové a dopravní centrum, ale její okolí si zachovalo vinařské kopce, venkovské tradice a blízkost přírodních rezervací. Moslavina je domovem odrůdy Škrlet a místní vinařské cesty propojují krajinu, sklepy i gastronomii. Na jihu se krajina otevírá směrem k mokřadům Lonjského polje, zatímco Moslavačka gora nabízí lesy, stezky a výhledy.",
    "factLabel": "Věděli jste?",
    "fact": "Kutina je doložena už roku 1256 a Muzeum Moslaviny sídlí v bývalém barokním zámečku hrabat Erdődy.",
    "imageAlt": "Kutina, kostel Panny Marie Sněžné a historické centrum Moslaviny"
  },
  "de": {
    "locale": "de_HR",
    "country": "Kroatien",
    "region": "Moslavina",
    "title": "Kutina – historisches Herz der Moslavina zwischen Weinbergen und Lonjsko Polje | Europe Explorer",
    "description": "Entdecken Sie Kutina, das Zentrum der Moslavina mit der Kirche Maria Schnee, dem Moslavina-Museum, traditioneller Architektur und Weinbergen.",
    "kicker": "Eine Stadt, in der Moslavinas Geschichte auf Weinberge und Natur trifft",
    "lead": "Kutina ist das größte Zentrum der Moslavina, einer Region mit historischem Stadtkern, traditioneller Baukunst, Weinbergen und der weiten Feuchtlandschaft des Lonjsko Polje. Ihre Geschichte reicht vom mittelalterlichen Marktort bis zur modernen Industriestadt.",
    "support": "Entdecken Sie Kutina, das Kulturerbe der Moslavina und die umliegende Natur auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Kutina auf der Karte entdecken",
    "storyTitle": "Vom mittelalterlichen Markt zum Zentrum der Moslavina",
    "story": "Der Name Kutina erscheint bereits 1256 in einer Urkunde des ungarisch-kroatischen Königs Béla IV. Der Ort lag an wichtigen Verkehrswegen und entwickelte sich nach und nach zu einem Handels- und Gewerbezentrum der Moslavina. Im 18. Jahrhundert ließ sich hier die Adelsfamilie Erdődy nieder; ihr ehemaliges barockes Herrenhaus beherbergt heute das Moslavina-Museum mit archäologischen, historischen und ethnografischen Sammlungen. Ein markantes Bauwerk ist die Kirche Maria Schnee aus dem 18. Jahrhundert. Die umliegenden Straßen bewahren Spuren traditioneller moslavinischer Architektur und des älteren Stadtbildes. Im 20. Jahrhundert entwickelte sich Kutina außerdem zu einem Industrie- und Verkehrszentrum, während die Umgebung ihre Weinberge, ländlichen Traditionen und die Nähe zu wertvollen Naturlandschaften bewahrte. Die Moslavina ist Heimat der autochthonen Rebsorte Škrlet; Weinstraßen verbinden Landschaft, Keller und regionale Küche. Im Süden geht die Region in die Feuchtgebiete des Naturparks Lonjsko Polje über, während die Moslavačka gora Wälder, Wanderwege und Aussichtspunkte bietet.",
    "factLabel": "Schon gewusst?",
    "fact": "Kutina ist bereits 1256 urkundlich erwähnt. Das Moslavina-Museum befindet sich im ehemaligen barocken Herrenhaus der Grafen Erdődy.",
    "imageAlt": "Kutina, die Kirche Maria Schnee und das historische Zentrum der Moslavina"
  },
  "en": {
    "locale": "en_HR",
    "country": "Croatia",
    "region": "Moslavina",
    "title": "Kutina – the historic heart of Moslavina among vineyards and Lonjsko Polje | Europe Explorer",
    "description": "Explore Kutina, Moslavina’s main centre, with the Church of Our Lady of the Snows, Moslavina Museum, traditional architecture and vineyard hills.",
    "kicker": "A town where Moslavina’s history meets vineyards and nature",
    "lead": "Kutina is the largest centre of Moslavina, a region that brings together a historic town, traditional buildings, vineyard slopes and the vast wetlands of Lonjsko Polje. Its story runs from a medieval market settlement to a modern industrial town.",
    "support": "Explore Kutina, Moslavina’s heritage and the surrounding landscape on the interactive Europe Explorer map.",
    "cta": "Explore Kutina on the map",
    "storyTitle": "From a medieval market to the centre of Moslavina",
    "story": "Kutina’s name appears in written records as early as 1256, in a charter issued by Béla IV, king of Hungary and Croatia. The settlement stood along important routes and gradually became a trading and crafts centre for Moslavina. In the 18th century the noble Erdődy family established its presence here; their former Baroque manor now houses the Moslavina Museum, with archaeological, historical and ethnographic collections documenting the region. The town’s landmark is the 18th-century Church of Our Lady of the Snows, while nearby streets preserve traces of traditional Moslavina architecture and the older townscape. Kutina also grew into an industrial and transport hub during the 20th century, yet its surroundings retain vineyard hills, rural traditions and access to remarkable natural areas. Moslavina is the home of the indigenous Škrlet grape, and local wine routes connect the countryside, cellars and regional food culture. To the south, the landscape opens toward the wetlands of Lonjsko Polje Nature Park; Moslavačka gora offers woodland, trails and scenic viewpoints.",
    "factLabel": "Did you know?",
    "fact": "Kutina is documented as early as 1256, and the Moslavina Museum occupies a former Baroque manor of the Erdődy counts.",
    "imageAlt": "Kutina, the Church of Our Lady of the Snows and Moslavina’s historic centre"
  },
  "es": {
    "locale": "es_HR",
    "country": "Croacia",
    "region": "Moslavina",
    "title": "Kutina – corazón histórico de Moslavina entre viñedos y Lonjsko Polje | Europe Explorer",
    "description": "Descubre Kutina, centro de Moslavina, con la iglesia de Nuestra Señora de las Nieves, el Museo de Moslavina, arquitectura tradicional y colinas vinícolas.",
    "kicker": "Una ciudad donde la historia de Moslavina se une a los viñedos y la naturaleza",
    "lead": "Kutina es el mayor centro de Moslavina, una región que combina un núcleo histórico, arquitectura tradicional, laderas de viñedos y los extensos humedales de Lonjsko Polje. Su historia va de mercado medieval a ciudad industrial moderna.",
    "support": "Explora Kutina, el patrimonio de Moslavina y el paisaje cercano en el mapa interactivo de Europe Explorer.",
    "cta": "Explorar Kutina en el mapa",
    "storyTitle": "De mercado medieval a centro de Moslavina",
    "story": "El nombre de Kutina aparece en documentos escritos ya en 1256, en una carta del rey Béla IV de Hungría y Croacia. El asentamiento se encontraba junto a importantes rutas y se convirtió poco a poco en un centro comercial y artesanal de Moslavina. En el siglo XVIII se estableció aquí la familia noble Erdődy; su antigua mansión barroca alberga hoy el Museo de Moslavina, con colecciones arqueológicas, históricas y etnográficas que narran la región. El monumento más destacado es la iglesia de Nuestra Señora de las Nieves, del siglo XVIII, mientras que las calles cercanas conservan huellas de la arquitectura tradicional moslavina y del antiguo paisaje urbano. En el siglo XX Kutina también se desarrolló como centro industrial y de transporte, aunque sus alrededores mantienen viñedos, tradiciones rurales y acceso a valiosos espacios naturales. Moslavina es cuna de la variedad autóctona Škrlet; las rutas del vino conectan el paisaje, las bodegas y la gastronomía local. Al sur, el territorio se abre hacia los humedales del parque natural de Lonjsko Polje, mientras que Moslavačka gora ofrece bosques, senderos y miradores.",
    "factLabel": "¿Sabías que…?",
    "fact": "Kutina aparece documentada desde 1256 y el Museo de Moslavina ocupa una antigua mansión barroca de los condes Erdődy.",
    "imageAlt": "Kutina, la iglesia de Nuestra Señora de las Nieves y el centro histórico de Moslavina"
  },
  "fr": {
    "locale": "fr_HR",
    "country": "Croatie",
    "region": "Moslavina",
    "title": "Kutina – cœur historique de la Moslavina entre vignobles et Lonjsko Polje | Europe Explorer",
    "description": "Découvrez Kutina, centre de la Moslavina, avec l’église Notre-Dame-des-Neiges, le musée de Moslavina, l’architecture traditionnelle et les collines viticoles.",
    "kicker": "Une ville où l’histoire de la Moslavina rencontre les vignes et la nature",
    "lead": "Kutina est le principal centre de la Moslavina, une région qui associe un noyau historique, des constructions traditionnelles, des coteaux viticoles et les vastes zones humides de Lonjsko Polje. Son histoire va du marché médiéval à la ville industrielle moderne.",
    "support": "Explorez Kutina, le patrimoine de la Moslavina et les paysages environnants sur la carte interactive Europe Explorer.",
    "cta": "Explorer Kutina sur la carte",
    "storyTitle": "D’un marché médiéval au centre de la Moslavina",
    "story": "Le nom de Kutina apparaît dans les documents écrits dès 1256, dans une charte du roi Béla IV de Hongrie et de Croatie. Le village se trouvait sur d’importantes routes et devint progressivement un centre commercial et artisanal de la Moslavina. Au XVIIIe siècle, la famille noble Erdődy s’y établit ; son ancien manoir baroque accueille aujourd’hui le musée de Moslavina, qui conserve des collections archéologiques, historiques et ethnographiques. L’édifice emblématique est l’église Notre-Dame-des-Neiges, datant du XVIIIe siècle. Les rues voisines gardent des traces de l’architecture traditionnelle de la région et de l’ancien paysage urbain. Kutina s’est aussi développée au XXe siècle comme centre industriel et de transport, tandis que ses environs préservent les vignobles, les traditions rurales et l’accès à des espaces naturels remarquables. La Moslavina est le berceau du cépage autochtone Škrlet ; les routes des vins relient paysages, caves et gastronomie locale. Au sud, le territoire s’ouvre sur les zones humides du parc naturel de Lonjsko Polje, tandis que la Moslavačka gora offre forêts, sentiers et belvédères.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Kutina est attestée dès 1256 et le musée de Moslavina occupe un ancien manoir baroque des comtes Erdődy.",
    "imageAlt": "Kutina, l’église Notre-Dame-des-Neiges et le centre historique de Moslavina"
  },
  "it": {
    "locale": "it_HR",
    "country": "Croazia",
    "region": "Moslavina",
    "title": "Kutina – cuore storico della Moslavina tra vigneti e Lonjsko Polje | Europe Explorer",
    "description": "Scopri Kutina, centro della Moslavina, con la chiesa di Santa Maria della Neve, il Museo della Moslavina, l’architettura tradizionale e le colline vitate.",
    "kicker": "Una città dove la storia della Moslavina incontra vigneti e natura",
    "lead": "Kutina è il principale centro della Moslavina, una regione che unisce un nucleo storico, edifici tradizionali, pendii coltivati a vite e le vaste zone umide di Lonjsko Polje. La sua storia va dal mercato medievale alla moderna città industriale.",
    "support": "Esplora Kutina, il patrimonio della Moslavina e il paesaggio circostante sulla mappa interattiva di Europe Explorer.",
    "cta": "Esplora Kutina sulla mappa",
    "storyTitle": "Da mercato medievale a centro della Moslavina",
    "story": "Il nome Kutina compare nei documenti scritti già nel 1256, in un atto del re Béla IV d’Ungheria e Croazia. L’insediamento sorgeva lungo importanti vie di comunicazione e divenne gradualmente un centro commerciale e artigianale della Moslavina. Nel XVIII secolo vi si stabilì la famiglia nobile Erdődy; la sua antica residenza barocca ospita oggi il Museo della Moslavina, con collezioni archeologiche, storiche ed etnografiche dedicate alla regione. Il monumento più caratteristico è la chiesa di Santa Maria della Neve, del XVIII secolo, mentre le strade vicine conservano tracce dell’architettura tradizionale e del vecchio tessuto urbano. Nel XX secolo Kutina si sviluppò anche come centro industriale e dei trasporti, ma i dintorni mantengono vigneti, tradizioni rurali e accesso a preziosi paesaggi naturali. La Moslavina è la patria del vitigno autoctono Škrlet; le strade del vino collegano campagne, cantine e gastronomia locale. A sud il territorio si apre verso le zone umide del Parco naturale di Lonjsko Polje, mentre la Moslavačka gora offre boschi, sentieri e punti panoramici.",
    "factLabel": "Lo sapevi?",
    "fact": "Kutina è documentata dal 1256 e il Museo della Moslavina ha sede in un’antica residenza barocca dei conti Erdődy.",
    "imageAlt": "Kutina, la chiesa di Santa Maria della Neve e il centro storico della Moslavina"
  },
  "nl": {
    "locale": "nl_HR",
    "country": "Kroatië",
    "region": "Moslavina",
    "title": "Kutina – historisch hart van Moslavina tussen wijngaarden en Lonjsko Polje | Europe Explorer",
    "description": "Ontdek Kutina, het centrum van Moslavina met de kerk van Onze-Lieve-Vrouw van de Sneeuw, het Moslavina Museum, traditionele architectuur en wijnheuvels.",
    "kicker": "Een stad waar de geschiedenis van Moslavina samenkomt met wijngaarden en natuur",
    "lead": "Kutina is het grootste centrum van Moslavina, een streek met een historische stadskern, traditionele gebouwen, wijnhellingen en de uitgestrekte wetlands van Lonjsko Polje. Het verhaal loopt van middeleeuwse marktstad tot moderne industriestad.",
    "support": "Verken Kutina, het erfgoed van Moslavina en het omliggende landschap op de interactieve kaart van Europe Explorer.",
    "cta": "Kutina op de kaart ontdekken",
    "storyTitle": "Van middeleeuwse markt tot centrum van Moslavina",
    "story": "De naam Kutina verschijnt al in 1256 in een oorkonde van Béla IV, koning van Hongarije en Kroatië. De nederzetting lag aan belangrijke routes en groeide geleidelijk uit tot een handels- en ambachtscentrum van Moslavina. In de 18e eeuw vestigde de adellijke familie Erdődy zich hier; hun voormalige barokke landhuis herbergt tegenwoordig het Moslavina Museum met archeologische, historische en etnografische collecties. Een markant gebouw is de 18e-eeuwse kerk van Onze-Lieve-Vrouw van de Sneeuw. De omliggende straten bewaren sporen van traditionele Moslavina-architectuur en het oudere stadsbeeld. In de 20e eeuw ontwikkelde Kutina zich ook tot een industrieel en vervoerscentrum, terwijl de omgeving wijngaarden, landelijke tradities en toegang tot bijzondere natuurgebieden behield. Moslavina is de thuisbasis van de inheemse druif Škrlet; wijnroutes verbinden landschap, kelders en regionale keuken. In het zuiden opent het gebied zich naar de wetlands van natuurpark Lonjsko Polje, terwijl Moslavačka gora bossen, wandelpaden en uitzichtpunten biedt.",
    "factLabel": "Wist u dat?",
    "fact": "Kutina wordt al in 1256 vermeld en het Moslavina Museum is gevestigd in een voormalig barok landhuis van de graven Erdődy.",
    "imageAlt": "Kutina, de kerk van Onze-Lieve-Vrouw van de Sneeuw en het historische centrum van Moslavina"
  }
}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function mapUrl(lang){return '/?view=map&country=HR&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():'en';const t=T[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join(''),languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join(''),discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Kutina',containedInPlace:{'@type':'AdministrativeArea',name:'Kutina-Zagorje County'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Kutina',item:canonical}]}];const breadcrumb='<nav class="crumb" aria-label="Breadcrumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Kutina</span></div></nav>';const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta name="twitter:card" content="summary"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:1fr;gap:38px;align-items:center}.copy{max-width:900px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.hero-art{display:none}.hero-art:before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent 0 28px,#b1c1c51c 29px 30px),repeating-linear-gradient(90deg,transparent 0 28px,#b1c1c51c 29px 30px);transform:rotate(-8deg) scale(1.2)}.art-orbit{position:absolute;left:8%;top:30%;width:84%;height:42%;border:1px solid #e3a35c77;border-radius:50%;transform:rotate(-25deg)}.art-orbit.two{transform:rotate(35deg);border-color:#8fa9b755}.art-dot{position:absolute;left:48%;top:44%;width:12px;height:12px;background:#f2a65a;border-radius:50%;box-shadow:0 0 0 8px #f2a65a22}.art-caption{position:absolute;bottom:18px;left:18px;color:#e3ad72;font:10px 'DM Mono',monospace;letter-spacing:1px}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero{padding-top:42px}.hero-grid{grid-template-columns:1fr}.hero-art{min-height:220px;order:2}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
.hero-media{margin:0;min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Kutina</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.country)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
