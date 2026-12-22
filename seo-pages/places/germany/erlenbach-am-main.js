import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/erlenbach-am-main'
const DESTINATION_ID='de-erlenbach-am-main'
const CENTER={lat:'49.8004',lon:'9.1587',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Erlenbach_St_Peter_Paul.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Erlenbach_St_Peter_Paul.jpg","author":"E-W","license":"CC BY-SA 3.0 DE","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/de/legalcode"}
const COUNTRY_PATH='/places/germany'
const REGION_PATH='/places/germany/unterfranken'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom+'&lang='+lang}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Dolní Franky",
    "country": "Německo",
    "title": "Erlenbach am Main – vinařské terasy a výhled na Mohan | Europe Explorer",
    "description": "Poznejte Erlenbach am Main: vinařské svahy, kostel sv. Petra a Pavla, vyhlídkový pavilon na Hohbergu a stezky nad údolím Mohanu.",
    "kicker": "Dolní Franky · vinařské město na bavorské části Mohanu",
    "lead": "Erlenbach am Main spojuje život na řece s krajinou strmých vinic. Na okraji Churfrankenu se tu nad údolím Mohanu zvedají červené pískovcové terasy, odkud vedou cesty k výhledům i mezi vinohrady.",
    "support": "Prohlédněte si město, říční údolí a okolní vinařskou krajinu přímo v mapě Europe Exploreru.",
    "cta": "Objevit Erlenbach na mapě",
    "storyTitle": "Město mezi Mohanem a vinohrady",
    "factLabel": "Věděli jste?",
    "fact": "Erlenbach je největším městem okresu Erlenbach am Main a jeho vinice se na jihozápadně orientovaných svazích pěstují už po staletí.",
    "alt": "Erlenbach am Main s kostelem svatého Petra a Pavla a vinicemi nad řekou Mohan",
    "back": "Zpět na Německo",
    "story": "Erlenbach am Main leží v jednom z malebných úseků údolí Mohanu, kde se setkávají lesnaté oblasti Spessartu a Odenwaldu. Město je největší v okrese Erlenbach am Main a jeho identitu formuje řeka, železniční spojení i dlouhá tradice vinařství. Jihozápadně orientované strmé svahy nad řekou jsou po staletí osázené révou; červený pískovec a teplé mikroklima vytvářejí svébytnou krajinu vinic a teras. Erlenbach se označuje za vstupní bránu k těmto vinohradům. Z vyhlídkového pavilonu na Hohbergu se otevírá široký pohled na město, Mohan a okolní kopce, zatímco Fränkischer Rotwein Wanderweg vede z Erlenbachu přes vinice směrem ke Klingenbergu. Ve městě stojí za pozornost kostel sv. Petra a Pavla, jehož současná novogotická podoba vznikla v letech 1907–1908, a také kulturní život soustředěný kolem Frankenhalle a historické Albiezovy varhanní tradice. Erlenbach tak nabízí spíše klidný objev říčního regionu, vinařské krajiny a výhledových stezek než velké městské památky."
  },
  "de": {
    "locale": "de_DE",
    "region": "Unterfranken",
    "country": "Deutschland",
    "title": "Erlenbach am Main – Weinberge und Mainpanorama | Europe Explorer",
    "description": "Entdecke Erlenbach am Main mit Weinbergterrassen, der Kirche St. Peter und Paul, dem Aussichtspavillon am Hohberg und Wanderwegen über dem Maintal.",
    "kicker": "Unterfranken · Weinort am bayerischen Main",
    "lead": "Erlenbach am Main verbindet das Leben am Fluss mit steilen Weinlagen. Am Rand Churfrankens steigen rote Buntsandsteinterrassen über dem Maintal auf – mit Wanderwegen, Aussichtspunkten und Weinbergen.",
    "support": "Erkunde den Ort, das Flusstal und die umliegende Weinlandschaft direkt auf der Europe-Explorer-Karte.",
    "cta": "Erlenbach auf der Karte entdecken",
    "storyTitle": "Zwischen Main und Weinbergen",
    "factLabel": "Schon gewusst?",
    "fact": "Erlenbach ist die größte Stadt im Landkreis Erlenbach am Main; an den südwestlich ausgerichteten Hängen wird seit Jahrhunderten Wein angebaut.",
    "alt": "Erlenbach am Main mit der Kirche St. Peter und Paul und Weinbergen über dem Fluss",
    "back": "Zurück nach Deutschland",
    "story": "Erlenbach am Main liegt an einem besonders reizvollen Abschnitt des Maintals, dort wo sich die bewaldeten Regionen Spessart und Odenwald begegnen. Als größte Stadt im Landkreis Erlenbach am Main wird der Ort von Fluss, Bahnanschluss und einer langen Weinbautradition geprägt. Die steilen, nach Südwesten ausgerichteten Hänge über dem Main tragen seit Jahrhunderten Reben; roter Buntsandstein und ein warmes Mikroklima formen eine charakteristische Landschaft aus Weinbergen und Terrassen. Erlenbach gilt als Tor zu diesen Weinlagen. Vom Aussichtspavillon am Hohberg reicht der Blick weit über den Ort, den Main und die umliegenden Höhen, während der Fränkische Rotwein Wanderweg von Erlenbach durch die Weinberge in Richtung Klingenberg führt. Im Ort fällt die Kirche St. Peter und Paul auf, deren heutige neugotische Gestalt 1907–1908 entstand. Auch das Kulturleben mit Veranstaltungen in der Frankenhalle und der Orgeltradition des Albiez-Instruments gehört zum lokalen Profil. Erlenbach bietet damit eher eine ruhige Entdeckung von Flussregion, Weinlandschaft und aussichtsreichen Wegen als eine große Ansammlung urbaner Monumente."
  },
  "en": {
    "locale": "en_US",
    "region": "Lower Franconia",
    "country": "Germany",
    "title": "Erlenbach am Main – vineyard terraces and Main Valley views | Europe Explorer",
    "description": "Discover Erlenbach am Main, its steep vineyards, St Peter and Paul Church, the Hohberg viewpoint pavilion and trails above the Main Valley.",
    "kicker": "Lower Franconia · wine town on the Bavarian Main",
    "lead": "Erlenbach am Main combines riverside life with steep vineyard slopes. On the edge of Churfranken, red sandstone terraces rise above the Main Valley, crossed by walking routes and scenic viewpoints.",
    "support": "Explore the town, river valley and surrounding wine landscape directly on the Europe Explorer map.",
    "cta": "Explore Erlenbach on the map",
    "storyTitle": "Between the Main and the vineyards",
    "factLabel": "Did you know?",
    "fact": "Erlenbach is the largest town in Erlenbach am Main district, and its southwest-facing slopes have been cultivated with vines for centuries.",
    "alt": "Erlenbach am Main with St Peter and Paul Church and vineyards above the river",
    "back": "Back to Germany",
    "story": "Erlenbach am Main sits along a particularly scenic stretch of the Main Valley, where the wooded Spessart and Odenwald regions meet. As the largest town in Erlenbach am Main district, it is shaped by the river, rail connections and a long wine-growing tradition. Steep southwest-facing slopes above the Main have carried vines for centuries; red sandstone and a warm microclimate create a distinctive landscape of vineyards and terraces. Erlenbach is often described as the gateway to these wine slopes. From the Hohberg viewpoint pavilion, broad views open across the town, the Main and the surrounding hills, while the Franconian Red Wine Hiking Trail runs from Erlenbach through the vineyards towards Klingenberg. In town, St Peter and Paul Church stands out; its present neo-Gothic form dates from 1907–1908. Cultural life around the Frankenhalle and the local tradition of the Albiez organ also contribute to the town’s character. Erlenbach is therefore an inviting place for a quieter exploration of river scenery, wine country and panoramic walking paths rather than a concentration of major urban monuments."
  },
  "es": {
    "locale": "es_ES",
    "region": "Baja Franconia",
    "country": "Alemania",
    "title": "Erlenbach am Main – terrazas de viñedos y vistas del valle del Main | Europe Explorer",
    "description": "Descubre Erlenbach am Main, sus viñedos en pendiente, la iglesia de San Pedro y San Pablo, el mirador de Hohberg y los senderos sobre el valle del Main.",
    "kicker": "Baja Franconia · localidad vinícola junto al Main bávaro",
    "lead": "Erlenbach am Main combina la vida junto al río con laderas de viñedos. En el límite de Churfranken, terrazas de arenisca roja se elevan sobre el valle del Main, atravesadas por rutas y miradores.",
    "support": "Explora el pueblo, el valle fluvial y el paisaje vinícola en el mapa de Europe Explorer.",
    "cta": "Descubrir Erlenbach en el mapa",
    "storyTitle": "Entre el Main y los viñedos",
    "factLabel": "¿Sabías que…?",
    "fact": "Erlenbach es la ciudad más poblada del distrito de Erlenbach am Main y sus laderas orientadas al suroeste cultivan vid desde hace siglos.",
    "alt": "Erlenbach am Main con la iglesia de San Pedro y San Pablo y viñedos sobre el río",
    "back": "Volver a Alemania",
    "story": "Erlenbach am Main se encuentra en uno de los tramos más atractivos del valle del Main, donde se encuentran las regiones boscosas del Spessart y el Odenwald. Como ciudad más grande del distrito de Erlenbach am Main, su identidad está marcada por el río, el ferrocarril y una larga tradición vitivinícola. Las empinadas laderas orientadas al suroeste sobre el Main llevan siglos cultivadas con viñas; la arenisca roja y un microclima cálido crean un paisaje característico de terrazas y viñedos. Erlenbach se conoce como puerta de entrada a estas zonas de cultivo. Desde el pabellón panorámico de Hohberg se contemplan el pueblo, el Main y las colinas circundantes, mientras que el Sendero Franconiano del Vino Tinto atraviesa los viñedos desde Erlenbach hacia Klingenberg. En el centro destaca la iglesia de San Pedro y San Pablo, cuya forma neogótica actual data de 1907–1908. La vida cultural en la Frankenhalle y la tradición del órgano Albiez también forman parte del carácter local. Erlenbach invita así a descubrir con calma el paisaje fluvial, las tierras del vino y los caminos panorámicos."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Basse-Franconie",
    "country": "Allemagne",
    "title": "Erlenbach am Main – terrasses viticoles et panorama sur le Main | Europe Explorer",
    "description": "Découvrez Erlenbach am Main, ses vignobles en pente, l’église Saint-Pierre-et-Saint-Paul, le belvédère du Hohberg et les sentiers du Main.",
    "kicker": "Basse-Franconie · village viticole sur le Main bavarois",
    "lead": "Erlenbach am Main associe la vie au bord du fleuve à des coteaux viticoles escarpés. Aux portes de Churfranken, des terrasses de grès rouge dominent la vallée du Main et accueillent sentiers et points de vue.",
    "support": "Explorez la ville, la vallée et les paysages viticoles sur la carte Europe Explorer.",
    "cta": "Découvrir Erlenbach sur la carte",
    "storyTitle": "Entre le Main et les vignes",
    "factLabel": "Le saviez-vous ?",
    "fact": "Erlenbach est la plus grande ville du Landkreis Erlenbach am Main et ses coteaux exposés au sud-ouest sont cultivés en vigne depuis des siècles.",
    "alt": "Erlenbach am Main avec l’église Saint-Pierre-et-Saint-Paul et les vignobles au-dessus du fleuve",
    "back": "Retour en Allemagne",
    "story": "Erlenbach am Main se situe sur l’un des tronçons les plus séduisants de la vallée du Main, là où se rencontrent les régions boisées du Spessart et de l’Odenwald. Plus grande ville du Landkreis Erlenbach am Main, elle doit son caractère au fleuve, au rail et à une longue tradition viticole. Les pentes raides exposées au sud-ouest au-dessus du Main portent des vignes depuis des siècles ; le grès rouge et un microclimat chaud façonnent un paysage singulier de terrasses et de vignobles. Erlenbach est présentée comme la porte d’entrée de ces coteaux. Depuis le pavillon panoramique du Hohberg, la vue s’étend sur la ville, le Main et les collines environnantes, tandis que le sentier franconien du vin rouge traverse les vignes en direction de Klingenberg. Dans la ville, l’église Saint-Pierre-et-Saint-Paul attire le regard ; sa forme néogothique actuelle date de 1907–1908. La vie culturelle de la Frankenhalle et la tradition de l’orgue Albiez participent aussi à l’identité locale. Erlenbach invite donc à découvrir paisiblement les paysages fluviaux, le vignoble et les chemins panoramiques."
  },
  "it": {
    "locale": "it_IT",
    "region": "Bassa Franconia",
    "country": "Germania",
    "title": "Erlenbach am Main – terrazze vitate e panorami sulla valle del Meno | Europe Explorer",
    "description": "Scopri Erlenbach am Main, i vigneti ripidi, la chiesa di San Pietro e Paolo, il belvedere dell’Hohberg e i sentieri sopra la valle del Meno.",
    "kicker": "Bassa Franconia · cittadina vinicola sul Meno bavarese",
    "lead": "Erlenbach am Main unisce la vita lungo il fiume a ripidi pendii vitati. Ai margini di Churfranken, terrazze di arenaria rossa si innalzano sopra la valle del Meno, attraversate da sentieri e punti panoramici.",
    "support": "Esplora la città, la valle fluviale e il paesaggio viticolo sulla mappa Europe Explorer.",
    "cta": "Scopri Erlenbach sulla mappa",
    "storyTitle": "Tra il Meno e i vigneti",
    "factLabel": "Lo sapevi?",
    "fact": "Erlenbach è la città più grande del Landkreis Erlenbach am Main e coltiva vite sui versanti esposti a sud-ovest da secoli.",
    "alt": "Erlenbach am Main con la chiesa di San Pietro e Paolo e vigneti sopra il fiume",
    "back": "Torna in Germania",
    "story": "Erlenbach am Main si trova in uno dei tratti più suggestivi della valle del Meno, dove si incontrano le regioni boschive dello Spessart e dell’Odenwald. Come città più grande del Landkreis Erlenbach am Main, è caratterizzata dal fiume, dalla ferrovia e da una lunga tradizione vitivinicola. I ripidi versanti esposti a sud-ovest sopra il Meno sono coltivati a vite da secoli; l’arenaria rossa e un microclima caldo creano un paesaggio particolare di terrazze e vigneti. Erlenbach è considerata la porta d’accesso a queste zone vitate. Dal padiglione panoramico sull’Hohberg si ammirano la città, il Meno e le colline circostanti, mentre il Sentiero Francone del Vino Rosso attraversa i vigneti verso Klingenberg. In città spicca la chiesa di San Pietro e Paolo, nella sua forma neogotica attuale del 1907–1908. Anche gli eventi culturali alla Frankenhalle e la tradizione dell’organo Albiez contribuiscono al carattere locale. Erlenbach è quindi un luogo ideale per una scoperta tranquilla dei paesaggi fluviali, delle vigne e dei sentieri panoramici."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Neder-Franken",
    "country": "Duitsland",
    "title": "Erlenbach am Main – wijnterrassen en uitzicht over het Main-dal | Europe Explorer",
    "description": "Ontdek Erlenbach am Main met steile wijngaarden, de kerk Sint-Petrus en Paulus, het uitzichtpaviljoen op de Hohberg en wandelpaden boven het Main-dal.",
    "kicker": "Neder-Franken · wijnstad aan de Beierse Main",
    "lead": "Erlenbach am Main verbindt het leven aan de rivier met steile wijnhellingen. Aan de rand van Churfranken liggen rode zandsteen terrassen boven het Main-dal, met wandelroutes en uitzichtpunten.",
    "support": "Verken de stad, het rivierdal en het wijnlandschap direct op de Europe Explorer-kaart.",
    "cta": "Ontdek Erlenbach op de kaart",
    "storyTitle": "Tussen de Main en de wijngaarden",
    "factLabel": "Wist je dat?",
    "fact": "Erlenbach is de grootste stad in Landkreis Erlenbach am Main en op de zuidwestelijke hellingen wordt al eeuwen wijn verbouwd.",
    "alt": "Erlenbach am Main met de kerk Sint-Petrus en Paulus en wijngaarden boven de rivier",
    "back": "Terug naar Duitsland",
    "story": "Erlenbach am Main ligt aan een bijzonder schilderachtig deel van het Main-dal, waar de beboste gebieden Spessart en Odenwald elkaar ontmoeten. Als grootste stad in Landkreis Erlenbach am Main wordt het plaatselijke karakter bepaald door de rivier, de spoorverbinding en een lange wijntraditie. De steile hellingen op het zuidwesten boven de Main zijn al eeuwen met wijnstokken beplant; rode zandsteen en een warm microklimaat vormen een karakteristiek landschap van terrassen en wijngaarden. Erlenbach geldt als toegangspoort tot deze wijnhellingen. Vanaf het uitzichtpaviljoen op de Hohberg kijk je uit over de stad, de Main en de omliggende heuvels, terwijl de Frankische Rode-Wijnwandelroute door de wijngaarden richting Klingenberg loopt. In de stad valt de kerk Sint-Petrus en Paulus op, waarvan de huidige neogotische vorm uit 1907–1908 dateert. Ook het culturele programma in de Frankenhalle en de orgeltraditie rond het Albiez-instrument horen bij de plaatselijke identiteit. Erlenbach is daarmee vooral een uitnodigende plek voor een rustige ontdekking van rivierlandschap, wijnhellingen en panoramische wandelpaden."
  }
}
export async function onRequest({request}) {
 const url=new URL(request.url),lang=url.pathname.split('/')[1]
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404})
 const t=T[lang],canonical=SITE+'/'+lang+SLUG
 const alts=SUPPORTED.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'
 const languages=SUPPORTED.map(c=>'<a href="/'+c+SLUG+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('')
 const ld=[{'@context':'https://schema.org','@type':'City',name:'Erlenbach am Main',description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:CENTER.lat,longitude:CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Erlenbach am Main',item:canonical}]}]
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}">${alts}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script><style>
:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#101c2b;color:#e9edf0;font:16px/1.6 system-ui,sans-serif}.shell{max-width:1500px;margin:auto}.topbar{padding:20px 5%;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #293b4c}.brand{color:#f4f1e9;text-decoration:none;font-weight:800;letter-spacing:2px}.languages{display:flex;gap:8px;flex-wrap:wrap}.languages a{color:#9aabb7;text-decoration:none;font:11px monospace;padding:6px}.languages .active{color:#f2a65a}.hero{padding:44px 7%;background:linear-gradient(120deg,#142334,#20394d)}.crumb{color:#f2a65a;font:11px monospace;margin-bottom:20px}.crumb a{color:inherit}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:38px;align-items:center}.kicker{color:#9aabb7;font:11px monospace;text-transform:uppercase;letter-spacing:1px}.hero h1{font-size:clamp(42px,6vw,74px);line-height:1.05;margin:18px 0;color:#f4f1e9}.lead{font-size:20px;line-height:1.65}.map-support{color:#e3ad72;line-height:1.6}.cta{display:inline-block;margin-top:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:700;min-height:52px}.photo{display:block;width:100%;height:auto;max-height:none;object-fit:contain}.photo-credit{font-size:12px;color:#aab8c2;margin-top:8px}.photo-credit a{color:#e3ad72}.story{max-width:1000px;margin:auto;padding:55px 25px}.story h2{font-size:30px;color:#f4f1e9}.story p{line-height:1.9;color:#b9c6cf}.fact{margin-top:24px;padding:20px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f}.discovery{padding:35px 5%}.foot{padding:25px 5%;border-top:1px solid #293b4c;color:#81919d}.foot a{color:#c4d0d7}@media(max-width:800px){.hero{padding:32px 22px}.hero-grid{grid-template-columns:1fr;gap:22px}.cta{display:block;text-align:center}.story{padding:35px 22px}.topbar{flex-direction:column;gap:18px}.photo{width:100%}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languages}</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}${COUNTRY_PATH}">${esc(t.country)}</a> · <a href="/${lang}${REGION_PATH}">${esc(t.region)}</a> · <span aria-current="page">Erlenbach am Main</span></nav><div class="hero-grid"><div><div class="kicker">${esc(t.kicker)}</div><h1>Erlenbach am Main</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><div><img class="hero-photo photo" src="${PHOTO.src}" alt="${esc(t.alt)}" width="600" height="800" fetchpriority="high"><p class="photo-credit">© ${PHOTO.author} · <a href="${PHOTO.filePage}">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}">${PHOTO.license}</a></p></div></div></section><section class="story"><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></section><section class="discovery">${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${COUNTRY_PATH}">${esc(t.back)}</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
export async function onRequestGet({params}) { return onRequest({request:new Request('https://europe-explorer.org/'+params.lang+SLUG)}) }
