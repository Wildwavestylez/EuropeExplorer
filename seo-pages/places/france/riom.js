import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/riom'
const DESTINATION_ID='fr-riom'
const CENTER={lat:'45.893850',lon:'3.112240',zoom:'16'}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/%C3%89glise_Saint-Amable_%28Riom%29.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint-Amable_(Riom).jpg","author":"Paralacre","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":2736,"height":3648}
const REGION_PATH='/places/france/auvergne-rhone-alpes'
const COUNTRY_PATH='/places/france'
const ALIASES=["Riom","Riom, France","Riom, Puy-de-Dôme","Riom, Auvergne-Rhône-Alpes"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francie",
    "title": "Riom – historické srdce někdejší Auvergne | Europe Explorer",
    "description": "Riom si uchovalo podobu někdejšího hlavního města Auvergne: gotickou baziliku Saint-Amable, renesanční domy z kamene z Volvicu i věž s hodinami nad starými ulicemi.",
    "kicker": "Město sopečného kamene a vévodské historie",
    "lead": "Riom si uchovalo podobu někdejšího hlavního města Auvergne: gotickou baziliku Saint-Amable, renesanční domy z kamene z Volvicu i věž s hodinami nad starými ulicemi.",
    "support": "Mapa vás provede od baziliky Saint-Amable a věže s hodinami k Sainte-Chapelle, historickým domům a náměstím starého Riomu.",
    "cta": "Prozkoumat Riom na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Riom bylo od 13. století správním centrem královských držav v Auvergne.",
    "storyTitle": "Kamenné město mezi Limagne a sopečným pohořím",
    "imageAlt": "Gotický kostel Saint-Amable v Riomu",
    "story": "Riom leží na vyvýšenině mezi úrodnou plání Limagne a prvními svahy Chaîne des Puys. Už keltské jméno Ricomagum, vykládané jako bohatý trh, připomíná jeho někdejší obchodní význam. Ve středověku se město rozvíjelo kolem poutního kostela svatého Amabla a od 13. století sloužilo jako správní centrum královských držav v Auvergne. V době Jana z Berry zde vznikl vévodský palác a Sainte-Chapelle; pozdější staletí přinesla renesanční měšťanské domy a reprezentativní fasády z tmavé sopečné trachytové horniny z Volvicu. Nad střechami se zvedá Tour de l’Horloge, někdejší zvonice s gotickým základem a renesanční podobou. Bazilika Saint-Amable ukazuje přechod od románských forem ke gotice severního vlivu.",
    "back": "Zpět do Auvergne-Rhône-Alpes"
  },
  "de": {
    "locale": "de_DE",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankreich",
    "title": "Riom – das historische Herz der Auvergne | Europe Explorer",
    "description": "Riom bewahrt das Gesicht einer früheren Hauptstadt der Auvergne, mit der Basilika Saint-Amable, Renaissancehäusern aus Volvic-Stein und dem Uhrturm.",
    "kicker": "Eine Stadt aus Vulkangestein und herzoglicher Geschichte",
    "lead": "Riom bewahrt das Gesicht einer früheren Hauptstadt der Auvergne: die Basilika Saint-Amable, Renaissancehäuser aus Volvic-Stein und den Uhrturm über den alten Gassen.",
    "support": "Die Karte führt von der Basilika Saint-Amable und dem Uhrturm zur Sainte-Chapelle, zu historischen Stadthäusern und Plätzen der Altstadt.",
    "cta": "Riom auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Seit dem 13. Jahrhundert war Riom Verwaltungszentrum der königlichen Besitzungen in der Auvergne.",
    "storyTitle": "Eine Steinstadt zwischen Limagne und Vulkanlandschaft",
    "imageAlt": "Gotische Kirche Saint-Amable in Riom",
    "story": "Riom liegt auf einer Anhöhe zwischen der fruchtbaren Ebene von Limagne und den ersten Ausläufern der Chaîne des Puys. Schon der keltische Name Ricomagum, der als „reicher Markt“ gedeutet wird, erinnert an die frühere Handelsfunktion des Ortes. Im Mittelalter wuchs die Stadt rund um die Wallfahrtskirche des heiligen Amable und wurde ab dem 13. Jahrhundert zum Verwaltungszentrum der königlichen Besitzungen in der Auvergne. Unter Jean de Berry entstanden der herzogliche Palast und die Sainte-Chapelle; spätere Jahrhunderte hinterließen Renaissance-Stadthäuser und repräsentative Fassaden aus dunklem Vulkangestein aus Volvic. Über den Dächern erhebt sich der Tour de l’Horloge, ein ehemaliger Belfried mit mittelalterlichem Kern und Renaissance-Aufbau.",
    "back": "Zurück nach Auvergne-Rhône-Alpes"
  },
  "en": {
    "locale": "en_US",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Riom – the historic heart of the Auvergne | Europe Explorer",
    "description": "Riom retains the character of an old Auvergne capital, with Saint-Amable Basilica, Renaissance houses in Volvic stone and a historic clock tower.",
    "kicker": "A town shaped by volcanic stone and ducal history",
    "lead": "Riom retains the character of an old Auvergne capital, with the Basilica of Saint-Amable, Renaissance houses built in Volvic stone and a clock tower above its historic streets.",
    "support": "The map guides you from Saint-Amable Basilica and the clock tower to the Sainte-Chapelle, historic townhouses and the old squares of Riom.",
    "cta": "Explore Riom on the map",
    "factLabel": "Did you know?",
    "fact": "From the thirteenth century, Riom served as the administrative centre of the royal lands of Auvergne.",
    "storyTitle": "A stone-built town between Limagne and the volcanic hills",
    "imageAlt": "Gothic Basilica of Saint-Amable in Riom",
    "story": "Riom stands on a rise between the fertile Limagne plain and the first slopes of the Chaîne des Puys. Its Celtic name, Ricomagum, often interpreted as “rich market”, hints at its early role as a trading centre. In the Middle Ages the town grew around the pilgrimage church of Saint Amable, and from the thirteenth century it became the administrative centre of the royal lands of Auvergne. Under Jean de Berry, a ducal palace and the Sainte-Chapelle shaped its civic and religious importance. Later centuries added Renaissance townhouses and carefully composed façades built with dark volcanic stone from nearby Volvic. The Tour de l’Horloge rises above the roofs: a former belfry whose medieval base was given a Renaissance form.",
    "back": "Back to Auvergne-Rhône-Alpes"
  },
  "es": {
    "locale": "es_ES",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francia",
    "title": "Riom – el corazón histórico de Auvernia | Europe Explorer",
    "description": "Riom conserva el carácter de una antigua capital de Auvernia, con la basílica de Saint-Amable, casas renacentistas y una torre del reloj.",
    "kicker": "Una ciudad de piedra volcánica e historia ducal",
    "lead": "Riom conserva el carácter de una antigua capital de Auvernia: la basílica de Saint-Amable, casas renacentistas de piedra de Volvic y una torre del reloj sobre sus calles históricas.",
    "support": "El mapa te guía desde la basílica de Saint-Amable y la torre del reloj hasta la Sainte-Chapelle, las casas históricas y las plazas del casco antiguo.",
    "cta": "Explorar Riom en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "Desde el siglo XIII, Riom fue centro administrativo de los dominios reales de Auvernia.",
    "storyTitle": "Una ciudad de piedra entre Limagne y las colinas volcánicas",
    "imageAlt": "Basílica gótica de Saint-Amable en Riom",
    "story": "Riom se alza sobre una elevación entre la fértil llanura de Limagne y las primeras laderas de la Chaîne des Puys. Su nombre celta, Ricomagum, interpretado a menudo como «mercado rico», recuerda su antigua función comercial. En la Edad Media la ciudad creció alrededor de la iglesia de peregrinación de Saint-Amable y, desde el siglo XIII, fue centro administrativo de los dominios reales de Auvernia. Durante la época de Jean de Berry se levantaron el palacio ducal y la Sainte-Chapelle, mientras que los siglos posteriores dejaron casas renacentistas y fachadas representativas construidas con la oscura piedra volcánica de Volvic. Sobre los tejados destaca la Tour de l’Horloge, antiguo campanario con base medieval y silueta renacentista.",
    "back": "Volver a Auvergne-Rhône-Alpes"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Riom – le cœur historique de l’Auvergne | Europe Explorer",
    "description": "Riom conserve le visage d’une ancienne capitale auvergnate, avec la basilique Saint-Amable, des hôtels Renaissance et la tour de l’Horloge.",
    "kicker": "Une ville de pierre volcanique et d’histoire ducale",
    "lead": "Riom conserve le visage d’une ancienne capitale auvergnate : la basilique Saint-Amable, des hôtels particuliers Renaissance en pierre de Volvic et la tour de l’Horloge au-dessus des rues anciennes.",
    "support": "La carte vous mène de la basilique Saint-Amable et de la tour de l’Horloge à la Sainte-Chapelle, aux hôtels particuliers et aux places du centre ancien.",
    "cta": "Explorer Riom sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Dès le XIIIe siècle, Riom fut le centre administratif des terres royales d’Auvergne.",
    "storyTitle": "Une ville de pierre entre Limagne et reliefs volcaniques",
    "imageAlt": "Basilique gothique Saint-Amable à Riom",
    "story": "Riom s’élève sur une hauteur entre la plaine fertile de la Limagne et les premiers contreforts de la Chaîne des Puys. Son nom celtique, Ricomagum, souvent interprété comme « marché riche », rappelle son ancienne fonction commerciale. Au Moyen Âge, la ville se développe autour du sanctuaire de saint Amable et devient, dès le XIIIe siècle, le centre administratif des terres royales d’Auvergne. Sous Jean de Berry, le palais ducal et la Sainte-Chapelle renforcent son rôle politique et religieux. Les siècles suivants laissent des hôtels particuliers Renaissance et des façades soignées bâties en pierre volcanique sombre de Volvic. La tour de l’Horloge domine les toits : ancien beffroi, elle conserve une base médiévale et une silhouette remaniée à la Renaissance.",
    "back": "Retour à Auvergne-Rhône-Alpes"
  },
  "it": {
    "locale": "it_IT",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francia",
    "title": "Riom – il cuore storico dell’Alvernia | Europe Explorer",
    "description": "Riom conserva il volto di un’antica capitale dell’Alvernia, con la basilica di Saint-Amable, dimore rinascimentali e la torre dell’orologio.",
    "kicker": "Una città di pietra vulcanica e storia ducale",
    "lead": "Riom conserva il volto di un’antica capitale dell’Alvernia: la basilica di Saint-Amable, le dimore rinascimentali in pietra di Volvic e la torre dell’orologio sopra le vie storiche.",
    "support": "La mappa conduce dalla basilica di Saint-Amable e dalla torre dell’orologio alla Sainte-Chapelle, alle dimore storiche e alle piazze del centro antico.",
    "cta": "Esplora Riom sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Dal XIII secolo Riom fu il centro amministrativo dei domini reali dell’Alvernia.",
    "storyTitle": "Una città di pietra tra la Limagne e le colline vulcaniche",
    "imageAlt": "Basilica gotica di Saint-Amable a Riom",
    "story": "Riom sorge su un’altura tra la fertile pianura della Limagne e i primi pendii della Chaîne des Puys. Il nome celtico Ricomagum, spesso interpretato come «mercato ricco», ricorda la sua antica funzione commerciale. Nel Medioevo la città si sviluppò intorno al santuario di Saint-Amable e dal XIII secolo divenne il centro amministrativo dei domini reali dell’Alvernia. Durante il periodo di Jean de Berry furono costruiti il palazzo ducale e la Sainte-Chapelle; i secoli successivi lasciarono eleganti dimore rinascimentali e facciate realizzate con la scura pietra vulcanica di Volvic. Sopra i tetti si distingue la Tour de l’Horloge, antico campanile con una base medievale e un profilo rinascimentale.",
    "back": "Torna ad Auvergne-Rhône-Alpes"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankrijk",
    "title": "Riom – het historische hart van de Auvergne | Europe Explorer",
    "description": "Riom bewaart het karakter van een vroegere hoofdstad van de Auvergne, met de basiliek Saint-Amable, renaissancehuizen en een klokkentoren.",
    "kicker": "Een stad van vulkanisch gesteente en hertogelijke geschiedenis",
    "lead": "Riom bewaart het karakter van een vroegere hoofdstad van de Auvergne, met de basiliek Saint-Amable, renaissancehuizen van Volvic-steen en een klokkentoren boven de oude straten.",
    "support": "De kaart leidt van de basiliek Saint-Amable en de klokkentoren naar de Sainte-Chapelle, historische herenhuizen en pleinen in het oude centrum.",
    "cta": "Ontdek Riom op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Vanaf de dertiende eeuw was Riom het bestuurlijke centrum van de koninklijke gebieden van de Auvergne.",
    "storyTitle": "Een stenen stad tussen de Limagne en vulkanische heuvels",
    "imageAlt": "Gotische basiliek Saint-Amable in Riom",
    "story": "Riom ligt op een hoogte tussen de vruchtbare vlakte van de Limagne en de eerste hellingen van de Chaîne des Puys. De Keltische naam Ricomagum, vaak uitgelegd als ‘rijke markt’, verwijst naar de vroege handelsfunctie van de plaats. In de middeleeuwen groeide de stad rond de bedevaartskerk van Saint-Amable en vanaf de dertiende eeuw werd zij het bestuurlijke centrum van de koninklijke gebieden van de Auvergne. In de tijd van Jean de Berry verrezen het hertogelijk paleis en de Sainte-Chapelle; latere eeuwen brachten renaissanceherenhuizen en zorgvuldig vormgegeven gevels van donker vulkanisch gesteente uit Volvic. Boven de daken staat de Tour de l’Horloge, een voormalige belforttoren met een middeleeuwse basis en een renaissance-uiterlijk.",
    "back": "Terug naar Auvergne-Rhône-Alpes"
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const cityName='Riom';const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]};const breadcrumb='<div class="crumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> › <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> › '+esc(cityName)+'</div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="license">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><article><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section><section>${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${REGION_PATH}">${esc(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
