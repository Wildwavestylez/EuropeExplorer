const SITE="https://europe-explorer.org";
const SLUG="/places/austria/prater";
const CENTER={lat:"48.21665",lon:"16.39589",zoom:"16"};
const SUPPORTED=["cs","de","en","es","fr","it","nl"];
const COUNTRY={"cs":"Rakousko","de":"Österreich","en":"Austria","es":"Austria","fr":"Autriche","it":"Austria","nl":"Oostenrijk"};
const CITY={"cs":"Vídeňský Prater a obří ruské kolo","de":"Wiener Prater und Riesenrad","en":"Vienna Prater and Giant Ferris Wheel","es":"Prater de Viena y noria gigante","fr":"Prater de Vienne et grande roue","it":"Prater di Vienna e ruota panoramica","nl":"Weense Prater en reuzenrad"};
const PARENT_CITY={"cs":"Vídeň","de":"Wien","en":"Vienna","es":"Viena","fr":"Vienne","it":"Vienna","nl":"Wenen"};
const PHOTO={
 "src":"https://commons.wikimedia.org/wiki/Special:FilePath/Prater.jpg",
 "filePage":"https://commons.wikimedia.org/wiki/File:Prater.jpg",
 "author":"Karl Döringer",
 "license":"CC BY-SA 4.0",
 "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"
};
const LANGS={
  "cs": {
    "locale": "cs_AT",
    "title": "Vídeňský Prater a obří ruské kolo – historie a návštěva | Europe Explorer",
    "description": "Objevte vídeňský Prater, lidový lunapark zpřístupněný roku 1766, a slavné ruské kolo z roku 1897.",
    "kicker": "Od císařské obory k ikoně Vídně",
    "lead": "Prater spojuje rozlehlý městský park, tradiční lunapark Wurstelprater a obří ruské kolo, jehož železná silueta patří k nejznámějším obrazům Vídně.",
    "support": "Prozkoumejte Prater, ruské kolo a okolní zajímavosti vídeňského Leopoldstadtu na mapě Europe Exploreru.",
    "cta": "Najít Prater na mapě",
    "storyTitle": "Z císařského loveckého území do veřejného parku",
    "story": "Prater byl po staletí císařským loveckým územím. Dne 7. dubna 1766 jej Josef II. zpřístupnil obyvatelům Vídně a povolil zde hostince i zábavní podniky. Přibyly kolotoče, houpačky a střelnice; na okraji někdejší obory vznikl Wurstelprater. Roku 1873 hostil areál světovou výstavu. Jeho nejslavnější dominantou je však obří ruské kolo, postavené roku 1897 k padesátému výročí vlády Františka Josefa I. Původně mělo třicet kabin a dosahuje výšky 64,75 metru. Za druhé světové války je těžce poškodil požár a bombardování. Po obnově se v roce 1947 vrátilo do provozu s patnácti kabinami. Dnes patří k symbolům Vídně. Prater spojuje historický lunapark s rozsáhlou zelení a připomíná proměnu císařského loveckého území ve veřejný prostor pro odpočinek a zábavu.",
    "factLabel": "Věděli jste?",
    "fact": "Vídeňské ruské kolo měří 64,75 metru. Původních třicet kabin bylo po poválečné obnově nahrazeno patnácti.",
    "imageAlt": "Obří ruské kolo ve vídeňském Prateru",
    "back": "Zpět na Vídeň",
    "visitTitle": "Naplánujte si návštěvu",
    "visitText": "Prater se rozkládá v městské části Leopoldstadt. Areál parku je volně přístupný; jednotlivé atrakce mají vlastní provozní dobu a vstupné. Aktuální informace k jízdě na ruském kole ověřte na oficiálních stránkách.",
    "officialLabel": "Oficiální web Prateru",
    "ticketsLabel": "Informace k ruskému kolu"
  },
  "de": {
    "locale": "de_AT",
    "title": "Wiener Prater und Riesenrad – Geschichte und Besuch | Europe Explorer",
    "description": "Entdecken Sie den Wiener Prater, seit 1766 öffentlich zugänglich, und das berühmte Riesenrad von 1897.",
    "kicker": "Vom kaiserlichen Jagdgebiet zum Wiener Wahrzeichen",
    "lead": "Der Prater vereint weitläufige Grünflächen, den traditionsreichen Wurstelprater und das Riesenrad, dessen Silhouette zu den bekanntesten Ansichten Wiens zählt.",
    "support": "Entdecken Sie den Prater, das Riesenrad und die Umgebung der Leopoldstadt auf der Europe-Explorer-Karte.",
    "cta": "Prater auf der Karte finden",
    "storyTitle": "Vom kaiserlichen Jagdrevier zum öffentlichen Erholungsraum",
    "story": "Der Prater war jahrhundertelang ein kaiserliches Jagdgebiet. Am 7. April 1766 öffnete Joseph II. das Areal für die Wiener Bevölkerung und erlaubte Gaststätten. Karussells, Schaukeln und Schießbuden kamen hinzu; am Rand entstand der Wurstelprater. 1873 fand hier die Wiener Weltausstellung statt. Das bekannteste Wahrzeichen ist das Riesenrad. Es wurde 1897 zum fünfzigjährigen Regierungsjubiläum Kaiser Franz Josephs I. errichtet. Ursprünglich besaß es dreißig Waggons und ist 64,75 Meter hoch. Im Zweiten Weltkrieg wurde es schwer beschädigt. Nach dem Wiederaufbau nahm es 1947 mit fünfzehn Waggons den Betrieb wieder auf. Heute prägt es die Wiener Silhouette. Der Prater verbindet Vergnügungspark und Grünflächen und erzählt vom Wandel des Jagdgebiets zum öffentlichen Erholungsraum.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Wiener Riesenrad ist 64,75 Meter hoch. Nach dem Wiederaufbau wurde die Zahl der Waggons von dreißig auf fünfzehn reduziert.",
    "imageAlt": "Das Riesenrad im Wiener Prater",
    "back": "Zurück nach Wien",
    "visitTitle": "Ihren Besuch planen",
    "visitText": "Der Prater liegt im Wiener Bezirk Leopoldstadt. Die Parkanlagen sind frei zugänglich; einzelne Attraktionen haben eigene Öffnungszeiten und Eintrittspreise. Aktuelle Informationen zur Fahrt finden Sie auf der offiziellen Website des Riesenrads.",
    "officialLabel": "Offizielle Prater-Website",
    "ticketsLabel": "Informationen zum Riesenrad"
  },
  "en": {
    "locale": "en_AT",
    "title": "Vienna Prater and Giant Ferris Wheel – history and visit | Europe Explorer",
    "description": "Explore Vienna’s Prater, opened to the public in 1766, and its landmark Giant Ferris Wheel built in 1897.",
    "kicker": "From imperial hunting grounds to a city icon",
    "lead": "The Prater brings together a vast urban park, the traditional Wurstelprater fairground and the Giant Ferris Wheel, one of Vienna’s most recognisable silhouettes.",
    "support": "Explore the Prater, its Ferris Wheel and nearby Leopoldstadt sights on the Europe Explorer map.",
    "cta": "Find the Prater on the map",
    "storyTitle": "From imperial hunting estate to public park",
    "story": "For centuries, Vienna’s Prater was an imperial hunting ground. On 7 April 1766, Emperor Joseph II opened it to the public and allowed inns and entertainment. Carousels, swings and shooting galleries followed, and the Wurstelprater took shape. The grounds hosted Vienna’s World Exhibition in 1873. The best-known landmark is the Giant Ferris Wheel, built in 1897 for the fiftieth anniversary of Emperor Franz Joseph I’s reign. It originally carried thirty cabins and rises 64.75 metres. Fire and bombing damaged it severely during the Second World War; after reconstruction, it reopened in 1947 with fifteen cabins. Today the wheel is a defining symbol of Vienna. The Prater combines a historic fairground with green spaces, reflecting its change from imperial estate to public place for leisure.",
    "factLabel": "Did you know?",
    "fact": "Vienna’s Giant Ferris Wheel stands 64.75 metres tall. Its original thirty cabins were reduced to fifteen after its post-war reconstruction.",
    "imageAlt": "The Giant Ferris Wheel in Vienna’s Prater",
    "back": "Back to Vienna",
    "visitTitle": "Plan your visit",
    "visitText": "The Prater lies in Vienna’s Leopoldstadt district. The park grounds are freely accessible, while individual attractions set their own opening hours and prices. Check the official Ferris Wheel website for current visitor information.",
    "officialLabel": "Official Prater website",
    "ticketsLabel": "Ferris Wheel visitor information"
  },
  "es": {
    "locale": "es_AT",
    "title": "Prater de Viena y noria gigante – historia y visita | Europe Explorer",
    "description": "Descubre el Prater de Viena, abierto al público en 1766, y su famosa noria gigante construida en 1897.",
    "kicker": "De coto imperial a símbolo de Viena",
    "lead": "El Prater reúne un extenso parque urbano, el histórico recinto de atracciones Wurstelprater y la noria gigante, una de las siluetas más reconocibles de Viena.",
    "support": "Explora el Prater, la noria y los lugares cercanos del distrito de Leopoldstadt en el mapa de Europe Explorer.",
    "cta": "Encontrar el Prater en el mapa",
    "storyTitle": "De coto de caza imperial a parque público",
    "story": "Durante siglos, el Prater de Viena fue un coto de caza imperial. El 7 de abril de 1766, José II abrió el recinto al público y permitió tabernas y lugares de ocio. Después llegaron carruseles, columpios y puestos de tiro, y nació el Wurstelprater. En 1873, acogió la Exposición Universal de Viena. Su emblema más conocido es la noria gigante, construida en 1897 para el cincuentenario del reinado de Francisco José I. Tenía treinta cabinas y alcanza 64,75 metros. Los bombardeos de la Segunda Guerra Mundial la dañaron gravemente; reconstruida, volvió a funcionar en 1947 con quince cabinas. Hoy es símbolo de Viena. El Prater combina un parque histórico con zonas verdes y recuerda la transformación de un coto imperial en espacio público de ocio.",
    "factLabel": "¿Sabías que…?",
    "fact": "La noria gigante de Viena mide 64,75 metros. Tras su reconstrucción de posguerra pasó de treinta a quince cabinas.",
    "imageAlt": "La noria gigante en el Prater de Viena",
    "back": "Volver a Viena",
    "visitTitle": "Prepara tu visita",
    "visitText": "El Prater se encuentra en el distrito vienés de Leopoldstadt. El parque es de acceso libre; cada atracción establece sus propios horarios y tarifas. Consulta la web oficial de la noria para obtener información actualizada.",
    "officialLabel": "Web oficial del Prater",
    "ticketsLabel": "Información para visitar la noria"
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Prater de Vienne et grande roue – histoire et visite | Europe Explorer",
    "description": "Découvrez le Prater de Vienne, ouvert au public en 1766, et sa célèbre grande roue construite en 1897.",
    "kicker": "D’un domaine impérial à un symbole de Vienne",
    "lead": "Le Prater réunit un vaste parc urbain, le parc d’attractions historique Wurstelprater et la grande roue, silhouette emblématique de Vienne.",
    "support": "Explorez le Prater, sa grande roue et les sites voisins du quartier de Leopoldstadt sur la carte Europe Explorer.",
    "cta": "Localiser le Prater sur la carte",
    "storyTitle": "D’un domaine de chasse impérial à un parc public",
    "story": "Pendant des siècles, le Prater fut un domaine de chasse impérial. Le 7 avril 1766, Joseph II l’ouvrit au public et autorisa auberges et divertissements. Carrousels, balançoires et stands de tir apparurent, puis le Wurstelprater prit forme. En 1873, le site accueillit l’Exposition universelle de Vienne. Son emblème reste la grande roue, construite en 1897 pour le cinquantième anniversaire du règne de François-Joseph Ier. Elle comptait trente nacelles à l’origine et culmine à 64,75 mètres. Gravement endommagée pendant la Seconde Guerre mondiale, elle fut reconstruite et remise en service en 1947 avec quinze nacelles. Aujourd’hui, elle symbolise Vienne. Le Prater associe parc d’attractions historique et espaces verts, témoignant du passage d’un domaine impérial à un lieu public de loisirs.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La grande roue de Vienne culmine à 64,75 mètres. Après sa reconstruction, le nombre de nacelles est passé de trente à quinze.",
    "imageAlt": "La grande roue dans le Prater de Vienne",
    "back": "Retour à Vienne",
    "visitTitle": "Préparer votre visite",
    "visitText": "Le Prater se trouve dans le quartier viennois de Leopoldstadt. Le parc est en accès libre, tandis que chaque attraction applique ses propres horaires et tarifs. Consultez le site officiel de la grande roue pour les informations à jour.",
    "officialLabel": "Site officiel du Prater",
    "ticketsLabel": "Informations sur la grande roue"
  },
  "it": {
    "locale": "it_AT",
    "title": "Prater di Vienna e ruota panoramica – storia e visita | Europe Explorer",
    "description": "Scopri il Prater di Vienna, aperto al pubblico nel 1766, e la celebre ruota panoramica costruita nel 1897.",
    "kicker": "Da riserva imperiale a simbolo di Vienna",
    "lead": "Il Prater riunisce un grande parco urbano, il tradizionale luna park Wurstelprater e la ruota panoramica, una delle immagini più riconoscibili di Vienna.",
    "support": "Esplora il Prater, la ruota panoramica e i luoghi vicini di Leopoldstadt sulla mappa Europe Explorer.",
    "cta": "Trova il Prater sulla mappa",
    "storyTitle": "Da riserva di caccia imperiale a parco pubblico",
    "story": "Per secoli il Prater fu una riserva di caccia imperiale. Il 7 aprile 1766 Giuseppe II aprì l’area al pubblico e autorizzò locande e svaghi. Arrivarono giostre, altalene e baracconi, mentre prendeva forma il Wurstelprater. Nel 1873 il luogo ospitò l’Esposizione universale di Vienna. Il simbolo più famoso è la grande ruota panoramica, costruita nel 1897 per il cinquantesimo anniversario del regno di Francesco Giuseppe I. Aveva trenta cabine e raggiunge 64,75 metri. Danneggiata durante la Seconda guerra mondiale, fu ricostruita e tornò in funzione nel 1947 con quindici cabine. Oggi è un emblema di Vienna. Il Prater unisce un parco storico a grandi spazi verdi e racconta il passaggio da riserva imperiale a luogo pubblico di svago.",
    "factLabel": "Lo sapevi?",
    "fact": "La ruota panoramica di Vienna è alta 64,75 metri. Dopo la ricostruzione del dopoguerra le cabine passarono da trenta a quindici.",
    "imageAlt": "La ruota panoramica nel Prater di Vienna",
    "back": "Torna a Vienna",
    "visitTitle": "Organizza la visita",
    "visitText": "Il Prater si trova nel quartiere viennese di Leopoldstadt. Il parco è liberamente accessibile, mentre ogni attrazione stabilisce orari e prezzi propri. Consulta il sito ufficiale della ruota per le informazioni aggiornate.",
    "officialLabel": "Sito ufficiale del Prater",
    "ticketsLabel": "Informazioni sulla ruota panoramica"
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Weense Prater en reuzenrad – geschiedenis en bezoek | Europe Explorer",
    "description": "Ontdek de Weense Prater, sinds 1766 openbaar toegankelijk, en het beroemde reuzenrad uit 1897.",
    "kicker": "Van keizerlijk jachtgebied tot Weens symbool",
    "lead": "De Prater combineert een uitgestrekt stadspark, het historische pretpark Wurstelprater en het reuzenrad, een van de bekendste silhouetten van Wenen.",
    "support": "Ontdek de Prater, het reuzenrad en bezienswaardigheden in Leopoldstadt op de kaart van Europe Explorer.",
    "cta": "Vind de Prater op de kaart",
    "storyTitle": "Van keizerlijk jachtgebied tot openbaar park",
    "story": "Eeuwenlang was de Prater een keizerlijk jachtgebied. Op 7 april 1766 stelde Jozef II het open voor het publiek en stond hij herbergen en vermaak toe. Draaimolens, schommels en schietkramen volgden; zo ontstond de Wurstelprater. In 1873 vond hier de Weense Wereldtentoonstelling plaats. Het bekendste herkenningspunt is het reuzenrad, gebouwd in 1897 voor het vijftigjarige jubileum van keizer Frans Jozef I. Het had dertig gondels en is 64,75 meter hoog. Oorlogsschade trof het zwaar; na de herbouw draaide het vanaf 1947 weer met vijftien gondels. Vandaag is het een symbool van Wenen. De Prater combineert een historisch pretpark met groene ruimten en toont hoe een keizerlijk jachtgebied een openbare plek voor ontspanning werd.",
    "factLabel": "Wist je dat?",
    "fact": "Het Weense reuzenrad is 64,75 meter hoog. Na de wederopbouw na de oorlog werd het aantal gondels teruggebracht van dertig naar vijftien.",
    "imageAlt": "Het reuzenrad in de Weense Prater",
    "back": "Terug naar Wenen",
    "visitTitle": "Plan je bezoek",
    "visitText": "De Prater ligt in de Weense wijk Leopoldstadt. Het park is vrij toegankelijk; afzonderlijke attracties hanteren eigen openingstijden en prijzen. Raadpleeg de officiële website van het reuzenrad voor actuele bezoekersinformatie.",
    "officialLabel": "Officiële Praterwebsite",
    "ticketsLabel": "Bezoekersinformatie reuzenrad"
  }
};
function escapeHtml(value=""){return String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[char]);}
function mapUrl(lang){const params=new URLSearchParams({view:"map",country:"AT",lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return "/?"+params.toString();}
export async function onRequestGet({params}){
 const lang=String(params.lang||"").toLowerCase();
 if(!SUPPORTED.includes(lang))return new Response("Not found",{status:404,headers:{"content-type":"text/plain; charset=utf-8"}});
 const t=LANGS[lang],canonical=SITE+"/"+lang+SLUG;
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join("\n");
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join("");
 const jsonLd=[
  {"@context":"https://schema.org","@type":"TouristAttraction",name:CITY[lang],alternateName:["Wiener Prater","Wurstelprater","Vienna Prater","Vienna Giant Ferris Wheel"],containedInPlace:{"@type":"City",name:PARENT_CITY[lang]},description:t.description,url:canonical,image:PHOTO.src,geo:{"@type":"GeoCoordinates",latitude:48.21665,longitude:16.39589},address:{"@type":"PostalAddress",streetAddress:"Riesenradplatz 1",postalCode:"1020",addressLocality:"Vienna",addressCountry:"AT"}},
  {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:COUNTRY[lang],item:SITE+"/"+lang+"/places/austria"},{"@type":"ListItem",position:2,name:PARENT_CITY[lang],item:SITE+"/"+lang+"/places/austria/vienna"},{"@type":"ListItem",position:3,name:CITY[lang],item:canonical}]}
 ];
 const styles="@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:48px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb:before{content:'';width:25px;height:1px;background:#f2a65a}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}";
 const html=[
 '<!doctype html>','<html lang="'+lang+'">','<head>',
 '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
 '<title>'+escapeHtml(t.title)+'</title><meta name="description" content="'+escapeHtml(t.description)+'">',
 '<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,
 '<meta name="robots" content="index,follow,max-image-preview:large">',
 '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+escapeHtml(t.title)+'"><meta property="og:description" content="'+escapeHtml(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'">',
 '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'">',
 '<script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script>','<style>'+styles+'</style></head>',
 '<body><div class="shell">',
 '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header>',
 '<main>',
 '<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/austria">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+'/places/austria/vienna">'+escapeHtml(PARENT_CITY[lang])+'</a><span aria-hidden="true">›</span><span aria-current="page">'+escapeHtml(CITY[lang])+'</span></nav>',
 '<div class="hero-grid"><div class="copy"><p class="kicker">'+escapeHtml(t.kicker)+'</p><h1>'+escapeHtml(CITY[lang])+'</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang).replace(/&/g,'&amp;')+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div></div>',
 '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="4000" height="3000" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">'+PHOTO.author+' / Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section>',
 '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(t.story)+'</p><div class="fact"><strong>'+escapeHtml(t.factLabel)+'</strong> '+escapeHtml(t.fact)+'</div></article></section>',
 '<section class="visit" style="padding:34px clamp(24px,12vw,190px) 48px;background:#142437;border-top:1px solid #293b4c"><div style="max-width:900px;margin:auto"><h2 style="font:700 26px Manrope,sans-serif;color:#f4f1e9">'+escapeHtml(t.visitTitle)+'</h2><p style="color:#b8c5cd;line-height:1.8">'+escapeHtml(t.visitText)+'</p><p><a style="color:#f1c08d;margin-right:18px" href="https://www.praterwien.com/en/" target="_blank" rel="noopener noreferrer">'+escapeHtml(t.officialLabel)+' ↗</a><a style="color:#f1c08d" href="https://wienerriesenrad.com/en/" target="_blank" rel="noopener noreferrer">'+escapeHtml(t.ticketsLabel)+' ↗</a></p></div></section>',
 '</main>','<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/austria/vienna">'+escapeHtml(t.back)+' ↗</a></footer>',
 '</div></body></html>'
 ].join("\n");
 return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}});
}
