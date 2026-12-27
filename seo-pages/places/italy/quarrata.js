import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org',SLUG='/places/italy/quarrata',ID='it-quarrata',LOCALES=['cs','de','en','es','fr','it','nl'],CENTER={lat:'43.8475',lon:'10.9833',zoom:'15'}
// Villa La Magia garden and residence, Quarrata; Sailko, Wikimedia Commons, CC BY-SA 3.0.
const PHOTO={src:'https://upload.wikimedia.org/wikipedia/commons/3/3b/Villa_la_magia%2C_giardino_12_veduta_su_quarrata.JPG',filePage:'https://commons.wikimedia.org/wiki/File:Villa_la_magia,_giardino_12_veduta_su_quarrata.JPG',author:'Sailko',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'}
const path=lang=>'/'+lang+SLUG
const hreflang=()=>LOCALES.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+path(l)+'">').join('')
const N={cs:'Pistoia',de:'Pistoia',en:'Pistoia',es:'Pistoia',fr:'Pistoia',it:'Pistoia',nl:'Pistoia'}
const T={
  "cs": {
    "title": "Quarrata – Villa La Magia UNESCO a toskánské město nábytku | Europe Explorer",
    "desc": "Poznejte Quarratu u Montalbana: medicejskou vilu La Magia zapsanou na seznamu UNESCO, historickou Tizzanu a tradici nábytku.",
    "kicker": "QUARRATA · TOSKÁNSKO",
    "lead": "Quarrata spojuje moderní město s krajinou Montalbana, medicejskou vilou La Magia a tradicí řemeslného nábytku.",
    "support": "Prozkoumejte Villa La Magia, Piazza Risorgimento a okolní historická místa na mapě Europe Exploreru.",
    "cta": "Prozkoumat Quarratu na mapě",
    "h2": "Medicejská vila a řemeslné dědictví pod zelenými svahy Montalbana",
    "story": "Quarrata leží na úpatí Montalbana, mezi moderním městským centrem a krajinou starých vil, olivových hájů a lesů. Její nejvýraznější památkou je Villa La Magia, původně věžový dům rodiny Panciatichi ze 14. století. Roku 1583 ji získal velkovévoda Francesco I. Medicejský a dvorní architekt Bernardo Buontalenti proměnil sídlo v reprezentativní vilu s upraveným areálem a někdejším umělým jezerem. Od roku 2013 patří do světového dědictví UNESCO jako součást souboru Medicejských vil a zahrad v Toskánsku. Pozdější majitelé doplnili zahrady, limonáji, fresky i romantický park; dnes komplex vlastní město a otevírá jej návštěvníkům při prohlídkách a kulturních akcích. Quarrata má také živou současnou tvář: její dílny a obchody s nábytkem a bytovým vybavením jí vynesly pověst „města nábytku“. V okolí stojí za pozornost historická Tizzana i kostel Santa Maria, který upravoval architekt Giovanni Michelucci.",
    "fact": "Villa La Magia je od roku 2013 součástí památky UNESCO Medicejské vily a zahrady v Toskánsku.",
    "back": "Zpět na Europe Explorer",
    "alt": "Villa La Magia v Quarratě s historickou vilou a upravenou zahradou"
  },
  "de": {
    "title": "Quarrata – UNESCO-Medici-Villa La Magia und Möbeltradition | Europe Explorer",
    "desc": "Entdecken Sie Quarrata am Montalbano mit der UNESCO-Villa La Magia, dem historischen Tizzana und einer lebendigen Möbeltradition.",
    "kicker": "QUARRATA · TOSKANA",
    "lead": "Quarrata verbindet eine moderne Stadt mit der Landschaft des Montalbano, der Medici-Villa La Magia und traditioneller Möbelkunst.",
    "support": "Entdecken Sie Villa La Magia, Piazza Risorgimento und historische Orte in der Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Quarrata auf der Karte entdecken",
    "h2": "Medici-Villa und Handwerkstradition am grünen Montalbano",
    "story": "Quarrata liegt am Fuß des Montalbano, zwischen einem modernen Ortszentrum und einer Landschaft mit historischen Villen, Olivenhainen und Wäldern. Ihr bedeutendstes Denkmal ist die Villa La Magia, ursprünglich ein Turmhaus der Familie Panciatichi aus dem 14. Jahrhundert. 1583 erwarb Großherzog Francesco I. de’ Medici das Anwesen; Hofarchitekt Bernardo Buontalenti gestaltete es zu einer repräsentativen Villa mit Gartenanlagen und einem einstigen künstlichen See um. Seit 2013 gehört die Villa zum UNESCO-Welterbe „Medici-Villen und -Gärten in der Toskana“. Spätere Besitzer erweiterten Gärten, Orangerien, Fresken und den romantischen Park. Heute gehört der Komplex der Gemeinde und öffnet seine Räume bei Führungen und Kulturveranstaltungen. Quarrata besitzt zugleich ein modernes Gesicht: Werkstätten und Geschäfte für Möbel und Wohnaccessoires machten die Stadt als „Möbelstadt“ bekannt. In der Umgebung lohnen auch das historische Tizzana und die Kirche Santa Maria, die vom Architekten Giovanni Michelucci umgestaltet wurde.",
    "fact": "Villa La Magia gehört seit 2013 zum UNESCO-Welterbe „Medici-Villen und -Gärten in der Toskana“.",
    "back": "Zurück zu Europe Explorer",
    "alt": "Villa La Magia in Quarrata mit historischem Gebäude und gepflegtem Garten"
  },
  "en": {
    "title": "Quarrata – UNESCO Medici Villa La Magia and furniture heritage | Europe Explorer",
    "desc": "Discover Quarrata by Montalbano: UNESCO-listed Villa La Magia, historic Tizzana and the town’s distinctive furniture-making tradition.",
    "kicker": "QUARRATA · TUSCANY",
    "lead": "Quarrata blends a modern town with the Montalbano landscape, Medici Villa La Magia and a long tradition of furniture craftsmanship.",
    "support": "Explore Villa La Magia, Piazza Risorgimento and historic places nearby on the Europe Explorer map.",
    "cta": "Explore Quarrata on the map",
    "h2": "A Medici villa and craft heritage beneath Montalbano’s green hills",
    "story": "Quarrata sits on the foothills of Montalbano, where a modern town centre meets a Tuscan landscape of historic villas, olive groves and woodland. Its standout landmark is Villa La Magia, first built as a tower-house by the Panciatichi family in the fourteenth century. In 1583 Grand Duke Francesco I de’ Medici acquired the estate, and court architect Bernardo Buontalenti helped reshape it into a refined residence with landscaped grounds and an artificial lake, now lost. Since 2013 the villa has formed part of the UNESCO World Heritage site Medici Villas and Gardens in Tuscany. Later owners added formal gardens, a limonaia, frescoed rooms and a romantic park; today the municipality owns the complex and opens it for guided visits and cultural events. Quarrata also has a distinctly contemporary identity: furniture workshops and home-design businesses earned it the nickname “city of furniture”. Beyond the villa, the hilltop settlement of Tizzana and the church of Santa Maria, altered by architect Giovanni Michelucci, reveal more layers of the surrounding Montalbano landscape.",
    "fact": "Villa La Magia has been part of the UNESCO World Heritage site Medici Villas and Gardens in Tuscany since 2013.",
    "back": "Back to Europe Explorer",
    "alt": "Villa La Magia in Quarrata with its historic residence and formal garden"
  },
  "es": {
    "title": "Quarrata – Villa La Magia de los Médici, UNESCO y tradición del mueble | Europe Explorer",
    "desc": "Descubre Quarrata junto al Montalbano: Villa La Magia, Patrimonio UNESCO, la histórica Tizzana y su tradición del mueble.",
    "kicker": "QUARRATA · TOSCANA",
    "lead": "Quarrata combina una ciudad moderna con el paisaje del Montalbano, la villa medicea La Magia y la artesanía del mobiliario.",
    "support": "Explora Villa La Magia, Piazza Risorgimento y los lugares históricos cercanos en el mapa de Europe Explorer.",
    "cta": "Explorar Quarrata en el mapa",
    "h2": "Una villa de los Médici y una tradición artesanal bajo las colinas del Montalbano",
    "story": "Quarrata se extiende al pie del Montalbano, entre un centro urbano moderno y un paisaje toscano de villas históricas, olivares y bosques. Su monumento más destacado es Villa La Magia, construida inicialmente como casa-torre por la familia Panciatichi en el siglo XIV. En 1583 la adquirió el gran duque Francesco I de Médici, y el arquitecto de corte Bernardo Buontalenti contribuyó a transformarla en una residencia señorial con jardines y un antiguo lago artificial. Desde 2013 forma parte del sitio Patrimonio Mundial de la UNESCO «Villas y jardines de los Médici en Toscana». Sus propietarios posteriores ampliaron los jardines, la limonera, los interiores con frescos y el parque romántico; hoy el complejo pertenece al municipio y abre para visitas guiadas y actos culturales. Quarrata también tiene una identidad contemporánea: los talleres y comercios de muebles y diseño doméstico le dieron fama de «ciudad del mueble». En las colinas cercanas, Tizzana y la iglesia de Santa Maria, remodelada por Giovanni Michelucci, muestran otros matices del territorio.",
    "fact": "Villa La Magia forma parte desde 2013 del Patrimonio Mundial «Villas y jardines de los Médici en Toscana».",
    "back": "Volver a Europe Explorer",
    "alt": "Villa La Magia en Quarrata con su residencia histórica y jardín cuidado"
  },
  "fr": {
    "title": "Quarrata – Villa La Magia des Médicis, UNESCO et tradition du meuble | Europe Explorer",
    "desc": "Découvrez Quarrata près du Montalbano : la Villa La Magia inscrite à l’UNESCO, Tizzana et le savoir-faire du mobilier.",
    "kicker": "QUARRATA · TOSCANE",
    "lead": "Quarrata associe une ville moderne au paysage du Montalbano, à la villa médicéenne La Magia et à l’artisanat du meuble.",
    "support": "Explorez la Villa La Magia, la Piazza Risorgimento et les sites historiques voisins sur la carte Europe Explorer.",
    "cta": "Explorer Quarrata sur la carte",
    "h2": "Une villa des Médicis et un savoir-faire artisanal au pied du Montalbano",
    "story": "Quarrata s’étend au pied du Montalbano, entre un centre urbain moderne et un paysage toscan de villas historiques, d’oliveraies et de bois. Son monument le plus remarquable est la Villa La Magia, d’abord construite comme maison-tour par la famille Panciatichi au XIVe siècle. En 1583, le grand-duc Francesco Ier de Médicis acquit le domaine ; l’architecte de cour Bernardo Buontalenti contribua à le transformer en résidence raffinée, entourée de jardins et d’un ancien lac artificiel aujourd’hui disparu. Depuis 2013, la villa fait partie du site UNESCO « Villas et jardins des Médicis en Toscane ». Les propriétaires suivants aménagèrent jardins, orangerie, salles ornées de fresques et parc romantique. La commune possède désormais le complexe et l’ouvre lors de visites guidées et d’événements culturels. Quarrata a aussi une identité contemporaine : ses ateliers et commerces de meubles et d’aménagement intérieur lui ont valu le surnom de « ville du meuble ». Sur les hauteurs, Tizzana et l’église Santa Maria, remaniée par Giovanni Michelucci, dévoilent d’autres facettes du Montalbano.",
    "fact": "Depuis 2013, la Villa La Magia est inscrite au site UNESCO « Villas et jardins des Médicis en Toscane ».",
    "back": "Retour à Europe Explorer",
    "alt": "Villa La Magia à Quarrata avec sa demeure historique et son jardin aménagé"
  },
  "it": {
    "title": "Quarrata – Villa La Magia dei Medici, UNESCO e tradizione del mobile | Europe Explorer",
    "desc": "Scopri Quarrata ai piedi del Montalbano: Villa La Magia patrimonio UNESCO, la storica Tizzana e la tradizione dell’arredo.",
    "kicker": "QUARRATA · TOSCANA",
    "lead": "Quarrata unisce una città moderna al paesaggio del Montalbano, alla villa medicea La Magia e alla tradizione artigiana del mobile.",
    "support": "Esplora Villa La Magia, Piazza Risorgimento e i luoghi storici vicini sulla mappa Europe Explorer.",
    "cta": "Esplora Quarrata sulla mappa",
    "h2": "Una villa medicea e la tradizione artigiana ai piedi del Montalbano",
    "story": "Quarrata si distende ai piedi del Montalbano, tra un centro urbano moderno e un paesaggio toscano di ville storiche, oliveti e boschi. Il suo monumento più rappresentativo è Villa La Magia, nata come casa-torre della famiglia Panciatichi nel Trecento. Nel 1583 la proprietà passò al granduca Francesco I de’ Medici; l’architetto di corte Bernardo Buontalenti contribuì a trasformarla in una residenza signorile con giardini e un lago artificiale, oggi scomparso. Dal 2013 la villa è parte del sito UNESCO “Ville e giardini medicei in Toscana”. I proprietari successivi arricchirono il complesso con giardini formali, limonaia, sale affrescate e parco romantico; oggi è proprietà comunale e apre per visite guidate ed eventi culturali. Quarrata ha anche un volto contemporaneo: laboratori e negozi di mobili e arredamento le hanno dato la fama di “città del mobile”. Sulle colline vicine, Tizzana e la chiesa di Santa Maria, rimaneggiata dall’architetto Giovanni Michelucci, raccontano altre sfumature del territorio.",
    "fact": "Dal 2013 Villa La Magia fa parte del sito UNESCO “Ville e giardini medicei in Toscana”.",
    "back": "Torna a Europe Explorer",
    "alt": "Villa La Magia a Quarrata con la residenza storica e il giardino curato"
  },
  "nl": {
    "title": "Quarrata – Medici-villa La Magia, UNESCO en meubeltraditie | Europe Explorer",
    "desc": "Ontdek Quarrata bij de Montalbano: UNESCO-villa La Magia, het historische Tizzana en de kenmerkende meubeltraditie.",
    "kicker": "QUARRATA · TOSCANE",
    "lead": "Quarrata verbindt een moderne stad met het landschap van de Montalbano, Medici-villa La Magia en traditioneel meubelvakmanschap.",
    "support": "Verken Villa La Magia, Piazza Risorgimento en historische plekken in de omgeving op de Europe Explorer-kaart.",
    "cta": "Ontdek Quarrata op de kaart",
    "h2": "Een Medici-villa en ambachtelijke traditie aan de groene voet van Montalbano",
    "story": "Quarrata ligt aan de voet van de Montalbano, waar een modern stadshart overgaat in een Toscaans landschap met historische villa’s, olijfgaarden en bossen. De belangrijkste bezienswaardigheid is Villa La Magia, oorspronkelijk een torenhuis dat de familie Panciatichi in de veertiende eeuw liet bouwen. In 1583 kocht groothertog Francesco I de’ Medici het landgoed; hofarchitect Bernardo Buontalenti hielp het omvormen tot een elegante residentie met tuinen en een inmiddels verdwenen kunstmatig meer. Sinds 2013 maakt de villa deel uit van de UNESCO-werelderfgoedlocatie Medici-villa’s en tuinen in Toscane. Latere eigenaren voegden formele tuinen, een oranjerie, frescozalen en een romantisch park toe. De gemeente bezit het complex nu en organiseert rondleidingen en culturele evenementen. Quarrata heeft ook een moderne identiteit: meubelwerkplaatsen en winkels voor woninginrichting bezorgden de plaats de bijnaam ‘meubelstad’. Op de heuvels geven Tizzana en de door architect Giovanni Michelucci aangepaste kerk Santa Maria een extra inkijk in het Montalbano.",
    "fact": "Villa La Magia maakt sinds 2013 deel uit van de UNESCO-werelderfgoedlocatie Medici-villa’s en tuinen in Toscane.",
    "back": "Terug naar Europe Explorer",
    "alt": "Villa La Magia in Quarrata met het historische huis en de verzorgde tuin"
  }
}
function esc(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])}
function mapUrl(lang){return '/?view=map&country=IT&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
function langLinks(lang){return LOCALES.map(l=>'<a href="'+SLUG+'?lang='+l+'"'+(l===lang?' class="active"':'')+'>'+l.toUpperCase()+'</a>').join('')}
export async function onRequestGet({request,params}){const url=request?.url?new URL(request.url):null,requested=url?.searchParams.get('lang')||params?.lang||'en',lang=LOCALES.includes(requested)?requested:'en',t=T[lang],name=N[lang],htmlName=esc(name),canonical=SITE+path(lang),related=await destinationDiscoveryHtml({destinationId:ID,locale:lang,siteUrl:SITE});const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(t.title)+'</title><meta name="description" content="'+esc(t.desc)+'"><link rel="canonical" href="'+canonical+'">'+hreflang()+'<meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.desc)+'"><meta property="og:type" content="website"><meta property="og:url" content="'+canonical+'"><meta name="robots" content="index,follow"><script type="application/ld+json">'+JSON.stringify({"@context":"https://schema.org","@type":"City","name":name,"url":canonical,"containedInPlace":{"@type":"AdministrativeArea","name":"Tuscany, Italy"},"geo":{"@type":"GeoCoordinates","latitude":CENTER.lat,"longitude":CENTER.lon}}).replace(/</g,'\\u003c')+'</script><style>*{box-sizing:border-box}body{margin:0;background:#101c2b;color:#f4f1e9;font:16px/1.7 system-ui,sans-serif}.shell{max-width:1440px;margin:auto}.topbar{padding:22px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{color:#f4f1e9;text-decoration:none;font-weight:800;letter-spacing:2px}.languages{display:flex;gap:5px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font-size:10px}.languages a.active,.languages a:hover{color:#f2a65a;background:#263647}.hero{padding:50px clamp(24px,7vw,110px) 42px;background:linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{font-size:11px;letter-spacing:1.3px;text-transform:uppercase;color:#9aabb7}.crumb a{color:inherit}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:clamp(28px,4vw,60px);align-items:center;margin-top:18px}.kicker{font-size:11px;letter-spacing:1.3px;text-transform:uppercase;color:#e3ad72;margin:8px 0 15px}.hero h1{font:600 clamp(38px,5vw,68px)/1.08 system-ui,sans-serif;letter-spacing:-2px;margin:0 0 20px}.lead{font-size:clamp(17px,1.8vw,20px);color:#e6edf0}.map-support{color:#e3ad72;font-size:14px}.cta{display:inline-block;padding:15px 22px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:700;margin-top:22px;min-height:50px}.hero-photo{width:100%;height:auto;display:block;border-radius:4px}.credit{font-size:10px;color:#8e9da8;margin-top:7px}.credit a{color:#b6c4ce}.story{max-width:1180px;margin:auto;padding:45px 28px 66px}.story h2{font-size:clamp(23px,3vw,34px);line-height:1.2}.story p{font-size:15px;line-height:1.9;color:#b9c6cf}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f}.foot{padding:20px 5.5vw;border-top:1px solid #293b4c;display:flex;justify-content:space-between;color:#81919d;font-size:10px}.foot a{color:#c4d0d7}@media(max-width:850px){.hero-grid{grid-template-columns:1fr}.hero-photo{margin-top:0}.hero{padding-top:38px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:35px 22px}.hero h1{letter-spacing:-1px}.cta{width:100%;text-align:center}.story{padding:34px 22px}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">'+langLinks(lang)+'</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/italy">'+esc(({cs:'Itálie',de:'Italien',en:'Italy',es:'Italia',fr:'Italie',it:'Italia',nl:'Italië'})[lang])+'</a> · <a href="/'+lang+'/places/italy/toscana">'+esc(({cs:'Toskánsko',de:'Toskana',en:'Tuscany',es:'Toscana',fr:'Toscane',it:'Toscana',nl:'Toscane'})[lang])+'</a> · <span aria-current="page">'+htmlName+'</span></nav><div class="hero-grid"><div><div class="kicker">'+esc(t.kicker)+'</div><h1>'+htmlName+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' ↗</a></div><div><img class="hero-photo" src="'+PHOTO.src+'" alt="'+esc(t.alt)+'" width="4160" height="2336" loading="eager" decoding="async"><p class="credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'">'+PHOTO.license+'</a></p></div></div></section><section class="story"><article><h2>'+esc(t.h2)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(({cs:'Věděli jste?',de:'Schon gewusst?',en:'Did you know?',es:'¿Sabías que…?',fr:'Le saviez-vous ?',it:'Lo sapevi?',nl:'Wist je dat?'})[lang])+'</strong> '+esc(t.fact)+'</div></article></section>'+related+'</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">'+esc(t.back)+' ↗</a></footer></div></body></html>';return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
