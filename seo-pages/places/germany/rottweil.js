import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/rottweil'
const DESTINATION_ID='de-rottweil'
const CENTER={lat:'48.1674',lon:'8.6273',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/ThyssenKrupp_Test_Tower,_Rottweil.jpg?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:ThyssenKrupp_Test_Tower,_Rottweil.jpg","author":"Olga Ernst","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const REGION_PATH='/places/germany/baden-wuerttemberg'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Rottweil – římské město, středověké věže a moderní Testturm | Europe Explorer",
    "description": "Objevte Rottweil: římskou Arae Flaviae, historické měšťanské centrum, Černou bránu, gotické kostely a 246 metrů vysokou testovací věž.",
    "kicker": "Bádensko-Württembersko · dvě tisíciletí dějin na horním Neckaru",
    "lead": "Rottweil spojuje římské kořeny a středověkou svobodnou říšskou obec s živým historickým centrem a moderní věží TK Elevator, která nabízí výhled z výšky 232 metrů.",
    "support": "Na mapě Europe Exploreru prozkoumejte staré město Rottweil, jeho věže, kostely i okolní údolí Neckaru.",
    "cta": "Objevit Rottweil na mapě",
    "storyTitle": "Od římské Arae Flaviae k městu věží",
    "story": "Rottweil patří k nejstarším městům jihozápadního Německa; římská Arae Flaviae tu získala výjimečné postavení municipia. Dochované zbytky římských lázní a archeologické nálezy v Dominikanermuseu připomínají antickou každodennost. Středověký Rottweil se proměnil ve významnou svobodnou říšskou městskou obec. Historické centrum dodnes utvářejí výstavní měšťanské domy s arkýři, zdobenými štíty a cechovními znameními. Černá brána a historické věže připomínají jeho opevnění; Heilig-Kreuz-Münster je výraznou gotickou dominantou. Na okraji starého města se současnost zvedá do výšky: 246 metrů vysoká testovací věž TK Elevator nabízí veřejnou vyhlídkovou plošinu ve výšce 232 metrů. Rottweil propojuje dvě tisíciletí historie s moderním inženýrstvím a výhledy na Neckarské údolí.",
    "factLabel": "Věděli jste?",
    "fact": "Rottweilská římská osada Arae Flaviae získala status municipia; dokládá jej dřevěná tabulka datovaná 4. srpna 186 n. l.",
    "imageAlt": "Vysoká testovací věž TK Elevator u Rottweilu, moderní dominanta města",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Rottweil – Römerstadt, mittelalterliche Türme und moderner Testturm | Europe Explorer",
    "description": "Entdecke Rottweil: das römische Arae Flaviae, die historische Bürgerstadt, Schwarzes Tor, gotische Kirchen und den 246 Meter hohen Testturm.",
    "kicker": "Baden-Württemberg · zwei Jahrtausende Geschichte am oberen Neckar",
    "lead": "Rottweil verbindet römische Wurzeln und die mittelalterliche freie Reichsstadt mit einer lebendigen Altstadt und dem modernen TK-Elevator-Testturm mit Aussichtsplattform auf 232 Metern.",
    "support": "Entdecke auf der Europe-Explorer-Karte Rottweils Altstadt, Türme, Kirchen und das Neckartal.",
    "cta": "Rottweil auf der Karte entdecken",
    "storyTitle": "Von Arae Flaviae zur Stadt der Türme",
    "story": "Rottweil zählt zu den ältesten Städten im Südwesten Deutschlands; die römische Siedlung Arae Flaviae erhielt hier den besonderen Rang eines Municipiums. Im Mittelalter wurde Rottweil eine bedeutende freie Reichsstadt. Die historische Innenstadt prägen stattliche Bürgerhäuser mit Erkern, kunstvollen Giebeln und Zunftzeichen. Schwarzes Tor und historische Türme erinnern an die Befestigung; das Heilig-Kreuz-Münster ist ein eindrucksvolles gotisches Wahrzeichen. Am Rand der Altstadt weist ein modernes Wahrzeichen in die Zukunft: Der 246 Meter hohe TK-Elevator-Testturm bietet eine öffentliche Aussichtsplattform auf 232 Metern. So verbindet Rottweil rund zwei Jahrtausende Geschichte mit Ingenieurskunst und weiten Blicken über das Neckartal.",
    "factLabel": "Schon gewusst?",
    "fact": "Arae Flaviae erhielt den Rang eines römischen Municipiums; belegt wird er durch eine auf den 4. August 186 n. Chr. datierte Holztafel.",
    "imageAlt": "Der hohe TK-Elevator-Testturm bei Rottweil, modernes Wahrzeichen der Stadt",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_GB",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Rottweil – Roman town, medieval towers and the modern Test Tower | Europe Explorer",
    "description": "Explore Rottweil: Roman Arae Flaviae, its historic burgher town, Black Gate, Gothic churches and the 246-metre Test Tower.",
    "kicker": "Baden-Württemberg · two millennia of history on the Upper Neckar",
    "lead": "Rottweil blends Roman origins and a medieval Free Imperial City with a lively historic centre and the modern TK Elevator Test Tower, whose public viewing platform stands 232 metres high.",
    "support": "Explore Rottweil’s old town, towers, churches and the Neckar valley on the Europe Explorer map.",
    "cta": "Discover Rottweil on the map",
    "storyTitle": "From Roman Arae Flaviae to the town of towers",
    "story": "Rottweil is one of the oldest towns in south-west Germany; the Roman settlement of Arae Flaviae became a municipium here. Surviving bath remains and finds at the Dominican Museum offer glimpses of everyday Roman life. Medieval Rottweil grew into an important Free Imperial City. Its historic centre is shaped by grand burghers’ houses, ornate bay windows, decorated gables and guild signs. The Black Gate and historic towers recall its fortifications, while the Holy Cross Minster is a striking Gothic landmark. At the edge of the old town, a modern icon reaches skyward: the 246-metre TK Elevator Test Tower has a public viewing platform at 232 metres. Rottweil brings two millennia of heritage together with modern engineering and sweeping views across the Neckar valley.",
    "factLabel": "Did you know?",
    "fact": "Arae Flaviae held the status of a Roman municipium, confirmed by a wooden writing tablet dated 4 August AD 186.",
    "imageAlt": "The tall TK Elevator Test Tower near Rottweil, the town’s modern landmark",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Wurtemberg",
    "country": "Alemania",
    "title": "Rottweil – ciudad romana, torres medievales y Testturm moderno | Europe Explorer",
    "description": "Descubre Rottweil: Arae Flaviae romana, el centro histórico, la Puerta Negra, iglesias góticas y la torre de pruebas de 246 metros.",
    "kicker": "Baden-Wurtemberg · dos milenios de historia junto al Neckar alto",
    "lead": "Rottweil combina sus raíces romanas y su pasado como ciudad imperial libre con un casco histórico vivo y la moderna torre TK Elevator, cuya plataforma panorámica está a 232 metros.",
    "support": "Explora en el mapa de Europe Explorer el casco antiguo, las torres, las iglesias y el valle del Neckar.",
    "cta": "Descubrir Rottweil en el mapa",
    "storyTitle": "De Arae Flaviae romana a la ciudad de las torres",
    "story": "Rottweil es una de las ciudades más antiguas del suroeste de Alemania; el asentamiento romano de Arae Flaviae obtuvo aquí la categoría de municipium. En la Edad Media, Rottweil se convirtió en una importante ciudad imperial libre. Su centro histórico conserva grandes casas burguesas con miradores, frontones ornamentados y emblemas gremiales. La Puerta Negra y sus torres recuerdan las antiguas fortificaciones; la iglesia Heilig-Kreuz-Münster destaca como monumento gótico. Junto al casco antiguo, un símbolo moderno apunta al futuro: la torre de pruebas de ascensores TK Elevator, de 246 metros, ofrece una plataforma pública a 232 metros de altura. Rottweil une dos milenios de historia, ingeniería contemporánea y vistas del valle del Neckar.",
    "factLabel": "¿Sabías que…?",
    "fact": "Arae Flaviae obtuvo el rango de municipium romano, confirmado por una tablilla de madera fechada el 4 de agosto del año 186 d. C.",
    "imageAlt": "La alta torre de pruebas TK Elevator cerca de Rottweil, símbolo moderno de la ciudad",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Rottweil – ville romaine, tours médiévales et Testturm moderne | Europe Explorer",
    "description": "Découvrez Rottweil : Arae Flaviae romaine, centre historique, Porte Noire, églises gothiques et tour d’essai de 246 mètres.",
    "kicker": "Bade-Wurtemberg · deux millénaires d’histoire sur le haut Neckar",
    "lead": "Rottweil mêle ses origines romaines et son passé de ville libre d’Empire à un centre historique animé et à la tour moderne TK Elevator, dont la plateforme panoramique culmine à 232 mètres.",
    "support": "Explorez sur la carte Europe Explorer la vieille ville, les tours, les églises et la vallée du Neckar.",
    "cta": "Découvrir Rottweil sur la carte",
    "storyTitle": "D’Arae Flaviae romaine à la ville des tours",
    "story": "Rottweil compte parmi les plus anciennes villes du sud-ouest de l’Allemagne ; l’établissement romain d’Arae Flaviae y obtint le statut de municipium. Au Moyen Âge, Rottweil devint une importante ville libre d’Empire. Son centre historique conserve de majestueuses maisons bourgeoises, des oriels sculptés, des pignons décorés et des enseignes de corporations. La Porte Noire et les tours anciennes rappellent ses fortifications ; l’église Heilig-Kreuz-Münster est un remarquable monument gothique. À la périphérie de la vieille ville, un repère moderne s’élance : la tour d’essai TK Elevator, haute de 246 mètres, possède une plateforme panoramique publique à 232 mètres. Rottweil associe deux millénaires d’histoire, ingénierie actuelle et vues sur la vallée du Neckar.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Arae Flaviae obtint le statut de municipium romain, attesté par une tablette de bois datée du 4 août 186 après J.-C.",
    "imageAlt": "La haute tour d’essai TK Elevator près de Rottweil, symbole moderne de la ville",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Rottweil – città romana, torri medievali e moderno Testturm | Europe Explorer",
    "description": "Scopri Rottweil: Arae Flaviae romana, centro storico, Porta Nera, chiese gotiche e la torre di prova alta 246 metri.",
    "kicker": "Baden-Württemberg · duemila anni di storia sull’alto Neckar",
    "lead": "Rottweil unisce le origini romane e il passato di città imperiale libera a un centro storico vivace e alla moderna torre TK Elevator, con piattaforma panoramica a 232 metri.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, le torri, le chiese e la valle del Neckar.",
    "cta": "Scopri Rottweil sulla mappa",
    "storyTitle": "Da Arae Flaviae romana alla città delle torri",
    "story": "Rottweil è una delle città più antiche della Germania sud-occidentale; l’insediamento romano di Arae Flaviae ottenne qui il raro status di municipium. Nel Medioevo Rottweil divenne un’importante città imperiale libera. Il centro storico è caratterizzato da grandi case borghesi con bovindi, frontoni decorati e insegne delle corporazioni. La Porta Nera e le torri storiche ricordano le fortificazioni; la chiesa Heilig-Kreuz-Münster è un notevole monumento gotico. Ai margini del centro antico, un simbolo moderno si slancia verso il cielo: la torre di prova TK Elevator, alta 246 metri, offre una piattaforma panoramica pubblica a 232 metri. Rottweil unisce due millenni di storia, ingegneria contemporanea e vedute sulla valle del Neckar.",
    "factLabel": "Lo sapevi?",
    "fact": "Arae Flaviae ottenne lo status di municipium romano, attestato da una tavoletta lignea datata 4 agosto 186 d.C.",
    "imageAlt": "L’alta torre di prova TK Elevator vicino a Rottweil, simbolo moderno della città",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Rottweil – Romeinse stad, middeleeuwse torens en moderne Testturm | Europe Explorer",
    "description": "Ontdek Rottweil: Romeins Arae Flaviae, de historische binnenstad, Schwarzes Tor, gotische kerken en de 246 meter hoge testtoren.",
    "kicker": "Baden-Württemberg · twee millennia geschiedenis aan de Boven-Neckar",
    "lead": "Rottweil combineert Romeinse wortels en zijn middeleeuwse status als vrije rijksstad met een levendige historische binnenstad en de moderne TK Elevator-testtoren met uitzichtplatform op 232 meter.",
    "support": "Verken de oude binnenstad, torens, kerken en het Neckardal op de Europe Explorer-kaart.",
    "cta": "Ontdek Rottweil op de kaart",
    "storyTitle": "Van Romeins Arae Flaviae tot de stad van torens",
    "story": "Rottweil behoort tot de oudste steden in het zuidwesten van Duitsland; de Romeinse nederzetting Arae Flaviae kreeg hier de bijzondere status van municipium. In de middeleeuwen groeide Rottweil uit tot een belangrijke vrije rijksstad. De historische binnenstad wordt gekenmerkt door statige burgerhuizen met erkers, versierde geveltoppen en gildeborden. De Schwarzes Tor en historische torens herinneren aan de vestingwerken; de Heilig-Kreuz-Münster is een indrukwekkend gotisch monument. Aan de rand van de oude stad rijst een modern herkenningspunt op: de 246 meter hoge TK Elevator-testtoren heeft een openbaar uitkijkplatform op 232 meter. Rottweil verbindt twee millennia geschiedenis met hedendaagse techniek en uitzichten over het Neckardal.",
    "factLabel": "Wist je dat?",
    "fact": "Arae Flaviae kreeg de status van Romeins municipium, bewezen door een houten schrijftablet van 4 augustus 186 na Christus.",
    "imageAlt": "De hoge TK Elevator-testtoren bij Rottweil, modern herkenningspunt van de stad",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Rottweil','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Baden-Württemberg, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Rottweil','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Rottweil</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Rottweil</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3156" height="4765" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
