import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/privas"
const DESTINATION_ID="fr-privas"
const CENTER={"lat":"44.73521","lon":"4.59910","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
// Wikimedia Commons attribution verified: Havang(nl), CC0 1.0.
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Privas_%28Ard%C3%A8che%2C_Fr%29_mairie.JPG?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Privas_%28Ard%C3%A8che%2C_Fr%29_mairie.JPG","author":"Havang(nl)","license":"CC0 1.0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/","width":3000,"height":4000}
const REGION_PATH="/places/france/auvergne-rhone-alpes"
const COUNTRY_PATH="/places/france"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Privas","Privas, France","Privas, Ardèche","Privas, Auvergne-Rhône-Alpes"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francie",
    "title": "Privas – hugenotská historie nad údolím Ouvèze | Europe Explorer",
    "description": "Poznejte Privas, historické město v Ardèche, spojené s hugenotskou minulostí, Montoulonem a krajinou údolí Ouvèze.",
    "kicker": "Město s výraznou hugenotskou pamětí",
    "lead": "Privas spojuje středověké městské jádro, dějiny reformace a vyhlídky na zelené údolí Ouvèze. Jeho příběh připomíná Montoulon i ulice kolem Place de la République.",
    "support": "Mapa vás provede centrem, kolem radnice, Place de la République, historických památek a cest vedoucích k vyhlídce na Montoulonu.",
    "cta": "Prozkoumat Privas na mapě",
    "storyTitle": "Od středověkého sídla k hlavnímu městu Ardèche",
    "factLabel": "Věděli jste?",
    "fact": "Montoulon je sopečný kužel nad Privas a patří k nejvýraznějším místům spojeným s hugenotskou historií města.",
    "imageAlt": "Radnice města Privas v Ardèche",
    "back": "Zpět do Auvergne-Rhône-Alpes",
    "story": "Privas leží nad údolím Ouvèze a jeho staré jádro se od středověku soustředí kolem dnešního Place de la République. Město vyrůstalo u kostela Saint-Thomas; ve 13. století nad ním stál hrad, který střežil přístup do údolí. Reformace zde získala silnou podporu a Privas se stalo jedním z hlavních center hugenotského Vivarais. Náboženské konflikty město těžce poznamenaly: královské vojsko jej oblehlo a starý hrad i část zástavby byly zničeny. Montoulon, skalnatý vrch nad střechami města, připomíná tuto kapitolu a nabízí výhled na Ouvèze i okolní kopce. Dnes k němu vede pěší cesta z Place des Récollets. Privas se po revoluci stalo správním centrem departementu Ardèche. Jeho příběh se čte v památkách, krajině i v živé protestantské tradici."
  },
  "de": {
    "locale": "de_DE",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankreich",
    "title": "Privas – hugenottische Geschichte über dem Ouvèze-Tal | Europe Explorer",
    "description": "Entdecken Sie Privas in der Ardèche, geprägt von hugenottischer Geschichte, dem Montoulon und der Landschaft des Ouvèze-Tals.",
    "kicker": "Eine Stadt mit ausgeprägtem hugenottischem Erbe",
    "lead": "Privas verbindet eine mittelalterliche Altstadt, die Geschichte der Reformation und Ausblicke auf das grüne Ouvèze-Tal. Der Montoulon und die Straßen rund um den Place de la République erinnern daran.",
    "support": "Die Karte führt durch das Zentrum, vorbei am Rathaus, am Place de la République, an historischen Orten und auf Wegen zum Aussichtspunkt Montoulon.",
    "cta": "Privas auf der Karte entdecken",
    "storyTitle": "Vom mittelalterlichen Ort zum Verwaltungssitz der Ardèche",
    "factLabel": "Schon gewusst?",
    "fact": "Der Montoulon ist ein Vulkankegel über Privas und einer der markantesten Orte im Zusammenhang mit der hugenottischen Stadtgeschichte.",
    "imageAlt": "Rathaus der Stadt Privas in der Ardèche",
    "back": "Zurück nach Auvergne-Rhône-Alpes",
    "story": "Privas liegt über dem Tal der Ouvèze; die Altstadt entstand rund um den heutigen Place de la République. Der Ort wuchs bei der Kirche Saint-Thomas, während eine Burg aus dem 13. Jahrhundert den Zugang zum Tal bewachte. Die Reformation fand hier großen Zuspruch; Privas wurde zu einem wichtigen Zentrum des hugenottischen Vivarais. Königliche Truppen belagerten die Stadt und zerstörten die alte Burg sowie Teile der Bebauung. Der Felsrücken Montoulon über den Dächern erinnert an diese Geschichte und bietet einen weiten Blick über die Ouvèze und die Hügel. Ein Fußweg führt von der Place des Récollets hinauf. Nach der Revolution wurde Privas Verwaltungssitz des Départements Ardèche. Seine Geschichte zeigt sich in Denkmälern, Landschaft und protestantischer Tradition."
  },
  "en": {
    "locale": "en_GB",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Privas – Huguenot history above the Ouvèze valley | Europe Explorer",
    "description": "Explore Privas in Ardèche, a town shaped by Huguenot history, Montoulon and the landscapes of the Ouvèze valley.",
    "kicker": "A town with a strong Huguenot memory",
    "lead": "Privas brings together a medieval town centre, the history of the Reformation and views across the green Ouvèze valley. Montoulon and the streets around Place de la République preserve that story.",
    "support": "The map guides you through the centre, past the town hall, Place de la République, historic landmarks and paths leading to the Montoulon viewpoint.",
    "cta": "Explore Privas on the map",
    "storyTitle": "From medieval settlement to the capital of Ardèche",
    "factLabel": "Did you know?",
    "fact": "Montoulon is a volcanic cone above Privas and one of the town’s most distinctive landmarks associated with its Huguenot past.",
    "imageAlt": "Privas town hall in Ardèche",
    "back": "Back to Auvergne-Rhône-Alpes",
    "story": "Privas stands above the Ouvèze valley, and its old centre grew around today’s Place de la République. The town developed beside Saint-Thomas church, while a thirteenth-century castle guarded the valley entrance. The Reformation gained strong support here, making Privas an important Huguenot centre of the Vivarais. Royal forces later besieged the town and destroyed the old castle and parts of the settlement. The rocky Montoulon ridge above the rooftops recalls this past and offers broad views over the Ouvèze and nearby hills. A walking path climbs from Place des Récollets. After the Revolution, Privas became the administrative centre of the Ardèche department. Its history remains visible in local heritage, landscape and Protestant tradition."
  },
  "es": {
    "locale": "es_ES",
    "region": "Auvernia-Ródano-Alpes",
    "country": "Francia",
    "title": "Privas – historia hugonote sobre el valle del Ouvèze | Europe Explorer",
    "description": "Descubre Privas, en Ardèche, una ciudad marcada por la historia hugonote, Montoulon y los paisajes del valle del Ouvèze.",
    "kicker": "Una ciudad con una profunda memoria hugonote",
    "lead": "Privas reúne un casco medieval, la historia de la Reforma y vistas sobre el verde valle del Ouvèze. Montoulon y las calles alrededor de Place de la République conservan esa memoria.",
    "support": "El mapa te guía por el centro, el ayuntamiento, Place de la République, los monumentos históricos y los senderos hacia el mirador de Montoulon.",
    "cta": "Explorar Privas en el mapa",
    "storyTitle": "De asentamiento medieval a capital de Ardèche",
    "factLabel": "¿Sabías que…?",
    "fact": "Montoulon es un cono volcánico sobre Privas y uno de los lugares más representativos ligados al pasado hugonote de la ciudad.",
    "imageAlt": "Ayuntamiento de Privas en Ardèche",
    "back": "Volver a Auvernia-Ródano-Alpes",
    "story": "Privas se encuentra sobre el valle del Ouvèze y su casco antiguo creció alrededor de la actual Place de la République. La población nació junto a la iglesia de Saint-Thomas, mientras un castillo del siglo XIII vigilaba el acceso al valle. La Reforma tuvo aquí un fuerte arraigo y Privas se convirtió en un importante centro hugonote del Vivarais. Las tropas reales sitiaron la ciudad y destruyeron el antiguo castillo y parte del caserío. La cresta rocosa de Montoulon, sobre los tejados, recuerda aquel pasado y ofrece vistas amplias del Ouvèze y de las colinas cercanas. Un sendero sube desde la Place des Récollets. Tras la Revolución, Privas pasó a ser la capital administrativa de Ardèche. Su historia permanece en el patrimonio, el paisaje y la tradición protestante."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Privas – mémoire huguenote au-dessus de la vallée de l’Ouvèze | Europe Explorer",
    "description": "Découvrez Privas, en Ardèche, une ville marquée par l’histoire huguenote, le Montoulon et les paysages de la vallée de l’Ouvèze.",
    "kicker": "Une ville à la forte mémoire huguenote",
    "lead": "Privas associe un centre ancien médiéval, l’histoire de la Réforme et des vues sur la vallée verdoyante de l’Ouvèze. Le Montoulon et les rues autour de la place de la République en gardent la mémoire.",
    "support": "La carte vous conduit dans le centre, près de la mairie, de la place de la République, des monuments historiques et des sentiers du belvédère du Montoulon.",
    "cta": "Explorer Privas sur la carte",
    "storyTitle": "Du bourg médiéval au chef-lieu de l’Ardèche",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Montoulon est un cône volcanique qui domine Privas et compte parmi les lieux les plus emblématiques de sa mémoire huguenote.",
    "imageAlt": "Hôtel de ville de Privas en Ardèche",
    "back": "Retour en Auvergne-Rhône-Alpes",
    "story": "Privas domine la vallée de l’Ouvèze et son centre ancien s’organise autour de l’actuelle place de la République. Le bourg s’est développé près de l’église Saint-Thomas ; au XIIIe siècle, un château surveillait l’accès à la vallée. La Réforme y trouva un fort écho et Privas devint un important centre huguenot du Vivarais. Les troupes royales assiégèrent la ville, détruisant l’ancien château et une partie des maisons. Le relief rocheux du Montoulon, au-dessus des toits, rappelle cette histoire et offre un panorama sur l’Ouvèze et les collines voisines. Un sentier y monte depuis la place des Récollets. Après la Révolution, Privas devint le chef-lieu de l’Ardèche. Son histoire demeure visible dans le patrimoine, le paysage et la tradition protestante."
  },
  "it": {
    "locale": "it_IT",
    "region": "Alvernia-Rodano-Alpi",
    "country": "Francia",
    "title": "Privas – memoria ugonotta sopra la valle dell’Ouvèze | Europe Explorer",
    "description": "Scopri Privas, nell’Ardèche, città segnata dalla storia ugonotta, dal Montoulon e dai paesaggi della valle dell’Ouvèze.",
    "kicker": "Una città dalla forte memoria ugonotta",
    "lead": "Privas unisce un centro medievale, la storia della Riforma e panorami sulla verde valle dell’Ouvèze. Il Montoulon e le strade intorno a Place de la République ne conservano la memoria.",
    "support": "La mappa conduce nel centro, al municipio, a Place de la République, ai monumenti storici e ai sentieri verso il belvedere del Montoulon.",
    "cta": "Esplora Privas sulla mappa",
    "storyTitle": "Da borgo medievale a capoluogo dell’Ardèche",
    "factLabel": "Lo sapevi?",
    "fact": "Il Montoulon è un cono vulcanico sopra Privas e uno dei luoghi più caratteristici legati al passato ugonotto della città.",
    "imageAlt": "Municipio di Privas nell’Ardèche",
    "back": "Torna in Alvernia-Rodano-Alpi",
    "story": "Privas sorge sopra la valle dell’Ouvèze e il centro storico si sviluppò intorno all’attuale Place de la République. Il borgo nacque vicino alla chiesa di Saint-Thomas; nel XIII secolo un castello controllava l’accesso alla valle. La Riforma ebbe qui un forte seguito e Privas divenne un importante centro ugonotto del Vivarais. Le truppe reali assediarono la città e distrussero il vecchio castello e parte dell’abitato. La cresta rocciosa del Montoulon, sopra i tetti, ricorda questa storia e offre un panorama sull’Ouvèze e sulle colline circostanti. Un sentiero vi sale da Place des Récollets. Dopo la Rivoluzione, Privas divenne capoluogo amministrativo dell’Ardèche. La sua storia resta visibile nel patrimonio, nel paesaggio e nella tradizione protestante."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankrijk",
    "title": "Privas – hugenootse geschiedenis boven het dal van de Ouvèze | Europe Explorer",
    "description": "Ontdek Privas in Ardèche, een stad gevormd door hugenootse geschiedenis, Montoulon en het landschap van het Ouvèze-dal.",
    "kicker": "Een stad met een sterke hugenootse herinnering",
    "lead": "Privas verenigt een middeleeuws centrum, de geschiedenis van de Reformatie en uitzicht over het groene dal van de Ouvèze. Montoulon en de straten rond Place de la République bewaren die herinnering.",
    "support": "De kaart leidt door het centrum, langs het stadhuis, Place de la République, historische monumenten en wandelpaden naar het uitzichtpunt Montoulon.",
    "cta": "Ontdek Privas op de kaart",
    "storyTitle": "Van middeleeuwse nederzetting tot hoofdstad van Ardèche",
    "factLabel": "Wist je dat?",
    "fact": "Montoulon is een vulkanische kegel boven Privas en een van de meest herkenbare plekken die met het hugenootse verleden van de stad verbonden zijn.",
    "imageAlt": "Stadhuis van Privas in Ardèche",
    "back": "Terug naar Auvergne-Rhône-Alpes",
    "story": "Privas ligt boven het dal van de Ouvèze; de oude stad groeide rond het huidige Place de la République. De nederzetting ontwikkelde zich bij de kerk Saint-Thomas, terwijl een kasteel uit de dertiende eeuw de toegang tot het dal bewaakte. De Reformatie kreeg hier veel aanhang en Privas werd een belangrijk hugenotencentrum van de Vivarais. Koninklijke troepen belegerden de stad en verwoestten het oude kasteel en een deel van de bebouwing. De rotsachtige Montoulon boven de daken herinnert aan deze geschiedenis en biedt uitzicht over de Ouvèze en de omliggende heuvels. Een wandelpad klimt erheen vanaf Place des Récollets. Na de Revolutie werd Privas het bestuurlijke centrum van Ardèche. Het verhaal leeft voort in erfgoed, landschap en protestantse traditie."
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
