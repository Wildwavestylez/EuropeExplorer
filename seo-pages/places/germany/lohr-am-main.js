import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/lohr-am-main'
const DESTINATION_ID='de-lohr-am-main'
const CENTER={lat:'49.9957',lon:'9.57334',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Schloss_Lohr_am_Main_2024.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Lohr am Main%2C_Marktplatz_1%2C_Rathaus_20170312_001.jpg","author":"Benreis","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const COUNTRY_PATH='/places/germany'
const REGION_PATH='/places/germany/unterfranken'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom+'&lang='+lang}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Dolní Franky",
    "country": "Německo",
    "title": "Lohr am Main – hrázděné město a zámek Spessartu | Europe Explorer",
    "description": "Objevte Lohr am Main: historické hrázděné centrum, Kurmainzer Schloss se Spessartmuseum, Bayersturm a tradici spojenou se Sněhurkou.",
    "kicker": "Dolní Franky · historické město na Mohanu uprostřed Spessartu",
    "lead": "Lohr am Main zve do hrázděných uliček, k mohutnému zámku s muzeem Spessartu i k poslední věži starého opevnění, odkud se otevírá pohled na Mohan a lesnaté kopce.",
    "support": "Prozkoumejte historické centrum, zámek, Fischerviertel i okolní krajinu přímo na mapě Europe Exploreru.",
    "cta": "Objevit Lohr am Main na mapě",
    "storyTitle": "Zámek, les a příběh Sněhurky",
    "factLabel": "Věděli jste?",
    "fact": "Kurmainzer Schloss má základní kámen z roku 1340 a od roku 1972 v něm sídlí Spessartmuseum.",
    "alt": "Kurmainzer Schloss v Lohr am Main, dnešní sídlo Spessartmusea",
    "back": "Zpět na Německo",
    "story": "Lohr am Main leží na Mohanu uprostřed lesnatého Spessartu a jeho staré ulice si uchovaly typický franský charakter: hrázděné domy, úzké průchody a drobné historické detaily. Nad Schlossplatzem se zvedá Kurmainzer Schloss. Hrabata z Rienecku položila jeho základní kámen roku 1340; po jejich vymření převzali areál mohučští kurfiřti a postupně mu dali dnešní podobu. Od roku 1972 zde sídlí Spessartmuseum, které vypráví o životě v lese, dřevařství, sklářství i někdejší výrobě zrcadel. S jedním z nich se pojí místní tradice o Sněhurce a baronce Marii Sophii von Erthal — zajímavá legenda, nikoli jistý důkaz původu pohádky. Ve Fischerviertelu stojí Bayersturm, asi čtyřicet metrů vysoká věž ze středověkého opevnění. Její vyhlídka propojuje střechy starého města, tok Mohanu a zelené svahy Spessartu."
  },
  "de": {
    "locale": "de_DE",
    "region": "Unterfranken",
    "country": "Deutschland",
    "title": "Lohr am Main – Fachwerkstadt und Schloss im Spessart | Europe Explorer",
    "description": "Entdecke Lohr am Main mit Fachwerk-Altstadt, Kurmainzer Schloss und Spessartmuseum, Bayersturm sowie der lokalen Schneewittchen-Tradition.",
    "kicker": "Unterfranken · historische Mainstadt am waldreichen Spessart",
    "lead": "Lohr am Main führt durch fränkische Fachwerkgassen zum Schloss mit Spessartmuseum und zum letzten erhaltenen Wehrturm der Altstadt, von dem Main und Spessart zu sehen sind.",
    "support": "Erkunde Altstadt, Schloss, Fischerviertel und die umliegende Landschaft direkt auf der Europe-Explorer-Karte.",
    "cta": "Lohr am Main auf der Karte entdecken",
    "storyTitle": "Schloss, Wald und die Schneewittchen-Erzählung",
    "factLabel": "Schon gewusst?",
    "fact": "Das Kurmainzer Schloss wurde 1340 begonnen und beherbergt seit 1972 das Spessartmuseum.",
    "alt": "Kurmainzer Schloss in Lohr am Main, heute Sitz des Spessartmuseums",
    "back": "Zurück nach Deutschland",
    "story": "Lohr am Main liegt am Fluss im waldreichen Spessart. Die Altstadt bewahrt fränkischen Charakter mit Fachwerkhäusern, verwinkelten Gassen und kleinen historischen Details. Über dem Schlossplatz erhebt sich das Kurmainzer Schloss. Die Grafen von Rieneck legten 1340 den Grundstein; nach ihrem Aussterben übernahmen die Mainzer Kurfürsten die Anlage und formten sie schrittweise um. Seit 1972 zeigt das Spessartmuseum hier die Kulturgeschichte der Region: Waldwirtschaft, Holzverarbeitung, Glasherstellung und die einstige Spiegelmanufaktur. Einer der Spiegel ist mit der örtlichen Schneewittchen-Erzählung und der Baronin Maria Sophia von Erthal verbunden – eine reizvolle Überlieferung, aber kein gesicherter Beweis für den Ursprung des Märchens. Im Fischerviertel steht der rund vierzig Meter hohe Bayersturm, der letzte erhaltene Turm der alten Befestigung. Von oben verbinden sich der Blick über die Fachwerkdächer, den Main und die grünen Höhen des Spessarts zu einem Panorama, das Lohrs Lage und Geschichte unmittelbar erfahrbar macht."
  },
  "en": {
    "locale": "en_US",
    "region": "Lower Franconia",
    "country": "Germany",
    "title": "Lohr am Main – timber-framed town and Spessart castle | Europe Explorer",
    "description": "Explore Lohr am Main’s timber-framed old town, Kurmainzer Castle and Spessart Museum, Bayersturm tower and local Snow White tradition.",
    "kicker": "Lower Franconia · historic Main town on the edge of the Spessart",
    "lead": "Lohr am Main leads through Franconian half-timbered lanes to a castle museum and the last surviving tower of its old defences, with views across the Main and wooded hills.",
    "support": "Explore the old town, castle, Fischerviertel quarter and surrounding landscape on the Europe Explorer map.",
    "cta": "Explore Lohr am Main on the map",
    "storyTitle": "A castle, a forest and the Snow White story",
    "factLabel": "Did you know?",
    "fact": "Kurmainzer Castle was begun in 1340 and has housed the Spessart Museum since 1972.",
    "alt": "Kurmainzer Castle in Lohr am Main, now home to the Spessart Museum",
    "back": "Back to Germany",
    "story": "Lohr am Main sits beside the Main River in the wooded Spessart region. Its old streets retain a distinctly Franconian feel, with half-timbered houses, winding lanes and details that reward a slow walk. Kurmainzer Castle rises above the Schlossplatz. The Counts of Rieneck laid its foundation stone in 1340; after their line ended, the Electors of Mainz took over and gradually reshaped the complex. Since 1972, the Spessart Museum has explored regional life through forestry, woodworking, glassmaking and the town’s former mirror industry. One mirror is linked to the local Snow White tradition and Baroness Maria Sophia von Erthal—a compelling story, though not definitive proof of the fairy tale’s origin. In the Fischerviertel stands the roughly forty-metre Bayersturm, the last surviving tower of the medieval town defences. From its lookout, rooftops, the river and the green Spessart slopes come together in a view that explains Lohr’s setting at once."
  },
  "es": {
    "locale": "es_ES",
    "region": "Baja Franconia",
    "country": "Alemania",
    "title": "Lohr am Main – ciudad de entramado y castillo del Spessart | Europe Explorer",
    "description": "Descubre Lohr am Main: casco antiguo con casas entramadas, castillo Kurmainzer y Museo del Spessart, torre Bayersturm y tradición local de Blancanieves.",
    "kicker": "Baja Franconia · histórica ciudad del Main junto al Spessart",
    "lead": "Lohr am Main recorre callejuelas franconas hasta un castillo con museo y la última torre conservada de sus antiguas defensas, con vistas al río y a las colinas boscosas.",
    "support": "Explora el casco antiguo, el castillo, el barrio de pescadores y el paisaje cercano en el mapa de Europe Explorer.",
    "cta": "Descubrir Lohr am Main en el mapa",
    "storyTitle": "Un castillo, un bosque y la historia de Blancanieves",
    "factLabel": "¿Sabías que…?",
    "fact": "El castillo Kurmainzer comenzó en 1340 y alberga el Museo del Spessart desde 1972.",
    "alt": "Castillo Kurmainzer en Lohr am Main, sede actual del Museo del Spessart",
    "back": "Volver a Alemania",
    "story": "Lohr am Main se encuentra junto al río Main, en la región boscosa del Spessart. Sus calles antiguas conservan el carácter franconio, con casas entramadas, callejones sinuosos y detalles que invitan a pasear sin prisa. Sobre la plaza del castillo se alza el Kurmainzer Schloss. Los condes de Rieneck colocaron su primera piedra en 1340; tras extinguirse su linaje, los electores de Maguncia asumieron la propiedad y transformaron poco a poco el conjunto. Desde 1972, el Museo del Spessart presenta la historia cultural de la región: gestión forestal, madera, vidrio y la antigua fabricación de espejos. Uno de ellos se relaciona con la tradición local de Blancanieves y la baronesa Maria Sophia von Erthal, un relato sugerente, pero no una prueba concluyente del origen del cuento. En el barrio de pescadores se encuentra el Bayersturm, torre de unos cuarenta metros y último vestigio de las defensas medievales. Desde arriba se unen las cubiertas del casco antiguo, el Main y las laderas verdes del Spessart."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Basse-Franconie",
    "country": "Allemagne",
    "title": "Lohr am Main – ville à colombages et château du Spessart | Europe Explorer",
    "description": "Découvrez Lohr am Main, son centre à colombages, le château Kurmainzer et le musée du Spessart, la tour Bayersturm et la tradition locale de Blanche-Neige.",
    "kicker": "Basse-Franconie · ville historique sur le Main aux portes du Spessart",
    "lead": "Lohr am Main mène de ruelles franconiennes à un château-musée et à la dernière tour conservée de ses anciennes fortifications, avec vue sur le fleuve et les collines boisées.",
    "support": "Explorez la vieille ville, le château, le quartier des pêcheurs et les paysages environnants sur la carte Europe Explorer.",
    "cta": "Découvrir Lohr am Main sur la carte",
    "storyTitle": "Un château, une forêt et l’histoire de Blanche-Neige",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le château Kurmainzer fut commencé en 1340 et accueille le musée du Spessart depuis 1972.",
    "alt": "Château Kurmainzer à Lohr am Main, aujourd’hui siège du musée du Spessart",
    "back": "Retour en Allemagne",
    "story": "Lohr am Main se trouve sur le fleuve, au cœur du Spessart boisé. Ses rues anciennes ont gardé leur caractère franconien : maisons à colombages, ruelles sinueuses et détails historiques qui invitent à la promenade. Le château Kurmainzer domine la place du château. Les comtes de Rieneck en posèrent la première pierre en 1340 ; après l’extinction de leur lignée, les électeurs de Mayence reprirent le domaine et le transformèrent progressivement. Depuis 1972, le musée du Spessart y raconte l’histoire culturelle de la région : forêt, travail du bois, verrerie et ancienne manufacture de miroirs. L’un de ces miroirs est associé à la tradition locale de Blanche-Neige et à la baronne Maria Sophia von Erthal — une histoire séduisante, mais pas une preuve définitive de l’origine du conte. Dans le quartier des pêcheurs se dresse le Bayersturm, une tour d’environ quarante mètres, dernier vestige des fortifications médiévales. Du sommet, les toits anciens, le Main et les pentes vertes du Spessart composent un panorama qui révèle le cadre de la ville."
  },
  "it": {
    "locale": "it_IT",
    "region": "Bassa Franconia",
    "country": "Germania",
    "title": "Lohr am Main – città a graticcio e castello dello Spessart | Europe Explorer",
    "description": "Scopri Lohr am Main: centro storico a graticcio, castello Kurmainzer e Museo dello Spessart, torre Bayersturm e tradizione locale di Biancaneve.",
    "kicker": "Bassa Franconia · città storica sul Meno ai margini dello Spessart",
    "lead": "Lohr am Main conduce tra vicoli franconi fino a un castello-museo e all’ultima torre superstite delle antiche difese, con vista sul fiume e sulle colline boscose.",
    "support": "Esplora il centro storico, il castello, il quartiere dei pescatori e il paesaggio circostante sulla mappa Europe Explorer.",
    "cta": "Scopri Lohr am Main sulla mappa",
    "storyTitle": "Un castello, una foresta e la storia di Biancaneve",
    "factLabel": "Lo sapevi?",
    "fact": "Il castello Kurmainzer iniziò nel 1340 e ospita il Museo dello Spessart dal 1972.",
    "alt": "Castello Kurmainzer a Lohr am Main, oggi sede del Museo dello Spessart",
    "back": "Torna in Germania",
    "story": "Lohr am Main sorge lungo il fiume, nella regione boscosa dello Spessart. Le strade antiche conservano il carattere francone, con case a graticcio, vicoli tortuosi e piccoli dettagli storici da scoprire passeggiando. Il Kurmainzer Schloss domina la piazza del castello. I conti di Rieneck ne posarono la prima pietra nel 1340; dopo l’estinzione della dinastia, gli elettori di Magonza presero possesso del complesso e lo trasformarono gradualmente. Dal 1972 il Museo dello Spessart racconta la cultura locale: foreste, lavorazione del legno, vetro e antica produzione di specchi. Uno specchio è legato alla tradizione di Biancaneve e alla baronessa Maria Sophia von Erthal: una storia affascinante, ma non una prova certa dell’origine della fiaba. Nel quartiere dei pescatori si trova il Bayersturm, torre alta circa quaranta metri e ultimo elemento conservato delle difese medievali. Dalla cima si vedono i tetti del centro, il Meno e i pendii verdi dello Spessart."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Neder-Franken",
    "country": "Duitsland",
    "title": "Lohr am Main – vakwerkstad en kasteel in de Spessart | Europe Explorer",
    "description": "Ontdek Lohr am Main met vakwerk-oude stad, Kurmainzer Schloss en Spessartmuseum, de Bayersturm en de lokale Sneeuwwitje-traditie.",
    "kicker": "Neder-Franken · historische Mainstad aan de bosrijke Spessart",
    "lead": "Lohr am Main voert door Frankische vakwerkstraatjes naar een kasteel met museum en de laatste bewaard gebleven verdedigingstoren, met uitzicht op de rivier en beboste heuvels.",
    "support": "Verken de oude stad, het kasteel, de Fischerviertel en het omliggende landschap op de Europe Explorer-kaart.",
    "cta": "Ontdek Lohr am Main op de kaart",
    "storyTitle": "Een kasteel, een bos en het verhaal van Sneeuwwitje",
    "factLabel": "Wist je dat?",
    "fact": "Het Kurmainzer Schloss werd in 1340 begonnen en huisvest sinds 1972 het Spessartmuseum.",
    "alt": "Kurmainzer Schloss in Lohr am Main, tegenwoordig het Spessartmuseum",
    "back": "Terug naar Duitsland",
    "story": "Lohr am Main ligt aan de Main, midden in het bosrijke Spessartgebied. De oude straten bewaren hun Frankische karakter met vakwerkhuizen, kronkelende steegjes en historische details die uitnodigen tot een rustige wandeling. Boven het Schlossplatz staat het Kurmainzer Schloss. De graven van Rieneck legden in 1340 de eerste steen; na het uitsterven van hun geslacht namen de keurvorsten van Mainz het complex over en veranderden het geleidelijk. Sinds 1972 vertelt het Spessartmuseum hier over de regionale cultuurgeschiedenis: bosbeheer, houtbewerking, glas en de vroegere spiegelindustrie. Een van die spiegels is verbonden met de lokale Sneeuwwitje-traditie en barones Maria Sophia von Erthal—een boeiend verhaal, maar geen sluitend bewijs voor de oorsprong van het sprookje. In het Fischerviertel staat de ongeveer veertig meter hoge Bayersturm, de laatste overgebleven toren van de middeleeuwse stadsverdediging. Vanaf de top komen de oude daken, de Main en de groene hellingen van de Spessart samen in een panorama dat de ligging van Lohr goed verklaart."
  }
}
export async function onRequest({request}) {
 const url=new URL(request.url),lang=url.pathname.split('/')[1]
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404})
 const t=T[lang],canonical=SITE+'/'+lang+SLUG
 const alts=SUPPORTED.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'
 const languages=SUPPORTED.map(c=>'<a href="/'+c+SLUG+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('')
 const ld=[{'@context':'https://schema.org','@type':'City',name:'Lohr am Main',description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:CENTER.lat,longitude:CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Lohr am Main',item:canonical}]}]
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}">${alts}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script><style>
:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#101c2b;color:#e9edf0;font:16px/1.6 system-ui,sans-serif}.shell{max-width:1500px;margin:auto}.topbar{padding:20px 5%;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #293b4c}.brand{color:#f4f1e9;text-decoration:none;font-weight:800;letter-spacing:2px}.languages{display:flex;gap:8px;flex-wrap:wrap}.languages a{color:#9aabb7;text-decoration:none;font:11px monospace;padding:6px}.languages .active{color:#f2a65a}.hero{padding:44px 7%;background:linear-gradient(120deg,#142334,#20394d)}.crumb{color:#f2a65a;font:11px monospace;margin-bottom:20px}.crumb a{color:inherit}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:38px;align-items:center}.kicker{color:#9aabb7;font:11px monospace;text-transform:uppercase;letter-spacing:1px}.hero h1{font-size:clamp(42px,6vw,74px);line-height:1.05;margin:18px 0;color:#f4f1e9}.lead{font-size:20px;line-height:1.65}.map-support{color:#e3ad72;line-height:1.6}.cta{display:inline-block;margin-top:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:700;min-height:52px}.photo{display:block;width:100%;height:auto;max-height:none;object-fit:contain}.photo-credit{font-size:12px;color:#aab8c2;margin-top:8px}.photo-credit a{color:#e3ad72}.story{max-width:1000px;margin:auto;padding:55px 25px}.story h2{font-size:30px;color:#f4f1e9}.story p{line-height:1.9;color:#b9c6cf}.fact{margin-top:24px;padding:20px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f}.discovery{padding:35px 5%}.foot{padding:25px 5%;border-top:1px solid #293b4c;color:#81919d}.foot a{color:#c4d0d7}@media(max-width:800px){.hero{padding:32px 22px}.hero-grid{grid-template-columns:1fr;gap:22px}.cta{display:block;text-align:center}.story{padding:35px 22px}.topbar{flex-direction:column;gap:18px}.photo{width:100%}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languages}</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}${COUNTRY_PATH}">${esc(t.country)}</a> · <a href="/${lang}${REGION_PATH}">${esc(t.region)}</a> · <span aria-current="page">Lohr am Main</span></nav><div class="hero-grid"><div><div class="kicker">${esc(t.kicker)}</div><h1>Lohr am Main</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><div><img class="hero-photo photo" src="${PHOTO.src}" alt="${esc(t.alt)}" width="600" height="800" fetchpriority="high"><p class="photo-credit">© ${PHOTO.author} · <a href="${PHOTO.filePage}">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}">${PHOTO.license}</a></p></div></div></section><section class="story"><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></section><section class="discovery">${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${COUNTRY_PATH}">${esc(t.back)}</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
export async function onRequestGet({params}) { return onRequest({request:new Request('https://europe-explorer.org/'+params.lang+SLUG)}) }
