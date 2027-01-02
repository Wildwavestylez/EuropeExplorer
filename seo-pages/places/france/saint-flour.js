import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/saint-flour"
const DESTINATION_ID="fr-saint-flour"
const CENTER={"lat":"45.033611","lon":"3.092778","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
// Wikimedia Commons attribution verified: Daniel VILLAFRUELA, CC BY-SA 3.0.
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Saint_Flour-Ville_haute.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Saint_Flour-Ville_haute.jpg","author":"Daniel VILLAFRUELA","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":3264,"height":2448}
const REGION_PATH="/places/france/auvergne-rhone-alpes"
const COUNTRY_PATH="/places/france"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Saint-Flour","Saint-Flour, France","Saint-Flour, Cantal","Saint-Flour, Auvergne","Saint-Flour, Auvergne-Rhône-Alpes"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francie",
    "title": "Saint-Flour – středověké město na sopečném čediči | Europe Explorer",
    "description": "Město na čedičovém ostrohu nad údolím Ander.",
    "kicker": "Město na čedičovém ostrohu nad údolím Ander",
    "lead": "Saint-Flour se zvedá na temeni dávného lávového proudu. Jeho kamenné ulice, gotická katedrála a hradby vyprávějí příběh někdejšího duchovního centra Haute-Auvergne.",
    "support": "Mapa vás zavede na Place d’Armes, ke katedrále Saint-Pierre, do starého města a k vyhlídkám z okraje čedičového ostrohu.",
    "cta": "Prozkoumat Saint-Flour na mapě",
    "storyTitle": "Město vystavěné na lávě",
    "factLabel": "Věděli jste?",
    "fact": "Saint-Flour leží na mohutném čedičovém výběžku, který vznikl proudem lávy ze sopečného masivu Cantal.",
    "imageAlt": "Horní město Saint-Flour s historickými hradbami",
    "back": "Zpět do Auvergne-Rhône-Alpes",
    "story": "Saint-Flour vyrůstalo na čedičovém ostrohu, který vytvořil dávný lávový proud a který se zvedá nad údolím řeky Ander. Tmavá skála dala městu přirozenou obranu i výraznou siluetu, zatímco hradby a staré brány připomínají jeho strategickou polohu na cestách Haute-Auvergne. Od 14. století se Saint-Flour stalo významným církevním centrem a sídlem biskupství. Nad Place d’Armes stojí katedrála Saint-Pierre, gotická stavba budovaná v letech 1398 až 1466, jejíž dvě věže dominují hornímu městu. V okolních ulicích se dochovaly měšťanské domy, někdejší tržiště Halle aux Bleds i stopy opevnění, které lze sledovat při procházce po okraji skalního plató. Místní muzea připomínají dějiny Haute-Auvergne i sběratelskou vášeň Alfreda Douëta. Saint-Flour tak není jen vyhlídkou na sopečnou krajinu Cantal: jeho městská struktura stále ukazuje, jak se středověké sídlo přizpůsobilo neobvyklému přírodnímu podloží."
  },
  "de": {
    "locale": "de_DE",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankreich",
    "title": "Saint-Flour – die mittelalterliche Stadt auf vulkanischem Basalt | Europe Explorer",
    "description": "Eine Stadt auf Basalt über dem Ander-Tal.",
    "kicker": "Eine Stadt auf Basalt über dem Ander-Tal",
    "lead": "Saint-Flour liegt auf dem Rücken eines uralten Lavastroms. Gassen aus dunklem Stein, eine gotische Kathedrale und Reste der Stadtmauer erzählen von seiner einstigen Bedeutung in der Haute-Auvergne.",
    "support": "Die Karte führt zum Place d’Armes, zur Kathedrale Saint-Pierre, durch die Oberstadt und zu den Aussichtspunkten am Rand des Basaltplateaus.",
    "cta": "Saint-Flour auf der Karte entdecken",
    "storyTitle": "Eine Stadt, die auf Lava gebaut wurde",
    "factLabel": "Schon gewusst?",
    "fact": "Saint-Flour steht auf einem mächtigen Basaltvorsprung, der durch einen Lavastrom aus dem Vulkanmassiv des Cantal entstand.",
    "imageAlt": "Die Oberstadt von Saint-Flour mit ihren historischen Befestigungsmauern",
    "back": "Zurück nach Auvergne-Rhône-Alpes",
    "story": "Saint-Flour entstand auf einem Basaltsporn, den ein uralter Lavastrom formte und der sich über dem Tal des Flusses Ander erhebt. Das dunkle Gestein bot natürlichen Schutz und prägt bis heute die Silhouette der Stadt; Mauern und alte Stadttore erinnern an ihre strategische Lage an den Wegen der Haute-Auvergne. Seit dem 14. Jahrhundert entwickelte sich Saint-Flour zu einem bedeutenden kirchlichen Zentrum und Bischofssitz. Über dem Place d’Armes erhebt sich die Kathedrale Saint-Pierre, ein gotischer Bau, der zwischen 1398 und 1466 errichtet wurde und mit seinen Türmen die Oberstadt beherrscht. In den umliegenden Gassen sind Bürgerhäuser, die ehemalige Markthalle Halle aux Bleds und Spuren der Befestigung erhalten geblieben. Ein Spaziergang entlang des Plateaurands verbindet diese Bauwerke mit weiten Ausblicken auf das Cantal. Die Museen der Stadt bewahren die Geschichte der Haute-Auvergne und die Sammlungen von Alfred Douët. Saint-Flour ist damit weit mehr als ein Aussichtspunkt in einer Vulkanlandschaft: Der Stadtgrundriss zeigt bis heute, wie sich eine mittelalterliche Siedlung an einen ungewöhnlichen geologischen Untergrund anpasste."
  },
  "en": {
    "locale": "en_GB",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Saint-Flour – the medieval town built on volcanic basalt | Europe Explorer",
    "description": "A town on a basalt ridge above the Ander valley.",
    "kicker": "A town on a basalt ridge above the Ander valley",
    "lead": "Saint-Flour stands on the crest of an ancient lava flow. Its dark-stone streets, Gothic cathedral and surviving fortifications reveal the former religious importance of the Haute-Auvergne.",
    "support": "The map leads to Place d’Armes, Saint-Pierre Cathedral, the upper town and viewpoints along the edge of the basalt plateau.",
    "cta": "Explore Saint-Flour on the map",
    "storyTitle": "A town shaped by ancient lava",
    "factLabel": "Did you know?",
    "fact": "Saint-Flour occupies a high basalt outcrop formed by a lava flow from the volcanic Cantal massif.",
    "imageAlt": "The upper town of Saint-Flour and its historic walls",
    "back": "Back to Auvergne-Rhône-Alpes",
    "story": "Saint-Flour grew on a basalt spur formed by an ancient lava flow, rising above the valley of the Ander. The dark rock provided a natural defensive position and gives the town its distinctive outline, while surviving walls and old gates recall its strategic place on routes across the Haute-Auvergne. From the fourteenth century, Saint-Flour became an important religious centre and the seat of a bishopric. Above Place d’Armes stands Saint-Pierre Cathedral, a Gothic building constructed between 1398 and 1466 whose towers dominate the upper town. Nearby streets preserve merchant houses, the former Halle aux Bleds market hall and traces of the old defences. A walk around the edge of the basalt plateau links these historic details with broad views towards the Cantal mountains. The town’s museums explore the history of the Haute-Auvergne and the collections assembled by Alfred Douët. Saint-Flour is therefore more than a viewpoint over volcanic scenery: its streets and fortifications still show how a medieval community adapted to an unusual landscape of solidified lava."
  },
  "es": {
    "locale": "es_ES",
    "region": "Auvernia-Ródano-Alpes",
    "country": "Francia",
    "title": "Saint-Flour – la ciudad medieval construida sobre basalto volcánico | Europe Explorer",
    "description": "Una ciudad sobre una cresta de basalto junto al valle del Ander.",
    "kicker": "Una ciudad sobre una cresta de basalto junto al valle del Ander",
    "lead": "Saint-Flour ocupa la parte alta de una antigua colada de lava. Sus calles de piedra oscura, su catedral gótica y sus fortificaciones conservadas evocan la importancia religiosa de la Haute-Auvergne.",
    "support": "El mapa conduce a la Place d’Armes, la catedral de Saint-Pierre, la ciudad alta y los miradores del borde de la meseta basáltica.",
    "cta": "Explorar Saint-Flour en el mapa",
    "storyTitle": "Una ciudad modelada por la lava",
    "factLabel": "¿Sabías que…?",
    "fact": "Saint-Flour se alza sobre un promontorio de basalto formado por una colada de lava del macizo volcánico de Cantal.",
    "imageAlt": "La ciudad alta de Saint-Flour y sus murallas históricas",
    "back": "Volver a Auvernia-Ródano-Alpes",
    "story": "Saint-Flour nació sobre un espolón de basalto creado por una antigua colada de lava que domina el valle del río Ander. La roca oscura ofrecía una defensa natural y define todavía la silueta de la ciudad; las murallas y las antiguas puertas recuerdan su posición estratégica en las rutas de la Haute-Auvergne. Desde el siglo XIV, Saint-Flour se convirtió en un importante centro religioso y sede episcopal. Sobre la Place d’Armes se levanta la catedral de Saint-Pierre, un edificio gótico construido entre 1398 y 1466 cuyas torres dominan la ciudad alta. Las calles cercanas conservan casas burguesas, la antigua Halle aux Bleds y vestigios de las fortificaciones. Un paseo por el borde de la meseta basáltica combina estos testimonios históricos con amplias vistas hacia las montañas de Cantal. Los museos locales cuentan la historia de la Haute-Auvergne y muestran las colecciones reunidas por Alfred Douët. Saint-Flour es mucho más que un mirador sobre un paisaje volcánico: su trazado urbano revela cómo una comunidad medieval se adaptó a un terreno geológico singular."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Saint-Flour – la cité médiévale bâtie sur le basalte volcanique | Europe Explorer",
    "description": "Une ville sur un éperon de basalte au-dessus de l’Ander.",
    "kicker": "Une ville sur un éperon de basalte au-dessus de l’Ander",
    "lead": "Saint-Flour occupe le sommet d’une ancienne coulée de lave. Ses ruelles de pierre sombre, sa cathédrale gothique et ses fortifications racontent l’importance religieuse de la Haute-Auvergne.",
    "support": "La carte mène à la place d’Armes, à la cathédrale Saint-Pierre, dans la ville haute et vers les belvédères du plateau basaltique.",
    "cta": "Explorer Saint-Flour sur la carte",
    "storyTitle": "Une ville façonnée par la lave",
    "factLabel": "Le saviez-vous ?",
    "fact": "Saint-Flour est installée sur un puissant promontoire basaltique formé par une coulée de lave du massif volcanique du Cantal.",
    "imageAlt": "La ville haute de Saint-Flour et ses remparts historiques",
    "back": "Retour en Auvergne-Rhône-Alpes",
    "story": "Saint-Flour s’est développée sur un éperon basaltique façonné par une ancienne coulée de lave, au-dessus de la vallée de l’Ander. La roche sombre offrait une défense naturelle et dessine encore la silhouette de la ville ; les remparts et les anciennes portes rappellent sa position stratégique sur les chemins de la Haute-Auvergne. À partir du XIVe siècle, Saint-Flour devient un centre religieux majeur et le siège d’un évêché. Au-dessus de la place d’Armes se dresse la cathédrale Saint-Pierre, édifice gothique construit entre 1398 et 1466, dont les tours dominent la ville haute. Les rues voisines conservent des maisons anciennes, l’ancienne halle aux blés et des traces des fortifications. Un parcours au bord du plateau basaltique relie ces témoignages à de vastes vues sur les monts du Cantal. Les musées racontent l’histoire de la Haute-Auvergne et présentent les collections réunies par Alfred Douët. Saint-Flour n’est donc pas seulement un belvédère sur un paysage volcanique : son urbanisme montre comment une cité médiévale s’est adaptée à un relief géologique singulier."
  },
  "it": {
    "locale": "it_IT",
    "region": "Alvernia-Rodano-Alpi",
    "country": "Francia",
    "title": "Saint-Flour – la città medievale sul basalto vulcanico | Europe Explorer",
    "description": "Una città su una cresta di basalto sopra la valle dell’Ander.",
    "kicker": "Una città su una cresta di basalto sopra la valle dell’Ander",
    "lead": "Saint-Flour sorge sulla sommità di un’antica colata lavica. Le strade di pietra scura, la cattedrale gotica e le fortificazioni raccontano il passato religioso dell’Alta Alvernia.",
    "support": "La mappa conduce a Place d’Armes, alla cattedrale di Saint-Pierre, nella città alta e ai punti panoramici sul bordo dell’altopiano basaltico.",
    "cta": "Esplora Saint-Flour sulla mappa",
    "storyTitle": "Una città modellata dalla lava",
    "factLabel": "Lo sapevi?",
    "fact": "Saint-Flour occupa un alto sperone di basalto formato da una colata lavica del massiccio vulcanico del Cantal.",
    "imageAlt": "La città alta di Saint-Flour con le sue mura storiche",
    "back": "Torna in Alvernia-Rodano-Alpi",
    "story": "Saint-Flour si sviluppò su uno sperone basaltico creato da un’antica colata lavica, sopra la valle del fiume Ander. La roccia scura offriva una difesa naturale e definisce ancora il profilo della città; mura e antiche porte ricordano la sua posizione strategica lungo le vie dell’Alta Alvernia. Dal XIV secolo Saint-Flour divenne un importante centro religioso e sede vescovile. Sopra Place d’Armes si innalza la cattedrale di Saint-Pierre, edificio gotico costruito tra il 1398 e il 1466, le cui torri dominano la città alta. Le strade vicine conservano case storiche, l’antica Halle aux Bleds e tracce delle fortificazioni. Una passeggiata lungo il margine dell’altopiano basaltico unisce questi luoghi a vaste vedute sui monti del Cantal. I musei locali raccontano la storia dell’Alta Alvernia e custodiscono le raccolte di Alfred Douët. Saint-Flour è quindi molto più di un belvedere su un paesaggio vulcanico: il suo tessuto urbano mostra come una comunità medievale si sia adattata a un terreno geologico insolito."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankrijk",
    "title": "Saint-Flour – de middeleeuwse stad op vulkanisch basalt | Europe Explorer",
    "description": "Een stad op een basaltkam boven de vallei van de Ander.",
    "kicker": "Een stad op een basaltkam boven de vallei van de Ander",
    "lead": "Saint-Flour ligt op de top van een oude lavastroom. De donkere stenen straten, gotische kathedraal en bewaard gebleven verdedigingswerken vertellen over de vroegere religieuze betekenis van de Haute-Auvergne.",
    "support": "De kaart leidt naar Place d’Armes, de kathedraal Saint-Pierre, de bovenstad en uitzichtpunten langs de rand van het basaltplateau.",
    "cta": "Ontdek Saint-Flour op de kaart",
    "storyTitle": "Een stad gevormd door oude lava",
    "factLabel": "Wist je dat?",
    "fact": "Saint-Flour ligt op een hoge basaltuitloper die is gevormd door een lavastroom uit het vulkanische massief van de Cantal.",
    "imageAlt": "De bovenstad van Saint-Flour met historische stadsmuren",
    "back": "Terug naar Auvergne-Rhône-Alpes",
    "story": "Saint-Flour ontwikkelde zich op een basaltuitloper die door een oude lavastroom werd gevormd, hoog boven de vallei van de rivier de Ander. Het donkere gesteente bood natuurlijke bescherming en bepaalt nog altijd het silhouet van de stad; muren en oude stadspoorten herinneren aan haar strategische ligging op de routes door de Haute-Auvergne. Vanaf de veertiende eeuw werd Saint-Flour een belangrijk religieus centrum en bisschopszetel. Boven Place d’Armes staat de kathedraal Saint-Pierre, een gotisch gebouw dat tussen 1398 en 1466 werd opgetrokken en met zijn torens de bovenstad beheerst. In de omliggende straten zijn oude burgerhuizen, de voormalige markthal Halle aux Bleds en sporen van de vestingwerken bewaard gebleven. Een wandeling langs de rand van het basaltplateau verbindt deze plekken met weidse uitzichten op de bergen van de Cantal. De musea vertellen de geschiedenis van de Haute-Auvergne en tonen de verzamelingen van Alfred Douët. Saint-Flour is zo meer dan een uitzichtpunt over vulkanisch landschap: het stratenplan laat zien hoe een middeleeuwse gemeenschap zich aan een bijzondere geologische ondergrond aanpaste."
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
