import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/pau"
const DESTINATION_ID="fr-pau"
const CENTER={"lat":"43.294700","lon":"-0.375000","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
// Wikimedia Commons attribution verified: Wiskyfriend, CC BY-SA 4.0.
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Ch%C3%A2teau_de_Pau.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Pau.jpg","author":"Wiskyfriend","license":"CC BY-SA 3.0 Spain","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/es/","width":2000,"height":1333}
const REGION_PATH="/places/france/nouvelle-aquitaine"
const COUNTRY_PATH="/places/france"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Pau","Pau, France","Pau, Pyrénées-Atlantiques","Pau, Nouvelle-Aquitaine","Pau, Béarn"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Nová Akvitánie",
    "country": "Francie",
    "title": "Pau – hrad Gastona Féba a rodiště krále Jindřicha IV. | Europe Explorer",
    "description": "Poznejte Pau, historické hlavní město Béarnu s hradem, kde se narodil Jindřich IV., a výhledy na Pyreneje.",
    "kicker": "Královské město pod Pyrenejemi",
    "lead": "Pau vyrostlo kolem hradu na skalním ostrohu nad řekou Gave. Jeho dějiny spojil s Béarnem Gaston Fébus a později zde přišel na svět Jindřich IV.",
    "support": "Mapa Europe Exploreru vás zavede k hradu Pau, věži Monnaie a do historického centra s výhledy na Pyreneje.",
    "cta": "Prozkoumat Pau na mapě",
    "storyTitle": "Od pevnosti Gastona Féba k rodišti Jindřicha IV.",
    "factLabel": "Věděli jste?",
    "fact": "Pau se stalo hlavním městem Béarnu v roce 1464. Na hradě se 13. prosince 1553 narodil budoucí francouzský král Jindřich IV.",
    "imageAlt": "Hrad Pau, historická pevnost nad údolím řeky Gave",
    "back": "Zpět do Nové Akvitánie",
    "story": "Pau vzniklo na skalním ostrohu nad řekou Gave, kde středověké sídlo chránilo přechod přes údolí. Původní obranné opevnění se postupně proměnilo v hrad, který ve 14. století zásadně přestavěl Gaston Fébus, vikomt Béarnu a hrabě z Foix. Nechal zesílit pevnost a vybudovat mohutný cihlový donjon, jenž dodnes nese jeho jméno; k hradu patří také věž Monnaie. Význam města vzrostl v 15. století: roku 1464 se Pau stalo hlavním městem Béarnu a sídlem jeho vládců. Později zde sídlil rod Albretů, králové Navarry, a 13. prosince 1553 se na hradě narodil Jindřich IV., budoucí král Francie. Renesanční úpravy za Jindřicha d'Albreta a Markéty Navarrské otevřely hrad směrem k horám a proměnily jej v reprezentativní rezidenci. Po období úpadku následovaly v 19. století rozsáhlé obnovy. Dnes hrad funguje jako národní muzeum a jeho poloha nad Gave nabízí jedny z nejpůsobivějších výhledů na Pyreneje."
  },
  "de": {
    "locale": "de_DE",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankreich",
    "title": "Pau – die Burg von Gaston Fébus und der Geburtsort Heinrichs IV. | Europe Explorer",
    "description": "Entdecken Sie Pau, die historische Hauptstadt des Béarn mit dem Schloss, in dem Heinrich IV. geboren wurde, und Blicken auf die Pyrenäen.",
    "kicker": "Königliche Stadt am Fuß der Pyrenäen",
    "lead": "Pau entstand auf einem Felsvorsprung über dem Gave. Gaston Fébus prägte die Burg und später wurde hier Heinrich IV. geboren.",
    "support": "Die Europe-Explorer-Karte führt zum Schloss Pau, zum Tour de la Monnaie und in die Altstadt mit Blick auf die Pyrenäen.",
    "cta": "Pau auf der Karte entdecken",
    "storyTitle": "Von der Festung des Gaston Fébus zum Geburtsort Heinrichs IV.",
    "factLabel": "Schon gewusst?",
    "fact": "1464 wurde Pau Hauptstadt des Béarn. Am 13. Dezember 1553 kam im Schloss der spätere französische König Heinrich IV. zur Welt.",
    "imageAlt": "Das Schloss von Pau, eine historische Festung über dem Tal des Gave",
    "back": "Zurück nach Nouvelle-Aquitaine",
    "story": "Pau entwickelte sich auf einem Felsvorsprung über dem Fluss Gave, wo eine mittelalterliche Siedlung den Übergang durch das Tal kontrollierte. Aus der frühen Befestigung entstand eine Burg, die Gaston Fébus, Vizegraf des Béarn und Graf von Foix, im 14. Jahrhundert grundlegend verstärkte und umgestaltete. Er ließ den mächtigen Ziegel-Donjon errichten, der bis heute seinen Namen trägt; zum Ensemble gehört auch der Tour de la Monnaie. Im 15. Jahrhundert gewann die Stadt an Bedeutung: 1464 wurde Pau Hauptstadt des Béarn und Residenz seiner Herrscher. Später hielten sich hier die Albret-Dynastie und die Könige von Navarra auf. Am 13. Dezember 1553 wurde im Schloss Heinrich IV. geboren, der spätere König von Frankreich. Unter Henri d’Albret und Margarete von Navarra erhielt die Anlage Renaissanceformen und wurde mit Blickachsen zu den Bergen zu einer repräsentativen Residenz. Nach einer Phase des Niedergangs folgten im 19. Jahrhundert umfangreiche Restaurierungen. Heute beherbergt das Schloss ein Nationalmuseum und bietet über dem Gave eindrucksvolle Ausblicke auf die Pyrenäen."
  },
  "en": {
    "locale": "en_GB",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Pau – Gaston Fébus’s castle and the birthplace of Henry IV | Europe Explorer",
    "description": "Discover Pau, the historic capital of Béarn, with the castle where Henry IV was born and sweeping views towards the Pyrenees.",
    "kicker": "A royal city beneath the Pyrenees",
    "lead": "Pau grew around a castle on a rocky spur above the Gave. Gaston Fébus shaped its fortress, and centuries later Henry IV was born here.",
    "support": "The Europe Explorer map leads to Pau Castle, the Tour de la Monnaie and the historic centre overlooking the Pyrenees.",
    "cta": "Explore Pau on the map",
    "storyTitle": "From Gaston Fébus’s stronghold to the birthplace of Henry IV",
    "factLabel": "Did you know?",
    "fact": "Pau became the capital of Béarn in 1464. The future King Henry IV was born in the castle on 13 December 1553.",
    "imageAlt": "Pau Castle, the historic fortress above the Gave valley",
    "back": "Back to Nouvelle-Aquitaine",
    "story": "Pau developed on a rocky spur above the Gave, where a medieval settlement guarded a crossing through the valley. Its early defensive works evolved into a castle that Gaston Fébus, Viscount of Béarn and Count of Foix, transformed in the fourteenth century. He strengthened the fortress and built the imposing brick keep that still bears his name; the Tour de la Monnaie is another surviving part of the complex. The town’s fortunes rose in the fifteenth century. In 1464 Pau became the capital of Béarn and the residence of its rulers. The Albret dynasty and the Kings of Navarre later made the castle their home, and on 13 December 1553 Henry IV, the future king of France, was born here. Renaissance changes under Henri d’Albret and Marguerite of Navarre opened the residence towards the mountains and gave it a more courtly character. After a quieter period, major restorations reshaped the castle in the nineteenth century. Today it houses a national museum and stands above the Gave with memorable views towards the Pyrenees."
  },
  "es": {
    "locale": "es_ES",
    "region": "Nueva Aquitania",
    "country": "Francia",
    "title": "Pau – el castillo de Gaston Fébus y la cuna de Enrique IV | Europe Explorer",
    "description": "Descubre Pau, antigua capital del Bearne, con el castillo donde nació Enrique IV y vistas hacia los Pirineos.",
    "kicker": "Una ciudad real a los pies de los Pirineos",
    "lead": "Pau creció alrededor de un castillo situado sobre un espolón rocoso junto al Gave. Gaston Fébus reforzó la fortaleza y siglos después nació aquí Enrique IV.",
    "support": "El mapa de Europe Explorer te lleva al castillo de Pau, a la torre de la Monnaie y al centro histórico con vistas a los Pirineos.",
    "cta": "Explorar Pau en el mapa",
    "storyTitle": "De la fortaleza de Gaston Fébus al nacimiento de Enrique IV",
    "factLabel": "¿Sabías que…?",
    "fact": "Pau se convirtió en capital del Bearne en 1464. El futuro rey Enrique IV nació en el castillo el 13 de diciembre de 1553.",
    "imageAlt": "Castillo de Pau, fortaleza histórica sobre el valle del Gave",
    "back": "Volver a Nueva Aquitania",
    "story": "Pau se desarrolló sobre un espolón rocoso que domina el río Gave, donde un asentamiento medieval controlaba el paso por el valle. La primera fortificación evolucionó hasta convertirse en un castillo que Gaston Fébus, vizconde de Bearne y conde de Foix, transformó profundamente en el siglo XIV. Reforzó la defensa y levantó la poderosa torre del homenaje de ladrillo que todavía lleva su nombre; el conjunto conserva también la torre de la Monnaie. La ciudad adquirió mayor importancia en el siglo XV: en 1464 Pau pasó a ser la capital del Bearne y residencia de sus gobernantes. Más tarde el castillo acogió a la dinastía de Albret y a los reyes de Navarra. El 13 de diciembre de 1553 nació allí Enrique IV, futuro rey de Francia. Las reformas renacentistas impulsadas por Enrique de Albret y Margarita de Navarra abrieron la residencia hacia las montañas y le dieron un carácter cortesano. Tras un periodo de menor actividad, el siglo XIX trajo grandes restauraciones. Hoy el castillo alberga un museo nacional y domina el valle con amplias vistas hacia los Pirineos."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Pau – le château de Gaston Fébus et le berceau d’Henri IV | Europe Explorer",
    "description": "Découvrez Pau, ancienne capitale du Béarn, avec le château où naquit Henri IV et ses vues sur les Pyrénées.",
    "kicker": "Une ville royale au pied des Pyrénées",
    "lead": "Pau s’est développée autour d’un château installé sur un éperon rocheux au-dessus du Gave. Gaston Fébus a marqué la forteresse et Henri IV y est né.",
    "support": "La carte Europe Explorer vous conduit au château de Pau, à la tour de la Monnaie et au centre historique tourné vers les Pyrénées.",
    "cta": "Explorer Pau sur la carte",
    "storyTitle": "De la forteresse de Gaston Fébus au berceau d’Henri IV",
    "factLabel": "Le saviez-vous ?",
    "fact": "Pau devient capitale du Béarn en 1464. Le futur roi Henri IV naît au château le 13 décembre 1553.",
    "imageAlt": "Le château de Pau, forteresse historique au-dessus de la vallée du Gave",
    "back": "Retour en Nouvelle-Aquitaine",
    "story": "Pau s’est développée sur un éperon rocheux dominant le Gave, où un bourg médiéval contrôlait un passage dans la vallée. La première fortification devient un château que Gaston Fébus, vicomte souverain de Béarn et comte de Foix, transforme profondément au XIVe siècle. Il renforce la place et fait construire le puissant donjon de brique qui porte encore son nom ; la tour de la Monnaie appartient également à cet ensemble. L’essor de la ville s’affirme au XVe siècle : en 1464, Pau devient capitale du Béarn et résidence des souverains. Le château accueille ensuite la maison d’Albret et les rois de Navarre. Le 13 décembre 1553, Henri IV, futur roi de France, y voit le jour. Les aménagements de la Renaissance sous Henri d’Albret et Marguerite de Navarre ouvrent la résidence vers les montagnes et lui donnent une allure de palais. Après une période de moindre activité, le XIXe siècle apporte d’importantes restaurations. Aujourd’hui musée national, le château domine le Gave et offre de beaux panoramas sur les Pyrénées."
  },
  "it": {
    "locale": "it_IT",
    "region": "Nuova Aquitania",
    "country": "Francia",
    "title": "Pau – il castello di Gaston Fébus e la città natale di Enrico IV | Europe Explorer",
    "description": "Scopri Pau, storica capitale del Béarn, con il castello dove nacque Enrico IV e le vedute sui Pirenei.",
    "kicker": "Una città reale ai piedi dei Pirenei",
    "lead": "Pau si sviluppò intorno a un castello su uno sperone roccioso sopra il Gave. Gaston Fébus ne rafforzò la fortezza e qui nacque Enrico IV.",
    "support": "La mappa di Europe Explorer conduce al castello di Pau, alla torre della Monnaie e al centro storico affacciato sui Pirenei.",
    "cta": "Esplora Pau sulla mappa",
    "storyTitle": "Dalla fortezza di Gaston Fébus alla nascita di Enrico IV",
    "factLabel": "Lo sapevi?",
    "fact": "Pau divenne capitale del Béarn nel 1464. Il futuro re Enrico IV nacque nel castello il 13 dicembre 1553.",
    "imageAlt": "Il castello di Pau, fortezza storica sopra la valle del Gave",
    "back": "Torna in Nuova Aquitania",
    "story": "Pau si sviluppò su uno sperone roccioso sopra il fiume Gave, dove un insediamento medievale controllava un passaggio nella valle. La prima fortificazione divenne un castello che Gaston Fébus, visconte sovrano del Béarn e conte di Foix, trasformò profondamente nel XIV secolo. Rafforzò le difese e fece costruire il grande donjon in mattoni che porta ancora il suo nome; anche la torre della Monnaie appartiene al complesso storico. Nel XV secolo la città acquistò importanza: nel 1464 Pau divenne capitale del Béarn e residenza dei suoi sovrani. In seguito il castello ospitò la dinastia degli Albret e i re di Navarra. Il 13 dicembre 1553 vi nacque Enrico IV, futuro re di Francia. Gli interventi rinascimentali di Henri d’Albret e Margherita di Navarra aprirono la residenza verso le montagne e ne accentuarono il carattere di palazzo. Dopo un periodo di minore splendore, nel XIX secolo iniziarono importanti restauri. Oggi il castello ospita un museo nazionale e domina la valle del Gave con splendide vedute sui Pirenei."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankrijk",
    "title": "Pau – het kasteel van Gaston Fébus en de geboorteplaats van Hendrik IV | Europe Explorer",
    "description": "Ontdek Pau, de historische hoofdstad van Béarn, met het kasteel waar Hendrik IV werd geboren en uitzicht op de Pyreneeën.",
    "kicker": "Een koninklijke stad aan de voet van de Pyreneeën",
    "lead": "Pau groeide rond een kasteel op een rots boven de Gave. Gaston Fébus versterkte de vesting en eeuwen later werd Hendrik IV hier geboren.",
    "support": "De kaart van Europe Explorer leidt naar het kasteel van Pau, de Tour de la Monnaie en het historische centrum met uitzicht op de Pyreneeën.",
    "cta": "Ontdek Pau op de kaart",
    "storyTitle": "Van het bolwerk van Gaston Fébus tot de geboorteplaats van Hendrik IV",
    "factLabel": "Wist je dat?",
    "fact": "Pau werd in 1464 de hoofdstad van Béarn. De latere Franse koning Hendrik IV werd op 13 december 1553 in het kasteel geboren.",
    "imageAlt": "Het kasteel van Pau, de historische vesting boven het dal van de Gave",
    "back": "Terug naar Nouvelle-Aquitaine",
    "story": "Pau ontwikkelde zich op een rotsachtige uitloper boven de rivier de Gave, waar een middeleeuwse nederzetting een doorgang door het dal bewaakte. De eerste versterking groeide uit tot een kasteel dat Gaston Fébus, burggraaf van Béarn en graaf van Foix, in de veertiende eeuw ingrijpend verbouwde. Hij versterkte de vesting en liet de imposante bakstenen donjon bouwen die nog steeds zijn naam draagt; ook de Tour de la Monnaie maakt deel uit van het complex. In de vijftiende eeuw nam de betekenis van de stad toe: in 1464 werd Pau de hoofdstad van Béarn en de residentie van zijn vorsten. Later verbleven de familie Albret en de koningen van Navarra in het kasteel. Op 13 december 1553 werd hier Hendrik IV geboren, de latere koning van Frankrijk. Renaissanceverbouwingen onder Henri d’Albret en Margaretha van Navarra richtten de residentie op de bergen en gaven haar een vorstelijk karakter. Na een rustigere periode volgden in de negentiende eeuw grote restauraties. Tegenwoordig huisvest het kasteel een nationaal museum en kijkt het uit over de Gave en de Pyreneeën."
  }
}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){
  const lang=SUPPORTED.includes(params.lang)?params.lang:'en'
  const t=T[lang]
  const cityName=t.title.split(' – ')[0]
  const canonical=SITE+'/'+lang+SLUG
  const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('')
  const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('')
  const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]}
  const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">'+esc(cityName)+'</span></div></div>'
  const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
  const html=`<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}">${PHOTO?.src?`<meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}">`:``}
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}">${PHOTO?.src?`<meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${esc(t.imageAlt)}">`:``}
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head>
<body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><div class="hero-action"><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
${PHOTO?`<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure>`:``}</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>
<section class="explore">${discovery}</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}

export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
