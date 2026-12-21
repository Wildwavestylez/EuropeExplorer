import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/neustadt-an-der-aisch'
const DESTINATION_ID='de-neustadt-an-der-aisch'
const CENTER={lat:'49.5795',lon:'10.6113',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Neustadt%20an%20der%20Aisch%2C%20Marktplatz%201-001.jpg?width=1800',filePage:'https://commons.wikimedia.org/wiki/File:Neustadt_an_der_Aisch,_Marktplatz_1-001.jpg',author:'Tilman2007',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'}
const REGION_PATH='/places/germany/mittelfranken'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Střední Franky",
    "country": "Německo",
    "title": "Neustadt an der Aisch – historické město Aischgrundu | Europe Explorer",
    "description": "Objevte Neustadt an der Aisch: franské historické centrum, středověké městské hradby, Nürnberger Tor, zámky a tradici aischgrundského kapra.",
    "kicker": "Střední Franky · město starých bran, zámků a kapří tradice",
    "lead": "Neustadt an der Aisch spojuje historické obchodní město s poklidnou krajinou údolí Aisch. Staré hradby, Nürnberger Tor, zámecké areály a barokní radnice vytvářejí osobitou atmosféru frankonského centra.",
    "support": "Prozkoumejte historické centrum Neustadtu, jeho památky i krajinu Aischgrundu na mapě Europe Exploreru.",
    "cta": "Objevit Neustadt na mapě",
    "storyTitle": "Město na starých cestách, mezi hradbami a rybníky",
    "story": "Kořeny Neustadtu an der Aisch sahají do více než dvanácti století historie. Starší osada Riedfeld ležela na severním břehu řeky Aisch; norimberští purkrabí z rodu Hohenzollernů pak založili nové město na protějším břehu a rozvíjeli je jako obchodní a správní centrum. Středověké opevnění, jehož součástí bývalo šestnáct věží, dodnes připomínají zbytky hradeb a Nürnberger Tor. V areálu Starého zámku, spojeného s markraběcí minulostí, dnes sídlí muzea včetně Aischgründer Karpfenmuseum, které představuje dlouhou tradici chovu kaprů v místních rybnících. Nový zámek vznikal v letech 1575–1626 a jeho stavba na 643 dubových pilotách chránila budovu před vlhkostí údolí. Na náměstí stojí barokní radnice s mechanickým kozlem, městským symbolem, který se každý den v poledne rozezní a pohybuje na věži. Neustadt tak vypráví příběh Franků, obchodních cest, řemesel i krajiny, kde se historické město přirozeně potkává s cyklostezkami, zelení a rybničním hospodářstvím.",
    "factLabel": "Věděli jste?",
    "fact": "Nový zámek byl kvůli vlhkému podloží vystavěn na 643 dubových pilotech.",
    "alt": "Historické náměstí v Neustadt an der Aisch s charakteristickou městskou zástavbou",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Mittelfranken",
    "country": "Deutschland",
    "title": "Neustadt an der Aisch – historische Stadt im Aischgrund | Europe Explorer",
    "description": "Entdecke Neustadt an der Aisch mit mittelalterlicher Stadtmauer, Nürnberger Tor, Schlossanlagen, historischem Marktplatz und der Aischgründer Karpfentradition.",
    "kicker": "Mittelfranken · Stadt der Tore, Schlösser und Karpfentradition",
    "lead": "Neustadt an der Aisch verbindet eine traditionsreiche Handelsstadt mit der ruhigen Landschaft des Aischtals. Stadtmauer, Nürnberger Tor, Schlossanlagen und das barocke Rathaus prägen das fränkische Zentrum.",
    "support": "Erkunde Neustadts historische Altstadt, ihre Sehenswürdigkeiten und die Landschaft des Aischgrunds auf der Europe-Explorer-Karte.",
    "cta": "Neustadt auf der Karte entdecken",
    "storyTitle": "Eine Stadt an alten Handelswegen zwischen Mauern und Weihern",
    "story": "Neustadt an der Aisch blickt auf mehr als zwölf Jahrhunderte Geschichte zurück. Die ältere Siedlung Riedfeld lag am Nordufer der Aisch; die Nürnberger Burggrafen aus dem Haus Hohenzollern gründeten später auf der gegenüberliegenden Seite eine neue Stadt und entwickelten sie zu einem Handels- und Verwaltungszentrum. Von der mittelalterlichen Befestigung, die einst sechzehn Türme umfasste, sind Teile der Stadtmauer und das Nürnberger Tor erhalten. Im Alten Schloss, das mit der markgräflichen Vergangenheit verbunden ist, befinden sich heute Museen, darunter das Aischgründer Karpfenmuseum zur langen Tradition der Karpfenzucht in den Weihern der Region. Das Neue Schloss entstand zwischen 1575 und 1626; sein Fundament aus 643 Eichenpfählen sollte das Gebäude vor der Feuchtigkeit des Aischtals schützen. Am Marktplatz steht das barocke Rathaus mit dem Geißbock, dem Wahrzeichen der Stadt, der sich täglich um zwölf Uhr auf dem Turm bewegt und meckert. Neustadt erzählt so von fränkischen Handelswegen, Handwerk und Residenzgeschichte ebenso wie von einer Landschaft, in der Radwege, Grünflächen und Teichwirtschaft das historische Stadtbild ergänzen.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Neue Schloss wurde wegen des feuchten Untergrunds auf 643 Eichenpfählen errichtet.",
    "alt": "Historischer Marktplatz in Neustadt an der Aisch mit charakteristischer Stadtarchitektur",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_US",
    "region": "Middle Franconia",
    "country": "Germany",
    "title": "Neustadt an der Aisch – historic town of the Aischgrund | Europe Explorer",
    "description": "Explore Neustadt an der Aisch, with medieval walls, the Nürnberger Tor, castle buildings, a historic market square and its celebrated carp-farming heritage.",
    "kicker": "Middle Franconia · gates, castles and a centuries-old carp tradition",
    "lead": "Neustadt an der Aisch blends a historic trading town with the peaceful landscapes of the Aisch valley. Medieval walls, the Nürnberger Tor, castle grounds and a Baroque town hall give this Franconian centre its distinctive character.",
    "support": "Explore Neustadt’s historic centre, landmarks and the Aischgrund countryside on the Europe Explorer map.",
    "cta": "Explore Neustadt on the map",
    "storyTitle": "A town shaped by old trade routes, walls and fishponds",
    "story": "Neustadt an der Aisch has more than twelve centuries of history. The older settlement of Riedfeld stood on the north bank of the Aisch; the Nuremberg burgraves of the Hohenzollern family later founded a new town across the river and developed it as a centre of trade and administration. Remains of the medieval fortifications, once marked by sixteen towers, include stretches of town wall and the Nürnberger Tor. The Old Castle, linked to the town’s margravial past, now houses museums, including the Aischgründer Carp Museum, which explores the long tradition of carp farming in the region’s ponds. The New Castle was built between 1575 and 1626, resting on 643 oak piles to protect it from the damp ground of the Aisch valley. On the market square, the Baroque town hall features the Geißbock, the town’s famous billy-goat emblem, which moves and bleats from the tower at noon each day. Neustadt’s story brings together Franconian trade, craftsmanship and courtly history with a landscape of cycling routes, green spaces and traditional pond farming.",
    "factLabel": "Did you know?",
    "fact": "The New Castle stands on 643 oak piles, built to protect it from the valley’s damp ground.",
    "alt": "Historic market square in Neustadt an der Aisch with characteristic town architecture",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Franconia Media",
    "country": "Alemania",
    "title": "Neustadt an der Aisch – ciudad histórica del Aischgrund | Europe Explorer",
    "description": "Descubre Neustadt an der Aisch, con murallas medievales, la puerta de Núremberg, castillos, plaza histórica y tradición de cría de carpas.",
    "kicker": "Franconia Media · puertas, castillos y tradición de la carpa",
    "lead": "Neustadt an der Aisch combina una histórica ciudad comercial con el paisaje tranquilo del valle del Aisch. Las murallas, la Nürnberger Tor, los castillos y el ayuntamiento barroco definen este centro franconio.",
    "support": "Explora el centro histórico de Neustadt, sus monumentos y el paisaje del Aischgrund en el mapa de Europe Explorer.",
    "cta": "Explorar Neustadt en el mapa",
    "storyTitle": "Una ciudad entre antiguas rutas comerciales, murallas y estanques",
    "story": "Neustadt an der Aisch cuenta con más de doce siglos de historia. El asentamiento más antiguo de Riedfeld se encontraba en la orilla norte del Aisch; más tarde, los burgraves de Núremberg de la familia Hohenzollern fundaron una nueva ciudad en la orilla opuesta y la desarrollaron como centro comercial y administrativo. De las fortificaciones medievales, que llegaron a tener dieciséis torres, se conservan tramos de muralla y la Nürnberger Tor. El Castillo Viejo, ligado al pasado de los margraves, alberga hoy museos, incluido el Museo de la Carpa del Aischgrund, dedicado a la larga tradición de criar carpas en los estanques de la región. El Castillo Nuevo se construyó entre 1575 y 1626 sobre 643 pilotes de roble para protegerlo de la humedad del valle. En la plaza del mercado se alza el ayuntamiento barroco, con el Geißbock, símbolo de la ciudad que se mueve y bala desde la torre cada día al mediodía. Neustadt reúne así la historia comercial y artesanal de Franconia con un paisaje de rutas ciclistas, zonas verdes y acuicultura tradicional.",
    "factLabel": "¿Sabías que…?",
    "fact": "El Castillo Nuevo se apoya en 643 pilotes de roble para protegerse de la humedad del valle.",
    "alt": "Plaza histórica de Neustadt an der Aisch con arquitectura urbana característica",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Franconie moyenne",
    "country": "Allemagne",
    "title": "Neustadt an der Aisch – ville historique de l’Aischgrund | Europe Explorer",
    "description": "Découvrez Neustadt an der Aisch et ses remparts médiévaux, la porte de Nuremberg, ses châteaux, sa place historique et sa tradition de pisciculture.",
    "kicker": "Franconie moyenne · portes, châteaux et tradition de la carpe",
    "lead": "Neustadt an der Aisch associe une ancienne ville marchande aux paysages paisibles de la vallée de l’Aisch. Remparts, Nürnberger Tor, châteaux et hôtel de ville baroque donnent à ce centre franconien son caractère singulier.",
    "support": "Explorez le centre historique de Neustadt, ses monuments et les paysages de l’Aischgrund sur la carte Europe Explorer.",
    "cta": "Découvrir Neustadt sur la carte",
    "storyTitle": "Une ville au croisement des routes anciennes, des remparts et des étangs",
    "story": "Neustadt an der Aisch possède plus de douze siècles d’histoire. L’ancien village de Riedfeld se trouvait sur la rive nord de l’Aisch ; les burgraves de Nuremberg, issus de la maison des Hohenzollern, fondèrent ensuite une nouvelle ville sur l’autre rive et en firent un centre commercial et administratif. Des fortifications médiévales, qui comptaient autrefois seize tours, subsistent des portions de remparts et la Nürnberger Tor. L’ancien château, lié au passé des margraves, accueille aujourd’hui des musées, dont le musée de la carpe de l’Aischgrund consacré à la longue tradition piscicole des étangs locaux. Le nouveau château fut construit entre 1575 et 1626 sur 643 pilotis de chêne afin de le protéger de l’humidité de la vallée. Sur la place du marché, l’hôtel de ville baroque abrite le Geißbock, emblème de la ville qui s’anime et bêle depuis la tour chaque jour à midi. Neustadt raconte ainsi le commerce et l’artisanat franconiens, tout en s’inscrivant dans un paysage de pistes cyclables, d’espaces verts et de pisciculture traditionnelle.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le nouveau château repose sur 643 pilotis de chêne, conçus pour le protéger de l’humidité de la vallée.",
    "alt": "Place historique de Neustadt an der Aisch et architecture caractéristique",
    "back": "Retour à l’Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Franconia Media",
    "country": "Germania",
    "title": "Neustadt an der Aisch – città storica dell’Aischgrund | Europe Explorer",
    "description": "Scopri Neustadt an der Aisch con mura medievali, porta di Norimberga, castelli, piazza storica e tradizione dell’allevamento delle carpe.",
    "kicker": "Franconia Media · porte, castelli e tradizione della carpa",
    "lead": "Neustadt an der Aisch unisce una storica città commerciale al paesaggio tranquillo della valle dell’Aisch. Mura medievali, Nürnberger Tor, castelli e municipio barocco caratterizzano questo centro francone.",
    "support": "Esplora il centro storico di Neustadt, i monumenti e il paesaggio dell’Aischgrund sulla mappa Europe Explorer.",
    "cta": "Scopri Neustadt sulla mappa",
    "storyTitle": "Una città tra antiche vie commerciali, mura e stagni",
    "story": "Neustadt an der Aisch vanta oltre dodici secoli di storia. L’insediamento più antico di Riedfeld sorgeva sulla riva settentrionale dell’Aisch; in seguito i burgravi di Norimberga della famiglia Hohenzollern fondarono una nuova città sull’altra riva, trasformandola in un centro commerciale e amministrativo. Delle fortificazioni medievali, che un tempo comprendevano sedici torri, restano tratti delle mura e la Nürnberger Tor. Il Castello Vecchio, legato al passato dei margravi, ospita oggi musei, tra cui il Museo della carpa dell’Aischgrund, dedicato alla lunga tradizione di allevamento nei bacini della regione. Il Castello Nuovo fu costruito tra il 1575 e il 1626 su 643 pali di quercia per proteggerlo dall’umidità del fondovalle. Nella piazza del mercato si trova il municipio barocco con il Geißbock, simbolo cittadino che ogni giorno a mezzogiorno si muove e bela dalla torre. Neustadt racconta così il commercio e l’artigianato franconi, insieme a un paesaggio di piste ciclabili, aree verdi e tradizionale piscicoltura negli stagni.",
    "factLabel": "Lo sapevi?",
    "fact": "Il Castello Nuovo poggia su 643 pali di quercia per proteggersi dall’umidità della valle.",
    "alt": "Piazza storica di Neustadt an der Aisch con architettura caratteristica",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Middel-Franken",
    "country": "Duitsland",
    "title": "Neustadt an der Aisch – historische stad in de Aischgrund | Europe Explorer",
    "description": "Ontdek Neustadt an der Aisch met middeleeuwse stadsmuren, de Nürnberger Tor, kastelen, het historische marktplein en de karperkweektraditie.",
    "kicker": "Middel-Franken · poorten, kastelen en karpertraditie",
    "lead": "Neustadt an der Aisch verbindt een historische handelsstad met het rustige landschap van het Aischdal. Stadsmuren, de Nürnberger Tor, kastelen en het barokke raadhuis geven dit Frankische centrum een eigen karakter.",
    "support": "Verken de historische binnenstad van Neustadt, de bezienswaardigheden en het landschap van de Aischgrund op de Europe Explorer-kaart.",
    "cta": "Ontdek Neustadt op de kaart",
    "storyTitle": "Een stad tussen oude handelsroutes, muren en visvijvers",
    "story": "Neustadt an der Aisch heeft meer dan twaalf eeuwen geschiedenis. De oudere nederzetting Riedfeld lag aan de noordelijke oever van de Aisch; later stichtten de Nürnberger burggraven uit het huis Hohenzollern aan de overkant een nieuwe stad, die uitgroeide tot handels- en bestuurscentrum. Van de middeleeuwse vestingwerken, die ooit zestien torens telden, zijn delen van de stadsmuur en de Nürnberger Tor bewaard gebleven. Het Oude Slot, verbonden met de markgrafelijke geschiedenis, huisvest tegenwoordig musea, waaronder het Aischgründer Karpfenmuseum over de lange traditie van karperkweek in de vijvers van de streek. Het Nieuwe Slot werd tussen 1575 en 1626 gebouwd op 643 eiken palen om het tegen de vochtige bodem van het dal te beschermen. Op het marktplein staat het barokke raadhuis met de Geißbock, het stadsymbool dat dagelijks om twaalf uur vanaf de toren beweegt en mekkerende geluiden maakt. Neustadt vertelt zo over Frankische handel, ambacht en residentiegeschiedenis, ingebed in een landschap met fietsroutes, groen en traditionele vijvervisserij.",
    "factLabel": "Wist je dat?",
    "fact": "Het Nieuwe Slot rust op 643 eiken palen om het tegen de vochtige dalbodem te beschermen.",
    "alt": "Historisch marktplein in Neustadt an der Aisch met karakteristieke stadsarchitectuur",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequest({request}) {
  const url=new URL(request.url),lang=url.pathname.split('/')[1]
  if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404})
  const t=T[lang],canonical=SITE+'/'+lang+SLUG
  const alts=SUPPORTED.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('')
  const languages=SUPPORTED.map(c=>'<a href="/'+c+SLUG+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('')
  const ld=[{'@context':'https://schema.org','@type':'TouristAttraction',name:'Neustadt an der Aisch',description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:CENTER.lat,longitude:CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Neustadt an der Aisch',item:canonical}]}]
  const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
  const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alts}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script><style>
:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#101c2b;color:#e9edf0;font:16px/1.6 system-ui,sans-serif}.shell{max-width:1500px;margin:auto}.topbar{padding:20px 5%;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #293b4c}.brand{color:#f4f1e9;text-decoration:none;font-weight:800;letter-spacing:2px}.languages{display:flex;gap:8px;flex-wrap:wrap}.languages a{color:#9aabb7;text-decoration:none;font:11px monospace;padding:6px}.languages .active{color:#f2a65a}.hero{padding:44px 7%;background:linear-gradient(120deg,#142334,#20394d)}.crumb{color:#f2a65a;font:11px monospace;margin-bottom:20px}.crumb a{color:inherit}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:38px;align-items:center}.kicker{color:#9aabb7;font:11px monospace;text-transform:uppercase;letter-spacing:1px}.hero h1{font-size:clamp(42px,6vw,74px);line-height:1.05;margin:18px 0;color:#f4f1e9}.lead{font-size:20px;line-height:1.65}.map-support{color:#e3ad72;line-height:1.6}.cta{display:inline-block;margin-top:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:700;min-height:52px}.photo{display:block;width:100%;height:auto;max-height:none;object-fit:contain}.photo-credit{font-size:12px;color:#aab8c2;margin-top:8px}.photo-credit a{color:#e3ad72}.story{max-width:1000px;margin:auto;padding:55px 25px}.story h2{font-size:30px;color:#f4f1e9}.story p{line-height:1.9;color:#b9c6cf}.fact{margin-top:24px;padding:20px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f}.discovery{padding:35px 5%}.foot{padding:25px 5%;border-top:1px solid #293b4c;color:#81919d}.foot a{color:#c4d0d7}@media(max-width:800px){.hero{padding:32px 22px}.hero-grid{grid-template-columns:1fr;gap:22px}.cta{display:block;text-align:center}.story{padding:35px 22px}.topbar{flex-direction:column;gap:18px}.photo{width:100%}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languages}</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}${COUNTRY_PATH}">${esc(t.country)}</a> · <a href="/${lang}${REGION_PATH}">${esc(t.region)}</a> · <span aria-current="page">Neustadt an der Aisch</span></nav><div class="hero-grid"><div><div class="kicker">${esc(t.kicker)}</div><h1>Neustadt an der Aisch</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} ↗</a></div><div><img class="photo" src="${PHOTO.src}" alt="${esc(t.alt)}" width="3840" height="2543" fetchpriority="high"><p class="photo-credit">© Tilman2007 · <a href="${PHOTO.filePage}">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}">CC BY-SA 3.0</a></p></div></div></section><section class="story"><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></section><section class="discovery">${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${COUNTRY_PATH}">${esc(t.back)}</a></footer></div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
