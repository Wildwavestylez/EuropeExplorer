import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/yssingeaux'
const DESTINATION_ID='fr-yssingeaux'
const CENTER={lat:'45.1422',lon:'4.1236',zoom:'16'}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Yssingeaux%20(50126166922).jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Yssingeaux%20(50126166922).jpg","author":"Jeanne Menjoulet","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0/","width":4608,"height":3072}
const REGION_PATH='/places/france/auvergne-rhone-alpes'
const COUNTRY_PATH='/places/france'
const ALIASES=["Yssingeaux","Yssingeaux, France","Yssingeaux, Haute-Loire","Yssingeaux, Auvergne-Rhône-Alpes"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francie",
    "title": "Yssingeaux – historické městečko na náhorní plošině Velay | Europe Explorer",
    "description": "Yssingeaux leží na vyvýšené krajině Velay mezi údolím Loiry a sopečnými vrcholy Mézencu. Jeho centrum si uchovává měřítko tradičního tržního města, kde se kolem náměstí a kostela po staletí setkávaly místní cesty i obchod.",
    "kicker": "Město trhů, starých domů a krajiny mezi horami",
    "lead": "Yssingeaux leží na vyvýšené krajině Velay mezi údolím Loiry a sopečnými vrcholy Mézencu. Jeho centrum si uchovává měřítko tradičního tržního města, kde se kolem náměstí a kostela po staletí setkávaly místní cesty i obchod.",
    "support": "Mapa vás provede historickým jádrem kolem náměstí Foch, kostela Saint-Pierre a starých měšťanských domů v centru Yssingeaux.",
    "cta": "Prozkoumat na mapě Yssingeaux",
    "factLabel": "Věděli jste?",
    "fact": "Yssingeaux je známé také svou cukrářskou školou a tradicí místního pekařského a cukrářského řemesla.",
    "storyTitle": "Tržní město v krajině Velay",
    "imageAlt": "Historic Yssingeaux town centre",
    "story": "Yssingeaux se rozvíjelo jako tržní a správní městečko na náhorní plošině Velay, v krajině mezi údolím Loiry a vysočinou Mézenc. Historické jádro se soustředí kolem náměstí Foch, jehož městský prostor utvářejí tradiční domy, obchody a veřejné budovy. Kostel Saint-Pierre připomíná dlouhou duchovní historii města a okolní ulice si zachovávají kompaktní měřítko někdejšího regionálního tržiště. Poloha Yssingeaux z něj činila přirozené místo setkávání zemědělců a řemeslníků z okolních vesnic. Kraj Haute-Loire je známý střídáním náhorních luk, lesů a sopečných reliéfů; za jasného počasí se otevírají pohledy směrem k masivu Mézenc. Dnešní identitu doplňuje École Nationale Supérieure de Pâtisserie, která navazuje na francouzskou tradici cukrářského umění a přivádí do města studenty i profesionály.",
    "back": "Zpět do Auvergne-Rhône-Alpes"
  },
  "de": {
    "locale": "de_DE",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankreich",
    "title": "Yssingeaux – historische Kleinstadt auf dem Hochland des Velay | Europe Explorer",
    "description": "Yssingeaux liegt auf dem Hochland des Velay zwischen dem Loiretal und den Vulkanbergen des Mézenc. Das Zentrum bewahrt den Maßstab einer traditionellen Marktstadt, in der sich seit Jahrhunderten Wege und Handel rund um den Platz und die Kirche kreuzen.",
    "kicker": "Eine Stadt der Märkte, alten Häuser und Berglandschaften",
    "lead": "Yssingeaux liegt auf dem Hochland des Velay zwischen dem Loiretal und den Vulkanbergen des Mézenc. Das Zentrum bewahrt den Maßstab einer traditionellen Marktstadt, in der sich seit Jahrhunderten Wege und Handel rund um den Platz und die Kirche kreuzen.",
    "support": "Die Karte führt durch den historischen Kern rund um den Place Foch, die Kirche Saint-Pierre und die alten Bürgerhäuser im Zentrum von Yssingeaux.",
    "cta": "Auf der Karte entdecken Yssingeaux",
    "factLabel": "Schon gewusst?",
    "fact": "Yssingeaux ist auch für seine renommierte Konditoreischule und die französische Back- und Konditortradition bekannt.",
    "storyTitle": "Eine Marktstadt in der Landschaft des Velay",
    "imageAlt": "Historic Yssingeaux town centre",
    "story": "Yssingeaux entwickelte sich als Markt- und Verwaltungsort auf dem Hochland des Velay, zwischen dem Loiretal und dem Hochland des Mézenc. Die Altstadt konzentriert sich um den Place Foch, dessen Stadtraum von traditionellen Häusern, Geschäften und öffentlichen Gebäuden geprägt wird. Die Kirche Saint-Pierre erinnert an die lange religiöse Geschichte des Ortes; die umliegenden Straßen bewahren den kompakten Maßstab eines regionalen Marktfleckens. Durch seine Lage wurde Yssingeaux zu einem natürlichen Treffpunkt für Bauern und Handwerker aus den umliegenden Dörfern. Die Landschaft der Haute-Loire wechselt zwischen Hochweiden, Wäldern und vulkanischen Formen; bei klarem Wetter reicht der Blick zum Mézenc-Massiv.",
    "back": "Zurück nach Auvergne-Rhône-Alpes"
  },
  "en": {
    "locale": "en_GB",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Yssingeaux – a historic market town on the Velay plateau | Europe Explorer",
    "description": "Yssingeaux sits on the Velay plateau between the Loire valley and the volcanic heights of Mézenc. Its centre retains the scale of a traditional market town, where local routes and trade have met around the square and church for generations.",
    "kicker": "A town of markets, old houses and upland landscapes",
    "lead": "Yssingeaux sits on the Velay plateau between the Loire valley and the volcanic heights of Mézenc. Its centre retains the scale of a traditional market town, where local routes and trade have met around the square and church for generations.",
    "support": "The map guides you around the historic centre, from Place Foch to Saint-Pierre Church and the old town houses of Yssingeaux.",
    "cta": "Explore on the map Yssingeaux",
    "factLabel": "Did you know?",
    "fact": "Yssingeaux is also known for its leading pastry school and its connection with French baking and confectionery.",
    "storyTitle": "A market town in the Velay uplands",
    "imageAlt": "Historic Yssingeaux town centre",
    "story": "Yssingeaux developed as a market and administrative town on the Velay plateau, between the Loire valley and the uplands of Mézenc. Its historic core gathers around Place Foch, where traditional houses, shops and civic buildings shape a compact townscape. Saint-Pierre Church reflects the settlement’s long religious history, while the surrounding streets retain the close scale of a regional market centre. Its position made Yssingeaux a natural meeting place for farmers and craftspeople from nearby villages. The Haute-Loire landscape alternates between high pastures, forests and volcanic forms; on clear days, views open towards the Mézenc massif. The town’s present identity is also linked to the École Nationale Supérieure de Pâtisserie, which carries forward French pastry traditions.",
    "back": "Back to Auvergne-Rhône-Alpes"
  },
  "es": {
    "locale": "es_ES",
    "region": "Auvernia-Ródano-Alpes",
    "country": "Francia",
    "title": "Yssingeaux – villa histórica en la meseta del Velay | Europe Explorer",
    "description": "Yssingeaux se encuentra en la meseta del Velay, entre el valle del Loira y las alturas volcánicas del Mézenc. Su centro conserva la escala de una villa de mercado tradicional, donde los caminos locales y el comercio se reunían alrededor de la plaza y la iglesia.",
    "kicker": "Una ciudad de mercados, casas antiguas y paisajes de montaña",
    "lead": "Yssingeaux se encuentra en la meseta del Velay, entre el valle del Loira y las alturas volcánicas del Mézenc. Su centro conserva la escala de una villa de mercado tradicional, donde los caminos locales y el comercio se reunían alrededor de la plaza y la iglesia.",
    "support": "El mapa recorre el casco histórico alrededor de la Place Foch, la iglesia de Saint-Pierre y las antiguas casas del centro de Yssingeaux.",
    "cta": "Explorar en el mapa Yssingeaux",
    "factLabel": "¿Sabías que?",
    "fact": "Yssingeaux también es conocida por su prestigiosa escuela de pastelería y su vínculo con la repostería francesa.",
    "storyTitle": "Una villa de mercado en las tierras altas del Velay",
    "imageAlt": "Historic Yssingeaux town centre",
    "story": "Yssingeaux se desarrolló como localidad de mercado y centro administrativo en la meseta del Velay, entre el valle del Loira y las tierras altas del Mézenc. El casco histórico se concentra alrededor de la Place Foch, donde casas tradicionales, comercios y edificios públicos forman un conjunto compacto. La iglesia de Saint-Pierre recuerda la larga historia religiosa de la localidad, mientras que las calles cercanas conservan la escala de un antiguo mercado regional. Su posición convirtió Yssingeaux en punto de encuentro para agricultores y artesanos de los pueblos vecinos. El paisaje de la Haute-Loire alterna pastos elevados, bosques y formas volcánicas; en días despejados se divisa el macizo del Mézenc.",
    "back": "Volver a Auvernia-Ródano-Alpes"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Yssingeaux – bourg historique sur le plateau du Velay | Europe Explorer",
    "description": "Yssingeaux se situe sur le plateau du Velay, entre la vallée de la Loire et les hauteurs volcaniques du Mézenc. Son centre conserve l’échelle d’un bourg de marché traditionnel, où les chemins et les échanges se rejoignaient autour de la place et de l’église.",
    "kicker": "Une ville de marchés, de maisons anciennes et de paysages d’altitude",
    "lead": "Yssingeaux se situe sur le plateau du Velay, entre la vallée de la Loire et les hauteurs volcaniques du Mézenc. Son centre conserve l’échelle d’un bourg de marché traditionnel, où les chemins et les échanges se rejoignaient autour de la place et de l’église.",
    "support": "La carte parcourt le centre historique autour de la place Foch, de l’église Saint-Pierre et des anciennes maisons du cœur de Yssingeaux.",
    "cta": "Explorer sur la carte Yssingeaux",
    "factLabel": "Le saviez-vous ?",
    "fact": "Yssingeaux est aussi connue pour son école supérieure de pâtisserie et son lien avec l’art pâtissier français.",
    "storyTitle": "Un bourg de marché dans les hautes terres du Velay",
    "imageAlt": "Historic Yssingeaux town centre",
    "story": "Yssingeaux s’est développée comme bourg de marché et centre administratif sur le plateau du Velay, entre la vallée de la Loire et les hauteurs du Mézenc. Le cœur ancien s’organise autour de la place Foch, bordée de maisons traditionnelles, de commerces et d’édifices publics. L’église Saint-Pierre rappelle la longue histoire religieuse du lieu ; les rues voisines conservent l’échelle resserrée d’un marché régional. Sa position faisait de Yssingeaux un point de rencontre naturel pour les agriculteurs et artisans des villages alentour. Les paysages de la Haute-Loire alternent prairies d’altitude, forêts et reliefs volcaniques ; par temps clair, le regard porte vers le massif du Mézenc. L’identité actuelle est aussi liée à l’École Nationale Supérieure de Pâtisserie, qui prolonge la.",
    "back": "Retour en Auvergne-Rhône-Alpes"
  },
  "it": {
    "locale": "it_IT",
    "region": "Alvernia-Rodano-Alpi",
    "country": "Francia",
    "title": "Yssingeaux – borgo storico sull’altopiano del Velay | Europe Explorer",
    "description": "Yssingeaux si trova sull’altopiano del Velay, tra la valle della Loira e le alture vulcaniche del Mézenc. Il centro conserva le dimensioni di una tradizionale cittadina di mercato, dove da secoli si incontrano strade locali e commerci intorno alla piazza e alla chiesa.",
    "kicker": "Una città di mercati, case antiche e paesaggi d’altura",
    "lead": "Yssingeaux si trova sull’altopiano del Velay, tra la valle della Loira e le alture vulcaniche del Mézenc. Il centro conserva le dimensioni di una tradizionale cittadina di mercato, dove da secoli si incontrano strade locali e commerci intorno alla piazza e alla chiesa.",
    "support": "La mappa attraversa il centro storico intorno a Place Foch, la chiesa di Saint-Pierre e le antiche case del cuore di Yssingeaux.",
    "cta": "Esplora sulla mappa Yssingeaux",
    "factLabel": "Lo sapevi?",
    "fact": "Yssingeaux è conosciuta anche per la sua prestigiosa scuola di pasticceria e per il legame con la tradizione dolciaria francese.",
    "storyTitle": "Una città di mercato negli altipiani del Velay",
    "imageAlt": "Historic Yssingeaux town centre",
    "story": "Yssingeaux si sviluppò come centro di mercato e amministrativo sull’altopiano del Velay, tra la valle della Loira e gli altipiani del Mézenc. Il nucleo storico si raccoglie intorno a Place Foch, dove case tradizionali, negozi ed edifici pubblici formano un tessuto compatto. La chiesa di Saint-Pierre ricorda la lunga storia religiosa del luogo, mentre le vie circostanti conservano la scala di un antico mercato regionale. La posizione rese Yssingeaux un punto d’incontro naturale per agricoltori e artigiani dei villaggi vicini. Il paesaggio dell’Alta Loira alterna pascoli d’altura, foreste e rilievi vulcanici; nelle giornate limpide lo sguardo raggiunge il massiccio del Mézenc. L’identità contemporanea è legata anche all’École Nationale Supérieure de Pâtisserie, che rinnova la.",
    "back": "Torna in Alvernia-Rodano-Alpi"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankrijk",
    "title": "Yssingeaux – historische marktplaats op het plateau van Velay | Europe Explorer",
    "description": "Yssingeaux ligt op het plateau van Velay tussen het Loiredal en de vulkanische hoogten van de Mézenc. Het centrum heeft de schaal van een traditionele marktstad behouden, waar lokale routes en handel al eeuwenlang samenkomen rond het plein en de kerk.",
    "kicker": "Een stad van markten, oude huizen en hooggelegen landschappen",
    "lead": "Yssingeaux ligt op het plateau van Velay tussen het Loiredal en de vulkanische hoogten van de Mézenc. Het centrum heeft de schaal van een traditionele marktstad behouden, waar lokale routes en handel al eeuwenlang samenkomen rond het plein en de kerk.",
    "support": "De kaart voert door het historische centrum rond Place Foch, de kerk Saint-Pierre en de oude huizen in het hart van Yssingeaux.",
    "cta": "Ontdek op de kaart Yssingeaux",
    "factLabel": "Wist je dat?",
    "fact": "Yssingeaux staat ook bekend om zijn gerenommeerde patisserieopleiding en de Franse traditie van bakken en banket.",
    "storyTitle": "Een marktstad in het hoogland van Velay",
    "imageAlt": "Historic Yssingeaux town centre",
    "story": "Yssingeaux ontwikkelde zich als markt- en bestuursplaats op het plateau van Velay, tussen het Loiredal en het hoogland van Mézenc. De historische kern ligt rond Place Foch, waar traditionele huizen, winkels en openbare gebouwen een compact stadsbeeld vormen. De kerk Saint-Pierre herinnert aan de lange religieuze geschiedenis; de omliggende straten behouden de schaal van een regionale marktstad. Door de ligging werd Yssingeaux een natuurlijke ontmoetingsplaats voor boeren en ambachtslieden uit de omliggende dorpen. Het landschap van de Haute-Loire wisselt hooggelegen weiden, bossen en vulkanische vormen af; bij helder weer is het Mézencmassief zichtbaar. De hedendaagse identiteit is ook verbonden met de École Nationale Supérieure de Pâtisserie, die de Franse patisserietraditie.",
    "back": "Terug naar Auvergne-Rhône-Alpes"
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const cityName='Yssingeaux';const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]};const breadcrumb='<div class="crumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> › <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> › '+esc(cityName)+'</div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="license">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><article><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section><section>${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${REGION_PATH}">${esc(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
