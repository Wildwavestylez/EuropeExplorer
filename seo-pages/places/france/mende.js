import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/mende'
const DESTINATION_ID='fr-mende'
const CENTER={lat:'44.52063',lon:'3.4966',zoom:'16'}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://upload.wikimedia.org/wikipedia/commons/5/52/Cath%C3%A9drale_de_Mende.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_de_Mende.jpg","author":"Ville de Mende","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":3378,"height":2250}
const REGION_PATH='/places/france/occitanie'
const COUNTRY_PATH='/places/france'
const ALIASES=['Mende','Mende, Lozère','Mende, Occitanie','Mende, France']
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Occitanie",
    "country": "Francie",
    "title": "Mende – historické srdce Gévaudanu v údolí Lotu | Europe Explorer",
    "description": "Poznejte Mende: katedrálu Notre-Dame-et-Saint-Privat, most přes Lot a krajinu Lozère.",
    "kicker": "Biskupské město mezi Causses, Margeride a Cévennes",
    "lead": "Mende leží v údolí Lotu v srdci Lozère. Nad starým městem se zvedá katedrála Notre-Dame-et-Saint-Privat a její dvě věže.",
    "support": "Mapa vás provede historickým centrem, ke katedrále, mostu Notre-Dame a starým uličkám Mende.",
    "cta": "Prozkoumat Mende na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Katedrála ukrývala Non Pareille, zvon, který měl vážit asi 25 tun a zanikl během náboženských válek.",
    "storyTitle": "Katedrála, Lot a někdejší Gévaudan",
    "imageAlt": "Katedrála Notre-Dame-et-Saint-Privat v Mende",
    "story": "Mende se rozvíjí v údolí Lotu mezi vápencovými plošinami Causses, granitovou Margeride a svahy Cévennes. Uličky starého města vedou ke katedrále Notre-Dame-et-Saint-Privat, jejíž stavba začala roku 1369 z podnětu papeže Urbana V. Dvě nestejné věže připomínají někdejší moc biskupů Gévaudanu. V katedrále býval zvon Non Pareille, podle dobových zpráv vážící kolem 25 tun; během náboženských válek byl zničen. Pod chrámem překlenuje řeku Lot středověký most Notre-Dame, který spojuje obě části historického centra. Mende je také přirozeným východiskem do Lozère: za kamennými domy a starými portály se krajina rychle otevírá k vápencovým kaňonům, lesům i pastvinám Aubracu. Místní specialitou jsou croquants, mandlové sušenky, které patří k chuťovým vzpomínkám města.",
    "back": "Zpět do Occitanie"
  },
  "de": {
    "locale": "de_DE",
    "region": "Occitanie",
    "country": "Frankreich",
    "title": "Mende – das historische Herz des Gévaudan im Lot-Tal | Europe Explorer",
    "description": "Entdecken Sie Mende: die Kathedrale Notre-Dame-et-Saint-Privat, die Brücke über den Lot und die Landschaft der Lozère.",
    "kicker": "Bischofsstadt zwischen Causses, Margeride und Cevennen",
    "lead": "Mende liegt im Lot-Tal im Herzen der Lozère. Über der Altstadt erhebt sich die Kathedrale Notre-Dame-et-Saint-Privat mit ihren zwei Türmen.",
    "support": "Die Karte führt durch die Altstadt zur Kathedrale, zur Pont Notre-Dame und durch die historischen Gassen von Mende.",
    "cta": "Mende auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Die Kathedrale beherbergte die Non Pareille, eine Glocke, die etwa 25 Tonnen gewogen haben soll und in den Religionskriegen verloren ging.",
    "storyTitle": "Kathedrale, Lot und das alte Gévaudan",
    "imageAlt": "Kathedrale Notre-Dame-et-Saint-Privat in Mende",
    "story": "Mende liegt im Tal des Lot zwischen den Kalkhochflächen der Causses, dem Granitland der Margeride und den Hängen der Cevennen. Die Gassen der Altstadt führen zur Kathedrale Notre-Dame-et-Saint-Privat, deren Bau 1369 auf Initiative von Papst Urban V. begann. Ihre beiden Türme prägen das Stadtbild und erinnern an die einstige Macht der Bischöfe von Gévaudan. Die Glocke Non Pareille soll einst rund 25 Tonnen gewogen haben; während der Religionskriege ging sie verloren. Unterhalb der Kathedrale führt der Weg zur mittelalterlichen Pont Notre-Dame über den Lot, die beide Seiten des historischen Zentrums verbindet. Mende ist zugleich ein guter Ausgangspunkt, um Lozère zu entdecken: Hinter den alten Häusern und Portalen öffnen sich rasch Kalkschluchten, Wälder und die Weiden des Aubrac.",
    "back": "Zurück nach Occitanie"
  },
  "en": {
    "locale": "en_GB",
    "region": "Occitanie",
    "country": "France",
    "title": "Mende – the historic heart of Gévaudan in the Lot valley | Europe Explorer",
    "description": "Discover Mende: Notre-Dame-et-Saint-Privat Cathedral, the bridge over the Lot and the landscapes of Lozère.",
    "kicker": "A bishop’s town between the Causses, Margeride and Cévennes",
    "lead": "Mende sits in the Lot valley at the heart of Lozère. Above the old town rises Notre-Dame-et-Saint-Privat Cathedral with its twin towers.",
    "support": "The map guides you through the old centre to the cathedral, Notre-Dame Bridge and Mende’s historic lanes.",
    "cta": "Explore Mende on the map",
    "factLabel": "Did you know?",
    "fact": "The cathedral once held the Non Pareille, a bell said to have weighed about 25 tonnes before it was lost in the Wars of Religion.",
    "storyTitle": "A cathedral, the Lot and old Gévaudan",
    "imageAlt": "Notre-Dame-et-Saint-Privat Cathedral in Mende",
    "story": "Mende lies in the Lot valley, between the limestone plateaus of the Causses, the granite uplands of the Margeride and the slopes of the Cévennes. Its old streets lead towards the Cathedral of Notre-Dame-et-Saint-Privat, begun in 1369 at the initiative of Pope Urban V. The twin towers still define the skyline and recall the former power of the bishops of Gévaudan. The cathedral once housed the Non Pareille, a bell said to have weighed about 25 tonnes before it was lost during the Wars of Religion. Below the church, the medieval Notre-Dame Bridge crosses the Lot and links the two sides of the historic centre. Mende is also a gateway to Lozère: beyond its old doorways and stone façades, the landscape quickly opens into limestone gorges, forests and the high pastures of Aubrac.",
    "back": "Back to Occitanie"
  },
  "es": {
    "locale": "es_ES",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Mende – el corazón histórico de Gévaudan en el valle del Lot | Europe Explorer",
    "description": "Descubre Mende: la catedral de Notre-Dame-et-Saint-Privat, el puente sobre el Lot y los paisajes de Lozère.",
    "kicker": "Ciudad episcopal entre Causses, Margeride y Cévennes",
    "lead": "Mende se encuentra en el valle del Lot, en el corazón de Lozère. Sobre el casco antiguo se alza la catedral de Notre-Dame-et-Saint-Privat y sus dos torres.",
    "support": "El mapa te guía por el centro histórico, la catedral, el puente de Notre-Dame y las calles antiguas de Mende.",
    "cta": "Explorar Mende en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "La catedral albergó la Non Pareille, una campana de unas 25 toneladas que desapareció durante las guerras de Religión.",
    "storyTitle": "La catedral, el Lot y el antiguo Gévaudan",
    "imageAlt": "Catedral de Notre-Dame-et-Saint-Privat en Mende",
    "story": "Mende se encuentra en el valle del Lot, entre las mesetas calcáreas de los Causses, las tierras graníticas de la Margeride y las laderas de las Cévennes. Las calles del casco antiguo conducen a la catedral de Notre-Dame-et-Saint-Privat, cuya construcción comenzó en 1369 por iniciativa del papa Urbano V. Sus dos torres dominan el perfil urbano y recuerdan el antiguo poder de los obispos de Gévaudan. La catedral albergó la Non Pareille, una campana que llegó a pesar unas 25 toneladas y que desapareció durante las guerras de Religión. Más abajo, el puente medieval de Notre-Dame cruza el Lot y une orillas del centro histórico. Mende también abre la puerta a Lozère: tras sus casas de piedra y sus antiguas puertas aparecen pronto gargantas calcáreas, bosques y pastos de altura del Aubrac.",
    "back": "Volver a Occitanie"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Occitanie",
    "country": "France",
    "title": "Mende – le cœur historique du Gévaudan dans la vallée du Lot | Europe Explorer",
    "description": "Découvrez Mende : la cathédrale Notre-Dame-et-Saint-Privat, le pont sur le Lot et les paysages de Lozère.",
    "kicker": "Ville épiscopale entre Causses, Margeride et Cévennes",
    "lead": "Mende se trouve dans la vallée du Lot, au cœur de la Lozère. La cathédrale Notre-Dame-et-Saint-Privat et ses deux tours dominent la vieille ville.",
    "support": "La carte vous conduit dans le centre ancien, à la cathédrale, au pont Notre-Dame et dans les rues historiques de Mende.",
    "cta": "Explorer Mende sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "La cathédrale abritait la Non Pareille, une cloche d’environ 25 tonnes disparue pendant les guerres de Religion.",
    "storyTitle": "Cathédrale, Lot et ancien Gévaudan",
    "imageAlt": "Cathédrale Notre-Dame-et-Saint-Privat à Mende",
    "story": "Mende s’étend dans la vallée du Lot, entre les plateaux calcaires des Causses, les hauteurs granitiques de la Margeride et les pentes des Cévennes. Les rues anciennes conduisent à la cathédrale Notre-Dame-et-Saint-Privat, dont la construction commença en 1369 à l’initiative du pape Urbain V. Ses deux tours dominent la ville et rappellent le pouvoir autrefois exercé par les évêques du Gévaudan. La cathédrale abrita la Non Pareille, une cloche disparue pendant les guerres de Religion. En contrebas, le pont médiéval Notre-Dame franchit le Lot et relie les deux rives du centre historique. Mende est aussi une porte d’entrée vers la Lozère : au-delà des maisons de pierre et des portes anciennes s’ouvrent rapidement les gorges calcaires, les forêts et les pâturages de l’Aubrac.",
    "back": "Retour en Occitanie"
  },
  "it": {
    "locale": "it_IT",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Mende – il cuore storico del Gévaudan nella valle del Lot | Europe Explorer",
    "description": "Scopri Mende: la cattedrale di Notre-Dame-et-Saint-Privat, il ponte sul Lot e i paesaggi della Lozère.",
    "kicker": "Città vescovile tra Causses, Margeride e Cévennes",
    "lead": "Mende sorge nella valle del Lot, nel cuore della Lozère. Sopra il centro storico si innalza la cattedrale di Notre-Dame-et-Saint-Privat con le sue due torri.",
    "support": "La mappa conduce nel centro storico, alla cattedrale, al ponte di Notre-Dame e tra le antiche strade di Mende.",
    "cta": "Esplora Mende sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "La cattedrale custodiva la Non Pareille, una campana di circa 25 tonnellate scomparsa durante le guerre di Religione.",
    "storyTitle": "La cattedrale, il Lot e l’antico Gévaudan",
    "imageAlt": "Cattedrale di Notre-Dame-et-Saint-Privat a Mende",
    "story": "Mende sorge nella valle del Lot, tra gli altopiani calcarei dei Causses, le terre granitiche della Margeride e i rilievi delle Cévennes. Le strade del centro storico conducono alla cattedrale di Notre-Dame-et-Saint-Privat, la cui costruzione iniziò nel 1369 per volontà di papa Urbano V. Le due torri dominano ancora il profilo della città e ricordano il potere esercitato un tempo dai vescovi del Gévaudan. La cattedrale custodiva la Non Pareille, una campana che pesava circa 25 tonnellate e scomparve durante le guerre di Religione. Più in basso, il ponte medievale di Notre-Dame attraversa il Lot e collega le due sponde del centro antico. Mende è anche una porta d’accesso alla Lozère: oltre le case in pietra e le porte storiche si aprono gole calcaree, boschi e pascoli d’altura dell’Aubrac.",
    "back": "Torna in Occitanie"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Occitanie",
    "country": "Frankrijk",
    "title": "Mende – het historische hart van Gévaudan in het dal van de Lot | Europe Explorer",
    "description": "Ontdek Mende: de kathedraal Notre-Dame-et-Saint-Privat, de brug over de Lot en het landschap van Lozère.",
    "kicker": "Bisschopsstad tussen Causses, Margeride en Cévennes",
    "lead": "Mende ligt in het dal van de Lot, in het hart van Lozère. Boven de oude stad staat de kathedraal Notre-Dame-et-Saint-Privat met haar twee torens.",
    "support": "De kaart voert door het oude centrum naar de kathedraal, de Pont Notre-Dame en de historische straten van Mende.",
    "cta": "Ontdek Mende op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "In de kathedraal hing ooit de Non Pareille, een klok van ongeveer 25 ton die tijdens de godsdienstoorlogen verloren ging.",
    "storyTitle": "De kathedraal, de Lot en het oude Gévaudan",
    "imageAlt": "Kathedraal Notre-Dame-et-Saint-Privat in Mende",
    "story": "Mende ligt in het dal van de Lot, tussen de kalkplateaus van de Causses, het granietland van de Margeride en de hellingen van de Cévennes. De oude straten leiden naar de kathedraal Notre-Dame-et-Saint-Privat, waarvan de bouw in 1369 begon op initiatief van paus Urbanus V. De twee torens bepalen nog altijd de skyline en herinneren aan de vroegere macht van de bisschoppen van Gévaudan. In de kathedraal hing ooit de Non Pareille, een klok die ongeveer 25 ton zou hebben gewogen voordat zij tijdens de godsdienstoorlogen verloren ging. Verderop overspant de middeleeuwse Pont Notre-Dame de Lot en verbindt hij de oevers van het historische centrum. Mende is ook een toegangspoort tot Lozère: achter de stenen huizen en oude deuren liggen kalkkloven, bossen en de hooggelegen weiden van Aubrac.",
    "back": "Terug naar Occitanie"
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"


export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const cityName='Mende';const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]};const breadcrumb='<div class="crumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> › <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> › '+esc(cityName)+'</div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="license">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><article><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section><section>${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${REGION_PATH}">${esc(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
