import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/vannes'
const DESTINATION_ID='fr-vannes'
const CENTER={"lat":"47.657778","lon":"-2.756944","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://upload.wikimedia.org/wikipedia/commons/4/46/Cath%C3%A9drale_de_Vannes.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_de_Vannes.jpg","author":"Toubabmaster","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_de_Vannes.jpg","width":2048,"height":1536}
const REGION_PATH='/places/france/bretagne'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Vannes","Vannes, France","Vannes, Morbihan","Vannes, Bretagne"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bretaň",
    "country": "Francie",
    "title": "Vannes – vévodské město u zálivu Morbihan | Europe Explorer",
    "description": "Poznejte Vannes: středověké hradby, katedrálu svatého Petra a přístavní město spojené s dějinami bretaňských vévodů.",
    "kicker": "Vévodské město u zálivu Morbihan",
    "lead": "Za dochovanými hradbami Vannes se skrývá někdejší sídlo bretaňských vévodů, jehož uličky vedou od katedrály až k přístavu.",
    "support": "Mapa se otevře u katedrály svatého Petra v historickém centru; další cíle vybírá geografická síť Europe Exploreru.",
    "cta": "Prozkoumat Vannes na mapě",
    "storyTitle": "Hradby, vévodové a přístavní ulice",
    "factLabel": "Věděli jste?",
    "fact": "Vannes uchovává přibližně tři čtvrtiny historického městského opevnění.",
    "imageAlt": "Katedrála svatého Petra mezi hrázděnými domy v historickém centru Vannes",
    "back": "Zpět do Bretaně",
    "story": "Vannes leží na severním břehu zálivu Morbihan a její přístavní poloha určovala život města už v době keltských Venetů. Ve středověku se stala významným sídlem bretaňských vévodů; po dynastickém konfliktu ve 14. století si ji Montfortové zvolili za rezidenci. Dochované hradby obepínají velkou část historického jádra a připomínají vývoj opevnění od gallořímských zdí po středověké věže. K přístavu vede ulice Saint-Vincent s domy parlamentních úředníků, kteří zde pobývali během exilu bretaňského parlamentu v letech 1675–1690. Nad starým městem se zvedá katedrála svatého Petra, přestavovaná od 11. století. Její věž tvoří výraznou dominantu historického jádra. Vannes spojuje vévodskou minulost, obchodní přístav a živé centrum oblasti Morbihan."
  },
  "de": {
    "locale": "de_DE",
    "region": "Bretagne",
    "country": "Frankreich",
    "title": "Vannes – Herzogsstadt am Golf von Morbihan | Europe Explorer",
    "description": "Entdecken Sie Vannes mit mittelalterlichen Stadtmauern, der Kathedrale Saint-Pierre und dem Hafen der einstigen Residenz bretonischer Herzöge.",
    "kicker": "Herzogsstadt am Golf von Morbihan",
    "lead": "Hinter den erhaltenen Mauern von Vannes liegt die einstige Residenz der bretonischen Herzöge; enge Gassen führen von der Kathedrale zum Hafen.",
    "support": "Die Karte öffnet sich an der Kathedrale Saint-Pierre in der Altstadt; weitere Ziele wählt das geografische Netzwerk von Europe Explorer.",
    "cta": "Vannes auf der Karte entdecken",
    "storyTitle": "Stadtmauern, Herzöge und Hafenstraßen",
    "factLabel": "Schon gewusst?",
    "fact": "Etwa drei Viertel der historischen Stadtbefestigung von Vannes sind erhalten.",
    "imageAlt": "Kathedrale Saint-Pierre zwischen Fachwerkhäusern in der Altstadt von Vannes",
    "back": "Zurück in die Bretagne",
    "story": "Vannes liegt am Nordufer des Golfs von Morbihan; seine Hafenlage prägte die Stadt schon zur Zeit der keltischen Veneter. Im Mittelalter wurde sie zu einer wichtigen Residenz der bretonischen Herzöge. Nach einem dynastischen Konflikt im 14. Jahrhundert wählten die Montforts Vannes zu ihrem Sitz. Große Teile der Befestigung sind erhalten und zeigen die Entwicklung von gallorömischen Mauern bis zu mittelalterlichen Türmen. Die Rue Saint-Vincent verbindet die Altstadt mit dem Hafen. Ihre Stadthäuser entstanden auch für Beamte, als das bretonische Parlament 1675 bis 1690 im Exil in Vannes tagte. Über den Gassen erhebt sich die Kathedrale Saint-Pierre, die seit dem 11. Jahrhundert mehrfach umgebaut wurde. Vannes vereint herzogliche Geschichte, Hafenhandel und das heutige Leben am Golf."
  },
  "en": {
    "locale": "en_GB",
    "region": "Brittany",
    "country": "France",
    "title": "Vannes – a ducal town on the Gulf of Morbihan | Europe Explorer",
    "description": "Explore Vannes, with its medieval ramparts, Saint Peter’s Cathedral and harbour streets shaped by the history of the dukes of Brittany.",
    "kicker": "A ducal town on the Gulf of Morbihan",
    "lead": "Behind Vannes’s surviving ramparts lies a former residence of the dukes of Brittany, where narrow streets connect the cathedral with the harbour.",
    "support": "The map opens at Saint Peter’s Cathedral in the historic centre; nearby destinations come from Europe Explorer’s geographic network.",
    "cta": "Explore Vannes on the map",
    "storyTitle": "Ramparts, dukes and harbour streets",
    "factLabel": "Did you know?",
    "fact": "Around three quarters of Vannes’s historic town walls have survived.",
    "imageAlt": "Saint Peter’s Cathedral framed by timber-framed houses in historic Vannes",
    "back": "Back to Brittany",
    "story": "Vannes stands on the northern shore of the Gulf of Morbihan, and its harbour shaped the settlement as far back as the Celtic Veneti. In the Middle Ages it became an important seat of the dukes of Brittany. After a dynastic conflict in the fourteenth century, the Montfort family chose the town as its residence. Much of the fortification circuit survives, revealing layers from Gallo-Roman walls to medieval towers. Rue Saint-Vincent links the old town to the port and is lined with town houses built for officials when the Parlement of Brittany was exiled to Vannes from 1675 to 1690. Above the narrow streets rises Saint Peter’s Cathedral, rebuilt and enlarged from the eleventh century onwards. Vannes brings together ducal history, maritime trade and the everyday life of the Morbihan coast."
  },
  "es": {
    "locale": "es_ES",
    "region": "Bretaña",
    "country": "Francia",
    "title": "Vannes – ciudad ducal junto al golfo de Morbihan | Europe Explorer",
    "description": "Descubre Vannes, sus murallas medievales, la catedral de San Pedro y el puerto ligado a la historia de los duques de Bretaña.",
    "kicker": "Ciudad ducal junto al golfo de Morbihan",
    "lead": "Tras las murallas conservadas de Vannes se encuentra una antigua residencia de los duques de Bretaña, con callejuelas que unen la catedral y el puerto.",
    "support": "El mapa se abre junto a la catedral de San Pedro en el casco histórico; otros destinos proceden de la red geográfica de Europe Explorer.",
    "cta": "Explorar Vannes en el mapa",
    "storyTitle": "Murallas, duques y calles portuarias",
    "factLabel": "¿Sabías que…?",
    "fact": "Se conserva aproximadamente tres cuartas partes del recinto amurallado histórico de Vannes.",
    "imageAlt": "Catedral de San Pedro entre casas con entramado de madera en el centro histórico de Vannes",
    "back": "Volver a Bretaña",
    "story": "Vannes se encuentra en la orilla norte del golfo de Morbihan, y su puerto ya marcaba la vida del asentamiento en tiempos del pueblo celta de los vénetos. En la Edad Media se convirtió en residencia importante de los duques de Bretaña. Tras un conflicto dinástico del siglo XIV, la familia Montfort eligió la ciudad como sede. Se conserva gran parte del recinto fortificado, desde las murallas galorromanas hasta las torres medievales. La rue Saint-Vincent une el casco antiguo con el puerto y conserva casas construidas para funcionarios cuando el Parlamento de Bretaña estuvo exiliado en Vannes entre 1675 y 1690. Sobre las calles estrechas se alza la catedral de San Pedro, reconstruida y ampliada desde el siglo XI. Vannes reúne historia ducal, comercio marítimo y vida junto al golfo."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bretagne",
    "country": "France",
    "title": "Vannes – cité ducale au bord du golfe du Morbihan | Europe Explorer",
    "description": "Découvrez Vannes, ses remparts médiévaux, la cathédrale Saint-Pierre et le port marqué par l’histoire des ducs de Bretagne.",
    "kicker": "Cité ducale au bord du golfe du Morbihan",
    "lead": "Derrière les remparts conservés de Vannes se trouve une ancienne résidence des ducs de Bretagne, dont les ruelles relient la cathédrale au port.",
    "support": "La carte s’ouvre près de la cathédrale Saint-Pierre, dans le centre historique ; les autres destinations proviennent du réseau géographique d’Europe Explorer.",
    "cta": "Explorer Vannes sur la carte",
    "storyTitle": "Remparts, ducs et rues du port",
    "factLabel": "Le saviez-vous ?",
    "fact": "Environ les trois quarts de l’enceinte historique de Vannes sont encore conservés.",
    "imageAlt": "Cathédrale Saint-Pierre entre les maisons à pans de bois du centre historique de Vannes",
    "back": "Retour en Bretagne",
    "story": "Vannes s’étend sur la rive nord du golfe du Morbihan, et son port structurait déjà le peuplement à l’époque des Vénètes, peuple gaulois qui a donné son nom à la ville. Au Moyen Âge, elle devient une résidence importante des ducs de Bretagne. Après un conflit dynastique au XIVe siècle, la famille de Montfort choisit Vannes comme siège. Une grande partie de l’enceinte fortifiée est conservée, des vestiges gallo-romains aux tours médiévales. La rue Saint-Vincent relie la vieille ville au port et garde les hôtels construits pour les parlementaires lorsque le Parlement de Bretagne est exilé à Vannes de 1675 à 1690. Au-dessus des ruelles s’élève la cathédrale Saint-Pierre, reconstruite et agrandie à partir du XIe siècle. Vannes associe héritage ducal, échanges maritimes et vie du golfe."
  },
  "it": {
    "locale": "it_IT",
    "region": "Bretagna",
    "country": "Francia",
    "title": "Vannes – città ducale sul golfo di Morbihan | Europe Explorer",
    "description": "Scopri Vannes, le mura medievali, la cattedrale di Saint-Pierre e il porto legato alla storia dei duchi di Bretagna.",
    "kicker": "Città ducale sul golfo di Morbihan",
    "lead": "Dietro le mura conservate di Vannes si trova un’antica residenza dei duchi di Bretagna, con vicoli che collegano la cattedrale al porto.",
    "support": "La mappa si apre presso la cattedrale di Saint-Pierre nel centro storico; gli altri luoghi provengono dalla rete geografica di Europe Explorer.",
    "cta": "Esplora Vannes sulla mappa",
    "storyTitle": "Mura, duchi e strade del porto",
    "factLabel": "Lo sapevi?",
    "fact": "È conservato circa tre quarti del circuito delle antiche mura di Vannes.",
    "imageAlt": "Cattedrale di Saint-Pierre tra le case a graticcio del centro storico di Vannes",
    "back": "Torna in Bretagna",
    "story": "Vannes sorge sulla riva settentrionale del golfo di Morbihan e il suo porto caratterizzava l’insediamento già all’epoca dei Veneti, il popolo gallico da cui deriva il nome della città. Nel Medioevo divenne una residenza importante dei duchi di Bretagna. Dopo un conflitto dinastico nel XIV secolo, la famiglia Montfort la scelse come propria sede. Gran parte della cinta muraria è ancora visibile, dalle fortificazioni gallo-romane alle torri medievali. Rue Saint-Vincent collega il centro antico al porto ed è fiancheggiata da dimore costruite per i funzionari del Parlamento di Bretagna, in esilio a Vannes dal 1675 al 1690. Sopra i vicoli si innalza la cattedrale di Saint-Pierre, ricostruita e ampliata dall’XI secolo. Vannes unisce storia ducale, commercio marittimo e vita del golfo."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Bretagne",
    "country": "Frankrijk",
    "title": "Vannes – hertogelijke stad aan de Golf van Morbihan | Europe Explorer",
    "description": "Ontdek Vannes met middeleeuwse stadsmuren, de kathedraal Saint-Pierre en de haven die verbonden is met de geschiedenis van Bretagne.",
    "kicker": "Hertogelijke stad aan de Golf van Morbihan",
    "lead": "Achter de bewaard gebleven muren van Vannes ligt een voormalige residentie van de hertogen van Bretagne, met straatjes tussen kathedraal en haven.",
    "support": "De kaart opent bij de kathedraal Saint-Pierre in het historische centrum; andere bestemmingen komen uit het geografische netwerk van Europe Explorer.",
    "cta": "Ontdek Vannes op de kaart",
    "storyTitle": "Stadsmuren, hertogen en havenstraten",
    "factLabel": "Wist je dat?",
    "fact": "Ongeveer driekwart van de historische stadsmuren van Vannes is bewaard gebleven.",
    "imageAlt": "Kathedraal Saint-Pierre tussen vakwerkhuizen in het historische centrum van Vannes",
    "back": "Terug naar Bretagne",
    "story": "Vannes ligt aan de noordelijke oever van de Golf van Morbihan; de haven bepaalde het leven van de nederzetting al in de tijd van de Keltische Veneti. In de middeleeuwen werd de stad een belangrijke residentie van de hertogen van Bretagne. Na een dynastiek conflict in de veertiende eeuw kozen de Montforts Vannes als zetel. Grote delen van de stadsomwalling zijn bewaard gebleven, van Gallo-Romeinse muren tot middeleeuwse torens. De Rue Saint-Vincent verbindt de oude stad met de haven en heeft herenhuizen voor bestuurders toen het Parlement van Bretagne van 1675 tot 1690 in Vannes in ballingschap verbleef. Boven de smalle straten rijst de kathedraal Saint-Pierre op, die vanaf de elfde eeuw werd herbouwd en uitgebreid. Vannes verenigt hertogelijke geschiedenis, zeehandel en het leven aan zee."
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
