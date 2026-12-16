import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/austria/nationalpark-kalkalpen'
// Standalone protected-area destination; it is not a parent page for a nearby town.
const DESTINATION_ID='at-nationalpark-kalkalpen'
const CENTER={lat:'47.79',lon:'14.3736',zoom:'11'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY_PATH='/places/austria'
const REGION_PATH='/places/austria/upper-austria'
const PHOTO={"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Nationalpark_Kalkalpen_at_trail_from_Krumme_Steyrling_to_Schaumbergalm_2022-08-04_14.jpg/960px-Nationalpark_Kalkalpen_at_trail_from_Krumme_Steyrling_to_Schaumbergalm_2022-08-04_14.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Nationalpark_Kalkalpen_at_trail_from_Krumme_Steyrling_to_Schaumbergalm_2022-08-04_14.jpg","author":"Leonhard Lenz","license":"CC0 1.0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/"}
const COUNTRY={"cs":"Rakousko","de":"Österreich","en":"Austria","es":"Austria","fr":"Autriche","it":"Austria","nl":"Oostenrijk"}
const REGION={"cs":"Horní Rakousko","de":"Oberösterreich","en":"Upper Austria","es":"Alta Austria","fr":"Haute-Autriche","it":"Alta Austria","nl":"Opper-Oostenrijk"}
const LANGS={
  "cs": {
    "locale": "cs_AT",
    "name": "Národní park Kalkalpen",
    "title": "Národní park Kalkalpen – lesní divočina Horních Rakous | Europe Explorer",
    "description": "Poznejte národní park Kalkalpen v Horním Rakousku: rozsáhlé bukové lesy, horské potoky, krasová pohoří a část světového dědictví UNESCO.",
    "kicker": "Rakouská lesní divočina mezi vápencovými horami",
    "lead": "Mezi Sengsengebirge a Reichraminger Hintergebirge se rozkládá jedna z největších souvislých lesních divočin Rakouska. Staré bukové porosty, soutěsky a horské prameny tu utvářejí krajinu, kterou chrání národní park.",
    "support": "Prozkoumejte horské lesy, údolí a okolní místa Horního Rakouska na mapě Europe Exploreru.",
    "cta": "Prozkoumat národní park na mapě",
    "storyTitle": "Krajina, které se vrací prostor pro přirozený vývoj",
    "factLabel": "Věděli jste?",
    "fact": "Část starých bukových lesů národního parku je od roku 2017 součástí světového dědictví UNESCO.",
    "imageAlt": "Přirozený bukový les v národním parku Kalkalpen na stezce od Krumme Steyrling k Schaumbergalm",
    "story": "Kalkalpen není horská kulisa, kterou člověk jen přejede cestou k vyhlídce. Je to rozsáhlá lesní krajina mezi pohořími Sengsengebirge a Reichraminger Hintergebirge, kde se ochrana přírody soustředí na přirozený vývoj lesa, vody i horských stanovišť. Ještě v 70. a 80. letech se zde vedly spory o energetické projekty; odpor ochranářů a místních iniciativ pomohl prosadit jinou budoucnost území. Národní park byl oficiálně otevřen 25. července 1997 a po rozšířeních dosáhl rozlohy 20 850 hektarů. Lesy pokrývají přibližně 81 procent plochy a ukrývají staré bukové porosty, prameniště i dlouhé přirozené potoky. Část zdejších bukových pralesů je od roku 2017 součástí světového dědictví UNESCO. Místní krajina tak vypráví nejen o horách, ale také o rozhodnutí ponechat přírodě prostor.",
    "visitTitle": "Jak národní park poznávat",
    "visitText": "Národní park nemá jediný vstupní bod. Informace a zázemí najdete v Nationalpark Zentrum Molln, v návštěvnickém centru Ennstal v Reichramingu a u panoramatické věže Wurbauerkogel ve Windischgarstenu. Věž je v zimních měsících zavřená. Před cestou si na oficiálním webu ověřte provoz návštěvnických míst, dostupnost tras a aktuální podmínky.",
    "official": "Oficiální web národního parku",
    "back": "Zpět na Horní Rakousko"
  },
  "de": {
    "locale": "de_AT",
    "name": "Nationalpark Kalkalpen",
    "title": "Nationalpark Kalkalpen – Österreichs Waldwildnis | Europe Explorer",
    "description": "Entdecken Sie den Nationalpark Kalkalpen in Oberösterreich: alte Buchenwälder, natürliche Gebirgsbäche, Karstberge und UNESCO-Weltnaturerbe.",
    "kicker": "Österreichs Waldwildnis zwischen den Kalkbergen",
    "lead": "Zwischen Sengsengebirge und Reichraminger Hintergebirge liegt eine der größten zusammenhängenden Waldwildnisse Österreichs. Alte Buchenbestände, Schluchten und Bergquellen prägen die geschützte Landschaft.",
    "support": "Entdecken Sie Bergwälder, Täler und weitere Orte Oberösterreichs auf der Europe-Explorer-Karte.",
    "cta": "Nationalpark auf der Karte entdecken",
    "storyTitle": "Eine Landschaft, in der die Natur wieder Raum erhält",
    "factLabel": "Schon gewusst?",
    "fact": "Teile der alten Buchenwälder im Nationalpark gehören seit 2017 zum UNESCO-Weltnaturerbe.",
    "imageAlt": "Naturnaher Buchenwald im Nationalpark Kalkalpen am Weg von der Krummen Steyrling zur Schaumbergalm",
    "story": "Der Nationalpark Kalkalpen ist mehr als eine Bergkulisse auf dem Weg zu einem Aussichtspunkt. Zwischen Sengsengebirge und Reichraminger Hintergebirge schützt er eine große Waldlandschaft, in der Wälder, Gewässer und alpine Lebensräume möglichst natürlich bleiben. In den 1970er- und 1980er-Jahren setzten sich Naturschutzverbände gegen Energieprojekte und für den Erhalt der Region ein. Am 25. Juli 1997 wurde der Nationalpark offiziell eröffnet. Heute umfasst er 20.850 Hektar, rund 81 Prozent davon sind bewaldet. Alte Buchenbestände, Quellen, Schluchten und natürliche Bachläufe prägen das Gebiet. Teile dieser Buchenurwälder gehören seit 2017 zum UNESCO-Weltnaturerbe. Die Landschaft erzählt damit auch von einer bewussten Entscheidung: der Natur wieder Raum für ihre eigene Entwicklung zu geben.",
    "visitTitle": "Den Nationalpark erleben",
    "visitText": "Der Nationalpark hat keinen einzigen zentralen Eingang. Informationen gibt es im Nationalpark Zentrum Molln, im Besucherzentrum Ennstal in Reichraming und beim Panoramaturm Wurbauerkogel in Windischgarsten. Der Turm ist in den Wintermonaten geschlossen. Prüfen Sie vor der Anreise auf der offiziellen Website die Öffnungszeiten, Wegbedingungen und aktuellen Hinweise.",
    "official": "Offizielle Website des Nationalparks",
    "back": "Zurück nach Oberösterreich"
  },
  "en": {
    "locale": "en_AT",
    "name": "Kalkalpen National Park",
    "title": "Kalkalpen National Park – Austria’s forest wilderness | Europe Explorer",
    "description": "Explore Kalkalpen National Park in Upper Austria: ancient beech forests, mountain streams, limestone ranges and UNESCO World Heritage.",
    "kicker": "Austria’s forest wilderness among the Limestone Alps",
    "lead": "Between the Sengsengebirge and Reichraminger Hintergebirge lies one of Austria’s largest connected areas of forest wilderness. Ancient beech stands, gorges and mountain springs shape this protected landscape.",
    "support": "Explore the mountain forests, valleys and nearby destinations in Upper Austria on the Europe Explorer map.",
    "cta": "Explore the national park on the map",
    "storyTitle": "A landscape given room to follow its natural course",
    "factLabel": "Did you know?",
    "fact": "Parts of the park’s ancient beech forests have been part of the UNESCO World Heritage property since 2017.",
    "imageAlt": "Natural beech forest in Kalkalpen National Park on the trail from Krumme Steyrling to Schaumbergalm",
    "story": "Kalkalpen is more than a mountain backdrop on the way to a viewpoint. Between the Sengsengebirge and Reichraminger Hintergebirge ranges, it protects a vast forest landscape where woodland, streams and alpine habitats can follow natural processes. In the 1970s and 1980s, conservation groups opposed energy schemes and argued for a different future for the region. The national park officially opened on 25 July 1997. It now covers 20,850 hectares, around 81 per cent of them forest. Old beech stands, remote springs, gorges and naturally flowing streams shape the area. Parts of these ancient beech forests have been included in the UNESCO World Heritage property since 2017. The landscape is also the result of a deliberate choice: to give nature room to develop with less human intervention.",
    "visitTitle": "Planning a visit",
    "visitText": "The national park does not have a single central entrance. Visitor information is available at Nationalpark Zentrum Molln, the Ennstal Visitor Centre in Reichraming and the Wurbauerkogel Panorama Tower in Windischgarsten. The tower closes during the winter months. Before travelling, check the official website for visitor-centre opening times, trail access and current conditions.",
    "official": "Official national park website",
    "back": "Back to Upper Austria"
  },
  "es": {
    "locale": "es_AT",
    "name": "Parque nacional Kalkalpen",
    "title": "Parque nacional Kalkalpen – los bosques salvajes de Austria | Europe Explorer",
    "description": "Descubre el parque nacional Kalkalpen, en Alta Austria: hayedos antiguos, arroyos de montaña, sierras calizas y patrimonio natural de la UNESCO.",
    "kicker": "La gran naturaleza forestal de Austria entre montañas calizas",
    "lead": "Entre Sengsengebirge y Reichraminger Hintergebirge se extiende una de las mayores áreas continuas de bosque salvaje de Austria. Hayedos antiguos, gargantas y manantiales de montaña definen este espacio protegido.",
    "support": "Explora los bosques de montaña, los valles y otros destinos de Alta Austria en el mapa de Europe Explorer.",
    "cta": "Explorar el parque nacional en el mapa",
    "storyTitle": "Un paisaje al que se devuelve espacio para evolucionar",
    "factLabel": "¿Sabías que…?",
    "fact": "Parte de los hayedos antiguos del parque forma parte del Patrimonio Mundial de la UNESCO desde 2017.",
    "imageAlt": "Hayedo natural del parque nacional Kalkalpen en el sendero de Krumme Steyrling a Schaumbergalm",
    "story": "Kalkalpen es mucho más que un paisaje montañoso de camino a un mirador. Entre Sengsengebirge y Reichraminger Hintergebirge protege una extensa zona forestal donde bosques, arroyos y hábitats alpinos siguen sus procesos naturales. En las décadas de 1970 y 1980, organizaciones conservacionistas e iniciativas locales defendieron la región frente a proyectos energéticos. El parque nacional se inauguró el 25 de julio de 1997. Hoy ocupa 20.850 hectáreas, cerca del 81 % cubiertas de bosque. Hayedos antiguos, manantiales, gargantas y cursos de agua naturales definen el paisaje. Desde 2017, parte de estos hayedos primarios forma parte del Patrimonio Mundial de la UNESCO. El parque representa una decisión consciente: dejar espacio a la naturaleza para que evolucione con menos intervención humana.",
    "visitTitle": "Preparar la visita",
    "visitText": "El parque no tiene una única entrada central. Hay información para visitantes en el centro Nationalpark Zentrum Molln, en el centro de visitantes Ennstal de Reichraming y en la torre panorámica Wurbauerkogel, en Windischgarsten. La torre cierra durante los meses de invierno. Antes de viajar, consulta la web oficial para comprobar horarios, acceso a los senderos y condiciones actuales.",
    "official": "Web oficial del parque nacional",
    "back": "Volver a Alta Austria"
  },
  "fr": {
    "locale": "fr_AT",
    "name": "Parc national des Kalkalpen",
    "title": "Parc national des Kalkalpen – la forêt sauvage d’Autriche | Europe Explorer",
    "description": "Découvrez le parc national des Kalkalpen en Haute-Autriche : hêtraies anciennes, torrents de montagne, reliefs calcaires et patrimoine mondial de l’UNESCO.",
    "kicker": "La grande forêt sauvage d’Autriche au cœur des Alpes calcaires",
    "lead": "Entre le Sengsengebirge et le Reichraminger Hintergebirge s’étend l’un des plus vastes ensembles forestiers sauvages d’Autriche. Hêtraies anciennes, gorges et sources de montagne composent ce paysage protégé.",
    "support": "Explorez les forêts de montagne, les vallées et les destinations voisines de Haute-Autriche sur la carte Europe Explorer.",
    "cta": "Explorer le parc national sur la carte",
    "storyTitle": "Un paysage où la nature retrouve son espace",
    "factLabel": "Le saviez-vous ?",
    "fact": "Depuis 2017, une partie des anciennes hêtraies du parc appartient au patrimoine mondial de l’UNESCO.",
    "imageAlt": "Hêtraie naturelle du parc national des Kalkalpen sur le sentier de la Krumme Steyrling à la Schaumbergalm",
    "story": "Kalkalpen ne se résume pas à un décor de montagnes aperçu en route vers un belvédère. Entre le Sengsengebirge et le Reichraminger Hintergebirge, le parc protège un vaste paysage forestier où forêts, cours d’eau et milieux alpins suivent leur dynamique naturelle. Dans les années 1970 et 1980, des associations locales se sont opposées aux projets énergétiques et ont défendu un autre avenir pour la région. Le parc national a été inauguré le 25 juillet 1997. Il couvre aujourd’hui 20 850 hectares, dont environ 81 % de forêts. Hêtraies anciennes, sources, gorges et ruisseaux composent ce paysage. Depuis 2017, une partie de ces forêts de hêtres est inscrite au patrimoine mondial de l’UNESCO. Le parc incarne aussi un choix : rendre à la nature l’espace nécessaire à sa propre évolution.",
    "visitTitle": "Préparer votre visite",
    "visitText": "Le parc ne possède pas une entrée centrale unique. Vous trouverez des informations au Nationalpark Zentrum Molln, au centre des visiteurs Ennstal à Reichraming et à la tour panoramique Wurbauerkogel, à Windischgarsten. La tour ferme pendant les mois d’hiver. Avant votre départ, consultez le site officiel pour vérifier les horaires, l’accès aux sentiers et les conditions du moment.",
    "official": "Site officiel du parc national",
    "back": "Retour en Haute-Autriche"
  },
  "it": {
    "locale": "it_AT",
    "name": "Parco nazionale Kalkalpen",
    "title": "Parco nazionale Kalkalpen – la foresta selvaggia dell’Austria | Europe Explorer",
    "description": "Scopri il parco nazionale Kalkalpen in Alta Austria: antiche faggete, torrenti di montagna, rilievi calcarei e patrimonio mondiale UNESCO.",
    "kicker": "La grande foresta selvaggia austriaca tra le Alpi calcaree",
    "lead": "Tra il Sengsengebirge e il Reichraminger Hintergebirge si estende una delle più vaste aree continue di foresta selvaggia dell’Austria. Antiche faggete, gole e sorgenti montane caratterizzano questo paesaggio protetto.",
    "support": "Esplora i boschi di montagna, le valli e le località vicine dell’Alta Austria sulla mappa di Europe Explorer.",
    "cta": "Esplora il parco nazionale sulla mappa",
    "storyTitle": "Un paesaggio a cui viene restituito spazio naturale",
    "factLabel": "Lo sapevi?",
    "fact": "Dal 2017 alcune antiche faggete del parco fanno parte del Patrimonio mondiale UNESCO.",
    "imageAlt": "Faggeta naturale nel parco nazionale Kalkalpen lungo il sentiero dalla Krumme Steyrling alla Schaumbergalm",
    "story": "Kalkalpen non è soltanto uno sfondo montano da attraversare prima di raggiungere un belvedere. Tra il Sengsengebirge e il Reichraminger Hintergebirge protegge un vasto paesaggio forestale, dove boschi, corsi d’acqua e ambienti alpini seguono i processi naturali. Negli anni Settanta e Ottanta associazioni ambientaliste e iniziative locali si opposero ai progetti energetici, difendendo un futuro diverso. Il parco nazionale fu inaugurato il 25 luglio 1997. Oggi copre 20.850 ettari, per circa l’81 per cento ricoperti da boschi. Antiche faggete, sorgenti, gole e torrenti caratterizzano il territorio. Dal 2017 alcune di queste faggete vetuste fanno parte del Patrimonio mondiale UNESCO. Il parco racconta una scelta: lasciare alla natura lo spazio per evolversi con meno interventi umani.",
    "visitTitle": "Organizzare la visita",
    "visitText": "Il parco non ha un unico ingresso centrale. Informazioni per i visitatori sono disponibili al Nationalpark Zentrum Molln, al centro visitatori Ennstal di Reichraming e alla torre panoramica Wurbauerkogel a Windischgarsten. La torre è chiusa nei mesi invernali. Prima di partire, consulta il sito ufficiale per verificare orari, accesso ai sentieri e condizioni aggiornate.",
    "official": "Sito ufficiale del parco nazionale",
    "back": "Torna all’Alta Austria"
  },
  "nl": {
    "locale": "nl_AT",
    "name": "Nationaal Park Kalkalpen",
    "title": "Nationaal Park Kalkalpen – de wilde bossen van Oostenrijk | Europe Explorer",
    "description": "Ontdek Nationaal Park Kalkalpen in Opper-Oostenrijk: oeroude beukenbossen, bergbeken, kalksteenbergen en UNESCO-werelderfgoed.",
    "kicker": "De grote Oostenrijkse boswildernis tussen kalksteenbergen",
    "lead": "Tussen het Sengsengebirge en het Reichraminger Hintergebirge ligt een van de grootste aaneengesloten boswildernissen van Oostenrijk. Oude beukenbossen, kloven en bergbronnen bepalen dit beschermde landschap.",
    "support": "Verken de bergbossen, dalen en andere bestemmingen in Opper-Oostenrijk op de Europe Explorer-kaart.",
    "cta": "Ontdek het nationale park op de kaart",
    "storyTitle": "Een landschap waar de natuur weer ruimte krijgt",
    "factLabel": "Wist je dat?",
    "fact": "Delen van de oeroude beukenbossen in het park behoren sinds 2017 tot het UNESCO-werelderfgoed.",
    "imageAlt": "Natuurlijk beukenbos in Nationaal Park Kalkalpen langs het pad van de Krumme Steyrling naar de Schaumbergalm",
    "story": "Kalkalpen is meer dan een bergdecor onderweg naar een uitzichtpunt. Tussen het Sengsengebirge en het Reichraminger Hintergebirge beschermt het park een boslandschap waar bossen, beken en alpiene leefgebieden hun natuurlijke ontwikkeling volgen. In de jaren zeventig en tachtig verzetten natuurbeschermers en lokale initiatieven zich tegen energieprojecten en kozen voor behoud. Het nationale park werd geopend op 25 juli 1997. Het beslaat nu 20.850 hectare, waarvan ongeveer 81 procent uit bos bestaat. Oude beukenbestanden, bronnen, kloven en natuurlijk stromende beken bepalen het landschap. Delen van deze oeroude beukenbossen maken sinds 2017 deel uit van het UNESCO-werelderfgoed. Het park staat voor een keuze: de natuur ruimte geven om zich met minder menselijke ingrepen te ontwikkelen.",
    "visitTitle": "Een bezoek plannen",
    "visitText": "Het park heeft geen enkele centrale ingang. Bezoekersinformatie vind je bij Nationalpark Zentrum Molln, het bezoekerscentrum Ennstal in Reichraming en de panoramatoren Wurbauerkogel in Windischgarsten. De toren is in de wintermaanden gesloten. Controleer vóór vertrek de officiële website voor openingstijden, toegankelijke wandelroutes en actuele omstandigheden.",
    "official": "Officiële website van het nationale park",
    "back": "Terug naar Opper-Oostenrijk"
  }
}

function esc(value=''){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'AT',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}

export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const breadcrumb='<nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+REGION_PATH+'">'+esc(REGION[lang])+'</a><span aria-hidden="true">›</span><span aria-current="page">'+esc(t.name)+'</span></nav>'
 const jsonLd=[{'@context':'https://schema.org','@type':'Place',name:t.name,alternateName:['Nationalpark Kalkalpen','Kalkalpen National Park','National Park Kalkalpen'],description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:Number(CENTER.lat),longitude:Number(CENTER.lon)},containedInPlace:{'@type':'AdministrativeArea',name:REGION[lang],containedInPlace:{'@type':'Country',name:COUNTRY[lang]}}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:t.name,item:canonical}]}]
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const css="@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 28px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1px;text-transform:uppercase}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(320px,.95fr);gap:clamp(30px,5vw,72px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1px;text-transform:uppercase}.hero h1{font:600 clamp(40px,6vw,72px)/1.05 Manrope,sans-serif;letter-spacing:-2px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 62px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.visit{padding:30px clamp(24px,12vw,190px) 44px;background:#142437;border-top:1px solid #293b4c}.visit-inner{max-width:900px;margin:auto}.visit h2{font:700 25px Manrope,sans-serif;color:#f4f1e9;margin:0 0 14px}.visit p{color:#b8c5cd;line-height:1.8;margin:0 0 14px}.visit a{color:#f1c08d}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}"
 const html=['<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">','<title>'+esc(t.title)+'</title><meta name="description" content="'+esc(t.description)+'">','<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,'<meta name="robots" content="index,follow,max-image-preview:large">','<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+esc(t.imageAlt)+'"><meta property="og:image:width" content="960"><meta property="og:image:height" content="643">','<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+esc(t.imageAlt)+'">','<script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script><style>'+css+'</style></head><body><div class="shell">','<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header>','<main><section class="hero">'+breadcrumb+'<div class="hero-grid"><div class="copy"><p class="kicker">'+esc(t.kicker)+'</p><h1>'+esc(t.name)+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><div class="hero-action"><a class="cta" href="'+esc(mapUrl(lang))+'">'+esc(t.cta)+' <span aria-hidden="true">↗</span></a></div></div>','<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="960" height="643" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+esc(PHOTO.author)+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section>','<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+esc(t.storyTitle)+'</h2><p class="story-text">'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></article></section>','<section class="visit"><div class="visit-inner"><h2>'+esc(t.visitTitle)+'</h2><p>'+esc(t.visitText)+'</p><p><a href="https://www.kalkalpen.at/" target="_blank" rel="noopener noreferrer">'+esc(t.official)+' ↗</a></p></div></section>',discovery,'</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+REGION_PATH+'">'+esc(t.back)+' ↗</a></footer></div></body></html>'].join('\n')
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
