import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/aalen'
const DESTINATION_ID='de-aalen'
const CENTER={lat:'48.8379',lon:'10.0930',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://upload.wikimedia.org/wikipedia/commons/c/c7/Aalen_Historisches_Rathaus.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Aalen_Historisches_Rathaus.jpg","author":"Memorino","license":"CC BY-SA 3.0 DE","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/de/"}
const REGION_PATH='/places/germany/baden-wuerttemberg'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Aalen – římský Limes a historické město Ostalbkreis | Europe Explorer",
    "description": "Objevte Aalen: římské jezdecké kastelum, muzeum Limesu, historickou radnici a město na okraji Švábské Alby.",
    "kicker": "Bádensko-Württembersko · město římského Limesu a východního Württemberska",
    "lead": "Aalen spojuje příběh římské hranice s někdejším svobodným říšským městem a živým centrem v krajině Švábské Alby.",
    "support": "Prozkoumejte historické centrum, Limesmuseum i okolí Aalenu přímo na interaktivní mapě Europe Exploreru.",
    "cta": "Objevit Aalen na mapě",
    "storyTitle": "Od římského jezdeckého kastela ke svobodnému říšskému městu",
    "story": "Aalen leží v údolí horního Kocheru na severovýchodním okraji Švábské Alby. Jeho okolí bylo významné už v římské době: ve 2. století zde vzniklo velké jezdecké kastelum na hranici provincie Raetia, poblíž obranného systému Limesu. Dnes jeho příběh přibližuje Limesmuseum, které stojí na místě někdejšího tábora a vystavuje nálezy z římského pohraničí. Samotné město se v písemných pramenech objevuje kolem roku 1136 jako ves Alon; jeho založení se klade přibližně do let 1241–1246. Roku 1360 získalo status svobodného říšského města. Velký požár v roce 1634 změnil podobu centra a řada budov musela být znovu vystavěna. Později Aalen rozvíjela těžba železné rudy, železnice a průmysl. Dnes je správním centrem Ostalbkreis a vstupní branou do okolní krajiny i římského dědictví.",
    "factLabel": "Věděli jste?",
    "fact": "Aalenské římské jezdecké kastelum patřilo k největším severně od Alp.",
    "imageAlt": "Historická radnice s kašnou na tržišti v Aalenu",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Aalen – Römerlager am Limes und historische Reichsstadt | Europe Explorer",
    "description": "Entdecke Aalen mit dem römischen Reiterkastell, Limesmuseum, historischem Rathaus und der Landschaft der Schwäbischen Alb.",
    "kicker": "Baden-Württemberg · Limesstadt und Zentrum Ostwürttembergs",
    "lead": "Aalen verbindet die Geschichte der römischen Grenze mit einer ehemaligen Freien Reichsstadt und einem lebendigen Zentrum am Rand der Schwäbischen Alb.",
    "support": "Erkunde Altstadt, Limesmuseum und Aalener Umgebung direkt auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Aalen auf der Karte entdecken",
    "storyTitle": "Vom römischen Reiterkastell zur Freien Reichsstadt",
    "story": "Aalen liegt im Tal des oberen Kochers am nordöstlichen Rand der Schwäbischen Alb. Schon in römischer Zeit war die Gegend bedeutend: Im 2. Jahrhundert entstand hier ein großes Reiterkastell an der Grenze der Provinz Raetia, nahe dem Limes. Das Limesmuseum erzählt heute davon und befindet sich auf dem Gelände des einstigen Kastells. Die Stadt selbst wird um 1136 als Dorf Alon erstmals erwähnt; ihre Gründung wird auf etwa 1241 bis 1246 datiert. 1360 erhielt Aalen den Status einer Freien Reichsstadt. Ein großer Stadtbrand im Jahr 1634 prägte das Zentrum neu und machte den Wiederaufbau vieler Gebäude nötig. Später förderten Eisenerzbergbau, Eisenbahn und Industrie die Entwicklung. Heute ist Aalen Kreisstadt des Ostalbkreises und ein Ausgangspunkt, um das römische Erbe und die Landschaft der Schwäbischen Alb zu entdecken.",
    "factLabel": "Schon gewusst?",
    "fact": "Das römische Reiterkastell von Aalen gehörte zu den größten nördlich der Alpen.",
    "imageAlt": "Historisches Rathaus und Marktbrunnen im Zentrum von Aalen",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_US",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Aalen – Roman cavalry fort on the Limes | Europe Explorer",
    "description": "Explore Aalen, with its Roman cavalry fort, Limes Museum, historic town hall and setting on the Swabian Alb.",
    "kicker": "Baden-Württemberg · Roman frontier town and centre of eastern Württemberg",
    "lead": "Aalen brings together the story of Rome’s frontier, a former Free Imperial City and a lively town on the edge of the Swabian Alb.",
    "support": "Explore the historic centre, Limes Museum and the area around Aalen on the interactive Europe Explorer map.",
    "cta": "Discover Aalen on the map",
    "storyTitle": "From a Roman cavalry fort to a Free Imperial City",
    "story": "Aalen lies in the upper Kocher valley, at the northeastern edge of the Swabian Alb. The area mattered in Roman times: in the 2nd century, a large cavalry fort was built here on the frontier of the province of Raetia, close to the Limes defensive system. The Limes Museum now tells this story from the site of the former camp, presenting finds from the Roman frontier. The town itself first appears in written records around 1136 as the village of Alon; its foundation is usually dated to about 1241–1246. In 1360, Aalen became a Free Imperial City. A major fire in 1634 reshaped the centre and forced many buildings to be rebuilt. Later, iron-ore mining, the railway and industry helped drive its growth. Today Aalen is the administrative centre of the Ostalb district and a gateway to the region’s Roman heritage and the landscapes of the Swabian Alb.",
    "factLabel": "Did you know?",
    "fact": "Aalen’s Roman cavalry fort was among the largest north of the Alps.",
    "imageAlt": "Historic town hall and market fountain in central Aalen",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Württemberg",
    "country": "Alemania",
    "title": "Aalen – fortaleza romana del Limes y ciudad histórica | Europe Explorer",
    "description": "Descubre Aalen, con su fuerte romano de caballería, el Museo del Limes, el ayuntamiento histórico y la Suabia Jura.",
    "kicker": "Baden-Württemberg · ciudad romana y centro de Württemberg oriental",
    "lead": "Aalen reúne la historia de la frontera romana, una antigua Ciudad Imperial Libre y un animado centro junto a la Suabia Jura.",
    "support": "Explora el casco histórico, el Museo del Limes y los alrededores de Aalen en el mapa interactivo de Europe Explorer.",
    "cta": "Descubrir Aalen en el mapa",
    "storyTitle": "De un fuerte romano de caballería a Ciudad Imperial Libre",
    "story": "Aalen se encuentra en el valle del Kocher superior, en el extremo nororiental de la Suabia Jura. La zona ya fue importante en época romana: en el siglo II se construyó aquí un gran fuerte de caballería en la frontera de la provincia de Raetia, cerca del sistema defensivo del Limes. El Museo del Limes, situado en el antiguo recinto militar, explica hoy esta historia y expone hallazgos de la frontera romana. La localidad aparece en documentos hacia 1136 como el pueblo de Alon; su fundación suele situarse entre 1241 y 1246. En 1360 obtuvo el estatus de Ciudad Imperial Libre. Un gran incendio en 1634 transformó el centro y obligó a reconstruir muchos edificios. Más tarde, la minería del hierro, el ferrocarril y la industria impulsaron su desarrollo. Hoy Aalen es la capital administrativa del distrito de Ostalb y una puerta de entrada al legado romano y los paisajes de la Suabia Jura.",
    "factLabel": "¿Sabías que…?",
    "fact": "El fuerte romano de caballería de Aalen fue uno de los mayores al norte de los Alpes.",
    "imageAlt": "Ayuntamiento histórico y fuente de la plaza del mercado de Aalen",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Aalen – fort romain du Limes et ancienne ville impériale | Europe Explorer",
    "description": "Découvrez Aalen, son fort romain de cavalerie, le musée du Limes, son hôtel de ville historique et la région du Jura souabe.",
    "kicker": "Bade-Wurtemberg · ville du Limes et centre de l’est du Wurtemberg",
    "lead": "Aalen associe l’histoire de la frontière romaine, une ancienne ville libre d’Empire et un centre animé au bord du Jura souabe.",
    "support": "Explorez le centre historique, le musée du Limes et les environs d’Aalen sur la carte interactive Europe Explorer.",
    "cta": "Découvrir Aalen sur la carte",
    "storyTitle": "Du fort romain de cavalerie à la ville libre d’Empire",
    "story": "Aalen se trouve dans la vallée du Kocher supérieur, à la limite nord-est du Jura souabe. La région était déjà importante à l’époque romaine : au IIe siècle, un grand fort de cavalerie fut construit ici sur la frontière de la province de Raetia, près du système défensif du Limes. Le musée du Limes raconte aujourd’hui cette histoire sur le site de l’ancien camp et présente des découvertes de la frontière romaine. La ville apparaît dans les sources vers 1136 sous le nom de village d’Alon ; sa fondation est généralement située entre 1241 et 1246. En 1360, Aalen devint une ville libre d’Empire. Un grand incendie en 1634 transforma le centre et imposa la reconstruction de nombreux bâtiments. Plus tard, l’extraction du minerai de fer, le chemin de fer et l’industrie soutinrent son essor. Aujourd’hui, Aalen est le chef-lieu de l’Ostalbkreis et une porte d’entrée vers le patrimoine romain et les paysages du Jura souabe.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le fort romain de cavalerie d’Aalen fut l’un des plus grands au nord des Alpes.",
    "imageAlt": "Hôtel de ville historique et fontaine du marché au centre d’Aalen",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Aalen – forte romano sul Limes e città imperiale storica | Europe Explorer",
    "description": "Scopri Aalen, con il forte romano di cavalleria, il Museo del Limes, il municipio storico e il paesaggio del Giura Svevo.",
    "kicker": "Baden-Württemberg · città del Limes e centro della Württemberg orientale",
    "lead": "Aalen unisce la storia del confine romano, un’antica città libera dell’Impero e un vivace centro ai margini del Giura Svevo.",
    "support": "Esplora il centro storico, il Museo del Limes e i dintorni di Aalen sulla mappa interattiva di Europe Explorer.",
    "cta": "Scoprire Aalen sulla mappa",
    "storyTitle": "Dal forte romano di cavalleria alla città libera dell’Impero",
    "story": "Aalen sorge nella valle dell’alto Kocher, sul margine nord-orientale del Giura Svevo. La zona era importante già in epoca romana: nel II secolo vi fu costruito un grande forte di cavalleria sul confine della provincia di Raetia, vicino al sistema difensivo del Limes. Il Museo del Limes racconta oggi questa storia sul sito dell’antico accampamento e presenta reperti della frontiera romana. La città compare nelle fonti intorno al 1136 come villaggio di Alon; la sua fondazione viene generalmente datata tra il 1241 e il 1246. Nel 1360 Aalen divenne città libera dell’Impero. Un grande incendio nel 1634 cambiò il centro e rese necessaria la ricostruzione di molti edifici. In seguito, estrazione del minerale di ferro, ferrovia e industria ne favorirono lo sviluppo. Oggi Aalen è il capoluogo dell’Ostalbkreis e punto di partenza per scoprire il patrimonio romano e i paesaggi del Giura Svevo.",
    "factLabel": "Lo sapevi?",
    "fact": "Il forte romano di cavalleria di Aalen fu uno dei più grandi a nord delle Alpi.",
    "imageAlt": "Municipio storico e fontana del mercato nel centro di Aalen",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Aalen – Romeins cavaleriefort aan de Limes | Europe Explorer",
    "description": "Ontdek Aalen met het Romeinse cavaleriefort, het Limesmuseum, het historische stadhuis en de Schwäbische Alb.",
    "kicker": "Baden-Württemberg · Limesstad en centrum van Oost-Württembergs",
    "lead": "Aalen verbindt de geschiedenis van de Romeinse grens met een voormalige Vrije Rijksstad en een levendig centrum aan de rand van de Schwäbische Alb.",
    "support": "Verken het historische centrum, het Limesmuseum en de omgeving van Aalen op de interactieve Europe Explorer-kaart.",
    "cta": "Aalen op de kaart ontdekken",
    "storyTitle": "Van Romeins cavaleriefort tot Vrije Rijksstad",
    "story": "Aalen ligt in het dal van de bovenloop van de Kocher, aan de noordoostelijke rand van de Schwäbische Alb. De streek was al in de Romeinse tijd belangrijk: in de 2e eeuw werd hier een groot cavaleriefort gebouwd aan de grens van de provincie Raetia, vlak bij het verdedigingssysteem van de Limes. Het Limesmuseum vertelt dit verhaal op de locatie van het voormalige kamp en toont vondsten uit de Romeinse grensstreek. Aalen wordt rond 1136 voor het eerst vermeld als het dorp Alon; de stichting van de stad wordt meestal tussen 1241 en 1246 geplaatst. In 1360 kreeg Aalen de status van Vrije Rijksstad. Een grote brand in 1634 veranderde het centrum en maakte herbouw van veel gebouwen noodzakelijk. Later stimuleerden ijzerertsmijnbouw, spoorweg en industrie de groei. Tegenwoordig is Aalen de Kreisstadt van de Ostalbkreis en een toegangspoort tot het Romeinse erfgoed en de landschappen van de Schwäbische Alb.",
    "factLabel": "Wist je dat?",
    "fact": "Het Romeinse cavaleriefort in Aalen was een van de grootste ten noorden van de Alpen.",
    "imageAlt": "Historisch stadhuis en marktfontein in het centrum van Aalen",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Aalen','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Baden-Württemberg, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Aalen','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Aalen</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Aalen</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="5184" height="3183" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
