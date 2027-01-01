import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/saint-die-des-vosges'
const DESTINATION_ID='fr-saint-die-des-vosges'
const CENTER={"lat":"48.2843","lon":"6.9491","zoom":"15"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Cath%C3%A9drale_de_Saint-Di%C3%A9-des-Vosges_%282014%29.JPG?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_de_Saint-Di%C3%A9-des-Vosges_(2014).JPG","author":"Florian Pépellin","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":3072,"height":2304}
const REGION_PATH='/places/france/grand-est'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Saint-Dié-des-Vosges","Saint-Dié, France","Saint-Dié-des-Vosges, Vosges","Saint-Dié-des-Vosges, Grand Est"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Grand Est",
    "country": "Francie",
    "title": "Saint-Dié-des-Vosges – město katedrály a horských lesů | Europe Explorer",
    "description": "Objevte katedrální komplex, modernistickou architekturu a lesní krajinu Vogéz.",
    "kicker": "Hlavní město Vogéz mezi historií a modernou",
    "lead": "Saint-Dié-des-Vosges leží mezi Alsaskem a Lotrinskem, obklopené lesními masivy a architekturou různých období.",
    "support": "Mapa se otevře v historickém centru; další body odpovídají aktuálnímu geografickému pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Saint-Dié-des-Vosges na mapě",
    "storyTitle": "Příběh města a jeho dědictví",
    "story": "Město je spojeno s mnichem Déodatem, který podle tradice založil zdejší osadu v 7. století. Jeho jméno nese katedrála, jejíž komplex s klášterem a kostelem Notre-Dame de Galilée patří k významným památkám regionu. Katedrála z růžového pískovce kombinuje románské, gotické, klasické i moderní prvky a její současné vitráže vytvořil Jean Bazaine. Saint-Dié je známé také jako „kmotra Ameriky“: název America se objevil na mapě světa z roku 1507, kterou připravili učenci v místním humanistickém okruhu. Během druhé světové války bylo centrum z velké části zničeno a následně obnoveno v duchu poválečné architektury. Továrna Clauda a Jeana Duvála, navržená Le Corbusierem, ukazuje modernistickou kapitolu města.",
    "factLabel": "Věděli jste?",
    "fact": "Název America se objevil na mapě světa z roku 1507 připravené v humanistickém okruhu Saint-Dié.",
    "imageAlt": "Katedrála Saint-Dié v historickém centru města",
    "photoCredit": "Photo: Florian Pépellin · CC BY-SA 3.0",
    "back": "Zpět do Grand Est"
  },
  "de": {
    "locale": "de_DE",
    "region": "Grand Est",
    "country": "Frankreich",
    "title": "Saint-Dié-des-Vosges – Kathedrale und Wälder der Vogesen | Europe Explorer",
    "description": "Entdecken Sie den Kathedralbezirk, moderne Architektur und die Waldlandschaft der Vogesen.",
    "kicker": "Hauptstadt der Vogesen zwischen Geschichte und Moderne",
    "lead": "Saint-Dié-des-Vosges liegt zwischen Elsass und Lothringen, umgeben von Waldmassiven und Architektur aus vielen Epochen.",
    "support": "Die Karte öffnet sich in der historischen Innenstadt; weitere Punkte spiegeln die aktuelle geografische Abdeckung von Europe Explorer wider.",
    "cta": " Saint-Dié-des-Vosges auf der Karte",
    "storyTitle": "Geschichte und kulturelles Erbe",
    "story": "Die Stadt ist mit dem Mönch Déodat verbunden, der der Überlieferung nach im 7. Jahrhundert die Siedlung gründete. Seinen Namen trägt die Kathedrale mit Kreuzgang und Notre-Dame de Galilée. Die Kathedrale aus rosafarbenem Sandstein vereint romanische, gotische, klassische und moderne Elemente; die Glasfenster stammen von Jean Bazaine. Saint-Dié ist auch als „Patin Amerikas“ bekannt: Der Name America erschien 1507 auf einer Weltkarte aus dem humanistischen Umfeld der Stadt. Im Zweiten Weltkrieg wurde das Zentrum weitgehend zerstört und anschließend in der Architektur der Nachkriegszeit wiederaufgebaut. Die von Le Corbusier entworfene Fabrik Claude et Duval steht für dieses moderne Kapitel.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Name America erschien 1507 auf einer Weltkarte aus dem humanistischen Umfeld von Saint-Dié.",
    "imageAlt": "Die Kathedrale von Saint-Dié in der Altstadt",
    "photoCredit": "Photo: Florian Pépellin · CC BY-SA 3.0",
    "back": "Zurück nach Grand Est"
  },
  "en": {
    "locale": "en_GB",
    "region": "Grand Est",
    "country": "France",
    "title": "Saint-Dié-des-Vosges – cathedral town among the mountain forests | Europe Explorer",
    "description": "Discover the cathedral complex, modernist architecture and the wooded Vosges landscape.",
    "kicker": "Capital of the Vosges between history and modernity",
    "lead": "Saint-Dié-des-Vosges lies between Alsace and Lorraine, surrounded by forested mountains and architecture from many eras.",
    "support": "The map opens in the historic centre; nearby points reflect Europe Explorer’s current geographic coverage.",
    "cta": "Explore Saint-Dié-des-Vosges on the map",
    "storyTitle": "A town shaped by its history",
    "story": "The town is linked to the monk Déodat, who according to tradition founded the settlement in the seventh century. The cathedral bears his name and forms a remarkable complex with a cloister and Notre-Dame de Galilée. Built in pink Vosges sandstone, it combines Romanesque, Gothic, classical and modern elements; its contemporary stained glass was created by Jean Bazaine. Saint-Dié is also known as the “godmother of America”: the name America appeared on a world map prepared in the town’s humanist circle in 1507. Much of the centre was destroyed during the Second World War and rebuilt in the post-war period. The Claude and Duval factory, designed by Le Corbusier, represents this modern chapter.",
    "factLabel": "Did you know?",
    "fact": "The name America appeared on a 1507 world map prepared in the humanist circle of Saint-Dié.",
    "imageAlt": "Saint-Dié Cathedral in the town’s historic centre",
    "photoCredit": "Photo: Florian Pépellin · CC BY-SA 3.0",
    "back": "Back to Grand Est"
  },
  "es": {
    "locale": "es_ES",
    "region": "Grand Est",
    "country": "Francia",
    "title": "Saint-Dié-des-Vosges – ciudad catedralicia entre bosques de montaña | Europe Explorer",
    "description": "Descubre el conjunto de la catedral, la arquitectura moderna y los bosques de los Vosgos.",
    "kicker": "Capital de los Vosgos entre historia y modernidad",
    "lead": "Saint-Dié-des-Vosges se encuentra entre Alsacia y Lorena, rodeada de macizos forestales y arquitectura de distintas épocas.",
    "support": "El mapa se abre en el centro histórico; los demás puntos reflejan la cobertura geográfica actual de Europe Explorer.",
    "cta": "Explorar Saint-Dié-des-Vosges en el mapa",
    "storyTitle": "Una ciudad marcada por su historia",
    "story": "La ciudad está vinculada al monje Déodat, que según la tradición fundó el asentamiento en el siglo VII. La catedral lleva su nombre y forma un conjunto notable con el claustro y Notre-Dame de Galilée. Construida en arenisca rosa de los Vosgos, combina elementos románicos, góticos, clásicos y modernos; sus vidrieras fueron creadas por Jean Bazaine. Saint-Dié también es conocida como la “madrina de América”: el nombre America apareció en un mapamundi preparado en el entorno humanista de la ciudad en 1507. Gran parte del centro fue destruida durante la Segunda Guerra Mundial y reconstruida después. La fábrica Claude et Duval, diseñada por Le Corbusier, representa esa etapa moderna.",
    "factLabel": "¿Sabías que…?",
    "fact": "El nombre America apareció en un mapamundi de 1507 elaborado en el entorno humanista de Saint-Dié.",
    "imageAlt": "La catedral de Saint-Dié en el centro histórico",
    "photoCredit": "Photo: Florian Pépellin · CC BY-SA 3.0",
    "back": "Volver a Grand Est"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Grand Est",
    "country": "France",
    "title": "Saint-Dié-des-Vosges – ville cathédrale au cœur des forêts vosgiennes | Europe Explorer",
    "description": "Découvrez le quartier cathédral, l’architecture moderne et les paysages boisés des Vosges.",
    "kicker": "Capitale des Vosges entre histoire et modernité",
    "lead": "Saint-Dié-des-Vosges se situe entre Alsace et Lorraine, entourée de massifs forestiers et d’une architecture de plusieurs époques.",
    "support": "La carte s’ouvre dans le centre historique ; les autres points reflètent la couverture géographique actuelle d’Europe Explorer.",
    "cta": "Explorer Saint-Dié-des-Vosges sur la carte",
    "storyTitle": "Une ville façonnée par son histoire",
    "story": "La ville est liée au moine Déodat, auquel la tradition attribue la fondation du bourg au VIIe siècle. La cathédrale porte son nom et forme un ensemble avec le cloître et Notre-Dame de Galilée. Construite en grès rose des Vosges, elle mêle les styles roman, gothique, classique et moderne ; ses vitraux contemporains ont été créés par Jean Bazaine. Saint-Dié est aussi connue comme la « marraine de l’Amérique » : le nom America apparaît en 1507 sur un planisphère préparé dans le cercle humaniste de la ville. Le centre est largement détruit pendant la Seconde Guerre mondiale puis reconstruit dans l’esprit de l’après-guerre. L’usine Claude et Duval, conçue par Le Corbusier, illustre cette modernité.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le nom America apparaît en 1507 sur un planisphère préparé dans le cercle humaniste de Saint-Dié.",
    "imageAlt": "La cathédrale de Saint-Dié dans le centre historique",
    "photoCredit": "Photo: Florian Pépellin · CC BY-SA 3.0",
    "back": "Retour à Grand Est"
  },
  "it": {
    "locale": "it_IT",
    "region": "Grand Est",
    "country": "Francia",
    "title": "Saint-Dié-des-Vosges – città della cattedrale tra i boschi dei Vosgi | Europe Explorer",
    "description": "Scopri il complesso della cattedrale, l’architettura moderna e i paesaggi boschivi dei Vosgi.",
    "kicker": "Capitale dei Vosgi tra storia e modernità",
    "lead": "Saint-Dié-des-Vosges si trova tra Alsazia e Lorena, circondata da foreste montane e architetture di epoche diverse.",
    "support": "La mappa si apre nel centro storico; gli altri punti riflettono l’attuale copertura geografica di Europe Explorer.",
    "cta": "Esplora Saint-Dié-des-Vosges sulla mappa",
    "storyTitle": "Una città plasmata dalla sua storia",
    "story": "La città è legata al monaco Déodat, che secondo la tradizione fondò l’insediamento nel VII secolo. La cattedrale porta il suo nome e forma un complesso con il chiostro e Notre-Dame de Galilée. Costruita in arenaria rosa dei Vosgi, unisce elementi romanici, gotici, classici e moderni; le vetrate contemporanee sono opera di Jean Bazaine. Saint-Dié è conosciuta anche come “madrina dell’America”: il nome America apparve nel 1507 su una mappa del mondo preparata nell’ambiente umanistico della città. Gran parte del centro fu distrutta durante la Seconda guerra mondiale e ricostruita nel dopoguerra. La fabbrica Claude et Duval, progettata da Le Corbusier, rappresenta questa fase moderna.",
    "factLabel": "Lo sapevi?",
    "fact": "Il nome America apparve nel 1507 su una mappa del mondo preparata nell’ambiente umanistico di Saint-Dié.",
    "imageAlt": "La cattedrale di Saint-Dié nel centro storico",
    "photoCredit": "Photo: Florian Pépellin · CC BY-SA 3.0",
    "back": "Torna a Grand Est"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Grand Est",
    "country": "Frankrijk",
    "title": "Saint-Dié-des-Vosges – kathedraalstad tussen de bergbossen | Europe Explorer",
    "description": "Ontdek het kathedraalcomplex, moderne architectuur en de bosrijke Vogezen.",
    "kicker": "Hoofdstad van de Vogezen tussen geschiedenis en moderniteit",
    "lead": "Saint-Dié-des-Vosges ligt tussen de Elzas en Lotharingen, omringd door bossen en architectuur uit verschillende tijdperken.",
    "support": "De kaart opent in het historische centrum; andere punten weerspiegelen de huidige geografische dekking van Europe Explorer.",
    "cta": "Ontdek Saint-Dié-des-Vosges op de kaart",
    "storyTitle": "Een stad gevormd door haar geschiedenis",
    "story": "De stad is verbonden met de monnik Déodat, die volgens de overlevering de nederzetting in de zevende eeuw stichtte. De kathedraal draagt zijn naam en vormt samen met de kloostergang en Notre-Dame de Galilée een bijzonder complex. De kathedraal is gebouwd uit roze Vogezenzandsteen en combineert romaanse, gotische, klassieke en moderne elementen; de eigentijdse glasramen zijn gemaakt door Jean Bazaine. Saint-Dié staat ook bekend als de “peetmoeder van Amerika”: de naam America verscheen in 1507 op een wereldkaart uit de humanistische kring van de stad. Een groot deel van het centrum werd in de Tweede Wereldoorlog verwoest en na de oorlog opnieuw opgebouwd. De door Le Corbusier ontworpen fabriek Claude et Duval toont deze moderne geschiedenis.",
    "factLabel": "Wist je dat?",
    "fact": "De naam America verscheen in 1507 op een wereldkaart uit de humanistische kring van Saint-Dié.",
    "imageAlt": "De kathedraal van Saint-Dié in het historische centrum",
    "photoCredit": "Photo: Florian Pépellin · CC BY-SA 3.0",
    "back": "Terug naar Grand Est"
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
