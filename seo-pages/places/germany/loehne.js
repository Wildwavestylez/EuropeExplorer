import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE="https://europe-explorer.org"
const SLUG="/places/germany/loehne"
const DESTINATION_ID="de-loehne"
const CENTER={"lat":"52.1930","lon":"8.7040","zoom":"15"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/L%C3%B6hne_-_Werre.jpg","filePage":"https://commons.wikimedia.org/wiki/File:L%C3%B6hne_-_Werre.jpg","author":"Ath","license":"CC0 1.0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/"}
const REGION_PATH="/places/germany/nordrhein-westfalen"
const COUNTRY_PATH="/places/germany"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Německo",
    "region": "Severní Porýní-Vestfálsko",
    "title": "Löhne – město Werre, mlýnů a nábytkářské tradice | Europe Explorer",
    "description": "Objevte Löhne: řeku Werre, Aqua Magica, historické vodní mlýny, muzeum místních dějin i město, které proslavila kuchyňská nábytkářská výroba.",
    "kicker": "Město na Werre, kde se průmysl potkává s klidnou krajinou",
    "lead": "Löhne spojuje příběh železničního uzlu a nábytkářského průmyslu s říčními stezkami, starými vodními mlýny a parkem Aqua Magica. Je to mladé město s hlubšími kořeny v krajině východního Vestfálska.",
    "support": "Řeku Werre, kulturní místa i zelené okolí Löhne můžete objevovat na mapě Europe Exploreru.",
    "cta": "Prozkoumat Löhne na mapě",
    "storyTitle": "Mladé město s příběhy řeky, železnice a řemesel",
    "factLabel": "Věděli jste?",
    "fact": "Dnešní město Löhne vzniklo v roce 1969, ale jeho muzeum vypráví historii osídlení, železničního uzlu i místního průmyslu.",
    "imageAlt": "Řeka Werre v Löhne v zelené říční krajině",
    "story": "Löhne je mladé město, které získalo dnešní podobu v roce 1969, přesto jeho příběh sahá hluboko do minulosti. Krajinu kolem Werre po staletí utvářely zemědělské usedlosti, mlýny a malé obce, jejichž dědictví dnes připomínají hrázděné stavby i muzejní expozice. Zásadní proměnu přinesla železnice: Löhne se stalo důležitým železničním uzlem a nádražní čtvrť vyrostla v živé městské centrum. V novější době získalo město mezinárodní pověst díky kuchyňskému nábytku a výrobě, která je dodnes součástí jeho identity. Muzeum města Löhne propojuje archeologické nálezy, venkovský život, železnici i průmyslovou historii do příběhu místních lidí. K odpočinku zve řeka Werre s cestami pro pěší a cyklisty, park Aqua Magica a historické vodní mlýny Rürupsmühle a Kemena. Löhne tak nabízí zajímavý kontrast: místo bez jediného monumentálního starého centra, jehož charakter tvoří řemeslné dědictví, pohyb a zelená říční krajina.",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Nordrhein-Westfalen",
    "title": "Löhne – Werrestadt, Mühlen und Küchenmöbeltradition | Europe Explorer",
    "description": "Entdecken Sie Löhne: die Werre, den Park Aqua Magica, historische Wassermühlen, das Stadtmuseum und die Stadt, die für Küchenmöbel bekannt ist.",
    "kicker": "Eine Stadt an der Werre zwischen Industrie und grüner Landschaft",
    "lead": "Löhne verbindet die Geschichte eines Eisenbahnknotenpunkts und der Möbelindustrie mit Flusswegen, alten Wassermühlen und dem Park Aqua Magica. Eine junge Stadt mit tiefen Wurzeln in Ostwestfalen.",
    "support": "Die Werre, kulturelle Orte und grüne Landschaften rund um Löhne entdecken Sie auf der Europe-Explorer-Karte.",
    "cta": "Löhne auf der Karte entdecken",
    "storyTitle": "Eine junge Stadt mit Geschichten von Fluss, Bahn und Handwerk",
    "factLabel": "Schon gewusst?",
    "fact": "Die heutige Stadt Löhne wurde 1969 gegründet; ihr Museum erzählt aber von früher Besiedlung, Eisenbahn und regionaler Industrie.",
    "imageAlt": "Die Werre in Löhne in einer grünen Flusslandschaft",
    "story": "Löhne erhielt seine heutige Stadtgestalt erst 1969, doch die Geschichte des Gebiets reicht weit zurück. Die Landschaft an der Werre wurde über Jahrhunderte von Bauernhöfen, Mühlen und kleinen Ortschaften geprägt. Fachwerkbauten und Museumsräume bewahren Spuren dieses ländlichen Erbes. Einen entscheidenden Wandel brachte die Eisenbahn: Löhne entwickelte sich zu einem wichtigen Bahnknoten, und rund um den Bahnhof entstand ein lebendiges Zentrum. In jüngerer Zeit wurde die Stadt auch international durch Küchenmöbel und deren Herstellung bekannt – ein Wirtschaftszweig, der bis heute ihre Identität mitprägt. Das Museum der Stadt Löhne verbindet archäologische Funde, bäuerliches Leben, Eisenbahngeschichte und Industrie zu einer Erzählung über die Menschen vor Ort. Erholung bieten die Werre mit Spazier- und Radwegen, der Landschafts- und Kulturpark Aqua Magica sowie historische Wassermühlen wie Rürupsmühle und Kemena. Löhne besitzt kein einzelnes monumentales Altstadtzentrum; seinen Charakter formen vielmehr Handwerkstradition, Bewegung und die grüne Flusslandschaft.",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_GB",
    "country": "Germany",
    "region": "North Rhine-Westphalia",
    "title": "Löhne – the Werre, historic mills and kitchen-furniture heritage | Europe Explorer",
    "description": "Discover Löhne: the Werre river, Aqua Magica park, historic watermills, the town museum and a place known internationally for kitchen furniture.",
    "kicker": "A Werre-side town where industry meets a green landscape",
    "lead": "Löhne brings together the story of a railway hub and furniture manufacturing with riverside paths, historic watermills and Aqua Magica park—a young town with deep roots in East Westphalia.",
    "support": "Explore the Werre, cultural landmarks and green surroundings of Löhne on the Europe Explorer map.",
    "cta": "Explore Löhne on the map",
    "storyTitle": "A young town shaped by river, railway and craft",
    "factLabel": "Did you know?",
    "fact": "The present-day town of Löhne was founded in 1969, while its museum traces settlement, railway history and local industry much further back.",
    "imageAlt": "The Werre river flowing through Löhne amid green river scenery",
    "story": "Löhne took its present municipal form in 1969, but the story of its landscape reaches much further back. For centuries, farms, mills and small settlements shaped the Werre valley; timber-framed buildings and museum displays still preserve traces of this rural heritage. The railway brought a decisive change: Löhne grew into an important rail junction, and the district around its station developed into a lively town centre. In more recent times, the city gained international recognition for kitchen furniture and manufacturing, an industry that remains part of its identity. The Museum of the City of Löhne connects archaeological finds, country life, railway history and industry into a story about local people and their changing work. For a slower pace, the Werre offers walking and cycling routes, while Aqua Magica landscape and culture park and historic watermills such as Rürupsmühle and Kemena bring nature and heritage together. Löhne has no single monumental old-town centre; its character instead comes from craftsmanship, movement and the green river landscape.",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "country": "Alemania",
    "region": "Renania del Norte-Westfalia",
    "title": "Löhne – el río Werre, molinos históricos y tradición del mueble de cocina | Europe Explorer",
    "description": "Descubre Löhne: el río Werre, el parque Aqua Magica, antiguos molinos de agua, el museo local y una ciudad conocida por sus muebles de cocina.",
    "kicker": "Una ciudad junto al Werre donde industria y naturaleza se encuentran",
    "lead": "Löhne combina la historia de un nudo ferroviario y la industria del mueble con paseos junto al río, antiguos molinos y el parque Aqua Magica. Una ciudad joven con profundas raíces en Westfalia oriental.",
    "support": "Explora el Werre, los lugares culturales y el entorno verde de Löhne en el mapa de Europe Explorer.",
    "cta": "Explorar Löhne en el mapa",
    "storyTitle": "Una ciudad joven marcada por el río, el ferrocarril y los oficios",
    "factLabel": "¿Sabías que…?",
    "fact": "La ciudad actual de Löhne se fundó en 1969, aunque su museo recorre una historia mucho más antigua de asentamientos, ferrocarril e industria.",
    "imageAlt": "El río Werre en Löhne rodeado de un paisaje fluvial verde",
    "story": "Löhne adquirió su forma municipal actual en 1969, pero la historia de su territorio es mucho más antigua. Durante siglos, granjas, molinos y pequeñas localidades modelaron el valle del Werre; las casas con entramado de madera y las salas del museo conservan huellas de ese pasado rural. El ferrocarril provocó un cambio decisivo: Löhne se convirtió en un importante nudo ferroviario y el entorno de la estación creció hasta formar un centro urbano animado. Más recientemente, la ciudad alcanzó reconocimiento internacional por la fabricación de muebles de cocina, una actividad que sigue definiendo parte de su identidad. El Museo de la Ciudad de Löhne reúne hallazgos arqueológicos, vida campesina, historia ferroviaria e industria en un relato sobre sus habitantes y sus trabajos cambiantes. Para disfrutar de un ritmo más tranquilo, el Werre ofrece rutas a pie y en bicicleta; el parque paisajístico y cultural Aqua Magica y molinos históricos como Rürupsmühle y Kemena combinan naturaleza y patrimonio. Löhne no tiene un único casco antiguo monumental: su carácter nace del trabajo artesanal, el movimiento y el paisaje verde del río.",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "country": "Allemagne",
    "region": "Rhénanie-du-Nord-Westphalie",
    "title": "Löhne – la Werre, les moulins historiques et la tradition du meuble de cuisine | Europe Explorer",
    "description": "Découvrez Löhne : la rivière Werre, le parc Aqua Magica, des moulins à eau historiques, le musée municipal et une ville réputée pour ses meubles de cuisine.",
    "kicker": "Une ville sur la Werre entre industrie et paysage verdoyant",
    "lead": "Löhne associe l’histoire d’un nœud ferroviaire et de l’industrie du meuble à des chemins au bord de l’eau, d’anciens moulins et au parc Aqua Magica. Une ville récente aux racines profondes en Westphalie orientale.",
    "support": "Explorez la Werre, les lieux culturels et les espaces verts de Löhne sur la carte Europe Explorer.",
    "cta": "Explorer Löhne sur la carte",
    "storyTitle": "Une ville récente façonnée par la rivière, le rail et les métiers",
    "factLabel": "Le saviez-vous ?",
    "fact": "La ville actuelle de Löhne a été créée en 1969, mais son musée retrace une histoire bien plus ancienne de peuplement, de chemin de fer et d’industrie.",
    "imageAlt": "La rivière Werre à Löhne dans un paysage verdoyant",
    "story": "Löhne a pris sa forme municipale actuelle en 1969, mais l’histoire de son territoire remonte bien plus loin. Pendant des siècles, fermes, moulins et petits villages ont façonné la vallée de la Werre ; maisons à colombages et salles du musée en gardent les traces. Le chemin de fer a marqué un tournant décisif : Löhne est devenu un important nœud ferroviaire et le quartier de la gare s’est transformé en centre animé. Plus récemment, la ville s’est fait connaître à l’international pour la fabrication de meubles de cuisine, une activité qui participe encore à son identité. Le musée municipal relie découvertes archéologiques, vie rurale, histoire ferroviaire et industrie dans un récit consacré aux habitants et à leurs métiers. Pour ralentir, les rives de la Werre proposent des itinéraires de promenade et de vélo ; le parc paysager et culturel Aqua Magica ainsi que les moulins historiques de Rürupsmühle et Kemena réunissent nature et patrimoine. Löhne ne possède pas un unique centre ancien monumental : son caractère vient plutôt de l’artisanat, du mouvement et du paysage fluvial verdoyant.",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "country": "Germania",
    "region": "Renania Settentrionale-Vestfalia",
    "title": "Löhne – il fiume Werre, i mulini storici e la tradizione dei mobili da cucina | Europe Explorer",
    "description": "Scopri Löhne: il fiume Werre, il parco Aqua Magica, antichi mulini ad acqua, il museo cittadino e una località nota per i mobili da cucina.",
    "kicker": "Una città sulla Werre tra industria e paesaggio verde",
    "lead": "Löhne unisce la storia di un nodo ferroviario e dell’industria del mobile a sentieri lungo il fiume, antichi mulini e al parco Aqua Magica. Una città giovane con radici profonde nella Vestfalia orientale.",
    "support": "Esplora la Werre, i luoghi culturali e il verde intorno a Löhne sulla mappa Europe Explorer.",
    "cta": "Esplora Löhne sulla mappa",
    "storyTitle": "Una città giovane plasmata da fiume, ferrovia e mestieri",
    "factLabel": "Lo sapevi?",
    "fact": "L’attuale città di Löhne è stata fondata nel 1969, ma il suo museo racconta una storia più antica di insediamenti, ferrovia e industria.",
    "imageAlt": "Il fiume Werre a Löhne immerso in un paesaggio verde",
    "story": "Löhne ha assunto la sua forma municipale attuale nel 1969, ma la storia del territorio è molto più antica. Per secoli fattorie, mulini e piccoli insediamenti hanno modellato la valle della Werre; edifici a graticcio e sale del museo conservano tracce di questo passato rurale. La ferrovia ha portato una svolta decisiva: Löhne è diventata un importante nodo ferroviario e il quartiere della stazione si è trasformato in un centro vivace. Più recentemente, la città ha ottenuto fama internazionale per la produzione di mobili da cucina, un settore che continua a definirne l’identità. Il museo cittadino collega reperti archeologici, vita rurale, storia ferroviaria e industria in un racconto dedicato alla popolazione e ai suoi lavori. Per rilassarsi, la Werre offre percorsi a piedi e in bicicletta; il parco paesaggistico e culturale Aqua Magica e i mulini storici Rürupsmühle e Kemena uniscono natura e patrimonio. Löhne non ha un unico centro storico monumentale: il suo carattere nasce dall’artigianato, dal movimento e dal verde paesaggio fluviale.",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Duitsland",
    "region": "Noordrijn-Westfalen",
    "title": "Löhne – de Werre, historische molens en de keukenmeubeltraditie | Europe Explorer",
    "description": "Ontdek Löhne: de rivier Werre, park Aqua Magica, historische watermolens, het stadsmuseum en een stad die bekendstaat om keukenmeubels.",
    "kicker": "Een stad aan de Werre waar industrie en groen landschap samenkomen",
    "lead": "Löhne verbindt de geschiedenis van een spoorwegknooppunt en meubelindustrie met rivierpaden, oude watermolens en park Aqua Magica. Een jonge stad met diepe wortels in Oost-Westfalen.",
    "support": "Ontdek de Werre, culturele plekken en het groene landschap rond Löhne op de Europe Explorer-kaart.",
    "cta": "Ontdek Löhne op de kaart",
    "storyTitle": "Een jonge stad gevormd door rivier, spoor en ambacht",
    "factLabel": "Wist je dat?",
    "fact": "De huidige stad Löhne werd in 1969 gesticht, maar het stadsmuseum vertelt over veel oudere bewoning, spoorweggeschiedenis en industrie.",
    "imageAlt": "De rivier Werre bij Löhne in een groene rivieromgeving",
    "story": "Löhne kreeg zijn huidige gemeentelijke vorm pas in 1969, maar de geschiedenis van het gebied gaat veel verder terug. Eeuwenlang bepaalden boerderijen, molens en kleine dorpen het landschap langs de Werre; vakwerkhuizen en museumzalen bewaren nog sporen van dit landelijke verleden. De spoorweg bracht een grote verandering: Löhne groeide uit tot een belangrijk spoorwegknooppunt en de omgeving van het station werd een levendig centrum. In recentere tijden kreeg de stad internationale bekendheid door de productie van keukenmeubels, een bedrijfstak die nog altijd deel uitmaakt van haar identiteit. Het stadsmuseum verbindt archeologische vondsten, plattelandsleven, spoorweggeschiedenis en industrie tot een verhaal over de inwoners en hun werk. Voor ontspanning bieden de Werre wandel- en fietsroutes; landschaps- en cultuurpark Aqua Magica en historische watermolens zoals Rürupsmühle en Kemena brengen natuur en erfgoed samen. Löhne heeft geen enkel monumentaal oud stadscentrum: het karakter komt juist voort uit vakmanschap, beweging en het groene rivierlandschap.",
    "back": "Terug naar Duitsland"
  }
};
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Löhne','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'North Rhine-Westphalia, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Löhne','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Löhne</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace}.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.foot{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${esc(t.kicker)}</p><h1>Löhne</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.imageAlt)}" width="1280" height="960" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Wikimedia Commons · Wittekind · CC BY-SA 3.0 · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Original file and licence</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html;charset=UTF-8','cache-control':'public,max-age=300,s-maxage=3600'}})}
