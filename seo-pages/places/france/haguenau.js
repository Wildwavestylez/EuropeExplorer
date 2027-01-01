import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/haguenau'
const DESTINATION_ID='fr-haguenau'
const CENTER={"lat":"48.8172","lon":"7.7906","zoom":"15"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Haguenau-Tour_des_P%C3%AAcheurs.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Haguenau-Tour_des_P%C3%AAcheurs.jpg","author":"Ji-Elle","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":3648,"height":2736}
const REGION_PATH='/places/france/grand-est'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Haguenau","Haguenau, France","Haguenau, Bas-Rhin","Haguenau, Grand Est"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Grand Est",
    "country": "Francie",
    "title": "Haguenau – alsaské císařské město a brána do lesa | Europe Explorer",
    "description": "Poznejte středověké věže, historické muzeum a rozsáhlý les Haguenau.",
    "kicker": "Město mezi císařskými dějinami a lesní krajinou",
    "lead": "Haguenau na severu Alsaska spojuje dědictví někdejšího svobodného císařského města s živým centrem a rozlehlým lesem.",
    "support": "Mapa se otevře v historickém centru; další body odpovídají aktuálnímu geografickému pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Haguenau na mapě",
    "storyTitle": "Město mezi císařskými dějinami a lesní krajinou",
    "story": "Haguenau vyrostlo na důležité cestě severním Alsaskem poblíž řeky Moder a rozsáhlého lesa, který po staletí utvářel zdejší hospodářství i každodenní život. Ve 12. století zde vznikl hrad jako lovecké sídlo štaufských císařů. Roku 1354 se město stalo jedním z deseti členů alsaské Décapole. Někdejší postavení připomínají městské věže a brány, například Tour des Pêcheurs a Tour des Chevaliers. Musée Historique uchovává archeologické nálezy a doklady dlouhých dějin regionu. Za posledními domy začíná Forêt d’Exception de Haguenau s pěšími a cyklistickými trasami.",
    "factLabel": "Věděli jste?",
    "fact": "Haguenau bylo jedním z deseti měst alsaské Décapole, založené roku 1354.",
    "imageAlt": "Středověká Tour des Pêcheurs v historickém centru Haguenau",
    "photoCredit": "Photo: Ji-Elle · CC BY-SA 3.0",
    "back": "Zpět do Grand Est"
  },
  "de": {
    "locale": "de_DE",
    "region": "Grand Est",
    "country": "Frankreich",
    "title": "Haguenau – kaiserliche Stadt und Tor zum großen Wald | Europe Explorer",
    "description": "Entdecken Sie mittelalterliche Türme, das Historische Museum und den Haguenauer Forst.",
    "kicker": "Eine Stadt zwischen Reichsgeschichte und Waldlandschaft",
    "lead": "Haguenau im nördlichen Elsass verbindet das Erbe einer ehemaligen Reichsstadt mit einer lebendigen Innenstadt und einem großen Waldgebiet.",
    "support": "Die Karte öffnet sich in der historischen Innenstadt; weitere Punkte spiegeln die aktuelle geografische Abdeckung von Europe Explorer wider.",
    "cta": " Haguenau auf der Karte",
    "storyTitle": "Eine Stadt zwischen Reichsgeschichte und Waldlandschaft",
    "story": "Haguenau entwickelte sich an einer wichtigen Verkehrsroute nahe der Moder und eines großen Waldgebiets. Im 12. Jahrhundert entstand hier eine Burg als Jagdsitz der Stauferkaiser. 1354 gehörte die Stadt zu den zehn Mitgliedern der elsässischen Décapole. An diese Stellung erinnern Türme und Tore, darunter der Tour des Pêcheurs und der Tour des Chevaliers. Das Musée Historique bewahrt archäologische Funde und Zeugnisse der Regionalgeschichte. Direkt hinter dem Stadtrand beginnt der Forêt d’Exception de Haguenau mit Wander- und Radwegen. So verbindet die Stadt mittelalterliches Erbe mit einer Landschaft, die bis heute ihre Identität prägt.",
    "factLabel": "Schon gewusst?",
    "fact": "Haguenau gehörte zu den zehn Städten der 1354 gegründeten elsässischen Décapole.",
    "imageAlt": "Der mittelalterliche Tour des Pêcheurs in der Altstadt von Haguenau",
    "photoCredit": "Photo: Ji-Elle · CC BY-SA 3.0",
    "back": "Zurück nach Grand Est"
  },
  "en": {
    "locale": "en_GB",
    "region": "Grand Est",
    "country": "France",
    "title": "Haguenau – an imperial Alsatian town beside a vast forest | Europe Explorer",
    "description": "Discover medieval towers, the historic museum and the extensive Haguenau Forest.",
    "kicker": "A town where imperial history meets woodland",
    "lead": "In northern Alsace, Haguenau brings together the legacy of a former imperial town, a lively centre and a vast forest landscape.",
    "support": "The map opens in the historic centre; nearby points reflect Europe Explorer’s current geographic coverage.",
    "cta": "Explore Haguenau on the map",
    "storyTitle": "A town where imperial history meets woodland",
    "story": "Haguenau grew along an important route through northern Alsace, close to the Moder River and a forest that shaped local life for centuries. A castle was established here in the twelfth century as a hunting residence for the Hohenstaufen emperors. In 1354 the town became one of the ten members of the Alsatian Décapole. Its former status is recalled by towers and gates, including the Tour des Pêcheurs and Tour des Chevaliers. The Musée Historique preserves archaeological finds and regional history. Beyond the town begins the Forêt d’Exception de Haguenau, an extensive woodland crossed by walking and cycling routes.",
    "factLabel": "Did you know?",
    "fact": "Haguenau was one of the ten towns in the Alsatian Décapole, founded in 1354.",
    "imageAlt": "The medieval Tour des Pêcheurs in Haguenau’s historic centre",
    "photoCredit": "Photo: Ji-Elle · CC BY-SA 3.0",
    "back": "Back to Grand Est"
  },
  "es": {
    "locale": "es_ES",
    "region": "Gran Este",
    "country": "Francia",
    "title": "Haguenau – ciudad imperial alsaciana junto a un gran bosque | Europe Explorer",
    "description": "Descubre las torres medievales, el museo histórico y el bosque de Haguenau.",
    "kicker": "Una ciudad entre la historia imperial y el paisaje forestal",
    "lead": "En el norte de Alsacia, Haguenau reúne el legado de una antigua ciudad imperial, un centro animado y un gran bosque.",
    "support": "El mapa se abre en el centro histórico; los demás puntos reflejan la cobertura geográfica actual de Europe Explorer.",
    "cta": "Explorar Haguenau en el mapa",
    "storyTitle": "Una ciudad entre la historia imperial y el paisaje forestal",
    "story": "Haguenau creció junto a una ruta del norte de Alsacia, cerca del río Moder y de un bosque que influyó durante siglos en la vida local. En el siglo XII se levantó aquí un castillo para los emperadores Hohenstaufen. En 1354 la ciudad pasó a formar parte de las diez ciudades de la Décapole alsaciana. Su antigua posición se recuerda en torres y puertas como la Tour des Pêcheurs y la Tour des Chevaliers. El Musée Historique conserva hallazgos arqueológicos y testimonios regionales. Más allá de las últimas calles comienza la Forêt d’Exception de Haguenau, un amplio bosque con rutas a pie y en bicicleta.",
    "factLabel": "¿Sabías que…?",
    "fact": "Haguenau fue una de las diez ciudades de la Décapole alsaciana, fundada en 1354.",
    "imageAlt": "La medieval Tour des Pêcheurs en el centro histórico de Haguenau",
    "photoCredit": "Photo: Ji-Elle · CC BY-SA 3.0",
    "back": "Volver a Gran Este"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Grand Est",
    "country": "France",
    "title": "Haguenau – cité impériale alsacienne aux portes d’une vaste forêt | Europe Explorer",
    "description": "Découvrez les tours médiévales, le musée historique et la forêt de Haguenau.",
    "kicker": "Une ville entre histoire impériale et paysage forestier",
    "lead": "Dans le nord de l’Alsace, Haguenau associe l’héritage d’une ancienne ville impériale, un centre animé et une vaste forêt.",
    "support": "La carte s’ouvre dans le centre historique ; les autres points reflètent la couverture géographique actuelle d’Europe Explorer.",
    "cta": "Explorer Haguenau sur la carte",
    "storyTitle": "Une ville entre histoire impériale et paysage forestier",
    "story": "Haguenau s’est développée près de la Moder et d’une forêt qui a marqué l’économie locale pendant des siècles. Un château y fut établi au XIIe siècle comme résidence de chasse des empereurs Hohenstaufen. En 1354, la ville devient l’une des dix villes de la Décapole alsacienne. Cette ancienne position se lit encore dans les tours et les portes, notamment la Tour des Pêcheurs et la Tour des Chevaliers. Le Musée Historique conserve des découvertes archéologiques et des témoignages régionaux. Au-delà des rues commence la Forêt d’Exception de Haguenau, un vaste massif parcouru de sentiers pédestres et cyclables.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Haguenau fut l’une des dix villes de la Décapole alsacienne, fondée en 1354.",
    "imageAlt": "La Tour des Pêcheurs médiévale dans le centre historique de Haguenau",
    "photoCredit": "Photo: Ji-Elle · CC BY-SA 3.0",
    "back": "Retour au Grand Est"
  },
  "it": {
    "locale": "it_IT",
    "region": "Grand Est",
    "country": "Francia",
    "title": "Haguenau – città imperiale alsaziana ai margini di una grande foresta | Europe Explorer",
    "description": "Scopri le torri medievali, il museo storico e la foresta di Haguenau.",
    "kicker": "Una città tra storia imperiale e paesaggio boschivo",
    "lead": "Nel nord dell’Alsazia, Haguenau unisce l’eredità di un’antica città imperiale a un centro vivace e a una grande foresta.",
    "support": "La mappa si apre nel centro storico; gli altri punti riflettono l’attuale copertura geografica di Europe Explorer.",
    "cta": "Esplora Haguenau sulla mappa",
    "storyTitle": "Una città tra storia imperiale e paesaggio boschivo",
    "story": "Haguenau si sviluppò lungo una via del nord dell’Alsazia, vicino al fiume Moder e a una foresta che influenzò la vita locale per secoli. Nel XII secolo vi fu costruito un castello come residenza di caccia degli imperatori Hohenstaufen. Nel 1354 la città entrò tra le dieci città della Décapole alsaziana. Il suo antico ruolo è ricordato da torri e porte, tra cui la Tour des Pêcheurs e la Tour des Chevaliers. Il Musée Historique conserva reperti archeologici e testimonianze regionali. Oltre le ultime strade inizia la Forêt d’Exception de Haguenau, un vasto bosco con percorsi pedonali e ciclabili.",
    "factLabel": "Lo sapevi?",
    "fact": "Haguenau fu una delle dieci città della Décapole alsaziana, fondata nel 1354.",
    "imageAlt": "La medievale Tour des Pêcheurs nel centro storico di Haguenau",
    "photoCredit": "Photo: Ji-Elle · CC BY-SA 3.0",
    "back": "Torna al Grand Est"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Grand Est",
    "country": "Frankrijk",
    "title": "Haguenau – keizerlijke Elzasser stad aan een uitgestrekt bos | Europe Explorer",
    "description": "Ontdek de middeleeuwse torens, het historisch museum en het bos van Haguenau.",
    "kicker": "Een stad waar keizerlijke geschiedenis en boslandschap samenkomen",
    "lead": "In Noord-Elzas verenigt Haguenau het erfgoed van een voormalige rijksstad met een levendig centrum en een groot bosgebied.",
    "support": "De kaart opent in het historische centrum; andere punten weerspiegelen de huidige geografische dekking van Europe Explorer.",
    "cta": "Ontdek Haguenau op de kaart",
    "storyTitle": "Een stad waar keizerlijke geschiedenis en boslandschap samenkomen",
    "story": "Haguenau groeide langs een belangrijke route in Noord-Elzas, dicht bij de rivier de Moder en een bos dat eeuwenlang het dagelijks leven bepaalde. In de twaalfde eeuw werd hier een kasteel gebouwd als jachtverblijf voor de Hohenstaufen-keizers. In 1354 werd de stad een van de tien steden van de Elzasser Décapole. De vroegere status is zichtbaar in torens en stadspoorten, waaronder de Tour des Pêcheurs en de Tour des Chevaliers. Het Musée Historique bewaart archeologische vondsten en regionale geschiedenis. Net buiten de stad begint de Forêt d’Exception de Haguenau, een uitgestrekt bos met wandel- en fietsroutes.",
    "factLabel": "Wist je dat?",
    "fact": "Haguenau was een van de tien steden van de in 1354 gestichte Elzasser Décapole.",
    "imageAlt": "De middeleeuwse Tour des Pêcheurs in het historische centrum van Haguenau",
    "photoCredit": "Photo: Ji-Elle · CC BY-SA 3.0",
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
