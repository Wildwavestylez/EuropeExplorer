// Bracciano city landing page: seven-locale SSR implementation of the current destination contract.
const SITE='https://europe-explorer.org'
const SLUG='/places/italy/bracciano'
const CENTER={lat:'42.10305',lon:'12.17600',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Itálie',de:'Italien',en:'Italy',es:'Italia',fr:'Italie',it:'Italia',nl:'Italië'}
const PHOTO={src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Castello_di_Bracciano.jpg/1280px-Castello_di_Bracciano.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Castello_di_Bracciano.jpg',author:'Marco Guadagnoli',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const LANGS={
  "cs": {
    "locale": "cs_IT",
    "title": "Bracciano – renesanční hrad nad sopečným jezerem | Europe Explorer",
    "description": "Objevte Bracciano v Laziu: středověké uličky, hrad Orsini-Odescalchi a jezero sopečného původu v chráněné krajině severně od Říma.",
    "kicker": "Renesanční pevnost nad modrou hladinou jezera",
    "lead": "Bracciano spojuje středověké město s mohutným renesančním hradem a krajinou sopečného jezera. Nad jeho střechami se zvedají věže Orsini-Odescalchi, zatímco pod městem se otevírá široká hladina Lacus Sabatinus.",
    "support": "Mapa se otevře v historickém centru Bracciana; dostupné body a podrobnosti závisí na aktuálním mapovém pokrytí.",
    "cta": "Prozkoumat Bracciano na mapě",
    "storyTitle": "Hrad, který proměnil středověké městečko",
    "story": "Bracciano se zvedá nad západním břehem jezera, které Římané znali jako Lacus Sabatinus. Středověké městečko si dodnes uchovalo úzké uličky, části hradeb a siluetu, nad níž vládne hrad Orsini-Odescalchi. Na místě starší pevnosti rodu Vico začal kolem roku 1470 Napoleone Orsini budovat reprezentativní sídlo, v jehož stavbě pokračoval syn Gentil Virginio. Kolem roku 1490 vznikl celek spojující obrannou architekturu s přepychem šlechtického paláce. Hostil papeže Sixta IV. i francouzského krále Karla VIII. Jezero pod městem má sopečný původ: vzniklo před zhruba 300 tisíci lety propadem vulkanické oblasti a dnes je součástí chráněné krajiny parku Bracciano-Martignano, kde se střídají lesnaté svahy a malé obce.",
    "factLabel": "Věděli jste?",
    "fact": "Jezero Bracciano je kalderového původu. Jeho největší hloubka dosahuje přibližně 165 metrů a vzniklo před zhruba 300 000 lety.",
    "imageAlt": "Hrad Orsini-Odescalchi v Braccianu, renesanční pevnost s kamennými věžemi",
    "photoLabel": "Fotografie",
    "back": "Zpět na Itálii"
  },
  "de": {
    "locale": "de_IT",
    "title": "Bracciano – Renaissanceburg über einem Vulkansee | Europe Explorer",
    "description": "Entdecke Bracciano in Latium: mittelalterliche Gassen, das Schloss Orsini-Odescalchi und einen Vulkansee in der geschützten Landschaft nördlich von Rom.",
    "kicker": "Eine Renaissancefestung über dem blauen See",
    "lead": "Bracciano verbindet eine mittelalterliche Altstadt mit einer mächtigen Renaissanceburg und der Landschaft eines Vulkansees. Über den Dächern erheben sich die Türme von Orsini-Odescalchi, unterhalb öffnet sich der weite Lacus Sabatinus.",
    "support": "Die Karte öffnet das historische Zentrum von Bracciano; verfügbare Punkte und Details richten sich nach der aktuellen Kartenabdeckung.",
    "cta": "Bracciano auf der Karte erkunden",
    "storyTitle": "Die Burg, die das mittelalterliche Städtchen prägte",
    "story": "Bracciano erhebt sich über dem Westufer eines Sees, den die Römer Lacus Sabatinus nannten. Die mittelalterliche Stadt hat enge Gassen und eine Silhouette bewahrt, die vom Schloss Orsini-Odescalchi beherrscht wird. Auf dem Gelände einer älteren Festung der Familie Vico begann Napoleone Orsini um 1470 mit dem Ausbau eines repräsentativen Sitzes; sein Sohn Gentil Virginio führte das Werk fort. Um 1490 entstand ein Bau, der Wehrarchitektur mit dem Glanz eines Adelspalastes verband. Zu seinen Gästen zählten Papst Sixtus IV. und der französische König Karl VIII. Der See unterhalb der Stadt ist vulkanischen Ursprungs: Er entstand vor etwa 300.000 Jahren durch den Einsturz eines Teils des Sabatiner Vulkangebiets und gehört heute zur geschützten Landschaft des Naturparks Bracciano-Martignano.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Braccianosee ist ein Calderasee. Er entstand vor rund 300.000 Jahren und erreicht eine maximale Tiefe von etwa 165 Metern.",
    "imageAlt": "Schloss Orsini-Odescalchi in Bracciano mit seinen steinernen Renaissance-Türmen",
    "photoLabel": "Foto",
    "back": "Zurück nach Italien"
  },
  "en": {
    "locale": "en_IT",
    "title": "Bracciano – a Renaissance castle above a volcanic lake | Europe Explorer",
    "description": "Discover Bracciano in Lazio: medieval lanes, Orsini-Odescalchi Castle and a volcanic lake set in a protected landscape north of Rome.",
    "kicker": "A Renaissance fortress above a deep blue lake",
    "lead": "Bracciano brings together a medieval hill town, a commanding Renaissance castle and the landscape of a volcanic lake. The towers of Orsini-Odescalchi rise above its rooftops, while the broad waters of the ancient Lacus Sabatinus unfold below.",
    "support": "The map opens on Bracciano’s historic centre; available points and details depend on current map coverage.",
    "cta": "Explore Bracciano on the map",
    "storyTitle": "The castle that reshaped a medieval town",
    "story": "Bracciano rises above the western shore of the lake known to the Romans as Lacus Sabatinus. Its medieval centre preserves narrow lanes and a skyline dominated by Orsini-Odescalchi Castle. Around 1470, Napoleone Orsini began transforming an earlier stronghold of the Vico family into a grand residence; his son Gentil Virginio continued the work. By about 1490, the complex united military architecture with the splendour of an aristocratic palace. Its guests included Pope Sixtus IV and Charles VIII of France. The lake below has a volcanic origin: it formed around 300,000 years ago when part of the Sabatini volcanic system collapsed. Today its shores belong to the protected landscape of the Bracciano-Martignano Regional Natural Park, where historic villages meet wooded hills.",
    "factLabel": "Did you know?",
    "fact": "Lake Bracciano is a caldera lake. It reaches a maximum depth of about 165 metres and formed roughly 300,000 years ago.",
    "imageAlt": "Orsini-Odescalchi Castle in Bracciano, a Renaissance fortress with stone towers",
    "photoLabel": "Photo",
    "back": "Back to Italy"
  },
  "es": {
    "locale": "es_IT",
    "title": "Bracciano – un castillo renacentista sobre un lago volcánico | Europe Explorer",
    "description": "Descubre Bracciano, en el Lacio: callejuelas medievales, el castillo Orsini-Odescalchi y un lago volcánico en un paisaje protegido al norte de Roma.",
    "kicker": "Una fortaleza renacentista sobre el azul del lago",
    "lead": "Bracciano reúne un casco medieval en lo alto de una colina, un imponente castillo renacentista y el paisaje de un lago volcánico. Las torres de Orsini-Odescalchi dominan los tejados; abajo se extiende la antigua superficie del Lacus Sabatinus.",
    "support": "El mapa se abre en el centro histórico de Bracciano; los puntos y detalles disponibles dependen de la cobertura cartográfica actual.",
    "cta": "Explorar Bracciano en el mapa",
    "storyTitle": "El castillo que transformó una villa medieval",
    "story": "Bracciano se alza sobre la orilla occidental del lago que los romanos conocían como Lacus Sabatinus. Su centro medieval conserva callejuelas estrechas y un perfil dominado por el castillo Orsini-Odescalchi. Hacia 1470, Napoleone Orsini comenzó a transformar una fortaleza anterior de la familia Vico en una residencia señorial; su hijo Gentil Virginio continuó las obras. Hacia 1490, el conjunto reunía arquitectura defensiva y la elegancia de un palacio aristocrático. Entre sus huéspedes estuvieron el papa Sixto IV y el rey francés Carlos VIII. El lago situado bajo la ciudad tiene origen volcánico: se formó hace unos 300.000 años tras el hundimiento de parte del sistema volcánico Sabatino. Hoy sus orillas forman parte del paisaje protegido del Parque Natural Regional de Bracciano-Martignano.",
    "factLabel": "¿Sabías que…?",
    "fact": "El lago de Bracciano es una caldera volcánica. Alcanza unos 165 metros de profundidad y se formó hace aproximadamente 300.000 años.",
    "imageAlt": "Castillo Orsini-Odescalchi de Bracciano, fortaleza renacentista con torres de piedra",
    "photoLabel": "Fotografía",
    "back": "Volver a Italia"
  },
  "fr": {
    "locale": "fr_IT",
    "title": "Bracciano – un château Renaissance au-dessus d’un lac volcanique | Europe Explorer",
    "description": "Découvrez Bracciano dans le Latium : ruelles médiévales, château Orsini-Odescalchi et lac volcanique au cœur d’un paysage protégé au nord de Rome.",
    "kicker": "Une forteresse Renaissance au-dessus du lac",
    "lead": "Bracciano associe un bourg médiéval perché, un imposant château Renaissance et les paysages d’un lac volcanique. Les tours d’Orsini-Odescalchi dominent les toits, tandis que les eaux du vieux Lacus Sabatinus s’étendent en contrebas.",
    "support": "La carte s’ouvre sur le centre historique de Bracciano ; les points et les détails disponibles dépendent de la couverture cartographique actuelle.",
    "cta": "Explorer Bracciano sur la carte",
    "storyTitle": "Le château qui a transformé le bourg médiéval",
    "story": "Bracciano domine la rive occidentale du lac que les Romains appelaient Lacus Sabatinus. Son centre médiéval a conservé ses ruelles et une silhouette dominée par le château Orsini-Odescalchi. Vers 1470, Napoleone Orsini entreprit de transformer une ancienne forteresse de la famille Vico en résidence seigneuriale ; son fils Gentil Virginio poursuivit les travaux. Vers 1490, l’ensemble associait architecture militaire et raffinement d’un palais aristocratique. Le château accueillit le pape Sixte IV et le roi de France Charles VIII. Le lac en contrebas est d’origine volcanique : il s’est formé il y a environ 300 000 ans, après l’effondrement d’une partie du système volcanique des monts Sabatins. Ses rives appartiennent au parc naturel régional de Bracciano-Martignano.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le lac de Bracciano est un lac de caldeira. Il atteint environ 165 mètres de profondeur et s’est formé il y a près de 300 000 ans.",
    "imageAlt": "Château Orsini-Odescalchi à Bracciano, forteresse Renaissance aux tours de pierre",
    "photoLabel": "Photo",
    "back": "Retour en Italie"
  },
  "it": {
    "locale": "it_IT",
    "title": "Bracciano – il castello rinascimentale sopra un lago vulcanico | Europe Explorer",
    "description": "Scopri Bracciano nel Lazio: vicoli medievali, il castello Orsini-Odescalchi e un lago vulcanico in un paesaggio protetto a nord di Roma.",
    "kicker": "Una fortezza rinascimentale sopra il lago",
    "lead": "Bracciano unisce un borgo medievale arroccato, un imponente castello rinascimentale e il paesaggio di un lago vulcanico. Le torri degli Orsini-Odescalchi dominano i tetti, mentre sotto si apre la distesa dell’antico Lacus Sabatinus.",
    "support": "La mappa si apre nel centro storico di Bracciano; punti e dettagli disponibili dipendono dalla copertura cartografica attuale.",
    "cta": "Esplora Bracciano sulla mappa",
    "storyTitle": "Il castello che trasformò il borgo medievale",
    "story": "Bracciano domina la sponda occidentale del lago che i Romani chiamavano Lacus Sabatinus. Il borgo medievale conserva vicoli stretti e un profilo segnato dal castello Orsini-Odescalchi. Intorno al 1470 Napoleone Orsini iniziò a trasformare in residenza signorile una precedente rocca della famiglia Di Vico; il figlio Gentil Virginio proseguì i lavori. Verso il 1490 il complesso univa architettura militare e raffinatezza di palazzo nobiliare. Tra gli ospiti del castello figurano papa Sisto IV e il re di Francia Carlo VIII. Il lago sottostante ha origine vulcanica: si formò circa 300.000 anni fa in seguito al collasso di una parte del sistema vulcanico sabatino. Oggi le sue rive fanno parte del paesaggio protetto del Parco naturale regionale di Bracciano-Martignano.",
    "factLabel": "Lo sapevi?",
    "fact": "Il lago di Bracciano è un lago di caldera. Raggiunge circa 165 metri di profondità e si è formato all’incirca 300.000 anni fa.",
    "imageAlt": "Castello Orsini-Odescalchi a Bracciano, fortezza rinascimentale con torri in pietra",
    "photoLabel": "Foto",
    "back": "Torna in Italia"
  },
  "nl": {
    "locale": "nl_IT",
    "title": "Bracciano – een renaissancekasteel boven een vulkanisch meer | Europe Explorer",
    "description": "Ontdek Bracciano in Lazio: middeleeuwse straatjes, het kasteel Orsini-Odescalchi en een vulkanisch meer in een beschermd landschap ten noorden van Rome.",
    "kicker": "Een renaissancevesting boven het blauwe meer",
    "lead": "Bracciano combineert een middeleeuws heuvelstadje met een indrukwekkend renaissancekasteel en het landschap van een vulkanisch meer. De torens van Orsini-Odescalchi steken boven de daken uit; beneden ligt het wijde water van het oude Lacus Sabatinus.",
    "support": "De kaart opent in het historische centrum van Bracciano; beschikbare punten en details zijn afhankelijk van de actuele kaartdekking.",
    "cta": "Verken Bracciano op de kaart",
    "storyTitle": "Het kasteel dat het middeleeuwse stadje vormgaf",
    "story": "Bracciano ligt boven de westelijke oever van het meer dat de Romeinen Lacus Sabatinus noemden. Het middeleeuwse stadje heeft smalle straatjes en een skyline behouden, met het kasteel Orsini-Odescalchi als blikvanger. Rond 1470 begon Napoleone Orsini een oudere burcht van de familie Vico uit te bouwen tot een vorstelijke residentie; zijn zoon Gentil Virginio zette het werk voort. Omstreeks 1490 was een complex ontstaan waarin militaire bouwkunst en de pracht van een adellijk paleis samenkwamen. Onder de gasten waren paus Sixtus IV en de Franse koning Karel VIII. Het meer beneden de stad is vulkanisch: het ontstond ongeveer 300.000 jaar geleden door het instorten van een deel van het Sabatijnse vulkaangebied. De oevers behoren nu tot het regionale natuurpark Bracciano-Martignano.",
    "factLabel": "Wist je dat?",
    "fact": "Het Braccianomeer is een calderameer. Het is ongeveer 165 meter diep en ontstond zo’n 300.000 jaar geleden.",
    "imageAlt": "Kasteel Orsini-Odescalchi in Bracciano, een renaissancevesting met stenen torens",
    "photoLabel": "Foto",
    "back": "Terug naar Italië"
  }
}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){const params=new URLSearchParams({view:'map',country:'IT',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+params.toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const jsonLd=[
  {'@context':'https://schema.org','@type':'City',name:'Bracciano',containedInPlace:{'@type':'Country',name:'Italy'},geo:{'@type':'GeoCoordinates',latitude:Number(CENTER.lat),longitude:Number(CENTER.lon)},description:t.description,image:PHOTO.src,url:canonical},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/italy'},{'@type':'ListItem',position:2,name:'Bracciano',item:canonical}]}
 ]
 const styles=[
  "@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');",
  ":root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}",
  ".topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}",
  ".hero{padding:48px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb:before{content:'';width:25px;height:1px;background:#f2a65a}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}",
  ".hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:54px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}",
  ".story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}",
  "@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}"
 ].join('\n')
 const html=[
  '<!doctype html>','<html lang="'+lang+'">','<head>',
  '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
  '<title>'+escapeHtml(t.title)+'</title><meta name="description" content="'+escapeHtml(t.description)+'">',
  '<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,
  '<meta name="robots" content="index,follow,max-image-preview:large">',
  '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+escapeHtml(t.title)+'"><meta property="og:description" content="'+escapeHtml(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+escapeHtml(t.imageAlt)+'"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="960">',
  '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+escapeHtml(t.imageAlt)+'">',
  '<script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script>','<style>'+styles+'</style>','</head>','<body><div class="shell">',
  '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header>',
  '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/italy">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><span aria-current="page">Bracciano</span></nav>',
  '<div class="hero-grid"><div class="copy"><p class="kicker">'+escapeHtml(t.kicker)+'</p><h1>Bracciano</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang).replace(/&/g,'&amp;')+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div></div>',
  '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="960" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">'+escapeHtml(t.photoLabel)+': '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section>',
  '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(t.story)+'</p><div class="fact"><strong>'+escapeHtml(t.factLabel)+'</strong> '+escapeHtml(t.fact)+'</div></article></section></main>',
  '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/italy">'+escapeHtml(t.back)+' ↗</a></footer>',
  '</div></body></html>'
 ].join('\n')
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
