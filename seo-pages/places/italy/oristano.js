import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org',SLUG='/places/italy/oristano',ID='it-oristano',CENTER={lat:'39.9030',lon:'8.5910',zoom:'16'},LOCALES=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/14_749_Oristano%2C_Torre_San_Cristoforo.jpg?width=1200',filePage:'https://commons.wikimedia.org/wiki/File:14_749_Oristano,_Torre_San_Cristoforo.jpg',author:'Falk2',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const COUNTRY={cs:'Itálie',de:'Italien',en:'Italy',es:'Italia',fr:'Italie',it:'Italia',nl:'Italië'}
function escapeHtml(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])}
const T={
  "cs": {
    "locale": "cs_IT",
    "name": "Oristano",
    "title": "Oristano – středověké hlavní město Arborey, věž Mariano II a Sa Sartiglia | Europe Explorer",
    "description": "Objevte Oristano na západě Sardinie: středověkou věž Mariano II, katedrálu, tradici Sa Sartiglia a blízké laguny a pláže Sinis.",
    "kicker": "ORISTANO · STŘEDOVĚKÉ SRDCE ARBOREY",
    "lead": "Oristano vypráví příběh sardinského království Arborea v ulicích klidného historického města. Středověká věž, katedrála a živé tradice otevírají cestu k lagunám a pobřeží Sinis.",
    "support": "Na mapě najdete Torre di Mariano II na Piazza Roma, katedrálu Santa Maria Assunta, Piazza Eleonora, historické centrum i okolí řeky Tirso.",
    "cta": "Prozkoumat Oristano na mapě",
    "storyTitle": "Město Arborey mezi středověkou věží a krajinou Sinis",
    "story": "Oristano vyrostlo po opuštění starověkého Tharros a ve středověku se stalo hlavním městem Giudicato d’Arborea. Jeho někdejší moc připomíná Torre di Mariano II, známá také jako Torre di San Cristoforo: kamenná městská brána z roku 1290, dnes osamocená na Piazza Roma. Historické uličky vedou k dómu Santa Maria Assunta, jehož kořeny sahají k románské katedrále. Na Piazza Eleonora připomíná socha panovnici Eleonoru d’Arborea, spojenou s Carta de Logu, významným sardinským středověkým zákoníkem. Slavnost Sa Sartiglia oživuje jezdecké tradice a historické kostýmy. Nedaleko se otevírá kraj Sinis s lagunami, mokřady s plameňáky, křemennými plážemi a ruinami fénicko-římského Tharros. Oristano spojuje klidné město s příběhem ostrova a cestami k moři.",
    "factLabel": "Věděli jste?",
    "fact": "Torre di Mariano II byla postavena roku 1290 jako severní vstup do opevněného města.",
    "imageAlt": "Středověká Torre di Mariano II na Piazza Roma v Oristanu",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_IT",
    "name": "Oristano",
    "title": "Oristano – mittelalterliche Hauptstadt Arboreas, Torre Mariano II und Sa Sartiglia | Europe Explorer",
    "description": "Entdecken Sie Oristano im Westen Sardiniens: den mittelalterlichen Torre Mariano II, die Kathedrale, Sa Sartiglia und die Lagunen und Strände des Sinis.",
    "kicker": "ORISTANO · MITTELALTERLICHES HERZ ARBOREAS",
    "lead": "Oristano erzählt in den Gassen einer ruhigen historischen Stadt die Geschichte des sardischen Judikats Arborea. Ein mittelalterlicher Turm, die Kathedrale und lebendige Traditionen weisen den Weg zu den Lagunen und zur Küste des Sinis.",
    "support": "Auf der Karte finden Sie den Torre di Mariano II an der Piazza Roma, die Kathedrale Santa Maria Assunta, die Piazza Eleonora, die Altstadt und die Umgebung des Tirso.",
    "cta": "Oristano auf der Karte entdecken",
    "storyTitle": "Arboreas Stadt zwischen mittelalterlichem Turm und Sinis-Landschaft",
    "story": "Oristano wurde nach der Aufgabe des antiken Tharros im Mittelalter Hauptstadt des Judikats Arborea. An die einstige Macht erinnert der Torre di Mariano II, auch Torre di San Cristoforo genannt: ein steinernes Stadttor von 1290, das heute allein auf der Piazza Roma steht. Historische Gassen führen zur Kathedrale Santa Maria Assunta, deren Wurzeln bis zur romanischen Kirche reichen. Auf der Piazza Eleonora erinnert ein Denkmal an Eleonora d’Arborea, verbunden mit der Carta de Logu, einem bedeutenden sardischen mittelalterlichen Gesetzbuch. Sa Sartiglia belebt Reitertraditionen und historische Kostüme. Nicht weit entfernt liegen die Sinis-Lagunen, Flamingo-Feuchtgebiete, Quarzstrände und die Ruinen des phönizisch-römischen Tharros. Oristano vereint Stadtleben, Inselgeschichte und Meer.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Torre di Mariano II wurde 1290 als nördliches Stadttor der befestigten Stadt errichtet.",
    "imageAlt": "Der mittelalterliche Torre di Mariano II auf der Piazza Roma in Oristano",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_IT",
    "name": "Oristano",
    "title": "Oristano – medieval capital of Arborea, Torre Mariano II and Sa Sartiglia | Europe Explorer",
    "description": "Explore Oristano in western Sardinia: its medieval Torre Mariano II, cathedral, Sa Sartiglia tradition and the nearby lagoons and beaches of Sinis.",
    "kicker": "ORISTANO · MEDIEVAL HEART OF ARBOREA",
    "lead": "Oristano tells the story of Sardinia’s Judicate of Arborea through the streets of a relaxed historic town. A medieval tower, cathedral and living traditions open the way to the lagoons and coast of Sinis.",
    "support": "Explore Torre di Mariano II in Piazza Roma, Santa Maria Assunta Cathedral, Piazza Eleonora, the historic centre and the Tirso riverside on the map.",
    "cta": "Explore Oristano on the map",
    "storyTitle": "Arborea’s capital between medieval tower and Sinis landscapes",
    "story": "Oristano grew after ancient Tharros was abandoned and became the capital of the Judicate of Arborea in the Middle Ages. Its former power is recalled by Torre di Mariano II, also called Torre di San Cristoforo: a stone city gate built in 1290 that now stands alone in Piazza Roma. Historic streets lead to the Cathedral of Santa Maria Assunta, rooted in a Romanesque church. In Piazza Eleonora, a monument honours Eleonora d’Arborea, associated with the Carta de Logu, an influential medieval Sardinian legal code. Sa Sartiglia revives equestrian traditions and historic costumes. Nearby, Sinis offers lagoons, flamingo wetlands, quartz-sand beaches and the ruins of Phoenician-Roman Tharros. Oristano pairs a relaxed town with Sardinia’s history and paths towards the sea.",
    "factLabel": "Did you know?",
    "fact": "Torre di Mariano II was built in 1290 as the northern gate of the fortified medieval city.",
    "imageAlt": "Medieval Torre di Mariano II standing in Piazza Roma in Oristano",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_IT",
    "name": "Oristano",
    "title": "Oristano – capital medieval de Arborea, Torre Mariano II y Sa Sartiglia | Europe Explorer",
    "description": "Descubre Oristano, en el oeste de Cerdeña: la Torre Mariano II medieval, la catedral, la tradición de Sa Sartiglia y las lagunas y playas de Sinis.",
    "kicker": "ORISTANO · CORAZÓN MEDIEVAL DE ARBOREA",
    "lead": "Oristano cuenta la historia del Judicato de Arborea en las calles de una tranquila ciudad histórica. Una torre medieval, la catedral y las tradiciones vivas abren el camino hacia las lagunas y la costa de Sinis.",
    "support": "Explora en el mapa la Torre di Mariano II en la Piazza Roma, la catedral de Santa Maria Assunta, la Piazza Eleonora, el centro histórico y el río Tirso.",
    "cta": "Explorar Oristano en el mapa",
    "storyTitle": "La capital de Arborea entre una torre medieval y el paisaje de Sinis",
    "story": "Oristano creció tras el abandono de la antigua Tharros y en la Edad Media se convirtió en capital del Judicato de Arborea. Su antiguo poder lo recuerda la Torre di Mariano II, también llamada Torre di San Cristoforo: una puerta urbana de piedra construida en 1290 que hoy se alza en la Piazza Roma. Las calles históricas conducen a la catedral de Santa Maria Assunta, heredera de una iglesia románica. En la Piazza Eleonora, un monumento honra a Eleonora d’Arborea, vinculada a la Carta de Logu, un código jurídico medieval sardo. Sa Sartiglia revive tradiciones ecuestres y trajes históricos. Cerca se extiende Sinis, con lagunas, humedales de flamencos, playas de arena de cuarzo y ruinas de la Tharros fenicio-romana. Oristano combina una vida tranquila con la historia de la isla y caminos al mar.",
    "factLabel": "¿Sabías que…?",
    "fact": "La Torre di Mariano II se construyó en 1290 como puerta norte de la ciudad fortificada.",
    "imageAlt": "La medieval Torre di Mariano II en la Piazza Roma de Oristano",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_IT",
    "name": "Oristano",
    "title": "Oristano – capitale médiévale d’Arborée, Torre Mariano II et Sa Sartiglia | Europe Explorer",
    "description": "Découvrez Oristano, dans l’ouest de la Sardaigne : la Torre Mariano II médiévale, la cathédrale, la tradition de Sa Sartiglia et les lagunes et plages du Sinis.",
    "kicker": "ORISTANO · CŒUR MÉDIÉVAL D’ARBORÉE",
    "lead": "Oristano raconte l’histoire du Judicat d’Arborée dans les rues d’une ville historique paisible. Une tour médiévale, la cathédrale et des traditions vivantes ouvrent la route vers les lagunes et la côte du Sinis.",
    "support": "Explorez sur la carte la Torre di Mariano II sur la Piazza Roma, la cathédrale Santa Maria Assunta, la Piazza Eleonora, le centre historique et les rives du Tirso.",
    "cta": "Explorer Oristano sur la carte",
    "storyTitle": "La capitale d’Arborée entre tour médiévale et paysages du Sinis",
    "story": "Oristano s’est développée après l’abandon de l’ancienne Tharros et devint au Moyen Âge la capitale du Judicat d’Arborée. Son ancienne puissance est évoquée par la Torre di Mariano II, aussi appelée Torre di San Cristoforo : une porte fortifiée en pierre édifiée en 1290, aujourd’hui isolée sur la Piazza Roma. Les rues historiques mènent à la cathédrale Santa Maria Assunta, héritière d’une église romane. Sur la Piazza Eleonora, un monument honore Eleonora d’Arborea, associée à la Carta de Logu, un code juridique médiéval sarde. Sa Sartiglia fait revivre traditions équestres et costumes. Tout près, le Sinis offre lagunes, zones humides fréquentées par les flamants, plages de quartz et ruines de Tharros, cité phénico-romaine. Oristano allie ville paisible, histoire sarde et accès à la mer.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La Torre di Mariano II fut construite en 1290 comme porte nord de la ville fortifiée.",
    "imageAlt": "La Torre di Mariano II médiévale sur la Piazza Roma à Oristano",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "name": "Oristano",
    "title": "Oristano – capitale medievale d’Arborea, Torre Mariano II e Sa Sartiglia | Europe Explorer",
    "description": "Scopri Oristano nella Sardegna occidentale: la medievale Torre Mariano II, la cattedrale, la tradizione della Sartiglia e le lagune e spiagge del Sinis.",
    "kicker": "ORISTANO · CUORE MEDIEVALE D’ARBOREA",
    "lead": "Oristano racconta la storia del Giudicato d’Arborea nelle vie di una tranquilla città storica. Una torre medievale, la cattedrale e tradizioni vive aprono la strada alle lagune e alla costa del Sinis.",
    "support": "Esplora sulla mappa la Torre di Mariano II in piazza Roma, la cattedrale di Santa Maria Assunta, piazza Eleonora, il centro storico e le rive del Tirso.",
    "cta": "Esplora Oristano sulla mappa",
    "storyTitle": "La capitale d’Arborea tra torre medievale e paesaggi del Sinis",
    "story": "Oristano nacque dopo l’abbandono dell’antica Tharros e nel Medioevo divenne capitale del Giudicato d’Arborea. Il suo passato potere è ricordato dalla Torre di Mariano II, detta anche Torre di San Cristoforo: una porta urbana in pietra del 1290, oggi isolata in piazza Roma. Le vie storiche conducono alla cattedrale di Santa Maria Assunta, erede di una chiesa romanica. In piazza Eleonora un monumento celebra Eleonora d’Arborea, legata alla Carta de Logu, importante codice giuridico medievale sardo. La Sartiglia rinnova tradizioni equestri e costumi storici. Poco fuori città il Sinis offre lagune, zone umide frequentate dai fenicotteri, spiagge di quarzo e rovine della Tharros fenicio-romana. Oristano unisce una città tranquilla alla storia sarda e a percorsi verso il mare.",
    "factLabel": "Lo sapevi?",
    "fact": "La Torre di Mariano II fu costruita nel 1290 come porta settentrionale della città fortificata.",
    "imageAlt": "La medievale Torre di Mariano II in piazza Roma a Oristano",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_IT",
    "name": "Oristano",
    "title": "Oristano – middeleeuwse hoofdstad van Arborea, Torre Mariano II en Sa Sartiglia | Europe Explorer",
    "description": "Ontdek Oristano in westelijk Sardinië: de middeleeuwse Torre Mariano II, de kathedraal, Sa Sartiglia en de nabijgelegen lagunes en stranden van Sinis.",
    "kicker": "ORISTANO · MIDDELEEUWS HART VAN ARBOREA",
    "lead": "Oristano vertelt het verhaal van het Sardijnse Judicaat Arborea in de straten van een rustige historische stad. Een middeleeuwse toren, kathedraal en levende tradities wijzen de weg naar de lagunes en kust van Sinis.",
    "support": "Bekijk op de kaart de Torre di Mariano II op Piazza Roma, de kathedraal Santa Maria Assunta, Piazza Eleonora, het historische centrum en de rivier Tirso.",
    "cta": "Ontdek Oristano op de kaart",
    "storyTitle": "Arborea’s hoofdstad tussen middeleeuwse toren en Sinis-landschap",
    "story": "Oristano groeide na het verlaten van het oude Tharros en werd in de middeleeuwen hoofdstad van het Judicaat Arborea. De vroegere macht herinnert de Torre di Mariano II, ook Torre di San Cristoforo genoemd: een stenen stadspoort uit 1290 die nu vrijstaand op Piazza Roma staat. Historische straatjes leiden naar de kathedraal Santa Maria Assunta, met wortels in een romaanse kerk. Op Piazza Eleonora eert een monument Eleonora d’Arborea, verbonden met de Carta de Logu, een middeleeuwse Sardijnse wetstekst. Sa Sartiglia brengt ruitertradities en historische kostuums tot leven. Vlakbij ligt Sinis met lagunes, wetlands waar flamingo’s verblijven, kwartszandstranden en ruïnes van het Fenicisch-Romeinse Tharros. Oristano combineert een rustige stad met Sardijnse geschiedenis en zee-uitstapjes.",
    "factLabel": "Wist je dat?",
    "fact": "De Torre di Mariano II werd in 1290 gebouwd als noordelijke poort van de versterkte middeleeuwse stad.",
    "imageAlt": "De middeleeuwse Torre di Mariano II op Piazza Roma in Oristano",
    "back": "Terug naar Europe Explorer"
  }
}

function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'IT',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){const lang=LOCALES.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null;if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=T[lang],canonical=SITE+'/'+lang+SLUG,alternates=LOCALES.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('\\n'),languageLinks=LOCALES.map(c=>'<a href="/'+c+SLUG+'" hreflang="'+c+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('');const jsonLd=[{'@context':'https://schema.org','@type':'City',name:t.name,alternateName:[t.name+', Sardinia',t.name+', Italy'],containedInPlace:{'@type':'AdministrativeArea',name:'Sardegna'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/italy'},{'@type':'ListItem',position:2,name:lang==='cs'?'Sardinie':lang==='de'?'Sardinien':lang==='en'?'Sardinia':lang==='es'?'Cerdeña':lang==='fr'?'Sardaigne':lang==='it'?'Sardegna':'Sardinië',item:SITE+'/'+lang+'/places/italy/sardegna'},{'@type':'ListItem',position:3,name:t.name,item:canonical}]}];const relatedHtml=await destinationDiscoveryHtml(lang,ID);const breadcrumb='<nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/italy">'+escapeHtml(COUNTRY[lang])+'</a> / <a href="/'+lang+'/places/italy/sardegna">'+escapeHtml(lang==='cs'?'Sardinie':lang==='de'?'Sardinien':lang==='en'?'Sardinia':lang==='es'?'Cerdeña':lang==='fr'?'Sardaigne':lang==='it'?'Sardegna':'Sardinië')+'</a> / <span aria-current="page">'+escapeHtml(t.name)+'</span></nav>';const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.kicker{color:#9aabb7;margin:0 0 18px}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>${escapeHtml(t.name)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${relatedHtml}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
