import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/miltenberg'
const DESTINATION_ID='de-miltenberg'
const CENTER={lat:'49.7041',lon:'9.2591',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Miltenberg-Marktplatz.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Miltenberg-Marktplatz.jpg","author":"Wivoelke","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"}
const COUNTRY_PATH='/places/germany'
const REGION_PATH='/places/germany/unterfranken'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom+'&lang='+lang}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Dolní Franky",
    "country": "Německo",
    "title": "Miltenberg – hrázděné město a Schnatterloch na Mohanu | Europe Explorer",
    "description": "Objevte Miltenberg: zachovalé hrázděné centrum, renesanční kašnu Schnatterloch, starou radnici, hrad Mildenburg a dějiny franckého Mohanu.",
    "kicker": "Dolní Franky · středověké město mezi Spessartem a Odenwaldem",
    "lead": "Miltenberg skládá svůj příběh z hrázděných domů, romantických uliček a slavného Schnatterlochu – tržiště s renesanční kašnou v údolí Mohanu mezi Spessartem a Odenwaldem.",
    "support": "Prozkoumejte historické centrum, hrad Mildenburg i nábřeží přímo na mapě Europe Exploreru.",
    "cta": "Objevit Miltenberg na mapě",
    "storyTitle": "Město, které vyrostlo kolem Mohanu",
    "factLabel": "Věděli jste?",
    "fact": "Renesanční Marktbrunnen u Schnatterlochu vytvořil sochař Michael Juncker v letech 1583–1589.",
    "alt": "Historické tržiště Schnatterloch v Miltenbergu s hrázděnými domy a kašnou",
    "back": "Zpět na Německo",
    "story": "Miltenberg leží v úzkém údolí Mohanu, kde se mezi svahy Spessartu a Odenwaldu sevřelo jedno z nejpůvabnějších historických měst Dolních Frank. Jeho staré centrum tvoří hrázděné domy, dlážděné uličky a tržiště Schnatterloch, jehož renesanční kašna vznikla v letech 1583 až 1589 podle návrhu sochaře Michaela Junckera. Nedaleko stojí Gasthaus zum Riesen, proslulý jako nejstarší německý hostinec pro knížata a šlechtu, a stará radnice, připomínka někdejšího obchodního bohatství města. Nad střechami se zvedá Mildenburg, hrad mohučských arcibiskupů založený na konci 12. století k ochraně jejich moci i celní cesty. Dnes jeho historické zdi hostí muzeum, kde se setkává středověká minulost s moderním uměním. Miltenberg tak není jen malebnou kulisou: jeho ulice, hrad i říční poloha vyprávějí příběh obchodu, vína a života na Mohanu."
  },
  "de": {
    "locale": "de_DE",
    "region": "Unterfranken",
    "country": "Deutschland",
    "title": "Miltenberg – Fachwerkstadt und Schnatterloch am Main | Europe Explorer",
    "description": "Entdecke Miltenberg mit Fachwerkaltstadt, Renaissancebrunnen am Schnatterloch, Altem Rathaus, Mildenburg und Geschichte des fränkischen Mains.",
    "kicker": "Unterfranken · mittelalterliche Stadt zwischen Spessart und Odenwald",
    "lead": "Miltenberg erzählt seine Geschichte mit Fachwerkhäusern, romantischen Gassen und dem berühmten Schnatterloch – dem Marktplatz mit Renaissancebrunnen im Maintal zwischen Spessart und Odenwald.",
    "support": "Erkunde Altstadt, Mildenburg und Mainufer direkt auf der Europe-Explorer-Karte.",
    "cta": "Miltenberg auf der Karte entdecken",
    "storyTitle": "Eine Stadt, die am Main gewachsen ist",
    "factLabel": "Schon gewusst?",
    "fact": "Der Renaissance-Marktbrunnen am Schnatterloch entstand 1583–1589 nach einem Entwurf von Michael Juncker.",
    "alt": "Historischer Marktplatz Schnatterloch in Miltenberg mit Fachwerkhäusern und Brunnen",
    "back": "Zurück nach Deutschland",
    "story": "Miltenberg liegt in einem engen Maintal, in dem sich zwischen Spessart und Odenwald eine der reizvollsten historischen Städte Unterfrankens entfaltet. Die Altstadt prägen Fachwerkhäuser, gepflasterte Gassen und das Schnatterloch: Der Renaissancebrunnen auf dem Markt entstand zwischen 1583 und 1589 nach einem Entwurf des Bildhauers Michael Juncker. Nicht weit entfernt steht das Gasthaus zum Riesen, berühmt als Deutschlands älteste Fürstenherberge, sowie das Alte Rathaus, das vom früheren Handelswohlstand der Stadt erzählt. Über den Dächern erhebt sich die Mildenburg, eine Burg der Mainzer Erzbischöfe, die Ende des 12. Jahrhunderts zur Sicherung ihrer Macht und des Zollwegs errichtet wurde. Heute beherbergen ihre historischen Mauern ein Museum, in dem mittelalterliche Geschichte und moderne Kunst zusammentreffen."
  },
  "en": {
    "locale": "en_US",
    "region": "Lower Franconia",
    "country": "Germany",
    "title": "Miltenberg – half-timbered town and Schnatterloch on the Main | Europe Explorer",
    "description": "Explore Miltenberg’s preserved half-timbered old town, Renaissance fountain at Schnatterloch, Old Town Hall, Mildenburg Castle and Main River heritage.",
    "kicker": "Lower Franconia · medieval town between the Spessart and Odenwald",
    "lead": "Miltenberg tells its story through half-timbered houses, romantic lanes and the famous Schnatterloch market with its Renaissance fountain, set in the Main valley between the Spessart and Odenwald hills.",
    "support": "Explore the old town, Mildenburg Castle and riverside directly on the Europe Explorer map.",
    "cta": "Explore Miltenberg on the map",
    "storyTitle": "A town shaped by the Main River",
    "factLabel": "Did you know?",
    "fact": "The Renaissance market fountain at Schnatterloch was created by sculptor Michael Juncker between 1583 and 1589.",
    "alt": "Historic Schnatterloch market square in Miltenberg with half-timbered houses and fountain",
    "back": "Back to Germany",
    "story": "Miltenberg sits in a narrow valley of the Main, where the Spessart and Odenwald hills frame one of Lower Franconia’s most charming historic towns. Its old centre is a tapestry of half-timbered houses, cobbled lanes and Schnatterloch market, whose Renaissance fountain was made between 1583 and 1589 to a design by sculptor Michael Juncker. Nearby stands the Gasthaus zum Riesen, famed as Germany’s oldest inn for princes and nobility, and the Old Town Hall, a reminder of the town’s former trading wealth. Above the rooftops rises Mildenburg Castle, built by the Archbishops of Mainz at the end of the 12th century to secure their power and customs route. Today its historic walls house a museum where medieval heritage meets modern art."
  },
  "es": {
    "locale": "es_ES",
    "region": "Baja Franconia",
    "country": "Alemania",
    "title": "Miltenberg – ciudad de entramado y Schnatterloch junto al Main | Europe Explorer",
    "description": "Descubre el casco histórico de Miltenberg, la fuente renacentista de Schnatterloch, el antiguo ayuntamiento, el castillo Mildenburg y la historia del Main.",
    "kicker": "Baja Franconia · ciudad medieval entre el Spessart y el Odenwald",
    "lead": "Miltenberg cuenta su historia entre casas entramadas, callejuelas románticas y el famoso Schnatterloch, plaza con fuente renacentista en el valle del Main entre el Spessart y el Odenwald.",
    "support": "Explora el casco antiguo, el castillo Mildenburg y la ribera en el mapa de Europe Explorer.",
    "cta": "Descubrir Miltenberg en el mapa",
    "storyTitle": "Una ciudad moldeada por el río Main",
    "factLabel": "¿Sabías que…?",
    "fact": "La fuente renacentista de Schnatterloch fue creada por Michael Juncker entre 1583 y 1589.",
    "alt": "Plaza histórica Schnatterloch en Miltenberg, con casas entramadas y fuente",
    "back": "Volver a Alemania",
    "story": "Miltenberg se encuentra en un estrecho valle del Main, donde las colinas del Spessart y el Odenwald enmarcan una de las ciudades históricas más encantadoras de la Baja Franconia. El casco antiguo reúne casas entramadas, calles empedradas y la plaza Schnatterloch, cuya fuente renacentista fue realizada entre 1583 y 1589 según un diseño del escultor Michael Juncker. Cerca se encuentra el Gasthaus zum Riesen, famoso como la posada principesca más antigua de Alemania, y el antiguo ayuntamiento, recuerdo de la antigua prosperidad comercial. Sobre los tejados se alza el castillo Mildenburg, construido por los arzobispos de Maguncia a finales del siglo XII para proteger su poder y la ruta aduanera. Hoy sus muros históricos albergan un museo donde conviven la historia medieval y el arte contemporáneo."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Basse-Franconie",
    "country": "Allemagne",
    "title": "Miltenberg – ville à colombages et Schnatterloch sur le Main | Europe Explorer",
    "description": "Découvrez la vieille ville de Miltenberg, la fontaine Renaissance du Schnatterloch, l’ancien hôtel de ville, le château de Mildenburg et l’histoire du Main.",
    "kicker": "Basse-Franconie · ville médiévale entre le Spessart et l’Odenwald",
    "lead": "Miltenberg raconte son histoire à travers ses maisons à colombages, ses ruelles romantiques et le célèbre Schnatterloch, place à fontaine Renaissance dans la vallée du Main entre Spessart et Odenwald.",
    "support": "Explorez la vieille ville, le château de Mildenburg et les berges sur la carte Europe Explorer.",
    "cta": "Découvrir Miltenberg sur la carte",
    "storyTitle": "Une ville façonnée par le Main",
    "factLabel": "Le saviez-vous ?",
    "fact": "La fontaine Renaissance du Schnatterloch fut réalisée par Michael Juncker entre 1583 et 1589.",
    "alt": "Place historique du Schnatterloch à Miltenberg avec maisons à colombages et fontaine",
    "back": "Retour en Allemagne",
    "story": "Miltenberg se niche dans une vallée étroite du Main, où les collines du Spessart et de l’Odenwald encadrent l’une des plus séduisantes villes historiques de Basse-Franconie. La vieille ville rassemble maisons à colombages, ruelles pavées et place du Schnatterloch, dont la fontaine Renaissance fut réalisée entre 1583 et 1589 d’après un projet du sculpteur Michael Juncker. À proximité se trouve le Gasthaus zum Riesen, réputé être la plus ancienne auberge allemande destinée aux princes et à la noblesse, ainsi que l’ancien hôtel de ville, témoin de la prospérité commerciale passée. Au-dessus des toits se dresse le château de Mildenburg, construit par les archevêques de Mayence à la fin du XIIe siècle pour consolider leur pouvoir et contrôler la route douanière."
  },
  "it": {
    "locale": "it_IT",
    "region": "Bassa Franconia",
    "country": "Germania",
    "title": "Miltenberg – città a graticcio e Schnatterloch sul Meno | Europe Explorer",
    "description": "Scopri il centro storico di Miltenberg, la fontana rinascimentale di Schnatterloch, il vecchio municipio, il castello Mildenburg e la storia del Meno.",
    "kicker": "Bassa Franconia · città medievale tra Spessart e Odenwald",
    "lead": "Miltenberg racconta la sua storia tra case a graticcio, vicoli romantici e il celebre Schnatterloch, piazza con fontana rinascimentale nella valle del Meno tra Spessart e Odenwald.",
    "support": "Esplora il centro storico, il castello Mildenburg e il lungofiume sulla mappa Europe Explorer.",
    "cta": "Scopri Miltenberg sulla mappa",
    "storyTitle": "Una città plasmata dal fiume Meno",
    "factLabel": "Lo sapevi?",
    "fact": "La fontana rinascimentale dello Schnatterloch fu realizzata da Michael Juncker tra il 1583 e il 1589.",
    "alt": "Piazza storica Schnatterloch a Miltenberg, con case a graticcio e fontana",
    "back": "Torna in Germania",
    "story": "Miltenberg sorge in una stretta valle del Meno, dove le colline dello Spessart e dell’Odenwald incorniciano una delle città storiche più affascinanti della Bassa Franconia. Il centro antico riunisce case a graticcio, vicoli lastricati e la piazza Schnatterloch, la cui fontana rinascimentale fu realizzata tra il 1583 e il 1589 su progetto dello scultore Michael Juncker. Poco distante si trova il Gasthaus zum Riesen, celebre come la più antica locanda tedesca per principi e nobili, e il vecchio municipio, testimonianza della passata ricchezza commerciale. Sopra i tetti si innalza il castello Mildenburg, costruito dagli arcivescovi di Magonza alla fine del XII secolo per consolidare il loro potere e controllare la via doganale. Oggi le sue mura storiche ospitano un museo dove il patrimonio medievale dialoga con l’arte contemporanea."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Neder-Franken",
    "country": "Duitsland",
    "title": "Miltenberg – vakwerkstad en Schnatterloch aan de Main | Europe Explorer",
    "description": "Ontdek de historische vakwerkstad Miltenberg, de renaissancefontein bij Schnatterloch, het oude raadhuis, kasteel Mildenburg en de geschiedenis van de Main.",
    "kicker": "Neder-Franken · middeleeuwse stad tussen Spessart en Odenwald",
    "lead": "Miltenberg vertelt zijn verhaal met vakwerkhuizen, romantische steegjes en het beroemde Schnatterloch, het marktplein met renaissancefontein in het Main-dal tussen Spessart en Odenwald.",
    "support": "Verken de oude stad, kasteel Mildenburg en de rivierpromenade op de Europe Explorer-kaart.",
    "cta": "Ontdek Miltenberg op de kaart",
    "storyTitle": "Een stad gevormd door de Main",
    "factLabel": "Wist je dat?",
    "fact": "De renaissancefontein bij Schnatterloch werd tussen 1583 en 1589 gemaakt door beeldhouwer Michael Juncker.",
    "alt": "Historisch marktplein Schnatterloch in Miltenberg met vakwerkhuizen en fontein",
    "back": "Terug naar Duitsland",
    "story": "Miltenberg ligt in een smal dal van de Main, waar de heuvels van Spessart en Odenwald een van de aantrekkelijkste historische stadjes van Neder-Franken omringen. De oude binnenstad bestaat uit vakwerkhuizen, geplaveide steegjes en het marktplein Schnatterloch, waarvan de renaissancefontein tussen 1583 en 1589 naar een ontwerp van beeldhouwer Michael Juncker werd gemaakt. Vlakbij staat Gasthaus zum Riesen, beroemd als de oudste Duitse herberg voor vorsten en adel, en het oude raadhuis, een herinnering aan de vroegere handelswelvaart. Boven de daken rijst kasteel Mildenburg op, aan het einde van de twaalfde eeuw gebouwd door de aartsbisschoppen van Mainz om hun macht en de tolroute te beschermen. Tegenwoordig huisvesten de historische muren een museum waar middeleeuwse geschiedenis en moderne kunst samenkomen."
  }
}
export async function onRequest({request}) {
 const url=new URL(request.url),lang=url.pathname.split('/')[1]
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404})
 const t=T[lang],canonical=SITE+'/'+lang+SLUG
 const alts=SUPPORTED.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'
 const languages=SUPPORTED.map(c=>'<a href="/'+c+SLUG+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('')
 const ld=[{'@context':'https://schema.org','@type':'City',name:'Miltenberg',description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:CENTER.lat,longitude:CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Miltenberg',item:canonical}]}]
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}">${alts}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script><style>
:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#101c2b;color:#e9edf0;font:16px/1.6 system-ui,sans-serif}.shell{max-width:1500px;margin:auto}.topbar{padding:20px 5%;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #293b4c}.brand{color:#f4f1e9;text-decoration:none;font-weight:800;letter-spacing:2px}.languages{display:flex;gap:8px;flex-wrap:wrap}.languages a{color:#9aabb7;text-decoration:none;font:11px monospace;padding:6px}.languages .active{color:#f2a65a}.hero{padding:44px 7%;background:linear-gradient(120deg,#142334,#20394d)}.crumb{color:#f2a65a;font:11px monospace;margin-bottom:20px}.crumb a{color:inherit}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:38px;align-items:center}.kicker{color:#9aabb7;font:11px monospace;text-transform:uppercase;letter-spacing:1px}.hero h1{font-size:clamp(42px,6vw,74px);line-height:1.05;margin:18px 0;color:#f4f1e9}.lead{font-size:20px;line-height:1.65}.map-support{color:#e3ad72;line-height:1.6}.cta{display:inline-block;margin-top:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:700;min-height:52px}.photo{display:block;width:100%;height:auto;max-height:none;object-fit:contain}.photo-credit{font-size:12px;color:#aab8c2;margin-top:8px}.photo-credit a{color:#e3ad72}.story{max-width:1000px;margin:auto;padding:55px 25px}.story h2{font-size:30px;color:#f4f1e9}.story p{line-height:1.9;color:#b9c6cf}.fact{margin-top:24px;padding:20px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f}.discovery{padding:35px 5%}.foot{padding:25px 5%;border-top:1px solid #293b4c;color:#81919d}.foot a{color:#c4d0d7}@media(max-width:800px){.hero{padding:32px 22px}.hero-grid{grid-template-columns:1fr;gap:22px}.cta{display:block;text-align:center}.story{padding:35px 22px}.topbar{flex-direction:column;gap:18px}.photo{width:100%}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languages}</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}${COUNTRY_PATH}">${esc(t.country)}</a> · <a href="/${lang}${REGION_PATH}">${esc(t.region)}</a> · <span aria-current="page">Miltenberg</span></nav><div class="hero-grid"><div><div class="kicker">${esc(t.kicker)}</div><h1>Miltenberg</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><div><img class="hero-photo photo" src="${PHOTO.src}" alt="${esc(t.alt)}" width="600" height="800" fetchpriority="high"><p class="photo-credit">© ${PHOTO.author} · <a href="${PHOTO.filePage}">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}">${PHOTO.license}</a></p></div></div></section><section class="story"><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></section><section class="discovery">${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${COUNTRY_PATH}">${esc(t.back)}</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
export async function onRequestGet({params}) { return onRequest({request:new Request('https://europe-explorer.org/'+params.lang+SLUG)}) }
