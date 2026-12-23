import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/bergheim'
const DESTINATION_ID='de-bergheim'
const CENTER={lat:'50.95274',lon:'6.63510',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Aachener%20Tor%20Bergheim%2C%20NRW.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Aachener_Tor_Bergheim,_NRW.jpg',author:'F. Winters',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'}
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Německo",
    "title": "Bergheim – středověká městská brána, zámek Paffendorf a proměna Porýní | Europe Explorer",
    "description": "Objevte Bergheim, sídlo Rhein-Erft-Kreis: historické Aachener Tor, staré město, vodní zámek Paffendorf a krajinu proměněnou těžbou hnědého uhlí.",
    "kicker": "Město, kde středověké Porýní potkává krajinu po průmyslové proměně",
    "lead": "Bergheim vyrostl u přechodu přes řeku Erft na důležité obchodní cestě mezi Kolínem a Cáchami. Aachener Tor připomíná středověké opevnění, zatímco zámek Paffendorf a rekultivovaná krajina vyprávějí další kapitoly historie regionu.",
    "support": "Prozkoumejte historické Bergheim, zámek Paffendorf i proměněnou krajinu Rhein-Erft na mapě Europe Exploreru.",
    "cta": "Prozkoumat Bergheim na mapě",
    "storyTitle": "Od obchodní cesty k městu v krajině hnědého uhlí",
    "story": "Bergheim se rozvíjel u brodu přes Erft, na cestě spojující Kolín s Cáchami. Nedaleko vzniklo Bergheimerdorf se starobylým kostelem sv. Remigia; ve 13. století vybudovali jülichští hrabata u říčního přechodu hrad, z jehož osídlení se kolem roku 1300 utvořilo město. Aachener Tor, postavená na počátku 14. století, chránila obchodní cestu a dodnes patří k nejvýraznějším branám Porýní. Historické domy a zbytky městského opevnění připomínají staré centrum, které bylo roku 1542 zničeno a později obnoveno. V nedalekém Paffendorfu stojí renesanční vodní zámek z let 1531–1546, obklopený parkem s mohutnými sekvojovci a ginkgy. Novější dějiny regionu utvářela těžba hnědého uhlí: někdejší průmyslové plochy dnes přecházejí v rekultivovanou krajinu, vyhlídky, cyklotrasy a rekreační místa. Bergheim tak propojuje středověký obchodní uzel, šlechtické sídlo a proměnu průmyslového Porýní.",
    "factLabel": "Věděli jste?",
    "fact": "Aachener Tor chránila dálkovou obchodní cestu mezi Kolínem a Cáchami a ve své historii sloužila také jako obydlí městského správce, vězení i muzeum.",
    "imageAlt": "Středověká městská brána Aachener Tor v historickém centru Bergheim",
    "back": "Zpět do Německa"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "title": "Bergheim – mittelalterliches Aachener Tor, Schloss Paffendorf und Wandel im Rheinischen Revier | Europe Explorer",
    "description": "Entdecken Sie Bergheim, die Kreisstadt des Rhein-Erft-Kreises, mit historischem Aachener Tor, Altstadt, Wasserschloss Paffendorf und der vom Braunkohlebergbau geprägten Landschaft.",
    "kicker": "Eine Stadt zwischen mittelalterlichem Rheinland und dem Wandel einer Industrielandschaft",
    "lead": "Bergheim entstand am Erftübergang einer wichtigen Handelsstraße zwischen Köln und Aachen. Das Aachener Tor erinnert an die mittelalterliche Befestigung, während Schloss Paffendorf und rekultivierte Landschaften weitere Kapitel der Regionalgeschichte erzählen.",
    "support": "Entdecken Sie das historische Bergheim, Schloss Paffendorf und die veränderte Landschaft des Rhein-Erft-Gebiets auf der Europe-Explorer-Karte.",
    "cta": "Bergheim auf der Karte entdecken",
    "storyTitle": "Vom Handelsweg zur Stadt im Braunkohlerevier",
    "story": "Bergheim entwickelte sich an einer Furt über die Erft, an der Handelsstraße zwischen Köln und Aachen. In der Nähe entstand Bergheimerdorf mit der alten St.-Remigius-Kirche. Im 13. Jahrhundert errichteten die Grafen von Jülich am Flussübergang eine Burg; aus ihrer Siedlung entwickelte sich um 1300 die Stadt Bergheim. Das Anfang des 14. Jahrhunderts erbaute Aachener Tor sicherte die Fernhandelsstraße und zählt bis heute zu den markanten Stadttoren des Rheinlandes. Historische Häuser und Teile der Befestigung erinnern an die Altstadt, die 1542 zerstört und später wieder aufgebaut wurde. Im nahen Paffendorf steht ein Renaissance-Wasserschloss aus den Jahren 1531 bis 1546, umgeben von einem Park mit mächtigen Mammutbäumen und Ginkgos. Die jüngere Geschichte der Region prägte der Braunkohleabbau: Ehemalige Industrieflächen werden heute rekultiviert und zu Aussichtspunkten, Radwegen und Naherholungsgebieten. Bergheim verbindet damit einen mittelalterlichen Handelsort, ein herrschaftliches Anwesen und den Wandel des Rheinischen Reviers.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Aachener Tor schützte die Fernhandelsstraße zwischen Köln und Aachen und diente später unter anderem als Amtssitz, Gefängnis und Heimatmuseum.",
    "imageAlt": "Das mittelalterliche Aachener Tor in der historischen Innenstadt von Bergheim",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_GB",
    "country": "Germany",
    "title": "Bergheim – medieval town gate, Schloss Paffendorf and the changing Rhineland | Europe Explorer",
    "description": "Explore Bergheim, capital of the Rhein-Erft district, with its historic Aachener Tor, old town, moated Schloss Paffendorf and landscapes shaped by lignite mining.",
    "kicker": "A Rhineland town between medieval trade and a transformed industrial landscape",
    "lead": "Bergheim grew beside a crossing of the Erft on an important trade route between Cologne and Aachen. The Aachener Tor recalls its medieval fortifications, while Schloss Paffendorf and reclaimed landscapes tell later chapters of the region’s story.",
    "support": "Explore historic Bergheim, Schloss Paffendorf and the changing Rhein-Erft landscape on the Europe Explorer map.",
    "cta": "Explore Bergheim on the map",
    "storyTitle": "From a trading route to a town in the lignite region",
    "story": "Bergheim developed beside a crossing of the Erft, on the route linking Cologne and Aachen. Nearby, Bergheimerdorf grew around the old church of St Remigius. In the thirteenth century, the counts of Jülich built a castle to secure the river crossing; a settlement around it became the town of Bergheim around 1300. The Aachener Tor, built in the early fourteenth century, guarded the long-distance trade road and remains one of the Rhineland’s most striking town gates. Historic houses and surviving sections of the town wall recall the old centre, destroyed in 1542 and later rebuilt. In nearby Paffendorf stands a Renaissance moated castle built between 1531 and 1546, set in a park with towering sequoias and ginkgo trees. More recent history was shaped by lignite mining: former industrial areas are now being reclaimed as open landscapes, viewpoints, cycle routes and places for recreation. Bergheim brings together a medieval trading town, a historic manor and the transformation of the Rhineland’s industrial heartland.",
    "factLabel": "Did you know?",
    "fact": "The Aachener Tor guarded the long-distance trade route between Cologne and Aachen and later served as an official’s residence, prison and local-history museum.",
    "imageAlt": "The medieval Aachener Tor town gate in Bergheim’s historic centre",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "country": "Alemania",
    "title": "Bergheim – puerta medieval, castillo de Paffendorf y transformación del Rin | Europe Explorer",
    "description": "Descubre Bergheim, capital del distrito Rhein-Erft, con la puerta histórica Aachener Tor, el casco antiguo, el castillo con foso de Paffendorf y paisajes marcados por la minería de lignito.",
    "kicker": "Una ciudad renana entre el comercio medieval y un paisaje industrial transformado",
    "lead": "Bergheim creció junto a un paso sobre el río Erft, en una importante ruta comercial entre Colonia y Aquisgrán. Aachener Tor recuerda sus defensas medievales, mientras que el castillo de Paffendorf y los paisajes rehabilitados narran otras etapas de la región.",
    "support": "Explora el Bergheim histórico, el castillo de Paffendorf y el paisaje cambiante del Rhein-Erft en el mapa de Europe Explorer.",
    "cta": "Explorar Bergheim en el mapa",
    "storyTitle": "De ruta comercial a ciudad en la región del lignito",
    "story": "Bergheim se desarrolló junto a un vado del Erft, en la ruta que unía Colonia y Aquisgrán. Cerca surgió Bergheimerdorf alrededor de la antigua iglesia de San Remigio. En el siglo XIII, los condes de Jülich levantaron un castillo para proteger el paso del río; el asentamiento asociado se convirtió en la ciudad de Bergheim hacia 1300. Aachener Tor, construida a comienzos del siglo XIV, defendía la ruta comercial y sigue siendo una de las puertas urbanas más destacadas de Renania. Las casas históricas y algunos restos de la muralla recuerdan el casco antiguo, destruido en 1542 y reconstruido posteriormente. En el cercano Paffendorf se alza un castillo renacentista rodeado de agua, construido entre 1531 y 1546, dentro de un parque con enormes secuoyas y ginkgos. La historia reciente de la región estuvo marcada por la extracción de lignito: antiguas zonas industriales se están recuperando como paisajes abiertos, miradores, rutas ciclistas y espacios recreativos. Bergheim reúne así un centro comercial medieval, una residencia señorial y la transformación del corazón industrial renano.",
    "factLabel": "¿Sabías que…?",
    "fact": "Aachener Tor protegía la ruta comercial entre Colonia y Aquisgrán y más tarde fue residencia de un funcionario, prisión y museo de historia local.",
    "imageAlt": "La puerta medieval Aachener Tor en el centro histórico de Bergheim",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "country": "Allemagne",
    "title": "Bergheim – porte médiévale, château de Paffendorf et mutation rhénane | Europe Explorer",
    "description": "Découvrez Bergheim, chef-lieu du Rhein-Erft-Kreis, avec l’Aachener Tor historique, la vieille ville, le château à douves de Paffendorf et les paysages marqués par le lignite.",
    "kicker": "Une ville rhénane entre commerce médiéval et paysage industriel reconverti",
    "lead": "Bergheim s’est développée près d’un passage sur l’Erft, sur une importante route commerciale entre Cologne et Aix-la-Chapelle. L’Aachener Tor rappelle ses fortifications médiévales, tandis que le château de Paffendorf et les paysages réaménagés racontent d’autres chapitres régionaux.",
    "support": "Explorez Bergheim historique, le château de Paffendorf et les paysages transformés du Rhein-Erft sur la carte Europe Explorer.",
    "cta": "Découvrir Bergheim sur la carte",
    "storyTitle": "D’une route commerciale à une ville du bassin du lignite",
    "story": "Bergheim s’est développée près d’un gué sur l’Erft, sur la route reliant Cologne à Aix-la-Chapelle. À proximité, Bergheimerdorf s’est organisé autour de l’ancienne église Saint-Remi. Au XIIIe siècle, les comtes de Juliers construisirent un château pour sécuriser le passage de la rivière ; le bourg qui l’entourait devint la ville de Bergheim vers 1300. L’Aachener Tor, édifiée au début du XIVe siècle, protégeait la grande route commerciale et demeure l’une des portes urbaines les plus remarquables de Rhénanie. Les maisons anciennes et des vestiges des remparts évoquent le centre historique, détruit en 1542 puis reconstruit. À Paffendorf, tout près, se trouve un château Renaissance entouré de douves, bâti entre 1531 et 1546 dans un parc aux séquoias géants et aux ginkgos. L’histoire récente fut marquée par l’exploitation du lignite : les anciens sites industriels sont aujourd’hui réaménagés en espaces ouverts, belvédères, pistes cyclables et lieux de détente. Bergheim associe ainsi une ville commerçante médiévale, une demeure seigneuriale et la reconversion du cœur industriel rhénan.",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’Aachener Tor protégeait la route commerciale entre Cologne et Aix-la-Chapelle ; elle servit ensuite de résidence officielle, de prison et de musée local.",
    "imageAlt": "La porte médiévale Aachener Tor dans le centre historique de Bergheim",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "country": "Germania",
    "title": "Bergheim – porta medievale, castello di Paffendorf e trasformazione renana | Europe Explorer",
    "description": "Scopri Bergheim, capoluogo del Rhein-Erft-Kreis, con la storica Aachener Tor, il centro antico, il castello con fossato di Paffendorf e i paesaggi segnati dall’estrazione di lignite.",
    "kicker": "Una città renana tra commercio medievale e paesaggio industriale riconvertito",
    "lead": "Bergheim crebbe accanto a un attraversamento dell’Erft, su un’importante via commerciale tra Colonia e Aquisgrana. Aachener Tor ricorda le fortificazioni medievali, mentre il castello di Paffendorf e i paesaggi recuperati raccontano altre fasi della storia regionale.",
    "support": "Esplora la Bergheim storica, il castello di Paffendorf e il paesaggio trasformato del Rhein-Erft sulla mappa Europe Explorer.",
    "cta": "Scopri Bergheim sulla mappa",
    "storyTitle": "Da via commerciale a città nella regione della lignite",
    "story": "Bergheim si sviluppò presso un guado sull’Erft, lungo la strada che collegava Colonia e Aquisgrana. Nelle vicinanze nacque Bergheimerdorf, intorno all’antica chiesa di San Remigio. Nel XIII secolo i conti di Jülich costruirono un castello per proteggere il passaggio sul fiume; l’insediamento circostante divenne la città di Bergheim intorno al 1300. Aachener Tor, costruita all’inizio del XIV secolo, proteggeva la grande via commerciale ed è ancora una delle porte urbane più notevoli della Renania. Case storiche e resti delle mura ricordano il centro antico, distrutto nel 1542 e poi ricostruito. Nella vicina Paffendorf sorge un castello rinascimentale circondato da fossati, costruito tra il 1531 e il 1546, in un parco con sequoie monumentali e ginkgo. La storia più recente è stata segnata dall’estrazione di lignite: le ex aree industriali vengono oggi recuperate come paesaggi aperti, punti panoramici, piste ciclabili e spazi ricreativi. Bergheim unisce così un centro commerciale medievale, una residenza signorile e la trasformazione del cuore industriale renano.",
    "factLabel": "Lo sapevi?",
    "fact": "Aachener Tor proteggeva la strada commerciale tra Colonia e Aquisgrana e in seguito fu residenza amministrativa, prigione e museo di storia locale.",
    "imageAlt": "La porta medievale Aachener Tor nel centro storico di Bergheim",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Duitsland",
    "title": "Bergheim – middeleeuwse stadspoort, Schloss Paffendorf en het veranderende Rijnland | Europe Explorer",
    "description": "Ontdek Bergheim, hoofdstad van de Rhein-Erft-Kreis, met de historische Aachener Tor, de oude binnenstad, waterburcht Paffendorf en landschappen gevormd door bruinkoolwinning.",
    "kicker": "Een Rijnlandse stad tussen middeleeuwse handel en een vernieuwd industrieel landschap",
    "lead": "Bergheim groeide bij een oversteek van de Erft aan een belangrijke handelsroute tussen Keulen en Aken. De Aachener Tor herinnert aan de middeleeuwse vesting, terwijl Schloss Paffendorf en heringerichte landschappen latere hoofdstukken van de regionale geschiedenis vertellen.",
    "support": "Verken het historische Bergheim, Schloss Paffendorf en het veranderde Rhein-Erft-landschap op de Europe Explorer-kaart.",
    "cta": "Bergheim op de kaart ontdekken",
    "storyTitle": "Van handelsroute tot stad in het bruinkoolgebied",
    "story": "Bergheim ontwikkelde zich bij een doorwaadbare plaats in de Erft, aan de route tussen Keulen en Aken. Vlakbij ontstond Bergheimerdorf rond de oude Sint-Remigiuskerk. In de dertiende eeuw bouwden de graven van Gulik een kasteel om de rivierovergang te beveiligen; de nederzetting eromheen groeide rond 1300 uit tot de stad Bergheim. De Aachener Tor, gebouwd aan het begin van de veertiende eeuw, bewaakte de handelsweg en is nog altijd een van de opvallendste stadspoorten van het Rijnland. Historische huizen en resten van de stadsmuur herinneren aan de oude kern, die in 1542 werd verwoest en later herbouwd. In het nabijgelegen Paffendorf staat een renaissance-waterburcht uit 1531–1546, omringd door een park met reusachtige sequoia’s en ginkgo’s. De recente geschiedenis werd gevormd door bruinkoolwinning: voormalige industrieterreinen worden nu heringericht als open landschap, uitzichtpunten, fietsroutes en recreatiegebieden. Bergheim verbindt zo een middeleeuwse handelsplaats, een adellijk landgoed en de verandering van het industriële Rijnland.",
    "factLabel": "Wist je dat?",
    "fact": "De Aachener Tor bewaakte de handelsroute tussen Keulen en Aken en diende later onder meer als ambtswoning, gevangenis en streekmuseum.",
    "imageAlt": "De middeleeuwse stadspoort Aachener Tor in het historische centrum van Bergheim",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Bergheim','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'North Rhine-Westphalia, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':'Bergheim','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <span aria-current="page">Bergheim</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Bergheim</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4272" height="2848" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
