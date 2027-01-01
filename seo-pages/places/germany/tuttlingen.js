import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org'
const SLUG='/places/germany/tuttlingen'
const DESTINATION_ID='de-tuttlingen'
const CENTER={lat:'47.9846',lon:'8.8177',zoom:'15'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:"https://upload.wikimedia.org/wikipedia/commons/e/e7/Landappbw_964923_1818_Burgruine_Honberg_Tuttlingen.jpg",filePage:"https://commons.wikimedia.org/wiki/File:Landappbw_964923_1818_Burgruine_Honberg_Tuttlingen.jpg",author:"Dietrich Krieger",license:"CC0",licenseUrl:"https://creativecommons.org/publicdomain/zero/1.0/"}
const REGION_PATH='/places/germany/baden-wuerttemberg'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Tuttlingen – hrad Honberg, Dunaj a město medicíny | Europe Explorer",
    "description": "Objevte Tuttlingen: zříceninu Honberg, staré město na Dunaji, přírodu údolí a tradici zdravotnické techniky.",
    "kicker": "Bádensko-Württembersko · město na horním Dunaji",
    "lead": "Tuttlingen leží v údolí horního Dunaje mezi Švábskou Albou a Baarou. Nad městem se tyčí zřícenina Honberg, zatímco jeho moderní tvář utváří mezinárodně významný průmysl zdravotnických nástrojů.",
    "support": "Prozkoumejte historické centrum, Honberg i okolní dunajskou krajinu na interaktivní mapě Europe Exploreru.",
    "cta": "Objevit Tuttlingen na mapě",
    "storyTitle": "Honberg, horní Dunaj a svět zdravotnické techniky",
    "story": "Tuttlingen leží na horním Dunaji mezi Švábskou Albou a Baarou. Dominantou města je Honberg, pevnost z 16. století, jejíž zřícenina dnes nabízí výhled na střechy a údolí. Historické centrum připomíná městské dějiny, ale Tuttlingen je známý také jako významné světové centrum výroby chirurgických a zdravotnických nástrojů. Tato specializace navazuje na řemeslnou tradici a proměnila město v průmyslový uzel s mezinárodním dosahem. Dunaj zde ještě není mohutnou řekou, ale mladým tokem, který utváří zelené břehy a cesty k okolním kopcům. Nedaleko se nachází přírodní oblast Donautal, proslulá vápencovými skalami a turistickými stezkami. Tuttlingen spojuje pevnostní minulost, technickou inovaci a krajinu, kde začíná dlouhá cesta Dunaje Evropou.",
    "factLabel": "Věděli jste?",
    "fact": "Tuttlingen je jedním z nejvýznamnějších světových center výroby chirurgických a zdravotnických nástrojů.",
    "imageAlt": "Zřícenina Honberg nad Tuttlingenem a údolím horního Dunaje",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Tuttlingen – Honberg, junge Donau und Medizintechnik | Europe Explorer",
    "description": "Entdecke Tuttlingen: die Festungsruine Honberg, die Altstadt an der Donau und die weltbekannte Medizintechnik.",
    "kicker": "Baden-Württemberg · Stadt an der oberen Donau",
    "lead": "Tuttlingen liegt im Tal der jungen Donau zwischen Schwäbischer Alb und Baar. Über der Stadt erhebt sich die Ruine Honberg; international bekannt ist Tuttlingen vor allem als Zentrum der Medizintechnik.",
    "support": "Entdecke Altstadt, Honberg und die Landschaft des oberen Donautals auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Tuttlingen auf der Karte entdecken",
    "storyTitle": "Honberg, obere Donau und Medizintechnik",
    "story": "Tuttlingen liegt an der oberen Donau zwischen Schwäbischer Alb und Baar. Wahrzeichen ist der Honberg, eine Festung aus dem 16. Jahrhundert, deren Ruine heute einen Aussichtspunkt über Stadt und Tal bildet. Die Altstadt erinnert an die örtliche Geschichte, doch Tuttlingen ist zugleich als bedeutendes internationales Zentrum für chirurgische und medizinische Instrumente bekannt. Diese Spezialisierung knüpft an handwerkliche Traditionen an und machte die Stadt zu einem weltweit vernetzten Industriestandort. Die Donau ist hier noch ein junger Fluss, der grüne Ufer und Wege in die umliegenden Höhen prägt. In der Nähe liegt das Naturgebiet Donautal mit Kalkfelsen und Wanderwegen. Tuttlingen verbindet Honberg, Medizintechnik und die junge Donau.",
    "factLabel": "Schon gewusst?",
    "fact": "Tuttlingen gilt als eines der weltweit bedeutendsten Zentren für chirurgische und medizinische Instrumente.",
    "imageAlt": "Ruine Honberg über Tuttlingen und dem Tal der oberen Donau",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_GB",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Tuttlingen – Honberg fortress, the young Danube and medical technology | Europe Explorer",
    "description": "Explore Tuttlingen: Honberg fortress ruins, the old town by the Danube and its world-famous medical technology industry.",
    "kicker": "Baden-Württemberg · town on the Upper Danube",
    "lead": "Tuttlingen sits in the Upper Danube valley between the Swabian Jura and the Baar plateau. Honberg ruins overlook the town, while its modern identity is shaped by a globally important medical-instrument industry.",
    "support": "Explore the historic centre, Honberg and the surrounding Danube landscape on the interactive Europe Explorer map.",
    "cta": "Discover Tuttlingen on the map",
    "storyTitle": "Honberg, the Upper Danube and medical technology",
    "story": "Tuttlingen lies along the Upper Danube between the Swabian Jura and the Baar uplands. Its landmark is Honberg, a sixteenth-century fortress whose ruins form a viewpoint above the rooftops and valley. The historic centre reflects local heritage, but Tuttlingen is also a major international hub for surgical and medical instruments. This specialisation grew from craft traditions and transformed the town into an industrial centre with a global reach. Here the Danube is still a young river, shaping green banks and paths towards the surrounding hills. Nearby lies the Donautal nature area, famed for limestone cliffs and hiking routes. Tuttlingen brings together fortress history, technical innovation and the landscape where the Danube begins its long journey across Europe.",
    "factLabel": "Did you know?",
    "fact": "Tuttlingen is one of the world’s leading centres for surgical and medical instrument manufacturing.",
    "imageAlt": "Honberg fortress ruins overlooking Tuttlingen and the Upper Danube valley",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Wurtemberg",
    "country": "Alemania",
    "title": "Tuttlingen – fortaleza Honberg, Danubio y tecnología médica | Europe Explorer",
    "description": "Descubre Tuttlingen: las ruinas de Honberg, el casco histórico junto al Danubio y su industria de tecnología médica.",
    "kicker": "Baden-Wurtemberg · ciudad junto al alto Danubio",
    "lead": "Tuttlingen se encuentra en el valle del alto Danubio, entre la Jura de Suabia y la meseta de Baar. Las ruinas de Honberg dominan la ciudad, conocida hoy por su industria de instrumentos médicos.",
    "support": "Explora el centro histórico, Honberg y el paisaje del Danubio en el mapa interactivo de Europe Explorer.",
    "cta": "Descubrir Tuttlingen en el mapa",
    "storyTitle": "Honberg, el alto Danubio y la tecnología médica",
    "story": "Tuttlingen se encuentra junto al alto Danubio, entre la Jura de Suabia y las tierras altas de Baar. Su emblema es Honberg, una fortaleza del siglo XVI cuyas ruinas ofrecen vistas sobre la ciudad y el valle. El centro histórico conserva la memoria local, pero Tuttlingen también es un núcleo internacional de instrumentos quirúrgicos y médicos. Esta especialización surgió de la tradición artesanal y convirtió la ciudad en un centro industrial de alcance mundial. Aquí el Danubio todavía es un río joven, que dibuja orillas verdes y caminos hacia las colinas cercanas. En las proximidades se encuentra Donautal, famoso por sus acantilados calizos y rutas de senderismo. Tuttlingen reúne Honberg, innovación médica y el joven Danubio.",
    "factLabel": "¿Sabías que…?",
    "fact": "Tuttlingen es uno de los centros líderes del mundo en fabricación de instrumentos quirúrgicos y médicos.",
    "imageAlt": "Ruinas de Honberg sobre Tuttlingen y el valle del alto Danubio",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Tuttlingen – forteresse de Honberg, Danube et technologie médicale | Europe Explorer",
    "description": "Découvrez Tuttlingen : ruines de Honberg, vieille ville au bord du Danube et industrie des instruments médicaux.",
    "kicker": "Bade-Wurtemberg · ville sur le Haut-Danube",
    "lead": "Tuttlingen se trouve dans la vallée du Haut-Danube, entre le Jura souabe et le plateau de Baar. Les ruines de Honberg dominent la ville, dont l’identité moderne repose aussi sur la technologie médicale.",
    "support": "Explorez le centre historique, Honberg et les paysages du Danube sur la carte interactive Europe Explorer.",
    "cta": "Découvrir Tuttlingen sur la carte",
    "storyTitle": "Honberg, le Haut-Danube et la technologie médicale",
    "story": "Tuttlingen se situe sur le Haut-Danube, entre le Jura souabe et le plateau de Baar. Son emblème est Honberg, une forteresse du XVIe siècle dont les ruines offrent un belvédère au-dessus de la ville et de la vallée. Le centre ancien rappelle l’histoire locale, mais Tuttlingen est aussi un pôle international majeur d’instruments chirurgicaux et médicaux. Cette spécialisation, issue de traditions artisanales, a fait de la ville un centre industriel tourné vers le monde. Ici, le Danube est encore un jeune cours d’eau bordé de rives verdoyantes et de sentiers vers les hauteurs voisines. Non loin se trouve le Donautal, connu pour ses falaises calcaires et ses chemins de randonnée. Tuttlingen associe Honberg, technologie médicale et jeune Danube.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Tuttlingen figure parmi les principaux centres mondiaux de fabrication d’instruments chirurgicaux et médicaux.",
    "imageAlt": "Ruines de Honberg dominant Tuttlingen et la vallée du Haut-Danube",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Tuttlingen – fortezza Honberg, Danubio e tecnologia medica | Europe Explorer",
    "description": "Scopri Tuttlingen: le rovine di Honberg, il centro storico sul Danubio e l’industria degli strumenti medici.",
    "kicker": "Baden-Württemberg · città sull’alto Danubio",
    "lead": "Tuttlingen sorge nella valle dell’alto Danubio tra il Giura Svevo e l’altopiano della Baar. Le rovine di Honberg dominano la città, oggi nota anche per la produzione di strumenti medicali.",
    "support": "Esplora il centro storico, Honberg e il paesaggio del Danubio nella mappa interattiva Europe Explorer.",
    "cta": "Scopri Tuttlingen sulla mappa",
    "storyTitle": "Honberg, alto Danubio e tecnologia medica",
    "story": "Tuttlingen si trova lungo l’alto Danubio, tra il Giura Svevo e gli altopiani della Baar. Il simbolo cittadino è Honberg, una fortezza del XVI secolo le cui rovine offrono un punto panoramico sulla città e sulla valle. Il centro storico racconta il passato locale, ma Tuttlingen è anche un importante polo internazionale per strumenti chirurgici e medicali. Questa specializzazione nasce da tradizioni artigiane e ha trasformato la città in un centro industriale globale. Qui il Danubio è ancora un fiume giovane, con rive verdi e sentieri verso le colline circostanti. Nei dintorni si trova l’area naturale Donautal, famosa per pareti calcaree e percorsi escursionistici. Tuttlingen unisce Honberg, tecnologia medica e giovane Danubio.",
    "factLabel": "Lo sapevi?",
    "fact": "Tuttlingen è uno dei principali centri mondiali per la produzione di strumenti chirurgici e medicali.",
    "imageAlt": "Rovine di Honberg sopra Tuttlingen e la valle dell’alto Danubio",
    "back": "Torna alla Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Tuttlingen – vesting Honberg, jonge Donau en medische technologie | Europe Explorer",
    "description": "Ontdek Tuttlingen: de ruïnes van Honberg, de historische binnenstad aan de Donau en de medische instrumentenindustrie.",
    "kicker": "Baden-Württemberg · stad aan de bovenloop van de Donau",
    "lead": "Tuttlingen ligt in het dal van de bovenloop van de Donau, tussen de Schwäbische Alb en het Baarplateau. De ruïnes van Honberg kijken uit over de stad, die bekendstaat om medische technologie.",
    "support": "Verken de historische binnenstad, Honberg en het Donau-landschap op de interactieve Europe Explorer-kaart.",
    "cta": "Ontdek Tuttlingen op de kaart",
    "storyTitle": "Honberg, de bovenloop van de Donau en medische technologie",
    "story": "Tuttlingen ligt aan de bovenloop van de Donau, tussen de Schwäbische Alb en het hoogland van Baar. Het herkenningspunt is Honberg, een vesting uit de zestiende eeuw waarvan de ruïnes uitzicht bieden over de stad en het dal. De historische binnenstad vertelt het lokale verhaal, maar Tuttlingen is ook een belangrijk internationaal centrum voor chirurgische en medische instrumenten. Deze specialisatie kwam voort uit ambachtelijke tradities en maakte de stad tot een industriecentrum met wereldwijde betekenis. Hier is de Donau nog een jonge rivier, met groene oevers en wandelpaden richting de omliggende heuvels. In de buurt ligt het natuurgebied Donautal, bekend om kalkstenen rotswanden en wandelroutes. Tuttlingen combineert Honberg, medische technologie en de jonge Donau.",
    "factLabel": "Wist je dat?",
    "fact": "Tuttlingen is een van ’s werelds belangrijkste centra voor de productie van chirurgische en medische instrumenten.",
    "imageAlt": "Ruïnes van Honberg boven Tuttlingen en het dal van de bovenloop van de Donau",
    "back": "Terug naar Duitsland"
  }
}

export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Rottweil','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Baden-Württemberg, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Rottweil','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Rottweil</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Rottweil</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3156" height="4765" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
