import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/laval'
const DESTINATION_ID='fr-laval'
const CENTER={"lat":"48.068383","lon":"-0.769119","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://upload.wikimedia.org/wikipedia/commons/f/ff/Ch%C3%A2teau_de_Laval-2018.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Laval-2018.jpg","author":"AirScott","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":3264,"height":2448}
const REGION_PATH='/places/france/pays-de-la-loire'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Laval","Laval, France","Laval, Mayenne","Laval, Pays de la Loire"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Pays de la Loire",
    "country": "Francie",
    "title": "Laval – středověký hrad nad řekou Mayenne | Europe Explorer",
    "description": "Poznejte Laval, město s tisíciletým hradem, dřevěným středověkým hourdem a příběhem malíře Henriho Rousseaua.",
    "kicker": "Hrad, který založil město",
    "lead": "Nad řekou Mayenne se zvedá hrad s mimořádně starou dřevěnou obrannou konstrukcí. Laval spojuje středověké dědictví s říčním životem a uměním.",
    "support": "Mapa se otevře u Vieux-Château a historického mostu přes Mayenne; další body vycházejí z aktuální geografické sítě Europe Exploreru.",
    "cta": "Prozkoumat Laval na mapě",
    "storyTitle": "Tisíc let nad Mayenne",
    "factLabel": "Věděli jste?",
    "fact": "Dřevěný hourd na hlavní věži hradu má konstrukční prvky datované do let 1219–1221.",
    "imageAlt": "Středověký hrad Laval nad řekou Mayenne",
    "back": "Zpět do Pays de la Loire",
    "story": "Laval vyrostlo na březích Mayenne kolem hradu, který dal kolem roku 1020 založit Guy de Dénéré. Původní dřevěné opevnění vystřídala kamenná pevnost a její válcová věž dodnes dominuje starému městu. Mimořádným svědectvím středověkého stavitelství je obranná dřevěná konstrukce hourd, jejíž trámy pocházejí z let 1219–1221. Hrad se v renesanci proměnil v reprezentativní sídlo a jeho fasády získaly bohatou výzdobu z tufu. Pod ním se přes řeku klene Vieux-Pont a v okolních ulicích se dochovaly hrázděné domy i stopy někdejších hradeb. Laval je také rodištěm malíře Henriho Rousseaua, zvaného Celník, jehož odkaz připomíná muzeum na hradě. Město tak spojuje říční krajinu, středověkou moc i osobitý příběh moderního umění."
  },
  "de": {
    "locale": "de_DE",
    "region": "Pays de la Loire",
    "country": "Frankreich",
    "title": "Laval – mittelalterliche Burg über der Mayenne | Europe Explorer",
    "description": "Entdecken Sie Laval mit seiner tausendjährigen Burg, dem mittelalterlichen Wehrgang und der Geschichte des Malers Henri Rousseau.",
    "kicker": "Eine Burg als Ursprung der Stadt",
    "lead": "Über der Mayenne erhebt sich eine Burg mit einem außergewöhnlich alten hölzernen Wehrgang. Laval verbindet mittelalterliches Erbe, Flussleben und Kunst.",
    "support": "Die Karte öffnet sich am Vieux-Château und der historischen Brücke über die Mayenne; weitere Punkte folgen dem geografischen Netzwerk von Europe Explorer.",
    "cta": "Laval auf der Karte entdecken",
    "storyTitle": "Tausend Jahre über der Mayenne",
    "factLabel": "Schon gewusst?",
    "fact": "Die Holzkonstruktion des Wehrgangs am Hauptturm wird auf die Jahre 1219 bis 1221 datiert.",
    "imageAlt": "Die mittelalterliche Burg von Laval über der Mayenne",
    "back": "Zurück nach Pays de la Loire",
    "story": "Laval entstand am Ufer der Mayenne rund um eine Burg, die Guy de Dénéré um 1020 anlegen ließ. Auf die ursprüngliche Holz-Erde-Anlage folgte eine steinerne Festung, deren runder Bergfried bis heute die Altstadt überragt. Besonders bemerkenswert ist der hölzerne Wehrgang, dessen Balken aus den Jahren 1219 bis 1221 stammen und zu den ältesten erhaltenen Dachkonstruktionen dieser Art in Frankreich zählen. In der Renaissance erhielt die Anlage repräsentative Fassaden mit reichem Tuffsteinschmuck. Unterhalb der Burg führt die Vieux-Pont über den Fluss; in den umliegenden Gassen stehen Fachwerkhäuser und Reste der alten Befestigung. Laval ist außerdem die Geburtsstadt des Malers Henri Rousseau, genannt Le Douanier, dessen Werk das Museum im Schloss würdigt."
  },
  "en": {
    "locale": "en_GB",
    "region": "Pays de la Loire",
    "country": "France",
    "title": "Laval – a medieval castle above the Mayenne | Europe Explorer",
    "description": "Discover Laval, its thousand-year-old castle, remarkable medieval timber gallery and the story of painter Henri Rousseau.",
    "kicker": "A castle at the heart of the town",
    "lead": "A castle with an exceptionally early timber defensive gallery rises above the Mayenne. Laval brings together medieval heritage, river life and art.",
    "support": "The map opens at the Vieux-Château and the historic bridge over the Mayenne; nearby points follow Europe Explorer’s geographic network.",
    "cta": "Explore Laval on the map",
    "storyTitle": "A thousand years above the Mayenne",
    "factLabel": "Did you know?",
    "fact": "The timber structure of the castle keep’s defensive gallery is dated to 1219–1221.",
    "imageAlt": "The medieval castle of Laval above the Mayenne river",
    "back": "Back to Pays de la Loire",
    "story": "Laval grew beside the Mayenne around a castle established by Guy de Dénéré around 1020. The first earth-and-timber stronghold gave way to a stone fortress, whose round keep still dominates the old town. One of its most remarkable features is the timber defensive gallery, with beams dated to 1219–1221 and regarded among France’s oldest surviving structures of this kind. During the Renaissance, the residence gained grand façades decorated with finely carved tuffeau stone. Below the castle, the medieval Vieux-Pont crosses the river, while nearby lanes preserve half-timbered houses and traces of the former walls. Laval is also the birthplace of painter Henri Rousseau, known as Le Douanier, whose work is celebrated in the museum housed in the castle."
  },
  "es": {
    "locale": "es_ES",
    "region": "Países del Loira",
    "country": "Francia",
    "title": "Laval – un castillo medieval sobre el río Mayenne | Europe Explorer",
    "description": "Descubre Laval, su castillo milenario, la galería defensiva medieval y la historia del pintor Henri Rousseau.",
    "kicker": "Un castillo en el origen de la ciudad",
    "lead": "Sobre el río Mayenne se alza un castillo con una extraordinaria galería defensiva de madera. Laval reúne patrimonio medieval, vida fluvial y arte.",
    "support": "El mapa se abre junto al Vieux-Château y el puente histórico sobre el Mayenne; los demás puntos siguen la red geográfica de Europe Explorer.",
    "cta": "Explorar Laval en el mapa",
    "storyTitle": "Mil años junto al Mayenne",
    "factLabel": "¿Sabías que…?",
    "fact": "La estructura de madera de la galería defensiva de la torre principal está fechada entre 1219 y 1221.",
    "imageAlt": "El castillo medieval de Laval sobre el río Mayenne",
    "back": "Volver a los Países del Loira",
    "story": "Laval creció junto al río Mayenne alrededor de un castillo que Guy de Dénéré mandó levantar hacia 1020. La primera fortificación de tierra y madera fue sustituida por una fortaleza de piedra, cuyo torreón circular todavía domina el casco antiguo. Una de sus piezas más singulares es la galería defensiva de madera, cuyos elementos se fechan entre 1219 y 1221 y figuran entre las estructuras de este tipo más antiguas conservadas en Francia. Durante el Renacimiento, el castillo adquirió fachadas señoriales decoradas con piedra de toba. A sus pies, el Vieux-Pont cruza el río y las calles cercanas conservan casas de entramado y restos de las antiguas murallas. Laval también es la ciudad natal del pintor Henri Rousseau, conocido como el Aduanero, cuya obra se recuerda en el museo del castillo."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Pays de la Loire",
    "country": "France",
    "title": "Laval – un château médiéval au-dessus de la Mayenne | Europe Explorer",
    "description": "Découvrez Laval, son château millénaire, son hourd médiéval en bois et l’histoire du peintre Henri Rousseau.",
    "kicker": "Un château à l’origine de la ville",
    "lead": "Au-dessus de la Mayenne se dresse un château doté d’un hourd en bois exceptionnellement ancien. Laval associe patrimoine médiéval, vie fluviale et art.",
    "support": "La carte s’ouvre au Vieux-Château et au pont historique sur la Mayenne ; les autres points suivent le réseau géographique d’Europe Explorer.",
    "cta": "Explorer Laval sur la carte",
    "storyTitle": "Mille ans au-dessus de la Mayenne",
    "factLabel": "Le saviez-vous ?",
    "fact": "La charpente du hourd de la tour maîtresse est datée de 1219 à 1221.",
    "imageAlt": "Le château médiéval de Laval dominant la rivière Mayenne",
    "back": "Retour aux Pays de la Loire",
    "story": "Laval s’est développée sur les rives de la Mayenne autour d’un château établi vers 1020 par Guy de Dénéré. La première fortification de terre et de bois fut remplacée par une forteresse de pierre, dont le donjon circulaire domine toujours la vieille ville. L’un de ses éléments les plus remarquables est le hourd en bois, une galerie défensive dont la charpente date de 1219 à 1221 et compte parmi les plus anciennes conservées en France. À la Renaissance, le château prit l’allure d’une résidence seigneuriale, avec des façades ornées de tuffeau. En contrebas, le Vieux-Pont franchit la rivière et les rues voisines gardent des maisons à pans de bois ainsi que des traces des anciennes fortifications."
  },
  "it": {
    "locale": "it_IT",
    "region": "Paesi della Loira",
    "country": "Francia",
    "title": "Laval – il castello medievale sopra la Mayenne | Europe Explorer",
    "description": "Scopri Laval, il suo castello millenario, il camminamento ligneo medievale e la storia del pittore Henri Rousseau.",
    "kicker": "Un castello all’origine della città",
    "lead": "Sopra la Mayenne si erge un castello con uno straordinario camminamento difensivo in legno. Laval unisce patrimonio medievale, vita fluviale e arte.",
    "support": "La mappa si apre presso il Vieux-Château e il ponte storico sulla Mayenne; gli altri punti seguono la rete geografica di Europe Explorer.",
    "cta": "Esplora Laval sulla mappa",
    "storyTitle": "Mille anni sopra la Mayenne",
    "factLabel": "Lo sapevi?",
    "fact": "La struttura lignea del camminamento difensivo della torre principale risale al 1219–1221.",
    "imageAlt": "Il castello medievale di Laval sopra il fiume Mayenne",
    "back": "Torna ai Paesi della Loira",
    "story": "Laval si sviluppò sulle rive della Mayenne attorno a un castello fondato intorno al 1020 da Guy de Dénéré. Alla prima fortificazione in terra e legno seguì una fortezza in pietra, il cui torrione circolare domina ancora il centro storico. Uno degli elementi più notevoli è il camminamento difensivo in legno, con travi datate tra il 1219 e il 1221, tra le strutture di questo tipo più antiche conservate in Francia. Durante il Rinascimento il castello assunse l’aspetto di una residenza signorile, con facciate decorate in pietra di tufo. Più in basso, il Vieux-Pont attraversa il fiume e le strade vicine conservano case a graticcio e tracce delle antiche mura. Laval è anche la città natale del pittore Henri Rousseau, detto il Doganiere, ricordato dal museo ospitato nel castello."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Pays de la Loire",
    "country": "Frankrijk",
    "title": "Laval – een middeleeuws kasteel boven de Mayenne | Europe Explorer",
    "description": "Ontdek Laval, het duizend jaar oude kasteel, de middeleeuwse houten verdedigingsgalerij en schilder Henri Rousseau.",
    "kicker": "Een kasteel als oorsprong van de stad",
    "lead": "Boven de Mayenne torent een kasteel uit met een uitzonderlijk oude houten verdedigingsgalerij. Laval verbindt middeleeuws erfgoed, rivierleven en kunst.",
    "support": "De kaart opent bij het Vieux-Château en de historische brug over de Mayenne; andere punten volgen het geografische netwerk van Europe Explorer.",
    "cta": "Ontdek Laval op de kaart",
    "storyTitle": "Duizend jaar boven de Mayenne",
    "factLabel": "Wist je dat?",
    "fact": "De houten constructie van de verdedigingsgalerij op de hoofdtoren dateert uit 1219–1221.",
    "imageAlt": "Het middeleeuwse kasteel van Laval boven de rivier de Mayenne",
    "back": "Terug naar Pays de la Loire",
    "story": "Laval groeide aan de oevers van de Mayenne rond een kasteel dat Guy de Dénéré omstreeks 1020 liet bouwen. De eerste versterking van aarde en hout maakte plaats voor een stenen burcht, waarvan de ronde donjon nog altijd boven de oude stad uitrijst. Bijzonder is de houten verdedigingsgalerij, waarvan de balken uit 1219–1221 dateren en tot de oudste bewaard gebleven constructies van dit type in Frankrijk behoren. Tijdens de renaissance kreeg het kasteel een voorname uitstraling met gevels die rijk zijn versierd met tufsteen. Beneden loopt de Vieux-Pont over de rivier; in de omliggende straten staan vakwerkhuizen en zijn resten van de vroegere stadsmuren te zien. Laval is de geboorteplaats van schilder Henri Rousseau, bekend als Le Douanier, aan wie het museum in het kasteel aandacht besteedt."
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
