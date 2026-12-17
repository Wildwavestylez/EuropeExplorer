const SITE='https://europe-explorer.org'
const SLUG='/places/slovakia/hrad-reviste'
const CENTER={lat:'48.521629',lon:'18.722722',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Slovensko',de:'Slowakei',en:'Slovakia',es:'Eslovaquia',fr:'Slovaquie',it:'Slovacchia',nl:'Slowakije'}
const PARENT={route:'/places/slovakia/zarnovica',names:{cs:'Žarnovica',de:'Žarnovica',en:'Žarnovica',es:'Žarnovica',fr:'Žarnovica',it:'Žarnovica',nl:'Žarnovica'}}
const PHOTO={src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Revi%C5%A1te.jpg/1280px-Revi%C5%A1te.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Revi%C5%A1te.jpg',author:'Martinlv',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',width:1280,height:839}
const T={
  "cs": {
    "locale": "cs_SK",
    "name": "Hrad Revište",
    "title": "Hrad Revište – gotická pevnost nad meandrem Hronu | Europe Explorer",
    "description": "Objevte Hrad Revište nad řekou Hron: středověkou pevnost, která střežila obchodní cestu k báňským městům.",
    "kicker": "Středověká stráž nad údolím Hronu",
    "lead": "Na skalním ostrohu nad velkým meandrem Hronu se zachovaly zříceniny hradu, který kdysi kontroloval důležitou cestu do středoslovenských báňských měst. Gotické jádro, pozdější renesanční opevnění a výhledy do údolí dávají Revišti osobitou atmosféru.",
    "support": "Otevřete přesnou polohu hradu v mapě Europe Exploreru a prozkoumejte také historickou krajinu Pohroní.",
    "cta": "Prozkoumat Hrad Revište na mapě",
    "storyTitle": "Pevnost nad cestou do báňských měst",
    "factLabel": "Věděli jste?",
    "fact": "Revište a Šášovský hrad na opačné straně Hronu střežily stejný strategický průchod údolím.",
    "imageAlt": "Zřícenina hradu Revište s dochovanými kamennými věžemi a hradbami",
    "back": "Zpět na průvodce Žarnovicou",
    "visitTitle": "Informace k návštěvě",
    "visitText": "K hradu se přichází pěšky z Revištského Podzámčí po značené trase a naučném chodníku. Přístup může ovlivnit počasí i probíhající konzervační práce; před cestou si ověřte aktuální pokyny správce.",
    "officialLabel": "Oficiální stránky sdružení na záchranu hradu",
    "tourismLabel": "Slovakia.travel – informace pro návštěvníky",
    "story": "Hrad Revište stojí na skalním ostrohu nad pravým břehem Hronu, odkud bylo možné kontrolovat úzký průchod údolím. Přesné datum založení neznáme; počátky se kladou do druhé poloviny 13. století a první písemná zmínka pochází z roku 1265. Spolu se Šášovským hradem na protějším břehu chránil obchodní cestu ke středoslovenským báňským městům. Revište bývalo královským majetkem a střídalo držitele. V 15. století se zde prosadil Ján Jiskra z Brandýsa, později panství získali Dóczyovci. Gotické jádro doplnilo renesanční opevnění, předhradí a dělostřelecká bašta. Roku 1678 hrad dobyli vojáci Imricha Thökölyho a těžce jej poškodili. Po krátkém využití jako vojenské zázemí zpustl. V současnosti probíhá postupná obnova a zpřístupňování dochovaných částí hradu."
  },
  "de": {
    "locale": "de_SK",
    "name": "Burg Revište",
    "title": "Burg Revište – mittelalterliche Festung über dem Hronbogen | Europe Explorer",
    "description": "Entdecken Sie Burg Revište in der Slowakei: eine mittelalterliche Festung über dem Hron, die einst den Handelsweg zu den Bergbaustädten schützte.",
    "kicker": "Eine mittelalterliche Wacht über dem Hron-Tal",
    "lead": "Auf einem Felssporn über einer großen Schleife des Hron stehen die Ruinen einer Burg, die einst einen wichtigen Weg zu den Bergbaustädten Mittelslowakeis kontrollierte. Der gotische Kern, spätere Renaissancebefestigungen und der Blick ins Flusstal verleihen Revište seinen besonderen Charakter.",
    "support": "Öffnen Sie die genaue Lage auf der Europe-Explorer-Karte und entdecken Sie die historische Landschaft am mittleren Hron.",
    "cta": "Burg Revište auf der Karte entdecken",
    "storyTitle": "Eine Burg am Handelsweg zu den Bergbaustädten",
    "factLabel": "Schon gewusst?",
    "fact": "Revište und die Burg Šášov am gegenüberliegenden Hronufer bewachten gemeinsam den strategischen Talweg.",
    "imageAlt": "Ruine der Burg Revište mit erhaltenen steinernen Türmen und Mauern",
    "back": "Zurück zum Stadtführer Žarnovica",
    "visitTitle": "Besuch planen",
    "visitText": "Die Burg ist zu Fuß von Revištské Podzámčie über einen markierten Weg und einen Lehrpfad erreichbar. Wetter und laufende Sicherungsarbeiten können den Zugang beeinflussen; prüfen Sie vor der Anreise die aktuellen Hinweise des Betreibers.",
    "officialLabel": "Offizielle Website des Fördervereins",
    "tourismLabel": "Slovakia.travel – Besucherinformationen",
    "story": "Burg Revište erhebt sich auf einem Felssporn über dem Hron, von dem aus sich der enge Talweg kontrollieren ließ. Das genaue Gründungsjahr ist unbekannt; die Anfänge werden in die zweite Hälfte des 13. Jahrhunderts gesetzt, erstmals erwähnt wird die Burg 1265. Zusammen mit Burg Šášov am gegenüberliegenden Ufer schützte sie den Handelsweg zu den Bergbaustädten der Mittelslowakei. Revište wechselte mehrfach den Besitzer. Im 15. Jahrhundert hielt sich Ján Jiskra von Brandýs hier auf, später gelangte die Herrschaft an die Familie Dóczy. Der gotische Kern erhielt Renaissancebefestigungen, Vorburgen und eine Geschützbastion. 1678 nahmen Truppen des Aufständischen Imrich Thököly die Burg ein und beschädigten sie schwer. Nach einer kurzen Nutzung als Militärunterkunft verfiel sie."
  },
  "en": {
    "locale": "en_SK",
    "name": "Revište Castle",
    "title": "Revište Castle – a medieval stronghold above the Hron River | Europe Explorer",
    "description": "Explore Revište Castle in central Slovakia, a medieval fortress above the Hron that once guarded the trade route to the mining towns.",
    "kicker": "A medieval watch above the Hron valley",
    "lead": "The ruins of a castle stand on a rocky spur above a broad bend in the Hron River. Revište once watched over an important route to central Slovakia’s mining towns; its Gothic core, later Renaissance defences and sweeping valley views still give the site a strong sense of place.",
    "support": "Open the castle’s exact location on the Europe Explorer map and discover the historic landscape of the middle Hron valley.",
    "cta": "Explore Revište Castle on the map",
    "storyTitle": "Guarding the route to the mining towns",
    "factLabel": "Did you know?",
    "fact": "Revište and Šášov Castle on the opposite bank guarded the same strategic passage along the Hron.",
    "imageAlt": "Ruins of Revište Castle with surviving stone towers and defensive walls",
    "back": "Back to the Žarnovica guide",
    "visitTitle": "Visitor information",
    "visitText": "The castle is reached on foot from Revištské Podzámčie by a marked route and educational trail. Weather and ongoing conservation work may affect access, so check the operator’s latest guidance before travelling.",
    "officialLabel": "Official castle rescue association website",
    "tourismLabel": "Slovakia.travel – visitor information",
    "story": "Revište Castle stands on a rocky spur above the Hron, from which the narrow valley passage could be watched. Its exact foundation date is unknown; its origins are usually placed in the second half of the thirteenth century, and the first written reference dates to 1265. Together with Šášov Castle on the opposite bank, it protected a trade route to the mining towns of central Slovakia. The castle changed hands over the centuries. Ján Jiskra of Brandýs held it in the fifteenth century before it passed to the Dóczy family. The Gothic core gained Renaissance fortifications, outer baileys and an artillery bastion. In 1678, troops of Imrich Thököly captured and badly damaged the stronghold. After a brief period as military accommodation, it fell into ruin."
  },
  "es": {
    "locale": "es_SK",
    "name": "Castillo de Revište",
    "title": "Castillo de Revište – fortaleza medieval sobre el río Hron | Europe Explorer",
    "description": "Descubre el castillo de Revište, en Eslovaquia central: una fortaleza medieval que protegía la ruta comercial hacia las ciudades mineras.",
    "kicker": "Una fortaleza medieval sobre el valle del Hron",
    "lead": "Las ruinas del castillo se alzan sobre un espolón rocoso junto a un gran meandro del río Hron. Revište vigilaba una ruta esencial hacia las ciudades mineras del centro de Eslovaquia; su núcleo gótico, las defensas renacentistas y las vistas del valle conservan su singular carácter.",
    "support": "Abre la ubicación exacta en el mapa de Europe Explorer y descubre el paisaje histórico del curso medio del Hron.",
    "cta": "Explorar el castillo de Revište en el mapa",
    "storyTitle": "La defensa del camino hacia las ciudades mineras",
    "factLabel": "¿Sabías que…?",
    "fact": "Revište y el castillo de Šášov, en la orilla opuesta del Hron, vigilaban juntos el paso estratégico del valle.",
    "imageAlt": "Ruinas del castillo de Revište con torres y murallas de piedra conservadas",
    "back": "Volver a la guía de Žarnovica",
    "visitTitle": "Información para la visita",
    "visitText": "Se llega al castillo a pie desde Revištské Podzámčie por una ruta señalizada y un sendero educativo. El tiempo y los trabajos de conservación pueden afectar al acceso; consulta las indicaciones actuales del responsable antes de viajar.",
    "officialLabel": "Web oficial de la asociación de salvamento",
    "tourismLabel": "Slovakia.travel – información para visitantes",
    "story": "El castillo de Revište ocupa un espolón rocoso sobre el Hron, desde donde podía vigilarse el estrecho paso del valle. Se desconoce la fecha exacta de su fundación; sus orígenes suelen situarse en la segunda mitad del siglo XIII y la primera mención escrita data de 1265. Junto con el castillo de Šášov, en la orilla opuesta, protegía la ruta comercial hacia las ciudades mineras de Eslovaquia central. Revište cambió de manos varias veces. En el siglo XV estuvo vinculado a Ján Jiskra de Brandýs y más tarde pasó a la familia Dóczy. El núcleo gótico recibió fortificaciones renacentistas, antepatios y un bastión artillero. En 1678, las tropas de Imrich Thököly conquistaron la fortaleza y la dañaron gravemente. Tras servir brevemente como alojamiento militar, quedó abandonada."
  },
  "fr": {
    "locale": "fr_SK",
    "name": "Château de Revište",
    "title": "Château de Revište – forteresse médiévale au-dessus du Hron | Europe Explorer",
    "description": "Découvrez le château de Revište, en Slovaquie centrale : une forteresse médiévale qui protégeait la route commerciale des villes minières.",
    "kicker": "Une sentinelle médiévale au-dessus de la vallée du Hron",
    "lead": "Les ruines du château occupent un éperon rocheux dominant un grand méandre du Hron. Revište surveillait autrefois une route essentielle vers les villes minières du centre de la Slovaquie ; son noyau gothique, ses défenses Renaissance et ses vues sur la vallée lui donnent une identité singulière.",
    "support": "Affichez l’emplacement exact sur la carte Europe Explorer et découvrez le paysage historique du moyen Hron.",
    "cta": "Explorer le château de Revište sur la carte",
    "storyTitle": "Protéger la route des villes minières",
    "factLabel": "Le saviez-vous ?",
    "fact": "Revište et le château de Šášov, sur la rive opposée du Hron, surveillaient ensemble le passage stratégique de la vallée.",
    "imageAlt": "Ruines du château de Revište avec ses tours et remparts de pierre conservés",
    "back": "Retour au guide de Žarnovica",
    "visitTitle": "Préparer votre visite",
    "visitText": "Le château se rejoint à pied depuis Revištské Podzámčie par un itinéraire balisé et un sentier pédagogique. La météo et les travaux de conservation peuvent modifier l’accès ; consultez les dernières consignes du gestionnaire avant votre déplacement.",
    "officialLabel": "Site officiel de l’association de sauvegarde",
    "tourismLabel": "Slovakia.travel – informations visiteurs",
    "story": "Le château de Revište occupe un éperon rocheux au-dessus du Hron, d’où l’on pouvait surveiller le passage étroit de la vallée. Sa date exacte de fondation reste inconnue ; ses origines sont situées dans la seconde moitié du XIIIe siècle et sa première mention écrite remonte à 1265. Avec le château de Šášov, sur la rive opposée, il protégeait la route commerciale des villes minières du centre de la Slovaquie. Revište changea plusieurs fois de mains. Au XVe siècle, Ján Jiskra de Brandýs y fut présent, avant que le domaine ne passe à la famille Dóczy. Le noyau gothique reçut des fortifications Renaissance, des avant-cours et un bastion d’artillerie. En 1678, les troupes d’Imrich Thököly prirent la place et l’endommagent lourdement. Après une brève utilisation militaire, elle tomba en ruine."
  },
  "it": {
    "locale": "it_SK",
    "name": "Castello di Revište",
    "title": "Castello di Revište – fortezza medievale sopra il fiume Hron | Europe Explorer",
    "description": "Scopri il castello di Revište, nella Slovacchia centrale: una fortezza medievale che proteggeva la via commerciale verso le città minerarie.",
    "kicker": "Una sentinella medievale sulla valle dell’Hron",
    "lead": "Le rovine del castello sorgono su uno sperone roccioso sopra un’ampia ansa del fiume Hron. Revište controllava un’importante via verso le città minerarie della Slovacchia centrale; il nucleo gotico, le difese rinascimentali e i panorami sulla valle ne definiscono ancora il carattere.",
    "support": "Apri la posizione esatta sulla mappa di Europe Explorer e scopri il paesaggio storico del medio Hron.",
    "cta": "Esplora il castello di Revište sulla mappa",
    "storyTitle": "A guardia della via verso le città minerarie",
    "factLabel": "Lo sapevi?",
    "fact": "Revište e il castello di Šášov, sulla riva opposta dell’Hron, sorvegliavano insieme lo stesso passaggio strategico.",
    "imageAlt": "Rovine del castello di Revište con torri e mura in pietra ancora conservate",
    "back": "Torna alla guida di Žarnovica",
    "visitTitle": "Informazioni per la visita",
    "visitText": "Il castello si raggiunge a piedi da Revištské Podzámčie lungo un percorso segnalato e un sentiero didattico. Il meteo e i lavori di conservazione possono influire sull’accesso; verifica le indicazioni aggiornate del gestore prima della partenza.",
    "officialLabel": "Sito ufficiale dell’associazione per il recupero",
    "tourismLabel": "Slovakia.travel – informazioni per i visitatori",
    "story": "Il castello di Revište sorge su uno sperone roccioso sopra l’Hron, da cui si poteva controllare il passaggio più stretto della valle. La data esatta della fondazione è sconosciuta; le origini vengono collocate nella seconda metà del XIII secolo e la prima menzione scritta risale al 1265. Insieme al castello di Šášov, sulla riva opposta, proteggeva la via commerciale verso le città minerarie della Slovacchia centrale. Revište cambiò più volte proprietario. Nel XV secolo vi fu presente Ján Jiskra di Brandýs; in seguito il dominio passò alla famiglia Dóczy. Il nucleo gotico venne ampliato con fortificazioni rinascimentali, cortili esterni e un bastione per l’artiglieria. Nel 1678 le truppe di Imrich Thököly conquistarono la fortezza e la danneggiarono gravemente."
  },
  "nl": {
    "locale": "nl_SK",
    "name": "Kasteel Revište",
    "title": "Kasteel Revište – middeleeuwse burcht boven de rivier de Hron | Europe Explorer",
    "description": "Ontdek kasteel Revište in Midden-Slowakije: een middeleeuwse vesting die ooit de handelsroute naar de mijnsteden bewaakte.",
    "kicker": "Een middeleeuwse wacht boven het Hron-dal",
    "lead": "De ruïnes van het kasteel liggen op een rotsachtige uitloper boven een grote bocht van de rivier de Hron. Revište bewaakte ooit een belangrijke route naar de mijnsteden van Midden-Slowakije; de gotische kern, latere renaissanceverdediging en het uitzicht over het dal geven de plek een eigen karakter.",
    "support": "Open de exacte locatie op de kaart van Europe Explorer en ontdek het historische landschap langs de middenloop van de Hron.",
    "cta": "Ontdek kasteel Revište op de kaart",
    "storyTitle": "De route naar de mijnsteden bewaken",
    "factLabel": "Wist je dat?",
    "fact": "Revište en kasteel Šášov aan de overkant van de Hron bewaakten samen dezelfde strategische doorgang door het dal.",
    "imageAlt": "Ruïnes van kasteel Revište met bewaard gebleven stenen torens en muren",
    "back": "Terug naar de stadsgids van Žarnovica",
    "visitTitle": "Bezoekersinformatie",
    "visitText": "Het kasteel is te voet bereikbaar vanuit Revištské Podzámčie via een gemarkeerde route en een educatief wandelpad. Het weer en lopende conserveringswerken kunnen de toegang beïnvloeden; controleer vóór vertrek de actuele aanwijzingen van de beheerder.",
    "officialLabel": "Officiële website van de reddingsvereniging",
    "tourismLabel": "Slovakia.travel – bezoekersinformatie",
    "story": "Kasteel Revište staat op een rotsuitloper boven de Hron, vanwaar de nauwe doorgang door het dal kon worden bewaakt. Het exacte bouwjaar is onbekend; de oorsprong wordt meestal in de tweede helft van de dertiende eeuw geplaatst en de eerste schriftelijke vermelding dateert uit 1265. Samen met kasteel Šášov aan de overkant beschermde het de handelsroute naar de mijnsteden van Midden-Slowakije. Revište wisselde door de eeuwen heen van eigenaar. In de vijftiende eeuw was Ján Jiskra van Brandýs er actief; later kwam het domein in handen van de familie Dóczy. De gotische kern kreeg renaissanceversterkingen, voorburchten en een artilleriebastion. In 1678 veroverden troepen van Imrich Thököly de burcht en beschadigden haar zwaar. Na een korte periode als militaire huisvesting raakte ze in verval."
  }
}
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'SK',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
function compactStory(story){let result='';for(const sentence of story.split(/(?<=[.!?])\s+/)){const next=(result+' '+sentence).trim();if(next.length>800)break;result=next;}return result;}
function breadcrumbHtml(lang){return '<nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/slovakia">'+esc(COUNTRY[lang])+'</a><span aria-hidden="true">/</span><a href="/'+lang+PARENT.route+'">'+esc(PARENT.names[lang])+'</a><span aria-hidden="true">/</span><span aria-current="page">'+esc(T[lang].name)+'</span></nav>'}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=T[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const jsonLd=[{'@context':'https://schema.org','@type':'TouristAttraction',name:t.name,alternateName:['Revište','Reuisce','Burg Scharnowitz'],description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:Number(CENTER.lat),longitude:Number(CENTER.lon)},address:{'@type':'PostalAddress',addressLocality:'Žarnovica',addressRegion:'Banskobystrický kraj',addressCountry:'SK'}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/slovakia'},{'@type':'ListItem',position:2,name:PARENT.names[lang],item:SITE+'/'+lang+PARENT.route},{'@type':'ListItem',position:3,name:t.name,item:canonical}]}]
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${esc(t.imageAlt)}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px monospace}.languages a.active{color:#f2a65a;background:#263647}.hero{padding:48px clamp(24px,8vw,130px);background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:0 auto}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px monospace;letter-spacing:1px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(320px,.95fr);gap:clamp(30px,5vw,72px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 16px;font:10px monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(40px,6vw,74px)/1.05 Manrope,sans-serif;letter-spacing:-2.8px;color:#f4f1e9;margin:0 0 18px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 16px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:16px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:54px 28px 62px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:26px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.visit{padding:34px clamp(24px,8vw,130px) 50px;background:#142437;border-top:1px solid #293b4c}.visit-inner{max-width:1180px;margin:0 auto}.visit h2{font:650 clamp(23px,3vw,32px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 12px}.visit p{max-width:850px;color:#b9c6cf;line-height:1.8}.visit-links{display:flex;flex-wrap:wrap;gap:12px;margin-top:18px}.visit-links a{display:inline-flex;align-items:center;min-height:48px;padding:12px 16px;border:1px solid #53697a;border-radius:4px;color:#f1c08d;text-decoration:none;font:600 13px Manrope,sans-serif}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:26px}.hero{padding-top:36px}.story{padding:40px 24px 46px}.visit{padding:30px 24px 40px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 34px}.hero h1{letter-spacing:-1.6px}.cta{width:100%}.story{padding:32px 22px 40px}.visit-links{flex-direction:column}.visit-links a{justify-content:center}.foot{align-items:flex-start;flex-direction:column}}</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER / DISCOVER</span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="hero-inner">${breadcrumbHtml(lang)}<div class="hero-grid"><div class="copy"><p class="kicker">${esc(t.kicker)}</p><h1>${esc(t.name)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${esc(PHOTO.author)} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(compactStory(t.story))}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>
<section class="visit" aria-labelledby="visit-title"><div class="visit-inner"><h2 id="visit-title">${esc(t.visitTitle)}</h2><p>${esc(t.visitText)}</p><div class="visit-links"><a href="https://hradreviste.sk/" target="_blank" rel="noopener noreferrer">${esc(t.officialLabel)} ↗</a><a href="https://slovakia.travel/en/the-castle-reviste" target="_blank" rel="noopener noreferrer">${esc(t.tourismLabel)} ↗</a></div></div></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${PARENT.route}">${esc(t.back)} ↗</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
