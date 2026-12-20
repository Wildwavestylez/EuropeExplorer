import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/berching'
const DESTINATION_ID='de-berching'
const CENTER={lat:'49.1061',lon:'11.4417',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Berching%20-%20Blick%20%C3%BCber%20die%20Altstadt.jpg?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:Berching_-_Blick_%C3%BCber_die_Altstadt.jpg","author":"LordMP","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const REGION_PATH='/places/germany/oberpfalz'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Německo",
    "region": "Horní Falc",
    "title": "Berching – středověké město s hradbami a 13 věžemi | Europe Explorer",
    "description": "Poznejte Berching v Horní Falci: zachovalé středověké hradby, čtyři brány, historické náměstí a kanály v údolí Sulz.",
    "kicker": "Horní Falc · středověké město na vodních cestách",
    "lead": "Berching si uchovalo téměř uzavřený středověký půdorys s hradbami, třinácti věžemi a čtyřmi branami. Historické uličky dnes propojují řeku Sulz, staré kanály a klidné náměstí.",
    "support": "Prozkoumejte historické centrum Berchingu, jeho opevnění i vodní krajinu na interaktivní mapě Europe Exploreru.",
    "cta": "Prozkoumat Berching na mapě",
    "storyTitle": "Město, které si uchovalo středověký prstenec hradeb",
    "story": "Berching je v listině císaře Karla III. poprvé zmíněn roku 883 pod jménem Pirihinga. O několik století později se z něj stalo významné správní a tržní centrum eichstättských biskupů: roku 1296 je označen jako opevněné místo a v roce 1314 už jako město. Jeho nejvýraznější dědictví vzniklo v 15. století, kdy biskup Wilhelm von Reichenau nechal obnovit a rozšířit městské opevnění. Téměř souvislý okruh hradeb z roku 1465 dodnes zahrnuje třináct různých věží a čtyři brány; společně s barevnými měšťanskými domy, hrázděnými průčelími a úzkými uličkami vytváří neobyčejně soudržné historické centrum. Za radnicí stojí barokní kostel Nanebevzetí Panny Marie, zatímco předměstská čtvrť uchovává kostel sv. Vavřince, vysvěcený kolem roku 1060. Berching je také městem vody: starý Ludwigův kanál z 19. století a moderní Mohansko-dunajský kanál vedou kolem města a připomínají jeho roli na evropských dopravních cestách. Historie tu není izolovanou památkou, ale součástí živé krajiny.",
    "factLabel": "Věděli jste?",
    "fact": "Berching byl poprvé písemně zmíněn roku 883; městské hradby z 15. století mají 13 věží a čtyři brány.",
    "imageAlt": "Pohled přes historické střechy Berchingu z věže kostela sv. Vavřince",
    "back": "Zpět na průvodce Horní Falcí"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Oberpfalz",
    "title": "Berching – mittelalterliche Stadt mit 13 Türmen und Stadtmauer | Europe Explorer",
    "description": "Entdecke Berching in der Oberpfalz: nahezu erhaltene mittelalterliche Stadtmauer, vier Tore, historische Plätze und Kanäle im Sulztal.",
    "kicker": "Oberpfalz · mittelalterliche Stadt an alten Wasserwegen",
    "lead": "Berching bewahrt einen fast geschlossenen mittelalterlichen Stadtring mit Mauern, dreizehn Türmen und vier Toren. Gassen und Bürgerhäuser verbinden heute die Sulz, historische Kanäle und den ruhigen Marktplatz.",
    "support": "Erkunde Berchings Altstadt, Befestigung und Wasserlandschaft auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Berching auf der Karte entdecken",
    "storyTitle": "Eine Stadt, die ihren mittelalterlichen Mauerring bewahrt",
    "story": "Berching wurde 883 in einer Urkunde Kaiser Karls III. erstmals als Pirihinga erwähnt. Jahrhunderte später entwickelte sich der Ort zu einem bedeutenden Verwaltungs- und Marktzentrum der Eichstätter Bischöfe: 1296 erscheint er als befestigter Ort, 1314 bereits als Stadt. Sein prägendstes Erbe entstand im 15. Jahrhundert, als Bischof Wilhelm von Reichenau die Befestigung erneuern und erweitern ließ. Der nahezu geschlossene Mauerring von 1465 umfasst bis heute dreizehn unterschiedliche Türme und vier Tore. Zusammen mit farbigen Bürgerhäusern, Fachwerkfassaden und engen Gassen bildet er ein ungewöhnlich geschlossenes historisches Stadtbild. Hinter dem Rathaus steht die barocke Stadtpfarrkirche Mariä Himmelfahrt; im Vorstadtviertel bewahrt St. Lorenz eine Kirche, die um 1060 geweiht wurde. Berching ist zugleich eine Stadt des Wassers: Der alte Ludwig-Donau-Main-Kanal aus dem 19. Jahrhundert und der moderne Main-Donau-Kanal führen am Ort vorbei und erinnern an seine Rolle auf europäischen Verkehrswegen. Geschichte ist hier kein isoliertes Denkmal, sondern Teil einer lebendigen Landschaft.",
    "factLabel": "Schon gewusst?",
    "fact": "Berching wurde 883 erstmals urkundlich erwähnt; die Stadtbefestigung aus dem 15. Jahrhundert besitzt 13 Türme und vier Tore.",
    "imageAlt": "Blick über die historische Altstadt Berchings vom Turm der St.-Lorenz-Kirche",
    "back": "Zurück zur Oberpfalz"
  },
  "en": {
    "locale": "en_US",
    "country": "Germany",
    "region": "Upper Palatinate",
    "title": "Berching – a medieval town of walls, gates and 13 towers | Europe Explorer",
    "description": "Discover Berching in Bavaria’s Upper Palatinate: its near-complete medieval walls, four gates, historic squares and canals in the Sulz valley.",
    "kicker": "Upper Palatinate · medieval town on historic waterways",
    "lead": "Berching preserves an almost enclosed medieval townscape, ringed by walls, thirteen towers and four gates. Its lanes and old houses connect the River Sulz, historic canals and a peaceful market square.",
    "support": "Explore Berching’s historic centre, fortifications and waterways on the interactive Europe Explorer map.",
    "cta": "Explore Berching on the map",
    "storyTitle": "A town that kept its medieval ring of walls",
    "story": "Berching first appears in a charter of Emperor Charles III in 883, under the name Pirihinga. Centuries later it grew into an important administrative and market centre of the bishops of Eichstätt: in 1296 it was described as a fortified settlement, and by 1314 as a town. Its defining heritage took shape in the 15th century, when Bishop Wilhelm von Reichenau ordered the defences renewed and extended. The almost continuous wall ring, dating from 1465, still includes thirteen individual towers and four gates. Together with colourful merchant houses, half-timbered façades and narrow lanes, it creates an unusually coherent historic centre. Behind the town hall stands the Baroque parish church of the Assumption, while the suburb preserves St Lawrence’s church, consecrated around 1060. Berching is also a town shaped by water: the old Ludwig Canal from the 19th century and the modern Main–Danube Canal pass nearby, recalling its place on European transport routes. Here history is not an isolated monument but part of a living landscape.",
    "factLabel": "Did you know?",
    "fact": "Berching was first documented in 883; its 15th-century town defences still have 13 towers and four gates.",
    "imageAlt": "View across Berching’s historic rooftops from the tower of St Lawrence church",
    "back": "Back to the Upper Palatinate guide"
  },
  "es": {
    "locale": "es_ES",
    "country": "Alemania",
    "region": "Alto Palatinado",
    "title": "Berching – ciudad medieval con murallas, puertas y 13 torres | Europe Explorer",
    "description": "Descubre Berching, en Baviera: murallas medievales casi intactas, cuatro puertas, plazas históricas y canales en el valle del Sulz.",
    "kicker": "Alto Palatinado · ciudad medieval junto a antiguas vías fluviales",
    "lead": "Berching conserva un recinto urbano medieval casi cerrado, con murallas, trece torres y cuatro puertas. Sus callejuelas y casas antiguas enlazan el río Sulz, los canales históricos y una tranquila plaza.",
    "support": "Explora el centro histórico, las fortificaciones y el paisaje fluvial de Berching en el mapa interactivo de Europe Explorer.",
    "cta": "Explorar Berching en el mapa",
    "storyTitle": "Una ciudad que conservó su anillo medieval de murallas",
    "story": "Berching aparece por primera vez en un documento del emperador Carlos III en 883, bajo el nombre de Pirihinga. Siglos después se convirtió en un importante centro administrativo y comercial de los obispos de Eichstätt: en 1296 se menciona como lugar fortificado y en 1314 ya como ciudad. Su patrimonio más característico tomó forma en el siglo XV, cuando el obispo Wilhelm von Reichenau ordenó renovar y ampliar las defensas. El anillo de murallas, casi continuo y fechado en 1465, conserva todavía trece torres diferentes y cuatro puertas. Junto con las coloridas casas burguesas, las fachadas entramadas y las calles estrechas, crea un casco histórico excepcionalmente coherente. Detrás del ayuntamiento se encuentra la iglesia barroca de la Asunción; en el barrio de extramuros, San Lorenzo conserva una iglesia consagrada hacia 1060. Berching también es una ciudad del agua: el antiguo canal Ludwig, del siglo XIX, y el moderno canal Rin-Meno-Danubio pasan junto a ella y recuerdan su papel en las rutas europeas. Aquí la historia no es un monumento aislado, sino parte de un paisaje vivo.",
    "factLabel": "¿Sabías que…?",
    "fact": "Berching fue documentada por primera vez en 883; sus defensas del siglo XV conservan 13 torres y cuatro puertas.",
    "imageAlt": "Vista de los tejados históricos de Berching desde la torre de San Lorenzo",
    "back": "Volver a la guía del Alto Palatinado"
  },
  "fr": {
    "locale": "fr_FR",
    "country": "Allemagne",
    "region": "Haut-Palatinat",
    "title": "Berching – ville médiévale aux remparts, portes et 13 tours | Europe Explorer",
    "description": "Découvrez Berching en Bavière : remparts médiévaux presque intacts, quatre portes, places historiques et canaux dans la vallée de la Sulz.",
    "kicker": "Haut-Palatinat · ville médiévale sur d’anciens itinéraires fluviaux",
    "lead": "Berching conserve un ensemble médiéval presque clos, entouré de remparts, de treize tours et de quatre portes. Ses ruelles et maisons anciennes relient la Sulz, les canaux historiques et une place paisible.",
    "support": "Explorez le centre historique, les fortifications et les paysages d’eau de Berching sur la carte interactive Europe Explorer.",
    "cta": "Explorer Berching sur la carte",
    "storyTitle": "Une ville qui a gardé son enceinte médiévale",
    "story": "Berching apparaît pour la première fois dans un acte de l’empereur Charles III en 883, sous le nom de Pirihinga. Des siècles plus tard, la ville devient un important centre administratif et marchand des évêques d’Eichstätt : elle est qualifiée de lieu fortifié en 1296, puis de ville en 1314. Son patrimoine le plus remarquable prend forme au XVe siècle, lorsque l’évêque Wilhelm von Reichenau fait renouveler et agrandir les défenses. L’enceinte presque continue, datée de 1465, compte encore treize tours distinctes et quatre portes. Avec les maisons bourgeoises colorées, les façades à colombages et les ruelles étroites, elle compose un centre ancien d’une rare cohérence. Derrière l’hôtel de ville se trouve l’église baroque de l’Assomption ; dans le faubourg, Saint-Laurent conserve une église consacrée vers 1060. Berching est aussi une ville d’eau : l’ancien canal Ludwig du XIXe siècle et le canal moderne Main-Danube passent à proximité et rappellent sa place sur les voies de transport européennes. Ici, l’histoire n’est pas un monument isolé, mais une part du paysage vivant.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Berching est mentionnée pour la première fois en 883 ; ses fortifications du XVe siècle comptent encore 13 tours et quatre portes.",
    "imageAlt": "Vue sur les toits historiques de Berching depuis la tour de l’église Saint-Laurent",
    "back": "Retour au guide du Haut-Palatinat"
  },
  "it": {
    "locale": "it_IT",
    "country": "Germania",
    "region": "Alto Palatinato",
    "title": "Berching – città medievale con mura, porte e 13 torri | Europe Explorer",
    "description": "Scopri Berching in Baviera: mura medievali quasi intatte, quattro porte, piazze storiche e canali nella valle del Sulz.",
    "kicker": "Alto Palatinato · città medievale lungo antiche vie d’acqua",
    "lead": "Berching conserva un centro medievale quasi interamente racchiuso da mura, tredici torri e quattro porte. Vicoli e antiche case collegano il fiume Sulz, i canali storici e una tranquilla piazza.",
    "support": "Esplora il centro storico, le fortificazioni e il paesaggio fluviale di Berching sulla mappa interattiva Europe Explorer.",
    "cta": "Esplora Berching sulla mappa",
    "storyTitle": "La città che ha conservato il suo anello medievale di mura",
    "story": "Berching compare per la prima volta in un documento dell’imperatore Carlo III nell’883, con il nome di Pirihinga. Nei secoli successivi divenne un importante centro amministrativo e commerciale dei vescovi di Eichstätt: nel 1296 è citata come località fortificata e nel 1314 già come città. Il suo patrimonio più caratteristico prese forma nel XV secolo, quando il vescovo Wilhelm von Reichenau fece rinnovare e ampliare le difese. La cinta quasi continua, risalente al 1465, conserva ancora tredici torri diverse e quattro porte. Insieme alle colorate case dei mercanti, alle facciate a graticcio e alle stradine strette, crea un centro storico di rara coerenza. Dietro il municipio si trova la chiesa barocca dell’Assunzione; nel sobborgo, San Lorenzo custodisce una chiesa consacrata intorno al 1060. Berching è anche una città d’acqua: l’antico canale Ludwig del XIX secolo e il moderno canale Meno-Danubio passano vicino all’abitato e ricordano il suo ruolo nelle vie di trasporto europee. Qui la storia non è un monumento isolato, ma parte di un paesaggio vivo.",
    "factLabel": "Lo sapevi?",
    "fact": "Berching è documentata per la prima volta nell’883; le fortificazioni del XV secolo conservano 13 torri e quattro porte.",
    "imageAlt": "Veduta dei tetti storici di Berching dalla torre della chiesa di San Lorenzo",
    "back": "Torna alla guida dell’Alto Palatinato"
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Duitsland",
    "region": "Opper-Palts",
    "title": "Berching – middeleeuwse stad met muren, poorten en 13 torens | Europe Explorer",
    "description": "Ontdek Berching in Beieren: bijna intacte middeleeuwse stadsmuren, vier poorten, historische pleinen en kanalen in het Sulzdal.",
    "kicker": "Opper-Palts · middeleeuwse stad aan historische waterwegen",
    "lead": "Berching heeft een bijna gesloten middeleeuwse stadskern behouden, omringd door muren, dertien torens en vier poorten. Oude straatjes en huizen verbinden de Sulz, historische kanalen en een rustig marktplein.",
    "support": "Verken de historische binnenstad, vestingwerken en het waterlandschap van Berching op de interactieve Europe Explorer-kaart.",
    "cta": "Berching op de kaart verkennen",
    "storyTitle": "Een stad die haar middeleeuwse murenring behield",
    "story": "Berching wordt in 883 voor het eerst genoemd in een oorkonde van keizer Karel III, onder de naam Pirihinga. Eeuwen later groeide het uit tot een belangrijk bestuurs- en handelscentrum van de bisschoppen van Eichstätt: in 1296 wordt het een versterkte plaats genoemd en in 1314 al een stad. Het meest kenmerkende erfgoed ontstond in de 15e eeuw, toen bisschop Wilhelm von Reichenau de verdedigingswerken liet vernieuwen en uitbreiden. De bijna gesloten ringmuur uit 1465 omvat nog altijd dertien verschillende torens en vier poorten. Samen met kleurrijke koopmanshuizen, vakwerkgevels en smalle straatjes vormt dit een uitzonderlijk samenhangend historisch centrum. Achter het stadhuis staat de barokke parochiekerk Maria-Tenhemelopneming; in de voorstad bewaart St. Lorenz een kerk die rond 1060 werd ingewijd. Berching is ook een waterstad: het oude Ludwigkanaal uit de 19e eeuw en het moderne Main-Donaukanaal lopen langs de plaats en herinneren aan haar rol in Europese vervoersroutes. Geschiedenis is hier geen los monument, maar onderdeel van een levend landschap.",
    "factLabel": "Wist je dat?",
    "fact": "Berching werd in 883 voor het eerst vermeld; de 15e-eeuwse stadsverdediging telt nog 13 torens en vier poorten.",
    "imageAlt": "Uitzicht over de historische daken van Berching vanaf de toren van de Sint-Lorenzkerk",
    "back": "Terug naar de gids van Opper-Palts"
  }
}

export async function onRequestGet({params}){const lang=params?.lang||'en';if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404});const t=T[lang]||T.en;const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\\n');const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('');const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Berching',alternateName:['Berching in der Oberpfalz'],description:t.description,url:canonical,image:PHOTO.src,address:{'@type':'PostalAddress',addressLocality:'Berching',addressRegion:'Bavaria',addressCountry:'DE'},geo:{'@type':'GeoCoordinates',latitude:Number(CENTER.lat),longitude:Number(CENTER.lon)}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Berching',item:canonical}]}];const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Berching</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Berching</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3918" height="2938" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
