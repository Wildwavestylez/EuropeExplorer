import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/karlstadt'
const DESTINATION_ID='de-karlstadt'
const CENTER={lat:'49.96145',lon:'9.76463',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Karlstadt%2C_Marktplatz_1%2C_Rathaus_20170312_001.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Karlstadt%2C_Marktplatz_1%2C_Rathaus_20170312_001.jpg","author":"Tilman2007","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const COUNTRY_PATH='/places/germany'
const REGION_PATH='/places/germany/unterfranken'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom+'&lang='+lang}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Dolní Franky",
    "country": "Německo",
    "title": "Karlstadt – středověké město na Mohanu | Europe Explorer",
    "description": "Objevte Karlstadt: šachovnicové historické centrum, gotickou radnici z roku 1422, kostel sv. Ondřeje a zříceninu Karlsburgu.",
    "kicker": "Dolní Franky · opevněné město ve vinařské krajině Mohanu",
    "lead": "Karlstadt si uchovalo pravidelný středověký půdorys, historickou radnici i kostel sv. Ondřeje. Nad městem se na druhém břehu Mohanu zvedá zřícenina Karlsburgu.",
    "support": "Prozkoumejte staré město, městské brány i okolní krajinu přímo na mapě Europe Exploreru.",
    "cta": "Objevit Karlstadt na mapě",
    "storyTitle": "Město s půdorysem středověké pevnosti",
    "factLabel": "Věděli jste?",
    "fact": "Karlstadtské hradby byly dokončeny roku 1304 a dodnes pomáhají číst původní podobu města.",
    "alt": "Historická gotická radnice na náměstí v Karlstadtu",
    "back": "Zpět na Německo",
    "story": "Karlstadt založil würzburský biskup Konrád z Querfurtu kolem roku 1200 jako opevněné město na Mohanu. Pravidelný šachovnicový půdorys, navržený už při založení, se v historickém centru zachoval dodnes. Hradby byly dokončeny roku 1304 a připomínají dobu, kdy město chránilo obchodní cesty i své postavení v regionu. Na náměstí stojí gotická radnice z roku 1422 se stupňovitými štíty a schodištěm obráceným k tržišti. Nedaleko se zvedá kostel sv. Ondřeje s románskou věží a gotickou halovou lodí. V roce 1525 zasáhly Karlstadt události selské války a hrad Karlsburg na protějším břehu byl zničen. Jeho zřícenina dnes nabízí výhled na staré město a údolí Mohanu. Karlstadt spojuje středověké plánování, vinařskou tradici a krajinu Dolních Frank."
  },
  "de": {
    "locale": "de_DE",
    "region": "Unterfranken",
    "country": "Deutschland",
    "title": "Karlstadt – mittelalterliche Mainstadt | Europe Explorer",
    "description": "Entdecke Karlstadt mit mittelalterlichem Stadtgrundriss, gotischem Rathaus von 1422, St. Andreas und der Ruine Karlsburg.",
    "kicker": "Unterfranken · befestigte Altstadt im Weinland am Main",
    "lead": "Karlstadt bewahrt seinen regelmäßigen mittelalterlichen Stadtplan, das historische Rathaus und St. Andreas. Über dem Main erhebt sich die Ruine der Karlsburg.",
    "support": "Erkunde Altstadt, Stadttore und die Landschaft am Main direkt auf der Europe-Explorer-Karte.",
    "cta": "Karlstadt auf der Karte entdecken",
    "storyTitle": "Eine Stadt mit mittelalterlichem Festungsgrundriss",
    "factLabel": "Schon gewusst?",
    "fact": "Die Stadtbefestigung war 1304 fertiggestellt und lässt die ursprüngliche Stadtstruktur bis heute erkennen.",
    "alt": "Historisches gotisches Rathaus am Marktplatz in Karlstadt",
    "back": "Zurück nach Deutschland",
    "story": "Karlstadt wurde um 1200 vom Würzburger Bischof Konrad von Querfurt als befestigte Stadt am Main gegründet. Der regelmäßige, schachbrettartige Grundriss aus der Gründungszeit ist in der Altstadt bis heute erkennbar. Die Stadtmauer war 1304 fertig und erinnert daran, wie Karlstadt einst Handelswege und seine regionale Stellung schützte. Am Marktplatz steht das gotische Rathaus von 1422 mit Treppengiebeln und einer Freitreppe zum Markt. Nahebei erhebt sich die Pfarrkirche St. Andreas mit romanischem Westturm und gotischem Hallenbau. Im Bauernkrieg von 1525 wurde die Karlsburg am gegenüberliegenden Mainufer zerstört. Ihre Ruine bietet heute einen weiten Blick auf Altstadt und Maintal. Karlstadt verbindet mittelalterliche Stadtplanung, Weinbaugeschichte und die Landschaft Unterfrankens."
  },
  "en": {
    "locale": "en_US",
    "region": "Lower Franconia",
    "country": "Germany",
    "title": "Karlstadt – medieval town on the Main | Europe Explorer",
    "description": "Explore Karlstadt’s medieval street plan, Gothic town hall of 1422, St Andrew’s church and Karlsburg castle ruins.",
    "kicker": "Lower Franconia · fortified old town in the Main wine country",
    "lead": "Karlstadt preserves its regular medieval layout, historic town hall and St Andrew’s church, while Karlsburg castle ruins rise across the Main.",
    "support": "Explore the old town, city gates and Main valley directly on the Europe Explorer map.",
    "cta": "Explore Karlstadt on the map",
    "storyTitle": "A town shaped like a medieval fortress",
    "factLabel": "Did you know?",
    "fact": "Karlstadt’s town walls were completed in 1304 and still help reveal the original medieval plan.",
    "alt": "Historic Gothic town hall on Karlstadt’s market square",
    "back": "Back to Germany",
    "story": "Karlstadt was founded around 1200 by Würzburg’s Bishop Konrad von Querfurt as a fortified town on the Main. Its chessboard-like street plan, laid out at the beginning, can still be traced through the historic centre. The town walls were completed in 1304, recalling how Karlstadt protected trade routes and its regional position. On the market square stands the Gothic town hall of 1422, with stepped gables and an exterior staircase facing the market. Nearby, St Andrew’s parish church combines a Romanesque west tower with a Gothic hall. During the Peasants’ War of 1525, Karlsburg Castle on the opposite Main bank was destroyed. Its ruins offer a broad view over the old town and river valley. Karlstadt unites medieval planning, wine-growing heritage and Lower Franconia’s landscape."
  },
  "es": {
    "locale": "es_ES",
    "region": "Baja Franconia",
    "country": "Alemania",
    "title": "Karlstadt – ciudad medieval a orillas del Main | Europe Explorer",
    "description": "Descubre el trazado medieval de Karlstadt, su ayuntamiento gótico de 1422, la iglesia de San Andrés y las ruinas de Karlsburg.",
    "kicker": "Baja Franconia · casco antiguo fortificado en la región vinícola del Main",
    "lead": "Karlstadt conserva su trazado medieval regular, el ayuntamiento histórico y la iglesia de San Andrés. Al otro lado del Main se alzan las ruinas de Karlsburg.",
    "support": "Explora el casco antiguo, las puertas y el valle del Main en el mapa de Europe Explorer.",
    "cta": "Descubrir Karlstadt en el mapa",
    "storyTitle": "Una ciudad con trazado de fortaleza medieval",
    "factLabel": "¿Sabías que…?",
    "fact": "Las murallas de Karlstadt se terminaron en 1304 y permiten reconocer todavía su estructura medieval.",
    "alt": "Ayuntamiento gótico histórico en la plaza de Karlstadt",
    "back": "Volver a Alemania",
    "story": "Karlstadt fue fundada hacia 1200 por el obispo de Wurzburgo Konrad von Querfurt como ciudad fortificada a orillas del Main. Su trazado en forma de tablero de ajedrez, diseñado desde el origen, aún se reconoce en el casco histórico. Las murallas quedaron terminadas en 1304 y recuerdan cómo la ciudad protegía las rutas comerciales y su posición regional. En la plaza se alza el ayuntamiento gótico de 1422, con frontones escalonados y una escalinata hacia el mercado. Cerca está la iglesia de San Andrés, con torre románica y nave gótica. Durante la Guerra de los Campesinos de 1525 fue destruido el castillo de Karlsburg, al otro lado del Main. Sus ruinas ofrecen una vista del casco antiguo y del valle. Karlstadt combina urbanismo medieval, tradición vinícola y paisaje de la Baja Franconia."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Basse-Franconie",
    "country": "Allemagne",
    "title": "Karlstadt – ville médiévale sur le Main | Europe Explorer",
    "description": "Découvrez le plan médiéval de Karlstadt, son hôtel de ville gothique de 1422, Saint-André et les ruines de Karlsburg.",
    "kicker": "Basse-Franconie · vieille ville fortifiée dans le vignoble du Main",
    "lead": "Karlstadt conserve son plan médiéval régulier, son hôtel de ville historique et l’église Saint-André. Les ruines de Karlsburg dominent l’autre rive du Main.",
    "support": "Explorez la vieille ville, les portes et la vallée du Main sur la carte Europe Explorer.",
    "cta": "Découvrir Karlstadt sur la carte",
    "storyTitle": "Une ville au plan de forteresse médiévale",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les remparts de Karlstadt furent achevés en 1304 et révèlent encore la structure médiévale de la ville.",
    "alt": "Hôtel de ville gothique historique sur la place de Karlstadt",
    "back": "Retour en Allemagne",
    "story": "Karlstadt fut fondée vers 1200 par l’évêque de Wurtzbourg Konrad von Querfurt comme ville fortifiée sur le Main. Son plan régulier en damier, conçu dès l’origine, se lit encore dans le centre historique. Les remparts furent achevés en 1304 et rappellent comment la ville protégeait les routes commerciales et son rôle régional. Sur la place se dresse l’hôtel de ville gothique de 1422, avec ses pignons à gradins et son escalier tourné vers le marché. Tout près, l’église Saint-André associe une tour romane à une nef-halle gothique. Lors de la guerre des Paysans de 1525, le château de Karlsburg, sur l’autre rive du Main, fut détruit. Ses ruines offrent aujourd’hui une vue sur la vieille ville et la vallée. Karlstadt réunit urbanisme médiéval, tradition viticole et paysages de Basse-Franconie."
  },
  "it": {
    "locale": "it_IT",
    "region": "Bassa Franconia",
    "country": "Germania",
    "title": "Karlstadt – città medievale sul Meno | Europe Explorer",
    "description": "Scopri l’impianto medievale di Karlstadt, il municipio gotico del 1422, la chiesa di Sant’Andrea e le rovine di Karlsburg.",
    "kicker": "Bassa Franconia · centro fortificato nella regione vinicola del Meno",
    "lead": "Karlstadt conserva il suo regolare impianto medievale, il municipio storico e la chiesa di Sant’Andrea. Sull’altra riva del Meno si ergono le rovine di Karlsburg.",
    "support": "Esplora il centro storico, le porte cittadine e la valle del Meno sulla mappa Europe Explorer.",
    "cta": "Scopri Karlstadt sulla mappa",
    "storyTitle": "Una città dall’impianto di fortezza medievale",
    "factLabel": "Lo sapevi?",
    "fact": "Le mura di Karlstadt furono completate nel 1304 e permettono ancora di leggere la struttura medievale della città.",
    "alt": "Municipio gotico storico sulla piazza di Karlstadt",
    "back": "Torna in Germania",
    "story": "Karlstadt fu fondata intorno al 1200 dal vescovo di Würzburg Konrad von Querfurt come città fortificata sul Meno. Il regolare impianto a scacchiera, progettato fin dall’inizio, è ancora riconoscibile nel centro storico. Le mura furono completate nel 1304 e ricordano come la città proteggeva le vie commerciali e il proprio ruolo regionale. Sulla piazza sorge il municipio gotico del 1422, con frontoni a gradoni e scala esterna rivolta al mercato. Poco lontano si trova la chiesa di Sant’Andrea, con torre romanica e navata gotica. Durante la guerra dei contadini del 1525 il castello di Karlsburg, sull’altra riva del Meno, venne distrutto. Le rovine offrono un panorama sul centro antico e sulla valle. Karlstadt unisce urbanistica medievale, tradizione vinicola e paesaggi franconi."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Neder-Franken",
    "country": "Duitsland",
    "title": "Karlstadt – middeleeuwse stad aan de Main | Europe Explorer",
    "description": "Ontdek het middeleeuwse stratenplan van Karlstadt, het gotische stadhuis uit 1422, St. Andreas en de ruïne Karlsburg.",
    "kicker": "Neder-Franken · versterkte oude stad in het wijnland aan de Main",
    "lead": "Karlstadt heeft zijn regelmatige middeleeuwse stratenplan, historische stadhuis en St. Andreaskerk behouden. Aan de overkant van de Main liggen de ruïnes van Karlsburg.",
    "support": "Verken de oude stad, stadspoorten en het Main-dal op de Europe Explorer-kaart.",
    "cta": "Ontdek Karlstadt op de kaart",
    "storyTitle": "Een stad met een middeleeuws vestingplan",
    "factLabel": "Wist je dat?",
    "fact": "De stadsmuur van Karlstadt was in 1304 voltooid en maakt de middeleeuwse stadsstructuur nog zichtbaar.",
    "alt": "Historisch gotisch stadhuis op het marktplein van Karlstadt",
    "back": "Terug naar Duitsland",
    "story": "Karlstadt werd rond 1200 door de Würzburgse bisschop Konrad von Querfurt gesticht als versterkte stad aan de Main. Het schaakbordachtige stratenplan, vanaf het begin ontworpen, is in de historische binnenstad nog herkenbaar. De stadsmuur was in 1304 voltooid en herinnert eraan hoe Karlstadt handelsroutes en zijn regionale positie beschermde. Aan het marktplein staat het gotische stadhuis uit 1422 met trapgevels en een buitentrap naar het plein. Vlakbij ligt de parochiekerk St. Andreas met romaanse westtoren en gotische hallenkerk. Tijdens de Duitse Boerenoorlog van 1525 werd de Karlsburg aan de overkant van de Main verwoest. De ruïne biedt een uitzicht over de oude stad en het rivierdal. Karlstadt verenigt middeleeuwse stadsplanning, wijnbouwtraditie en het landschap van Neder-Franken."
  }
}
}
export async function onRequest({request}) {
 const url=new URL(request.url),lang=url.pathname.split('/')[1]
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404})
 const t=T[lang],canonical=SITE+'/'+lang+SLUG
 const alts=SUPPORTED.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'
 const languages=SUPPORTED.map(c=>'<a href="/'+c+SLUG+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('')
 const ld=[{'@context':'https://schema.org','@type':'City',name:'Karlstadt',description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:CENTER.lat,longitude:CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Karlstadt',item:canonical}]}]
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}">${alts}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script><style>
:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#101c2b;color:#e9edf0;font:16px/1.6 system-ui,sans-serif}.shell{max-width:1500px;margin:auto}.topbar{padding:20px 5%;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #293b4c}.brand{color:#f4f1e9;text-decoration:none;font-weight:800;letter-spacing:2px}.languages{display:flex;gap:8px;flex-wrap:wrap}.languages a{color:#9aabb7;text-decoration:none;font:11px monospace;padding:6px}.languages .active{color:#f2a65a}.hero{padding:44px 7%;background:linear-gradient(120deg,#142334,#20394d)}.crumb{color:#f2a65a;font:11px monospace;margin-bottom:20px}.crumb a{color:inherit}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:38px;align-items:center}.kicker{color:#9aabb7;font:11px monospace;text-transform:uppercase;letter-spacing:1px}.hero h1{font-size:clamp(42px,6vw,74px);line-height:1.05;margin:18px 0;color:#f4f1e9}.lead{font-size:20px;line-height:1.65}.map-support{color:#e3ad72;line-height:1.6}.cta{display:inline-block;margin-top:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:700;min-height:52px}.photo{display:block;width:100%;height:auto;max-height:none;object-fit:contain}.photo-credit{font-size:12px;color:#aab8c2;margin-top:8px}.photo-credit a{color:#e3ad72}.story{max-width:1000px;margin:auto;padding:55px 25px}.story h2{font-size:30px;color:#f4f1e9}.story p{line-height:1.9;color:#b9c6cf}.fact{margin-top:24px;padding:20px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f}.discovery{padding:35px 5%}.foot{padding:25px 5%;border-top:1px solid #293b4c;color:#81919d}.foot a{color:#c4d0d7}@media(max-width:800px){.hero{padding:32px 22px}.hero-grid{grid-template-columns:1fr;gap:22px}.cta{display:block;text-align:center}.story{padding:35px 22px}.topbar{flex-direction:column;gap:18px}.photo{width:100%}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languages}</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}${COUNTRY_PATH}">${esc(t.country)}</a> · <a href="/${lang}${REGION_PATH}">${esc(t.region)}</a> · <span aria-current="page">Karlstadt</span></nav><div class="hero-grid"><div><div class="kicker">${esc(t.kicker)}</div><h1>Karlstadt</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><div><img class="hero-photo photo" src="${PHOTO.src}" alt="${esc(t.alt)}" width="600" height="800" fetchpriority="high"><p class="photo-credit">© ${PHOTO.author} · <a href="${PHOTO.filePage}">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}">${PHOTO.license}</a></p></div></div></section><section class="story"><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></section><section class="discovery">${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${COUNTRY_PATH}">${esc(t.back)}</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
export async function onRequestGet({params}) { return onRequest({request:new Request('https://europe-explorer.org/'+params.lang+SLUG)}) }
