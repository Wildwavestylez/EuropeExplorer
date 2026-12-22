import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/weissenburg-in-bayern'
const DESTINATION_ID='de-weissenburg-in-bayern'
const CENTER={lat:'49.0311',lon:'10.9714',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Altes_Rathaus_Weissenburg_545_vd.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Weißenburg in Bayern_Rathaus_Stadtkirche_3425.jpg',author:'Pedelecs',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'}
const COUNTRY_PATH='/places/germany'
const REGION_PATH='/places/germany/mittelfranken'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Střední Franky",
    "country": "Německo",
    "title": "Weißenburg in Bayern – římské Biriciana a středověké hradby | Europe Explorer",
    "description": "Objevte Weißenburg in Bayern: římskou pevnost Biriciana, římské lázně, poklad z RömerMusea i historické hradby s 38 věžemi.",
    "kicker": "Střední Franky · římské dědictví a svobodné říšské město",
    "lead": "Weißenburg v sobě spojuje římské pohraniční dějiny s atmosférou zachovalého středověkého města. Staré hradby, Ellinger Tor a gotická radnice vyprávějí příběh svobodné říšské obce.",
    "support": "Prozkoumejte římské Biriciana, historické centrum i městské hradby na mapě Europe Exploreru.",
    "cta": "Objevit Weißenburg na mapě",
    "storyTitle": "Od římského Limesu ke svobodnému říšskému městu",
    "story": "Weißenburg spojuje dvě historické vrstvy, které se v jeho ulicích potkávají téměř bez přechodu. Římské Biriciana leželo u hranice říše a jeho rekonstruovaná severní brána připomíná vojenský svět na Limesu. Nedaleko se zachovaly římské lázně a RömerMuseum vystavuje poklad objevený roku 1979: bronzové sošky božstev, votivní předměty a další cennosti ukryté v neklidném 3. století. Středověké město se později stalo svobodným říšským městem, doloženým nejpozději roku 1296. Staré jádro obepíná téměř zachované opevnění s 38 věžemi a Ellinger Tor, jedinou dochovanou městskou branou. Na tržišti stojí gotická radnice z let 1470–1480. Weißenburg tak není jen muzeem antiky: hradby, hrázděné domy a náměstí vyprávějí příběh města, které po staletí střežilo vlastní svobodu.",
    "factLabel": "Věděli jste?",
    "fact": "Weißenburg si dodnes uchoval 38 věží městského opevnění a Ellinger Tor, jedinou dochovanou historickou městskou bránu.",
    "alt": "Historická radnice Weißenburgu na Marktplatz",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Mittelfranken",
    "country": "Deutschland",
    "title": "Weißenburg in Bayern – Römerlager Biriciana und mittelalterliche Stadtmauer | Europe Explorer",
    "description": "Entdecke Weißenburg in Bayern: Biriciana, römische Thermen, den Schatz im RömerMuseum und die historische Stadtbefestigung mit 38 Türmen.",
    "kicker": "Mittelfranken · römisches Erbe und Freie Reichsstadt",
    "lead": "Weißenburg verbindet römische Grenzgeschichte mit dem Charakter einer gut erhaltenen mittelalterlichen Stadt. Stadtmauer, Ellinger Tor und gotisches Rathaus erzählen vom Erbe der Freien Reichsstadt.",
    "support": "Entdecke Biriciana, die Altstadt und die Stadtmauer auf der Europe-Explorer-Karte.",
    "cta": "Weißenburg auf der Karte entdecken",
    "storyTitle": "Vom römischen Limes zur Freien Reichsstadt",
    "story": "Weißenburg verbindet zwei historische Welten. Das römische Biriciana war ein Kastell am Limes; sein rekonstruiertes Nordtor erinnert an das Militärleben an der Reichsgrenze. In der Nähe liegen die römischen Thermen, während das RömerMuseum den 1979 entdeckten Schatz zeigt: Bronzen von Gottheiten, Votivgaben und Funde, die im 3. Jahrhundert verborgen wurden. Später wurde Weißenburg zur Freien Reichsstadt, ist spätestens 1296 belegt. Die Altstadt prägt eine weitgehend erhaltene Befestigung mit 38 Türmen und dem Ellinger Tor, dem einzigen erhaltenen Stadttor. Am Marktplatz steht das gotische Alte Rathaus von 1470 bis 1480. Weißenburg ist mehr als ein Ort römischer Archäologie: Mauern, Fachwerk und Plätze erzählen von einer Stadt, die ihre Eigenständigkeit bewahrte.",
    "factLabel": "Schon gewusst?",
    "fact": "Weißenburg bewahrt bis heute 38 Türme der Stadtbefestigung und das Ellinger Tor als einzig erhaltenes historisches Stadttor.",
    "alt": "Historisches Rathaus von Weißenburg am Marktplatz",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_US",
    "region": "Middle Franconia",
    "country": "Germany",
    "title": "Weißenburg in Bavaria – Roman Biriciana and medieval city walls | Europe Explorer",
    "description": "Discover Weißenburg in Bavaria: Roman Biriciana, ancient baths, the RömerMuseum treasure and historic fortifications with 38 towers.",
    "kicker": "Middle Franconia · Roman heritage and a Free Imperial City",
    "lead": "Weißenburg pairs Roman frontier history with the atmosphere of a remarkably preserved medieval town. Its old walls, Ellinger Gate and Gothic town hall recall its past as a Free Imperial City.",
    "support": "Explore Biriciana, the historic centre and the city walls on the Europe Explorer map.",
    "cta": "Explore Weißenburg on the map",
    "storyTitle": "From the Roman Limes to a Free Imperial City",
    "story": "Weißenburg brings two historical worlds together. Roman Biriciana was a fort near the empire’s frontier; its reconstructed north gate evokes military life along the Limes. Nearby are Roman baths, while the central RömerMuseum displays the treasure discovered in 1979: bronze deities, votive objects and finds hidden in the third century. Later, Weißenburg became a Free Imperial City, documented by 1296. Its old town is framed by largely preserved fortifications with 38 towers and the Ellinger Gate, the only surviving city gate. The Gothic Old Town Hall, built between 1470 and 1480, anchors the market square. Its walls, half-timbered houses and lanes tell of a town that guarded its civic independence for centuries.",
    "factLabel": "Did you know?",
    "fact": "Weißenburg still preserves 38 towers from its historic fortifications and the Ellinger Gate, its only surviving old city gate.",
    "alt": "Historic Weißenburg town hall on the market square",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Franconia Media",
    "country": "Alemania",
    "title": "Weißenburg in Bayern – Biriciana romana y murallas medievales | Europe Explorer",
    "description": "Descubre Weißenburg: el fuerte romano Biriciana, las termas, el tesoro del RömerMuseum y las fortificaciones históricas con 38 torres.",
    "kicker": "Franconia Media · legado romano y ciudad imperial libre",
    "lead": "Weißenburg combina la historia de la frontera romana con el ambiente de una ciudad medieval bien conservada. Sus murallas, la puerta de Ellingen y el ayuntamiento gótico evocan su pasado como ciudad imperial libre.",
    "support": "Explora Biriciana, el casco histórico y las murallas en el mapa de Europe Explorer.",
    "cta": "Explorar Weißenburg en el mapa",
    "storyTitle": "Del limes romano a la ciudad imperial libre",
    "story": "Weißenburg reúne dos mundos históricos en su casco urbano. La Biriciana romana fue un fuerte junto a la frontera imperial; su puerta norte reconstruida evoca la vida militar en el limes. Cerca se conservan las termas romanas y el RömerMuseum expone el tesoro descubierto en 1979: figuras de bronce de divinidades, ofrendas votivas y objetos ocultados en el siglo III. Más tarde, Weißenburg se convirtió en ciudad imperial libre, documentada en 1296. El casco antiguo conserva buena parte de sus fortificaciones, con 38 torres y la puerta de Ellingen, la única puerta urbana superviviente. En la plaza del mercado se alza el antiguo ayuntamiento gótico, construido entre 1470 y 1480. Murallas, casas entramadas y callejuelas cuentan cómo defendió su autonomía.",
    "factLabel": "¿Sabías que…?",
    "fact": "Weißenburg conserva 38 torres de sus fortificaciones y la puerta de Ellingen, la única antigua puerta urbana que sigue en pie.",
    "alt": "Ayuntamiento histórico de Weißenburg en la plaza del mercado",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Franconie moyenne",
    "country": "Allemagne",
    "title": "Weißenburg in Bayern – Biriciana romaine et remparts médiévaux | Europe Explorer",
    "description": "Découvrez Weißenburg : le fort romain de Biriciana, les thermes, le trésor du RömerMuseum et les fortifications avec 38 tours.",
    "kicker": "Franconie moyenne · héritage romain et ville libre d’Empire",
    "lead": "Weißenburg associe l’histoire de la frontière romaine à l’atmosphère d’une ville médiévale bien préservée. Ses remparts, la porte d’Ellingen et l’hôtel de ville gothique rappellent son passé de ville libre d’Empire.",
    "support": "Explorez Biriciana, le centre historique et les remparts sur la carte Europe Explorer.",
    "cta": "Découvrir Weißenburg sur la carte",
    "storyTitle": "Du limes romain à la ville libre d’Empire",
    "story": "Weißenburg réunit deux mondes historiques dans son centre ancien. La Biriciana romaine était un fort près de la frontière impériale ; sa porte nord reconstruite évoque la vie militaire le long du limes. Les thermes romains se trouvent à proximité et le RömerMuseum présente le trésor découvert en 1979 : bronzes de divinités, offrandes votives et objets cachés au IIIe siècle. Plus tard, Weißenburg devint une ville libre d’Empire, statut attesté en 1296. La vieille ville conserve une grande partie de ses fortifications, avec 38 tours et la porte d’Ellingen, seule porte urbaine subsistante. Sur la place du marché se dresse l’ancien hôtel de ville gothique, construit entre 1470 et 1480. Remparts, maisons à colombages et ruelles racontent sa longue quête d’autonomie.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Weißenburg conserve 38 tours de ses fortifications et la porte d’Ellingen, seule ancienne porte de ville encore debout.",
    "alt": "Hôtel de ville historique de Weißenburg sur la place du marché",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Franconia Centrale",
    "country": "Germania",
    "title": "Weißenburg in Bayern – Biriciana romana e mura medievali | Europe Explorer",
    "description": "Scopri Weißenburg: il forte romano Biriciana, le terme, il tesoro del RömerMuseum e le fortificazioni storiche con 38 torri.",
    "kicker": "Franconia Centrale · eredità romana e città imperiale libera",
    "lead": "Weißenburg unisce la storia della frontiera romana all’atmosfera di una città medievale ben conservata. Le mura, la porta di Ellingen e il municipio gotico ricordano il passato di città imperiale libera.",
    "support": "Esplora Biriciana, il centro storico e le mura sulla mappa Europe Explorer.",
    "cta": "Scopri Weißenburg sulla mappa",
    "storyTitle": "Dal limes romano alla città imperiale libera",
    "story": "Weißenburg riunisce due mondi storici in un centro antico raccolto. La Biriciana romana era un forte vicino al confine imperiale; la porta settentrionale ricostruita richiama la vita militare lungo il limes. Nelle vicinanze si trovano le terme romane e il RömerMuseum espone il tesoro scoperto nel 1979: bronzi di divinità, offerte votive e preziosi nascosti durante le turbolenze del III secolo. In seguito Weißenburg divenne una Libera Città Imperiale, documentata al più tardi nel 1296. Il centro storico conserva gran parte delle fortificazioni, con 38 torri e la porta di Ellingen, l’unica rimasta. Sulla piazza del mercato sorge il vecchio municipio gotico, costruito tra il 1470 e il 1480. Mura, case a graticcio e vicoli raccontano una città che per secoli difese la propria autonomia.",
    "factLabel": "Lo sapevi?",
    "fact": "Weißenburg conserva ancora 38 torri delle fortificazioni e la porta di Ellingen, l’unica antica porta cittadina rimasta.",
    "alt": "Municipio storico di Weißenburg sulla piazza del mercato",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Midden-Franken",
    "country": "Duitsland",
    "title": "Weißenburg in Bayern – Romeins Biriciana en middeleeuwse stadsmuren | Europe Explorer",
    "description": "Ontdek Weißenburg: het Romeinse fort Biriciana, de baden, de schat in het RömerMuseum en historische vestingwerken met 38 torens.",
    "kicker": "Midden-Franken · Romeins erfgoed en Vrije Rijksstad",
    "lead": "Weißenburg combineert Romeinse grensgeschiedenis met de sfeer van een goed bewaard middeleeuws stadje. De stadsmuren, Ellinger Tor en het gotische raadhuis herinneren aan het verleden als Vrije Rijksstad.",
    "support": "Verken Biriciana, de historische binnenstad en de stadsmuren op de Europe Explorer-kaart.",
    "cta": "Ontdek Weißenburg op de kaart",
    "storyTitle": "Van de Romeinse Limes naar een Vrije Rijksstad",
    "story": "Weißenburg brengt twee historische werelden samen in de oude stad. Het Romeinse Biriciana was een fort bij de rijksgrens; de gereconstrueerde noordpoort herinnert aan het militaire leven langs de Limes. Vlakbij liggen de Romeinse baden en het RömerMuseum toont de schat die in 1979 werd ontdekt: bronzen godenbeelden, votiefgeschenken en kostbaarheden die in de derde eeuw werden verborgen. Later werd Weißenburg een Vrije Rijksstad, in 1296 vermeld. De oude stad heeft grotendeels bewaarde verdedigingswerken met 38 torens en de Ellinger Tor, de enige overgebleven stadspoort. Aan het marktplein staat het gotische oude raadhuis uit 1470–1480. Muren, vakwerkhuizen en steegjes vertellen hoe de stad haar zelfstandigheid verdedigde.",
    "factLabel": "Wist je dat?",
    "fact": "Weißenburg bewaart nog 38 torens van de oude vestingwerken en de Ellinger Tor, de enige historische stadspoort die overbleef.",
    "alt": "Historisch raadhuis van Weißenburg aan het marktplein",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequest({request}) {
 const url=new URL(request.url),lang=url.pathname.split('/')[1]
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404})
 const t=T[lang],canonical=SITE+'/'+lang+SLUG
 const alts=SUPPORTED.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'
 const languages=SUPPORTED.map(c=>'<a href="/'+c+SLUG+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('')
 const ld=[{'@context':'https://schema.org','@type':'City',name:'Weißenburg in Bayern',description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:CENTER.lat,longitude:CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Weißenburg in Bayern',item:canonical}]}]
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}">${alts}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script><style>
:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#101c2b;color:#e9edf0;font:16px/1.6 system-ui,sans-serif}.shell{max-width:1500px;margin:auto}.topbar{padding:20px 5%;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #293b4c}.brand{color:#f4f1e9;text-decoration:none;font-weight:800;letter-spacing:2px}.languages{display:flex;gap:8px;flex-wrap:wrap}.languages a{color:#9aabb7;text-decoration:none;font:11px monospace;padding:6px}.languages .active{color:#f2a65a}.hero{padding:44px 7%;background:linear-gradient(120deg,#142334,#20394d)}.crumb{color:#f2a65a;font:11px monospace;margin-bottom:20px}.crumb a{color:inherit}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:38px;align-items:center}.kicker{color:#9aabb7;font:11px monospace;text-transform:uppercase;letter-spacing:1px}.hero h1{font-size:clamp(42px,6vw,74px);line-height:1.05;margin:18px 0;color:#f4f1e9}.lead{font-size:20px;line-height:1.65}.map-support{color:#e3ad72;line-height:1.6}.cta{display:inline-block;margin-top:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:700;min-height:52px}.photo{display:block;width:100%;height:auto;max-height:none;object-fit:contain}.photo-credit{font-size:12px;color:#aab8c2;margin-top:8px}.photo-credit a{color:#e3ad72}.story{max-width:1000px;margin:auto;padding:55px 25px}.story h2{font-size:30px;color:#f4f1e9}.story p{line-height:1.9;color:#b9c6cf}.fact{margin-top:24px;padding:20px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f}.discovery{padding:35px 5%}.foot{padding:25px 5%;border-top:1px solid #293b4c;color:#81919d}.foot a{color:#c4d0d7}@media(max-width:800px){.hero{padding:32px 22px}.hero-grid{grid-template-columns:1fr;gap:22px}.cta{display:block;text-align:center}.story{padding:35px 22px}.topbar{flex-direction:column;gap:18px}.photo{width:100%}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languages}</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}${COUNTRY_PATH}">${esc(t.country)}</a> · <a href="/${lang}${REGION_PATH}">${esc(t.region)}</a> · <span aria-current="page">Weißenburg in Bayern</span></nav><div class="hero-grid"><div><div class="kicker">${esc(t.kicker)}</div><h1>Weißenburg in Bayern</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} ↗</a></div><div><img class="hero-photo photo" src="${PHOTO.src}" alt="${esc(t.alt)}" width="2448" height="1836" fetchpriority="high"><p class="photo-credit">© ${PHOTO.author} · <a href="${PHOTO.filePage}">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}">${PHOTO.license}</a></p></div></div></section><section class="story"><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></section><section class="discovery">${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${COUNTRY_PATH}">${esc(t.back)}</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}

export async function onRequestGet({params}) { return onRequest({request:new Request('https://europe-explorer.org/'+params.lang+SLUG)}) }
