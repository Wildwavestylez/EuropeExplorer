import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/tuebingen'
const DESTINATION_ID='de-tuebingen'
const CENTER={lat:'48.5205',lon:'9.0538',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Tuebingen-neckarfront-stocherkaehne.jpg?width=1600',filePage:'https://commons.wikimedia.org/wiki/File:Tuebingen-neckarfront-stocherkaehne.jpg',author:'Dktue',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const REGION_PATH='/places/germany/baden-wuerttemberg'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Tübingen – středověké uličky, univerzitní život a Neckar | Europe Explorer",
    "description": "Objevte Tübingen: historické město na Neckaru, univerzitu založenou roku 1477, zámek Hohentübingen, Hölderlinturm a tradiční čluny Stocherkähne.",
    "kicker": "Bádensko-Württembersko · středověká krása s mladým univerzitním duchem",
    "lead": "Tübingen spojuje malebné hrázděné uličky, starobylou univerzitu a živou atmosféru studentského města. Nad řekou Neckar se zvedá ikonická historická silueta, kterou nejlépe poznáte z tradičního člunu Stocherkahn.",
    "support": "Na mapě Europe Exploreru objevte historické centrum, nábřeží Neckaru, zámek i další místa v Tübingenu.",
    "cta": "Objevit Tübingen na mapě",
    "storyTitle": "Město, kde se středověké uličky potkávají s univerzitním životem",
    "story": "Tübingen má přes devět století městské historie, ale jeho atmosféra nezůstala jen v minulosti. Strmé schody, úzké uličky a štítové domy stoupají od Neckaru k zámku Hohentübingen, jehož předchůdce je doložen už roku 1078. Renesanční areál dnes ukrývá univerzitní Muzeum Alte Kulturen s archeologickými sbírkami a předměty spojenými s uměním doby ledové. Město proměnila univerzita Eberharda Karla, založená roku 1477: její budovy jsou rozptýlené mezi historickými ulicemi a dodávají Tübingenu mladý, mezinárodní rytmus. Na břehu Neckaru stojí Hölderlinturm, kde básník Friedrich Hölderlin strávil poslední desetiletí života. Odtud vyplouvají Stocherkähne, které nabízejí pohled na barevnou Neckarfront, věž kostela i zámek. Tübingen je místem, kde se historie přirozeně potkává s každodenním životem.",
    "factLabel": "Věděli jste?",
    "fact": "Univerzita Eberharda Karla v Tübingenu byla založena roku 1477 a patří k nejstarším univerzitám v Německu.",
    "imageAlt": "Historická Neckarfront v Tübingenu a tradiční čluny Stocherkähne",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Tübingen – mittelalterliche Gassen, Universitätsleben und Neckar | Europe Explorer",
    "description": "Entdecke Tübingen: die historische Neckarstadt, die 1477 gegründete Universität, Schloss Hohentübingen, den Hölderlinturm und die traditionellen Stocherkähne.",
    "kicker": "Baden-Württemberg · mittelalterlicher Charme und junges Universitätsleben",
    "lead": "Tübingen verbindet verwinkelte Altstadtgassen, eine traditionsreiche Universität und die lebendige Atmosphäre einer Studentenstadt. Über dem Neckar erhebt sich eine unverwechselbare Silhouette, die sich besonders schön vom Stocherkahn aus erleben lässt.",
    "support": "Entdecke Altstadt, Neckarufer, Schloss und weitere Orte in Tübingen auf der Europe-Explorer-Karte.",
    "cta": "Tübingen auf der Karte entdecken",
    "storyTitle": "Wo mittelalterliche Gassen auf das Leben einer Universitätsstadt treffen",
    "story": "Tübingen blickt auf mehr als neun Jahrhunderte Stadtgeschichte zurück, doch seine Atmosphäre lebt nicht nur von der Vergangenheit. Steile Treppen, enge Gassen und giebelständige Häuser führen vom Neckar hinauf zum Schloss Hohentübingen, dessen Vorgänger bereits 1078 erwähnt wurde. Die Renaissanceanlage beherbergt heute das Universitätsmuseum Alte Kulturen mit archäologischen Sammlungen zur Eiszeitkunst. Die 1477 gegründete Eberhard-Karls-Universität prägt das Stadtbild: Ihre Gebäude liegen verstreut in der Altstadt und prägen das junge Stadtleben. Am Neckarufer steht der Hölderlinturm, in dem der Dichter seine letzten Lebensjahrzehnte verbrachte. Von hier gleiten Stocherkähne über den Fluss mit Blick auf Neckarfront, Kirchturm und Schloss. Hier bleiben Geschichte und Alltag eng verwoben.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Eberhard-Karls-Universität Tübingen wurde 1477 gegründet und zählt zu den ältesten Universitäten Deutschlands.",
    "imageAlt": "Historische Neckarfront in Tübingen mit traditionellen Stocherkähnen",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_US",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Tübingen – medieval lanes, university life and the Neckar | Europe Explorer",
    "description": "Explore Tübingen, the historic Neckar town with its 1477 university, Hohentübingen Castle, Hölderlin Tower and traditional Stocherkahn punts.",
    "kicker": "Baden-Württemberg · medieval charm with a youthful university spirit",
    "lead": "Tübingen brings together winding old-town lanes, a historic university and the lively energy of a student city. Above the Neckar, its distinctive skyline is best admired from a traditional Stocherkahn boat.",
    "support": "Explore the old town, Neckar riverfront, castle and other places in Tübingen on the Europe Explorer map.",
    "cta": "Explore Tübingen on the map",
    "storyTitle": "A town where medieval streets meet university life",
    "story": "Tübingen has more than nine centuries of urban history, yet its atmosphere never feels trapped in the past. Steep steps, narrow lanes and gabled houses climb from the Neckar towards Hohentübingen Castle, first recorded in 1078. The Renaissance complex houses the University Museum Alte Kulturen, with archaeological collections on Ice Age art. Founded in 1477, the Eberhard Karls University also shapes the town: its buildings are scattered through the historic streets, adding youthful energy. Beside the river stands Hölderlin Tower, where the poet spent the final decades of his life. From here, traditional wooden Stocherkahn punts glide along the Neckar, showing the riverfront, church tower and castle. Tübingen is a place where history remains woven into everyday life.",
    "factLabel": "Did you know?",
    "fact": "Founded in 1477, the University of Tübingen is one of Germany’s oldest universities.",
    "imageAlt": "Tübingen’s historic Neckarfront and traditional Stocherkahn punts",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Württemberg",
    "country": "Alemania",
    "title": "Tübingen – callejuelas medievales, vida universitaria y el Neckar | Europe Explorer",
    "description": "Descubre Tübingen, la histórica ciudad del Neckar con su universidad de 1477, el castillo Hohentübingen, la torre de Hölderlin y los tradicionales Stocherkähne.",
    "kicker": "Baden-Württemberg · encanto medieval y espíritu universitario joven",
    "lead": "Tübingen reúne callejuelas históricas, una universidad centenaria y el ambiente animado de una ciudad estudiantil. Sobre el Neckar se alza una silueta inconfundible que se disfruta especialmente desde una barca tradicional Stocherkahn.",
    "support": "Explora el casco antiguo, la ribera del Neckar, el castillo y otros lugares de Tübingen en el mapa de Europe Explorer.",
    "cta": "Descubrir Tübingen en el mapa",
    "storyTitle": "Una ciudad donde las calles medievales conviven con la vida universitaria",
    "story": "Tübingen cuenta con más de nueve siglos de historia, pero su ambiente no vive anclado en el pasado. Escaleras empinadas, callejones estrechos y casas con frontones ascienden desde el Neckar hasta el castillo Hohentübingen, documentado desde 1078. El conjunto renacentista alberga el museo universitario Alte Kulturen, con colecciones arqueológicas sobre el arte de la Edad de Hielo. La Universidad Eberhard Karls, fundada en 1477, también define la ciudad: sus edificios se distribuyen por el centro histórico y aportan energía juvenil. Junto al río se encuentra la torre de Hölderlin, donde el poeta pasó las últimas décadas de su vida. Desde allí, los Stocherkähne recorren el Neckar y muestran la fachada fluvial y el castillo. Tübingen integra la historia en su vida cotidiana.",
    "factLabel": "¿Sabías que…?",
    "fact": "Fundada en 1477, la Universidad de Tübingen es una de las más antiguas de Alemania.",
    "imageAlt": "La histórica Neckarfront de Tübingen y sus tradicionales Stocherkähne",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Tübingen – ruelles médiévales, vie universitaire et Neckar | Europe Explorer",
    "description": "Découvrez Tübingen, ville historique du Neckar avec son université fondée en 1477, le château Hohentübingen, la tour Hölderlin et ses barques traditionnelles.",
    "kicker": "Bade-Wurtemberg · charme médiéval et esprit universitaire",
    "lead": "Tübingen associe ruelles anciennes, université historique et ambiance animée de ville étudiante. Au-dessus du Neckar se dessine une silhouette singulière, que l’on admire particulièrement depuis un Stocherkahn traditionnel.",
    "support": "Explorez la vieille ville, les rives du Neckar, le château et d’autres lieux de Tübingen sur la carte Europe Explorer.",
    "cta": "Découvrir Tübingen sur la carte",
    "storyTitle": "Une ville où les ruelles médiévales rencontrent la vie universitaire",
    "story": "Tübingen possède plus de neuf siècles d’histoire, mais son atmosphère ne se limite pas au passé. Escaliers abrupts, ruelles étroites et maisons à pignons montent depuis le Neckar jusqu’au château Hohentübingen, mentionné dès 1078. L’ensemble Renaissance abrite le musée universitaire Alte Kulturen, avec des collections archéologiques sur l’art glaciaire. Fondée en 1477, l’université Eberhard Karls façonne la ville : ses bâtiments se répartissent dans les rues anciennes et apportent une énergie jeune. Au bord du fleuve se trouve la tour Hölderlin, où le poète passa les dernières décennies de sa vie. De là, les Stocherkähne glissent sur le Neckar et révèlent la façade colorée et le château. À Tübingen, l’histoire reste mêlée à la vie quotidienne.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Fondée en 1477, l’université de Tübingen est l’une des plus anciennes d’Allemagne.",
    "imageAlt": "La Neckarfront historique de Tübingen et ses Stocherkähne traditionnels",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Tubinga – vicoli medievali, vita universitaria e Neckar | Europe Explorer",
    "description": "Scopri Tubinga, città storica sul Neckar con l’università del 1477, il castello Hohentübingen, la torre di Hölderlin e i tradizionali Stocherkähne.",
    "kicker": "Baden-Württemberg · fascino medievale e spirito universitario",
    "lead": "Tubinga unisce vicoli suggestivi, un’università storica e l’energia vivace di una città studentesca. Sopra il Neckar si staglia un profilo inconfondibile, da ammirare soprattutto a bordo dei tradizionali Stocherkahn.",
    "support": "Esplora il centro storico, le rive del Neckar, il castello e altri luoghi di Tubinga sulla mappa Europe Explorer.",
    "cta": "Scopri Tubinga sulla mappa",
    "storyTitle": "Una città dove i vicoli medievali incontrano la vita universitaria",
    "story": "Tubinga vanta oltre nove secoli di storia, ma la sua atmosfera non è prigioniera del passato. Scale ripide, vicoli stretti e case dai frontoni salgono dal Neckar fino al castello Hohentübingen, documentato già nel 1078. Il complesso rinascimentale ospita il museo universitario Alte Kulturen, con collezioni archeologiche sull’arte glaciale. L’Università Eberhard Karls, fondata nel 1477, caratterizza la città: gli edifici si distribuiscono nel centro storico e le danno un ritmo giovane. Sulla riva sorge la torre di Hölderlin, dove il poeta trascorse gli ultimi decenni della sua vita. Da qui gli Stocherkähne scivolano sul Neckar e mostrano la facciata colorata e il castello. Tubinga intreccia storia e vita quotidiana.",
    "factLabel": "Lo sapevi?",
    "fact": "Fondata nel 1477, l’Università di Tubinga è una delle più antiche della Germania.",
    "imageAlt": "La storica Neckarfront di Tubinga e i tradizionali Stocherkähne",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Tübingen – middeleeuwse straatjes, universiteitsleven en de Neckar | Europe Explorer",
    "description": "Ontdek Tübingen, de historische Neckarstad met haar universiteit uit 1477, kasteel Hohentübingen, de Hölderlinturm en traditionele Stocherkähne.",
    "kicker": "Baden-Württemberg · middeleeuwse charme en jonge universiteitsenergie",
    "lead": "Tübingen combineert kronkelende straatjes, een historische universiteit en de levendige sfeer van een studentenstad. Boven de Neckar verrijst een herkenbare skyline, die je het best bewondert vanaf een traditionele Stocherkahn.",
    "support": "Ontdek de oude binnenstad, de Neckaroever, het kasteel en andere plekken in Tübingen op de Europe Explorer-kaart.",
    "cta": "Tübingen op de kaart ontdekken",
    "storyTitle": "Een stad waar middeleeuwse straatjes en universiteitsleven samenkomen",
    "story": "Tübingen heeft meer dan negen eeuwen stadsgeschiedenis, maar de sfeer leeft niet alleen in het verleden. Steile trappen, smalle steegjes en huizen met puntgevels lopen vanaf de Neckar omhoog naar kasteel Hohentübingen, dat al in 1078 werd vermeld. Het renaissancecomplex huisvest het universiteitsmuseum Alte Kulturen, met archeologische collecties over ijstijdkunst. De in 1477 gestichte Eberhard Karls-universiteit bepaalt het stadsleven: haar gebouwen liggen verspreid door de historische straten en geven de stad jonge energie. Aan de rivier staat de Hölderlinturm, waar dichter Hölderlin de laatste decennia van zijn leven doorbracht. Vanaf hier glijden Stocherkähne over de Neckar en tonen ze de kleurrijke rivierfront en het kasteel. In Tübingen blijft geschiedenis verweven met het dagelijkse leven.",
    "factLabel": "Wist je dat?",
    "fact": "De universiteit van Tübingen werd in 1477 opgericht en behoort tot de oudste universiteiten van Duitsland.",
    "imageAlt": "De historische Neckarfront van Tübingen met traditionele Stocherkähne",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params?.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Tübingen','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Baden-Württemberg, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Tübingen','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Tübingen</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:36px}.hero h1{letter-spacing:-1.7px}.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.story{padding-top:42px}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}
</style></head><body><main class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✦</span><span>EUROPE EXPLORER<span class="brand-light">/ PLACES</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${esc(t.kicker)}</p><h1>Stuttgart</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.imageAlt)}" width="1600" height="1200" fetchpriority="high"><figcaption class="photo-credit">Foto: <a href="${PHOTO.filePage}" rel="noopener noreferrer">Wikimedia Commons</a> · ${esc(PHOTO.author)} · <a href="${PHOTO.licenseUrl}" rel="noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></section>${discovery}<footer class="foot"><span>EUROPE EXPLORER · DESTINATION GUIDE</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)}</a></footer></main></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=3600'}})}const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Tübingen – středověké uličky, univerzitní život a Neckar | Europe Explorer",
    "description": "Objevte Tübingen: historické město na Neckaru, univerzitu založenou roku 1477, zámek Hohentübingen, Hölderlinturm a tradiční čluny Stocherkähne.",
    "kicker": "Bádensko-Württembersko · středověká krása s mladým univerzitním duchem",
    "lead": "Tübingen spojuje malebné hrázděné uličky, starobylou univerzitu a živou atmosféru studentského města. Nad řekou Neckar se zvedá ikonická historická silueta, kterou nejlépe poznáte z tradičního člunu Stocherkahn.",
    "support": "Na mapě Europe Exploreru objevte historické centrum, nábřeží Neckaru, zámek i další místa v Tübingenu.",
    "cta": "Objevit Tübingen na mapě",
    "storyTitle": "Město, kde se středověké uličky potkávají s univerzitním životem",
    "story": "Tübingen má přes devět století městské historie, ale jeho atmosféra nezůstala jen v minulosti. Strmé schody, úzké uličky a štítové domy stoupají od Neckaru k zámku Hohentübingen, jehož předchůdce je doložen už roku 1078. Renesanční areál dnes ukrývá univerzitní Muzeum Alte Kulturen s archeologickými sbírkami a předměty spojenými s uměním doby ledové. Město proměnila univerzita Eberharda Karla, založená roku 1477: její budovy jsou rozptýlené mezi historickými ulicemi a dodávají Tübingenu mladý, mezinárodní rytmus. Na břehu Neckaru stojí Hölderlinturm, kde básník Friedrich Hölderlin strávil poslední desetiletí života. Odtud vyplouvají Stocherkähne, které nabízejí pohled na barevnou Neckarfront, věž kostela i zámek. Tübingen je místem, kde se historie přirozeně potkává s každodenním životem.",
    "factLabel": "Věděli jste?",
    "fact": "Univerzita Eberharda Karla v Tübingenu byla založena roku 1477 a patří k nejstarším univerzitám v Německu.",
    "imageAlt": "Historická Neckarfront v Tübingenu a tradiční čluny Stocherkähne",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Tübingen – mittelalterliche Gassen, Universitätsleben und Neckar | Europe Explorer",
    "description": "Entdecke Tübingen: die historische Neckarstadt, die 1477 gegründete Universität, Schloss Hohentübingen, den Hölderlinturm und die traditionellen Stocherkähne.",
    "kicker": "Baden-Württemberg · mittelalterlicher Charme und junges Universitätsleben",
    "lead": "Tübingen verbindet verwinkelte Altstadtgassen, eine traditionsreiche Universität und die lebendige Atmosphäre einer Studentenstadt. Über dem Neckar erhebt sich eine unverwechselbare Silhouette, die sich besonders schön vom Stocherkahn aus erleben lässt.",
    "support": "Entdecke Altstadt, Neckarufer, Schloss und weitere Orte in Tübingen auf der Europe-Explorer-Karte.",
    "cta": "Tübingen auf der Karte entdecken",
    "storyTitle": "Wo mittelalterliche Gassen auf das Leben einer Universitätsstadt treffen",
    "story": "Tübingen blickt auf mehr als neun Jahrhunderte Stadtgeschichte zurück, doch seine Atmosphäre lebt nicht nur von der Vergangenheit. Steile Treppen, enge Gassen und giebelständige Häuser führen vom Neckar hinauf zum Schloss Hohentübingen, dessen Vorgänger bereits 1078 erwähnt wurde. Die Renaissanceanlage beherbergt heute das Universitätsmuseum Alte Kulturen mit archäologischen Sammlungen zur Eiszeitkunst. Die 1477 gegründete Eberhard-Karls-Universität prägt das Stadtbild: Ihre Gebäude liegen verstreut in der Altstadt und prägen das junge Stadtleben. Am Neckarufer steht der Hölderlinturm, in dem der Dichter seine letzten Lebensjahrzehnte verbrachte. Von hier gleiten Stocherkähne über den Fluss mit Blick auf Neckarfront, Kirchturm und Schloss. Hier bleiben Geschichte und Alltag eng verwoben.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Eberhard-Karls-Universität Tübingen wurde 1477 gegründet und zählt zu den ältesten Universitäten Deutschlands.",
    "imageAlt": "Historische Neckarfront in Tübingen mit traditionellen Stocherkähnen",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_US",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Tübingen – medieval lanes, university life and the Neckar | Europe Explorer",
    "description": "Explore Tübingen, the historic Neckar town with its 1477 university, Hohentübingen Castle, Hölderlin Tower and traditional Stocherkahn punts.",
    "kicker": "Baden-Württemberg · medieval charm with a youthful university spirit",
    "lead": "Tübingen brings together winding old-town lanes, a historic university and the lively energy of a student city. Above the Neckar, its distinctive skyline is best admired from a traditional Stocherkahn boat.",
    "support": "Explore the old town, Neckar riverfront, castle and other places in Tübingen on the Europe Explorer map.",
    "cta": "Explore Tübingen on the map",
    "storyTitle": "A town where medieval streets meet university life",
    "story": "Tübingen has more than nine centuries of urban history, yet its atmosphere never feels trapped in the past. Steep steps, narrow lanes and gabled houses climb from the Neckar towards Hohentübingen Castle, first recorded in 1078. The Renaissance complex houses the University Museum Alte Kulturen, with archaeological collections on Ice Age art. Founded in 1477, the Eberhard Karls University also shapes the town: its buildings are scattered through the historic streets, adding youthful energy. Beside the river stands Hölderlin Tower, where the poet spent the final decades of his life. From here, traditional wooden Stocherkahn punts glide along the Neckar, showing the riverfront, church tower and castle. Tübingen is a place where history remains woven into everyday life.",
    "factLabel": "Did you know?",
    "fact": "Founded in 1477, the University of Tübingen is one of Germany’s oldest universities.",
    "imageAlt": "Tübingen’s historic Neckarfront and traditional Stocherkahn punts",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Württemberg",
    "country": "Alemania",
    "title": "Tübingen – callejuelas medievales, vida universitaria y el Neckar | Europe Explorer",
    "description": "Descubre Tübingen, la histórica ciudad del Neckar con su universidad de 1477, el castillo Hohentübingen, la torre de Hölderlin y los tradicionales Stocherkähne.",
    "kicker": "Baden-Württemberg · encanto medieval y espíritu universitario joven",
    "lead": "Tübingen reúne callejuelas históricas, una universidad centenaria y el ambiente animado de una ciudad estudiantil. Sobre el Neckar se alza una silueta inconfundible que se disfruta especialmente desde una barca tradicional Stocherkahn.",
    "support": "Explora el casco antiguo, la ribera del Neckar, el castillo y otros lugares de Tübingen en el mapa de Europe Explorer.",
    "cta": "Descubrir Tübingen en el mapa",
    "storyTitle": "Una ciudad donde las calles medievales conviven con la vida universitaria",
    "story": "Tübingen cuenta con más de nueve siglos de historia, pero su ambiente no vive anclado en el pasado. Escaleras empinadas, callejones estrechos y casas con frontones ascienden desde el Neckar hasta el castillo Hohentübingen, documentado desde 1078. El conjunto renacentista alberga el museo universitario Alte Kulturen, con colecciones arqueológicas sobre el arte de la Edad de Hielo. La Universidad Eberhard Karls, fundada en 1477, también define la ciudad: sus edificios se distribuyen por el centro histórico y aportan energía juvenil. Junto al río se encuentra la torre de Hölderlin, donde el poeta pasó las últimas décadas de su vida. Desde allí, los Stocherkähne recorren el Neckar y muestran la fachada fluvial y el castillo. Tübingen integra la historia en su vida cotidiana.",
    "factLabel": "¿Sabías que…?",
    "fact": "Fundada en 1477, la Universidad de Tübingen es una de las más antiguas de Alemania.",
    "imageAlt": "La histórica Neckarfront de Tübingen y sus tradicionales Stocherkähne",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Tübingen – ruelles médiévales, vie universitaire et Neckar | Europe Explorer",
    "description": "Découvrez Tübingen, ville historique du Neckar avec son université fondée en 1477, le château Hohentübingen, la tour Hölderlin et ses barques traditionnelles.",
    "kicker": "Bade-Wurtemberg · charme médiéval et esprit universitaire",
    "lead": "Tübingen associe ruelles anciennes, université historique et ambiance animée de ville étudiante. Au-dessus du Neckar se dessine une silhouette singulière, que l’on admire particulièrement depuis un Stocherkahn traditionnel.",
    "support": "Explorez la vieille ville, les rives du Neckar, le château et d’autres lieux de Tübingen sur la carte Europe Explorer.",
    "cta": "Découvrir Tübingen sur la carte",
    "storyTitle": "Une ville où les ruelles médiévales rencontrent la vie universitaire",
    "story": "Tübingen possède plus de neuf siècles d’histoire, mais son atmosphère ne se limite pas au passé. Escaliers abrupts, ruelles étroites et maisons à pignons montent depuis le Neckar jusqu’au château Hohentübingen, mentionné dès 1078. L’ensemble Renaissance abrite le musée universitaire Alte Kulturen, avec des collections archéologiques sur l’art glaciaire. Fondée en 1477, l’université Eberhard Karls façonne la ville : ses bâtiments se répartissent dans les rues anciennes et apportent une énergie jeune. Au bord du fleuve se trouve la tour Hölderlin, où le poète passa les dernières décennies de sa vie. De là, les Stocherkähne glissent sur le Neckar et révèlent la façade colorée et le château. À Tübingen, l’histoire reste mêlée à la vie quotidienne.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Fondée en 1477, l’université de Tübingen est l’une des plus anciennes d’Allemagne.",
    "imageAlt": "La Neckarfront historique de Tübingen et ses Stocherkähne traditionnels",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Tubinga – vicoli medievali, vita universitaria e Neckar | Europe Explorer",
    "description": "Scopri Tubinga, città storica sul Neckar con l’università del 1477, il castello Hohentübingen, la torre di Hölderlin e i tradizionali Stocherkähne.",
    "kicker": "Baden-Württemberg · fascino medievale e spirito universitario",
    "lead": "Tubinga unisce vicoli suggestivi, un’università storica e l’energia vivace di una città studentesca. Sopra il Neckar si staglia un profilo inconfondibile, da ammirare soprattutto a bordo dei tradizionali Stocherkahn.",
    "support": "Esplora il centro storico, le rive del Neckar, il castello e altri luoghi di Tubinga sulla mappa Europe Explorer.",
    "cta": "Scopri Tubinga sulla mappa",
    "storyTitle": "Una città dove i vicoli medievali incontrano la vita universitaria",
    "story": "Tubinga vanta oltre nove secoli di storia, ma la sua atmosfera non è prigioniera del passato. Scale ripide, vicoli stretti e case dai frontoni salgono dal Neckar fino al castello Hohentübingen, documentato già nel 1078. Il complesso rinascimentale ospita il museo universitario Alte Kulturen, con collezioni archeologiche sull’arte glaciale. L’Università Eberhard Karls, fondata nel 1477, caratterizza la città: gli edifici si distribuiscono nel centro storico e le danno un ritmo giovane. Sulla riva sorge la torre di Hölderlin, dove il poeta trascorse gli ultimi decenni della sua vita. Da qui gli Stocherkähne scivolano sul Neckar e mostrano la facciata colorata e il castello. Tubinga intreccia storia e vita quotidiana.",
    "factLabel": "Lo sapevi?",
    "fact": "Fondata nel 1477, l’Università di Tubinga è una delle più antiche della Germania.",
    "imageAlt": "La storica Neckarfront di Tubinga e i tradizionali Stocherkähne",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Tübingen – middeleeuwse straatjes, universiteitsleven en de Neckar | Europe Explorer",
    "description": "Ontdek Tübingen, de historische Neckarstad met haar universiteit uit 1477, kasteel Hohentübingen, de Hölderlinturm en traditionele Stocherkähne.",
    "kicker": "Baden-Württemberg · middeleeuwse charme en jonge universiteitsenergie",
    "lead": "Tübingen combineert kronkelende straatjes, een historische universiteit en de levendige sfeer van een studentenstad. Boven de Neckar verrijst een herkenbare skyline, die je het best bewondert vanaf een traditionele Stocherkahn.",
    "support": "Ontdek de oude binnenstad, de Neckaroever, het kasteel en andere plekken in Tübingen op de Europe Explorer-kaart.",
    "cta": "Tübingen op de kaart ontdekken",
    "storyTitle": "Een stad waar middeleeuwse straatjes en universiteitsleven samenkomen",
    "story": "Tübingen heeft meer dan negen eeuwen stadsgeschiedenis, maar de sfeer leeft niet alleen in het verleden. Steile trappen, smalle steegjes en huizen met puntgevels lopen vanaf de Neckar omhoog naar kasteel Hohentübingen, dat al in 1078 werd vermeld. Het renaissancecomplex huisvest het universiteitsmuseum Alte Kulturen, met archeologische vondsten over ijstijdkunst. De in 1477 gestichte Eberhard Karls-universiteit bepaalt het stadsleven: haar gebouwen liggen verspreid door de historische straten en geven de stad jonge energie. Aan de rivier staat de Hölderlinturm, waar dichter Hölderlin de laatste decennia van zijn leven doorbracht. Vanaf hier glijden Stocherkähne over de Neckar en tonen ze de kleurrijke rivierfront en het kasteel. In Tübingen blijft geschiedenis verweven met het dagelijkse leven.",
    "factLabel": "Wist je dat?",
    "fact": "De universiteit van Tübingen werd in 1477 opgericht en behoort tot de oudste universiteiten van Duitsland.",
    "imageAlt": "De historische Neckarfront van Tübingen met traditionele Stocherkähne",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params?.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Tübingen','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Baden-Württemberg, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Tübingen','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Tübingen</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:36px}.hero h1{letter-spacing:-1.7px}.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.story{padding-top:42px}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}
</style></head><body><main class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✦</span><span>EUROPE EXPLORER<span class="brand-light">/ PLACES</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${esc(t.kicker)}</p><h1>Stuttgart</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.imageAlt)}" width="1600" height="1200" fetchpriority="high"><figcaption class="photo-credit">Foto: <a href="${PHOTO.filePage}" rel="noopener noreferrer">Wikimedia Commons</a> · ${esc(PHOTO.author)} · <a href="${PHOTO.licenseUrl}" rel="noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></section>${discovery}<footer class="foot"><span>EUROPE EXPLORER · DESTINATION GUIDE</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)}</a></footer></main></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=3600'}})}
