import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/volkach'
const DESTINATION_ID='de-volkach'
const CENTER={lat:'49.8657',lon:'10.2257',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Volkach-06-Marktplatz-2007-gje.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Volkach-06-Marktplatz-2007-gje.jpg","author":"Gerd Eichmann","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const COUNTRY_PATH='/places/germany'
const REGION_PATH='/places/germany/unterfranken'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom+'&lang='+lang}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Dolní Franky",
    "country": "Německo",
    "title": "Volkach – historické vinařské město na Mohanské smyčce | Europe Explorer",
    "description": "Objevte Volkach: renesanční radnici, historické náměstí, franské vinice a poutní kostel Maria im Weingarten s Madonou od Riemenschneidera.",
    "kicker": "Dolní Franky · historické město ve vinařské krajině Mohanské smyčky",
    "lead": "Volkach spojuje středověké obchodní město, renesanční náměstí a vinice, nad nimiž stojí poutní kostel se slavným dílem Tilmanа Riemenschneidera.",
    "support": "Prozkoumejte historické centrum, náměstí i okolní vinice a památky na mapě Europe Exploreru.",
    "cta": "Objevit Volkach na mapě",
    "storyTitle": "Město, které vyrostlo z obchodu a vína",
    "story": "Volkach se v listině z roku 906 objevuje jako sídlo darované klášteru ve Fuldě. Poloha na Mohanské smyčce z něj učinila obchodní a vinařské centrum; roku 1258 už prameny mluví o městě. Na historickém náměstí stojí radnice z roku 1544 s renesančním štítem, hrázděným vyhlašovacím arkýřem a širokým vjezdem, který kdysi vedl do tržnice. Tržní kašna má středověké kořeny a dnešní podobu s Madonou na zeměkouli získala kolem roku 1720. Městský život zachycuje Volkacher Salbuch, právní a obrazová kronika sepsaná písařem Niklasem Brobstem roku 1504. Za centrem se mezi vinicemi zvedá poutní kostel Maria im Weingarten, poprvé připomínaný roku 1158. Uvnitř uchovává slavnou Růžencovou Madonu Tilmanа Riemenschneidera z roku 1524. Volkach spojuje obchodní dějiny, vinařskou krajinu a pozdně gotické umění.",
    "factLabel": "Věděli jste?",
    "fact": "Volkacher Salbuch z roku 1504 je bohatě ilustrovanou kronikou městských práv a života tehdejších obyvatel.",
    "alt": "Historické tržiště a radnice ve Volkachu",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Unterfranken",
    "country": "Deutschland",
    "title": "Volkach – historische Weinstadt an der Mainschleife | Europe Explorer",
    "description": "Entdecke Volkach mit Renaissance-Rathaus, historischem Marktplatz, fränkischen Weinbergen und der Wallfahrtskirche Maria im Weingarten.",
    "kicker": "Unterfranken · historische Stadt im Weinland an der Mainschleife",
    "lead": "Volkach vereint eine alte Handelsstadt, einen Renaissance-Marktplatz und Weinberge, über denen eine Wallfahrtskirche mit Riemenschneiders berühmtem Werk steht.",
    "support": "Erkunde Altstadt, Marktplatz, Weinberge und Sehenswürdigkeiten direkt auf der Europe-Explorer-Karte.",
    "cta": "Volkach auf der Karte entdecken",
    "storyTitle": "Eine Stadt, geprägt von Handel und Wein",
    "story": "Volkach wird 906 als Siedlung erwähnt, die dem Kloster Fulda übertragen wurde. Die Lage an der Mainschleife machte den Ort zum Handels- und Weinbauzentrum; 1258 wird er als Stadt bezeichnet. Am Marktplatz steht das Rathaus von 1544 mit Renaissancegiebel, Fachwerk-Verkünd-Erker und breiter Toreinfahrt zur einstigen Markthalle. Der Marktbrunnen hat spätmittelalterliche Wurzeln; seine heutige Gestalt mit Madonna auf der Weltkugel entstand um 1720. Das Volkacher Salbuch, eine Rechts- und Bildchronik des Stadtschreibers Niklas Brobst, bewahrt Einblicke ins Leben. Zwischen Weinbergen erhebt sich Maria im Weingarten, eine Wallfahrtskirche, erstmals 1158 erwähnt. Sie beherbergt Riemenschneiders Rosenkranzmadonna von 1524. Volkach verbindet Handel, Weinlandschaft und spätgotische Kunst.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Volkacher Salbuch von 1504 ist eine reich illustrierte Chronik des Stadtrechts und des damaligen Alltags.",
    "alt": "Historischer Marktplatz und Rathaus in Volkach",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_US",
    "region": "Lower Franconia",
    "country": "Germany",
    "title": "Volkach – historic wine town on the Main loop | Europe Explorer",
    "description": "Explore Volkach’s Renaissance town hall, historic market square, Franconian vineyards and Maria im Weingarten pilgrimage church.",
    "kicker": "Lower Franconia · historic town amid the vineyards of the Main loop",
    "lead": "Volkach brings together a medieval trading town, a Renaissance market square and vineyards crowned by a pilgrimage church with a celebrated Riemenschneider sculpture.",
    "support": "Explore the old town, market square, vineyards and landmarks directly on the Europe Explorer map.",
    "cta": "Explore Volkach on the map",
    "storyTitle": "A town shaped by trade and wine",
    "story": "Volkach appears in a 906 charter as a settlement granted to Fulda Abbey. Its position beside the Main loop helped it grow into a wine-growing and trading centre; by 1258, records call it a town. The square is anchored by the 1544 town hall, with a Renaissance gable, timber-framed proclamation bay and broad entrance once leading to the market hall. The market fountain has late-medieval origins; its present form, with a Madonna on a globe, dates from around 1720. The Volkacher Salbuch, an illustrated record of local law and civic life, was compiled by town clerk Niklas Brobst in 1504. Vineyards lead to Maria im Weingarten pilgrimage church, first mentioned in 1158. Inside is Riemenschneider’s Madonna of the Rosary, carved in 1524. Volkach brings together trade, Franconian vineyards and late-Gothic art.",
    "factLabel": "Did you know?",
    "fact": "The 1504 Volkacher Salbuch is a richly illustrated record of town law and everyday life in the early sixteenth century.",
    "alt": "Historic market square and town hall in Volkach",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baja Franconia",
    "country": "Alemania",
    "title": "Volkach – histórica ciudad vinícola junto al meandro del Main | Europe Explorer",
    "description": "Descubre Volkach: ayuntamiento renacentista, plaza histórica, viñedos francones y la iglesia Maria im Weingarten con la Madonna de Riemenschneider.",
    "kicker": "Baja Franconia · ciudad histórica entre los viñedos del Main",
    "lead": "Volkach reúne una antigua ciudad comercial, una plaza renacentista y viñedos coronados por una iglesia de peregrinación con una obra célebre de Riemenschneider.",
    "support": "Explora el casco antiguo, la plaza, los viñedos y sus monumentos en el mapa de Europe Explorer.",
    "cta": "Descubrir Volkach en el mapa",
    "storyTitle": "Una ciudad marcada por el comercio y el vino",
    "story": "Volkach aparece en un documento de 906 como población cedida a la abadía de Fulda. Su ubicación junto al meandro del Main favoreció el comercio y el vino; en 1258 ya figura como ciudad. La plaza está presidida por el ayuntamiento de 1544, con frontón renacentista, mirador entramado para anunciar noticias y entrada a la antigua lonja. La fuente del mercado tiene raíces medievales y su forma actual, con una Madonna sobre el globo, se configuró hacia 1720. El Volkacher Salbuch, crónica de leyes y vida municipal, fue redactado en 1504 por el escribano Niklas Brobst. Entre viñedos se alza Maria im Weingarten, iglesia de peregrinación mencionada en 1158. Conserva la Madonna del Rosario de Tilman Riemenschneider, tallada en 1524. Volkach reúne comercio, paisaje vinícola y arte gótico tardío.",
    "factLabel": "¿Sabías que…?",
    "fact": "El Volkacher Salbuch de 1504 es una crónica ilustrada de las leyes municipales y de la vida cotidiana de la época.",
    "alt": "Plaza histórica y ayuntamiento de Volkach",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Basse-Franconie",
    "country": "Allemagne",
    "title": "Volkach – ville viticole historique sur la boucle du Main | Europe Explorer",
    "description": "Découvrez Volkach, son hôtel de ville Renaissance, sa place historique, ses vignobles franconiens et l’église Maria im Weingarten.",
    "kicker": "Basse-Franconie · ville historique au cœur des vignobles du Main",
    "lead": "Volkach associe une ancienne cité marchande, une place Renaissance et des vignes dominées par une église de pèlerinage abritant une œuvre célèbre de Riemenschneider.",
    "support": "Explorez la vieille ville, la place, les vignobles et les monuments sur la carte Europe Explorer.",
    "cta": "Découvrir Volkach sur la carte",
    "storyTitle": "Une ville façonnée par le commerce et le vin",
    "story": "Volkach apparaît en 906 comme une localité donnée à l’abbaye de Fulda. Sa situation au bord de la boucle du Main en fit un centre du commerce et de la viticulture ; en 1258, elle est déjà désignée comme ville. La place est dominée par l’hôtel de ville de 1544, avec son pignon Renaissance, son balcon à colombages pour les annonces et sa large entrée menant autrefois à la halle. La fontaine du marché remonte au Moyen Âge tardif ; sa forme actuelle, avec une Madone sur le globe, date d’environ 1720. Le Volkacher Salbuch, chronique municipale illustrée, fut rédigé en 1504 par le greffier Niklas Brobst. Au milieu des vignes se dresse Maria im Weingarten, église de pèlerinage mentionnée dès 1158. Elle abrite la Madone du Rosaire sculptée par Tilman Riemenschneider en 1524. Volkach associe commerce, vignes franconiennes et art gothique tardif.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Volkacher Salbuch de 1504 est une chronique illustrée des lois municipales et de la vie quotidienne d’autrefois.",
    "alt": "Place historique et hôtel de ville de Volkach",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Bassa Franconia",
    "country": "Germania",
    "title": "Volkach – città vinicola storica lungo l’ansa del Meno | Europe Explorer",
    "description": "Scopri Volkach con il municipio rinascimentale, la piazza storica, i vigneti franconi e la chiesa Maria im Weingarten.",
    "kicker": "Bassa Franconia · città storica tra i vigneti del Meno",
    "lead": "Volkach unisce un’antica città commerciale, una piazza rinascimentale e vigneti dominati da una chiesa di pellegrinaggio con una celebre opera di Riemenschneider.",
    "support": "Esplora il centro storico, la piazza, i vigneti e i monumenti sulla mappa Europe Explorer.",
    "cta": "Scopri Volkach sulla mappa",
    "storyTitle": "Una città plasmata dal commercio e dal vino",
    "story": "Volkach compare nel 906 come insediamento donato all’abbazia di Fulda. La posizione lungo l’ansa del Meno ne favorì il commercio e la viticoltura; nel 1258 le fonti lo definiscono città. La piazza è dominata dal municipio del 1544, con frontone rinascimentale, balcone a graticcio per gli annunci e ingresso all’antico mercato coperto. La fontana del mercato ha origini medievali e la forma attuale, con la Madonna sopra il globo, risale circa al 1720. Il Volkacher Salbuch, cronaca illustrata delle leggi e della vita civica, fu redatto nel 1504 dal cancelliere Niklas Brobst. Tra i vigneti sorge Maria im Weingarten, chiesa di pellegrinaggio citata nel 1158. Conserva la Madonna del Rosario di Tilman Riemenschneider, scolpita nel 1524. Volkach unisce commercio, paesaggio francone e arte tardogotica.",
    "factLabel": "Lo sapevi?",
    "fact": "Il Volkacher Salbuch del 1504 è una cronaca illustrata delle leggi cittadine e della vita quotidiana dell’epoca.",
    "alt": "Piazza storica e municipio di Volkach",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Neder-Franken",
    "country": "Duitsland",
    "title": "Volkach – historische wijnstad aan de Mainlus | Europe Explorer",
    "description": "Ontdek Volkach met renaissance-stadhuis, historisch marktplein, Frankische wijngaarden en de bedevaartskerk Maria im Weingarten.",
    "kicker": "Neder-Franken · historische stad tussen de wijngaarden aan de Mainlus",
    "lead": "Volkach combineert een oude handelsstad, een renaissance-marktplein en wijngaarden met daarboven een bedevaartskerk met een beroemd beeldhouwwerk van Riemenschneider.",
    "support": "Verken de oude stad, het marktplein, de wijngaarden en bezienswaardigheden op de Europe Explorer-kaart.",
    "cta": "Ontdek Volkach op de kaart",
    "storyTitle": "Een stad gevormd door handel en wijn",
    "story": "Volkach wordt in 906 genoemd als nederzetting die aan de abdij van Fulda werd geschonken. Door de ligging aan de Mainlus groeide het uit tot handels- en wijnbouwcentrum; in 1258 wordt het al een stad genoemd. Op het marktplein staat het stadhuis uit 1544, met renaissancegevel, vakwerk-erker voor bekendmakingen en een brede doorgang naar de vroegere markthal. De marktfontein heeft laatmiddeleeuwse wortels; de huidige vorm met Maria op een wereldbol ontstond rond 1720. Het Volkacher Salbuch, een geïllustreerde kroniek van recht en burgerleven, werd in 1504 opgesteld door stadsschrijver Niklas Brobst. Tussen de wijngaarden ligt Maria im Weingarten, bedevaartskerk die in 1158 wordt vermeld. Daar staat Riemenschneiders Rozenkransmadonna uit 1524. Volkach verbindt handel, Frankisch wijnland en laatgotische kunst.",
    "factLabel": "Wist je dat?",
    "fact": "Het Volkacher Salbuch uit 1504 is een rijk geïllustreerde kroniek van stadsrecht en het dagelijkse leven van toen.",
    "alt": "Historisch marktplein en stadhuis in Volkach",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequest({request}) {
 const url=new URL(request.url),lang=url.pathname.split('/')[1]
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404})
 const t=T[lang],canonical=SITE+'/'+lang+SLUG
 const alts=SUPPORTED.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'
 const languages=SUPPORTED.map(c=>'<a href="/'+c+SLUG+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('')
 const ld=[{'@context':'https://schema.org','@type':'City',name:'Volkach',description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:CENTER.lat,longitude:CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Volkach',item:canonical}]}]
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}">${alts}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script><style>
:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#101c2b;color:#e9edf0;font:16px/1.6 system-ui,sans-serif}.shell{max-width:1500px;margin:auto}.topbar{padding:20px 5%;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #293b4c}.brand{color:#f4f1e9;text-decoration:none;font-weight:800;letter-spacing:2px}.languages{display:flex;gap:8px;flex-wrap:wrap}.languages a{color:#9aabb7;text-decoration:none;font:11px monospace;padding:6px}.languages .active{color:#f2a65a}.hero{padding:44px 7%;background:linear-gradient(120deg,#142334,#20394d)}.crumb{color:#f2a65a;font:11px monospace;margin-bottom:20px}.crumb a{color:inherit}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:38px;align-items:center}.kicker{color:#9aabb7;font:11px monospace;text-transform:uppercase;letter-spacing:1px}.hero h1{font-size:clamp(42px,6vw,74px);line-height:1.05;margin:18px 0;color:#f4f1e9}.lead{font-size:20px;line-height:1.65}.map-support{color:#e3ad72;line-height:1.6}.cta{display:inline-block;margin-top:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:700;min-height:52px}.photo{display:block;width:100%;height:auto;max-height:none;object-fit:contain}.photo-credit{font-size:12px;color:#aab8c2;margin-top:8px}.photo-credit a{color:#e3ad72}.story{max-width:1000px;margin:auto;padding:55px 25px}.story h2{font-size:30px;color:#f4f1e9}.story p{line-height:1.9;color:#b9c6cf}.fact{margin-top:24px;padding:20px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f}.discovery{padding:35px 5%}.foot{padding:25px 5%;border-top:1px solid #293b4c;color:#81919d}.foot a{color:#c4d0d7}@media(max-width:800px){.hero{padding:32px 22px}.hero-grid{grid-template-columns:1fr;gap:22px}.cta{display:block;text-align:center}.story{padding:35px 22px}.topbar{flex-direction:column;gap:18px}.photo{width:100%}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languages}</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}${COUNTRY_PATH}">${esc(t.country)}</a> · <a href="/${lang}${REGION_PATH}">${esc(t.region)}</a> · <span aria-current="page">Volkach</span></nav><div class="hero-grid"><div><div class="kicker">${esc(t.kicker)}</div><h1>Volkach</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><div><img class="hero-photo photo" src="${PHOTO.src}" alt="${esc(t.alt)}" width="600" height="800" fetchpriority="high"><p class="photo-credit">© ${PHOTO.author} · <a href="${PHOTO.filePage}">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}">${PHOTO.license}</a></p></div></div></section><section class="story"><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></section><section class="discovery">${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${COUNTRY_PATH}">${esc(t.back)}</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
export async function onRequestGet({params}) { return onRequest({request:new Request('https://europe-explorer.org/'+params.lang+SLUG)}) }
