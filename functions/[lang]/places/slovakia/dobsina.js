// Dobšiná city landing page: seven localized SSR variants and a global nearest-eight destination entry.
import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
const SITE='https://europe-explorer.org',SLUG='/places/slovakia/dobsina'
const CITY={lat:'48.82073',lon:'20.36988'},CENTER={lat:'48.819519',lon:'20.363870',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Dobsina_-_Evanjelicky_kostol_-_2023.jpg/1280px-Dobsina_-_Evanjelicky-kostol_-_2023.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Dobsina_-_Evanjelicky_kostol_-_2023.jpg',author:'IDD5000',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const COUNTRY={cs:'Slovensko',de:'Slowakei',en:'Slovakia',es:'Eslovaquia',fr:'Slovaquie',it:'Slovacchia',nl:'Slowakije'}
const LANGS={
  "cs": {
    "locale": "cs_SK",
    "title": "Dobšiná – hornické město na prahu Slovenského ráje | Europe Explorer",
    "description": "Objevte Dobšinou: historické hornické město, evangelický kostel se středověkými freskami a blízkou ledovou jeskyni UNESCO.",
    "kicker": "Hornické město v horském údolí",
    "lead": "Dobšiná vyrostla z bohatství rud a železářských hutí. Její příběh dnes doplňuje evangelický kostel se středověkými malbami a krajina Slovenského ráje.",
    "support": "Mapa Europe Exploreru vám pomůže prozkoumat historické centrum Dobšiné i horskou krajinu v jejím okolí.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od železářských hutí k ledové jeskyni",
    "factLabel": "Věděli jste?",
    "fact": "Dobšinská ledová jeskyně byla objevena roku 1870 a od roku 2000 je součástí světového dědictví UNESCO.",
    "imageAlt": "Evangelický kostel v Dobšiné s věží nad historickou ulicí",
    "back": "Zpět na Slovensko",
    "story": "Dobšiná vyrostla v údolí Dobšinského potoka jako hornická osada a roku 1326 získala městské právo. V roce 1417 přibylo právo pořádat trhy; po staletí určovaly místní život železné a měděné rudy. Později se tu dobývaly také kobaltovo-niklové suroviny, vyvážené až do Anglie. Hamry, hutě a vysoké pece učinily z města významné železářské středisko. Roku 1584 Dobšinou vyplenil osmanský vpád a její obnovu podpořili horníci z okolních oblastí. V centru se zachovala silná evangelická tradice. Kostel s kořeny v 15. století uchovává středověké malby, včetně neobvyklého vyobrazení Hildegardy z Bingenu. Nedaleká Dobšinská ledová jeskyně, objevená roku 1870, dnes spojuje příběh hornického kraje s výjimečnou přírodou Slovenského ráje."
  },
  "de": {
    "locale": "de_SK",
    "title": "Dobšiná – historische Bergbaustadt am Slowakischen Paradies | Europe Explorer",
    "description": "Entdecken Sie Dobšiná: Bergbaugeschichte, evangelische Kirche mit mittelalterlichen Fresken und die UNESCO-Eishöhle in der Nähe.",
    "kicker": "Eine Bergbaustadt im Gebirgstal",
    "lead": "Erzvorkommen und Eisenverarbeitung prägten Dobšiná über Jahrhunderte. Die evangelische Kirche und die Landschaft am Slowakischen Paradies erzählen von diesem besonderen Ort.",
    "support": "Die Europe-Explorer-Karte führt durch das historische Zentrum von Dobšiná und in die umliegende Berglandschaft.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Von den Eisenhütten zur Eishöhle",
    "factLabel": "Schon gewusst?",
    "fact": "Die Dobšiná-Eishöhle wurde 1870 entdeckt und gehört seit 2000 zum UNESCO-Welterbe.",
    "imageAlt": "Evangelische Kirche von Dobšiná mit ihrem Turm über einer historischen Straße",
    "back": "Zurück zur Slowakei",
    "story": "Dobšiná entstand im Tal des Dobšinský potok als Bergbausiedlung und erhielt 1326 das Stadtrecht. 1417 kam das Marktrecht hinzu; Eisen und Kupfer prägten die Wirtschaft. Später wurden Kobalt-Nickel-Erze gewonnen und bis nach England exportiert. Hammerwerke und Hochöfen machten den Ort zu einem Zentrum der Eisenverarbeitung. 1584 wurde die Stadt bei einem osmanischen Einfall geplündert; Bergleute aus anderen Regionen halfen beim Wiederaufbau. Das Zentrum bewahrt eine starke evangelische Tradition. Die Kirche aus dem 15. Jahrhundert besitzt mittelalterliche Fresken, darunter eine Darstellung der Hildegard von Bingen. Die nahe Dobšiná-Eishöhle wurde 1870 entdeckt und gehört seit 2000 zum UNESCO-Welterbe. Hier treffen Bergbaugeschichte und die Natur des Slowakischen Paradieses aufeinander."
  },
  "en": {
    "locale": "en_SK",
    "title": "Dobšiná – a historic mining town by Slovak Paradise | Europe Explorer",
    "description": "Discover Dobšiná, its mining heritage, Lutheran church with medieval frescoes and the nearby UNESCO-listed ice cave.",
    "kicker": "A mining town in a mountain valley",
    "lead": "Ore wealth and ironworking shaped Dobšiná for centuries. Its Lutheran church and the surrounding Slovak Paradise landscape reveal a town with a distinctive story.",
    "support": "Explore Dobšiná’s historic centre and its mountain setting on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "From ironworks to an ice cave",
    "factLabel": "Did you know?",
    "fact": "The Dobšiná Ice Cave was discovered in 1870 and became part of a UNESCO World Heritage property in 2000.",
    "imageAlt": "The Lutheran church of Dobšiná and its tower above a historic street",
    "back": "Back to Slovakia",
    "story": "Dobšiná developed in the valley of the Dobšinský potok as a mining settlement and gained town rights in 1326. Market rights followed in 1417; iron and copper shaped local life for centuries. Cobalt and nickel ores were later exported as far as England. Hammer mills and furnaces made the town an important centre of ironworking. In 1584 an Ottoman raid devastated Dobšiná; miners from elsewhere helped rebuild it. The centre preserves a Lutheran heritage. Its fifteenth-century church contains medieval wall paintings, including a rare depiction of Hildegard of Bingen. Nearby, the Dobšiná Ice Cave was discovered in 1870 and is now part of a UNESCO World Heritage property. The town brings mining history together with the landscapes of Slovak Paradise."
  },
  "es": {
    "locale": "es_SK",
    "title": "Dobšiná – ciudad minera histórica junto al Paraíso Eslovaco | Europe Explorer",
    "description": "Descubre Dobšiná, su pasado minero, la iglesia evangélica con frescos medievales y la cercana cueva de hielo de la UNESCO.",
    "kicker": "Una ciudad minera entre montañas",
    "lead": "La riqueza mineral y la industria del hierro marcaron durante siglos la historia de Dobšiná. Su iglesia evangélica y el paisaje del Paraíso Eslovaco completan su carácter.",
    "support": "Explora el centro histórico de Dobšiná y las montañas de su entorno en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De las ferrerías a la cueva de hielo",
    "factLabel": "¿Sabías que…?",
    "fact": "La cueva de hielo de Dobšiná fue descubierta en 1870 y forma parte del patrimonio mundial de la UNESCO desde 2000.",
    "imageAlt": "Iglesia evangélica de Dobšiná y su torre sobre una calle histórica",
    "back": "Volver a Eslovaquia",
    "story": "Dobšiná nació en el valle del arroyo Dobšinský potok como asentamiento minero y obtuvo derechos de ciudad en 1326. En 1417 recibió el derecho a celebrar mercados; el hierro y el cobre marcaron su economía. Más tarde se explotaron minerales de cobalto y níquel, exportados. Sus martinetes y altos hornos la convirtieron en un centro siderúrgico. En 1584 una incursión otomana saqueó la ciudad; mineros de otras zonas ayudaron a reconstruirla. El centro conserva una fuerte tradición evangélica. La iglesia del siglo XV guarda pinturas medievales, entre ellas una representación singular de Hildegarda de Bingen. Cerca se encuentra la cueva de hielo de Dobšiná, descubierta en 1870 e incluida en el patrimonio mundial de la UNESCO. Aquí se unen la historia minera y la naturaleza del Paraíso Eslovaco."
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Dobšiná – ville minière historique près du Paradis slovaque | Europe Explorer",
    "description": "Découvrez Dobšiná, son passé minier, son église évangélique aux fresques médiévales et la grotte de glace UNESCO toute proche.",
    "kicker": "Une ville minière dans une vallée de montagne",
    "lead": "Les minerais et la métallurgie ont façonné Dobšiná pendant des siècles. Son église évangélique et les paysages du Paradis slovaque révèlent aujourd’hui son caractère singulier.",
    "support": "Explorez le centre historique de Dobšiná et les montagnes environnantes sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Des forges à la grotte de glace",
    "factLabel": "Le saviez-vous ?",
    "fact": "Découverte en 1870, la grotte de glace de Dobšiná fait partie du patrimoine mondial de l’UNESCO depuis 2000.",
    "imageAlt": "Église évangélique de Dobšiná et son clocher au-dessus d’une rue historique",
    "back": "Retour en Slovaquie",
    "story": "Dobšiná s’est développée dans la vallée du Dobšinský potok comme village minier et obtint le statut de ville en 1326. Le droit de marché suivit en 1417 ; le fer et le cuivre marquèrent son économie. Plus tard, le cobalt et le nickel furent extraits et exportés jusqu’en Angleterre. Martinets et hauts fourneaux firent de la ville un centre de métallurgie. En 1584, une incursion ottomane la pilla ; des mineurs d’autres régions aidèrent à la reconstruire. Le centre conserve un héritage évangélique. L’église du XVe siècle abrite des fresques médiévales, dont une représentation d’Hildegarde de Bingen. À proximité, la grotte de glace de Dobšiná, découverte en 1870, appartient au patrimoine mondial de l’UNESCO. Ici se rencontrent histoire minière et nature du Paradis slovaque."
  },
  "it": {
    "locale": "it_SK",
    "title": "Dobšiná – storica città mineraria ai margini del Paradiso Slovacco | Europe Explorer",
    "description": "Scopri Dobšiná, la sua storia mineraria, la chiesa evangelica con affreschi medievali e la vicina grotta di ghiaccio UNESCO.",
    "kicker": "Una città mineraria tra le montagne",
    "lead": "I giacimenti e la lavorazione del ferro hanno segnato Dobšiná per secoli. La chiesa evangelica e il paesaggio del Paradiso Slovacco raccontano oggi il carattere del luogo.",
    "support": "Esplora il centro storico di Dobšiná e le montagne circostanti sulla mappa Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Dalle fucine alla grotta di ghiaccio",
    "factLabel": "Lo sapevi?",
    "fact": "La grotta di ghiaccio di Dobšiná fu scoperta nel 1870 ed è parte del patrimonio mondiale UNESCO dal 2000.",
    "imageAlt": "La chiesa evangelica di Dobšiná con il campanile sopra una strada storica",
    "back": "Torna in Slovacchia",
    "story": "Dobšiná nacque nella valle del Dobšinský potok come insediamento minerario e ottenne i diritti di città nel 1326. Nel 1417 arrivò il diritto di tenere mercati; ferro e rame segnarono l’economia locale. In seguito si estrassero minerali di cobalto e nichel, esportati fino in Inghilterra. Magli e altiforni resero la città un centro siderurgico. Nel 1584 un’incursione ottomana saccheggiò l’abitato; minatori di altre regioni contribuirono alla ricostruzione. Il centro conserva una forte tradizione evangelica. La chiesa del XV secolo custodisce affreschi medievali, tra cui una raffigurazione di Ildegarda di Bingen. Poco lontano si trova la grotta di ghiaccio di Dobšiná, scoperta nel 1870 e parte del patrimonio mondiale UNESCO. Qui la storia mineraria incontra la natura del Paradiso Slovacco."
  },
  "nl": {
    "locale": "nl_SK",
    "title": "Dobšiná – historische mijnstad bij het Slowaaks Paradijs | Europe Explorer",
    "description": "Ontdek Dobšiná: mijnbouwgeschiedenis, een lutherse kerk met middeleeuwse muurschilderingen en de nabijgelegen UNESCO-ijsgrot.",
    "kicker": "Een mijnstad in een bergdal",
    "lead": "Ertswinning en ijzerbewerking bepaalden eeuwenlang het karakter van Dobšiná. De lutherse kerk en het landschap van het Slowaaks Paradijs vertellen het verdere verhaal.",
    "support": "Ontdek het historische centrum van Dobšiná en het omliggende berglandschap op de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van ijzerovens tot een ijsgrot",
    "factLabel": "Wist je dat?",
    "fact": "De ijsgrot van Dobšiná werd in 1870 ontdekt en maakt sinds 2000 deel uit van het UNESCO-werelderfgoed.",
    "imageAlt": "De lutherse kerk van Dobšiná met haar toren boven een historische straat",
    "back": "Terug naar Slowakije",
    "story": "Dobšiná groeide in het dal van de Dobšinský potok uit tot een mijnbouwplaats en kreeg in 1326 stadsrechten. In 1417 volgde het recht om markten te houden; eeuwenlang bepaalden ijzer- en kopererts de economie. Later werden kobalt- en nikkelertsen gewonnen voor de export. Hamermolens en hoogovens maakten de stad tot een centrum van ijzerbewerking. In 1584 werd Dobšiná tijdens een Ottomaanse inval geplunderd; mijnwerkers uit andere gebieden hielpen bij de wederopbouw. Het centrum bewaart een lutherse traditie. De kerk uit de vijftiende eeuw heeft middeleeuwse muurschilderingen, waaronder een afbeelding van Hildegard van Bingen. Vlakbij ligt de ijsgrot van Dobšiná, ontdekt in 1870 en onderdeel van het UNESCO-werelderfgoed. Hier ontmoeten mijnverleden en natuur van het Slowaaks Paradijs elkaar."
  }
}
function esc(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'SK',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const region=regionRegistry.regions.find(x=>x.id==='sk-kosice-region')
 if(!region||region.record_status!=='active'||!['source_implemented','published'].includes(region.publication_status))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],regionName=region.localized_names?.[lang]||region.name,canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(x=>'<link rel="alternate" hreflang="'+x+'" href="'+SITE+'/'+x+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(x=>'<a href="/'+x+SLUG+'" hreflang="'+x+'" lang="'+x+'"'+(x===lang?' aria-current="page" class="active"':'')+'>'+x.toUpperCase()+'</a>').join('')
 const breadcrumbs=[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/slovakia'},{'@type':'ListItem',position:2,name:regionName,item:SITE+'/'+lang+region.route},{'@type':'ListItem',position:3,name:'Dobšiná',item:canonical}]
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Dobšiná',alternateName:['Dobschau','Dobsina'],description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:Number(CITY.lat),longitude:Number(CITY.lon)},containedInPlace:{'@type':'AdministrativeArea',name:regionName}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:breadcrumbs}]
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#9aabb7;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/slovakia">${esc(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region.route}">${esc(regionName)}</a><span aria-hidden="true">›</span><span aria-current="page">Dobšiná</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Dobšiná</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="725" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/slovakia">${esc(t.back)} ↗</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}

// Trigger the feature-branch geography generation and complete validation.
