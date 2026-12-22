import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/tauberbischofsheim'
const DESTINATION_ID='de-tauberbischofsheim'
const CENTER={lat:'49.622756',lon:'9.663312',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://upload.wikimedia.org/wikipedia/commons/a/a0/Tauberbischofsheim_%282021%29.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Tauberbischofsheim_(2021).jpg","author":"The.JaKu","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const REGION_PATH='/places/germany/baden-wuerttemberg'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Tauberbischofsheim – historické město v údolí Tauberu | Europe Explorer",
    "description": "Poznejte Tauberbischofsheim: Kurmainzský zámek s věží Türmersturm, hrázděné domy, novogotickou radnici a raně středověký příběh města.",
    "kicker": "Bádensko-Württembersko · historické okresní město v údolí Tauberu",
    "lead": "Tauberbischofsheim spojuje hrázděné uličky, mohučský hrad s výraznou věží a klidnou atmosféru historického města v údolí Tauberu.",
    "support": "Prozkoumejte Kurmainzský zámek, tržiště i historické centrum přímo na interaktivní mapě Europe Exploreru.",
    "cta": "Objevit Tauberbischofsheim na mapě",
    "storyTitle": "Od klášterního sídla k městu mohučských arcibiskupů",
    "story": "Tauberbischofsheim, okresní město v údolí Tauberu, má kořeny v raném středověku. Kolem roku 735 zde Bonifác založil ženský klášter a jeho příbuzná Lioba se stala první abatyší. Roku 836 je sídlo poprvé písemně doloženo jako „Biscofesheim“. Později se dostalo pod správu mohučských arcibiskupů a na konci 13. století získalo hrad i městské opevnění. Historické centrum zve mezi hrázděné domy, novogotickou radnici na tržišti a Kurmainzský zámek s věží Türmersturm, symbolem města. V zámku sídlí Tauberfränkisches Landschaftsmuseum, které představuje regionální dějiny i každodenní život minulých staletí. Tauberbischofsheim spojuje klidné franské městečko s tradicí šermu a výlety krajinou Liebliches Taubertal.",
    "factLabel": "Věděli jste?",
    "fact": "Město je roku 836 poprvé doloženo pod názvem „Biscofesheim“.",
    "imageAlt": "Panorama historického Tauberbischofsheimu s kostelem sv. Martina, Kurmainzským zámkem a radnicí",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Tauberbischofsheim – historische Stadt im Taubertal | Europe Explorer",
    "description": "Entdecke Tauberbischofsheim mit Kurmainzischem Schloss und Türmersturm, Fachwerkaltstadt, neugotischem Rathaus und frühmittelalterlicher Geschichte.",
    "kicker": "Baden-Württemberg · historische Kreisstadt im Taubertal",
    "lead": "Tauberbischofsheim vereint Fachwerkgassen, das Mainzer Schloss mit markantem Turm und die ruhige Atmosphäre einer historischen Taubertalstadt.",
    "support": "Erkunde Kurmainzisches Schloss, Marktplatz und Altstadt direkt auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Tauberbischofsheim auf der Karte entdecken",
    "storyTitle": "Vom Klosterort zur Stadt der Mainzer Erzbischöfe",
    "story": "Tauberbischofsheim, Kreisstadt im Taubertal, blickt bis ins frühe Mittelalter zurück. Um 735 gründete Bonifatius hier ein Frauenkloster und setzte seine Verwandte Lioba als erste Äbtissin ein. 836 wird der Ort erstmals als „Biscofesheim“ erwähnt. Später kam er unter die Herrschaft der Mainzer Erzbischöfe; gegen Ende des 13. Jahrhunderts entstanden Schloss und Stadtbefestigung. Die Altstadt lädt zu einem Spaziergang zwischen fränkischen Fachwerkhäusern, dem neugotischen Rathaus am Marktplatz und dem Kurmainzischen Schloss mit Türmersturm ein, dem Wahrzeichen der Stadt. Im Schloss erzählt das Tauberfränkische Landschaftsmuseum von regionaler Geschichte und früherem Alltag. Tauberbischofsheim verbindet kleinstädtisches Flair mit Fechttradition und Ausflügen ins Liebliche Taubertal.",
    "factLabel": "Schon gewusst?",
    "fact": "836 wird Tauberbischofsheim erstmals unter dem Namen „Biscofesheim“ erwähnt.",
    "imageAlt": "Panorama der Altstadt Tauberbischofsheims mit St. Martin, Kurmainzischem Schloss und Rathaus",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_US",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Tauberbischofsheim – historic town in the Tauber valley | Europe Explorer",
    "description": "Discover Tauberbischofsheim, with Kurmainz Castle and its tower, Franconian half-timbered streets, a Neo-Gothic town hall and early medieval roots.",
    "kicker": "Baden-Württemberg · historic district capital in the Tauber valley",
    "lead": "Tauberbischofsheim blends half-timbered lanes, a Mainz-era castle crowned by a landmark tower, and the peaceful character of a historic valley town.",
    "support": "Explore Kurmainz Castle, the market square and the old town on the interactive Europe Explorer map.",
    "cta": "Discover Tauberbischofsheim on the map",
    "storyTitle": "From a monastery settlement to a Mainz-ruled town",
    "story": "Tauberbischofsheim, the district capital in the Tauber valley, has roots in the early Middle Ages. Around 735, Boniface founded a women’s monastery here and appointed his relative Lioba as its first abbess. In 836, the settlement was first recorded as “Biscofesheim.” It later came under the rule of the Archbishops of Mainz, and the Kurmainz Castle and town fortifications began to take shape in the late 13th century. The old town invites visitors among Franconian half-timbered houses, the Neo-Gothic town hall on the market square, and the castle with its distinctive Türmersturm tower, the town’s landmark. The castle museum explores regional history and life in earlier centuries. Tauberbischofsheim blends small-town charm, fencing tradition and excursions into the scenic Tauber valley.",
    "factLabel": "Did you know?",
    "fact": "Tauberbischofsheim was first recorded in 836 under the name “Biscofesheim.”",
    "imageAlt": "Panorama of Tauberbischofsheim’s old town, St Martin’s church, Kurmainz Castle and town hall",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Wurtemberg",
    "country": "Alemania",
    "title": "Tauberbischofsheim – ciudad histórica en el valle del Tauber | Europe Explorer",
    "description": "Descubre el castillo de Kurmainz y su torre, las casas con entramado franconias, el ayuntamiento neogótico y los orígenes medievales de Tauberbischofsheim.",
    "kicker": "Baden-Wurtemberg · histórica capital de distrito en el valle del Tauber",
    "lead": "Tauberbischofsheim reúne callejuelas con entramado de madera, un castillo de época maguntina con torre emblemática y el encanto sereno de una ciudad histórica.",
    "support": "Explora el castillo de Kurmainz, la plaza del mercado y el casco antiguo en el mapa interactivo de Europe Explorer.",
    "cta": "Explorar Tauberbischofsheim en el mapa",
    "storyTitle": "De enclave monástico a ciudad de los arzobispos de Maguncia",
    "story": "Tauberbischofsheim, capital del distrito en el valle del Tauber, hunde sus raíces en la Alta Edad Media. Hacia 735, Bonifacio fundó aquí un monasterio femenino y nombró primera abadesa a su pariente Lioba. En 836, el asentamiento aparece documentado como «Biscofesheim». Más tarde pasó bajo el dominio de los arzobispos de Maguncia y, a finales del siglo XIII, comenzaron a construirse el castillo de Kurmainz y las fortificaciones. El casco antiguo invita a pasear entre casas de entramado franconias, el ayuntamiento neogótico de la plaza y el castillo con la torre Türmersturm, emblema local. El castillo alberga un museo dedicado a la historia regional y la vida cotidiana de otras épocas. Tauberbischofsheim combina encanto urbano, tradición de esgrima y excursiones por el valle del Tauber.",
    "factLabel": "¿Sabías que…?",
    "fact": "Tauberbischofsheim aparece documentada por primera vez en 836 como «Biscofesheim».",
    "imageAlt": "Panorámica del casco antiguo de Tauberbischofsheim, la iglesia de San Martín, el castillo y el ayuntamiento",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Tauberbischofsheim – ville historique dans la vallée de la Tauber | Europe Explorer",
    "description": "Découvrez le château de Kurmainz et sa tour, les maisons à colombages franconiennes, l’hôtel de ville néogothique et l’histoire médiévale de Tauberbischofsheim.",
    "kicker": "Bade-Wurtemberg · chef-lieu historique dans la vallée de la Tauber",
    "lead": "Tauberbischofsheim associe ruelles à colombages, château de l’époque de Mayence et tour emblématique, dans l’atmosphère paisible d’une ville historique.",
    "support": "Explorez le château de Kurmainz, la place du marché et la vieille ville sur la carte interactive Europe Explorer.",
    "cta": "Découvrir Tauberbischofsheim sur la carte",
    "storyTitle": "Du monastère à la ville des archevêques de Mayence",
    "story": "Tauberbischofsheim, chef-lieu du district dans la vallée de la Tauber, remonte au haut Moyen Âge. Vers 735, Boniface y fonda un monastère féminin et confia la fonction de première abbesse à sa parente Lioba. En 836, le lieu apparaît sous le nom de « Biscofesheim ». Il passa ensuite sous l’autorité des archevêques de Mayence ; à la fin du XIIIe siècle furent édifiés le château de Kurmainz et les fortifications. La vieille ville se découvre parmi les maisons à colombages franconiennes, l’hôtel de ville néogothique sur la place du marché et le château dominé par la tour Türmersturm, emblème local. Le château abrite un musée consacré à l’histoire régionale et à la vie d’autrefois. Tauberbischofsheim allie atmosphère de petite ville, tradition d’escrime et escapades dans la vallée de la Tauber.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Tauberbischofsheim est mentionnée pour la première fois en 836 sous le nom de « Biscofesheim ».",
    "imageAlt": "Panorama de la vieille ville de Tauberbischofsheim avec Saint-Martin, le château de Kurmainz et l’hôtel de ville",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Tauberbischofsheim – città storica nella valle del Tauber | Europe Explorer",
    "description": "Scopri il castello di Kurmainz con la torre, le case a graticcio franconi, il municipio neogotico e le origini medievali di Tauberbischofsheim.",
    "kicker": "Baden-Württemberg · storica città capoluogo nella valle del Tauber",
    "lead": "Tauberbischofsheim unisce vicoli con case a graticcio, un castello dell’epoca di Magonza con torre simbolo e il fascino tranquillo di una città storica.",
    "support": "Esplora il castello di Kurmainz, la piazza del mercato e il centro storico sulla mappa interattiva Europe Explorer.",
    "cta": "Scopri Tauberbischofsheim sulla mappa",
    "storyTitle": "Da centro monastico a città degli arcivescovi di Magonza",
    "story": "Tauberbischofsheim, capoluogo del distretto nella valle del Tauber, affonda le radici nell’Alto Medioevo. Intorno al 735 Bonifacio fondò qui un monastero femminile e nominò la parente Lioba prima badessa. Nel 836 l’insediamento è citato per la prima volta come «Biscofesheim». In seguito passò sotto il dominio degli arcivescovi di Magonza e, alla fine del XIII secolo, furono avviati il castello di Kurmainz e le fortificazioni. Il centro storico invita tra case a graticcio franconi, municipio neogotico sulla piazza del mercato e castello con la torre Türmersturm, simbolo della città. Il museo nel castello racconta la storia locale e la vita di un tempo. Tauberbischofsheim unisce l’atmosfera di una cittadina tranquilla, la scherma e le escursioni nella valle del Tauber.",
    "factLabel": "Lo sapevi?",
    "fact": "Tauberbischofsheim è documentata per la prima volta nel 836 con il nome «Biscofesheim».",
    "imageAlt": "Panorama del centro storico di Tauberbischofsheim con San Martino, castello di Kurmainz e municipio",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Tauberbischofsheim – historische stad in het Tauberdal | Europe Explorer",
    "description": "Ontdek het Kurmainzische kasteel met toren, Frankische vakwerkhuizen, het neogotische stadhuis en de vroegmiddeleeuwse geschiedenis van Tauberbischofsheim.",
    "kicker": "Baden-Württemberg · historische districtshoofdstad in het Tauberdal",
    "lead": "Tauberbischofsheim combineert vakwerkstraatjes, een kasteel uit de Mainzer tijd met markante toren en de rustige sfeer van een historische dalstad.",
    "support": "Verken het Kurmainzische kasteel, het marktplein en de oude binnenstad op de interactieve Europe Explorer-kaart.",
    "cta": "Tauberbischofsheim ontdekken op de kaart",
    "storyTitle": "Van kloosterplaats tot stad van de aartsbisschoppen van Mainz",
    "story": "Tauberbischofsheim, districtshoofdstad in het Tauberdal, heeft wortels in de vroege middeleeuwen. Rond 735 stichtte Bonifatius hier een vrouwenklooster en benoemde zijn verwante Lioba tot eerste abdis. In 836 werd de plaats voor het eerst vermeld als ‘Biscofesheim’. Later kwam ze onder het gezag van de aartsbisschoppen van Mainz; tegen het einde van de 13e eeuw ontstonden het Kurmainzische kasteel en de stadsversterkingen. De historische binnenstad nodigt uit langs Frankische vakwerkhuizen, het neogotische stadhuis aan de markt en het kasteel met de Türmersturm, het herkenningsteken van de stad. Het kasteelmuseum vertelt over de streekgeschiedenis en het leven van vroeger. Tauberbischofsheim combineert een rustige stadssfeer met schermtraditie en uitstapjes in het Tauberdal.",
    "factLabel": "Wist je dat?",
    "fact": "Tauberbischofsheim wordt in 836 voor het eerst vermeld als ‘Biscofesheim’.",
    "imageAlt": "Panorama van de historische binnenstad van Tauberbischofsheim met St Martin, het Kurmainzische kasteel en het stadhuis",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Tauberbischofsheim','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Baden-Württemberg, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Tauberbischofsheim','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Tauberbischofsheim</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Tauberbischofsheim</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3992" height="2994" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
