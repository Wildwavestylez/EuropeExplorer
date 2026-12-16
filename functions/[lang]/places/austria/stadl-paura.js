import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org',SLUG='/places/austria/stadl-paura',DESTINATION_ID='at-stadl-paura'
const CENTER={lat:'48.0837',lon:'13.8587',zoom:'15'},SUPPORTED=['cs','de','en','es','fr','it','nl'],COUNTRY_PATH='/places/austria',REGION_PATH='/places/austria/upper-austria'
const PHOTO={src:'https://www.stadl-paura.at/Bilder/Dreifaltigkeitskirche-Sonnenuntergang',filePage:'https://www.stadl-paura.at/Dreifaltigkeitskirche_3',author:'Stadtgemeinde Stadl-Paura',license:'Municipal website; reuse permission to be verified',licenseUrl:'https://www.stadl-paura.at/Dreifaltigkeitskirche_3',width:1200,height:800}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char])}
const LANGS={
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Stadl-Paura – barokní Dreifaltigkeitskirche a tradice solné plavby | Europe Explorer",
    "description": "Objevte Stadl-Paura v Horním Rakousku: jedinečný trojúhelníkový půdorys kostela Nejsvětější Trojice, solné sklady a historickou plavbu po Traunu.",
    "kicker": "Městečko, kde se potkává barokní víra a říční obchod",
    "lead": "Stadl-Paura vypráví dva neobyčejné příběhy: barokní kostel, který svou architekturou znázorňuje Nejsvětější Trojici, a dávnou solnou plavbu po řece Traun, jež přinesla místu obchodní význam.",
    "support": "Prozkoumejte Dreifaltigkeitskirche, Salzstadeln, Schiffleutmuseum i stezky podél Traunu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Stadl-Paura na mapě",
    "storyTitle": "Trojjediný barokní chrám a řeka, která přepravovala bílé zlato",
    "factLabel": "Věděli jste?",
    "fact": "Solná plavba po Traunu je se Stadl-Paura doložena od roku 1311; Dreifaltigkeitskirche vznikla jako votivní stavba po morové epidemii roku 1713.",
    "imageAlt": "Barokní Dreifaltigkeitskirche v Stadl-Paura, kostel s neobvyklým trojúhelníkovým půdorysem",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Stadl-Paura leží na soutoku řek Traun a Ager, v krajině, kde se po staletí setkávaly cesty, voda a obchod. Od roku 1311 je místo spojeno se solnou plavbou po Traunu: sůl z oblasti Salzkammergut, tehdejší „bílé zlato“, se zde překládala do skladů zvaných Salzstadeln a pokračovala dál směrem k Dunaji. Práce lodníků, stavba plavidel i náročné tažení proti proudu připomínají Schiffleutmuseum a tematická stezka podél řeky. Druhou výraznou kapitolou je Dreifaltigkeitskirche. Lambachský opat Maximilian Pagl ji slíbil vystavět, když roku 1713 oblast minula morová epidemie. Stavitel Johann Michael Prunner vytvořil v letech 1714–1725 chrám, jehož trojúhelník a kruh, tři vstupy, oltáře i varhany vyjadřují jednotu Trojice. Stadl-Paura tak spojuje říční hospodářství s mimořádným barokním uměním."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Stadl-Paura – Dreifaltigkeitskirche und Salzschifffahrt | Europe Explorer",
    "description": "Entdecken Sie Stadl-Paura in Oberösterreich: den außergewöhnlichen Dreiecksgrundriss der Dreifaltigkeitskirche, historische Salzstadeln und die Salzschifffahrt auf der Traun.",
    "kicker": "Ein Ort zwischen barocker Glaubenskunst und Flusshandel",
    "lead": "Stadl-Paura erzählt zwei außergewöhnliche Geschichten: eine Barockkirche, deren Architektur die Heilige Dreifaltigkeit versinnbildlicht, und die jahrhundertealte Salzschifffahrt auf der Traun, die dem Ort wirtschaftliche Bedeutung gab.",
    "support": "Entdecken Sie Dreifaltigkeitskirche, Salzstadeln, Schiffleutmuseum und die Wege entlang der Traun auf der Europe-Explorer-Karte.",
    "cta": "Stadl-Paura auf der Karte entdecken",
    "storyTitle": "Dreifaltige Barockkunst und ein Fluss, der das weiße Gold trug",
    "factLabel": "Schon gewusst?",
    "fact": "Die Salzschifffahrt auf der Traun ist seit 1311 mit Stadl-Paura verbunden; die Dreifaltigkeitskirche entstand nach der Pest von 1713 als Gelöbniskirche.",
    "imageAlt": "Barocke Dreifaltigkeitskirche in Stadl-Paura mit ihrem ungewöhnlichen dreieckigen Grundriss",
    "back": "Zurück zum Oberösterreich-Guide",
    "story": "Stadl-Paura liegt am Zusammenfluss von Traun und Ager, in einer Landschaft, in der sich seit Jahrhunderten Wege, Wasser und Handel begegnen. Seit 1311 ist der Ort mit der Salzschifffahrt auf der Traun verbunden: Salz aus dem Salzkammergut, das damalige „weiße Gold“, wurde hier in sogenannten Salzstadeln umgeschlagen und weiter Richtung Donau transportiert. Die Arbeit der Schiffer, der Bootsbau und das mühsame Ziehen der Schiffe flussaufwärts werden im Schiffleutmuseum und auf dem Themenweg am Fluss lebendig. Ein zweites prägendes Kapitel ist die Dreifaltigkeitskirche. Der Lambacher Abt Maximilian Pagl gelobte ihren Bau, nachdem die Pest 1713 die Gegend verschont hatte. Baumeister Johann Michael Prunner schuf von 1714 bis 1725 einen Kirchenraum, dessen Dreieck und Kreis, drei Eingänge, Altäre und Orgeln die Einheit der Dreifaltigkeit ausdrücken. Stadl-Paura verbindet so Flusshandel mit außergewöhnlicher barocker Kunst."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Stadl-Paura – Dreifaltigkeitskirche and historic salt shipping | Europe Explorer",
    "description": "Discover Stadl-Paura in Upper Austria: the remarkable triangular Trinity Church, historic salt storehouses and the centuries-old salt trade on the Traun.",
    "kicker": "A riverside town shaped by baroque faith and trade",
    "lead": "Stadl-Paura holds two remarkable stories: a Baroque church whose architecture expresses the Holy Trinity, and the historic salt shipping on the Traun that made the town an important trading place.",
    "support": "Explore the Dreifaltigkeitskirche, Salzstadeln, Schiffleutmuseum and riverside paths on the Europe Explorer map.",
    "cta": "Explore Stadl-Paura on the map",
    "storyTitle": "A threefold Baroque masterpiece beside a river carrying white gold",
    "factLabel": "Did you know?",
    "fact": "Salt shipping on the Traun has been associated with Stadl-Paura since 1311; the Trinity Church was built as a votive church after the plague of 1713.",
    "imageAlt": "Baroque Dreifaltigkeitskirche in Stadl-Paura, known for its unusual triangular architectural plan",
    "back": "Back to the Upper Austria guide",
    "story": "Stadl-Paura stands where the Traun and Ager rivers meet, in a landscape where waterways, routes and commerce have crossed for centuries. Since 1311, the town has been closely tied to salt shipping on the Traun. Salt from the Salzkammergut—the region’s precious “white gold”—was transferred into storehouses known as Salzstadeln before continuing toward the Danube. The work of boatmen, vessel building and the demanding practice of hauling boats upstream are recalled at the Schiffleutmuseum and along the riverside heritage trail. Another defining chapter is the Dreifaltigkeitskirche. Lambach’s abbot Maximilian Pagl vowed to build a special church after the plague spared the area in 1713. Between 1714 and 1725, architect Johann Michael Prunner created a remarkable sanctuary whose triangle and circle, three entrances, altars and organs express the unity of the Holy Trinity. Stadl-Paura brings together the history of river trade and an exceptional work of Baroque art."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Stadl-Paura – iglesia de la Trinidad y navegación histórica de la sal | Europe Explorer",
    "description": "Descubre Stadl-Paura en Alta Austria: la singular iglesia barroca de planta triangular, los antiguos almacenes de sal y el transporte salino por el Traun.",
    "kicker": "Un pueblo ribereño entre la fe barroca y el comercio",
    "lead": "Stadl-Paura reúne dos historias extraordinarias: una iglesia barroca cuya arquitectura representa la Santísima Trinidad y la antigua navegación de la sal por el Traun, que dio importancia comercial al lugar.",
    "support": "Explora la Dreifaltigkeitskirche, los Salzstadeln, el museo de barqueros y los senderos junto al Traun en el mapa de Europe Explorer.",
    "cta": "Explorar Stadl-Paura en el mapa",
    "storyTitle": "Arte barroco trinitario junto al río que transportaba el oro blanco",
    "factLabel": "¿Sabías que…?",
    "fact": "El transporte de sal por el Traun está ligado a Stadl-Paura desde 1311; la iglesia de la Trinidad se levantó como voto tras la peste de 1713.",
    "imageAlt": "Iglesia barroca Dreifaltigkeitskirche de Stadl-Paura, famosa por su inusual planta triangular",
    "back": "Volver a la guía de Alta Austria",
    "story": "Stadl-Paura se encuentra en la confluencia de los ríos Traun y Ager, en un paisaje donde durante siglos se cruzaron rutas, agua y comercio. Desde 1311, el lugar está estrechamente ligado al transporte de sal por el Traun. La sal del Salzkammergut, el valioso «oro blanco» de la época, se descargaba aquí en almacenes llamados Salzstadeln y continuaba hacia el Danubio. El trabajo de los barqueros, la construcción de embarcaciones y el esfuerzo de remolcarlas contra corriente se recuerdan en el Schiffleutmuseum y en el sendero histórico junto al río. Otro capítulo esencial es la Dreifaltigkeitskirche. El abad de Lambach Maximilian Pagl prometió construirla después de que la peste de 1713 pasara de largo. Entre 1714 y 1725, el arquitecto Johann Michael Prunner creó un templo cuyo triángulo y círculo, tres entradas, altares y órganos expresan la unidad de la Trinidad. Stadl-Paura une así el legado del comercio fluvial con una obra excepcional del barroco."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Stadl-Paura – église de la Trinité et transport historique du sel | Europe Explorer",
    "description": "Découvrez Stadl-Paura en Haute-Autriche : l’église baroque au plan triangulaire, les anciens entrepôts de sel et la navigation salinière sur la Traun.",
    "kicker": "Un village fluvial entre foi baroque et commerce",
    "lead": "Stadl-Paura possède deux histoires remarquables : une église baroque dont l’architecture évoque la Sainte Trinité et l’ancienne navigation du sel sur la Traun, qui fit du lieu un centre d’échanges.",
    "support": "Explorez la Dreifaltigkeitskirche, les Salzstadeln, le musée des bateliers et les sentiers de la Traun sur la carte Europe Explorer.",
    "cta": "Explorer Stadl-Paura sur la carte",
    "storyTitle": "Un chef-d’œuvre baroque trinitaire au bord de la rivière de l’or blanc",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le transport du sel sur la Traun est lié à Stadl-Paura depuis 1311 ; l’église de la Trinité fut édifiée après l’épidémie de peste de 1713.",
    "imageAlt": "Église baroque Dreifaltigkeitskirche de Stadl-Paura, remarquable par son plan triangulaire",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Stadl-Paura se trouve au confluent de la Traun et de l’Ager, dans un paysage où voies de circulation, eau et commerce se rencontrent depuis des siècles. Depuis 1311, le village est lié au transport du sel sur la Traun. Le sel du Salzkammergut, précieux « or blanc » de l’époque, était transbordé ici dans des entrepôts appelés Salzstadeln avant de poursuivre sa route vers le Danube. Le travail des bateliers, la construction des embarcations et leur halage difficile vers l’amont sont évoqués au Schiffleutmuseum et sur le sentier historique longeant la rivière. L’autre chapitre majeur est la Dreifaltigkeitskirche. L’abbé de Lambach Maximilian Pagl fit le vœu de construire une église particulière après que la peste de 1713 eut épargné la région. De 1714 à 1725, l’architecte Johann Michael Prunner conçut un sanctuaire dont triangle et cercle, trois entrées, autels et orgues expriment l’unité de la Trinité. Stadl-Paura associe ainsi mémoire du commerce fluvial et art baroque exceptionnel."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Stadl-Paura – chiesa della Trinità e storica navigazione del sale | Europe Explorer",
    "description": "Scopri Stadl-Paura in Alta Austria: la singolare chiesa barocca a pianta triangolare, gli antichi magazzini del sale e il trasporto fluviale sulla Traun.",
    "kicker": "Un borgo sul fiume tra fede barocca e commercio",
    "lead": "Stadl-Paura racconta due storie straordinarie: una chiesa barocca la cui architettura rappresenta la Santissima Trinità e l’antica navigazione del sale sulla Traun, che rese il paese un centro commerciale.",
    "support": "Esplora la Dreifaltigkeitskirche, i Salzstadeln, il museo dei barcaioli e i sentieri lungo la Traun sulla mappa Europe Explorer.",
    "cta": "Esplora Stadl-Paura sulla mappa",
    "storyTitle": "Un capolavoro barocco trinitario accanto al fiume dell’oro bianco",
    "factLabel": "Lo sapevi?",
    "fact": "Il trasporto del sale sulla Traun è legato a Stadl-Paura dal 1311; la chiesa della Trinità fu costruita come voto dopo la peste del 1713.",
    "imageAlt": "Chiesa barocca Dreifaltigkeitskirche a Stadl-Paura, celebre per la sua insolita pianta triangolare",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Stadl-Paura sorge alla confluenza dei fiumi Traun e Ager, in un paesaggio dove da secoli si incontrano vie di comunicazione, acqua e commercio. Dal 1311 il paese è legato alla navigazione del sale sulla Traun. Il sale del Salzkammergut, il prezioso «oro bianco» dell’epoca, veniva trasferito qui nei magazzini chiamati Salzstadeln e poi trasportato verso il Danubio. Il lavoro dei barcaioli, la costruzione delle imbarcazioni e la difficile operazione di trainarle controcorrente sono ricordati nel Schiffleutmuseum e lungo il sentiero storico sul fiume. Un altro capitolo fondamentale è la Dreifaltigkeitskirche. L’abate di Lambach Maximilian Pagl promise di far costruire una chiesa speciale dopo che la peste del 1713 risparmiò la zona. Tra il 1714 e il 1725 l’architetto Johann Michael Prunner realizzò un santuario in cui triangolo e cerchio, tre ingressi, altari e organi esprimono l’unità della Trinità. Stadl-Paura unisce così la storia del commercio fluviale a un’opera eccezionale dell’arte barocca."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Stadl-Paura – Drievuldigheidskerk en historische zoutvaart | Europe Explorer",
    "description": "Ontdek Stadl-Paura in Opper-Oostenrijk: de bijzondere barokke kerk met driehoekige plattegrond, historische zoutpakhuizen en zouttransport over de Traun.",
    "kicker": "Rivierdorp tussen barok geloof en handel",
    "lead": "Stadl-Paura vertelt twee bijzondere verhalen: een barokke kerk waarvan de architectuur de Heilige Drie-eenheid verbeeldt en de historische zoutvaart op de Traun, die het dorp een handelsfunctie gaf.",
    "support": "Verken de Dreifaltigkeitskirche, Salzstadeln, het schippersmuseum en wandelpaden langs de Traun op de Europe Explorer-kaart.",
    "cta": "Stadl-Paura op de kaart ontdekken",
    "storyTitle": "Een barok meesterwerk met drie-eenheid aan de rivier van het witte goud",
    "factLabel": "Wist je dat?",
    "fact": "De zoutvaart op de Traun is sinds 1311 met Stadl-Paura verbonden; de Drievuldigheidskerk werd na de pest van 1713 als geloftekerk gebouwd.",
    "imageAlt": "Barokke Dreifaltigkeitskirche in Stadl-Paura met haar opvallende driehoekige bouwplan",
    "back": "Terug naar de gids voor Opper-Oostenrijk",
    "story": "Stadl-Paura ligt bij de samenvloeiing van de Traun en de Ager, in een landschap waar waterwegen, routes en handel eeuwenlang samenkwamen. Sinds 1311 is het dorp verbonden met de zoutvaart over de Traun. Zout uit het Salzkammergut, het kostbare „witte goud” van die tijd, werd hier overgeladen in opslagplaatsen die Salzstadeln heetten en reisde vervolgens verder richting Donau. Het werk van schippers, de bouw van boten en het zware trekken van schepen tegen de stroom in komen tot leven in het Schiffleutmuseum en langs het historische wandelpad aan de rivier. Een tweede belangrijk verhaal is de Dreifaltigkeitskirche. Abt Maximilian Pagl van Lambach beloofde een bijzondere kerk te bouwen nadat de pest van 1713 de streek had gespaard. Tussen 1714 en 1725 ontwierp architect Johann Michael Prunner een kerk waarin driehoek en cirkel, drie ingangen, altaren en orgels de eenheid van de Drie-eenheid uitbeelden. Zo verbindt Stadl-Paura de geschiedenis van rivierhandel met uitzonderlijke barokke kunst."
  }
}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'AT',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase();if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const breadcrumb='<nav aria-label="Breadcrumb" class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+escapeHtml(t.country)+'</a><span aria-hidden="true">›</span><a href="/'+lang+REGION_PATH+'">'+escapeHtml(t.region)+'</a><span aria-hidden="true">›</span><span aria-current="page">Stadl-Paura</span></nav>'
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Stadl-Paura',containedInPlace:{'@type':'AdministrativeArea',name:t.region},description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:48.0837,longitude:13.8587}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Stadl-Paura',item:canonical}]}]
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Stadl-Paura</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="800" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
