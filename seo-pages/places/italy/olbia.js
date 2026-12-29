import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org',SLUG='/places/italy/olbia',ID='it-olbia',CENTER={lat:'40.9239',lon:'9.5004',zoom:'16'},LOCALES=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Sardinia%2C_Olbia%2C_Basilica_di_San_Simplico.jpg?width=1200',filePage:'https://commons.wikimedia.org/wiki/File:Sardinia,_Olbia,_Basilica_di_San_Simplico.jpg',author:'Dr. Thomas Liptak',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const COUNTRY={cs:'Itálie',de:'Italien',en:'Italy',es:'Italia',fr:'Italie',it:'Italia',nl:'Italië'}
function escapeHtml(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])}
const T={
  "cs": {
    "locale": "cs_IT",
    "name": "Olbia",
    "title": "Olbia – starověký přístav, bazilika San Simplicio a brána na Costa Smeralda | Europe Explorer",
    "description": "Objevte Olbii na severovýchodě Sardinie: románskou baziliku San Simplicio, archeologické muzeum, starověké památky i živé nábřeží u zálivu.",
    "kicker": "OLBIA · BRÁNA NA COSTA SMERALDA",
    "lead": "Olbia spojuje rušný přístav a živé sardinské město s tisíciletou historií. Za elegantním nábřežím se ukrývají románské památky, archeologické poklady a stopy dávných námořních kultur.",
    "support": "Na mapě najdete baziliku San Simplicio, kostel San Paolo, archeologické muzeum u starého přístavu, Corso Umberto i římský akvadukt.",
    "cta": "Prozkoumat Olbii na mapě",
    "storyTitle": "Starověký přístav, který otevírá cestu do Gallury",
    "story": "Olbia leží na severovýchodním pobřeží Sardinie u hlubokého zálivu a po staletí sloužila jako důležitá brána do vnitrozemí Gallury. Její dějiny se vrství od fénických a řeckých stop přes punské období až po římské město, jehož pozůstatky se dodnes objevují pod současnou zástavbou. Nejvýraznější středověkou památkou je bazilika San Simplicio, románský kostel z 11.–13. století postavený z místní žuly poblíž starověké nekropole. Na ostrůvku Peddone u přístavu sídlí archeologické muzeum, které vypráví příběh námořního města a vystavuje nálezy i pozůstatky lodí. Historické centrum kolem Corso Umberto propojuje kavárny, obchody a uličky s nábřežím. Za městem čekají římský akvadukt, nuragická svatyně Sa Testa a hrad Pedres; Olbia je tak nejen vstupní branou na Costa Smeralda, ale i cílem s vlastním historickým charakterem.",
    "factLabel": "Věděli jste?",
    "fact": "Archeologické muzeum Olbie na ostrůvku Peddone uchovává nálezy z dávného přístavu včetně pozůstatků antických lodí.",
    "imageAlt": "Románská bazilika San Simplicio v Olbii, postavená z místní žuly",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_IT",
    "name": "Olbia",
    "title": "Olbia – antiker Hafen, Basilika San Simplicio und Tor zur Costa Smeralda | Europe Explorer",
    "description": "Entdecken Sie Olbia im Nordosten Sardiniens: die romanische Basilika San Simplicio, das Archäologische Museum, antike Zeugnisse und die lebendige Hafenpromenade.",
    "kicker": "OLBIA · TOR ZUR COSTA SMERALDA",
    "lead": "Olbia verbindet einen geschäftigen Hafen und eine lebendige sardische Stadt mit einer Geschichte von Jahrtausenden. Hinter der Uferpromenade liegen romanische Bauwerke, archäologische Schätze und Spuren alter Seefahrerkulturen.",
    "support": "Auf der Karte finden Sie die Basilika San Simplicio, die Kirche San Paolo, das Archäologische Museum am alten Hafen, den Corso Umberto und den römischen Aquädukt.",
    "cta": "Olbia auf der Karte entdecken",
    "storyTitle": "Ein antiker Hafen als Tor zur Gallura",
    "story": "Olbia liegt an der nordöstlichen Küste Sardiniens an einem tiefen Golf und war über Jahrhunderte ein wichtiger Zugang zum Hinterland der Gallura. Die Stadtgeschichte reicht von phönizischen und griechischen Spuren über die punische Zeit bis zur römischen Siedlung, deren Überreste noch heute unter dem modernen Stadtbild auftauchen. Das bedeutendste mittelalterliche Bauwerk ist die Basilika San Simplicio, eine romanische Kirche aus dem 11. bis 13. Jahrhundert aus lokalem Granit, nahe einer antiken Nekropole. Auf der Insel Peddone am Hafen erzählt das Archäologische Museum von der maritimen Vergangenheit und zeigt Funde sowie Überreste antiker Schiffe. Das historische Zentrum rund um den Corso Umberto verbindet Cafés, Geschäfte und Gassen mit der Uferpromenade. Außerhalb der Stadt warten ein römischer Aquädukt, die nuragische Kultstätte Sa Testa und die Burg Pedres. Olbia ist damit nicht nur das Tor zur Costa Smeralda, sondern ein Reiseziel mit eigener historischer Identität.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Archäologische Museum auf der Insel Peddone bewahrt Funde aus Olbias altem Hafen, darunter Überreste antiker Schiffe.",
    "imageAlt": "Romanische Basilika San Simplicio in Olbia aus lokalem Granit",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_IT",
    "name": "Olbia",
    "title": "Olbia – ancient harbour, San Simplicio Basilica and gateway to Costa Smeralda | Europe Explorer",
    "description": "Explore Olbia in north-eastern Sardinia: the Romanesque Basilica of San Simplicio, archaeological museum, ancient remains and a lively waterfront.",
    "kicker": "OLBIA · GATEWAY TO COSTA SMERALDA",
    "lead": "Olbia blends a busy harbour and lively Sardinian city with a history spanning millennia. Beyond its waterfront lie Romanesque landmarks, archaeological treasures and traces of ancient seafaring cultures.",
    "support": "Explore San Simplicio Basilica, San Paolo Church, the Archaeological Museum by the old harbour, Corso Umberto and the Roman aqueduct on the map.",
    "cta": "Explore Olbia on the map",
    "storyTitle": "An ancient harbour and gateway to Gallura",
    "story": "Olbia sits on Sardinia’s north-eastern coast beside a deep gulf and has served for centuries as an important gateway to the inland region of Gallura. Its story layers Phoenician and Greek traces, Punic heritage and a Roman city whose remains still emerge beneath modern streets. The most striking medieval monument is the Basilica of San Simplicio, a Romanesque church built in local granite between the eleventh and thirteenth centuries beside an ancient necropolis. On Peddone Island near the harbour, the Archaeological Museum tells the story of this maritime city through finds and remains of ancient vessels. The historic centre around Corso Umberto links cafés, shops and narrow lanes with the waterfront. Beyond town are a Roman aqueduct, the Nuragic sacred well of Sa Testa and Pedres Castle. Olbia is therefore more than a gateway to Costa Smeralda: it is a destination with a distinctive historical character of its own.",
    "factLabel": "Did you know?",
    "fact": "Olbia’s Archaeological Museum on Peddone Island displays finds from the ancient harbour, including remains of historic ships.",
    "imageAlt": "The Romanesque Basilica of San Simplicio in Olbia, built from local granite",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_IT",
    "name": "Olbia",
    "title": "Olbia – puerto antiguo, basílica de San Simplicio y puerta de la Costa Esmeralda | Europe Explorer",
    "description": "Descubre Olbia, en el noreste de Cerdeña: la basílica románica de San Simplicio, el museo arqueológico, vestigios antiguos y un animado paseo marítimo.",
    "kicker": "OLBIA · PUERTA DE LA COSTA ESMERALDA",
    "lead": "Olbia combina un puerto activo y una ciudad sarda llena de vida con una historia milenaria. Más allá del paseo marítimo aparecen monumentos románicos, tesoros arqueológicos y huellas de antiguas culturas navegantes.",
    "support": "Explora en el mapa la basílica de San Simplicio, la iglesia de San Paolo, el Museo Arqueológico junto al puerto antiguo, Corso Umberto y el acueducto romano.",
    "cta": "Explorar Olbia en el mapa",
    "storyTitle": "Un puerto antiguo que abre las puertas de Gallura",
    "story": "Olbia se encuentra en la costa nororiental de Cerdeña, junto a un profundo golfo, y durante siglos fue una importante puerta de acceso al interior de Gallura. Su historia reúne vestigios fenicios y griegos, herencia púnica y una ciudad romana cuyos restos todavía aparecen bajo las calles actuales. El monumento medieval más destacado es la basílica de San Simplicio, una iglesia románica construida con granito local entre los siglos XI y XIII, cerca de una antigua necrópolis. En la isla de Peddone, junto al puerto, el Museo Arqueológico cuenta la historia marítima de la ciudad y conserva hallazgos y restos de embarcaciones antiguas. El centro histórico alrededor de Corso Umberto conecta cafés, tiendas y callejuelas con el paseo marítimo. Fuera de la ciudad se encuentran un acueducto romano, el pozo sagrado nurágico de Sa Testa y el castillo de Pedres. Olbia es así mucho más que la puerta de la Costa Esmeralda: tiene una identidad histórica propia.",
    "factLabel": "¿Sabías que…?",
    "fact": "El Museo Arqueológico de Olbia, en la isla de Peddone, conserva hallazgos del antiguo puerto, incluidos restos de barcos históricos.",
    "imageAlt": "Basílica románica de San Simplicio en Olbia, construida con granito local",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_IT",
    "name": "Olbia",
    "title": "Olbia – port antique, basilique San Simplicio et porte de la Costa Smeralda | Europe Explorer",
    "description": "Découvrez Olbia, au nord-est de la Sardaigne : la basilique romane San Simplicio, le musée archéologique, les vestiges antiques et un front de mer animé.",
    "kicker": "OLBIA · PORTE DE LA COSTA SMERALDA",
    "lead": "Olbia associe un port actif et une ville sarde vivante à une histoire millénaire. Au-delà du front de mer se dévoilent des monuments romans, des trésors archéologiques et les traces d’anciennes cultures maritimes.",
    "support": "Explorez sur la carte la basilique San Simplicio, l’église San Paolo, le musée archéologique près de l’ancien port, le Corso Umberto et l’aqueduc romain.",
    "cta": "Explorer Olbia sur la carte",
    "storyTitle": "Un port antique, porte d’entrée de la Gallura",
    "story": "Olbia se trouve sur la côte nord-est de la Sardaigne, au bord d’un golfe profond, et a longtemps constitué une porte importante vers l’intérieur de la Gallura. Son histoire mêle traces phéniciennes et grecques, héritage punique et ville romaine dont les vestiges réapparaissent encore sous les rues modernes. Le monument médiéval le plus remarquable est la basilique San Simplicio, une église romane construite en granite local entre le XIe et le XIIIe siècle, près d’une ancienne nécropole. Sur l’île de Peddone, près du port, le musée archéologique raconte le passé maritime de la ville grâce à ses découvertes et aux vestiges d’anciens navires. Le centre historique autour du Corso Umberto relie cafés, boutiques et ruelles au front de mer. Aux alentours se trouvent un aqueduc romain, le puits sacré nuragique de Sa Testa et le château de Pedres. Olbia est donc bien plus qu’une porte vers la Costa Smeralda : elle possède une identité historique singulière.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le musée archéologique d’Olbia, sur l’île de Peddone, conserve des découvertes de l’ancien port, dont des vestiges de navires historiques.",
    "imageAlt": "Basilique romane San Simplicio à Olbia, construite en granite local",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "name": "Olbia",
    "title": "Olbia – porto antico, basilica di San Simplicio e porta della Costa Smeralda | Europe Explorer",
    "description": "Scopri Olbia, nel nord-est della Sardegna: la basilica romanica di San Simplicio, il museo archeologico, testimonianze antiche e un vivace lungomare.",
    "kicker": "OLBIA · PORTA DELLA COSTA SMERALDA",
    "lead": "Olbia unisce un porto vivace e una città sarda dinamica a una storia millenaria. Oltre il lungomare emergono monumenti romanici, tesori archeologici e tracce di antiche culture marinare.",
    "support": "Esplora sulla mappa la basilica di San Simplicio, la chiesa di San Paolo, il Museo Archeologico vicino al porto antico, Corso Umberto e l’acquedotto romano.",
    "cta": "Esplora Olbia sulla mappa",
    "storyTitle": "Un porto antico, porta d’accesso alla Gallura",
    "story": "Olbia sorge sulla costa nord-orientale della Sardegna, affacciata su un golfo profondo, ed è stata per secoli un importante accesso all’entroterra della Gallura. La sua storia intreccia tracce fenicie e greche, eredità punica e una città romana, i cui resti riaffiorano ancora sotto le strade moderne. Il monumento medievale più significativo è la basilica di San Simplicio, chiesa romanica costruita in granito locale tra l’XI e il XIII secolo, vicino a un’antica necropoli. Sull’isola di Peddone, accanto al porto, il Museo Archeologico racconta il passato marittimo della città con reperti e resti di antiche imbarcazioni. Il centro storico intorno a Corso Umberto collega caffè, negozi e vicoli al lungomare. Fuori città si trovano un acquedotto romano, il pozzo sacro nuragico di Sa Testa e il Castello di Pedres. Olbia è quindi molto più di una porta verso la Costa Smeralda: è una destinazione con una propria identità storica.",
    "factLabel": "Lo sapevi?",
    "fact": "Il Museo Archeologico di Olbia, sull’isola di Peddone, conserva reperti dell’antico porto, compresi resti di navi storiche.",
    "imageAlt": "Basilica romanica di San Simplicio a Olbia, costruita in granito locale",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_IT",
    "name": "Olbia",
    "title": "Olbia – oude haven, basiliek San Simplicio en toegangspoort tot de Costa Smeralda | Europe Explorer",
    "description": "Ontdek Olbia in het noordoosten van Sardinië: de romaanse basiliek San Simplicio, het archeologisch museum, antieke overblijfselen en een levendige boulevard.",
    "kicker": "OLBIA · TOEGANGSPOORT TOT COSTA SMERALDA",
    "lead": "Olbia combineert een bedrijvige haven en een levendige Sardijnse stad met een geschiedenis van duizenden jaren. Achter de boulevard liggen romaanse monumenten, archeologische schatten en sporen van oude zeevarende culturen.",
    "support": "Bekijk op de kaart de basiliek San Simplicio, de kerk San Paolo, het archeologisch museum bij de oude haven, Corso Umberto en het Romeinse aquaduct.",
    "cta": "Ontdek Olbia op de kaart",
    "storyTitle": "Een oude haven als toegangspoort tot Gallura",
    "story": "Olbia ligt aan de noordoostkust van Sardinië, aan een diepe golf, en was eeuwenlang een belangrijke toegang tot het binnenland van Gallura. De geschiedenis omvat Fenicische en Griekse sporen, Punische erfenis en een Romeinse stad waarvan resten nog steeds onder moderne straten tevoorschijn komen. Het opvallendste middeleeuwse monument is de basiliek San Simplicio, een romaanse kerk van lokaal graniet uit de elfde tot dertiende eeuw, vlak bij een oude necropolis. Op het eiland Peddone bij de haven vertelt het Archeologisch Museum het maritieme verleden van de stad aan de hand van vondsten en resten van oude schepen. Het historische centrum rond Corso Umberto verbindt cafés, winkels en smalle straatjes met de boulevard. Buiten de stad liggen een Romeins aquaduct, de Nuragische heilige bron Sa Testa en kasteel Pedres. Olbia is daarmee niet alleen de toegangspoort tot de Costa Smeralda, maar ook een bestemming met een eigen historische identiteit.",
    "factLabel": "Wist je dat?",
    "fact": "Het Archeologisch Museum van Olbia op het eiland Peddone bewaart vondsten uit de oude haven, waaronder resten van historische schepen.",
    "imageAlt": "Romaanse basiliek San Simplicio in Olbia, gebouwd met lokaal graniet",
    "back": "Terug naar Europe Explorer"
  }
}

function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'IT',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){const lang=LOCALES.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null;if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=T[lang],canonical=SITE+'/'+lang+SLUG,alternates=LOCALES.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('\\n'),languageLinks=LOCALES.map(c=>'<a href="/'+c+SLUG+'" hreflang="'+c+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('');const jsonLd=[{'@context':'https://schema.org','@type':'City',name:t.name,alternateName:[t.name+', Sardinia',t.name+', Italy'],containedInPlace:{'@type':'AdministrativeArea',name:'Sardegna'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/italy'},{'@type':'ListItem',position:2,name:lang==='cs'?'Sardinie':lang==='de'?'Sardinien':lang==='en'?'Sardinia':lang==='es'?'Cerdeña':lang==='fr'?'Sardaigne':lang==='it'?'Sardegna':'Sardinië',item:SITE+'/'+lang+'/places/italy/sardegna'},{'@type':'ListItem',position:3,name:t.name,item:canonical}]}];const relatedHtml=await destinationDiscoveryHtml(lang,ID);const breadcrumb='<nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/italy">'+escapeHtml(COUNTRY[lang])+'</a> / <a href="/'+lang+'/places/italy/sardegna">'+escapeHtml(lang==='cs'?'Sardinie':lang==='de'?'Sardinien':lang==='en'?'Sardinia':lang==='es'?'Cerdeña':lang==='fr'?'Sardaigne':lang==='it'?'Sardegna':'Sardinië')+'</a> / <span aria-current="page">'+escapeHtml(t.name)+'</span></nav>';const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.kicker{color:#9aabb7;margin:0 0 18px}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>${escapeHtml(t.name)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${relatedHtml}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
