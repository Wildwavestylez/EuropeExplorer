import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org',SLUG='/places/germany/eppelborn',ID='de-eppelborn'
const CENTER={lat:'49.41345',lon:'6.94941',zoom:'16'},LANGS=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/2020_08_Schloss_Buseck.jpg',filePage:'https://commons.wikimedia.org/wiki/File:2020_08_Schloss_Buseck.jpg',author:'Stefan Oemisch',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',width:2765,height:2074}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const T={
  "cs": {
    "locale": "cs_DE",
    "country": "Německo",
    "region": "Saarland",
    "title": "Eppelborn – barokní zámek Buseck, umění Jean Lurçata a zelené údolí Ill | Europe Explorer",
    "description": "Objevte Eppelborn v Saarlandu: barokní Schloss Buseck z roku 1735, sbírku Jean-Lurçat-Museum a krajinu osmi historických místních částí.",
    "kicker": "Saarland · osm historických vesnic v krajině údolí Ill",
    "lead": "Eppelborn není jen jedno městečko, ale obec osmi místních částí, kde se barokní šlechtická historie potkává s nečekaně bohatou uměleckou sbírkou a zelenou krajinou Illtalu.",
    "support": "Na mapě Europe Exploreru prozkoumáte Schloss Buseck, kulturní místa Eppelbornu i okolní vesnice a krajinu Saarlandu.",
    "cta": "Prozkoumat Eppelborn na mapě",
    "storyTitle": "Osm místních částí, barokní zámek a umění světového formátu",
    "story": "Eppelborn leží v západní části Landkreis Neunkirchen v mírně zvlněné krajině Saar-Nahe-Bergland. Obec byla poprvé písemně zmíněna roku 1235; dnešní podoba vznikla při reformě v roce 1974, kdy se spojilo osm dříve samostatných místních částí. Jejich minulost připomínají vazby na Lotrinsko, Nassau-Saarbrücken i Trevírsko. V Bubach-Calmesweiler stojí Schloss Buseck, barokní sídlo z roku 1735, kdysi správní centrum panství Eppelborn-Calmesweiler a vdovské sídlo. Dnes hostí kulturní prostory a kavárnu u zámeckého rybníka. Překvapivým pokladem je Jean-Lurçat-Museum: v bývalé škole vystavuje přes čtyři sta děl francouzského umělce, od tapisérií po keramiku. Pěší a cyklistické trasy v údolí Ill i zahrady Finkenrech v Dirmingenu doplňují obraz obce, která spojuje historii, umění a klidnou krajinu.",
    "factLabel": "Věděli jste?",
    "fact": "Jean-Lurçat-Museum v Eppelbornu uchovává více než 400 děl francouzského umělce Jeana Lurçata; muzeum bylo otevřeno v roce 2002.",
    "alt": "Barokní Schloss Buseck s jezírkem v části Bubach-Calmesweiler v obci Eppelborn",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Saarland",
    "title": "Eppelborn – Barockschloss Buseck, Jean-Lurçat-Kunst und das grüne Illtal | Europe Explorer",
    "description": "Entdecken Sie Eppelborn im Saarland: Schloss Buseck von 1735, die Sammlung des Jean-Lurçat-Museums und die Landschaft der acht Ortsteile.",
    "kicker": "Saarland · acht historische Ortsteile im grünen Illtal",
    "lead": "Eppelborn ist mehr als ein einzelner Ort: Die Gemeinde vereint acht historisch gewachsene Ortsteile, barocke Adelsgeschichte, eine überraschend bedeutende Kunstsammlung und die sanfte Landschaft des Illtals.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte Schloss Buseck, Kulturorte in Eppelborn sowie die umliegenden Dörfer und Landschaften des Saarlands.",
    "cta": "Eppelborn auf der Karte entdecken",
    "storyTitle": "Acht Ortsteile, ein Barockschloss und Kunst von internationalem Rang",
    "story": "Eppelborn liegt im westlichen Landkreis Neunkirchen im Saar-Nahe-Bergland. Der Ort wurde 1235 erstmals erwähnt; die Gemeinde entstand 1974, als acht zuvor selbstständige Ortsteile zusammengeführt wurden. Frühere Zugehörigkeiten zu Lothringen, Nassau-Saarbrücken und Kurtrier prägen ihre Geschichte. In Bubach-Calmesweiler steht Schloss Buseck, ein 1735 erbautes Barockschlösschen, einst Verwaltungssitz der Herrschaft Eppelborn-Calmesweiler und Witwensitz. Heute beherbergt es Kulturräume und ein Café am Schlossteich. Das Jean-Lurçat-Museum in einer ehemaligen Schule zeigt über 400 Werke des französischen Künstlers: Tapisserien, Gemälde und Keramik. Rad- und Wanderwege im Illtal sowie Finkenrech in Dirmingen ergänzen den Besuch. Eppelborn verbindet Geschichte, Kunst und naturnahe Erholung.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Jean-Lurçat-Museum in Eppelborn zeigt mehr als 400 Werke des französischen Künstlers Jean Lurçat und wurde 2002 eröffnet.",
    "alt": "Das barocke Schloss Buseck mit Teich im Ortsteil Bubach-Calmesweiler der Gemeinde Eppelborn",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_DE",
    "country": "Germany",
    "region": "Saarland",
    "title": "Eppelborn – Buseck Baroque Palace, Jean Lurçat art and the green Ill Valley | Europe Explorer",
    "description": "Explore Eppelborn in Saarland: Buseck Palace from 1735, the Jean Lurçat Museum collection and the landscapes of its eight historic villages.",
    "kicker": "Saarland · eight historic villages in the green Ill Valley",
    "lead": "Eppelborn is more than a single town: its eight villages bring together a layered local history, a small Baroque palace, an unexpectedly rich art collection and the gentle scenery of the Ill Valley.",
    "support": "Explore Buseck Palace, Eppelborn’s cultural places and its surrounding villages and Saarland countryside on the Europe Explorer map.",
    "cta": "Explore Eppelborn on the map",
    "storyTitle": "Eight villages, a Baroque palace and an unexpected art collection",
    "story": "Eppelborn lies in western Neunkirchen district, among the rolling Saar-Nahe hills. The village was first recorded in 1235; the present municipality took shape in 1974, when eight formerly independent villages came together. Their past reflects ties to Lorraine, Nassau-Saarbrücken and Trier. In Bubach-Calmesweiler, Buseck Palace was built in 1735 as the administrative seat of the Eppelborn-Calmesweiler lordship and as a widow’s residence. Today it houses cultural rooms and a café beside the pond. The Jean Lurçat Museum, in a former school, displays over 400 works by the French artist, from tapestries and paintings to ceramics. The green Ill Valley has walking routes, and Finkenrech gardens offer a nature stop. Eppelborn blends local history, art and rural scenery.",
    "factLabel": "Did you know?",
    "fact": "Eppelborn’s Jean Lurçat Museum displays more than 400 works by the French artist and opened in 2002.",
    "alt": "Baroque Buseck Palace beside its pond in the Bubach-Calmesweiler district of Eppelborn",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_DE",
    "country": "Alemania",
    "region": "Saarland",
    "title": "Eppelborn – palacio barroco de Buseck, arte de Jean Lurçat y valle verde del Ill | Europe Explorer",
    "description": "Descubre Eppelborn en Saarland: el palacio de Buseck de 1735, la colección del Museo Jean Lurçat y los paisajes de sus ocho localidades.",
    "kicker": "Saarland · ocho localidades históricas en el valle del Ill",
    "lead": "Eppelborn no es un único núcleo urbano: reúne ocho localidades con historias propias, un pequeño palacio barroco, una sorprendente colección de arte y el paisaje apacible del valle del Ill.",
    "support": "Explora en el mapa de Europe Explorer el palacio de Buseck, los espacios culturales de Eppelborn y los pueblos y paisajes cercanos de Saarland.",
    "cta": "Explorar Eppelborn en el mapa",
    "storyTitle": "Ocho localidades, un palacio barroco y una colección de arte inesperada",
    "story": "Eppelborn se encuentra en el oeste del distrito de Neunkirchen, entre las colinas de Saar-Nahe. La localidad aparece por primera vez en documentos en 1235; el municipio actual nació en 1974, al reunir ocho localidades antes independientes. En Bubach-Calmesweiler se alza el palacio de Buseck, construido en 1735 como sede administrativa del señorío de Eppelborn-Calmesweiler y residencia de viudedad. Hoy alberga espacios culturales y un café junto al estanque. El Museo Jean Lurçat, en una antigua escuela, muestra más de 400 obras del artista francés: tapices, pinturas y cerámicas. Los caminos recorren el valle del Ill; los jardines de Finkenrech, en Dirmingen, ofrecen una pausa natural. Eppelborn combina historia local, arte y paisaje.",
    "factLabel": "¿Sabías que…?",
    "fact": "El Museo Jean Lurçat de Eppelborn reúne más de 400 obras del artista francés y abrió sus puertas en 2002.",
    "alt": "Palacio barroco de Buseck junto al estanque en el distrito de Bubach-Calmesweiler, Eppelborn",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_DE",
    "country": "Allemagne",
    "region": "Saarland",
    "title": "Eppelborn – château baroque de Buseck, art de Jean Lurçat et vallée verdoyante de l’Ill | Europe Explorer",
    "description": "Découvrez Eppelborn dans le Saarland : le château de Buseck de 1735, la collection du musée Jean-Lurçat et les paysages de ses huit quartiers.",
    "kicker": "Saarland · huit quartiers historiques dans la vallée de l’Ill",
    "lead": "Eppelborn ne se résume pas à un seul village : la commune rassemble huit quartiers à l’histoire singulière, un petit château baroque, une collection d’art étonnante et les paysages paisibles de la vallée de l’Ill.",
    "support": "Explorez sur la carte Europe Explorer le château de Buseck, les lieux culturels d’Eppelborn et les villages et paysages alentour du Saarland.",
    "cta": "Découvrir Eppelborn sur la carte",
    "storyTitle": "Huit quartiers, un château baroque et une collection d’art inattendue",
    "story": "Eppelborn se situe à l’ouest de l’arrondissement de Neunkirchen, dans les collines du pays Saar-Nahe. Le village est mentionné en 1235 ; la commune actuelle est née en 1974, lorsque huit quartiers indépendants ont été réunis. Leur passé reflète des liens avec la Lorraine, Nassau-Sarrebruck et l’électorat de Trèves. À Bubach-Calmesweiler se trouve le château de Buseck, construit en 1735 comme siège administratif de la seigneurie d’Eppelborn-Calmesweiler et résidence de veuvage. Il accueille des espaces culturels et un café près de l’étang. Le musée Jean-Lurçat présente plus de 400 œuvres de l’artiste français : tapisseries, peintures et céramiques. Des sentiers suivent la vallée de l’Ill ; les jardins de Finkenrech invitent à la détente. Eppelborn associe histoire, art et nature.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le musée Jean-Lurçat d’Eppelborn présente plus de 400 œuvres de l’artiste français et a ouvert en 2002.",
    "alt": "Château baroque de Buseck au bord de son étang dans le quartier de Bubach-Calmesweiler à Eppelborn",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_DE",
    "country": "Germania",
    "region": "Saarland",
    "title": "Eppelborn – il palazzo barocco Buseck, l’arte di Jean Lurçat e la verde valle dell’Ill | Europe Explorer",
    "description": "Scopri Eppelborn nel Saarland: il palazzo Buseck del 1735, la collezione del museo Jean Lurçat e i paesaggi delle sue otto località.",
    "kicker": "Saarland · otto località storiche nella verde valle dell’Ill",
    "lead": "Eppelborn non è un unico centro urbano: il comune riunisce otto località dalla storia diversa, un piccolo palazzo barocco, una sorprendente collezione d’arte e il paesaggio tranquillo della valle dell’Ill.",
    "support": "Esplora sulla mappa Europe Explorer il palazzo Buseck, i luoghi culturali di Eppelborn e i villaggi e paesaggi circostanti del Saarland.",
    "cta": "Scopri Eppelborn sulla mappa",
    "storyTitle": "Otto località, un palazzo barocco e una collezione d’arte sorprendente",
    "story": "Eppelborn si trova a ovest del distretto di Neunkirchen, tra le colline del Saar-Nahe. Il paese è attestato per la prima volta nel 1235; il comune attuale nacque nel 1974, riunendo otto località prima autonome. Il passato riflette legami con Lorena, Nassau-Saarbrücken e il principato elettorale di Treviri. A Bubach-Calmesweiler sorge il palazzo Buseck, costruito nel 1735 come sede amministrativa della signoria di Eppelborn-Calmesweiler e residenza vedovile. Oggi ospita spazi culturali e un caffè vicino allo stagno. Il museo Jean Lurçat, in una ex scuola, espone oltre 400 opere dell’artista francese: arazzi, dipinti e ceramiche. Sentieri seguono la valle dell’Ill; i giardini Finkenrech a Dirmingen invitano alla pausa. Eppelborn unisce storia, arte e paesaggio rurale.",
    "factLabel": "Lo sapevi?",
    "fact": "Il museo Jean Lurçat di Eppelborn espone oltre 400 opere dell’artista francese ed è stato inaugurato nel 2002.",
    "alt": "Il palazzo barocco Buseck con lo stagno nel quartiere di Bubach-Calmesweiler a Eppelborn",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_DE",
    "country": "Duitsland",
    "region": "Saarland",
    "title": "Eppelborn – barokslot Buseck, kunst van Jean Lurçat en het groene Illtal | Europe Explorer",
    "description": "Ontdek Eppelborn in Saarland: Slot Buseck uit 1735, de collectie van het Jean-Lurçat-museum en het landschap van acht historische dorpen.",
    "kicker": "Saarland · acht historische dorpen in het groene Illtal",
    "lead": "Eppelborn is meer dan één dorpskern: de gemeente verenigt acht historische dorpen, een klein barokslot, een verrassende kunstcollectie en het rustige landschap van het Illtal.",
    "support": "Ontdek op de Europe Explorer-kaart Slot Buseck, culturele plekken in Eppelborn en de omliggende dorpen en landschappen van Saarland.",
    "cta": "Eppelborn op de kaart ontdekken",
    "storyTitle": "Acht dorpen, een barokslot en een onverwachte kunstcollectie",
    "story": "Eppelborn ligt in het westen van Landkreis Neunkirchen, tussen de heuvels van het Saar-Nahe-gebied. Het dorp wordt voor het eerst genoemd in 1235; de huidige gemeente ontstond in 1974, toen acht zelfstandige dorpen werden samengevoegd. In Bubach-Calmesweiler staat Slot Buseck, gebouwd in 1735 als bestuurszetel van de heerlijkheid Eppelborn-Calmesweiler en als weduwenresidentie. Tegenwoordig zijn er culturele ruimtes en een café bij de vijver. Het Jean-Lurçat-museum toont in een voormalige school ruim 400 werken van de Franse kunstenaar: wandtapijten, schilderijen en keramiek. Wandelroutes volgen het groene Illtal; de tuinen van Finkenrech in Dirmingen nodigen uit tot ontspanning. Eppelborn verbindt geschiedenis en kunst met rust en natuur.",
    "factLabel": "Wist je dat?",
    "fact": "Het Jean-Lurçat-museum in Eppelborn toont ruim 400 werken van de Franse kunstenaar en opende in 2002.",
    "alt": "Barokslot Buseck met vijver in het stadsdeel Bubach-Calmesweiler van Eppelborn",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=LANGS.includes(params.lang)?params.lang:'en',t=T[lang],canonical=SITE+'/'+lang+SLUG;const alternates=LANGS.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join(''),languageLinks=LANGS.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Eppelborn','url':canonical,'description':t.description,'containedInPlace':{'@type':'AdministrativeArea','name':'Saarland'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+'/places/germany'},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+'/places/germany/saarland'},{'@type':'ListItem','position':3,'name':'Eppelborn','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+'/places/germany">'+esc(t.country)+'</a> · <a href="/'+lang+'/places/germany/saarland">'+esc(t.region)+'</a> · <span aria-current="page">Eppelborn</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border-radius:4px;border:1px solid #33495b}.credit{margin:10px 0 0;color:#9aabb7;font-size:11px;line-height:1.6}.credit a{color:#d4a36f}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Eppelborn</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="/?view=map&country=DE&lang=${lang}&lat=${CENTER.lat}&lon=${CENTER.lon}&zoom=${CENTER.zoom}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><div class="hero-photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.alt)}" width="${PHOTO.width}" height="${PHOTO.height}" loading="eager" decoding="async"><p class="photo-credit">Photo: <a href="${PHOTO.filePage}" rel="noopener noreferrer">Stefan Oemisch / Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="noopener noreferrer">CC BY-SA 4.0</a></p></div></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/germany">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
