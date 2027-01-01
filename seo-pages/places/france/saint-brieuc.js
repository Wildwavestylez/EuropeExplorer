import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/saint-brieuc'
const DESTINATION_ID='fr-saint-brieuc'
const CENTER={"lat":"48.51417","lon":"-2.76417","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://upload.wikimedia.org/wikipedia/commons/2/2c/Saint-Brieuc_%2822%29_Cath%C3%A9drale_01.JPG","filePage":"https://commons.wikimedia.org/wiki/File:Saint-Brieuc_(22)_Cath%C3%A9drale_01.JPG","author":"GO69","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":2976,"height":3968}
const REGION_PATH='/places/france/bretagne'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Saint-Brieuc","Saint-Brieuc, France","Saint-Brieuc, Bretagne"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bretaň",
    "country": "Francie",
    "title": "Saint-Brieuc – Opevněná katedrála nad zálivem | Europe Explorer",
    "description": "Saint-Brieuc vyrůstá kolem opevněné katedrály Saint-Étienne nad údolím Gouët a přílivovými pláněmi severní Bretaně.",
    "kicker": "Opevněná katedrála nad zálivem",
    "lead": "Saint-Brieuc vyrůstá kolem opevněné katedrály Saint-Étienne nad údolím Gouët a přílivovými pláněmi severní Bretaně.",
    "support": "Mapa se otevře u katedrály Saint-Étienne; další cíle vybírá geografická síť Europe Exploreru.",
    "cta": "Prozkoumat město na mapě",
    "storyTitle": "Historie a charakter města",
    "factLabel": "Věděli jste?",
    "fact": "Katedrála Saint-Étienne patří mezi vzácné opevněné katedrály v Bretani.",
    "imageAlt": "Západní průčelí opevněné katedrály Saint-Étienne v Saint-Brieuc",
    "back": "Zpět do regionu",
    "story": "Saint-Brieuc se rozvíjelo kolem katedrály Saint-Étienne na vyvýšenině nad údolím řeky Gouët. Její mohutné věže a opevněný vzhled připomínají období, kdy církevní stavby musely plnit také obrannou úlohu. Katedrála patří mezi vzácné opevněné katedrály v Bretani a její západní průčelí je jednou z dominant historického centra. Město nese jméno svatého Brieuca, mnicha spojovaného s raně středověkou křesťanskou tradicí Armoriky. Staré ulice vedou k náměstím a domům, které vyprávějí o někdejším obchodním a správním významu sídla. Nedaleko se otevírá záliv Saint-Brieuc, chráněná přírodní oblast známá přílivovými pláněmi, ptactvem a proměnlivou pobřežní krajinou. Odtud je patrné, jak blízko má město k moři."
  },
  "de": {
    "locale": "de_DE",
    "region": "Bretagne",
    "country": "Frankreich",
    "title": "Saint-Brieuc – Wehrkathedrale über der Bucht | Europe Explorer",
    "description": "Saint-Brieuc entwickelte sich rund um die befestigte Kathedrale Saint-Étienne über dem Gouët-Tal und den Gezeitenflächen der Nordbretagne.",
    "kicker": "Wehrkathedrale über der Bucht",
    "lead": "Saint-Brieuc entwickelte sich rund um die befestigte Kathedrale Saint-Étienne über dem Gouët-Tal und den Gezeitenflächen der Nordbretagne.",
    "support": "Die Karte öffnet sich an der Kathedrale Saint-Étienne; weitere Ziele wählt das geografische Netzwerk von Europe Explorer.",
    "cta": "Stadt auf der Karte entdecken",
    "storyTitle": "Geschichte und Charakter der Stadt",
    "factLabel": "Schon gewusst?",
    "fact": "Die Kathedrale Saint-Étienne zählt zu den seltenen befestigten Kathedralen der Bretagne.",
    "imageAlt": "Westfassade der befestigten Kathedrale Saint-Étienne in Saint-Brieuc",
    "back": "Zurück zur Region",
    "story": "Saint-Brieuc entwickelte sich rund um die Kathedrale Saint-Étienne auf einer Anhöhe über dem Tal des Gouët. Ihre massiven Türme und das wehrhafte Erscheinungsbild erinnern an eine Zeit, in der Kirchenbauten auch Verteidigungsaufgaben übernehmen mussten. Die Kathedrale zählt zu den seltenen befestigten Kathedralen der Bretagne; ihre Westfassade ist eines der markantesten Wahrzeichen der Altstadt. Der Stadtname erinnert an den heiligen Brieuc, einen Mönch der frühmittelalterlichen christlichen Tradition der Armorica. Alte Straßen führen zu Plätzen und Häusern, die von der einstigen Handels- und Verwaltungsrolle erzählen. In der Nähe liegt die Bucht von Saint-Brieuc, ein geschütztes Naturgebiet mit ausgedehnten Wattflächen, Vogelwelt und wechselnden Küstenlandschaften."
  },
  "en": {
    "locale": "en_GB",
    "region": "Brittany",
    "country": "France",
    "title": "Saint-Brieuc – A fortified cathedral above the bay | Europe Explorer",
    "description": "Saint-Brieuc grew around fortified Saint-Étienne Cathedral above the Gouët valley and the tidal flats of northern Brittany.",
    "kicker": "A fortified cathedral above the bay",
    "lead": "Saint-Brieuc grew around fortified Saint-Étienne Cathedral above the Gouët valley and the tidal flats of northern Brittany.",
    "support": "The map opens at Saint-Étienne Cathedral; further destinations are selected by Europe Explorer’s geographic network.",
    "cta": "Explore the city on the map",
    "storyTitle": "The story of the town",
    "factLabel": "Did you know?",
    "fact": "Saint-Étienne Cathedral is one of Brittany’s rare fortified cathedrals.",
    "imageAlt": "Western façade of fortified Saint-Étienne Cathedral in Saint-Brieuc",
    "back": "Back to the region",
    "story": "Saint-Brieuc grew around Saint-Étienne Cathedral on high ground above the valley of the Gouët. Its massive towers and defensive appearance recall a period when religious buildings also had to serve as places of refuge. The cathedral is one of Brittany’s rare fortified churches of this scale, and its western façade remains a defining feature of the historic centre. The town takes its name from Saint Brieuc, a monk associated with the early medieval Christian traditions of Armorica. Old streets lead towards squares and houses that reflect the settlement’s former commercial and administrative role. Nearby, the Bay of Saint-Brieuc opens into a protected natural area known for broad tidal flats, birdlife and changing coastal scenery."
  },
  "es": {
    "locale": "es_ES",
    "region": "Bretaña",
    "country": "Francia",
    "title": "Saint-Brieuc – Una catedral fortificada sobre la bahía | Europe Explorer",
    "description": "Saint-Brieuc creció alrededor de la catedral fortificada de Saint-Étienne, sobre el valle del Gouët y las zonas intermareales del norte de Bretaña.",
    "kicker": "Una catedral fortificada sobre la bahía",
    "lead": "Saint-Brieuc creció alrededor de la catedral fortificada de Saint-Étienne, sobre el valle del Gouët y las zonas intermareales del norte de Bretaña.",
    "support": "El mapa se abre junto a la catedral de Saint-Étienne; otros destinos proceden de la red geográfica de Europe Explorer.",
    "cta": "Explorar la ciudad en el mapa",
    "storyTitle": "Historia y carácter de la ciudad",
    "factLabel": "¿Sabías que…?",
    "fact": "La catedral de Saint-Étienne es una de las escasas catedrales fortificadas de Bretaña.",
    "imageAlt": "Fachada occidental de la catedral fortificada Saint-Étienne en Saint-Brieuc",
    "back": "Volver a la región",
    "story": "Saint-Brieuc creció alrededor de la catedral de Saint-Étienne, situada en una elevación sobre el valle del Gouët. Sus torres macizas y su aspecto defensivo recuerdan una época en la que los edificios religiosos también debían ofrecer protección. La catedral es una de las pocas catedrales fortificadas de Bretaña y su fachada occidental sigue siendo uno de los símbolos del casco antiguo. La ciudad lleva el nombre de san Brieuc, un monje vinculado a las primeras tradiciones cristianas medievales de Armórica. Las calles antiguas conducen a plazas y casas que evocan la antigua función comercial y administrativa del lugar. Cerca se abre la bahía de Saint-Brieuc, un espacio natural protegido conocido por sus zonas intermareales, sus aves y sus paisajes costeros."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bretagne",
    "country": "France",
    "title": "Saint-Brieuc – Une cathédrale fortifiée au-dessus de la baie | Europe Explorer",
    "description": "Saint-Brieuc s’est développée autour de la cathédrale fortifiée Saint-Étienne, au-dessus de la vallée du Gouët et des estrans du nord de la Bretagne.",
    "kicker": "Une cathédrale fortifiée au-dessus de la baie",
    "lead": "Saint-Brieuc s’est développée autour de la cathédrale fortifiée Saint-Étienne, au-dessus de la vallée du Gouët et des estrans du nord de la Bretagne.",
    "support": "La carte s’ouvre près de la cathédrale Saint-Étienne ; les autres destinations proviennent du réseau géographique d’Europe Explorer.",
    "cta": "Explorer la ville sur la carte",
    "storyTitle": "Histoire et caractère de la ville",
    "factLabel": "Le saviez-vous ?",
    "fact": "La cathédrale Saint-Étienne compte parmi les rares cathédrales fortifiées de Bretagne.",
    "imageAlt": "Façade occidentale de la cathédrale fortifiée Saint-Étienne à Saint-Brieuc",
    "back": "Retour à la région",
    "story": "Saint-Brieuc s’est développée autour de la cathédrale Saint-Étienne, sur un promontoire dominant la vallée du Gouët. Ses tours massives et son allure défensive rappellent une époque où les édifices religieux devaient aussi protéger les habitants. La cathédrale compte parmi les rares cathédrales fortifiées de Bretagne ; sa façade occidentale demeure l’un des repères majeurs du centre ancien. La ville porte le nom de saint Brieuc, moine associé aux premières traditions chrétiennes médiévales de l’Armorique. Les rues anciennes conduisent vers des places et des maisons qui témoignent de son rôle commercial et administratif. À proximité s’étend la baie de Saint-Brieuc, espace naturel protégé connu pour ses vastes estrans et ses paysages littoraux."
  },
  "it": {
    "locale": "it_IT",
    "region": "Bretagna",
    "country": "Francia",
    "title": "Saint-Brieuc – Una cattedrale fortificata sopra la baia | Europe Explorer",
    "description": "Saint-Brieuc si sviluppò intorno alla cattedrale fortificata di Saint-Étienne, sopra la valle del Gouët e le distese di marea della Bretagna settentrionale.",
    "kicker": "Una cattedrale fortificata sopra la baia",
    "lead": "Saint-Brieuc si sviluppò intorno alla cattedrale fortificata di Saint-Étienne, sopra la valle del Gouët e le distese di marea della Bretagna settentrionale.",
    "support": "La mappa si apre presso la cattedrale Saint-Étienne; gli altri luoghi provengono dalla rete geografica di Europe Explorer.",
    "cta": "Esplora la città sulla mappa",
    "storyTitle": "Storia e carattere della città",
    "factLabel": "Lo sapevi?",
    "fact": "La cattedrale di Saint-Étienne è una delle rare cattedrali fortificate della Bretagna.",
    "imageAlt": "Facciata occidentale della cattedrale fortificata Saint-Étienne a Saint-Brieuc",
    "back": "Torna alla regione",
    "story": "Saint-Brieuc si sviluppò intorno alla cattedrale di Saint-Étienne, su un’altura che domina la valle del Gouët. Le sue torri massicce e l’aspetto difensivo ricordano un’epoca in cui gli edifici religiosi dovevano offrire anche protezione. La cattedrale è una delle poche cattedrali fortificate della Bretagna e la facciata occidentale resta uno dei segni distintivi del centro storico. La città prende il nome da san Brieuc, monaco legato alle prime tradizioni cristiane medievali dell’Armorica. Le strade antiche conducono a piazze e case che raccontano il passato commerciale e amministrativo del luogo. Poco distante si apre la baia di Saint-Brieuc, area naturale protetta nota per le distese di marea e i paesaggi costieri."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Bretagne",
    "country": "Frankrijk",
    "title": "Saint-Brieuc – Een versterkte kathedraal boven de baai | Europe Explorer",
    "description": "Saint-Brieuc groeide rond de versterkte kathedraal Saint-Étienne boven het dal van de Gouët en de getijdenvlaktes van noordelijk Bretagne.",
    "kicker": "Een versterkte kathedraal boven de baai",
    "lead": "Saint-Brieuc groeide rond de versterkte kathedraal Saint-Étienne boven het dal van de Gouët en de getijdenvlaktes van noordelijk Bretagne.",
    "support": "De kaart opent bij de kathedraal Saint-Étienne; andere bestemmingen komen uit het geografische netwerk van Europe Explorer.",
    "cta": "Ontdek de stad op de kaart",
    "storyTitle": "De geschiedenis en het karakter van de stad",
    "factLabel": "Wist je dat?",
    "fact": "De kathedraal Saint-Étienne behoort tot de zeldzame versterkte kathedralen van Bretagne.",
    "imageAlt": "Westgevel van de versterkte kathedraal Saint-Étienne in Saint-Brieuc",
    "back": "Terug naar de regio",
    "story": "Saint-Brieuc groeide rond de kathedraal Saint-Étienne op een hoogte boven het dal van de Gouët. De zware torens en het verdedigende uiterlijk herinneren aan een tijd waarin kerkgebouwen ook bescherming moesten bieden. De kathedraal is een van de zeldzame versterkte kathedralen van Bretagne en de westgevel vormt nog altijd een herkenningspunt van de oude stad. De plaats is genoemd naar de heilige Brieuc, een monnik die verbonden is met de vroegmiddeleeuwse christelijke tradities van Armorica. Oude straten leiden naar pleinen en huizen die herinneren aan de vroegere handels- en bestuursfunctie. Vlakbij ligt de baai van Saint-Brieuc, een beschermd natuurgebied met uitgestrekte getijdenvlaktes en wisselende kustlandschappen."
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
