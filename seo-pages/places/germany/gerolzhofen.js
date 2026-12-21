import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/gerolzhofen'
const DESTINATION_ID='de-gerolzhofen'
const CENTER={lat:'49.900917',lon:'10.349833',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Gerolzhofen,_Marktplatz_und_Kirche_St._Maria_de_Rosario_und_St._Regiswindis.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Gerolzhofen,_Marktplatz_und_Kirche_St._Maria_de_Rosario_und_St._Regiswindis.jpg","author":"Dguendel","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0/"}
const COUNTRY_PATH='/places/germany'
const REGION_PATH='/places/germany/unterfranken'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom+'&lang='+lang}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Dolní Franky",
    "country": "Německo",
    "title": "Gerolzhofen – historické město Steigerwaldu | Europe Explorer",
    "description": "Objevte Gerolzhofen: Steigerwalddom, renesanční radnici, středověké hradby, městská muzea a zelené okolí Steigerwaldu.",
    "kicker": "Dolní Franky · historické město na okraji Steigerwaldu",
    "lead": "Gerolzhofen spojuje výrazné historické centrum, gotický kostel, renesanční radnici a příjemnou krajinu jižních Dolních Frank.",
    "support": "Prozkoumejte náměstí, městské památky i okolní krajinu na mapě Europe Exploreru.",
    "cta": "Objevit Gerolzhofen na mapě",
    "storyTitle": "Město s dlouhou historií a dvojitým prstencem hradeb",
    "story": "Gerolzhofen leží na severním okraji Steigerwaldu v jižních Dolních Frankách. Jeho jméno se odvozuje od „Geroldova dvora“ a písemné dějiny sahají více než dvanáct století zpět. Osídlení v 8. století dokládá darovací listina spojovaná s klášterem Fulda; roku 1350 se město stalo sídlem archidiakonátu. Historické centrum dodnes připomíná středověké městské opevnění: dvě soustředné linie hradeb, věže a úzké ulice vytvářejí charakteristický půdorys. Na náměstí stojí stará radnice a nad městskými střechami se zvedá Steigerwalddom, farní kostel Panny Marie a svaté Regiswindis. Městská muzea vyprávějí příběhy školství i šicího stroje, který se stal světovým technickým fenoménem. Gerolzhofen je zároveň výchozím bodem k zeleným stezkám, vinicím a vesnicím Steigerwaldu.",
    "factLabel": "Věděli jste?",
    "fact": "Městské opevnění tvoří dva prstence hradeb; vnitřní středověká linie vznikala od 14. století.",
    "alt": "Historické náměstí Gerolzhofenu s kostelem a městskou zástavbou",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Unterfranken",
    "country": "Deutschland",
    "title": "Gerolzhofen – historische Stadt am Steigerwald | Europe Explorer",
    "description": "Entdecke Gerolzhofen mit Steigerwalddom, Renaissance-Rathaus, mittelalterlichem Mauerring, Museen und grüner Steigerwald-Umgebung.",
    "kicker": "Unterfranken · historische Stadt am Rand des Steigerwalds",
    "lead": "Gerolzhofen verbindet eine markante Altstadt, eine gotische Kirche, ein Renaissance-Rathaus und die Landschaft im südlichen Unterfranken.",
    "support": "Erkunde Marktplatz, Sehenswürdigkeiten und die Umgebung direkt auf der Europe-Explorer-Karte.",
    "cta": "Gerolzhofen auf der Karte entdecken",
    "storyTitle": "Eine Stadt mit langer Geschichte und doppeltem Mauerring",
    "story": "Gerolzhofen liegt am nördlichen Rand des Steigerwalds im südlichen Unterfranken. Der Name geht auf den „Hof des Gerold“ zurück; die schriftliche Geschichte reicht mehr als zwölf Jahrhunderte zurück. Eine Schenkungsurkunde aus dem 8. Jahrhundert verbindet die Siedlung mit dem Kloster Fulda, 1350 wurde Gerolzhofen Sitz eines Archidiakonats. Die Altstadt bewahrt Spuren ihrer mittelalterlichen Befestigung: Zwei konzentrische Mauerringe, Türme und enge Gassen prägen den historischen Grundriss. Am Marktplatz steht das alte Rathaus, über den Dächern erhebt sich der Steigerwalddom, die Stadtpfarrkirche Mariens und der heiligen Regiswindis. Die Museen erzählen von Schulgeschichte und der Nähmaschine, die zu einem weltweiten technischen Erfolg wurde. Zugleich ist Gerolzhofen ein Ausgangspunkt für grüne Wege, Weinberge und Dörfer im Steigerwald.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Stadtbefestigung besitzt zwei Mauerringe; die innere mittelalterliche Linie entstand ab dem 14. Jahrhundert.",
    "alt": "Historischer Marktplatz von Gerolzhofen mit Kirche und Altstadthäusern",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_US",
    "region": "Lower Franconia",
    "country": "Germany",
    "title": "Gerolzhofen – historic town on the Steigerwald | Europe Explorer",
    "description": "Explore Gerolzhofen, with its Steigerwalddom, Renaissance town hall, medieval walls, local museums and green Steigerwald surroundings.",
    "kicker": "Lower Franconia · historic town on the edge of the Steigerwald",
    "lead": "Gerolzhofen brings together a distinctive old town, a Gothic church, a Renaissance town hall and the landscape of southern Lower Franconia.",
    "support": "Explore the market square, landmarks and surrounding countryside on the Europe Explorer map.",
    "cta": "Explore Gerolzhofen on the map",
    "storyTitle": "A town shaped by centuries and a double ring of walls",
    "story": "Gerolzhofen lies on the northern edge of the Steigerwald in southern Lower Franconia. Its name is linked to the „court of Gerold“, and its written history reaches back more than twelve centuries. An eighth-century donation record connects the settlement with Fulda Abbey; in 1350 the town became the seat of an archdeaconry. The old centre still reflects its medieval fortifications: two concentric rings of walls, towers and narrow streets give it a distinctive plan. The historic town hall stands on the market square, while the Steigerwalddom rises above the rooftops—a parish church dedicated to Mary and Saint Regiswindis. Local museums tell stories of education and of the sewing machine, a technology that became a worldwide success. Gerolzhofen is also a gateway to green trails, vineyards and villages across the Steigerwald.",
    "factLabel": "Did you know?",
    "fact": "The town’s fortifications include two rings of walls; the inner medieval line dates from the fourteenth century onward.",
    "alt": "Gerolzhofen’s historic market square with church and old-town buildings",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baja Franconia",
    "country": "Alemania",
    "title": "Gerolzhofen – ciudad histórica junto al Steigerwald | Europe Explorer",
    "description": "Descubre Gerolzhofen, con su Steigerwalddom, ayuntamiento renacentista, murallas medievales, museos y entorno verde del Steigerwald.",
    "kicker": "Baja Franconia · ciudad histórica al borde del Steigerwald",
    "lead": "Gerolzhofen reúne un casco histórico singular, una iglesia gótica, un ayuntamiento renacentista y el paisaje del sur de Baja Franconia.",
    "support": "Explora la plaza, los monumentos y el entorno en el mapa de Europe Explorer.",
    "cta": "Descubrir Gerolzhofen en el mapa",
    "storyTitle": "Una ciudad de larga historia y doble muralla",
    "story": "Gerolzhofen se encuentra en el extremo norte del Steigerwald, en el sur de Baja Franconia. Su nombre se relaciona con la „corte de Gerold“ y su historia escrita se remonta a más de doce siglos. Un documento de donación del siglo VIII vincula el asentamiento con la abadía de Fulda; en 1350 la ciudad se convirtió en sede de un archidiaconado. El casco antiguo conserva huellas de sus defensas medievales: dos anillos concéntricos de murallas, torres y calles estrechas definen su trazado. En la plaza se encuentra el antiguo ayuntamiento y sobre los tejados se alza el Steigerwalddom, iglesia parroquial dedicada a María y santa Regiswindis. Los museos locales cuentan historias de la escuela y de la máquina de coser, una innovación que alcanzó fama mundial. Gerolzhofen también sirve de puerta a senderos verdes, viñedos y pueblos del Steigerwald.",
    "factLabel": "¿Sabías que…?",
    "fact": "Las fortificaciones de la ciudad tienen dos anillos de murallas; la línea medieval interior se remonta al siglo XIV.",
    "alt": "Plaza histórica de Gerolzhofen con iglesia y edificios antiguos",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Basse-Franconie",
    "country": "Allemagne",
    "title": "Gerolzhofen – ville historique aux portes du Steigerwald | Europe Explorer",
    "description": "Découvrez Gerolzhofen, son Steigerwalddom, son hôtel de ville Renaissance, ses remparts médiévaux, ses musées et le paysage verdoyant du Steigerwald.",
    "kicker": "Basse-Franconie · ville historique en bordure du Steigerwald",
    "lead": "Gerolzhofen associe un centre ancien remarquable, une église gothique, un hôtel de ville Renaissance et les paysages du sud de la Basse-Franconie.",
    "support": "Explorez la place, les monuments et les environs sur la carte Europe Explorer.",
    "cta": "Découvrir Gerolzhofen sur la carte",
    "storyTitle": "Une ville ancienne protégée par une double enceinte",
    "story": "Gerolzhofen se situe au nord du Steigerwald, dans le sud de la Basse-Franconie. Son nom est lié à la „cour de Gerold“ et son histoire écrite remonte à plus de douze siècles. Un acte de donation du VIIIe siècle associe le lieu à l’abbaye de Fulda ; en 1350, la ville devient le siège d’un archidiaconé. Le centre ancien conserve les traces de ses fortifications médiévales : deux enceintes concentriques, des tours et des ruelles dessinent un plan singulier. L’ancien hôtel de ville occupe la place du marché et le Steigerwalddom domine les toits, église paroissiale dédiée à Marie et à sainte Regiswindis. Les musées racontent l’histoire de l’école et celle de la machine à coudre, devenue une réussite technique mondiale. Gerolzhofen ouvre aussi sur des chemins verdoyants, des vignobles et les villages du Steigerwald.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les fortifications comportent deux enceintes ; la ligne médiévale intérieure remonte au XIVe siècle.",
    "alt": "Place historique de Gerolzhofen, son église et les maisons anciennes",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Bassa Franconia",
    "country": "Germania",
    "title": "Gerolzhofen – città storica ai margini dello Steigerwald | Europe Explorer",
    "description": "Scopri Gerolzhofen con lo Steigerwalddom, il municipio rinascimentale, le mura medievali, i musei e il verde dello Steigerwald.",
    "kicker": "Bassa Franconia · città storica ai margini dello Steigerwald",
    "lead": "Gerolzhofen unisce un centro storico caratteristico, una chiesa gotica, un municipio rinascimentale e il paesaggio della Franconia meridionale.",
    "support": "Esplora la piazza, i monumenti e i dintorni sulla mappa Europe Explorer.",
    "cta": "Scopri Gerolzhofen sulla mappa",
    "storyTitle": "Una città antica con una doppia cinta muraria",
    "story": "Gerolzhofen si trova sul margine settentrionale dello Steigerwald, nella Franconia meridionale. Il nome è legato alla „corte di Gerold“ e la storia documentata risale a oltre dodici secoli fa. Un atto di donazione dell’VIII secolo collega l’insediamento all’abbazia di Fulda; nel 1350 la città divenne sede di un arcidiaconato. Il centro conserva tracce delle fortificazioni medievali: due cerchie concentriche di mura, torri e vicoli definiscono un impianto riconoscibile. Sulla piazza si trova il vecchio municipio, mentre lo Steigerwalddom domina i tetti: la chiesa parrocchiale dedicata a Maria e a santa Regiswindis. I musei raccontano la storia della scuola e della macchina da cucire, un’innovazione diventata un successo mondiale. Gerolzhofen è anche punto di partenza per sentieri verdi, vigneti e villaggi dello Steigerwald.",
    "factLabel": "Lo sapevi?",
    "fact": "Le fortificazioni hanno due cerchie di mura; la linea medievale interna risale al XIV secolo.",
    "alt": "Piazza storica di Gerolzhofen con chiesa e case del centro",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Neder-Franken",
    "country": "Duitsland",
    "title": "Gerolzhofen – historische stad aan de Steigerwald | Europe Explorer",
    "description": "Ontdek Gerolzhofen met de Steigerwalddom, het renaissance-stadhuis, middeleeuwse stadsmuren, musea en het groene Steigerwald.",
    "kicker": "Neder-Franken · historische stad aan de rand van de Steigerwald",
    "lead": "Gerolzhofen combineert een karakteristieke oude stad, een gotische kerk, een renaissance-stadhuis en het landschap van Zuid-Neder-Franken.",
    "support": "Verken het marktplein, monumenten en de omgeving op de Europe Explorer-kaart.",
    "cta": "Ontdek Gerolzhofen op de kaart",
    "storyTitle": "Een stad met een lange geschiedenis en dubbele muren",
    "story": "Gerolzhofen ligt aan de noordrand van de Steigerwald in Zuid-Neder-Franken. De naam verwijst naar het „hof van Gerold“ en de geschreven geschiedenis gaat meer dan twaalf eeuwen terug. Een schenkingsakte uit de achtste eeuw verbindt de nederzetting met de abdij van Fulda; in 1350 werd de stad zetel van een aartsdiakonaat. De oude binnenstad bewaart sporen van haar middeleeuwse verdediging: twee concentrische ringen muren, torens en smalle straatjes geven haar een herkenbare structuur. Op het marktplein staat het oude stadhuis en boven de daken rijst de Steigerwalddom, de parochiekerk gewijd aan Maria en de heilige Regiswindis. Musea vertellen over de schoolgeschiedenis en de naaimachine, een techniek die wereldwijd succes kreeg. Gerolzhofen is ook een vertrekpunt voor groene wandelroutes, wijngaarden en dorpen in de Steigerwald.",
    "factLabel": "Wist je dat?",
    "fact": "De stadsverdediging bestaat uit twee murenringen; de middeleeuwse binnenste ring dateert vanaf de veertiende eeuw.",
    "alt": "Historisch marktplein van Gerolzhofen met kerk en oude gebouwen",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequest({request}) {
 const url=new URL(request.url),lang=url.pathname.split('/')[1]
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404})
 const t=T[lang],canonical=SITE+'/'+lang+SLUG
 const alts=SUPPORTED.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'
 const languages=SUPPORTED.map(c=>'<a href="/'+c+SLUG+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('')
 const ld=[{'@context':'https://schema.org','@type':'City',name:'Gerolzhofen',description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:CENTER.lat,longitude:CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Gerolzhofen',item:canonical}]}]
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}">${alts}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script><style>
:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#101c2b;color:#e9edf0;font:16px/1.6 system-ui,sans-serif}.shell{max-width:1500px;margin:auto}.topbar{padding:20px 5%;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #293b4c}.brand{color:#f4f1e9;text-decoration:none;font-weight:800;letter-spacing:2px}.languages{display:flex;gap:8px;flex-wrap:wrap}.languages a{color:#9aabb7;text-decoration:none;font:11px monospace;padding:6px}.languages .active{color:#f2a65a}.hero{padding:44px 7%;background:linear-gradient(120deg,#142334,#20394d)}.crumb{color:#f2a65a;font:11px monospace;margin-bottom:20px}.crumb a{color:inherit}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:38px;align-items:center}.kicker{color:#9aabb7;font:11px monospace;text-transform:uppercase;letter-spacing:1px}.hero h1{font-size:clamp(42px,6vw,74px);line-height:1.05;margin:18px 0;color:#f4f1e9}.lead{font-size:20px;line-height:1.65}.map-support{color:#e3ad72;line-height:1.6}.cta{display:inline-block;margin-top:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:700;min-height:52px}.photo{display:block;width:100%;height:auto;max-height:none;object-fit:contain}.photo-credit{font-size:12px;color:#aab8c2;margin-top:8px}.photo-credit a{color:#e3ad72}.story{max-width:1000px;margin:auto;padding:55px 25px}.story h2{font-size:30px;color:#f4f1e9}.story p{line-height:1.9;color:#b9c6cf}.fact{margin-top:24px;padding:20px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f}.discovery{padding:35px 5%}.foot{padding:25px 5%;border-top:1px solid #293b4c;color:#81919d}.foot a{color:#c4d0d7}@media(max-width:800px){.hero{padding:32px 22px}.hero-grid{grid-template-columns:1fr;gap:22px}.cta{display:block;text-align:center}.story{padding:35px 22px}.topbar{flex-direction:column;gap:18px}.photo{width:100%}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languages}</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}${COUNTRY_PATH}">${esc(t.country)}</a> · <a href="/${lang}${REGION_PATH}">${esc(t.region)}</a> · <span aria-current="page">Gerolzhofen</span></nav><div class="hero-grid"><div><div class="kicker">${esc(t.kicker)}</div><h1>Gerolzhofen</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><div><img class="hero-photo photo" src="${PHOTO.src}" alt="${esc(t.alt)}" width="600" height="800" fetchpriority="high"><p class="photo-credit">© ${PHOTO.author} · <a href="${PHOTO.filePage}">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}">${PHOTO.license}</a></p></div></div></section><section class="story"><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></section><section class="discovery">${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${COUNTRY_PATH}">${esc(t.back)}</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
export async function onRequestGet({params}) { return onRequest({request:new Request('https://europe-explorer.org/'+params.lang+SLUG)}) }
