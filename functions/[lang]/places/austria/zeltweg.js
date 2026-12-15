import {destinationDiscoveryHtml} from '../../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/austria/zeltweg'
const DESTINATION_ID='at-zeltweg'
const CENTER={lat:'47.18760',lon:'14.75163',zoom:'16'}
const CITY={lat:47.18760,lon:14.75163}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY_PATH='/places/austria'
const REGION_PATH='/places/austria/steiermark'
const PHOTO={"src":"https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Schloss_Farrach.JPG/960px-Schloss_Farrach.JPG","filePage":"https://commons.wikimedia.org/wiki/File:Schloss_Farrach.JPG","author":"Guschi","license":"CC BY-SA 3.0 AT","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/at/deed.en","width":960,"height":640}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
const LANGS={
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Zeltweg – štýrské město průmyslu, železnice a letectví | Europe Explorer",
    "description": "Poznejte Zeltweg v údolí Muru: město s historií od roku 1149, zámkem Farrach, průmyslovým dědictvím a leteckou tradicí.",
    "kicker": "Město, kde se štýrská historie potkává s technikou a sportem",
    "lead": "Zeltweg leží v široké kotlině Aichfeldu mezi Nízkými Taurami a řekou Mur. Jeho příběh spojuje středověké kořeny, průmyslový rozmach, železnici i letecké události, které proslavily celý region.",
    "support": "Prozkoumejte historické centrum Zeltwegu, zámek Farrach i okolní krajinu Murtalu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Zeltweg na mapě",
    "storyTitle": "Od středověké osady k průmyslovému městu",
    "factLabel": "Věděli jste?",
    "fact": "Zeltweg získal městská práva v roce 1966; jeho erb spojuje zelenou krajinu s průmyslovým ozubeným kolem.",
    "imageAlt": "Zámek Farrach v Zeltwegu, historická památka v zelené krajině Murtalu.",
    "story": "Zeltweg dnes působí jako živé průmyslové a dopravní centrum horního Murtalu, jeho kořeny jsou však mnohem starší. Roku 1149 se v listinách objevují bratři Otto a Rudolf de Celcuic, jejichž jméno bývá spojováno s původem názvu města. Ve 13. století zde stávalo několik zemědělských dvorů a roku 1430 je osada doložena jako Celtwich. Zásadní obrat přineslo 19. století: roku 1848 zde hrabě Hugo Henckel von Donnersmarck založil hutní podnik a v roce 1868 získalo místo železniční stanici. Samostatná obec vznikla roku 1874 spojením Zeltwegu a Farrachu. Zámek Farrach, poprvé připomínaný roku 1340, později sloužil mimo jiné pivovaru a dnes je kulturním a společenským místem. Zeltweg se stal městem v roce 1966. Jeho identitu dodnes utváří průmysl, doprava, sport i blízkost hor."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Zeltweg – steirische Stadt zwischen Industrie, Bahn und Flugtradition | Europe Explorer",
    "description": "Entdecken Sie Zeltweg im Murtal: eine Stadt mit Geschichte seit 1149, Schloss Farrach, Industrieerbe und Luftfahrttradition.",
    "kicker": "Eine Stadt zwischen steirischer Geschichte, Technik und Sport",
    "lead": "Zeltweg liegt im weiten Aichfeld zwischen den Niederen Tauern und der Mur. Seine Geschichte verbindet mittelalterliche Wurzeln mit Industrie, Eisenbahn und Flugveranstaltungen, die die ganze Region bekannt machten.",
    "support": "Entdecken Sie das Zentrum von Zeltweg, Schloss Farrach und die Landschaft des Murtals auf der Europe-Explorer-Karte.",
    "cta": "Zeltweg auf der Karte entdecken",
    "storyTitle": "Vom mittelalterlichen Dorf zur Industriestadt",
    "factLabel": "Schon gewusst?",
    "fact": "Zeltweg erhielt 1966 das Stadtrecht. Sein Wappen verbindet die grüne Landschaft mit einem silbernen Zahnrad als Industriesymbol.",
    "imageAlt": "Schloss Farrach in Zeltweg, ein historisches Denkmal in der grünen Landschaft des Murtals.",
    "story": "Zeltweg ist heute ein lebendiges Industrie- und Verkehrszentrum im oberen Murtal, doch seine Wurzeln reichen weit zurück. 1149 erscheinen die Brüder Otto und Rudolf de Celcuic in einer Urkunde; ihre Namen werden mit dem Ursprung des Stadtnamens in Verbindung gebracht. Im 13. Jahrhundert bestanden hier bereits mehrere Bauernhöfe, 1430 wurde der Ort als Cელtwich erwähnt. Einen tiefgreifenden Wandel brachte das 19. Jahrhundert: 1848 gründete Graf Hugo Henckel von Donnersmarck ein Hüttenwerk, 1868 erhielt der Ort einen Bahnhof. 1874 entstand durch den Zusammenschluss von Zeltweg und Farrach eine eigenständige Gemeinde. Schloss Farrach, erstmals 1340 urkundlich erwähnt, beherbergte später unter anderem eine Brauerei und dient heute als Kultur- und Veranstaltungsort. 1966 wurde Zeltweg zur Stadt erhoben. Industrie, Verkehr, Sport und die Nähe zu den Bergen prägen bis heute seinen Charakter."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Zeltweg – a Styrian town shaped by industry, rail and aviation | Europe Explorer",
    "description": "Explore Zeltweg in the Murtal: a town with roots in 1149, Schloss Farrach, industrial heritage and a strong aviation tradition.",
    "kicker": "A town where Styrian history meets technology and sport",
    "lead": "Zeltweg sits in the broad Aichfeld basin between the Lower Tauern and the River Mur. Its story brings together medieval origins, industrial growth, railway history and aviation events that put the region on the map.",
    "support": "Explore Zeltweg’s town centre, Schloss Farrach and the surrounding Murtal landscape on the Europe Explorer map.",
    "cta": "Explore Zeltweg on the map",
    "storyTitle": "From medieval settlement to industrial town",
    "factLabel": "Did you know?",
    "fact": "Zeltweg received town status in 1966; its coat of arms combines the green landscape with a silver cogwheel representing industry.",
    "imageAlt": "Schloss Farrach in Zeltweg, a historic landmark set in the green Murtal landscape.",
    "story": "Today Zeltweg is a lively industrial and transport centre in the Upper Murtal, but its roots reach much further back. In 1149, a document mentions the brothers Otto and Rudolf de Celcuic, whose names are often linked to the origin of the town’s name. Several farmsteads already stood here in the 13th century, and in 1430 the settlement appeared in records as Celtwich. The 19th century brought a decisive change: in 1848 Count Hugo Henckel von Donnersmarck established an ironworks nearby, and a railway station followed in 1868. The independent municipality was formed in 1874 by joining Zeltweg and Farrach. Schloss Farrach, first documented in 1340, later housed a brewery and now serves as a cultural and event venue. Zeltweg became a town in 1966. Industry, transport, sport and the nearby mountains continue to shape its identity."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Zeltweg – ciudad de Estiria entre industria, ferrocarril y aviación | Europe Explorer",
    "description": "Descubre Zeltweg, en el valle del Mur: una ciudad documentada desde 1149, con el castillo Farrach, patrimonio industrial y tradición aeronáutica.",
    "kicker": "Una ciudad donde la historia de Estiria se encuentra con la técnica y el deporte",
    "lead": "Zeltweg se encuentra en la amplia cuenca de Aichfeld, entre los Bajos Tauern y el río Mur. Su historia reúne raíces medievales, crecimiento industrial, ferrocarril y acontecimientos aeronáuticos que dieron fama a toda la región.",
    "support": "Explora el centro de Zeltweg, el castillo Farrach y el paisaje del valle del Mur en el mapa de Europe Explorer.",
    "cta": "Explorar Zeltweg en el mapa",
    "storyTitle": "De asentamiento medieval a ciudad industrial",
    "factLabel": "¿Sabías que…?",
    "fact": "Zeltweg obtuvo el título de ciudad en 1966; su escudo combina el paisaje verde con una rueda dentada plateada que representa la industria.",
    "imageAlt": "Castillo Farrach en Zeltweg, monumento histórico rodeado por el paisaje verde del valle del Mur.",
    "story": "Hoy Zeltweg es un activo centro industrial y de transportes en el curso alto del valle del Mur, aunque sus orígenes son mucho más antiguos. En 1149, un documento menciona a los hermanos Otto y Rudolf de Celcuic, cuyos nombres suelen relacionarse con el origen del topónimo. En el siglo XIII ya había varias explotaciones agrícolas y en 1430 el asentamiento aparece escrito como Celtwich. El siglo XIX transformó decisivamente el lugar: en 1848 el conde Hugo Henckel von Donnersmarck fundó una ferrería y en 1868 llegó la estación de ferrocarril. En 1874 se creó el municipio independiente al unir Zeltweg y Farrach. El castillo Farrach, documentado por primera vez en 1340, albergó más tarde una cervecería y hoy funciona como espacio cultural y de eventos. Zeltweg recibió el título de ciudad en 1966. La industria, el transporte, el deporte y las montañas cercanas siguen definiendo su carácter."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Zeltweg – ville styrienne entre industrie, chemin de fer et aviation | Europe Explorer",
    "description": "Découvrez Zeltweg dans la vallée de la Mur : une ville attestée depuis 1149, avec le château de Farrach, un patrimoine industriel et une tradition aéronautique.",
    "kicker": "Une ville où l’histoire styrienne rencontre la technique et le sport",
    "lead": "Zeltweg se trouve dans la vaste plaine de l’Aichfeld, entre les Niedere Tauern et la rivière Mur. Son histoire associe origines médiévales, essor industriel, chemin de fer et événements aéronautiques qui ont fait connaître toute la région.",
    "support": "Explorez le centre de Zeltweg, le château de Farrach et les paysages de la vallée de la Mur sur la carte Europe Explorer.",
    "cta": "Explorer Zeltweg sur la carte",
    "storyTitle": "Du village médiéval à la ville industrielle",
    "factLabel": "Le saviez-vous ?",
    "fact": "Zeltweg a obtenu le statut de ville en 1966 ; ses armoiries associent le paysage verdoyant à une roue dentée argentée, symbole de l’industrie.",
    "imageAlt": "Le château de Farrach à Zeltweg, monument historique dans le paysage verdoyant de la vallée de la Mur.",
    "story": "Aujourd’hui, Zeltweg est un centre industriel et de transport animé dans la haute vallée de la Mur, mais ses origines sont bien plus anciennes. En 1149, un document cite les frères Otto et Rudolf de Celcuic, dont les noms seraient liés à l’origine de celui de la ville. Plusieurs fermes existaient déjà ici au XIIIe siècle et, en 1430, le village apparaît sous la forme Celtwich. Le XIXe siècle transforme profondément la localité : en 1848, le comte Hugo Henckel von Donnersmarck fonde une usine sidérurgique et une gare est construite en 1868. La commune indépendante naît en 1874 de la réunion de Zeltweg et Farrach. Le château de Farrach, mentionné dès 1340, accueille plus tard une brasserie avant de devenir un lieu culturel et événementiel. Zeltweg reçoit le statut de ville en 1966. Industrie, transports, sport et montagnes voisines façonnent encore son identité."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Zeltweg – città stiriana tra industria, ferrovia e aviazione | Europe Explorer",
    "description": "Scopri Zeltweg nella valle della Mur: città documentata dal 1149, con il castello di Farrach, il patrimonio industriale e una forte tradizione aeronautica.",
    "kicker": "Una città in cui la storia stiriana incontra tecnica e sport",
    "lead": "Zeltweg sorge nell’ampia conca dell’Aichfeld, tra i Bassi Tauri e il fiume Mur. La sua storia unisce origini medievali, sviluppo industriale, ferrovia ed eventi aeronautici che hanno reso famosa l’intera regione.",
    "support": "Esplora il centro di Zeltweg, il castello di Farrach e il paesaggio della valle della Mur sulla mappa di Europe Explorer.",
    "cta": "Esplora Zeltweg sulla mappa",
    "storyTitle": "Da insediamento medievale a città industriale",
    "factLabel": "Lo sapevi?",
    "fact": "Zeltweg ottenne il titolo di città nel 1966; il suo stemma unisce il paesaggio verde a un ingranaggio d’argento, simbolo dell’industria.",
    "imageAlt": "Il castello di Farrach a Zeltweg, monumento storico nel paesaggio verde della valle della Mur.",
    "story": "Oggi Zeltweg è un vivace centro industriale e dei trasporti nell’alta valle della Mur, ma le sue origini sono molto più antiche. Nel 1149 un documento cita i fratelli Otto e Rudolf de Celcuic, i cui nomi sono spesso collegati all’origine del toponimo. Nel XIII secolo esistevano già alcune fattorie e nel 1430 l’insediamento compare nei documenti come Celtwich. Il XIX secolo portò una svolta decisiva: nel 1848 il conte Hugo Henckel von Donnersmarck fondò un impianto siderurgico e nel 1868 arrivò la stazione ferroviaria. Il comune autonomo nacque nel 1874 dall’unione di Zeltweg e Farrach. Il castello di Farrach, documentato per la prima volta nel 1340, ospitò in seguito anche un birrificio e oggi è sede di attività culturali ed eventi. Zeltweg divenne città nel 1966. Industria, trasporti, sport e montagne vicine continuano a definirne l’identità."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Zeltweg – Styrië tussen industrie, spoorwegen en luchtvaart | Europe Explorer",
    "description": "Ontdek Zeltweg in het Murtal: een stad die sinds 1149 is gedocumenteerd, met Schloss Farrach, industrieel erfgoed en een luchtvaarttraditie.",
    "kicker": "Een stad waar de geschiedenis van Stiermarken techniek en sport ontmoet",
    "lead": "Zeltweg ligt in het brede bekken van het Aichfeld, tussen de Niedere Tauern en de rivier de Mur. De geschiedenis verbindt middeleeuwse wortels met industriële groei, spoorwegerfgoed en luchtvaartevenementen die de hele regio bekendmaakten.",
    "support": "Ontdek het centrum van Zeltweg, Schloss Farrach en het landschap van het Murtal op de kaart van Europe Explorer.",
    "cta": "Ontdek Zeltweg op de kaart",
    "storyTitle": "Van middeleeuwse nederzetting tot industriestad",
    "factLabel": "Wist je dat?",
    "fact": "Zeltweg kreeg in 1966 stadsrechten; het stadswapen combineert het groene landschap met een zilveren tandwiel als symbool van de industrie.",
    "imageAlt": "Schloss Farrach in Zeltweg, een historisch monument in het groene landschap van het Murtal.",
    "story": "Zeltweg is tegenwoordig een levendig industrie- en vervoerscentrum in het bovenste Murtal, maar de wortels reiken veel verder terug. In 1149 vermeldt een oorkonde de broers Otto en Rudolf de Celcuic, wier namen vaak met de oorsprong van de plaatsnaam worden verbonden. In de dertiende eeuw stonden hier al enkele boerderijen; in 1430 werd de nederzetting vermeld als Celtwich. De negentiende eeuw bracht een beslissende ommekeer: in 1848 stichtte graaf Hugo Henckel von Donnersmarck een ijzerfabriek en in 1868 kreeg de plaats een spoorwegstation. De zelfstandige gemeente ontstond in 1874 door de samenvoeging van Zeltweg en Farrach. Schloss Farrach, voor het eerst vermeld in 1340, huisvestte later onder meer een brouwerij en is tegenwoordig een culturele en evenementenlocatie. Zeltweg werd in 1966 een stad. Industrie, vervoer, sport en de nabijgelegen bergen bepalen nog altijd het karakter."
  }
}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'AT',lat:CENTER.lat,lon:CENTER.lon,zoom:String(CENTER.zoom),lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const breadcrumb='<nav aria-label="Breadcrumb" class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+escapeHtml(t.country)+'</a><span aria-hidden="true">›</span><a href="/'+lang+REGION_PATH+'">'+escapeHtml(t.region)+'</a><span aria-hidden="true">›</span><span aria-current="page">Zeltweg</span></nav>'
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Zeltweg',alternateName:['Zeltweg bei Knittelfeld','Stadtgemeinde Zeltweg'],containedInPlace:{'@type':'AdministrativeArea',name:t.region},description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:CITY.lat,longitude:CITY.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Zeltweg',item:canonical}]}]
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Zeltweg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${discovery}</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang==='cs'?'Zpět na Europe Explorer':lang==='de'?'Zurück zu Europe Explorer':lang==='en'?'Back to Europe Explorer':lang==='es'?'Volver a Europe Explorer':lang==='fr'?'Retour à Europe Explorer':lang==='it'?'Torna a Europe Explorer':'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
