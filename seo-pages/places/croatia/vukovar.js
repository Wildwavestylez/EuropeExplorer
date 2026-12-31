import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/croatia/vukovar'
const DESTINATION_ID='hr-vukovar'
const CENTER={lat:'45.3517',lon:'19.0023',zoom:'15'}
const COUNTRY_PATH = '/'
const REGION_PATH = '/'
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Vukovar%202021.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Vukovar%202021.jpg","author":"August Dominus","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":5152,"height":3864}
const T={
  "cs": {
    "locale": "cs_HR",
    "country": "Chorvatsko",
    "region": "Slavonie",
    "title": "Vukovar – historické město na Dunaji a paměť Chorvatska | Europe Explorer",
    "description": "Objevte Vukovar: barokní centrum, zámek Eltz, dunajskou promenádu, vodárenskou věž a muzeum vučedolské kultury.",
    "kicker": "Město na Dunaji, které uchovává historii i naději",
    "lead": "Vukovar leží na východě Chorvatska u Dunaje a řeky Vuky. Barokní centrum, říční promenáda a výrazné památníky vyprávějí příběh města, jehož kulturní dědictví sahá od pravěké vučedolské kultury až po současnost.",
    "support": "Prozkoumejte historické centrum, dunajské nábřeží i významná místa Vukovaru na interaktivní mapě Europe Explorer.",
    "cta": "Objevte Vukovar na mapě",
    "storyTitle": "Dunaj, barokní dědictví a odkaz Vučedolu",
    "story": "Vukovar vyrůstal na strategickém soutoku Dunaje a Vuky, kde se po tisíciletí setkávaly různé kultury. Archeologické naleziště Vučedol nedaleko města dalo jméno eneolitické kultuře, jejíž slavnými symboly jsou vučedolská holubice a keramická obuv. Ve 13. století získal Vukovar statut svobodného královského města a v 18. století se jeho podobu výrazně otiskla šlechtická rodina Eltzů. Jejich barokní zámek dnes hostí městské muzeum a stojí v historickém centru poblíž promenády podél Dunaje. Město si zároveň uchovává paměť na tragické události války v roce 1991, které hluboce poznamenaly jeho obyvatele i architekturu. Obnova historických ulic, kulturních institucí a nábřeží je součástí jeho novodobého příběhu. Vukovar tak návštěvníkům nabízí nejen krásu říční krajiny a památky, ale také důležité místo pro porozumění chorvatské historii.",
    "factLabel": "Věděli jste?",
    "fact": "Vučedolská kultura, pojmenovaná podle archeologického naleziště u Vukovaru, se rozšířila do dalších částí Evropy.",
    "imageAlt": "Vukovar, barokní zámek Eltz a historické nábřeží Dunaje"
  },
  "de": {
    "locale": "de_HR",
    "country": "Kroatien",
    "region": "Slawonien",
    "title": "Vukovar – historische Donaustadt und Kroatiens Erinnerung | Europe Explorer",
    "description": "Entdecken Sie Vukovar mit Barockzentrum, Schloss Eltz, Donaupromenade, Wasserturm und Museum der Vučedol-Kultur.",
    "kicker": "Eine Donaustadt zwischen Geschichte und Hoffnung",
    "lead": "Vukovar liegt im Osten Kroatiens an der Donau und am Fluss Vuka. Barocke Straßen, die Uferpromenade und bedeutende Gedenkstätten erzählen von einer Stadt, deren kulturelles Erbe von der prähistorischen Vučedol-Kultur bis in die Gegenwart reicht.",
    "support": "Entdecken Sie die Altstadt, das Donauufer und die bedeutenden Orte Vukovars auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Vukovar auf der Karte entdecken",
    "storyTitle": "Donau, Barock und das Erbe von Vučedol",
    "story": "Vukovar entwickelte sich am strategischen Zusammenfluss von Donau und Vuka, an dem sich seit Jahrtausenden Kulturen begegneten. Die nahe gelegene archäologische Stätte Vučedol gab einer kupferzeitlichen Kultur ihren Namen; zu ihren bekanntesten Symbolen zählen die Vučedol-Taube und ein keramischer Stiefel. Im 13. Jahrhundert erhielt Vukovar den Status einer freien königlichen Stadt, während die Grafen von Eltz im 18. Jahrhundert seine Gestalt nachhaltig prägten. Ihr barockes Schloss beherbergt heute das Stadtmuseum und liegt nahe der historischen Innenstadt und der Donaupromenade. Zugleich bewahrt die Stadt das Gedenken an die tragischen Ereignisse des Jahres 1991, die ihre Bewohner und ihre Architektur tief erschütterten. Die Wiederherstellung der alten Straßen, kulturellen Einrichtungen und des Flussufers gehört zu ihrer jüngeren Geschichte. Vukovar bietet daher nicht nur Flusslandschaft und Baukunst, sondern auch einen wichtigen Ort, um Kroatiens Vergangenheit zu verstehen.",
    "factLabel": "Wussten Sie schon?",
    "fact": "Die nach Vučedol benannte Kultur verbreitete sich von diesem Fundort in weitere Teile Europas.",
    "imageAlt": "Vukovar, das barocke Schloss Eltz und das historische Donauufer"
  },
  "en": {
    "locale": "en_HR",
    "country": "Croatia",
    "region": "Slavonia",
    "title": "Vukovar – historic Danube town and Croatia’s memory | Europe Explorer",
    "description": "Explore Vukovar: its Baroque centre, Eltz Manor, Danube promenade, water tower and Museum of Vučedol Culture.",
    "kicker": "A Danube town shaped by history and hope",
    "lead": "Vukovar lies in eastern Croatia beside the Danube and the Vuka River. Its Baroque centre, riverside promenade and memorial landmarks tell the story of a town whose cultural heritage reaches from prehistoric Vučedol culture to the present.",
    "support": "Explore the historic centre, Danube waterfront and key places in Vukovar on the interactive Europe Explorer map.",
    "cta": "Explore Vukovar on the map",
    "storyTitle": "The Danube, Baroque heritage and Vučedol’s legacy",
    "story": "Vukovar grew at the strategic meeting point of the Danube and Vuka rivers, where cultures have crossed paths for millennia. The nearby archaeological site of Vučedol gave its name to a Copper Age culture, remembered through symbols such as the Vučedol Dove and a decorated ceramic boot. In the 13th century, Vukovar received the status of a free royal town, and the Eltz family shaped much of its appearance in the 18th century. Their Baroque manor now houses the town museum and stands close to the historic centre and Danube promenade. The town also preserves the memory of the tragic events of 1991, which profoundly affected its residents and built heritage. Restoring historic streets, cultural institutions and the riverfront has become part of its more recent story. Vukovar offers visitors not only river scenery and architecture, but also an important place to understand Croatia’s history.",
    "factLabel": "Did you know?",
    "fact": "The Vučedol culture, named after the archaeological site near Vukovar, spread to other parts of Europe.",
    "imageAlt": "Vukovar, Baroque Eltz Manor and the historic Danube waterfront"
  },
  "es": {
    "locale": "es_HR",
    "country": "Croacia",
    "region": "Eslavonia",
    "title": "Vukovar – ciudad histórica del Danubio y memoria de Croacia | Europe Explorer",
    "description": "Descubra Vukovar: su centro barroco, el palacio Eltz, el paseo del Danubio, la torre de agua y el museo de la cultura de Vučedol.",
    "kicker": "Una ciudad del Danubio entre historia y esperanza",
    "lead": "Vukovar se encuentra en el este de Croacia, junto al Danubio y el río Vuka. Su centro barroco, el paseo fluvial y los monumentos conmemorativos narran la historia de una ciudad cuyo patrimonio va desde la cultura prehistórica de Vučedol hasta nuestros días.",
    "support": "Explore el casco histórico, la ribera del Danubio y los lugares emblemáticos de Vukovar en el mapa interactivo de Europe Explorer.",
    "cta": "Descubrir Vukovar en el mapa",
    "storyTitle": "El Danubio, el legado barroco y la cultura de Vučedol",
    "story": "Vukovar creció en la confluencia estratégica del Danubio y el Vuka, un lugar de encuentro entre culturas durante milenios. El yacimiento arqueológico cercano de Vučedol dio nombre a una cultura de la Edad del Cobre, cuyos símbolos más conocidos son la paloma de Vučedol y una bota de cerámica decorada. En el siglo XIII, Vukovar obtuvo el rango de ciudad real libre y, en el XVIII, la familia Eltz dejó una profunda huella en su arquitectura. Su palacio barroco alberga hoy el museo municipal y se encuentra cerca del centro histórico y del paseo junto al Danubio. La ciudad también conserva la memoria de los trágicos acontecimientos de 1991, que marcaron profundamente a sus habitantes y su patrimonio. La recuperación de las calles antiguas, las instituciones culturales y la ribera forma parte de su historia reciente. Vukovar ofrece así paisajes fluviales y arquitectura, además de un lugar esencial para comprender la historia de Croacia.",
    "factLabel": "¿Sabía que…?",
    "fact": "La cultura de Vučedol, llamada así por el yacimiento cercano a Vukovar, se extendió a otras regiones de Europa.",
    "imageAlt": "Vukovar, el palacio barroco Eltz y el histórico paseo del Danubio"
  },
  "fr": {
    "locale": "fr_HR",
    "country": "Croatie",
    "region": "Slavonie",
    "title": "Vukovar – ville historique du Danube et mémoire croate | Europe Explorer",
    "description": "Découvrez Vukovar, son centre baroque, le manoir Eltz, la promenade du Danube, le château d’eau et le musée de la culture de Vučedol.",
    "kicker": "Une ville du Danube entre histoire et espoir",
    "lead": "Vukovar se situe dans l’est de la Croatie, au bord du Danube et de la rivière Vuka. Son centre baroque, sa promenade fluviale et ses lieux de mémoire racontent une ville dont le patrimoine va de la culture préhistorique de Vučedol à nos jours.",
    "support": "Explorez le centre historique, les quais du Danube et les lieux marquants de Vukovar sur la carte interactive Europe Explorer.",
    "cta": "Découvrir Vukovar sur la carte",
    "storyTitle": "Le Danube, l’héritage baroque et Vučedol",
    "story": "Vukovar s’est développée au confluent stratégique du Danube et de la Vuka, où les cultures se rencontrent depuis des millénaires. Le site archéologique voisin de Vučedol a donné son nom à une culture de l’âge du cuivre, connue notamment grâce à la colombe de Vučedol et à une botte en céramique décorée. Au XIIIe siècle, Vukovar obtient le statut de ville royale libre, puis la famille Eltz marque profondément son architecture au XVIIIe siècle. Son manoir baroque accueille aujourd’hui le musée municipal, près du centre historique et de la promenade du Danube. La ville conserve aussi la mémoire des événements tragiques de 1991, qui ont bouleversé ses habitants et son patrimoine bâti. La restauration des rues anciennes, des institutions culturelles et des berges fait partie de son histoire récente. Vukovar offre ainsi des paysages fluviaux et une architecture remarquable, mais aussi un lieu essentiel pour comprendre l’histoire croate.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La culture de Vučedol, nommée d’après le site près de Vukovar, s’est diffusée dans d’autres régions d’Europe.",
    "imageAlt": "Vukovar, le manoir baroque Eltz et les quais historiques du Danube"
  },
  "it": {
    "locale": "it_HR",
    "country": "Croazia",
    "region": "Slavonia",
    "title": "Vukovar – città storica sul Danubio e memoria della Croazia | Europe Explorer",
    "description": "Scopri Vukovar: il centro barocco, il palazzo Eltz, la passeggiata sul Danubio, la torre dell’acqua e il museo della cultura di Vučedol.",
    "kicker": "Una città sul Danubio tra storia e speranza",
    "lead": "Vukovar si trova nella Croazia orientale, lungo il Danubio e il fiume Vuka. Il centro barocco, il lungofiume e i monumenti commemorativi raccontano una città il cui patrimonio culturale va dalla preistorica cultura di Vučedol ai giorni nostri.",
    "support": "Esplora il centro storico, le rive del Danubio e i luoghi simbolo di Vukovar sulla mappa interattiva Europe Explorer.",
    "cta": "Scopri Vukovar sulla mappa",
    "storyTitle": "Il Danubio, l’eredità barocca e Vučedol",
    "story": "Vukovar si sviluppò nel punto strategico in cui il Danubio incontra la Vuka, luogo di passaggio e incontro tra culture da millenni. Il vicino sito archeologico di Vučedol ha dato il nome a una cultura dell’età del rame, ricordata da simboli come la colomba di Vučedol e uno stivale in ceramica decorata. Nel XIII secolo Vukovar ottenne lo status di libera città reale; nel XVIII secolo la famiglia Eltz ne influenzò profondamente l’aspetto. Il loro palazzo barocco ospita oggi il museo cittadino, vicino al centro storico e alla passeggiata sul Danubio. La città conserva anche la memoria dei tragici eventi del 1991, che segnarono profondamente gli abitanti e il patrimonio architettonico. Il recupero delle vie storiche, delle istituzioni culturali e del lungofiume è parte della sua storia recente. Vukovar offre quindi paesaggi fluviali e architettura, ma anche un luogo importante per comprendere la storia croata.",
    "factLabel": "Lo sapevi?",
    "fact": "La cultura di Vučedol, chiamata così dal sito vicino a Vukovar, si diffuse in altre parti d’Europa.",
    "imageAlt": "Vukovar, il palazzo barocco Eltz e lo storico lungofiume del Danubio"
  },
  "nl": {
    "locale": "nl_HR",
    "country": "Kroatië",
    "region": "Slavonië",
    "title": "Vukovar – historische Donau-stad en herinnering van Kroatië | Europe Explorer",
    "description": "Ontdek Vukovar: het barokke centrum, landhuis Eltz, de Donaupromenade, de watertoren en het Museum van de Vučedol-cultuur.",
    "kicker": "Een Donau-stad tussen geschiedenis en hoop",
    "lead": "Vukovar ligt in het oosten van Kroatië, aan de Donau en de rivier de Vuka. Het barokke centrum, de promenade langs het water en de gedenkplaatsen vertellen het verhaal van een stad met erfgoed dat reikt van de prehistorische Vučedol-cultuur tot vandaag.",
    "support": "Verken de historische binnenstad, de Donau-oever en bijzondere plekken in Vukovar op de interactieve kaart van Europe Explorer.",
    "cta": "Ontdek Vukovar op de kaart",
    "storyTitle": "De Donau, barok erfgoed en de nalatenschap van Vučedol",
    "story": "Vukovar groeide op de strategische samenvloeiing van de Donau en de Vuka, waar culturen elkaar al duizenden jaren ontmoeten. De nabijgelegen archeologische vindplaats Vučedol gaf haar naam aan een kopertijdcultuur, bekend door symbolen als de Vučedol-duif en een versierde keramische laars. In de 13e eeuw kreeg Vukovar de status van vrije koninklijke stad; in de 18e eeuw drukte de familie Eltz haar stempel op het stadsbeeld. Hun barokke landhuis huisvest nu het stadsmuseum en ligt vlak bij het historische centrum en de Donaupromenade. De stad bewaart ook de herinnering aan de tragische gebeurtenissen van 1991, die inwoners en gebouwen diep raakten. Het herstel van oude straten, culturele instellingen en de rivieroevers vormt een deel van haar recente geschiedenis. Vukovar biedt bezoekers dus rivierlandschap en architectuur, maar ook een belangrijke plek om de geschiedenis van Kroatië te begrijpen.",
    "factLabel": "Wist u dat?",
    "fact": "De Vučedol-cultuur, genoemd naar de archeologische vindplaats bij Vukovar, verspreidde zich naar andere delen van Europa.",
    "imageAlt": "Vukovar, het barokke landhuis Eltz en de historische Donau-oever"
  }
}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function mapUrl(lang){return '/?view=map&country=HR&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():'en';const t=T[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join(''),languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join(''),discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Vukovar',containedInPlace:{'@type':'AdministrativeArea',name:'Vukovar-Srijem County'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Vukovar',item:canonical}]}];const breadcrumb='<nav class="crumb" aria-label="Breadcrumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Vukovar</span></div></nav>';const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta name="twitter:card" content="summary"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:1.1fr .9fr;gap:38px;align-items:center}.copy{max-width:900px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.hero-art{width:100%;min-height:290px;position:relative;border:1px solid #304658;border-radius:4px;background:radial-gradient(circle at 50% 40%,#31536b,#142334 65%);overflow:hidden}.hero-art:before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent 0 28px,#b1c1c51c 29px 30px),repeating-linear-gradient(90deg,transparent 0 28px,#b1c1c51c 29px 30px);transform:rotate(-8deg) scale(1.2)}.art-orbit{position:absolute;left:8%;top:30%;width:84%;height:42%;border:1px solid #e3a35c77;border-radius:50%;transform:rotate(-25deg)}.art-orbit.two{transform:rotate(35deg);border-color:#8fa9b755}.art-dot{position:absolute;left:48%;top:44%;width:12px;height:12px;background:#f2a65a;border-radius:50%;box-shadow:0 0 0 8px #f2a65a22}.art-caption{position:absolute;bottom:18px;left:18px;color:#e3ad72;font:10px 'DM Mono',monospace;letter-spacing:1px}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero{padding-top:42px}.hero-grid{grid-template-columns:1fr}.hero-art{min-height:220px;order:2}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
.hero-media{margin:0;min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Vukovar</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.country)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
