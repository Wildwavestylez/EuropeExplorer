const SITE="https://europe-explorer.org";
const SLUG="/places/austria/spanish-riding-school";
const CENTER={lat:"48.207129",lon:"16.366898",zoom:"17"};
const SUPPORTED=["cs","de","en","es","fr","it","nl"];
const COUNTRY={"cs":"Rakousko","de":"Österreich","en":"Austria","es":"Austria","fr":"Autriche","it":"Austria","nl":"Oostenrijk"};
const CITY={"cs":"Španělská dvorní jezdecká škola","de":"Spanische Hofreitschule","en":"Spanish Riding School","es":"Escuela Española de Equitación","fr":"École espagnole d’équitation","it":"Scuola di equitazione spagnola","nl":"Spaanse Rijschool"};
const PARENT_CITY={"cs":"Vídeň","de":"Wien","en":"Vienna","es":"Viena","fr":"Vienne","it":"Vienna","nl":"Wenen"};
const PHOTO={
 "src":"https://commons.wikimedia.org/wiki/Special:FilePath/Detail_Spanish_Riding_School_wintermanege_Vienna.jpg?width=1600",
 "filePage":"https://commons.wikimedia.org/wiki/File:Detail_Spanish_Riding_School_wintermanege_Vienna.jpg",
 "author":"Jebulon",
 "license":"CC0 1.0",
 "licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/"
};
const LANGS={
  "cs": {
    "locale": "cs_AT",
    "title": "Španělská dvorní jezdecká škola ve Vídni – lipicáni a barokní tradice | Europe Explorer",
    "description": "Poznejte vídeňskou Španělskou dvorní jezdeckou školu, lipicány a Zimní jezdeckou školu v Hofburgu, jejíž historie sahá do roku 1565.",
    "kicker": "Čtyři a půl století klasického jezdeckého umění",
    "lead": "V srdci Hofburgu uchovává Španělská dvorní jezdecká škola tradici lipicánů a klasického jezdeckého umění v jedinečném barokním sále.",
    "support": "Objevte jezdeckou školu, Hofburg a okolní památky historického centra Vídně na mapě Europe Exploreru.",
    "cta": "Najít jezdeckou školu na mapě",
    "storyTitle": "Od císařského cvičiště k živému kulturnímu dědictví",
    "story": "První písemná zmínka o jezdeckém cvičišti na dnešním Josefsplatz u vídeňské Hofburgu pochází z roku 1565. Tehdy začala vznikat také Stallburg, císařské konírny a významná renesanční stavba. Název školy připomíná španělské koně přivezené Habsburky ke dvoru; z jejich chovu se postupně vyvinuli lipicáni. Pro výcvik mladé šlechty nechal Karel VI. vybudovat Zimní jezdeckou školu v křídle Michaelertrakt. Stavba podle návrhu Johanna Bernharda Fischera von Erlach začala roku 1729 a skončila v roce 1735. Barokní sál se sloupy a galerií se stal scénou klasického jezdeckého umění. Tradice přežila zánik monarchie i světové války; po přerušení se škola vrátila do Hofburgu roku 1955. V roce 2015 byla zapsána na seznam nehmotného kulturního dědictví UNESCO.",
    "factLabel": "Věděli jste?",
    "fact": "Zimní jezdecká škola byla dokončena roku 1735 a dodnes slouží původnímu účelu.",
    "imageAlt": "Barokní interiér Zimní jezdecké školy ve vídeňském Hofburgu",
    "back": "Zpět na Vídeň",
    "visitTitle": "Naplánujte si návštěvu",
    "visitText": "Španělská dvorní jezdecká škola sídlí na Michaelerplatz 1 v Hofburgu. Návštěvníci mohou podle programu navštívit ranní trénink, představení nebo komentovanou prohlídku; aktuální termíny a vstupenky ověřte na oficiálním webu.",
    "officialLabel": "Oficiální web jezdecké školy",
    "ticketsLabel": "Nehmotné dědictví UNESCO"
  },
  "de": {
    "locale": "de_AT",
    "title": "Spanische Hofreitschule Wien – Lipizzaner und barocke Reitkunst | Europe Explorer",
    "description": "Entdecken Sie die Spanische Hofreitschule in Wien, die Lipizzaner und die barocke Winterreitschule in der Hofburg mit ihrer Geschichte seit 1565.",
    "kicker": "Über 450 Jahre klassische Reitkunst",
    "lead": "Im Herzen der Hofburg bewahrt die Spanische Hofreitschule die Tradition der Lipizzaner und der klassischen Reitkunst in einem einzigartigen Barocksaal.",
    "support": "Entdecken Sie die Hofreitschule, die Hofburg und die Sehenswürdigkeiten der Wiener Altstadt auf der Europe-Explorer-Karte.",
    "cta": "Hofreitschule auf der Karte finden",
    "storyTitle": "Vom kaiserlichen Reitplatz zum lebendigen Kulturerbe",
    "story": "Die erste urkundliche Erwähnung eines Reitplatzes am heutigen Josefsplatz nahe der Wiener Hofburg stammt aus dem Jahr 1565. Der Name der Schule erinnert an spanische Pferde am Habsburger Hof; aus dieser Tradition entwickelte sich die Lipizzanerzucht. Kaiser Karl VI. ließ für die Ausbildung des Adels die Winterreitschule im Michaelertrakt errichten. Nach Plänen von Johann Bernhard Fischer von Erlach begannen die Arbeiten 1729, 1735 war der Bau vollendet. Der barocke Saal mit Säulen und Empore wurde zur Bühne der klassischen Reitkunst. Die Institution überdauerte Monarchieende und Weltkriege. Nach einer Unterbrechung kehrte sie 1955 in die Hofburg zurück. 2015 wurde die klassische Reitkunst in die UNESCO-Liste des immateriellen Kulturerbes aufgenommen.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Winterreitschule wurde 1735 fertiggestellt und dient bis heute ihrem ursprünglichen Zweck.",
    "imageAlt": "Barocker Innenraum der Winterreitschule in der Wiener Hofburg",
    "back": "Zurück nach Wien",
    "visitTitle": "Ihren Besuch planen",
    "visitText": "Die Spanische Hofreitschule befindet sich am Michaelerplatz 1 in der Hofburg. Je nach Programm sind Morgenarbeit, Vorführungen oder Führungen möglich; aktuelle Termine und Tickets finden Sie auf der offiziellen Website.",
    "officialLabel": "Offizielle Website der Hofreitschule",
    "ticketsLabel": "Immaterielles UNESCO-Kulturerbe"
  },
  "en": {
    "locale": "en_AT",
    "title": "Spanish Riding School Vienna – Lipizzaners and Baroque horsemanship | Europe Explorer",
    "description": "Discover Vienna’s Spanish Riding School, its Lipizzaners and the Baroque Winter Riding School in the Hofburg, with a history dating to 1565.",
    "kicker": "More than 450 years of classical horsemanship",
    "lead": "At the heart of the Hofburg, the Spanish Riding School preserves the Lipizzaner tradition and classical horsemanship in a remarkable Baroque hall.",
    "support": "Explore the Riding School, the Hofburg and nearby historic-centre landmarks on the Europe Explorer map.",
    "cta": "Find the Riding School on the map",
    "storyTitle": "From imperial riding ground to living cultural heritage",
    "story": "The first written record of a riding ground at today’s Josefsplatz beside Vienna’s Hofburg dates to 1565. The school’s name recalls Spanish horses brought to the Habsburg court; over time, this tradition shaped the Lipizzaner breed. Emperor Charles VI commissioned the Winter Riding School in the Hofburg’s Michaelertrakt to train young nobles. Designed by Johann Bernhard Fischer von Erlach, construction began in 1729 and the hall was completed in 1735. Its Baroque columns and gallery became a setting for classical equestrian art. The institution survived the end of the monarchy and two world wars, returning to the Hofburg in 1955 after an interruption. In 2015, its horsemanship was inscribed on UNESCO’s Intangible Cultural Heritage list.",
    "factLabel": "Did you know?",
    "fact": "The Winter Riding School was completed in 1735 and still serves its original purpose.",
    "imageAlt": "Baroque interior of the Winter Riding School in Vienna’s Hofburg",
    "back": "Back to Vienna",
    "visitTitle": "Plan your visit",
    "visitText": "The Spanish Riding School is at Michaelerplatz 1 in the Hofburg. Depending on the programme, visitors can attend morning exercise, performances or guided tours; check the official website for current dates and tickets.",
    "officialLabel": "Official Riding School website",
    "ticketsLabel": "UNESCO intangible heritage"
  },
  "es": {
    "locale": "es_AT",
    "title": "Escuela Española de Equitación de Viena – lipizzanos y tradición barroca | Europe Explorer",
    "description": "Descubre la Escuela Española de Equitación de Viena, sus caballos lipizzanos y la Escuela de Invierno barroca del Hofburg, documentada desde 1565.",
    "kicker": "Más de 450 años de equitación clásica",
    "lead": "En el corazón del Hofburg, la Escuela Española de Equitación conserva la tradición de los lipizzanos y el arte ecuestre clásico en una sala barroca excepcional.",
    "support": "Explora la escuela, el Hofburg y los monumentos cercanos del centro histórico de Viena en el mapa de Europe Explorer.",
    "cta": "Encontrar la escuela en el mapa",
    "storyTitle": "De pista imperial a patrimonio cultural vivo",
    "story": "La primera referencia escrita a una pista de equitación en el actual Josefsplatz, junto al Hofburg de Viena, data de 1565. El nombre de la escuela recuerda a los caballos españoles de la corte de los Habsburgo; de esa tradición surgió la raza lipizzana. Carlos VI encargó la Escuela de Invierno en el ala Michaelertrakt del Hofburg para formar a la nobleza. Diseñada por Johann Bernhard Fischer von Erlach, su construcción comenzó en 1729 y terminó en 1735. La sala barroca, con columnas y galería, se convirtió en escenario de la equitación clásica. La institución sobrevivió al fin de la monarquía y a dos guerras mundiales; regresó al Hofburg en 1955 tras una interrupción. En 2015, su tradición ecuestre fue inscrita en la lista del Patrimonio Cultural Inmaterial de la UNESCO.",
    "factLabel": "¿Sabías que…?",
    "fact": "La Escuela de Invierno se terminó en 1735 y todavía conserva su función original.",
    "imageAlt": "Interior barroco de la Escuela de Invierno en el Hofburg de Viena",
    "back": "Volver a Viena",
    "visitTitle": "Prepara tu visita",
    "visitText": "La Escuela Española de Equitación se encuentra en Michaelerplatz 1, dentro del Hofburg. Según el programa, se puede asistir al entrenamiento matinal, a espectáculos o a visitas guiadas; consulta fechas y entradas en la web oficial.",
    "officialLabel": "Web oficial de la escuela",
    "ticketsLabel": "Patrimonio inmaterial de la UNESCO"
  },
  "fr": {
    "locale": "fr_AT",
    "title": "École espagnole d’équitation de Vienne – lipizzans et tradition baroque | Europe Explorer",
    "description": "Découvrez l’École espagnole d’équitation de Vienne, ses lipizzans et son manège d’hiver baroque au Hofburg, attesté depuis 1565.",
    "kicker": "Plus de 450 ans d’art équestre classique",
    "lead": "Au cœur de la Hofburg, l’École espagnole d’équitation perpétue la tradition des lipizzans et l’art équestre classique dans un remarquable manège baroque.",
    "support": "Explorez l’école, la Hofburg et les monuments du centre historique de Vienne sur la carte Europe Explorer.",
    "cta": "Localiser l’école sur la carte",
    "storyTitle": "Du manège impérial à un patrimoine vivant",
    "story": "La première mention écrite d’un terrain d’équitation sur l’actuelle Josefsplatz, près de la Hofburg de Vienne, date de 1565. Le nom de l’école rappelle les chevaux espagnols introduits à la cour des Habsbourg ; cette tradition a donné naissance à la race lipizzane. L’empereur Charles VI fait construire l’École d’hiver dans l’aile Michaelertrakt pour former la noblesse. Conçue par Johann Bernhard Fischer von Erlach, elle est commencée en 1729 et achevée en 1735. Sa salle baroque, avec colonnes et galerie, devient le cadre de l’art équestre classique. L’institution traverse la fin de la monarchie et les deux guerres mondiales ; après une interruption, elle retrouve la Hofburg en 1955. En 2015, sa tradition équestre est inscrite sur la liste du patrimoine culturel immatériel de l’UNESCO.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le manège d’hiver, achevé en 1735, conserve encore sa fonction d’origine.",
    "imageAlt": "Intérieur baroque du manège d’hiver dans la Hofburg de Vienne",
    "back": "Retour à Vienne",
    "visitTitle": "Préparer votre visite",
    "visitText": "L’École espagnole d’équitation se trouve au Michaelerplatz 1, dans la Hofburg. Selon le programme, vous pouvez assister au travail du matin, à une représentation ou à une visite guidée ; consultez le site officiel pour les dates et billets.",
    "officialLabel": "Site officiel de l’école",
    "ticketsLabel": "Patrimoine immatériel de l’UNESCO"
  },
  "it": {
    "locale": "it_AT",
    "title": "Scuola di equitazione spagnola di Vienna – lipizzani e tradizione barocca | Europe Explorer",
    "description": "Scopri la Scuola di equitazione spagnola di Vienna, i lipizzani e la Scuola d’inverno barocca nella Hofburg, documentata dal 1565.",
    "kicker": "Oltre 450 anni di arte equestre classica",
    "lead": "Nel cuore della Hofburg, la Scuola di equitazione spagnola custodisce la tradizione dei lipizzani e dell’arte equestre classica in una magnifica sala barocca.",
    "support": "Esplora la scuola, la Hofburg e i monumenti del centro storico di Vienna sulla mappa Europe Explorer.",
    "cta": "Trova la scuola sulla mappa",
    "storyTitle": "Da campo imperiale a patrimonio culturale vivente",
    "story": "La prima menzione scritta di un campo di equitazione nell’attuale Josefsplatz, vicino alla Hofburg di Vienna, risale al 1565. Il nome della scuola richiama i cavalli spagnoli portati alla corte degli Asburgo; da questa tradizione si sviluppò la razza lipizzana. Carlo VI commissionò la Scuola d’inverno nell’ala Michaelertrakt per formare i giovani nobili. Progettata da Johann Bernhard Fischer von Erlach, fu iniziata nel 1729 e completata nel 1735. La sala barocca, con colonne e galleria, divenne il palcoscenico dell’arte equestre classica. L’istituzione superò la fine della monarchia e le due guerre mondiali; dopo un’interruzione, tornò alla Hofburg nel 1955. Nel 2015 la sua tradizione equestre è stata iscritta nella lista del patrimonio culturale immateriale dell’UNESCO.",
    "factLabel": "Lo sapevi?",
    "fact": "La Scuola d’inverno fu completata nel 1735 e conserva ancora la sua funzione originaria.",
    "imageAlt": "Interno barocco della Scuola d’inverno nella Hofburg di Vienna",
    "back": "Torna a Vienna",
    "visitTitle": "Organizza la visita",
    "visitText": "La Scuola di equitazione spagnola si trova in Michaelerplatz 1, nella Hofburg. In base al programma è possibile assistere all’addestramento mattutino, agli spettacoli o alle visite guidate; verifica date e biglietti sul sito ufficiale.",
    "officialLabel": "Sito ufficiale della scuola",
    "ticketsLabel": "Patrimonio immateriale UNESCO"
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Spaanse Rijschool Wenen – lipizzaners en barokke rijkunst | Europe Explorer",
    "description": "Ontdek de Spaanse Rijschool in Wenen, de lipizzaners en de barokke Winterrijschool in de Hofburg, met een geschiedenis die teruggaat tot 1565.",
    "kicker": "Meer dan 450 jaar klassieke rijkunst",
    "lead": "In het hart van de Hofburg bewaart de Spaanse Rijschool de traditie van de lipizzaners en de klassieke rijkunst in een bijzondere barokke zaal.",
    "support": "Ontdek de rijschool, de Hofburg en bezienswaardigheden in de historische binnenstad van Wenen op de Europe Explorer-kaart.",
    "cta": "Vind de rijschool op de kaart",
    "storyTitle": "Van keizerlijke oefenplaats tot levend cultureel erfgoed",
    "story": "De eerste schriftelijke vermelding van een oefenterrein op het huidige Josefsplatz, bij de Weense Hofburg, dateert uit 1565. De naam van de rijschool verwijst naar Spaanse paarden aan het Habsburgse hof; uit die traditie ontstond het lipizzanerras. Keizer Karel VI liet de Winterrijschool in de Michaelertrakt bouwen voor de opleiding van jonge edellieden. Het ontwerp was van Johann Bernhard Fischer von Erlach; de bouw begon in 1729 en werd in 1735 voltooid. De barokke zaal met zuilen en galerij werd het toneel van de klassieke rijkunst. De instelling overleefde het einde van de monarchie en twee wereldoorlogen en keerde na een onderbreking in 1955 terug naar de Hofburg. In 2015 werd haar rijkunst opgenomen op de UNESCO-lijst van immaterieel cultureel erfgoed.",
    "factLabel": "Wist je dat?",
    "fact": "De Winterrijschool werd in 1735 voltooid en wordt nog altijd voor het oorspronkelijke doel gebruikt.",
    "imageAlt": "Barok interieur van de Winterrijschool in de Weense Hofburg",
    "back": "Terug naar Wenen",
    "visitTitle": "Plan je bezoek",
    "visitText": "De Spaanse Rijschool bevindt zich aan Michaelerplatz 1 in de Hofburg. Afhankelijk van het programma kun je de ochtendtraining, voorstellingen of rondleidingen bezoeken; controleer actuele data en tickets op de officiële website.",
    "officialLabel": "Officiële website van de rijschool",
    "ticketsLabel": "Immaterieel UNESCO-erfgoed"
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
  {"@context":"https://schema.org","@type":"TouristAttraction",name:CITY[lang],alternateName:["Spanische Hofreitschule","Spanish Riding School","Escuela Española de Equitación","Lipizzaner"],containedInPlace:{"@type":"City",name:PARENT_CITY[lang]},description:t.description,url:canonical,image:PHOTO.src,geo:{"@type":"GeoCoordinates",latitude:48.207129,longitude:16.366898},address:{"@type":"PostalAddress",streetAddress:"Michaelerplatz 1",postalCode:"1010",addressLocality:"Vienna",addressCountry:"AT"}},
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
 '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="3075" height="2002" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">'+PHOTO.author+' / Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section>',
 '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(t.story)+'</p><div class="fact"><strong>'+escapeHtml(t.factLabel)+'</strong> '+escapeHtml(t.fact)+'</div></article></section>',
 '<section class="visit" style="padding:34px clamp(24px,12vw,190px) 48px;background:#142437;border-top:1px solid #293b4c"><div style="max-width:900px;margin:auto"><h2 style="font:700 26px Manrope,sans-serif;color:#f4f1e9">'+escapeHtml(t.visitTitle)+'</h2><p style="color:#b8c5cd;line-height:1.8">'+escapeHtml(t.visitText)+'</p><p><a style="color:#f1c08d;margin-right:18px" href="https://www.srs.at/en/" target="_blank" rel="noopener noreferrer">'+escapeHtml(t.officialLabel)+' ↗</a><a style="color:#f1c08d" href="https://ich.unesco.org/en/RL/classical-horsemanship-of-the-spanish-riding-school-01102" target="_blank" rel="noopener noreferrer">'+escapeHtml(t.ticketsLabel)+' ↗</a></p></div></section>',
 '</main>','<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/austria/vienna">'+escapeHtml(t.back)+' ↗</a></footer>',
 '</div></body></html>'
 ].join("\n");
 return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}});
}
