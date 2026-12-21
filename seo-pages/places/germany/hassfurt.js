import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/hassfurt'
const DESTINATION_ID='de-hassfurt'
const CENTER={lat:'50.03156',lon:'10.50709',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Hassfurt-Rathaus-06-2012-gje.jpg?width=1600',filePage:'https://commons.wikimedia.org/wiki/File:Hassfurt-Rathaus-06-2012-gje.jpg',author:'Gerd Eichmann',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const COUNTRY_PATH='/places/germany'
const REGION_PATH='/places/germany/unterfranken'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Dolní Franky",
    "country": "Německo",
    "title": "Haßfurt – gotická Ritterkapelle a historické město na Mohanu | Europe Explorer",
    "description": "Objevte Haßfurt na Mohanu: Ritterkapelle s 230 erby, historickou radnici, městské věže a malebné staré město.",
    "kicker": "Dolní Franky · historické město na severním břehu Mohanu",
    "lead": "Haßfurt zve do historického centra, kde se středověké městské věže, renesanční radnice a pozdně gotická Ritterkapelle potkávají s klidnou krajinou Mohanu.",
    "support": "Prozkoumejte staré město, Ritterkapelle i promenádu podél Mohanu na mapě Europe Exploreru.",
    "cta": "Objevit Haßfurt na mapě",
    "storyTitle": "Město, které vypráví erbovní příběh Franků",
    "story": "Haßfurt leží na severním břehu Mohanu mezi přírodními parky Haßberge a Steigerwald. Město je písemně doloženo roku 1230 a městská práva získalo roku 1235 od würzburského biskupa Hermanna von Lobdeburg. Jeho historické centrum si zachovalo protáhlý půdorys, hlavní ulici i dvojici věží, které kdysi vymezovaly vstup do města. Nejvýraznější památkou je pozdně gotická Ritterkapelle, jejíž stavba začala roku 1431 a vysvěcena byla roku 1465. Její chórový vlys zdobí 230 kamenných erbů franských a švábských šlechtických rodů – neobvyklá galerie heraldiky, která dala kapli její známé jméno. Na tržišti stojí historická radnice ze 16. století a městský kostel uchovává dřevěné figury spojované s dílnou Tilmana Riemenschneidera. Bývalá biskupská desátková sýpka dnes slouží jako Stadthalle. Úzké uličky, staré domy a výhledy k Mohanu dávají Haßfurtu charakter města, které objevujete pomalu, krok za krokem.",
    "factLabel": "Věděli jste?",
    "fact": "Ritterkapelle má na chóru 230 heraldických štítů a její stavba začala roku 1431.",
    "alt": "Historická radnice na náměstí v Haßfurtu",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Unterfranken",
    "country": "Deutschland",
    "title": "Haßfurt – Ritterkapelle und historische Stadt am Main | Europe Explorer",
    "description": "Entdecke Haßfurt am Main mit der Ritterkapelle und 230 Wappen, dem historischen Rathaus, Stadttürmen und verwinkelter Altstadt.",
    "kicker": "Unterfranken · historische Stadt am nördlichen Mainufer",
    "lead": "Haßfurt verbindet mittelalterliche Stadttürme, ein Renaissance-Rathaus und die spätgotische Ritterkapelle mit der ruhigen Landschaft am Main.",
    "support": "Entdecke Altstadt, Ritterkapelle und Mainpromenade auf der Europe-Explorer-Karte.",
    "cta": "Haßfurt auf der Karte entdecken",
    "storyTitle": "Eine Stadt mit einem steinernen Wappenbuch",
    "story": "Haßfurt liegt am nördlichen Mainufer zwischen den Naturparks Haßberge und Steigerwald. Der Ort wurde 1230 erstmals urkundlich erwähnt; 1235 verlieh Fürstbischof Hermann von Lobdeburg ihm Stadtrechte. Die historische Altstadt bewahrt ihren langgestreckten Grundriss, die breite Hauptstraße und zwei Türme, die einst die Stadteingänge markierten. Ihr bekanntestes Bauwerk ist die spätgotische Ritterkapelle: Der Bau begann 1431, die Weihe erfolgte 1465. Am Chor ziehen 230 steinerne Wappenschilde fränkischer und schwäbischer Adelsfamilien einen dreireihigen Fries – eine ungewöhnliche heraldische Galerie, die der Kapelle ihren Namen gab. Am Marktplatz steht das repräsentative Rathaus aus dem 16. Jahrhundert; die Stadtpfarrkirche bewahrt Holzfiguren, die mit Tilman Riemenschneider verbunden werden. Die ehemalige fürstbischöfliche Zehntscheune dient heute als Stadthalle. Enge Gassen, alte Häuser und Ausblicke zum Main machen Haßfurt zu einer Stadt, die sich am besten zu Fuß und mit Blick für die Details entdecken lässt.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Chor der Ritterkapelle trägt 230 Wappenschilde; mit dem Bau wurde 1431 begonnen.",
    "alt": "Historisches Rathaus am Marktplatz in Haßfurt",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_US",
    "region": "Lower Franconia",
    "country": "Germany",
    "title": "Haßfurt – Gothic Ritterkapelle and historic Main town | Europe Explorer",
    "description": "Explore Haßfurt on the Main, with its Ritterkapelle and 230 coats of arms, historic town hall, towers and charming old town.",
    "kicker": "Lower Franconia · historic town on the northern Main bank",
    "lead": "Haßfurt brings together medieval town towers, a Renaissance town hall and the late-Gothic Ritterkapelle beside the peaceful Main valley.",
    "support": "Explore the old town, Ritterkapelle and riverside promenade on the Europe Explorer map.",
    "cta": "Explore Haßfurt on the map",
    "storyTitle": "A town with a stone book of heraldry",
    "story": "Haßfurt stands on the northern bank of the Main, between the Haßberge and Steigerwald nature parks. It was first documented in 1230, and Prince-Bishop Hermann von Lobdeburg granted it town rights in 1235. The historic centre still follows an elongated layout, with a broad main street and two towers that once marked the town’s entrances. Its most striking landmark is the late-Gothic Ritterkapelle: construction began in 1431 and the chapel was consecrated in 1465. A three-tier frieze of 230 stone coats of arms belonging to Franconian and Swabian noble families decorates the choir—an extraordinary heraldic gallery that gave the chapel its familiar name. The market square is framed by a historic town hall dating from the sixteenth century, while the parish church preserves wooden figures associated with Tilman Riemenschneider. A former prince-bishop’s tithe barn now serves as the Stadthalle. Narrow lanes, old houses and glimpses of the Main give Haßfurt a quietly distinctive character, best discovered on foot and with time to notice its details.",
    "factLabel": "Did you know?",
    "fact": "The choir of the Ritterkapelle displays 230 heraldic shields; construction began in 1431.",
    "alt": "Historic town hall on Haßfurt’s market square",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baja Franconia",
    "country": "Alemania",
    "title": "Haßfurt – capilla gótica y ciudad histórica junto al Meno | Europe Explorer",
    "description": "Descubre Haßfurt, junto al Meno, con la Ritterkapelle y sus 230 escudos, el ayuntamiento histórico, las torres y el casco antiguo.",
    "kicker": "Baja Franconia · ciudad histórica en la orilla norte del Meno",
    "lead": "Haßfurt reúne torres medievales, un ayuntamiento renacentista y la capilla gótica tardía Ritterkapelle en el tranquilo paisaje del Meno.",
    "support": "Explora el casco antiguo, la Ritterkapelle y el paseo fluvial en el mapa de Europe Explorer.",
    "cta": "Descubrir Haßfurt en el mapa",
    "storyTitle": "Una ciudad con un libro de heráldica en piedra",
    "story": "Haßfurt se encuentra en la orilla norte del Meno, entre los parques naturales de Haßberge y Steigerwald. La localidad aparece documentada por primera vez en 1230 y recibió derechos de ciudad en 1235 del príncipe-obispo Hermann von Lobdeburg. El casco histórico conserva su trazado alargado, la calle principal y dos torres que antiguamente señalaban las entradas. Su monumento más destacado es la Ritterkapelle, una capilla gótica tardía cuya construcción comenzó en 1431 y que fue consagrada en 1465. Un friso de tres filas con 230 escudos de piedra de familias nobles de Franconia y Suabia recorre el coro: una singular galería heráldica que dio nombre a la capilla. En la plaza del mercado se alza el ayuntamiento histórico del siglo XVI, y la iglesia parroquial conserva figuras de madera vinculadas a Tilman Riemenschneider. El antiguo granero de diezmos del príncipe-obispo funciona hoy como Stadthalle. Callejuelas, casas antiguas y vistas al Meno confieren a Haßfurt un carácter sereno que invita a descubrirlo caminando y observando los detalles.",
    "factLabel": "¿Sabías que…?",
    "fact": "El coro de la Ritterkapelle luce 230 escudos heráldicos y su construcción comenzó en 1431.",
    "alt": "Ayuntamiento histórico en la plaza del mercado de Haßfurt",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Basse-Franconie",
    "country": "Allemagne",
    "title": "Haßfurt – chapelle gothique et ville historique sur le Main | Europe Explorer",
    "description": "Découvrez Haßfurt sur le Main : la Ritterkapelle et ses 230 blasons, l’hôtel de ville historique, les tours et la vieille ville.",
    "kicker": "Basse-Franconie · ville historique sur la rive nord du Main",
    "lead": "Haßfurt associe des tours médiévales, un hôtel de ville Renaissance et la chapelle gothique tardive Ritterkapelle dans le paysage paisible du Main.",
    "support": "Explorez la vieille ville, la Ritterkapelle et la promenade du Main sur la carte Europe Explorer.",
    "cta": "Découvrir Haßfurt sur la carte",
    "storyTitle": "Une ville et son livre de blasons sculpté dans la pierre",
    "story": "Haßfurt se trouve sur la rive nord du Main, entre les parcs naturels de Haßberge et du Steigerwald. La ville est mentionnée pour la première fois en 1230 et reçoit ses droits urbains en 1235 du prince-évêque Hermann von Lobdeburg. Le centre historique conserve son plan allongé, sa large rue principale et deux tours qui marquaient autrefois les entrées de la ville. Son monument le plus remarquable est la Ritterkapelle, chapelle gothique tardive dont la construction débute en 1431 et qui est consacrée en 1465. Une frise à trois rangées de 230 blasons de pierre, appartenant à des familles nobles franconiennes et souabes, orne le chœur : une galerie héraldique singulière qui a donné son nom à la chapelle. Sur la place du marché se dresse l’hôtel de ville du XVIe siècle, tandis que l’église paroissiale conserve des figures en bois associées à Tilman Riemenschneider. L’ancienne grange à dîmes du prince-évêque accueille aujourd’hui la Stadthalle. Ruelles, maisons anciennes et échappées sur le Main composent une atmosphère discrète, à découvrir à pied en prenant le temps de regarder.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le chœur de la Ritterkapelle présente 230 blasons ; sa construction a commencé en 1431.",
    "alt": "Hôtel de ville historique sur la place du marché de Haßfurt",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Bassa Franconia",
    "country": "Germania",
    "title": "Haßfurt – cappella gotica e città storica sul Meno | Europe Explorer",
    "description": "Scopri Haßfurt sul Meno: la Ritterkapelle con 230 stemmi, il municipio storico, le torri cittadine e il centro antico.",
    "kicker": "Bassa Franconia · città storica sulla riva settentrionale del Meno",
    "lead": "Haßfurt unisce torri medievali, un municipio rinascimentale e la cappella tardogotica Ritterkapelle nel tranquillo paesaggio del Meno.",
    "support": "Esplora il centro storico, la Ritterkapelle e la passeggiata lungo il fiume sulla mappa Europe Explorer.",
    "cta": "Scopri Haßfurt sulla mappa",
    "storyTitle": "Una città con un libro araldico scolpito nella pietra",
    "story": "Haßfurt sorge sulla riva settentrionale del Meno, tra i parchi naturali di Haßberge e Steigerwald. La località è documentata per la prima volta nel 1230 e ottiene i diritti cittadini nel 1235 dal principe-vescovo Hermann von Lobdeburg. Il centro storico conserva la sua pianta allungata, la larga strada principale e due torri che un tempo segnavano gli ingressi della città. Il monumento più caratteristico è la Ritterkapelle, cappella tardogotica la cui costruzione iniziò nel 1431 e che fu consacrata nel 1465. Un fregio a tre file con 230 stemmi in pietra delle famiglie nobili franconi e sveve decora il coro: una singolare galleria araldica che ha dato il nome alla cappella. Sulla piazza del mercato si trova il municipio storico del XVI secolo, mentre la chiesa parrocchiale conserva figure lignee legate a Tilman Riemenschneider. L’antico granaio delle decime del principe-vescovo è oggi una Stadthalle. Vicoli, case antiche e scorci sul Meno regalano a Haßfurt un carattere tranquillo, da scoprire passeggiando e soffermandosi sui dettagli.",
    "factLabel": "Lo sapevi?",
    "fact": "Il coro della Ritterkapelle mostra 230 stemmi araldici; i lavori iniziarono nel 1431.",
    "alt": "Municipio storico sulla piazza del mercato di Haßfurt",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Neder-Franken",
    "country": "Duitsland",
    "title": "Haßfurt – gotische kapel en historische stad aan de Main | Europe Explorer",
    "description": "Ontdek Haßfurt aan de Main met de Ritterkapelle en 230 wapenschilden, het historische raadhuis, stadstorens en de oude binnenstad.",
    "kicker": "Neder-Franken · historische stad aan de noordelijke Mainoever",
    "lead": "Haßfurt brengt middeleeuwse stadstorens, een renaissance-raadhuis en de laatgotische Ritterkapelle samen in het rustige landschap van de Main.",
    "support": "Verken de oude binnenstad, de Ritterkapelle en de promenade langs de Main op de Europe Explorer-kaart.",
    "cta": "Ontdek Haßfurt op de kaart",
    "storyTitle": "Een stad met een stenen boek vol wapenschilden",
    "story": "Haßfurt ligt aan de noordelijke oever van de Main, tussen de natuurparken Haßberge en Steigerwald. De plaats wordt voor het eerst vermeld in 1230 en kreeg in 1235 stadsrechten van prins-bisschop Hermann von Lobdeburg. De historische binnenstad heeft haar langgerekte structuur, brede hoofdstraat en twee torens behouden, die vroeger de stadspoorten markeerden. Het opvallendste monument is de laatgotische Ritterkapelle: de bouw begon in 1431 en de kapel werd in 1465 ingewijd. Een fries met drie rijen en 230 stenen wapenschilden van Frankische en Zwabische adellijke families siert het koor—een bijzondere heraldische galerij waaraan de kapel haar bekende naam dankt. Aan het marktplein staat het historische raadhuis uit de zestiende eeuw; de parochiekerk bewaart houten beelden die met Tilman Riemenschneider worden verbonden. De voormalige bisschoppelijke tiendschuur is tegenwoordig de Stadthalle. Smalle straatjes, oude huizen en doorkijkjes naar de Main geven Haßfurt een rustige eigen sfeer, die je het best te voet en met oog voor details ontdekt.",
    "factLabel": "Wist je dat?",
    "fact": "Het koor van de Ritterkapelle heeft 230 wapenschilden; de bouw begon in 1431.",
    "alt": "Historisch raadhuis aan het marktplein in Haßfurt",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequest({request}) {
 const url=new URL(request.url),lang=url.pathname.split('/')[1]
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404})
 const t=T[lang],canonical=SITE+'/'+lang+SLUG
 const alts=SUPPORTED.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'
 const languages=SUPPORTED.map(c=>'<a href="/'+c+SLUG+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('')
 const ld=[{'@context':'https://schema.org','@type':'City',name:'Haßfurt',description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:CENTER.lat,longitude:CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Haßfurt',item:canonical}]}]
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}">${alts}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\\\u003c')}</script><style>
:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#101c2b;color:#e9edf0;font:16px/1.6 system-ui,sans-serif}.shell{max-width:1500px;margin:auto}.topbar{padding:20px 5%;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #293b4c}.brand{color:#f4f1e9;text-decoration:none;font-weight:800;letter-spacing:2px}.languages{display:flex;gap:8px;flex-wrap:wrap}.languages a{color:#9aabb7;text-decoration:none;font:11px monospace;padding:6px}.languages .active{color:#f2a65a}.hero{padding:44px 7%;background:linear-gradient(120deg,#142334,#20394d)}.crumb{color:#f2a65a;font:11px monospace;margin-bottom:20px}.crumb a{color:inherit}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:38px;align-items:center}.kicker{color:#9aabb7;font:11px monospace;text-transform:uppercase;letter-spacing:1px}.hero h1{font-size:clamp(42px,6vw,74px);line-height:1.05;margin:18px 0;color:#f4f1e9}.lead{font-size:20px;line-height:1.65}.map-support{color:#e3ad72;line-height:1.6}.cta{display:inline-block;margin-top:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:700;min-height:52px}.photo{display:block;width:100%;height:auto;max-height:none;object-fit:contain}.photo-credit{font-size:12px;color:#aab8c2;margin-top:8px}.photo-credit a{color:#e3ad72}.story{max-width:1000px;margin:auto;padding:55px 25px}.story h2{font-size:30px;color:#f4f1e9}.story p{line-height:1.9;color:#b9c6cf}.fact{margin-top:24px;padding:20px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f}.discovery{padding:35px 5%}.foot{padding:25px 5%;border-top:1px solid #293b4c;color:#81919d}.foot a{color:#c4d0d7}@media(max-width:800px){.hero{padding:32px 22px}.hero-grid{grid-template-columns:1fr;gap:22px}.cta{display:block;text-align:center}.story{padding:35px 22px}.topbar{flex-direction:column;gap:18px}.photo{width:100%}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languages}</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}${COUNTRY_PATH}">${esc(t.country)}</a> · <a href="/${lang}${REGION_PATH}">${esc(t.region)}</a> · <span aria-current="page">Haßfurt</span></nav><div class="hero-grid"><div><div class="kicker">${esc(t.kicker)}</div><h1>Haßfurt</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} ↗</a></div><div><img class="hero-photo photo" src="${PHOTO.src}" alt="${esc(t.alt)}" width="4320" height="3240" fetchpriority="high"><p class="photo-credit">© ${PHOTO.author} · <a href="${PHOTO.filePage}">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}">${PHOTO.license}</a></p></div></div></section><section class="story"><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></section><section class="discovery">${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${COUNTRY_PATH}">${esc(t.back)}</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
export async function onRequestGet({params}) { return onRequest({request:new Request('https://europe-explorer.org/'+params.lang+SLUG)}) }
