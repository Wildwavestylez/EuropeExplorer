import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/brest'
const DESTINATION_ID='fr-brest'
const CENTER={"lat":"48.381256","lon":"-4.494708","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://upload.wikimedia.org/wikipedia/commons/5/5f/Brest_-_ch%C3%A2teau%2C_pr%C3%A9fecture_maritime.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Brest_-_ch%C3%A2teau,_pr%C3%A9fecture_maritime.jpg","author":"Fab5669","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":3264,"height":2448}
const REGION_PATH='/places/france/bretagne'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Brest","Brest, France","Brest, Finistère","Brest, Bretagne"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bretaň",
    "country": "Francie",
    "title": "Brest – Námořní pevnost nad přístavem Penfeld | Europe Explorer",
    "description": "Poznejte Brest: římské základy hradu, dědictví francouzského námořnictva a nové kulturní centrum Ateliers des Capucins.",
    "kicker": "Námořní pevnost nad přístavem Penfeld",
    "lead": "Brest vyrostl kolem vojenského přístavu; jeho hrad střeží ústí Penfeldu už od dob římské pevnosti.",
    "support": "Mapa se otevře u hradu Brest a Národního námořního muzea; další cíle vybírá geografická síť Europe Exploreru.",
    "cta": "Prozkoumat Brest na mapě",
    "storyTitle": "Od římské pevnosti k námořní základně",
    "factLabel": "Věděli jste?",
    "fact": "Hrad Brest stojí na místě opevnění, jehož historie sahá až do 3. století.",
    "imageAlt": "Hrad Brest a budova námořní prefektury nad přístavem Penfeld",
    "back": "Zpět do Bretaně",
    "story": "Brest se rozkládá kolem hlubokého přirozeného přístavu v zátoce Rade de Brest, kde řeka Penfeld ústí do moře. Na skalním ostrohu nad jejím ústím stojí hrad, jehož opevněné jádro navazuje na římskou pevnost ze 3. století. Během středověku se o strategické místo přeli bretaňští vévodové, Angličané a francouzská koruna; od 17. století se Brest proměnil v jednu z hlavních základen francouzského námořnictva. Vauban zde upravil obranu přístavu i městské opevnění. Hrad přežil bombardování druhé světové války téměř nepoškozený, zatímco velká část města byla zničena a po roce 1945 znovu vystavěna. Dnes v hradě sídlí Národní námořní muzeum a na protějším břehu Penfeldu ožívají bývalé dílny Ateliers des Capucins jako kulturní centrum."
  },
  "de": {
    "locale": "de_DE",
    "region": "Bretagne",
    "country": "Frankreich",
    "title": "Brest – Marinefestung über dem Hafen der Penfeld | Europe Explorer",
    "description": "Entdecken Sie Brest: römische Ursprünge des Schlosses, das Erbe der französischen Marine und die Ateliers des Capucins.",
    "kicker": "Marinefestung über dem Hafen der Penfeld",
    "lead": "Brest entwickelte sich rund um den Marinehafen; das Schloss bewacht die Mündung der Penfeld seit römischer Zeit.",
    "support": "Die Karte öffnet sich am Schloss Brest und dem Marinemuseum; weitere Ziele wählt das geografische Netzwerk von Europe Explorer.",
    "cta": "Brest auf der Karte entdecken",
    "storyTitle": "Von der römischen Festung zum Marinestützpunkt",
    "factLabel": "Schon gewusst?",
    "fact": "Das Schloss von Brest steht auf einem befestigten Platz mit Geschichte seit dem 3. Jahrhundert.",
    "imageAlt": "Schloss Brest und die Präfektur maritime über dem Hafen der Penfeld",
    "back": "Zurück in die Bretagne",
    "story": "Brest liegt an einem Naturhafen der Rade de Brest, wo der Fluss Penfeld ins Meer mündet. Auf einem Felsvorsprung über der Mündung steht das Schloss, dessen Befestigungen auf eine römische Anlage aus dem 3. Jahrhundert zurückgehen. Im Mittelalter stritten bretonische Herzöge, Engländer und die französische Krone um den Ort. Seit dem 17. Jahrhundert entwickelte sich Brest zu einem wichtigen Stützpunkt der französischen Marine; Vauban verstärkte den Hafen. Das Schloss überstand die Bombardierungen des Zweiten Weltkriegs fast unversehrt, während große Teile der Stadt zerstört und nach 1945 neu aufgebaut wurden. Heute beherbergt die Festung das Nationale Marinemuseum. Auf der anderen Seite der Penfeld wurden die früheren Werkstätten der Ateliers des Capucins zu einem lebendigen Kulturort."
  },
  "en": {
    "locale": "en_GB",
    "region": "Brittany",
    "country": "France",
    "title": "Brest – A naval fortress above the Penfeld harbour | Europe Explorer",
    "description": "Discover Brest: the castle’s Roman origins, France’s naval heritage and the cultural renewal of the Ateliers des Capucins.",
    "kicker": "A naval fortress above the Penfeld harbour",
    "lead": "Brest grew around a naval harbour, while its castle has guarded the mouth of the Penfeld since Roman times.",
    "support": "The map opens at Brest Castle and the National Maritime Museum; nearby destinations come from Europe Explorer’s geographic network.",
    "cta": "Explore Brest on the map",
    "storyTitle": "From Roman stronghold to naval base",
    "factLabel": "Did you know?",
    "fact": "Brest Castle stands on a fortified site whose history reaches back to the third century.",
    "imageAlt": "Brest Castle and the maritime prefecture above the Penfeld harbour",
    "back": "Back to Brittany",
    "story": "Brest grew around the deep natural harbour of the Rade de Brest, where the River Penfeld reaches the sea. A castle stands on the rocky spur above the river mouth, its fortifications building on a Roman stronghold dating from the third century. During the Middle Ages, Breton dukes, the English and the French crown all contested this strategic site. From the seventeenth century Brest became one of France’s principal naval bases, and Vauban strengthened both the harbour defences and the town’s fortifications. The castle survived the bombing of the Second World War almost intact, while much of the city was destroyed and rebuilt after 1945. Today the fortress houses the National Maritime Museum; across the Penfeld, the former Ateliers des Capucins workshops have become a major cultural space."
  },
  "es": {
    "locale": "es_ES",
    "region": "Bretaña",
    "country": "Francia",
    "title": "Brest – Una fortaleza naval sobre el puerto del Penfeld | Europe Explorer",
    "description": "Descubre Brest: los orígenes romanos del castillo, el legado naval francés y el nuevo espacio cultural de Ateliers des Capucins.",
    "kicker": "Una fortaleza naval sobre el puerto del Penfeld",
    "lead": "Brest creció alrededor de un puerto militar; su castillo vigila la desembocadura del Penfeld desde época romana.",
    "support": "El mapa se abre junto al castillo de Brest y el Museo Nacional de la Marina; otros destinos proceden de la red geográfica de Europe Explorer.",
    "cta": "Explorar Brest en el mapa",
    "storyTitle": "De fortaleza romana a base naval",
    "factLabel": "¿Sabías que…?",
    "fact": "El castillo de Brest ocupa un enclave fortificado cuya historia se remonta al siglo III.",
    "imageAlt": "Castillo de Brest y prefectura marítima sobre el puerto del Penfeld",
    "back": "Volver a Bretaña",
    "story": "Brest se desarrolló alrededor del puerto de la rada de Brest, donde el río Penfeld llega al mar. Sobre un promontorio rocoso junto a su desembocadura se alza el castillo, cuyas fortificaciones se apoyan en una fortaleza romana del siglo III. Durante la Edad Media, duques bretones, ingleses y la corona francesa disputaron este enclave. Desde el siglo XVII Brest se convirtió en una de las principales bases navales de Francia, y Vauban reforzó las defensas del puerto y de la ciudad. El castillo sobrevivió casi intacto a los bombardeos de la Segunda Guerra Mundial, mientras gran parte de la ciudad fue destruida y reconstruida después de 1945. Hoy alberga el Museo Nacional de la Marina; al otro lado del Penfeld, los antiguos talleres de Ateliers des Capucins son un espacio cultural."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bretagne",
    "country": "France",
    "title": "Brest – Une forteresse maritime au-dessus de la Penfeld | Europe Explorer",
    "description": "Découvrez Brest : les origines romaines du château, l’histoire navale française et le renouveau des Ateliers des Capucins.",
    "kicker": "Une forteresse maritime au-dessus de la Penfeld",
    "lead": "Brest s’est développée autour d’un port militaire ; son château veille sur l’embouchure de la Penfeld depuis l’époque romaine.",
    "support": "La carte s’ouvre près du château de Brest et du Musée national de la Marine ; les autres destinations proviennent du réseau géographique d’Europe Explorer.",
    "cta": "Explorer Brest sur la carte",
    "storyTitle": "De la forteresse romaine à la base navale",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le château de Brest occupe un site fortifié dont l’histoire remonte au IIIe siècle.",
    "imageAlt": "Château de Brest et préfecture maritime au-dessus du port de la Penfeld",
    "back": "Retour en Bretagne",
    "story": "Brest s’est développée autour du port naturel de la rade, là où la Penfeld rejoint la mer. Sur un éperon rocheux dominant son embouchure se dresse le château, dont les fortifications prolongent un site défensif romain du IIIe siècle. Au Moyen Âge, ducs de Bretagne, Anglais et pouvoir royal français se disputent ce point stratégique. À partir du XVIIe siècle, Brest devient l’une des bases de la Marine française ; Vauban renforce alors les défenses du port et de la ville. Le château sort presque intact des bombardements de la Seconde Guerre mondiale, tandis qu’une partie de la cité est détruite puis reconstruite après 1945. La forteresse accueille aujourd’hui le Musée national de la Marine. De l’autre côté de la Penfeld, les anciens ateliers des Capucins sont devenus un lieu culturel."
  },
  "it": {
    "locale": "it_IT",
    "region": "Bretagna",
    "country": "Francia",
    "title": "Brest – Una fortezza navale sopra il porto della Penfeld | Europe Explorer",
    "description": "Scopri Brest: le origini romane del castello, la storia navale francese e la rinascita culturale degli Ateliers des Capucins.",
    "kicker": "Una fortezza navale sopra il porto della Penfeld",
    "lead": "Brest nacque intorno a un porto militare; il suo castello sorveglia la foce della Penfeld fin dall’epoca romana.",
    "support": "La mappa si apre presso il castello di Brest e il Museo nazionale della Marina; gli altri luoghi provengono dalla rete geografica di Europe Explorer.",
    "cta": "Esplora Brest sulla mappa",
    "storyTitle": "Dalla fortezza romana alla base navale",
    "factLabel": "Lo sapevi?",
    "fact": "Il castello di Brest sorge su un sito fortificato la cui storia risale al III secolo.",
    "imageAlt": "Castello di Brest e prefettura marittima sopra il porto della Penfeld",
    "back": "Torna in Bretagna",
    "story": "Brest si sviluppò intorno al profondo porto naturale della rada, dove il fiume Penfeld raggiunge il mare. Su uno sperone roccioso sopra la foce sorge il castello, le cui fortificazioni si innestano su una roccaforte romana del III secolo. Nel Medioevo duchi bretoni, inglesi e corona francese si contesero questo luogo strategico. Dal Seicento Brest divenne una delle principali basi navali francesi e Vauban rafforzò le difese del porto e della città. Il castello uscì quasi indenne dai bombardamenti della Seconda guerra mondiale, mentre gran parte della città fu distrutta e ricostruita dopo il 1945. Oggi la fortezza ospita il Museo nazionale della Marina; sull’altra riva della Penfeld, gli antichi laboratori degli Ateliers des Capucins sono diventati un importante spazio culturale."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Bretagne",
    "country": "Frankrijk",
    "title": "Brest – Een marinevesting boven de haven van de Penfeld | Europe Explorer",
    "description": "Ontdek Brest: de Romeinse oorsprong van het kasteel, het Franse maritieme erfgoed en de culturele vernieuwing van Ateliers des Capucins.",
    "kicker": "Een marinevesting boven de haven van de Penfeld",
    "lead": "Brest groeide rond een marinehaven; het kasteel bewaakt de monding van de Penfeld al sinds de Romeinse tijd.",
    "support": "De kaart opent bij het kasteel van Brest en het Nationaal Maritiem Museum; andere bestemmingen komen uit het geografische netwerk van Europe Explorer.",
    "cta": "Ontdek Brest op de kaart",
    "storyTitle": "Van Romeinse vesting tot marinebasis",
    "factLabel": "Wist je dat?",
    "fact": "Het kasteel van Brest staat op een versterkte plek met een geschiedenis die teruggaat tot de derde eeuw.",
    "imageAlt": "Kasteel van Brest en de maritieme prefectuur boven de haven van de Penfeld",
    "back": "Terug naar Bretagne",
    "story": "Brest groeide rond de haven van de Rade de Brest, waar de rivier de Penfeld in zee uitmondt. Op een rotsachtige uitloper boven de riviermonding staat het kasteel, waarvan de verdedigingswerken voortbouwen op een Romeinse vesting uit de derde eeuw. In de middeleeuwen streden Bretonse hertogen, Engelsen en de Franse kroon om deze plek. Vanaf de zeventiende eeuw werd Brest een marinebasis van Frankrijk; Vauban versterkte de havenverdediging. Het kasteel doorstond de bombardementen van de Tweede Wereldoorlog vrijwel ongeschonden, terwijl grote delen van de stad werden verwoest en na 1945 herbouwd. Tegenwoordig huisvest de vesting het Nationaal Maritiem Museum. Aan de overkant van de Penfeld zijn de voormalige werkplaatsen van Ateliers des Capucins een culturele ontmoetingsplek geworden."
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
