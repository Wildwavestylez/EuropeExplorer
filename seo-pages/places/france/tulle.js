import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/tulle"
const DESTINATION_ID="fr-tulle"
const CENTER={"lat":"45.2680283","lon":"1.7709016","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://upload.wikimedia.org/wikipedia/commons/5/5e/Tulle_2207.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Tulle_2207.jpg","author":"Vassil","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/File:Tulle_2207.jpg","width":2268,"height":1469}
const REGION_PATH="/places/france/nouvelle-aquitaine"
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Tulle","Tulle, France","Tulle, Corrèze","Tulle, Nouvelle-Aquitaine"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Nová Akvitánie",
    "country": "Francie",
    "title": "Tulle – Katedrála a řemeslné dědictví údolí Corrèze | Europe Explorer",
    "description": "Poznejte Tulle: katedrálu Notre-Dame, krajku poinct de Tulle a tradici výroby zbraní i akordeonů.",
    "kicker": "Město sevřené v údolí Corrèze",
    "lead": "Tulle se zvedá po svazích nad řekou Corrèze; jeho příběh spojuje středověkou katedrálu s průmyslovými a řemeslnými tradicemi.",
    "support": "Mapa se otevře u katedrály Notre-Dame v historickém centru; další cíle vybírá geografická síť Europe Exploreru.",
    "cta": "Prozkoumat Tulle na mapě",
    "storyTitle": "Od biskupského sídla k městu řemesel",
    "factLabel": "Věděli jste?",
    "fact": "Stavba katedrály Notre-Dame začala roku 1103 a Tulle se stalo biskupským sídlem v roce 1317.",
    "imageAlt": "Náměstí před katedrálou Notre-Dame v Tulle",
    "back": "Zpět do Nové Akvitánie",
    "story": "Tulle se rozvíjelo v úzkém údolí Corrèze, kde se domy a uličky skládají na svazích nad řekou. Nejvýraznější dominantou starého města je katedrála Notre-Dame, jejíž stavba začala roku 1103 na místě staršího kláštera. Roku 1317 se Tulle stalo sídlem biskupství a chrám získal novou roli i podobu. Jeho původní románský plán se během staletí proměňoval; dnešní vysoká věž patří k nejvýraznějším v Limousinu. Revoluce přinesla dramatický zlom: roku 1793 byla katedrála znesvěcena a využita jako kovárna zbrojní manufaktury. Plán na její úplné zboření se podařilo odvrátit, ale ztratila chór i příčnou loď. Tulle je také městem řemesel a výroby: proslulo ručně dělanou krajkou poinct de Tulle, výrobou zbraní i akordeonů. Tyto tradice dávají údolnímu městu osobitou průmyslovou a kulturní paměť."
  },
  "de": {
    "locale": "de_DE",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankreich",
    "title": "Tulle – Kathedrale und Handwerkstradition im Corrèze-Tal | Europe Explorer",
    "description": "Entdecken Sie Tulle: die Kathedrale Notre-Dame, die Spitze Poinct de Tulle und die Tradition der Waffen- und Akkordeonherstellung.",
    "kicker": "Eine Stadt im Tal der Corrèze",
    "lead": "Tulle steigt an den Hängen über der Corrèze empor; seine Geschichte verbindet eine mittelalterliche Kathedrale mit industriellem und handwerklichem Erbe.",
    "support": "Die Karte öffnet sich an der Kathedrale Notre-Dame in der Altstadt; weitere Ziele wählt das geografische Netzwerk von Europe Explorer.",
    "cta": "Tulle auf der Karte entdecken",
    "storyTitle": "Vom Bischofssitz zur Handwerkerstadt",
    "factLabel": "Schon gewusst?",
    "fact": "Der Bau der Kathedrale Notre-Dame begann 1103; 1317 wurde Tulle zum Bischofssitz erhoben.",
    "imageAlt": "Der Platz vor der Kathedrale Notre-Dame in Tulle",
    "back": "Zurück nach Nouvelle-Aquitaine",
    "story": "Tulle entwickelte sich im engen Tal der Corrèze, wo Häuser und Gassen an den Hängen über dem Fluss liegen. Das markanteste Bauwerk der Altstadt ist die Kathedrale Notre-Dame. Ihr Bau begann 1103 an der Stelle eines älteren Klosters. 1317 wurde Tulle zum Bischofssitz erhoben, und die Kirche erhielt eine neue Bedeutung. Der ursprünglich romanische Grundriss wurde im Laufe der Jahrhunderte verändert; ihr hoher Turm zählt zu den auffälligsten im Limousin. Die Französische Revolution brachte einen tiefen Einschnitt: 1793 wurde die Kathedrale entweiht und als Schmiede der Waffenmanufaktur genutzt. Ein Plan zum vollständigen Abriss konnte verhindert werden, doch Chor und Querschiff gingen verloren."
  },
  "en": {
    "locale": "en_GB",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Tulle – A cathedral and craft heritage in the Corrèze valley | Europe Explorer",
    "description": "Discover Tulle: Notre-Dame Cathedral, poinct de Tulle lace and a legacy of arms-making and accordion craft.",
    "kicker": "A town set in the Corrèze valley",
    "lead": "Tulle climbs the slopes above the Corrèze; its story links a medieval cathedral with distinctive industrial and craft traditions.",
    "support": "The map opens at Notre-Dame Cathedral in the historic centre; nearby destinations come from Europe Explorer’s geographic network.",
    "cta": "Explore Tulle on the map",
    "storyTitle": "From bishop’s seat to town of makers",
    "factLabel": "Did you know?",
    "fact": "Work on Notre-Dame Cathedral began in 1103, and Tulle became a bishop’s seat in 1317.",
    "imageAlt": "The square in front of Notre-Dame Cathedral in Tulle",
    "back": "Back to Nouvelle-Aquitaine",
    "story": "Tulle grew in the narrow valley of the Corrèze, where streets and houses climb the slopes above the river. The old town’s most striking landmark is Notre-Dame Cathedral, begun in 1103 on the site of an earlier monastery. In 1317 Tulle became the seat of a bishopric, giving the church a new status. Its original Romanesque plan changed over the centuries, and the tall bell tower remains one of the most recognisable in Limousin. The French Revolution brought a dramatic interruption: in 1793 the cathedral was desecrated and turned into a forge for the town’s arms manufactory. A later plan to demolish the building stone by stone was abandoned after local protest, although the choir and transept were lost. Tulle is also a town of skilled making."
  },
  "es": {
    "locale": "es_ES",
    "region": "Nueva Aquitania",
    "country": "Francia",
    "title": "Tulle – Catedral y tradiciones artesanas en el valle del Corrèze | Europe Explorer",
    "description": "Descubre Tulle: la catedral de Notre-Dame, el encaje poinct de Tulle y la tradición de fabricar armas y acordeones.",
    "kicker": "Una ciudad en el valle del Corrèze",
    "lead": "Tulle asciende por las laderas sobre el Corrèze; su historia une una catedral medieval con tradiciones industriales y artesanales singulares.",
    "support": "El mapa se abre junto a la catedral de Notre-Dame en el centro histórico; la red geográfica de Europe Explorer selecciona otros destinos cercanos.",
    "cta": "Explorar Tulle en el mapa",
    "storyTitle": "De sede episcopal a ciudad de oficios",
    "factLabel": "¿Sabías que…?",
    "fact": "La construcción de Notre-Dame comenzó en 1103 y Tulle se convirtió en sede episcopal en 1317.",
    "imageAlt": "La plaza frente a la catedral de Notre-Dame en Tulle",
    "back": "Volver a Nueva Aquitania",
    "story": "Tulle creció en el estrecho valle del Corrèze, donde las calles y las casas trepan por las laderas sobre el río. El monumento más destacado del casco antiguo es la catedral de Notre-Dame, cuya construcción comenzó en 1103 sobre el emplazamiento de un monasterio anterior. En 1317 Tulle se convirtió en sede episcopal y el templo adquirió una nueva función. Su planta románica original fue transformándose con los siglos; el alto campanario sigue siendo uno de los más reconocibles del Lemosín. La Revolución francesa supuso una ruptura dramática: en 1793 la catedral fue profanada y convertida en fragua de la manufactura de armas local. Un proyecto posterior para desmontarla piedra a piedra se abandonó tras las protestas, aunque se perdieron el coro y el transepto."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Tulle – Cathédrale et savoir-faire dans la vallée de la Corrèze | Europe Explorer",
    "description": "Découvrez Tulle : la cathédrale Notre-Dame, la dentelle du poinct de Tulle et les traditions de l’armurerie et de l’accordéon.",
    "kicker": "Une ville accrochée à la vallée de la Corrèze",
    "lead": "Tulle s’étage sur les pentes au-dessus de la Corrèze ; son histoire associe une cathédrale médiévale à des traditions artisanales et industrielles.",
    "support": "La carte s’ouvre sur la cathédrale Notre-Dame dans le centre ancien ; les autres destinations viennent du réseau géographique d’Europe Explorer.",
    "cta": "Explorer Tulle sur la carte",
    "storyTitle": "D’un siège épiscopal à une ville de métiers",
    "factLabel": "Le saviez-vous ?",
    "fact": "La construction de Notre-Dame commence en 1103 et Tulle devient siège épiscopal en 1317.",
    "imageAlt": "La place devant la cathédrale Notre-Dame de Tulle",
    "back": "Retour en Nouvelle-Aquitaine",
    "story": "Tulle s’est développée dans l’étroite vallée de la Corrèze, où les rues et les maisons s’accrochent aux pentes au-dessus de la rivière. Le monument majeur du centre ancien est la cathédrale Notre-Dame, dont la construction commence en 1103 sur le site d’une ancienne abbaye. En 1317, Tulle devient siège épiscopal et l’église acquiert un nouveau statut. Son plan roman d’origine évolue au fil des siècles ; son haut clocher reste l’un des plus remarquables du Limousin. La Révolution française provoque une rupture brutale : en 1793, la cathédrale est profanée et transformée en forge pour la manufacture d’armes. Un projet de démolition pierre par pierre est ensuite abandonné après la protestation des habitants, mais le chœur et le transept disparaissent."
  },
  "it": {
    "locale": "it_IT",
    "region": "Nuova Aquitania",
    "country": "Francia",
    "title": "Tulle – Cattedrale e tradizioni artigiane nella valle della Corrèze | Europe Explorer",
    "description": "Scopri Tulle: la cattedrale di Notre-Dame, il pizzo poinct de Tulle e la tradizione di armi e fisarmoniche.",
    "kicker": "Una città nella valle della Corrèze",
    "lead": "Tulle sale sui pendii sopra la Corrèze; la sua storia unisce una cattedrale medievale a tradizioni artigianali e industriali.",
    "support": "La mappa si apre sulla cattedrale di Notre-Dame nel centro storico; gli altri luoghi sono selezionati dalla rete geografica di Europe Explorer.",
    "cta": "Esplora Tulle sulla mappa",
    "storyTitle": "Da sede vescovile a città di mestieri",
    "factLabel": "Lo sapevi?",
    "fact": "La costruzione di Notre-Dame iniziò nel 1103 e Tulle divenne sede vescovile nel 1317.",
    "imageAlt": "La piazza davanti alla cattedrale di Notre-Dame a Tulle",
    "back": "Torna in Nuova Aquitania",
    "story": "Tulle si sviluppò nella stretta valle della Corrèze, dove case e vicoli salgono sui pendii sopra il fiume. Il monumento più riconoscibile del centro antico è la cattedrale di Notre-Dame, la cui costruzione iniziò nel 1103 sul sito di un precedente monastero. Nel 1317 Tulle divenne sede vescovile e la chiesa assunse un nuovo ruolo. L’impianto romanico originario fu trasformato nel corso dei secoli; l’alto campanile resta uno dei più notevoli del Limousin. La Rivoluzione francese segnò una svolta drammatica: nel 1793 la cattedrale fu profanata e trasformata in fucina per la manifattura d’armi cittadina. Un successivo progetto di demolizione pietra per pietra fu abbandonato dopo le proteste degli abitanti, ma il coro e il transetto andarono perduti."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankrijk",
    "title": "Tulle – Kathedraal en ambachtelijk erfgoed in de Corrèzevallei | Europe Explorer",
    "description": "Ontdek Tulle: de Notre-Damekathedraal, het kantwerk poinct de Tulle en de traditie van wapen- en accordeonproductie.",
    "kicker": "Een stad in het dal van de Corrèze",
    "lead": "Tulle klimt tegen de hellingen boven de Corrèze op; de geschiedenis verbindt een middeleeuwse kathedraal met industriële en ambachtelijke tradities.",
    "support": "De kaart opent bij de Notre-Damekathedraal in het historische centrum; andere bestemmingen komen uit het geografische netwerk van Europe Explorer.",
    "cta": "Ontdek Tulle op de kaart",
    "storyTitle": "Van bisschopszetel tot ambachtsstad",
    "factLabel": "Wist je dat?",
    "fact": "De bouw van de Notre-Damekathedraal begon in 1103; in 1317 werd Tulle een bisschopszetel.",
    "imageAlt": "Het plein voor de Notre-Damekathedraal in Tulle",
    "back": "Terug naar Nouvelle-Aquitaine",
    "story": "Tulle groeide in het smalle dal van de Corrèze, waar straten en huizen tegen de hellingen boven de rivier liggen. Het opvallendste monument van de oude stad is de Notre-Damekathedraal, waarvan de bouw in 1103 begon op de plek van een ouder klooster. In 1317 werd Tulle een bisschopszetel en kreeg de kerk een nieuwe betekenis. Het oorspronkelijke romaanse grondplan veranderde door de eeuwen heen; de hoge klokkentoren is nog altijd een van de herkenbaarste van de Limousin. De Franse Revolutie bracht een ingrijpende breuk: in 1793 werd de kathedraal ontwijd en ingericht als smidse voor de plaatselijke wapenfabriek. Een later plan om het gebouw steen voor steen af te breken werd na protest van inwoners ingetrokken, maar koor en transept gingen verloren."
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
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${esc(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head>
<body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><div class="hero-action"><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>
<section class="explore">${discovery}</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}

export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
