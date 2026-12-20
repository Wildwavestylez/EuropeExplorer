import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/neumarkt-in-der-oberpfalz'
const DESTINATION_ID='de-neumarkt-in-der-oberpfalz'
const CENTER={lat:'49.2798',lon:'11.4579',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Rathaus%20Neumarkt%20in%20der%20Oberpfalz%20001.JPG?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:Rathaus_Neumarkt_in_der_Oberpfalz_001.JPG","author":"DALIBRI","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const REGION_PATH='/places/germany/oberpfalz'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Německo",
    "region": "Horní Falc",
    "title": "Neumarkt in der Oberpfalz – město falckraběcí rezidence | Europe Explorer",
    "description": "Poznejte Neumarkt in der Oberpfalz: historické náměstí, Münster sv. Jana, falckraběcí zámek a kulturní památky na úpatí Bavorského Jury.",
    "kicker": "Horní Falc · bývalé sídelní město Wittelsbachů",
    "lead": "Neumarkt v Horní Falci vyrostl na obchodních cestách a později se stal rezidencí falckraběcích Wittelsbachů. Jeho staré město spojuje gotické kostelní věže, radnici a renesanční zámeckou čtvrť.",
    "support": "Projděte historické centrum, zámecký areál i okolní krajinu Bavorského Jury na interaktivní mapě Europe Exploreru.",
    "cta": "Prozkoumat Neumarkt na mapě",
    "storyTitle": "Obchodní tržiště, falckraběcí dvůr a město znovu vystavěné",
    "story": "Neumarkt vznikl ve 12. století na křižovatce obchodních cest a jeho jméno připomíná „nový trh“. Roku 1235 je v listině císaře Fridricha II. poprvé označen jako město. V roce 1410 jej falckrabě Jan učinil rezidencí a městský život získal nový lesk: kolem dnešního Residenzplatzu vyrostly zámek, kostel sv. Jana a radnice. Pozdně gotické Münster St. Johannes, stavěné v letech 1404–1434, ukrývá románskou křtitelnici z roku 1230 i kopii Grünewaldova Isenheimského oltáře; jeho věž vysoká 72 metrů je výraznou dominantou. Radnice zhruba z roku 1430 odděluje Horní a Dolní trh, ale její historická podoba poznamenala i novější dějiny: v dubnu 1945 byla zničena a v letech 1956–1957 znovu postavena podle původních forem. Zámecký areál, Hofkirche a někdejší zbrojnice Reitstadel připomínají renesanční dvorskou kulturu. Nad městem se navíc tyčí zřícenina Wolfstein, poprvé doložená roku 1120. Neumarkt tak nabízí příběh obchodního města, knížecí rezidence i obnovy, kterou lze číst přímo v ulicích.",
    "factLabel": "Věděli jste?",
    "fact": "Neumarkt se stal rezidencí falckraběte Jana roku 1410; městská radnice byla po zničení v roce 1945 znovu postavena v letech 1956–1957.",
    "imageAlt": "Pozdně gotická radnice Neumarktu s charakteristickým stupňovitým štítem a věžičkou",
    "back": "Zpět na průvodce Horní Falcí"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Oberpfalz",
    "title": "Neumarkt in der Oberpfalz – ehemalige Pfalzgrafenresidenz | Europe Explorer",
    "description": "Entdecke Neumarkt in der Oberpfalz: historischen Marktplatz, Münster St. Johannes, Pfalzgrafenschloss und Kulturdenkmäler am Bayerischen Jura.",
    "kicker": "Oberpfalz · ehemalige Residenz der Wittelsbacher Pfalzgrafen",
    "lead": "Neumarkt entstand an alten Handelswegen und wurde später zur Residenz der pfälzischen Wittelsbacher. Die Altstadt verbindet gotische Kirchtürme, Rathaus und das Renaissance-Schlossviertel.",
    "support": "Erkunde Altstadt, Residenzensemble und die Landschaft des Bayerischen Jura auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Neumarkt auf der Karte entdecken",
    "storyTitle": "Handelsplatz, Pfalzgrafenhof und wiederaufgebaute Stadt",
    "story": "Neumarkt entstand im 12. Jahrhundert an der Kreuzung wichtiger Handelswege; sein Name erinnert an einen „neuen Markt“. 1235 wird der Ort in einer Urkunde Kaiser Friedrichs II. erstmals als Stadt bezeichnet. 1410 machte Pfalzgraf Johann Neumarkt zu seiner Residenz und brachte höfischen Glanz in die Stadt: Rund um den heutigen Residenzplatz entstanden Schloss, Kirche St. Johannes und Rathaus. Das spätgotische Münster St. Johannes, erbaut 1404 bis 1434, bewahrt einen romanischen Taufstein von 1230 und eine Kopie des Isenheimer Altars von Matthias Grünewald; sein 72 Meter hoher Turm prägt die Silhouette. Das Rathaus von etwa 1430 teilt die Marktstraße in Oberen und Unteren Markt. Im April 1945 wurde es zerstört und 1956/57 in historischer Form wiederaufgebaut. Schlossanlage, Hofkirche und der einstige Zeughausbau Reitstadel erinnern an die höfische Kultur der Renaissance. Über der Stadt erhebt sich außerdem die Burgruine Wolfstein, die bereits 1120 urkundlich erwähnt wurde. Neumarkt erzählt so von Handel, fürstlicher Residenz und Wiederaufbau – Geschichte, die sich beim Spaziergang durch die Straßen entdecken lässt.",
    "factLabel": "Schon gewusst?",
    "fact": "Neumarkt wurde 1410 Residenz von Pfalzgraf Johann; das im Jahr 1945 zerstörte Rathaus entstand 1956/57 in historischer Form neu.",
    "imageAlt": "Spätgotisches Rathaus von Neumarkt mit markantem Treppengiebel und Uhrturm",
    "back": "Zurück zur Oberpfalz"
  },
  "en": {
    "locale": "en_US",
    "country": "Germany",
    "region": "Upper Palatinate",
    "title": "Neumarkt in der Oberpfalz – a town of Palatine princes | Europe Explorer",
    "description": "Discover Neumarkt in Bavaria’s Upper Palatinate: its historic market, St John’s Minster, Palatine castle and heritage at the Bavarian Jura.",
    "kicker": "Upper Palatinate · former residence of the Wittelsbach counts palatine",
    "lead": "Neumarkt grew along historic trade routes before becoming a residence of the Wittelsbach counts palatine. Its old town brings together Gothic church towers, a landmark town hall and a Renaissance palace quarter.",
    "support": "Explore the historic centre, former residence and Bavarian Jura surroundings on the interactive Europe Explorer map.",
    "cta": "Explore Neumarkt on the map",
    "storyTitle": "A trading market, a princely court and a city rebuilt",
    "story": "Neumarkt emerged in the 12th century where trade routes met, and its name means “new market”. A charter issued by Emperor Frederick II first calls it a town in 1235. In 1410 Count Palatine John made Neumarkt his residence, ushering in a courtly era: the palace, St John’s church and town hall grew around today’s Residenzplatz. The late-Gothic St John’s Minster, built between 1404 and 1434, preserves a Romanesque baptismal font from 1230 and a copy of Matthias Grünewald’s Isenheim Altarpiece; its 72-metre tower defines the skyline. The town hall, dating to around 1430, divides the market street into Upper and Lower Market. Destroyed in April 1945, it was rebuilt in its historic forms in 1956–57. The palace complex, Hofkirche and former arsenal known as Reitstadel recall Renaissance court life. Above the town stands Wolfstein Castle’s ruin, first documented in 1120. Neumarkt’s streets tell a story of trade, princely residence and reconstruction—a layered past to discover on foot.",
    "factLabel": "Did you know?",
    "fact": "Neumarkt became Count Palatine John’s residence in 1410; its town hall, destroyed in 1945, was rebuilt in historic form in 1956–57.",
    "imageAlt": "Late Gothic Neumarkt town hall with its distinctive stepped gable and small spire",
    "back": "Back to the Upper Palatinate guide"
  },
  "es": {
    "locale": "es_ES",
    "country": "Alemania",
    "region": "Alto Palatinado",
    "title": "Neumarkt in der Oberpfalz – antigua residencia palatina | Europe Explorer",
    "description": "Descubre Neumarkt, en Baviera: plaza histórica, Münster de San Juan, castillo palatino y patrimonio junto al Jura Bávaro.",
    "kicker": "Alto Palatinado · antigua residencia de los Wittelsbach",
    "lead": "Neumarkt nació junto a antiguas rutas comerciales y más tarde fue residencia de los condes palatinos Wittelsbach. Su casco antiguo reúne torres góticas, un ayuntamiento emblemático y un barrio palaciego renacentista.",
    "support": "Explora el centro histórico, el conjunto residencial y el paisaje del Jura Bávaro en el mapa interactivo de Europe Explorer.",
    "cta": "Explorar Neumarkt en el mapa",
    "storyTitle": "Mercado comercial, corte principesca y una ciudad reconstruida",
    "story": "Neumarkt surgió en el siglo XII en el cruce de rutas comerciales; su nombre significa «mercado nuevo». En 1235, una carta del emperador Federico II lo menciona por primera vez como ciudad. En 1410, el conde palatino Juan convirtió Neumarkt en su residencia y comenzó una etapa de esplendor cortesano: alrededor de la actual Residenzplatz se levantaron el palacio, la iglesia de San Juan y el ayuntamiento. El Münster St. Johannes, iglesia de salón tardogótica construida entre 1404 y 1434, conserva una pila bautismal románica de 1230 y una copia del Retablo de Isenheim de Matthias Grünewald; su torre de 72 metros domina el perfil urbano. El ayuntamiento, de alrededor de 1430, divide la calle del mercado en mercado alto y bajo. Fue destruido en abril de 1945 y reconstruido con formas históricas en 1956–1957. El conjunto palaciego, la Hofkirche y el antiguo arsenal Reitstadel evocan la cultura renacentista de la corte. Sobre la ciudad se alzan las ruinas del castillo Wolfstein, documentado por primera vez en 1120. Neumarkt narra así comercio, residencia principesca y reconstrucción a través de sus propias calles.",
    "factLabel": "¿Sabías que…?",
    "fact": "Neumarkt fue residencia del conde palatino Juan desde 1410; su ayuntamiento, destruido en 1945, se reconstruyó con formas históricas en 1956–1957.",
    "imageAlt": "Ayuntamiento tardogótico de Neumarkt con frontón escalonado y torre",
    "back": "Volver a la guía del Alto Palatinado"
  },
  "fr": {
    "locale": "fr_FR",
    "country": "Allemagne",
    "region": "Haut-Palatinat",
    "title": "Neumarkt in der Oberpfalz – ancienne résidence des comtes palatins | Europe Explorer",
    "description": "Découvrez Neumarkt en Bavière : place historique, Münster Saint-Jean, château palatin et patrimoine au pied du Jura bavarois.",
    "kicker": "Haut-Palatinat · ancienne résidence des Wittelsbach",
    "lead": "Neumarkt s’est développé au croisement d’anciennes routes commerciales avant de devenir la résidence des comtes palatins Wittelsbach. Sa vieille ville associe tours gothiques, hôtel de ville emblématique et quartier Renaissance du château.",
    "support": "Explorez le centre historique, l’ancien ensemble résidentiel et les paysages du Jura bavarois sur la carte Europe Explorer.",
    "cta": "Explorer Neumarkt sur la carte",
    "storyTitle": "Marché marchand, cour princière et ville reconstruite",
    "story": "Neumarkt naît au XIIe siècle au croisement de routes commerciales ; son nom signifie « nouveau marché ». Une charte de l’empereur Frédéric II le désigne pour la première fois comme ville en 1235. En 1410, le comte palatin Jean en fait sa résidence et ouvre une période de splendeur de cour : le château, l’église Saint-Jean et l’hôtel de ville s’élèvent autour de l’actuelle Residenzplatz. Le Münster Saint-Jean, église-halle gothique tardive construite entre 1404 et 1434, conserve un baptistère roman de 1230 et une copie du retable d’Issenheim de Matthias Grünewald ; sa tour de 72 mètres marque la silhouette urbaine. L’hôtel de ville, daté d’environ 1430, sépare la rue du marché en marché haut et bas. Détruit en avril 1945, il fut reconstruit dans ses formes historiques en 1956–1957. Le château, la Hofkirche et l’ancien arsenal Reitstadel évoquent la culture de cour de la Renaissance. Au-dessus de la ville se dressent les ruines du château Wolfstein, mentionné dès 1120. Neumarkt raconte ainsi le commerce, la résidence princière et la reconstruction à travers ses rues.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Neumarkt devient résidence du comte palatin Jean en 1410 ; détruit en 1945, l’hôtel de ville est reconstruit dans ses formes historiques en 1956–1957.",
    "imageAlt": "Hôtel de ville gothique tardif de Neumarkt et son pignon à gradins",
    "back": "Retour au guide du Haut-Palatinat"
  },
  "it": {
    "locale": "it_IT",
    "country": "Germania",
    "region": "Alto Palatinato",
    "title": "Neumarkt in der Oberpfalz – antica residenza dei conti palatini | Europe Explorer",
    "description": "Scopri Neumarkt in Baviera: piazza storica, Münster di San Giovanni, castello palatino e patrimonio ai piedi del Giura Bavarese.",
    "kicker": "Alto Palatinato · antica residenza dei Wittelsbach",
    "lead": "Neumarkt nacque lungo antiche vie commerciali e divenne in seguito residenza dei conti palatini Wittelsbach. Il centro storico unisce torri gotiche, un municipio iconico e il quartiere del castello rinascimentale.",
    "support": "Esplora il centro storico, il complesso residenziale e i paesaggi del Giura Bavarese sulla mappa interattiva Europe Explorer.",
    "cta": "Esplora Neumarkt sulla mappa",
    "storyTitle": "Mercato commerciale, corte principesca e città ricostruita",
    "story": "Neumarkt nacque nel XII secolo all’incrocio di importanti vie commerciali; il suo nome significa «nuovo mercato». Nel 1235 una carta dell’imperatore Federico II lo definì per la prima volta città. Nel 1410 il conte palatino Giovanni lo scelse come residenza, inaugurando una stagione di splendore cortese: attorno all’attuale Residenzplatz sorsero il castello, la chiesa di San Giovanni e il municipio. Il Münster St. Johannes, chiesa gotica a sala costruita tra il 1404 e il 1434, custodisce un fonte battesimale romanico del 1230 e una copia della Pala di Isenheim di Matthias Grünewald; la sua torre di 72 metri domina il profilo urbano. Il municipio, risalente a circa il 1430, divide la strada del mercato in mercato superiore e inferiore. Distrutto nell’aprile 1945, fu ricostruito nelle forme storiche nel 1956–57. Il complesso del castello, la Hofkirche e l’antico arsenale Reitstadel ricordano la cultura di corte rinascimentale. Sopra la città si ergono le rovine del castello Wolfstein, documentato per la prima volta nel 1120. Neumarkt racconta così commercio, residenza principesca e ricostruzione attraverso le sue strade.",
    "factLabel": "Lo sapevi?",
    "fact": "Neumarkt divenne residenza del conte palatino Giovanni nel 1410; il municipio, distrutto nel 1945, fu ricostruito nelle forme storiche nel 1956–57.",
    "imageAlt": "Municipio tardogotico di Neumarkt con frontone a gradoni e torretta",
    "back": "Torna alla guida dell’Alto Palatinato"
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Duitsland",
    "region": "Opper-Palts",
    "title": "Neumarkt in der Oberpfalz – voormalige residentie van paltsgraven | Europe Explorer",
    "description": "Ontdek Neumarkt in Beieren: het historische marktplein, Münster St. Johannes, het paltsgrafelijke kasteel en erfgoed bij de Beierse Jura.",
    "kicker": "Opper-Palts · voormalige residentie van de Wittelsbachse paltsgraven",
    "lead": "Neumarkt groeide langs oude handelsroutes en werd later een residentie van de Wittelsbachse paltsgraven. De oude stad combineert gotische kerktorens, een markant raadhuis en een renaissancekasteelwijk.",
    "support": "Verken de historische binnenstad, het residentiecomplex en het landschap van de Beierse Jura op de interactieve Europe Explorer-kaart.",
    "cta": "Neumarkt op de kaart verkennen",
    "storyTitle": "Handelsmarkt, vorstelijk hof en een herbouwde stad",
    "story": "Neumarkt ontstond in de 12e eeuw op het kruispunt van handelswegen; de naam betekent ‘nieuwe markt’. In een oorkonde van keizer Frederik II wordt de plaats in 1235 voor het eerst als stad vermeld. In 1410 maakte paltsgraaf Johan Neumarkt tot zijn residentie en begon een periode van hoflijke pracht: rond het huidige Residenzplatz verrezen het kasteel, de Sint-Johanneskerk en het stadhuis. Het laatgotische Münster St. Johannes, gebouwd tussen 1404 en 1434, bezit een romaanse doopvont uit 1230 en een kopie van Matthias Grünewalds Isenheimer altaar; de 72 meter hoge toren bepaalt het stadsbeeld. Het stadhuis, van rond 1430, verdeelt de marktstraat in de Boven- en Benedenmarkt. In april 1945 werd het verwoest en in 1956–57 in historische vormen herbouwd. Het kasteelcomplex, de Hofkirche en het voormalige arsenaal Reitstadel herinneren aan de renaissancehofcultuur. Boven de stad liggen de ruïnes van kasteel Wolfstein, dat al in 1120 werd genoemd. Neumarkt vertelt zo via zijn straten over handel, vorstelijke residentie en wederopbouw.",
    "factLabel": "Wist je dat?",
    "fact": "Neumarkt werd in 1410 residentie van paltsgraaf Johan; het in 1945 verwoeste stadhuis werd in 1956–57 in historische vorm herbouwd.",
    "imageAlt": "Laatgotisch stadhuis van Neumarkt met karakteristieke trapgevel en torentje",
    "back": "Terug naar de gids van Opper-Palts"
  }
}
export async function onRequestGet({params}){const lang=params?.lang||'en';if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404});const t=T[lang]||T.en;const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\\n');const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('');const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Neumarkt in der Oberpfalz',alternateName:['Neumarkt in der Oberpfalz in der Oberpfalz'],description:t.description,url:canonical,image:PHOTO.src,address:{'@type':'PostalAddress',addressLocality:'Neumarkt in der Oberpfalz',addressRegion:'Bavaria',addressCountry:'DE'},geo:{'@type':'GeoCoordinates',latitude:Number(CENTER.lat),longitude:Number(CENTER.lon)}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Neumarkt in der Oberpfalz',item:canonical}]}];const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Neumarkt in der Oberpfalz</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Neumarkt in der Oberpfalz</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="5924" height="3949" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
