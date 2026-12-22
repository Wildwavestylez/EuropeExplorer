import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/germany/limburg-an-der-lahn'
const CENTER = { lat: '50.3890', lon: '8.0645', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {src:'https://commons.wikimedia.org/wiki/Special:FilePath/0%205062%20Dom%20zu%20Limburg%20an%20der%20Lahn.jpg',filePage:'https://commons.wikimedia.org/wiki/File:0_5062_Dom_zu_Limburg_an_der_Lahn.jpg',author:'W. Bulach',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const REGION = { cs:'Hesensko', de:'Hessen', en:'Hesse', es:'Hesse', fr:'Hesse', it:'Assia', nl:'Hessen' }
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Limburg an der Lahn – sedm věží dómu a hrázděné středověké město | Europe Explorer",
    "description": "Objevte Limburg an der Lahn: románský dóm sv. Jiří, zachovalé hrázděné staré město, historický most a údolí řeky Lahn.",
    "kicker": "Středověké město pod sedmi věžemi nad řekou Lahn",
    "lead": "Nad hrázděnými uličkami Limburgu se na skalním ostrohu zvedá červenobílý dóm sv. Jiří se sedmi věžemi. Město spojuje živé středověké centrum, staré obchodní cesty a klidnou krajinu řeky Lahn.",
    "support": "Prozkoumejte dóm, staré město i místa podél řeky na mapě Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Město, které vyrostlo z obchodu a mostního mýta",
    "story": "Limburg se rozvíjel na důležité obchodní cestě podél řeky Lahn. Osada pod hradem a klášterním areálem se v 11. století proměnila v obchodní město; jeho prosperitu později podporoval přechod přes řeku. Stavba kamenného Starého mostu začala roku 1315 a od roku 1357 získalo město právo vybírat mostní clo, které po staletí patřilo k jeho hlavním příjmům. Nad historickým centrem stojí dóm sv. Jiří, vysvěcený roku 1235. Jeho sedm věží a výrazná červenobílá fasáda jsou symbolem Limburgu; architektura spojuje mohutnost pozdní romániky s vysokým, světlým gotickým interiérem. Pod dómem se vine téměř souvisle zachované staré město s hrázděnými domy, úzkými uličkami a náměstími. Dům Römer 2-4-6 byl postaven po požáru roku 1289 a patří k nejstarším samostatně stojícím hrázděným domům v Německu. Limburg tak nabízí vzácné spojení městského středověku, sakrální architektury a říční krajiny.",
    "factLabel": "Věděli jste?",
    "fact": "Dóm sv. Jiří má sedm věží. Jeho vysvěcení proběhlo roku 1235 a stavba spojuje pozdně románské i raně gotické prvky.",
    "imageAlt": "Dóm sv. Jiří v Limburgu nad řekou Lahn, pohled od Starého mostu",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Limburg an der Lahn – sieben Türme, Dom und Fachwerkaltstadt | Europe Explorer",
    "description": "Entdecke Limburg an der Lahn: Dom St. Georg, erhaltene Fachwerkaltstadt, historische Lahnbrücke und das Lahntal.",
    "kicker": "Mittelalterliche Stadt unter sieben Domtürmen über der Lahn",
    "lead": "Über den Fachwerkgassen Limburgs erhebt sich auf einem Felsen der rot-weiße Dom St. Georg mit seinen sieben Türmen. Die Stadt verbindet eine lebendige mittelalterliche Altstadt, alte Handelswege und die ruhige Landschaft der Lahn.",
    "support": "Entdecke den Dom, die Altstadt und besondere Orte am Fluss auf der Europe-Explorer-Karte.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Eine Stadt, die von Handel und Brückenzoll lebte",
    "story": "Limburg entwickelte sich an einer wichtigen Handelsstraße entlang der Lahn. Die Siedlung unterhalb von Burg und Stiftsbezirk wurde im 11. Jahrhundert zu einem Handelsort; später trug der Flussübergang wesentlich zum Wohlstand bei. Der Bau der steinernen Alten Lahnbrücke begann 1315. Ab 1357 durfte die Stadt Brückenzoll erheben, der jahrhundertelang zu ihren wichtigsten Einnahmen gehörte. Über der Altstadt steht der 1235 geweihte Dom St. Georg. Seine sieben Türme und die markante rot-weiße Fassade prägen Limburg; die Architektur verbindet die massive rheinische Spätromanik mit einem hohen, lichtdurchfluteten gotischen Innenraum. Unterhalb des Doms erstreckt sich eine nahezu vollständig erhaltene Altstadt mit Fachwerkhäusern, engen Gassen und kleinen Plätzen. Das Haus Römer 2-4-6 wurde nach dem Stadtbrand von 1289 errichtet und zählt zu den ältesten freistehenden Fachwerkhäusern Deutschlands. Limburg vereint damit mittelalterliche Handelsgeschichte, Sakralarchitektur und die Landschaft des Flusstals.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Dom St. Georg besitzt sieben Türme. Er wurde 1235 geweiht und vereint spätromanische und frühgotische Architektur.",
    "imageAlt": "Der Dom St. Georg in Limburg über der Lahn, Blick von der Alten Lahnbrücke",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Limburg an der Lahn – seven-towered cathedral and medieval half-timbered town | Europe Explorer",
    "description": "Explore Limburg an der Lahn: the Cathedral of St George, preserved half-timbered old town, historic bridge and Lahn valley.",
    "kicker": "A medieval town beneath seven towers above the River Lahn",
    "lead": "Limburg’s half-timbered lanes climb toward the red-and-white Cathedral of St George, standing on a rocky ridge with seven towers. The town brings together a lively medieval centre, historic trade routes and the peaceful landscape of the Lahn.",
    "support": "Explore the cathedral, old town and riverside places on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "A town shaped by trade and bridge tolls",
    "story": "Limburg grew along an important trade route beside the River Lahn. The settlement below its castle and collegiate precinct developed into a market town in the eleventh century, while the river crossing later helped sustain its prosperity. Work on the stone Old Lahn Bridge began in 1315; from 1357 the town was entitled to collect a bridge toll, a major source of income for centuries. Above the historic centre stands St George’s Cathedral, consecrated in 1235. Its seven towers and distinctive red-and-white exterior define Limburg, while its architecture blends the solid forms of late Rhenish Romanesque with a tall, light-filled Gothic interior. Below the cathedral, a remarkably preserved old town unfolds through timber-framed houses, narrow lanes and small squares. Römer 2-4-6 was rebuilt after the town fire of 1289 and is among Germany’s oldest freestanding half-timbered houses. Limburg offers a rare meeting of medieval commerce, sacred architecture and riverside scenery in one compact historic setting.",
    "factLabel": "Did you know?",
    "fact": "St George’s Cathedral has seven towers. It was consecrated in 1235 and combines late Romanesque and early Gothic elements.",
    "imageAlt": "St George’s Cathedral in Limburg above the River Lahn, seen from the Old Bridge",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Limburg an der Lahn – catedral de siete torres y casco medieval entramado | Europe Explorer",
    "description": "Descubre Limburg an der Lahn: catedral de San Jorge, casco antiguo de entramado, puente histórico y valle del Lahn.",
    "kicker": "Una ciudad medieval bajo siete torres junto al río Lahn",
    "lead": "Sobre las callejuelas entramadas de Limburg se alza en un peñasco la catedral rojiblanca de San Jorge, con siete torres. La ciudad combina un animado centro medieval, antiguas rutas comerciales y el paisaje tranquilo del Lahn.",
    "support": "Explora la catedral, el casco antiguo y los rincones junto al río en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Una ciudad marcada por el comercio y los peajes del puente",
    "story": "Limburg creció junto a una importante ruta comercial que seguía el río Lahn. El asentamiento situado bajo el castillo y el recinto colegial se convirtió en una localidad mercantil en el siglo XI; más tarde, el paso sobre el río contribuyó a su prosperidad. La construcción del puente de piedra Alte Lahnbrücke comenzó en 1315 y, desde 1357, la ciudad pudo cobrar un peaje que durante siglos fue una de sus principales fuentes de ingresos. Sobre el centro histórico se encuentra la catedral de San Jorge, consagrada en 1235. Sus siete torres y su llamativa fachada roja y blanca definen Limburg; su arquitectura combina la solidez del románico tardío renano con un interior gótico alto y luminoso. Bajo la catedral se extiende un casco antiguo muy bien conservado, con casas entramadas, callejuelas y pequeñas plazas. Römer 2-4-6 fue reconstruida tras el incendio de 1289 y figura entre las casas entramadas independientes más antiguas de Alemania. Limburg reúne así comercio medieval, arquitectura religiosa y paisaje fluvial en un entorno histórico compacto.",
    "factLabel": "¿Sabías que…?",
    "fact": "La catedral de San Jorge tiene siete torres. Fue consagrada en 1235 y combina elementos del románico tardío y del gótico temprano.",
    "imageAlt": "La catedral de San Jorge en Limburg sobre el río Lahn, vista desde el puente antiguo",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Limburg an der Lahn – cathédrale aux sept tours et vieille ville à colombages | Europe Explorer",
    "description": "Découvrez Limburg an der Lahn : cathédrale Saint-Georges, vieille ville à colombages, pont historique et vallée de la Lahn.",
    "kicker": "Une ville médiévale sous sept tours au-dessus de la Lahn",
    "lead": "Au-dessus des ruelles à colombages de Limburg, la cathédrale rouge et blanche Saint-Georges se dresse sur un éperon rocheux avec ses sept tours. La ville associe un centre médiéval vivant, d’anciennes routes commerciales et les paysages paisibles de la Lahn.",
    "support": "Explorez la cathédrale, la vieille ville et les lieux au bord de la rivière sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Une ville façonnée par le commerce et le péage du pont",
    "story": "Limburg s’est développée le long d’une importante route commerciale qui suivait la Lahn. Le bourg installé sous le château et le domaine collégial devint un centre marchand au XIe siècle ; le passage du fleuve contribua ensuite à sa prospérité. La construction du pont de pierre Alte Lahnbrücke commença en 1315. Dès 1357, la ville put percevoir un péage, qui constitua pendant des siècles l’une de ses principales ressources. Au-dessus du centre historique se trouve la cathédrale Saint-Georges, consacrée en 1235. Ses sept tours et sa façade rouge et blanche caractérisent Limburg ; son architecture associe la solidité du roman rhénan tardif à un intérieur gothique élevé et lumineux. Sous la cathédrale s’étend une vieille ville remarquablement préservée, avec maisons à colombages, ruelles étroites et petites places. Römer 2-4-6 fut reconstruite après l’incendie de 1289 et compte parmi les plus anciennes maisons à colombages indépendantes d’Allemagne. Limburg réunit ainsi commerce médiéval, architecture sacrée et paysage fluvial dans un cadre historique compact.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La cathédrale Saint-Georges possède sept tours. Consacrée en 1235, elle mêle des éléments romans tardifs et gothiques précoces.",
    "imageAlt": "La cathédrale Saint-Georges de Limburg au-dessus de la Lahn, vue depuis le vieux pont",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Limburg an der Lahn – cattedrale a sette torri e centro storico a graticcio | Europe Explorer",
    "description": "Scopri Limburg an der Lahn: cattedrale di San Giorgio, centro storico a graticcio, ponte antico e valle della Lahn.",
    "kicker": "Una città medievale sotto sette torri sopra il fiume Lahn",
    "lead": "Sopra i vicoli a graticcio di Limburg, su uno sperone roccioso, si innalza la cattedrale rosso-bianca di San Giorgio con sette torri. La città unisce un vivace centro medievale, antiche vie commerciali e il paesaggio tranquillo della Lahn.",
    "support": "Esplora la cattedrale, il centro storico e i luoghi lungo il fiume sulla mappa Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Una città plasmata dal commercio e dal pedaggio del ponte",
    "story": "Limburg si sviluppò lungo un’importante via commerciale che seguiva il fiume Lahn. L’insediamento sotto il castello e il complesso canonicale divenne un centro mercantile nell’XI secolo; in seguito il passaggio sul fiume contribuì alla sua prosperità. La costruzione del ponte in pietra Alte Lahnbrücke iniziò nel 1315 e dal 1357 la città poté riscuotere un pedaggio, fonte di entrate importante per secoli. Sopra il centro storico sorge la cattedrale di San Giorgio, consacrata nel 1235. Le sue sette torri e la facciata rosso-bianca caratterizzano Limburg; l’architettura unisce la solidità del tardo romanico renano a un interno gotico alto e luminoso. Sotto la cattedrale si estende un centro storico molto ben conservato, con case a graticcio, vicoli stretti e piccole piazze. Römer 2-4-6 fu ricostruita dopo l’incendio del 1289 ed è tra le più antiche case a graticcio indipendenti della Germania. Limburg riunisce così commercio medievale, architettura sacra e paesaggio fluviale in un ambiente storico raccolto.",
    "factLabel": "Lo sapevi?",
    "fact": "La cattedrale di San Giorgio ha sette torri. Fu consacrata nel 1235 e unisce elementi del tardo romanico e del primo gotico.",
    "imageAlt": "La cattedrale di San Giorgio a Limburg sopra la Lahn, vista dal ponte antico",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Limburg an der Lahn – dom met zeven torens en middeleeuwse vakwerkstad | Europe Explorer",
    "description": "Ontdek Limburg an der Lahn: de Dom van Sint-Joris, historische vakwerkstad, oude brug en het Lahndal.",
    "kicker": "Een middeleeuwse stad onder zeven torens boven de Lahn",
    "lead": "Boven de vakwerkstraatjes van Limburg staat op een rotsrichel de rood-witte Dom van Sint-Joris met zijn zeven torens. De stad verbindt een levendige middeleeuwse binnenstad, oude handelsroutes en het rustige landschap van de Lahn.",
    "support": "Ontdek de dom, de oude stad en bijzondere plekken langs de rivier op de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Een stad gevormd door handel en brugtol",
    "story": "Limburg groeide langs een belangrijke handelsroute aan de rivier de Lahn. De nederzetting onder het kasteel en het kapittelgebied ontwikkelde zich in de elfde eeuw tot een handelsplaats; later droeg de rivierovergang sterk bij aan de welvaart. De bouw van de stenen Alte Lahnbrücke begon in 1315. Vanaf 1357 mocht de stad brugtol heffen, eeuwenlang een van haar belangrijkste inkomstenbronnen. Boven het historische centrum staat de Dom van Sint-Joris, ingewijd in 1235. De zeven torens en de opvallende rood-witte gevel bepalen het stadsbeeld; de architectuur combineert de stevige laatromaanse Rijnlandse bouwstijl met een hoog, lichtgotisch interieur. Onder de dom ligt een opmerkelijk goed bewaarde oude stad met vakwerkhuizen, smalle steegjes en kleine pleinen. Römer 2-4-6 werd na de stadsbrand van 1289 herbouwd en behoort tot de oudste vrijstaande vakwerkhuizen van Duitsland. Limburg brengt zo middeleeuwse handel, religieuze architectuur en het rivierlandschap samen in een compact historisch decor.",
    "factLabel": "Wist je dat?",
    "fact": "De Dom van Sint-Joris heeft zeven torens. Hij werd in 1235 ingewijd en combineert laatromaanse en vroeggotische kenmerken.",
    "imageAlt": "De Dom van Sint-Joris in Limburg boven de Lahn, gezien vanaf de oude brug",
    "back": "Terug naar Europe Explorer"
  }
}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'DE',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null
 if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Limburg an der Lahn',containedInPlace:{'@type':'AdministrativeArea',name:'Hesse, Germany'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:lang==='cs'?'Německo':lang==='de'?'Deutschland':lang==='en'?'Germany':lang==='es'?'Alemania':lang==='fr'?'Allemagne':lang==='it'?'Germania':'Duitsland',item:SITE+'/'+lang+'/places/germany'},{'@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+'/places/germany/hessen'},{'@type':'ListItem',position:3,name:'Limburg an der Lahn',item:canonical}]}]
 const relatedHtml=await destinationDiscoveryHtml(lang,'de-limburg-an-der-lahn')
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1500px;margin:auto;padding:0 24px}.topbar{display:flex;align-items:center;justify-content:space-between;padding:22px 0;border-bottom:1px solid #293849}.brand{font:800 22px Manrope,sans-serif;color:#f2b544;text-decoration:none;letter-spacing:-.04em}.nav{display:flex;gap:8px;flex-wrap:wrap}.nav a{color:#b8c5d2;text-decoration:none;padding:7px 9px;font:500 12px 'DM Mono',monospace}.nav a.active{color:#f2b544}.crumb{font:12px 'DM Mono',monospace;color:#93a5b8;margin:26px 0 18px}.crumb a{color:#f2b544;text-decoration:none}.hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;align-items:center;padding:16px 0 36px}.eyebrow{font:12px 'DM Mono',monospace;color:#f2b544;text-transform:uppercase;letter-spacing:.1em}.kicker{font:600 16px Manrope,sans-serif;color:#b8c5d2;margin:14px 0}.hero h1{font:800 clamp(38px,6vw,72px)/1.02 Manrope,sans-serif;letter-spacing:-.055em;margin:10px 0 18px}.lead{font-size:18px;line-height:1.6;color:#d4dde6;max-width:680px}.support{font-size:14px;line-height:1.6;color:#9eafc0;margin:20px 0}.cta{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:14px 22px;border-radius:8px;background:#f2b544;color:#172434;font-weight:700;text-decoration:none}.photo{width:100%;height:auto;display:block;border-radius:12px;border:1px solid #344456}.story{max-width:850px;padding:34px 0 48px;border-top:1px solid #293849}.story h2,.related h2{font:700 28px Manrope,sans-serif;color:#f2b544}.story p{font-size:17px;line-height:1.8;color:#d4dde6}.fact{margin:24px 0;padding:20px 24px;border-left:3px solid #f2b544;background:#17283a}.fact h3{margin:0 0 8px;color:#f2b544;font:600 14px 'DM Mono',monospace}.fact p{margin:0;color:#d4dde6;line-height:1.65}.footer{border-top:1px solid #293849;padding:24px 0;color:#8294a8;font-size:12px}.footer a{color:#f2b544}@media(max-width:800px){.hero{grid-template-columns:1fr;gap:24px;padding-top:0}.hero h1{font-size:42px}.lead{font-size:16px}.photo{order:2}.topbar{align-items:flex-start;gap:12px;flex-direction:column}.shell{padding:0 18px}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">EUROPE EXPLORER</a><nav class="nav" aria-label="Language">${languageLinks}</nav></header>
<nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/germany">${escapeHtml(jsonLd[1].itemListElement[0].name)}</a> / <a href="/${lang}/places/germany/hessen">${escapeHtml(REGION[lang])}</a> / Limburg an der Lahn</nav>
<main><section class="hero"><div><div class="eyebrow">${escapeHtml(jsonLd[1].itemListElement[0].name)} · ${escapeHtml(REGION[lang])}</div><p class="kicker">${escapeHtml(t.kicker)}</p><h1>Limburg an der Lahn</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} ↗</a></div><img class="photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" width="3174" height="2397" fetchpriority="high"></section>
<section class="story"><h2>${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><aside class="fact"><h3>${escapeHtml(t.factLabel)}</h3><p>${escapeHtml(t.fact)}</p></aside></section>${relatedHtml}</main>
<footer class="footer">Europe Explorer · <a href="/">${escapeHtml(t.back)}</a> · <a href="${PHOTO.filePage}">Photo: ${escapeHtml(PHOTO.author)}</a> · <a href="${PHOTO.licenseUrl}">${escapeHtml(PHOTO.license)}</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300'}})
}
