import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org'
const SLUG='/places/austria/stainz'
const DESTINATION_ID='at-stainz'
const CENTER={lat:'46.894006',lon:'15.263567',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY_PATH='/places/austria'
const REGION_PATH='/places/austria/steiermark'
const PHOTO={src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Stainz_-_Schloss_%28b%29.JPG/1280px-Stainz_-_Schloss_%28b%29.JPG',filePage:'https://commons.wikimedia.org/wiki/File:Stainz_-_Schloss_(b).JPG',author:'C.Stadler/Bwag',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',width:1280,height:720}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
const LANGS={
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Stainz – zámek, arcivévoda Jan a vinařská krajina západního Štýrska | Europe Explorer",
    "description": "Poznejte Stainz: bývalý augustiniánský klášter proměněný v barokní zámek, odkaz arcivévody Jana a domov štýrského vína Schilcher.",
    "kicker": "Zámek nad trhem a příběh arcivévody Jana",
    "lead": "Stainz vyrůstá ve stínu někdejšího augustiniánského kláštera, jehož barokní zámek dnes vévodí městečku i okolním vinicím západního Štýrska.",
    "support": "Prozkoumejte zámek Stainz, historické tržiště i vinařskou krajinu západního Štýrska na mapě Europe Exploreru.",
    "cta": "Prozkoumat Stainz na mapě",
    "storyTitle": "Od klášterního trhu k odkazu arcivévody Jana",
    "factLabel": "Věděli jste?",
    "fact": "Arcivévoda Jan koupil zámek Stainz v roce 1840 a proměnil panství v místo zemědělských inovací.",
    "imageAlt": "Barokní zámek Stainz s bývalým klášterním areálem a kostelními věžemi.",
    "story": "Stainz se poprvé připomíná roku 1177 jako Stawiz, jeho dějiny však výrazně utvářelo augustiniánské klášterní sídlo založené Leutholdem z Wildonu roku 1229. Kanovníci spravovali okolní trh a u potoka Stainzbach vzniklo nové tržiště. Zásadní zlom přinesl rok 1785, kdy císař Josef II. klášter zrušil. Roku 1840 koupil zámek arcivévoda Jan a rozvíjel zde zemědělství, ovocnářství i vinařství. Jeho odkaz připomíná titul Erzherzog-Johann-Markt. Z někdejšího klášterního areálu se stal muzejní prostor, v němž Universalmuseum Joanneum představuje lovecké a zemědělské dědictví. Stainz je také vstupní branou do západního Štýrska, jehož mírné kopce pokrývají vinice. Z odrůdy Blauer Wildbacher se tu vyrábí Schilcher, růžové víno spojené s místní krajinou a tradicí."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Stainz – Schloss, Erzherzog Johann und weststeirische Weinkultur | Europe Explorer",
    "description": "Entdecken Sie Stainz: das barocke Schloss im ehemaligen Chorherrenstift, das Erbe Erzherzog Johanns und die Heimat des Schilchers.",
    "kicker": "Ein Schloss über dem Markt und das Erbe Erzherzog Johanns",
    "lead": "Über dem Markt Stainz erhebt sich das ehemalige Augustiner-Chorherrenstift. Heute prägt das barocke Schloss den Ort und die Weinlandschaft der Weststeiermark.",
    "support": "Entdecken Sie Schloss Stainz, den historischen Markt und die Weinlandschaft der Weststeiermark auf der Europe-Explorer-Karte.",
    "cta": "Stainz auf der Karte entdecken",
    "storyTitle": "Vom Klostermarkt zum Erbe Erzherzog Johanns",
    "factLabel": "Schon gewusst?",
    "fact": "Erzherzog Johann kaufte Schloss Stainz 1840 und entwickelte das Gut zu einem Ort landwirtschaftlicher Erneuerung.",
    "imageAlt": "Das barocke Schloss Stainz mit der ehemaligen Klosteranlage und den Kirchtürmen.",
    "story": "Stainz wird 1177 erstmals als „Stawiz“ erwähnt. Die Geschichte des Marktes ist eng mit dem Augustiner-Chorherrenstift verbunden, das Leuthold von Wildon 1229 gründete. Die Chorherren prägten Verwaltung und Gerichtsbarkeit; am Stainzbach entwickelte sich ein Marktplatz. 1785 hob Kaiser Joseph II. das Stift auf. 1840 erwarb Erzherzog Johann das Schloss und förderte Landwirtschaft, Obstbau und Weinbau. Sein Erbe prägt den Ort, der auch Erzherzog-Johann-Markt genannt wird. Die frühere Klosteranlage ist heute ein Museumsstandort des Universalmuseums Joanneum mit Sammlungen zu Jagd und Landwirtschaft. Rund um den Markt bestimmen Hügel und Weingärten das Landschaftsbild der Weststeiermark. Aus der Rebsorte Blauer Wildbacher entsteht der Schilcher, ein roséfarbener Wein mit regionaler Tradition."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Stainz – Baroque Castle, Archduke Johann and Styrian Wine Country | Europe Explorer",
    "description": "Discover Stainz, its former Augustinian monastery and Baroque castle, the legacy of Archduke Johann and the home of Schilcher wine.",
    "kicker": "A castle above the market town",
    "lead": "Stainz gathers around a former Augustinian monastery whose Baroque castle now rises above the market square and the vineyards of western Styria.",
    "support": "Explore Schloss Stainz, the historic market and the vineyards of western Styria on the Europe Explorer map.",
    "cta": "Explore Stainz on the map",
    "storyTitle": "From monastic market to Archduke Johann’s legacy",
    "factLabel": "Did you know?",
    "fact": "Archduke Johann bought Schloss Stainz in 1840 and developed the estate as a centre for agricultural innovation.",
    "imageAlt": "Baroque Schloss Stainz, the former monastery complex and its church towers.",
    "story": "Stainz is first recorded in 1177 as “Stawiz”, but its history is closely tied to the Augustinian monastery founded here by Leuthold of Wildon in 1229. The canons shaped local administration and justice, while a market grew beside the Stainzbach stream. Emperor Joseph II dissolved the monastery in 1785. In 1840, Archduke Johann acquired the estate and encouraged new approaches to farming, fruit growing and wine production. His legacy remains central to the town’s identity. The former monastic complex is now a museum site of the Universalmuseum Joanneum, with exhibitions on hunting and rural life. Rolling hills and vineyards define this corner of western Styria. The local grape Blauer Wildbacher produces Schilcher, a distinctive rosé closely associated with the region."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Stainz – castillo barroco, archiduque Juan y vinos de Estiria | Europe Explorer",
    "description": "Descubre Stainz, su antiguo monasterio agustino convertido en castillo barroco, el legado del archiduque Juan y el vino Schilcher.",
    "kicker": "Un castillo sobre el mercado histórico",
    "lead": "Stainz se extiende a los pies de un antiguo monasterio agustino cuyo castillo barroco domina el mercado y los viñedos de Estiria occidental.",
    "support": "Explora el castillo de Stainz, el mercado histórico y los viñedos de Estiria occidental en el mapa de Europe Explorer.",
    "cta": "Explorar Stainz en el mapa",
    "storyTitle": "Del mercado monástico al legado del archiduque Juan",
    "factLabel": "¿Sabías que…?",
    "fact": "El archiduque Juan compró el castillo de Stainz en 1840 e impulsó allí la modernización agrícola.",
    "imageAlt": "Castillo barroco de Stainz, antiguo conjunto monástico y torres de la iglesia.",
    "story": "Stainz aparece por primera vez en documentos en 1177 como «Stawiz», aunque su historia quedó ligada al monasterio agustino fundado por Leuthold de Wildon en 1229. Los religiosos administraron el territorio y junto al arroyo Stainzbach creció el mercado. En 1785, el emperador José II suprimió el monasterio. En 1840, el archiduque Juan adquirió la propiedad e impulsó la agricultura, el cultivo de frutales y la viticultura. Su legado sigue presente en la identidad local y en el nombre de mercado del archiduque Juan. El antiguo conjunto monástico alberga museos del Universalmuseum Joanneum dedicados a la caza y vida rural. Las colinas y los viñedos caracterizan esta zona de Estiria occidental. De la variedad Blauer Wildbacher nace el Schilcher, un vino rosado ligado a la tradición regional."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Stainz – château baroque, archiduc Jean et vignobles de Styrie | Europe Explorer",
    "description": "Découvrez Stainz, son ancien monastère augustin devenu château baroque, l’héritage de l’archiduc Jean et le vin Schilcher.",
    "kicker": "Un château au-dessus du bourg historique",
    "lead": "Stainz s’organise autour d’un ancien monastère augustin dont le château baroque domine aujourd’hui le marché et les vignobles de Styrie occidentale.",
    "support": "Explorez le château de Stainz, le marché historique et les vignobles de Styrie occidentale sur la carte Europe Explorer.",
    "cta": "Explorer Stainz sur la carte",
    "storyTitle": "Du marché monastique à l’héritage de l’archiduc Jean",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’archiduc Jean acheta le château de Stainz en 1840 et y développa un domaine agricole novateur.",
    "imageAlt": "Le château baroque de Stainz, l’ancien monastère et les tours de son église.",
    "story": "Stainz apparaît dans les sources en 1177 sous le nom de « Stawiz ». Son histoire est liée au monastère augustin fondé en 1229 par Leuthold de Wildon. Les chanoines administraient le territoire et un marché se développa près du ruisseau Stainzbach. En 1785, l’empereur Joseph II supprima le monastère. En 1840, l’archiduc Jean acquit le domaine et encouragea l’agriculture, l’arboriculture et la viticulture. Son héritage reste au cœur de l’identité locale, jusque dans le titre de marché de l’archiduc Jean. L’ancien ensemble monastique accueille aujourd’hui des musées de l’Universalmuseum Joanneum consacrés à la chasse et à la vie rurale. Les collines et les vignobles dessinent la Styrie occidentale. Le cépage Blauer Wildbacher donne naissance au Schilcher, un rosé lié à la tradition régionale."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Stainz – castello barocco, arciduca Giovanni e vigneti della Stiria | Europe Explorer",
    "description": "Scoprite Stainz: l’antico monastero agostiniano trasformato in castello barocco, l’eredità dell’arciduca Giovanni e il vino Schilcher.",
    "kicker": "Un castello sopra il borgo storico",
    "lead": "Stainz si sviluppa ai piedi di un antico monastero agostiniano, il cui castello barocco domina oggi la piazza e i vigneti della Stiria occidentale.",
    "support": "Esplorate il castello di Stainz, il mercato storico e i vigneti della Stiria occidentale sulla mappa di Europe Explorer.",
    "cta": "Esplora Stainz sulla mappa",
    "storyTitle": "Dal mercato monastico all’eredità dell’arciduca Giovanni",
    "factLabel": "Lo sapevate?",
    "fact": "Nel 1840 l’arciduca Giovanni acquistò il castello di Stainz e trasformò la tenuta in un centro di innovazione agricola.",
    "imageAlt": "Il castello barocco di Stainz, l’antico complesso monastico e le torri della chiesa.",
    "story": "Stainz è attestata per la prima volta nel 1177 con il nome di «Stawiz». La sua storia è legata al monastero agostiniano fondato nel 1229 da Leuthold von Wildon. I canonici amministravano il territorio e presso il torrente Stainzbach si sviluppò il mercato. Nel 1785 l’imperatore Giuseppe II soppresse il monastero. Nel 1840 l’arciduca Giovanni acquistò la tenuta e promosse agricoltura, frutticoltura e viticoltura. La sua eredità è parte dell’identità locale, ricordata anche dal titolo di mercato dell’arciduca Giovanni. L’antico complesso monastico ospita oggi musei dell’Universalmuseum Joanneum dedicati alla caccia e alla vita rurale. Colline e vigneti caratterizzano la Stiria occidentale. Dall’uva Blauer Wildbacher nasce lo Schilcher, un rosato distintivo legato alla tradizione regionale."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Stainz – barok kasteel, aartshertog Johann en wijnland van Stiermarken | Europe Explorer",
    "description": "Ontdek Stainz: het voormalige augustijnenklooster met barok kasteel, de erfenis van aartshertog Johann en de Schilcherwijn.",
    "kicker": "Een kasteel boven het historische marktstadje",
    "lead": "Stainz ligt aan de voet van een voormalig augustijnenklooster. Het barokke kasteel kijkt uit over het marktplein en de wijngaarden van West-Stiermarken.",
    "support": "Ontdek Schloss Stainz, het historische marktplein en de wijngaarden van West-Stiermarken op de kaart van Europe Explorer.",
    "cta": "Ontdek Stainz op de kaart",
    "storyTitle": "Van kloostermarkt tot de erfenis van aartshertog Johann",
    "factLabel": "Wist je dat?",
    "fact": "Aartshertog Johann kocht Schloss Stainz in 1840 en maakte het landgoed tot een centrum voor landbouwvernieuwing.",
    "imageAlt": "Het barokke Schloss Stainz, het voormalige kloostercomplex en de kerktorens.",
    "story": "Stainz wordt in 1177 voor het eerst vermeld als ‘Stawiz’. De geschiedenis is nauw verbonden met het augustijner klooster dat Leuthold von Wildon er in 1229 stichtte. De kanunniken bestuurden het gebied; bij de beek Stainzbach groeide een markt. In 1785 hief keizer Jozef II het klooster op. In 1840 verwierf aartshertog Johann het landgoed en stimuleerde hij landbouw, fruitteelt en wijnbouw. Zijn nalatenschap vormt de identiteit van Stainz, ook bekend als de Erzherzog-Johann-Markt. Het voormalige kloostercomplex is nu een museumlocatie van het Universalmuseum Joanneum, met tentoonstellingen over jacht en landbouw. Heuvels en wijngaarden bepalen het landschap van West-Stiermarken. Van de druif Blauer Wildbacher wordt Schilcher gemaakt, een karakteristieke rosé met regionale traditie."
  }
}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'AT',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const breadcrumb='<nav aria-label="Breadcrumb" class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+escapeHtml(t.country)+'</a><span aria-hidden="true">›</span><a href="/'+lang+REGION_PATH+'">'+escapeHtml(t.region)+'</a><span aria-hidden="true">›</span><span aria-current="page">Stainz</span></nav>'
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Stainz',containedInPlace:{'@type':'AdministrativeArea',name:t.region},description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:46.894006,longitude:15.263567}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Stainz',item:canonical}]}]
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Stainz</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${discovery}</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang==='cs'?'Zpět na Europe Explorer':lang==='de'?'Zurück zu Europe Explorer':lang==='en'?'Back to Europe Explorer':lang==='es'?'Volver a Europe Explorer':lang==='fr'?'Retour à Europe Explorer':lang==='it'?'Torna a Europe Explorer':'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
