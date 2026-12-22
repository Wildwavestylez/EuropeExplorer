// Hrad Krásna Hôrka — localized landmark landing page.
const SITE='https://europe-explorer.org'
const SLUG='/places/slovakia/krasna-horka'
const CENTER={lat:'48.658742',lon:'20.602911',zoom:'16'}
const PARENT={route:'/places/slovakia/roznava',name:'Rožňava'}
const COUNTRY={cs:'Slovensko',de:'Slowakei',en:'Slovakia',es:'Eslovaquia',fr:'Slovaquie',it:'Slovacchia',nl:'Slowakije'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Kr%C3%A1sna_H%C3%B4rka.jpg/960px-Kr%C3%A1sna_H%C3%B4rka.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Kr%C3%A1sna_H%C3%B4rka.jpg",
  "author": "Palickap",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 720
}
const T={
  "cs": {
    "locale": "cs_SK",
    "name": "Hrad Krásna Hôrka",
    "title": "Hrad Krásna Hôrka – historická pevnost Horního Gemeru | Europe Explorer",
    "description": "Poznejte hrad Krásna Hôrka nad Krásnohorským Podhradím. Objevte jeho středověké počátky, renesanční přestavby, rod Andrássyů i probíhající obnovu.",
    "kicker": "Hradní dominanta Horního Gemeru",
    "lead": "Na strmém kopci nad Krásnohorským Podhradím se zvedá hrad, který po staletí střežil cesty Gemerem. Jeho silueta připomíná středověké počátky, renesanční přestavby i příběh rodu Andrássyů.",
    "support": "Prohlédněte si polohu hradu na mapě Europe Exploreru a objevujte historická místa v okolí Rožňavy.",
    "cta": "Zobrazit hrad na mapě",
    "storyTitle": "Od strážního hradu k rodovému muzeu",
    "factLabel": "Věděli jste?",
    "fact": "Rodové muzeum Andrássyů bylo na hradě zpřístupněno už v roce 1867.",
    "imageAlt": "Hrad Krásna Hôrka na strmém kopci nad obcí Krásnohorské Podhradie",
    "back": "Zpět do Rožňavy",
    "story": "Krásná Hôrka vyrůstá na strmém kuželovitém kopci nad obcí Krásnohorské Podhradie a po staletí střežila důležitou cestu Gemerem. Její počátky sahají do 13. století, kdy zde Bebekové budovali strážní hrad spojený s obchodními trasami a nerostným bohatstvím regionu. V 16. století se gotické jádro proměňovalo v mohutnější renesanční pevnost; později přibyly barokní úpravy a kaple. Od 17. století je s hradem spojen rod Andrássyů. Právě oni v 19. století uchovali jeho historické vybavení a roku 1867 zpřístupnili rodové muzeum. Hrad tak nebyl jen vojenským bodem, ale také pamětí šlechtického rodu a kraje. Po ničivém požáru v březnu 2012 začala dlouhá obnova. Slovenské národní muzeum dnes připravuje její další etapy; areál zůstává pro veřejnost uzavřený.",
    "visitTitle": "Aktuální informace k návštěvě",
    "visitText": "Hrad je v současnosti uzavřen pro veřejnost kvůli rekonstrukci. Termín znovuotevření zatím nebyl oznámen. Před cestou ověřte aktuální informace u Slovenského národního muzea; hradní interiéry ani areál nejsou přístupné.",
    "officialLabel": "Oficiální informace SNM",
    "restorationLabel": "Průběh obnovy hradu"
  },
  "de": {
    "locale": "de_SK",
    "name": "Burg Krásna Hôrka",
    "title": "Burg Krásna Hôrka – Geschichte des oberen Gemer | Europe Explorer",
    "description": "Entdecken Sie Burg Krásna Hôrka über Krásnohorské Podhradie: mittelalterliche Ursprünge, Renaissanceumbauten, die Familie Andrássy und die laufende Restaurierung.",
    "kicker": "Das Wahrzeichen des oberen Gemer",
    "lead": "Auf einem steilen Hügel über Krásnohorské Podhradie erhebt sich eine Burg, die einst die Wege des Gemer bewachte. Ihre Silhouette erzählt von mittelalterlichen Anfängen, Renaissanceumbauten und der Familie Andrássy.",
    "support": "Finden Sie die Burg auf der Europe-Explorer-Karte und entdecken Sie historische Orte rund um Rožňava.",
    "cta": "Burg auf der Karte anzeigen",
    "storyTitle": "Von der Wachburg zum Familienmuseum",
    "factLabel": "Schon gewusst?",
    "fact": "Das Familienmuseum der Andrássys wurde bereits 1867 auf der Burg eröffnet.",
    "imageAlt": "Burg Krásna Hôrka auf einem steilen Hügel über Krásnohorské Podhradie",
    "back": "Zurück nach Rožňava",
    "story": "Hoch über Krásnohorské Podhradie erhebt sich die Burg Krásna Hôrka auf einem steilen Hügel. Sie prägt den oberen Gemer und bewachte einst einen Handelsweg. Ihre Anfänge reichen ins 13. Jahrhundert zurück, als die Familie Bebek hier eine Wachburg errichten ließ. Im 16. Jahrhundert entwickelte sich der gotische Kern zu einer Renaissancefestung; später kamen barocke Umbauten und eine Kapelle hinzu. Seit dem 17. Jahrhundert ist die Burg mit der Familie Andrássy verbunden. Im 19. Jahrhundert bewahrte sie die Ausstattung und richtete 1867 ein Familienmuseum ein. So wurde die Burg auch zum Erinnerungsort der Familie und der Region. Nach dem Brand im März 2012 begann eine langwierige Restaurierung. Das Slowakische Nationalmuseum bereitet weitere Arbeiten vor; die Burg bleibt geschlossen.",
    "visitTitle": "Aktuelle Besucherinformationen",
    "visitText": "Die Burg ist wegen der laufenden Restaurierung derzeit für die Öffentlichkeit geschlossen. Ein Wiedereröffnungstermin wurde noch nicht bekannt gegeben. Prüfen Sie vor Ihrer Reise die aktuellen Hinweise des Slowakischen Nationalmuseums; Innenräume und Burgareal sind nicht zugänglich.",
    "officialLabel": "Offizielle Informationen des SNM",
    "restorationLabel": "Stand der Restaurierung"
  },
  "en": {
    "locale": "en_SK",
    "name": "Krásna Hôrka Castle",
    "title": "Krásna Hôrka Castle – Heritage of Upper Gemer | Europe Explorer",
    "description": "Discover Krásna Hôrka Castle above Krásnohorské Podhradie: its medieval origins, Renaissance rebuilding, the Andrássy family and ongoing restoration.",
    "kicker": "A landmark above Upper Gemer",
    "lead": "A castle rises on the steep hill above Krásnohorské Podhradie, once guarding the routes through Gemer. Its silhouette reflects medieval origins, Renaissance rebuilding and the story of the Andrássy family.",
    "support": "Locate the castle on the Europe Explorer map and discover historic places around Rožňava.",
    "cta": "View the castle on the map",
    "storyTitle": "From a watch castle to a family museum",
    "factLabel": "Did you know?",
    "fact": "The Andrássy family museum at the castle opened to visitors as early as 1867.",
    "imageAlt": "Krásna Hôrka Castle on a steep hill above Krásnohorské Podhradie",
    "back": "Back to Rožňava",
    "story": "Krásna Hôrka Castle rises above Krásnohorské Podhradie on a steep hill. For centuries it has shaped the landscape of Upper Gemer and once guarded a trade route. Its origins reach back to the 13th century, when the Bebek family built a stronghold here. In the 16th century, the Gothic core grew into a Renaissance fortress; later came Baroque alterations and a chapel. From the 17th century, the castle was linked to the Andrássy family. In the 19th century, they preserved its furnishings and established a family museum, opened in 1867. The castle thus became a place of memory as well as a defensive landmark. A devastating fire in March 2012 began a long restoration. The Slovak National Museum is preparing further work, and the castle remains closed.",
    "visitTitle": "Current visitor information",
    "visitText": "The castle is currently closed to the public because of restoration work. No reopening date has been announced. Check the Slovak National Museum’s latest notices before travelling; the castle interiors and grounds are not open to visitors.",
    "officialLabel": "Official SNM visitor information",
    "restorationLabel": "Castle restoration update"
  },
  "es": {
    "locale": "es_SK",
    "name": "Castillo de Krásna Hôrka",
    "title": "Castillo de Krásna Hôrka – historia del Alto Gemer | Europe Explorer",
    "description": "Descubre el castillo de Krásna Hôrka sobre Krásnohorské Podhradie: sus orígenes medievales, reformas renacentistas, la familia Andrássy y su restauración.",
    "kicker": "Un emblema histórico del Alto Gemer",
    "lead": "Sobre una colina escarpada junto a Krásnohorské Podhradie se alza un castillo que vigilaba las rutas del Gemer. Su silueta reúne orígenes medievales, reformas renacentistas y la historia de la familia Andrássy.",
    "support": "Localiza el castillo en el mapa de Europe Explorer y descubre lugares históricos de los alrededores de Rožňava.",
    "cta": "Ver el castillo en el mapa",
    "storyTitle": "De fortaleza de vigilancia a museo familiar",
    "factLabel": "¿Sabías que…?",
    "fact": "El museo familiar de los Andrássy abrió al público en el castillo en 1867.",
    "imageAlt": "Castillo de Krásna Hôrka sobre una colina empinada junto a Krásnohorské Podhradie",
    "back": "Volver a Rožňava",
    "story": "El castillo de Krásna Hôrka se alza sobre Krásnohorské Podhradie, en una colina empinada. Durante siglos ha marcado el paisaje del Alto Gemer y vigilado una ruta comercial. Sus orígenes se remontan al siglo XIII, cuando la familia Bebek levantó aquí una fortaleza. En el siglo XVI, el núcleo gótico se amplió y adquirió carácter renacentista; después llegaron reformas barrocas y una capilla. Desde el siglo XVII quedó ligado a la familia Andrássy. En el siglo XIX, sus miembros conservaron el mobiliario y crearon un museo familiar, abierto en 1867. El castillo se convirtió también en memoria de la familia y de la región. El incendio de marzo de 2012 dio paso a una larga restauración. El Museo Nacional Eslovaco prepara nuevas fases y el castillo sigue cerrado al público.",
    "visitTitle": "Información actual para visitantes",
    "visitText": "El castillo permanece cerrado al público debido a las obras de restauración. Todavía no se ha anunciado una fecha de reapertura. Consulta los avisos del Museo Nacional Eslovaco antes de viajar; el interior y el recinto del castillo no están abiertos a las visitas.",
    "officialLabel": "Información oficial del SNM",
    "restorationLabel": "Actualidad de la restauración"
  },
  "fr": {
    "locale": "fr_SK",
    "name": "Château de Krásna Hôrka",
    "title": "Château de Krásna Hôrka – patrimoine du Haut-Gemer | Europe Explorer",
    "description": "Découvrez le château de Krásna Hôrka au-dessus de Krásnohorské Podhradie : origines médiévales, transformations Renaissance, famille Andrássy et restauration.",
    "kicker": "Un château emblématique du Haut-Gemer",
    "lead": "Sur une colline escarpée au-dessus de Krásnohorské Podhradie se dresse un château qui surveillait autrefois les routes du Gemer. Sa silhouette raconte ses origines médiévales, ses transformations Renaissance et l’histoire des Andrássy.",
    "support": "Repérez le château sur la carte Europe Explorer et découvrez les sites historiques autour de Rožňava.",
    "cta": "Voir le château sur la carte",
    "storyTitle": "D’une forteresse de guet à un musée familial",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le musée familial des Andrássy a ouvert au public dans le château dès 1867.",
    "imageAlt": "Château de Krásna Hôrka sur une colline escarpée au-dessus de Krásnohorské Podhradie",
    "back": "Retour à Rožňava",
    "story": "Le château de Krásna Hôrka domine Krásnohorské Podhradie depuis une colline escarpée. Depuis des siècles, il marque le paysage du Haut-Gemer et surveillait une route commerciale. Ses origines remontent au XIIIe siècle, lorsque la famille Bebek y fit construire une forteresse. Au XVIe siècle, le noyau gothique fut agrandi en forteresse Renaissance ; des aménagements baroques et une chapelle suivirent. À partir du XVIIe siècle, le château fut lié à la famille Andrássy. Au XIXe siècle, celle-ci conserva son mobilier et créa un musée familial, ouvert en 1867. Krásna Hôrka devint un lieu de mémoire autant qu’un site défensif. Après l’incendie de 2012, une longue restauration a commencé. Le Musée national slovaque prépare la suite des travaux et le château reste fermé.",
    "visitTitle": "Informations pratiques actuelles",
    "visitText": "Le château est actuellement fermé au public en raison des travaux de restauration. Aucune date de réouverture n’a été annoncée. Consultez les dernières informations du Musée national slovaque avant votre déplacement ; les intérieurs et l’enceinte du château ne sont pas accessibles.",
    "officialLabel": "Informations officielles du SNM",
    "restorationLabel": "Actualités de la restauration"
  },
  "it": {
    "locale": "it_SK",
    "name": "Castello di Krásna Hôrka",
    "title": "Castello di Krásna Hôrka – storia dell’Alto Gemer | Europe Explorer",
    "description": "Scopri il castello di Krásna Hôrka sopra Krásnohorské Podhradie: origini medievali, trasformazioni rinascimentali, famiglia Andrássy e restauro in corso.",
    "kicker": "Un simbolo storico dell’Alto Gemer",
    "lead": "Su una ripida collina sopra Krásnohorské Podhradie sorge un castello che un tempo sorvegliava le vie del Gemer. La sua sagoma racconta origini medievali, trasformazioni rinascimentali e la storia della famiglia Andrássy.",
    "support": "Individua il castello sulla mappa di Europe Explorer e scopri i luoghi storici nei dintorni di Rožňava.",
    "cta": "Visualizza il castello sulla mappa",
    "storyTitle": "Da fortezza di guardia a museo di famiglia",
    "factLabel": "Lo sapevi?",
    "fact": "Il museo della famiglia Andrássy nel castello fu aperto al pubblico già nel 1867.",
    "imageAlt": "Castello di Krásna Hôrka su una ripida collina sopra Krásnohorské Podhradie",
    "back": "Torna a Rožňava",
    "story": "Il castello di Krásna Hôrka domina Krásnohorské Podhradie da una ripida collina. Da secoli caratterizza il paesaggio dell’Alto Gemer e sorvegliava una via commerciale. Le sue origini risalgono al XIII secolo, quando la famiglia Bebek vi costruì una fortezza. Nel XVI secolo il nucleo gotico divenne una fortezza rinascimentale; in seguito furono aggiunti elementi barocchi e una cappella. Dal XVII secolo il castello è legato alla famiglia Andrássy. Nell’Ottocento la famiglia conservò gli arredi e vi fondò un museo, aperto al pubblico nel 1867. Krásna Hôrka divenne anche un luogo della memoria familiare e regionale. Dopo l’incendio del marzo 2012 è iniziato un lungo restauro. Il Museo Nazionale Slovacco prepara le prossime fasi e il castello resta chiuso.",
    "visitTitle": "Informazioni aggiornate per i visitatori",
    "visitText": "Il castello è attualmente chiuso al pubblico per i lavori di restauro. Non è stata ancora annunciata una data di riapertura. Prima di partire consulta gli avvisi del Museo Nazionale Slovacco; gli interni e l’area del castello non sono accessibili.",
    "officialLabel": "Informazioni ufficiali SNM",
    "restorationLabel": "Aggiornamenti sul restauro"
  },
  "nl": {
    "locale": "nl_SK",
    "name": "Kasteel Krásna Hôrka",
    "title": "Kasteel Krásna Hôrka – erfgoed van Opper-Gemer | Europe Explorer",
    "description": "Ontdek kasteel Krásna Hôrka boven Krásnohorské Podhradie: middeleeuwse oorsprong, renaissanceverbouwingen, de familie Andrássy en de restauratie.",
    "kicker": "Een historisch herkenningspunt van Opper-Gemer",
    "lead": "Op de steile heuvel boven Krásnohorské Podhradie staat een kasteel dat ooit de routes door Gemer bewaakte. De contouren vertellen over middeleeuwse oorsprong, renaissanceverbouwingen en de familie Andrássy.",
    "support": "Bekijk de ligging van het kasteel op de kaart van Europe Explorer en ontdek historische plekken rond Rožňava.",
    "cta": "Bekijk het kasteel op de kaart",
    "storyTitle": "Van wachttoren tot familiemuseum",
    "factLabel": "Wist je dat?",
    "fact": "Het familiemuseum van de Andrássy’s opende al in 1867 zijn deuren in het kasteel.",
    "imageAlt": "Kasteel Krásna Hôrka op een steile heuvel boven Krásnohorské Podhradie",
    "back": "Terug naar Rožňava",
    "story": "Kasteel Krásna Hôrka torent boven Krásnohorské Podhradie uit, op een steile heuvel. Het bepaalt al eeuwen het landschap van Opper-Gemer en bewaakte ooit een handelsroute. De oorsprong gaat terug tot de 13e eeuw, toen de familie Bebek hier een burcht liet bouwen. In de 16e eeuw groeide de gotische kern uit tot een renaissancevesting; later volgden barokke aanpassingen en een kapel. Vanaf de 17e eeuw was het kasteel verbonden met de familie Andrássy. In de 19e eeuw behield de familie het historische interieur en richtte er een familiemuseum in, dat in 1867 openging. Zo werd het ook een herinneringsplaats voor de familie en de regio. Na de brand van maart 2012 begon een langdurige restauratie. Het Slowaaks Nationaal Museum bereidt verdere werkzaamheden voor; het kasteel blijft gesloten.",
    "visitTitle": "Actuele bezoekersinformatie",
    "visitText": "Het kasteel is momenteel gesloten voor publiek vanwege de restauratiewerkzaamheden. Er is nog geen datum voor heropening bekendgemaakt. Controleer vóór vertrek de actuele berichten van het Slowaaks Nationaal Museum; het interieur en het kasteelterrein zijn niet toegankelijk.",
    "officialLabel": "Officiële informatie van het SNM",
    "restorationLabel": "Voortgang van de restauratie"
  }
}

function esc(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){const params=new URLSearchParams({view:'map',country:'SK',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+params.toString()}
function breadcrumbHtml(lang){return '<nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/slovakia">'+esc(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+PARENT.route+'">'+esc(PARENT.name)+'</a><span aria-hidden="true">›</span><span aria-current="page">'+esc(T[lang].name)+'</span></nav>'}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=T[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const breadcrumbItems=[
  {'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/slovakia'},
  {'@type':'ListItem',position:2,name:PARENT.name,item:SITE+'/'+lang+PARENT.route},
  {'@type':'ListItem',position:3,name:t.name,item:canonical}
 ]
 const jsonLd=[
  {'@context':'https://schema.org','@type':'TouristAttraction',name:t.name,alternateName:['Krásna Hôrka','Krasznahorka','Krasznahorka Castle'],containedInPlace:{'@type':'Place',name:'Krásnohorské Podhradie','containedInPlace':{'@type':'AdministrativeArea',name:'Rožňava District, Košice Region, Slovakia'}},geo:{'@type':'GeoCoordinates',latitude:48.658742,longitude:20.602911},description:t.description,url:canonical,image:PHOTO.src},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:breadcrumbItems}
 ]
 const html=[
  '<!doctype html>','<html lang="'+lang+'">','<head>',
  '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
  '<title>'+esc(t.title)+'</title><meta name="description" content="'+esc(t.description)+'">',
  '<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,
  '<meta name="robots" content="index,follow,max-image-preview:large">',
  '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+esc(t.imageAlt)+'">',
  '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+esc(t.imageAlt)+'">',
  '<script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script>',
  '<style>',
  '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
  ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
  '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
  '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:0 auto}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:28px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
  '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
  '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
  '.visit{padding:36px clamp(24px,8vw,130px) 54px;background:#142437;border-top:1px solid #293b4c}.visit-inner{max-width:1180px;margin:0 auto}.visit h2{font:650 clamp(23px,3vw,32px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 12px}.visit p{max-width:850px;color:#b9c6cf;line-height:1.8}.visit-links{display:flex;flex-wrap:wrap;gap:12px;margin-top:20px}.visit-links a{display:inline-flex;align-items:center;min-height:48px;padding:12px 16px;border:1px solid #53697a;border-radius:4px;color:#f1c08d;text-decoration:none;font:600 13px Manrope,sans-serif}',
  '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}',
  '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}.visit{padding:32px 24px 42px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.visit-links{flex-direction:column}.visit-links a{justify-content:center}.foot{align-items:flex-start;flex-direction:column}}',
  '</style>','</head>','<body><div class="shell">',
  '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header>',
  '<main><section class="hero"><div class="hero-inner">'+breadcrumbHtml(lang)+'<div class="hero-grid">',
  '<div class="copy"><p class="kicker">'+esc(t.kicker)+'</p><h1>'+esc(t.name)+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' <span aria-hidden="true">↗</span></a></div></div>',
  '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="'+PHOTO.width+'" height="'+PHOTO.height+'" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+esc(PHOTO.author)+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure>',
  '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></article></section>',
  '<section class="visit" aria-labelledby="visit-title"><div class="visit-inner"><h2 id="visit-title">'+esc(t.visitTitle)+'</h2><p>'+esc(t.visitText)+'</p><div class="visit-links"><a href="https://muzeumbetliar.sk/hrad/informacie/" target="_blank" rel="noopener noreferrer">'+esc(t.officialLabel)+' ↗</a><a href="https://www.snm.sk/navsteva-snm/oznamy?clanok=hrad-krasna-horka-komplexna-projektova-priprava-na-pokracovanie-obnovy" target="_blank" rel="noopener noreferrer">'+esc(t.restorationLabel)+' ↗</a></div></div></section>',
  '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+PARENT.route+'">'+esc(t.back)+' ↗</a></footer></div></body></html>'
 ].join('\n')
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
