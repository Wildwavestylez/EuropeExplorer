import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/clermont-ferrand'
const DESTINATION_ID='fr-clermont-ferrand'
const CENTER={lat:'45.7772',lon:'3.0870',zoom:'16'}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Clermont-Ferrand%20Cathedral.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Clermont-Ferrand%20Cathedral.jpg","author":"Ernesto","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0/","width":3888,"height":2592}
const REGION_PATH='/places/france/auvergne-rhone-alpes'
const COUNTRY_PATH='/places/france'
const ALIASES=["Clermont-Ferrand","Clermont-Ferrand, France","Clermont-Ferrand, Puy-de-Dôme","Clermont-Ferrand, Auvergne-Rhône-Alpes"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francie",
    "title": "Clermont-Ferrand – gotická katedrála z černého sopečného kamene | Europe Explorer",
    "description": "Clermont-Ferrand vyrůstá mezi dvěma historickými jádry a nad jeho střechami se tyčí gotická katedrála z tmavého lávového kamene. Město spojuje středověké uličky, univerzitní život a průmyslovou historii, která je spjata se značkou Michelin.",
    "kicker": "Město černé lávy, starých uliček a sopečného horizontu",
    "lead": "Clermont-Ferrand vyrůstá mezi dvěma historickými jádry a nad jeho střechami se tyčí gotická katedrála z tmavého lávového kamene. Město spojuje středověké uličky, univerzitní život a průmyslovou historii, která je spjata se značkou Michelin.",
    "support": "Mapa vás provede od katedrály Notre-Dame-de-l’Assomption přes Place de Jaude a staré Montferrand až k městským památkám a výhledům na Puy-de-Dôme.",
    "cta": "Prozkoumat na mapě Clermont-Ferrand",
    "factLabel": "Věděli jste?",
    "fact": "Katedrála Notre-Dame-de-l’Assomption je postavena z tmavého sopečného kamene z okolí Clermont-Ferrand.",
    "storyTitle": "Mezi černou katedrálou a sopečným řetězcem",
    "imageAlt": "Notre-Dame-de-l’Assomption Cathedral in black volcanic stone",
    "story": "Clermont-Ferrand vzniklo spojením dvou historických měst: Clermontu, který vyrostl kolem biskupského sídla, a Montferrandu, založeného ve středověku jako samostatné hraběcí město. Jejich rozdílné půdorysy dodnes utvářejí podobu metropole Auvergne. Nejvýraznější dominantou centra je katedrála Notre-Dame-de-l’Assomption, jejíž stavba začala ve 13. století a pokračovala až do 19. století. Její tmavý vzhled způsobuje trachyt, sopečný kámen těžený v okolí. Nedaleko se otevírá Place de Jaude, hlavní městské náměstí s monumentálními sochami a obchodními ulicemi. Staré Montferrand si uchovalo renesanční domy a středověkou uliční síť. Moderní průmyslovou identitu města formovala společnost Michelin, založená zde roku 1889.",
    "back": "Zpět do Auvergne-Rhône-Alpes"
  },
  "de": {
    "locale": "de_DE",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankreich",
    "title": "Clermont-Ferrand – gotische Kathedrale aus schwarzem Vulkangestein | Europe Explorer",
    "description": "Clermont-Ferrand liegt zwischen zwei historischen Stadtkernen; über den Dächern erhebt sich eine gotische Kathedrale aus dunklem Lavagestein. Die Stadt verbindet mittelalterliche Gassen, Universitätsleben und eine Industriegeschichte, die eng mit Michelin verbunden ist.",
    "kicker": "Eine Stadt aus dunklem Lavagestein, alten Gassen und Vulkanpanorama",
    "lead": "Clermont-Ferrand liegt zwischen zwei historischen Stadtkernen; über den Dächern erhebt sich eine gotische Kathedrale aus dunklem Lavagestein. Die Stadt verbindet mittelalterliche Gassen, Universitätsleben und eine Industriegeschichte, die eng mit Michelin verbunden ist.",
    "support": "Die Karte führt von der Kathedrale Notre-Dame-de-l’Assomption über den Place de Jaude und das alte Montferrand zu den Sehenswürdigkeiten und Aussichtspunkten auf den Puy-de-Dôme.",
    "cta": "Auf der Karte entdecken Clermont-Ferrand",
    "factLabel": "Schon gewusst?",
    "fact": "Die Kathedrale Notre-Dame-de-l’Assomption besteht aus dunklem Vulkangestein aus der Umgebung von Clermont-Ferrand.",
    "storyTitle": "Zwischen schwarzer Kathedrale und Vulkankette",
    "imageAlt": "Notre-Dame-de-l’Assomption Cathedral in black volcanic stone",
    "story": "Clermont-Ferrand entstand aus dem Zusammenwachsen zweier historischer Städte: Clermont entwickelte sich um den Bischofssitz, während Montferrand im Mittelalter als eigenständige Grafenstadt gegründet wurde. Ihre unterschiedlichen Grundrisse prägen die Metropole der Auvergne bis heute. Das markanteste Bauwerk im Zentrum ist die Kathedrale Notre-Dame-de-l’Assomption. Ihr Bau begann im 13. Jahrhundert und wurde bis ins 19. Jahrhundert fortgeführt. Die dunkle Farbe verdankt sie dem Trachyt, einem vulkanischen Gestein aus der Region. In der Nähe öffnet sich der Place de Jaude, der zentrale Platz mit monumentalen Statuen und Einkaufsstraßen. Das alte Montferrand bewahrt Renaissancehäuser und ein mittelalterliches Straßennetz.",
    "back": "Zurück nach Auvergne-Rhône-Alpes"
  },
  "en": {
    "locale": "en_GB",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Clermont-Ferrand – a Gothic cathedral built from black volcanic stone | Europe Explorer",
    "description": "Clermont-Ferrand grew from two historic centres, and a Gothic cathedral built from dark volcanic stone rises above its rooftops. The city combines medieval streets, university life and an industrial story closely associated with the Michelin company.",
    "kicker": "A city of dark lava, old lanes and a volcanic skyline",
    "lead": "Clermont-Ferrand grew from two historic centres, and a Gothic cathedral built from dark volcanic stone rises above its rooftops. The city combines medieval streets, university life and an industrial story closely associated with the Michelin company.",
    "support": "The map guides you from Notre-Dame-de-l’Assomption Cathedral across Place de Jaude and into old Montferrand, linking the city’s landmarks with views towards the Puy-de-Dôme.",
    "cta": "Explore on the map Clermont-Ferrand",
    "factLabel": "Did you know?",
    "fact": "Notre-Dame-de-l’Assomption Cathedral is built from dark volcanic stone quarried around Clermont-Ferrand.",
    "storyTitle": "Between the black cathedral and the volcanic chain",
    "imageAlt": "Notre-Dame-de-l’Assomption Cathedral in black volcanic stone",
    "story": "Clermont-Ferrand emerged from the union of two historic towns: Clermont grew around its bishopric, while Montferrand was founded in the Middle Ages as a separate comital town. Their distinct street patterns still shape the Auvergne capital. The most striking landmark in the centre is Notre-Dame-de-l’Assomption Cathedral, whose construction began in the thirteenth century and continued into the nineteenth. Its dark appearance comes from trachyte, a volcanic stone quarried in the surrounding region. Nearby, Place de Jaude forms the city’s main square, framed by monumental statues and shopping streets. Old Montferrand preserves Renaissance townhouses and a medieval street plan. Modern industry is represented by Michelin, founded in Clermont in 1889.",
    "back": "Back to Auvergne-Rhône-Alpes"
  },
  "es": {
    "locale": "es_ES",
    "region": "Auvernia-Ródano-Alpes",
    "country": "Francia",
    "title": "Clermont-Ferrand – catedral gótica de piedra volcánica negra | Europe Explorer",
    "description": "Clermont-Ferrand nació de dos núcleos históricos y sobre sus tejados se alza una catedral gótica de piedra volcánica oscura. La ciudad combina calles medievales, vida universitaria y una historia industrial estrechamente vinculada a Michelin.",
    "kicker": "Una ciudad de lava oscura, calles antiguas y horizonte volcánico",
    "lead": "Clermont-Ferrand nació de dos núcleos históricos y sobre sus tejados se alza una catedral gótica de piedra volcánica oscura. La ciudad combina calles medievales, vida universitaria y una historia industrial estrechamente vinculada a Michelin.",
    "support": "El mapa guía desde la catedral de Notre-Dame-de-l’Assomption por la Place de Jaude y el antiguo Montferrand, hasta los monumentos y las vistas hacia el Puy-de-Dôme.",
    "cta": "Explorar en el mapa Clermont-Ferrand",
    "factLabel": "¿Sabías que?",
    "fact": "La catedral de Notre-Dame-de-l’Assomption está construida con piedra volcánica oscura extraída en los alrededores de Clermont-Ferrand.",
    "storyTitle": "Entre la catedral negra y la cadena volcánica",
    "imageAlt": "Notre-Dame-de-l’Assomption Cathedral in black volcanic stone",
    "story": "Clermont-Ferrand surgió de la unión de dos ciudades históricas: Clermont creció alrededor de su sede episcopal y Montferrand fue fundada en la Edad Media como ciudad condal independiente. Sus trazados diferentes siguen definiendo la capital de Auvernia. El monumento más destacado del centro es la catedral de Notre-Dame-de-l’Assomption, cuya construcción comenzó en el siglo XIII y continuó hasta el XIX. Su color oscuro se debe a la traquita, una roca volcánica extraída en la región. Cerca se abre la Place de Jaude, la plaza principal, rodeada de estatuas monumentales y calles comerciales. El antiguo Montferrand conserva casas renacentistas y un trazado medieval. La industria moderna está representada por Michelin, fundada en Clermont en 1889.",
    "back": "Volver a Auvernia-Ródano-Alpes"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Clermont-Ferrand – cathédrale gothique en pierre volcanique noire | Europe Explorer",
    "description": "Clermont-Ferrand est née de deux centres historiques et sa cathédrale gothique en pierre volcanique sombre domine les toits. La ville associe ruelles médiévales, vie universitaire et histoire industrielle étroitement liée à Michelin.",
    "kicker": "Une ville de lave sombre, de ruelles anciennes et d’horizon volcanique",
    "lead": "Clermont-Ferrand est née de deux centres historiques et sa cathédrale gothique en pierre volcanique sombre domine les toits. La ville associe ruelles médiévales, vie universitaire et histoire industrielle étroitement liée à Michelin.",
    "support": "La carte conduit de la cathédrale Notre-Dame-de-l’Assomption à la place de Jaude puis au vieux Montferrand, entre monuments et vues vers le puy de Dôme.",
    "cta": "Explorer sur la carte Clermont-Ferrand",
    "factLabel": "Le saviez-vous ?",
    "fact": "La cathédrale Notre-Dame-de-l’Assomption est construite en pierre volcanique sombre extraite autour de Clermont-Ferrand.",
    "storyTitle": "Entre cathédrale noire et chaîne des volcans",
    "imageAlt": "Notre-Dame-de-l’Assomption Cathedral in black volcanic stone",
    "story": "Clermont-Ferrand est née de la réunion de deux villes historiques : Clermont s’est développée autour de son évêché, tandis que Montferrand fut fondée au Moyen Âge comme ville comtale indépendante. Leurs plans distincts structurent encore la capitale auvergnate. La silhouette du centre est dominée par la cathédrale Notre-Dame-de-l’Assomption, dont la construction débuta au XIIIe siècle et se poursuivit jusqu’au XIXe. Sa teinte sombre vient de la trachyte, une roche volcanique extraite dans la région. À proximité, la place de Jaude forme le grand espace public de la ville, entouré de statues monumentales et de rues commerçantes. Le vieux Montferrand conserve des hôtels Renaissance et un tracé médiéval. L’industrie moderne est associée à Michelin, fondée à Clermont en 1889.",
    "back": "Retour en Auvergne-Rhône-Alpes"
  },
  "it": {
    "locale": "it_IT",
    "region": "Alvernia-Rodano-Alpi",
    "country": "Francia",
    "title": "Clermont-Ferrand – cattedrale gotica in pietra vulcanica nera | Europe Explorer",
    "description": "Clermont-Ferrand nacque dall’unione di due nuclei storici e una cattedrale gotica in pietra vulcanica scura domina i tetti. La città unisce vicoli medievali, vita universitaria e una storia industriale legata strettamente a Michelin.",
    "kicker": "Una città di lava scura, vicoli antichi e orizzonti vulcanici",
    "lead": "Clermont-Ferrand nacque dall’unione di due nuclei storici e una cattedrale gotica in pietra vulcanica scura domina i tetti. La città unisce vicoli medievali, vita universitaria e una storia industriale legata strettamente a Michelin.",
    "support": "La mappa conduce dalla cattedrale di Notre-Dame-de-l’Assomption a Place de Jaude e all’antica Montferrand, tra monumenti e vedute verso il Puy-de-Dôme.",
    "cta": "Esplora sulla mappa Clermont-Ferrand",
    "factLabel": "Lo sapevi?",
    "fact": "La cattedrale di Notre-Dame-de-l’Assomption è costruita con pietra vulcanica scura estratta nei dintorni di Clermont-Ferrand.",
    "storyTitle": "Tra la cattedrale nera e la catena vulcanica",
    "imageAlt": "Notre-Dame-de-l’Assomption Cathedral in black volcanic stone",
    "story": "Clermont-Ferrand nacque dall’unione di due città storiche: Clermont si sviluppò intorno alla sede vescovile, mentre Montferrand fu fondata nel Medioevo come città comitale indipendente. I loro diversi impianti urbani caratterizzano ancora la capitale dell’Alvernia. Il monumento più evidente del centro è la cattedrale di Notre-Dame-de-l’Assomption, la cui costruzione iniziò nel XIII secolo e proseguì fino al XIX. Il colore scuro deriva dalla trachite, una roccia vulcanica estratta nella regione. Poco distante si apre Place de Jaude, la piazza principale circondata da statue monumentali e vie commerciali. L’antica Montferrand conserva palazzi rinascimentali e un reticolo medievale. L’industria moderna è legata a Michelin, fondata a Clermont nel 1889.",
    "back": "Torna in Alvernia-Rodano-Alpi"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankrijk",
    "title": "Clermont-Ferrand – gotische kathedraal van zwart vulkanisch gesteente | Europe Explorer",
    "description": "Clermont-Ferrand ontstond uit twee historische kernen en boven de daken verrijst een gotische kathedraal van donker vulkanisch gesteente. De stad verbindt middeleeuwse straten, universiteitsleven en een industriële geschiedenis die nauw samenhangt met Michelin.",
    "kicker": "Een stad van donkere lava, oude stegen en een vulkanische horizon",
    "lead": "Clermont-Ferrand ontstond uit twee historische kernen en boven de daken verrijst een gotische kathedraal van donker vulkanisch gesteente. De stad verbindt middeleeuwse straten, universiteitsleven en een industriële geschiedenis die nauw samenhangt met Michelin.",
    "support": "De kaart leidt van de Notre-Dame-de-l’Assomption-kathedraal via Place de Jaude naar het oude Montferrand, met monumenten en uitzichten op de Puy-de-Dôme.",
    "cta": "Ontdek op de kaart Clermont-Ferrand",
    "factLabel": "Wist je dat?",
    "fact": "De Notre-Dame-de-l’Assomption-kathedraal is gebouwd van donker vulkanisch gesteente uit de omgeving van Clermont-Ferrand.",
    "storyTitle": "Tussen de zwarte kathedraal en de vulkaanketen",
    "imageAlt": "Notre-Dame-de-l’Assomption Cathedral in black volcanic stone",
    "story": "Clermont-Ferrand ontstond uit de samenvoeging van twee historische steden: Clermont groeide rond de bisschopszetel en Montferrand werd in de middeleeuwen gesticht als zelfstandige grafelijke stad. Hun verschillende stratenpatronen bepalen nog altijd de hoofdstad van de Auvergne. Het opvallendste monument in het centrum is de Notre-Dame-de-l’Assomption-kathedraal. De bouw begon in de dertiende eeuw en ging door tot in de negentiende eeuw. De donkere kleur komt van trachiet, vulkanisch gesteente dat in de omgeving werd gewonnen. Vlakbij ligt Place de Jaude, het belangrijkste plein met monumentale beelden en winkelstraten. Het oude Montferrand bewaart renaissancehuizen en een middeleeuws stratenplan.",
    "back": "Terug naar Auvergne-Rhône-Alpes"
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const cityName='Clermont-Ferrand';const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]};const breadcrumb='<div class="crumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> › <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> › '+esc(cityName)+'</div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="license">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><article><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section><section>${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${REGION_PATH}">${esc(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
