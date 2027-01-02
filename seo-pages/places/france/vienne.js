import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/vienne"
const DESTINATION_ID="fr-vienne"
const CENTER={"lat":"45.5254","lon":"4.8784","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
// Wikimedia Commons attribution verified: Zairon, CC BY-SA 4.0.
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Vienne_Mont_Pipet_Vue_sur_le_Th%C3%A9%C3%A2tre_romain_2.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Vienne_Mont_Pipet_Vue_sur_le_Th%C3%A9%C3%A2tre_romain_2.jpg","author":"Zairon","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":4534,"height":2293}
const REGION_PATH="/places/france/auvergne-rhone-alpes"
const COUNTRY_PATH="/places/france"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Vienne","Vienne, France","Vienne, Isère","Vienne, Rhône","Vienne, Auvergne-Rhône-Alpes"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francie",
    "title": "Vienne – římské dědictví a divadlo nad Rhônou | Europe Explorer",
    "description": "Římské město Allobrogů nad údolím Rhôny.",
    "kicker": "Římské město Allobrogů nad údolím Rhôny",
    "lead": "Vienne patřilo k nejvýznamnějším městům římské Galie. Dodnes tu stojí antické divadlo, chrám Augusta a Livie i středověká katedrála Saint-Maurice, které společně vyprávějí příběh města na Rhôně.",
    "support": "Mapa vás provede od antického divadla přes chrám Augusta a Livie a staré uličky až ke katedrále Saint-Maurice a nábřeží Rhôny.",
    "cta": "Prozkoumat Vienne na mapě",
    "storyTitle": "Od hlavního města Allobrogů k římské Vienne",
    "factLabel": "Věděli jste?",
    "fact": "Římské divadlo ve Vienne bylo postaveno kolem let 40–50 n. l. a jeho hlediště pojalo přibližně 13 000 diváků.",
    "imageAlt": "Římské divadlo ve Vienne při pohledu z vrchu Mont Pipet",
    "back": "Zpět do Auvergne-Rhône-Alpes",
    "story": "Vienne bylo už před příchodem Římanů významným sídlem Allobrogů a roku 66 př. n. l. se proměnilo v bohaté římské město. Díky poloze na Rhôně se stalo důležitým centrem obchodu a spojnicí mezi Středomořím a vnitrozemím, které soupeřilo i se sousedním Lugdunem, dnešním Lyonem. Nejvýraznější antickou památkou je divadlo opřené o svah kopce Pipet. Vzniklo kolem let 40 až 50 n. l., mělo kapacitu asi 13 000 diváků a patřilo k největším městským divadlům římské Galie. Po staletích zapomnění bylo znovu odkryto na začátku 20. století a po obnově se vrátilo kulturnímu životu; od roku 1981 hostí festival Jazz à Vienne. Na náměstí Charles-de-Gaulle stojí chrám Augusta a Livie, jehož nejstarší části se datují přibližně do let 20 až 10 př. n. l. Zachování vděčí přestavbě na kostel v pozdní antice."
  },
  "de": {
    "locale": "de_DE",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankreich",
    "title": "Vienne – römisches Erbe und Theater über der Rhône | Europe Explorer",
    "description": "Die Römerstadt der Allobroger über dem Rhône-Tal.",
    "kicker": "Die Römerstadt der Allobroger über dem Rhône-Tal",
    "lead": "Vienne gehörte zu den bedeutendsten Städten des römischen Galliens. Bis heute prägen das antike Theater, der Tempel des Augustus und der Livia sowie die mittelalterliche Kathedrale Saint-Maurice das Stadtbild am Rhône-Ufer.",
    "support": "Die Karte führt vom antiken Theater über den Tempel des Augustus und der Livia und die Altstadt bis zur Kathedrale Saint-Maurice und zum Rhône-Ufer.",
    "cta": "Vienne auf der Karte entdecken",
    "storyTitle": "Von der Hauptstadt der Allobroger zum römischen Vienne",
    "factLabel": "Schon gewusst?",
    "fact": "Das römische Theater von Vienne wurde um 40–50 n. Chr. erbaut und bot Platz für ungefähr 13.000 Zuschauer.",
    "imageAlt": "Das römische Theater von Vienne, gesehen vom Mont Pipet",
    "back": "Zurück nach Auvergne-Rhône-Alpes",
    "story": "Vienne war bereits vor der römischen Eroberung ein bedeutender Ort der Allobroger und entwickelte sich ab 66 v. Chr. zu einer wohlhabenden römischen Stadt. Durch seine Lage an der Rhône wurde es zu einem wichtigen Handelszentrum und zu einer Verbindung zwischen dem Mittelmeerraum und dem Hinterland; zeitweise konkurrierte es sogar mit dem benachbarten Lugdunum, dem heutigen Lyon. Das eindrucksvollste antike Bauwerk ist das Theater am Hang des Mont Pipet. Es entstand um 40 bis 50 n. Chr., fasste etwa 13.000 Zuschauer und gehörte zu den größten Stadttheatern des römischen Galliens. Nach Jahrhunderten der Überdeckung wurde es Anfang des 20. Jahrhunderts wiederentdeckt und restauriert. Seit 1981 ist es Schauplatz des Festivals Jazz à Vienne."
  },
  "en": {
    "locale": "en_GB",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Vienne – Roman heritage and theatre above the Rhône | Europe Explorer",
    "description": "The Roman city of the Allobroges above the Rhône.",
    "kicker": "The Roman city of the Allobroges above the Rhône",
    "lead": "Vienne was one of the most important cities of Roman Gaul. Its ancient theatre, the Temple of Augustus and Livia, and the medieval Cathedral of Saint-Maurice still tell the story of this Rhône-side city.",
    "support": "The map guides you from the ancient theatre to the Temple of Augustus and Livia, through the old streets and on to Saint-Maurice Cathedral and the Rhône riverfront.",
    "cta": "Explore Vienne on the map",
    "storyTitle": "From the Allobroges’ capital to Roman Vienne",
    "factLabel": "Did you know?",
    "fact": "Vienne’s Roman theatre was built around AD 40–50 and could hold approximately 13,000 spectators.",
    "imageAlt": "The Roman theatre of Vienne viewed from Mont Pipet",
    "back": "Back to Auvergne-Rhône-Alpes",
    "story": "Before Roman rule, Vienne was an important centre of the Allobroges; in 66 BC it became a wealthy Roman city. Its position on the Rhône made it a major trading centre and a link between the Mediterranean and the interior, at times rivaling nearby Lugdunum, modern Lyon. The most striking ancient monument is the theatre built into the slope of Mont Pipet. Constructed around AD 40–50, it held about 13,000 spectators and was among the largest urban theatres in Roman Gaul. After centuries of abandonment it was rediscovered in the early twentieth century and restored for cultural use; since 1981 it has hosted the Jazz à Vienne festival. On Place Charles-de-Gaulle stands the Temple of Augustus and Livia, whose earliest phase dates to around 20–10 BC."
  },
  "es": {
    "locale": "es_ES",
    "region": "Auvernia-Ródano-Alpes",
    "country": "Francia",
    "title": "Vienne – patrimonio romano y teatro sobre el Ródano | Europe Explorer",
    "description": "La ciudad romana de los alóbroges sobre el valle del Ródano.",
    "kicker": "La ciudad romana de los alóbroges sobre el valle del Ródano",
    "lead": "Vienne fue una de las ciudades más importantes de la Galia romana. Su teatro antiguo, el templo de Augusto y Livia y la catedral medieval de Saint-Maurice siguen contando la historia de esta ciudad junto al Ródano.",
    "support": "El mapa conduce desde el teatro antiguo al templo de Augusto y Livia, atraviesa las calles históricas y llega a la catedral de Saint-Maurice y a la ribera del Ródano.",
    "cta": "Explorar Vienne en el mapa",
    "storyTitle": "De capital de los alóbroges a la Vienne romana",
    "factLabel": "¿Sabías que…?",
    "fact": "El teatro romano de Vienne se construyó hacia los años 40–50 d. C. y podía acoger a unos 13.000 espectadores.",
    "imageAlt": "El teatro romano de Vienne visto desde el monte Pipet",
    "back": "Volver a Auvernia-Ródano-Alpes",
    "story": "Antes de la conquista romana, Vienne ya era un centro importante de los alóbroges; en el año 66 a. C. se convirtió en una próspera ciudad romana. Su posición junto al Ródano la transformó en un núcleo comercial y en un enlace entre el Mediterráneo y el interior, hasta competir con la vecina Lugdunum, la actual Lyon. El monumento antiguo más destacado es el teatro construido en la ladera del monte Pipet. Se levantó hacia los años 40–50 d. C., tenía capacidad para unos 13.000 espectadores y fue uno de los mayores teatros urbanos de la Galia romana. Tras siglos de abandono, se redescubrió a comienzos del siglo XX y fue restaurado para recuperar su uso cultural; desde 1981 acoge el festival Jazz à Vienne."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Vienne – patrimoine romain et théâtre au-dessus du Rhône | Europe Explorer",
    "description": "La cité romaine des Allobroges au-dessus du Rhône.",
    "kicker": "La cité romaine des Allobroges au-dessus du Rhône",
    "lead": "Vienne fut l’une des villes majeures de la Gaule romaine. Son théâtre antique, le temple d’Auguste et de Livie et la cathédrale médiévale Saint-Maurice racontent encore l’histoire de cette cité du Rhône.",
    "support": "La carte mène du théâtre antique au temple d’Auguste et de Livie, traverse les rues anciennes et rejoint la cathédrale Saint-Maurice et les quais du Rhône.",
    "cta": "Explorer Vienne sur la carte",
    "storyTitle": "De la capitale des Allobroges à la Vienne romaine",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le théâtre romain de Vienne, construit vers 40–50 après J.-C., pouvait accueillir environ 13 000 spectateurs.",
    "imageAlt": "Le théâtre romain de Vienne vu depuis le mont Pipet",
    "back": "Retour en Auvergne-Rhône-Alpes",
    "story": "Avant la conquête romaine, Vienne était déjà un centre important des Allobroges ; en 66 av. J.-C., elle devient une cité romaine prospère. Sa position sur le Rhône en fait un carrefour commercial entre la Méditerranée et l’intérieur des terres, au point de rivaliser avec Lugdunum, l’actuelle Lyon. Le monument antique le plus spectaculaire est le théâtre adossé au versant du mont Pipet. Construit vers 40–50 après J.-C., il pouvait accueillir environ 13 000 spectateurs et comptait parmi les plus grands théâtres urbains de la Gaule romaine. Après des siècles d’abandon, il est redécouvert au début du XXe siècle puis restauré ; depuis 1981, il accueille le festival Jazz à Vienne. Sur la place Charles-de-Gaulle se dresse le temple d’Auguste et de Livie, dont la première phase remonte environ à 20–10 av. J.-C. Sa transformation en église durant l’Antiquité tardive a contribué à sa conservation. Le Moyen Âge est représenté par la cathédrale Saint-Maurice, édifiée par étapes du XIIe au début du XVIe siècle. En 1311–1312, Vienne accueille un concile majeur de l’Église. La ville offre ainsi une lecture rare du passage d’un centre gaulois et romain à une cité religieuse médiévale."
  },
  "it": {
    "locale": "it_IT",
    "region": "Alvernia-Rodano-Alpi",
    "country": "Francia",
    "title": "Vienne – patrimonio romano e teatro sopra il Rodano | Europe Explorer",
    "description": "La città romana degli Allobrogi sopra la valle del Rodano.",
    "kicker": "La città romana degli Allobrogi sopra la valle del Rodano",
    "lead": "Vienne fu una delle città più importanti della Gallia romana. Il teatro antico, il tempio di Augusto e Livia e la cattedrale medievale di Saint-Maurice raccontano ancora la storia di questa città sul Rodano.",
    "support": "La mappa conduce dal teatro antico al tempio di Augusto e Livia, attraversa le vie storiche e raggiunge la cattedrale di Saint-Maurice e le rive del Rodano.",
    "cta": "Esplora Vienne sulla mappa",
    "storyTitle": "Dalla capitale degli Allobrogi alla Vienne romana",
    "factLabel": "Lo sapevi?",
    "fact": "Il teatro romano di Vienne fu costruito intorno al 40–50 d.C. e poteva accogliere circa 13.000 spettatori.",
    "imageAlt": "Il teatro romano di Vienne visto dal monte Pipet",
    "back": "Torna in Alvernia-Rodano-Alpi",
    "story": "Prima della conquista romana, Vienne era già un importante centro degli Allobrogi; nel 66 a.C. divenne una prospera città romana. La posizione sul Rodano la trasformò in un nodo commerciale tra il Mediterraneo e l’entroterra, tanto da competere con la vicina Lugdunum, l’odierna Lione. Il monumento antico più imponente è il teatro costruito sul pendio del monte Pipet. Edificato intorno al 40–50 d.C., poteva ospitare circa 13.000 spettatori ed era uno dei maggiori teatri urbani della Gallia romana. Dopo secoli di abbandono fu riscoperto all’inizio del Novecento e restaurato per tornare a ospitare eventi culturali; dal 1981 è sede del festival Jazz à Vienne. In Place Charles-de-Gaulle si trova il tempio di Augusto e Livia, la cui prima fase risale circa al 20–10 a.C."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankrijk",
    "title": "Vienne – Romeins erfgoed en theater boven de Rhône | Europe Explorer",
    "description": "De Romeinse stad van de Allobroges boven de Rhône.",
    "kicker": "De Romeinse stad van de Allobroges boven de Rhône",
    "lead": "Vienne was een van de belangrijkste steden van Romeins Gallië. Het antieke theater, de tempel van Augustus en Livia en de middeleeuwse kathedraal Saint-Maurice vertellen nog altijd het verhaal van deze stad aan de Rhône.",
    "support": "De kaart leidt van het antieke theater naar de tempel van Augustus en Livia, door de oude straten en verder naar de kathedraal Saint-Maurice en de Rhône-oever.",
    "cta": "Ontdek Vienne op de kaart",
    "storyTitle": "Van hoofdstad van de Allobroges tot Romeins Vienne",
    "factLabel": "Wist je dat?",
    "fact": "Het Romeinse theater van Vienne werd rond 40–50 na Christus gebouwd en bood plaats aan ongeveer 13.000 toeschouwers.",
    "imageAlt": "Het Romeinse theater van Vienne gezien vanaf de Mont Pipet",
    "back": "Terug naar Auvergne-Rhône-Alpes",
    "story": "Voor de Romeinse verovering was Vienne al een belangrijk centrum van de Allobroges; in 66 v.Chr. werd het een welvarende Romeinse stad. De ligging aan de Rhône maakte het tot een handelscentrum en verbinding tussen de Middellandse Zee en het binnenland, en het kon wedijveren met het naburige Lugdunum, het huidige Lyon. Het indrukwekkendste antieke monument is het theater tegen de helling van de Mont Pipet. Het werd rond 40–50 na Christus gebouwd, bood plaats aan ongeveer 13.000 toeschouwers en behoorde tot de grootste stedelijke theaters van Romeins Gallië. Na eeuwen van verwaarlozing werd het aan het begin van de twintigste eeuw herontdekt en gerestaureerd; sinds 1981 vindt er het festival Jazz à Vienne plaats."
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
