const SITE="https://europe-explorer.org";
const SLUG="/places/austria/red-bull-ring";
const CENTER={lat:"47.219558",lon:"14.763078",zoom:"16"};
const SUPPORTED=["cs","de","en","es","fr","it","nl"];
const COUNTRY={"cs":"Rakousko","de":"Österreich","en":"Austria","es":"Austria","fr":"Autriche","it":"Austria","nl":"Oostenrijk"};
const CITY={"cs":"Red Bull Ring","de":"Red Bull Ring","en":"Red Bull Ring","es":"Red Bull Ring","fr":"Red Bull Ring","it":"Red Bull Ring","nl":"Red Bull Ring"};
const PARENT_CITY={"cs":"Spielberg","de":"Spielberg","en":"Spielberg","es":"Spielberg","fr":"Spielberg","it":"Spielberg","nl":"Spielberg"};
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Start-Ziel_Red_Bull_Ring.jpg?width=1280","filePage":"https://commons.wikimedia.org/wiki/File:Start-Ziel_Red_Bull_Ring.jpg","author":"Fitschy99","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"};
const LANGS={
  "cs": {
    "locale": "cs_AT",
    "title": "Red Bull Ring – legendární závodní okruh ve Spielbergu | Europe Explorer",
    "description": "Poznejte Red Bull Ring ve Štýrsku: dědictví Österreichringu, návrat Formule 1 do Spielbergu a závodní okruh v alpské krajině.",
    "kicker": "Závodní aréna v srdci štýrského Murtalu",
    "lead": "V kopcovité krajině nad Aichfeldem se setkává šest desetiletí motoristické historie s moderním závodním areálem. Red Bull Ring patří k nejvýraznějším sportovním místům Rakouska.",
    "support": "Prozkoumejte Red Bull Ring a jeho polohu v krajině Murtalu přímo na mapě Europe Exploreru.",
    "cta": "Prozkoumat Red Bull Ring na mapě",
    "storyTitle": "Od Österreichringu k návratu světového motorsportu",
    "story": "Red Bull Ring leží v kopcovité krajině nad Aichfeldem, kde se motoristická historie píše od poloviny 20. století. Předchůdce Österreichring byl otevřen roku 1969 na místě staršího závodního okruhu na letišti v Zeltwegu. Už v roce 1970 hostil první Velkou cenu Rakouska Formule 1. Kvůli bezpečnosti trať v polovině 90. let zásadně přestavěl Hermann Tilke; jako A1-Ring se znovu otevřela roku 1996 a formule se sem vrátila o rok později. Po posledním závodě v roce 2003 následovala další přestavba. Nový Red Bull Ring byl otevřen 15. května 2011 a Formule 1 se do Spielbergu vrátila v roce 2014. Dnešní okruh měří přibližně 4,3 kilometru, má deset zatáček a převýšení 65 metrů. Strmé svahy vytvářejí přirozenou závodní arénu s výhledy na velkou část tratě.",
    "factLabel": "Věděli jste?",
    "fact": "Současný okruh měří přibližně 4,3 km, má deset zatáček a převýšení 65 metrů.",
    "imageAlt": "Startovní a cílová rovinka závodního okruhu Red Bull Ring ve Spielbergu během závodu MotoGP.",
    "back": "Zpět na Spielberg",
    "visitTitle": "Informace o okruhu a návštěvě",
    "visitText": "Red Bull Ring hostí mezinárodní automobilové a motocyklové závody i další akce. Termíny, vstupenky, prohlídky a aktuální návštěvní podmínky se mění podle programu; před cestou proto ověřte informace u provozovatele.",
    "officialLabel": "Oficiální web Red Bull Ringu",
    "ticketsLabel": "Profil okruhu na Formula 1"
  },
  "de": {
    "locale": "de_AT",
    "title": "Red Bull Ring – legendäre Rennstrecke in Spielberg | Europe Explorer",
    "description": "Entdecken Sie den Red Bull Ring in der Steiermark: das Erbe des Österreichrings, die Rückkehr der Formel 1 nach Spielberg und die Rennstrecke im Alpenvorland.",
    "kicker": "Motorsportarena im Herzen des steirischen Murtals",
    "lead": "In den Hügeln über dem Aichfeld treffen sechs Jahrzehnte Motorsportgeschichte auf eine moderne Rennsportanlage. Der Red Bull Ring zählt zu den markantesten Sportstätten Österreichs.",
    "support": "Entdecken Sie den Red Bull Ring und seine Lage im Murtal direkt auf der Europe-Explorer-Karte.",
    "cta": "Red Bull Ring auf der Karte entdecken",
    "storyTitle": "Vom Österreichring zur Rückkehr des internationalen Motorsports",
    "story": "Der Red Bull Ring liegt in den Hügeln über dem Aichfeld, wo die Motorsportgeschichte bis in die Mitte des 20. Jahrhunderts zurückreicht. Sein Vorgänger, der Österreichring, wurde 1969 eröffnet und ersetzte die Rennstrecke auf dem Flugplatz Zeltweg. 1970 fand hier der erste Große Preis von Österreich der Formel 1 statt. Aus Sicherheitsgründen wurde die Strecke Mitte der 1990er-Jahre nach Plänen von Hermann Tilke umgebaut. Der A1-Ring öffnete 1996, die Formel 1 kehrte 1997 zurück. Der erneuerte Red Bull Ring wurde am 15. Mai 2011 eröffnet; 2014 kehrte die Formel 1 nach Spielberg zurück. Heute ist die Strecke rund 4,3 Kilometer lang, hat zehn Kurven und überwindet 65 Höhenmeter. Die umliegenden Hänge bilden eine natürliche Arena mit weiten Blicken auf das Renngeschehen.",
    "factLabel": "Schon gewusst?",
    "fact": "Die heutige Strecke ist rund 4,3 km lang, hat zehn Kurven und überwindet 65 Höhenmeter.",
    "imageAlt": "Start-Ziel-Gerade des Red Bull Ring in Spielberg während eines MotoGP-Rennens.",
    "back": "Zurück nach Spielberg",
    "visitTitle": "Informationen zur Strecke und zum Besuch",
    "visitText": "Der Red Bull Ring ist Austragungsort internationaler Auto- und Motorradrennen sowie weiterer Veranstaltungen. Termine, Tickets, Führungen und Besucherbedingungen richten sich nach dem jeweiligen Programm. Prüfen Sie vor der Anreise die aktuellen Angaben des Betreibers.",
    "officialLabel": "Offizielle Website des Red Bull Ring",
    "ticketsLabel": "Streckenprofil bei Formula 1"
  },
  "en": {
    "locale": "en_AT",
    "title": "Red Bull Ring – the legendary Spielberg race circuit | Europe Explorer",
    "description": "Discover the Red Bull Ring in Styria: the legacy of the Österreichring, Formula One’s return to Spielberg and a modern circuit set in Alpine foothills.",
    "kicker": "A world-class racing venue in Styria’s Murtal valley",
    "lead": "In the hills above the Aichfeld valley, six decades of motor-racing history meet a modern circuit. The Red Bull Ring is one of Austria’s best-known sporting venues.",
    "support": "Explore the Red Bull Ring and its setting in the Murtal landscape on the Europe Explorer map.",
    "cta": "Explore the Red Bull Ring on the map",
    "storyTitle": "From the Österreichring to the return of world motorsport",
    "story": "The Red Bull Ring stands in the hills above the Aichfeld valley, where motor-racing history dates back to the mid-twentieth century. Its predecessor, the Österreichring, opened in 1969, replacing the earlier circuit at Zeltweg airfield. In 1970 it hosted the first Formula One Austrian Grand Prix. Safety concerns led to a major redesign by Hermann Tilke in the mid-1990s. The A1-Ring opened in 1996 and Formula One returned a year later. The renewed Red Bull Ring officially opened on 15 May 2011, and the world championship returned to Spielberg in 2014. Today the circuit is about 4.3 kilometres long, has ten corners and spans 65 metres of elevation. Its sloping terrain forms a natural amphitheatre, giving spectators broad views of the racing.",
    "factLabel": "Did you know?",
    "fact": "The current circuit is about 4.3 km long, has ten corners and spans 65 metres of elevation.",
    "imageAlt": "The start-finish straight at the Red Bull Ring in Spielberg during a MotoGP race.",
    "back": "Back to Spielberg",
    "visitTitle": "Circuit and visitor information",
    "visitText": "The Red Bull Ring hosts international car and motorcycle racing as well as other events. Dates, tickets, tours and visitor arrangements depend on the event programme, so check the operator’s current information before travelling.",
    "officialLabel": "Official Red Bull Ring website",
    "ticketsLabel": "Formula 1 circuit profile"
  },
  "es": {
    "locale": "es_AT",
    "title": "Red Bull Ring – el legendario circuito de Spielberg | Europe Explorer",
    "description": "Descubre el Red Bull Ring en Estiria: la herencia del Österreichring, el regreso de la Fórmula 1 a Spielberg y un circuito moderno entre montañas.",
    "kicker": "Un escenario internacional del motor en Estiria",
    "lead": "En las colinas del valle de Aichfeld, seis décadas de historia del automovilismo se unen a un circuito moderno. El Red Bull Ring es uno de los recintos deportivos más conocidos de Austria.",
    "support": "Explora el Red Bull Ring y su entorno en el valle del Murtal en el mapa de Europe Explorer.",
    "cta": "Explorar el Red Bull Ring en el mapa",
    "storyTitle": "Del Österreichring al regreso del automovilismo mundial",
    "story": "El Red Bull Ring se encuentra en las colinas del valle de Aichfeld, donde la historia del automovilismo se remonta a mediados del siglo XX. Su antecesor, el Österreichring, se inauguró en 1969 y sustituyó al circuito del aeródromo de Zeltweg. En 1970 acogió el primer Gran Premio de Austria de Fórmula 1. Por motivos de seguridad, Hermann Tilke rediseñó profundamente el trazado a mediados de los años noventa. El A1-Ring abrió en 1996 y la Fórmula 1 regresó en 1997. El nuevo Red Bull Ring abrió el 15 de mayo de 2011 y el campeonato mundial regresó a Spielberg en 2014. Hoy el circuito mide unos 4,3 kilómetros, tiene diez curvas y salva un desnivel de 65 metros. Las laderas forman una grada natural con amplias vistas de la carrera.",
    "factLabel": "¿Sabías que…?",
    "fact": "El circuito actual mide unos 4,3 km, tiene diez curvas y salva un desnivel de 65 metros.",
    "imageAlt": "Recta de salida y meta del Red Bull Ring en Spielberg durante una carrera de MotoGP.",
    "back": "Volver a Spielberg",
    "visitTitle": "Información del circuito y de la visita",
    "visitText": "El Red Bull Ring acoge competiciones internacionales de automovilismo y motociclismo, además de otros eventos. Las fechas, entradas, visitas guiadas y condiciones de acceso dependen del programa; consulta la información actual del operador antes de viajar.",
    "officialLabel": "Web oficial del Red Bull Ring",
    "ticketsLabel": "Ficha del circuito en Formula 1"
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Red Bull Ring – le circuit mythique de Spielberg | Europe Explorer",
    "description": "Découvrez le Red Bull Ring en Styrie : l’héritage de l’Österreichring, le retour de la Formule 1 à Spielberg et un circuit au pied des Alpes.",
    "kicker": "Une arène du sport automobile au cœur de la Styrie",
    "lead": "Sur les collines de l’Aichfeld, six décennies d’histoire automobile rencontrent un circuit moderne. Le Red Bull Ring est l’un des sites sportifs les plus connus d’Autriche.",
    "support": "Explorez le Red Bull Ring et son cadre dans la vallée de la Mur sur la carte Europe Explorer.",
    "cta": "Explorer le Red Bull Ring sur la carte",
    "storyTitle": "De l’Österreichring au retour du sport automobile mondial",
    "story": "Le Red Bull Ring domine les collines de l’Aichfeld, où l’histoire du sport automobile remonte au milieu du XXe siècle. Son prédécesseur, l’Österreichring, fut inauguré en 1969 pour remplacer le circuit de l’aérodrome de Zeltweg. En 1970, il accueillit le premier Grand Prix d’Autriche de Formule 1. Pour des raisons de sécurité, Hermann Tilke le transforma au milieu des années 1990. Le nouvel A1-Ring ouvrit en 1996 et la Formule 1 revint en 1997. Le Red Bull Ring rénové fut inauguré le 15 mai 2011 ; le championnat revint à Spielberg en 2014. Le circuit actuel mesure environ 4,3 kilomètres, compte dix virages et présente 65 mètres de dénivelé. Les pentes forment une arène naturelle offrant de larges vues sur la piste.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le circuit actuel mesure environ 4,3 km, compte dix virages et présente 65 mètres de dénivelé.",
    "imageAlt": "Ligne de départ et d’arrivée du Red Bull Ring à Spielberg pendant une course MotoGP.",
    "back": "Retour à Spielberg",
    "visitTitle": "Informations sur le circuit et la visite",
    "visitText": "Le Red Bull Ring accueille des compétitions internationales automobiles et motocyclistes ainsi que d’autres événements. Dates, billets, visites et conditions d’accès dépendent du programme ; consultez les informations actuelles de l’exploitant avant votre déplacement.",
    "officialLabel": "Site officiel du Red Bull Ring",
    "ticketsLabel": "Présentation du circuit par Formula 1"
  },
  "it": {
    "locale": "it_AT",
    "title": "Red Bull Ring – il leggendario circuito di Spielberg | Europe Explorer",
    "description": "Scopri il Red Bull Ring in Stiria: l’eredità dell’Österreichring, il ritorno della Formula 1 a Spielberg e un circuito ai piedi delle Alpi.",
    "kicker": "Un’arena del motorsport nel cuore della Stiria",
    "lead": "Sulle colline dell’Aichfeld, sei decenni di storia motoristica incontrano un moderno circuito. Il Red Bull Ring è uno degli impianti sportivi più conosciuti dell’Austria.",
    "support": "Esplora il Red Bull Ring e il paesaggio del Murtal sulla mappa Europe Explorer.",
    "cta": "Esplora il Red Bull Ring sulla mappa",
    "storyTitle": "Dall’Österreichring al ritorno del motorsport mondiale",
    "story": "Il Red Bull Ring sorge sulle colline dell’Aichfeld, dove la storia del motorsport risale alla metà del Novecento. Il predecessore Österreichring fu inaugurato nel 1969, sostituendo il circuito dell’aeroporto di Zeltweg. Nel 1970 ospitò il primo Gran Premio d’Austria di Formula 1. Per ragioni di sicurezza Hermann Tilke lo ridisegnò a metà degli anni Novanta. L’A1-Ring aprì nel 1996 e la Formula 1 tornò l’anno seguente. Il rinnovato Red Bull Ring fu inaugurato il 15 maggio 2011 e il campionato mondiale tornò a Spielberg nel 2014. Oggi il circuito misura circa 4,3 chilometri, conta dieci curve e presenta un dislivello di 65 metri. I pendii circostanti formano un’arena naturale con ampie visuali sulla pista.",
    "factLabel": "Lo sapevi?",
    "fact": "Il circuito attuale misura circa 4,3 km, conta dieci curve e presenta un dislivello di 65 metri.",
    "imageAlt": "Il rettilineo di partenza e arrivo del Red Bull Ring a Spielberg durante una gara MotoGP.",
    "back": "Torna a Spielberg",
    "visitTitle": "Informazioni sul circuito e sulla visita",
    "visitText": "Il Red Bull Ring ospita gare internazionali automobilistiche e motociclistiche, oltre ad altri eventi. Date, biglietti, visite guidate e condizioni di accesso dipendono dal programma: verifica le informazioni aggiornate del gestore prima di partire.",
    "officialLabel": "Sito ufficiale del Red Bull Ring",
    "ticketsLabel": "Scheda del circuito su Formula 1"
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Red Bull Ring – het legendarische racecircuit van Spielberg | Europe Explorer",
    "description": "Ontdek de Red Bull Ring in Stiermarken: het erfgoed van de Österreichring, de terugkeer van de Formule 1 naar Spielberg en een modern circuit in de Alpenrand.",
    "kicker": "Een internationale racearena in het hart van Stiermarken",
    "lead": "In de heuvels boven het Aichfeld komen zes decennia autosportgeschiedenis samen met een modern circuit. De Red Bull Ring is een van de bekendste sportlocaties van Oostenrijk.",
    "support": "Ontdek de Red Bull Ring en het landschap van het Murtal op de kaart van Europe Explorer.",
    "cta": "Ontdek de Red Bull Ring op de kaart",
    "storyTitle": "Van de Österreichring tot de terugkeer van de internationale autosport",
    "story": "De Red Bull Ring ligt in de heuvels boven het Aichfeld, waar de autosportgeschiedenis teruggaat tot het midden van de twintigste eeuw. De voorganger, de Österreichring, opende in 1969 en verving het circuit op het vliegveld van Zeltweg. In 1970 vond hier de eerste Grand Prix van Oostenrijk in de Formule 1 plaats. Om veiligheidsredenen werd het midden jaren negentig door Hermann Tilke grondig hertekend. De A1-Ring opende in 1996 en de Formule 1 keerde een jaar later terug. De vernieuwde Red Bull Ring opende op 15 mei 2011; in 2014 keerde het wereldkampioenschap terug naar Spielberg. Het circuit is nu ongeveer 4,3 kilometer lang, telt tien bochten en kent 65 meter hoogteverschil. De hellingen vormen een natuurlijke arena met ruime uitzichten op de race.",
    "factLabel": "Wist je dat?",
    "fact": "Het huidige circuit is ongeveer 4,3 km lang, telt tien bochten en kent 65 meter hoogteverschil.",
    "imageAlt": "Start-finish rechte van de Red Bull Ring in Spielberg tijdens een MotoGP-race.",
    "back": "Terug naar Spielberg",
    "visitTitle": "Circuit- en bezoekersinformatie",
    "visitText": "De Red Bull Ring organiseert internationale auto- en motorraces en andere evenementen. Data, tickets, rondleidingen en bezoekersvoorwaarden hangen af van het programma. Controleer daarom vóór vertrek de actuele informatie van de exploitant.",
    "officialLabel": "Officiële website van de Red Bull Ring",
    "ticketsLabel": "Circuitprofiel bij Formula 1"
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
  {"@context":"https://schema.org","@type":"SportsActivityLocation",name:CITY[lang],alternateName:["Österreichring","A1-Ring","Spielberg Circuit","Austrian Grand Prix circuit"],containedInPlace:{"@type":"City",name:PARENT_CITY[lang]},description:t.description,url:canonical,image:PHOTO.src,geo:{"@type":"GeoCoordinates",latitude:47.219558,longitude:14.763078},address:{"@type":"PostalAddress",streetAddress:"Red Bull Ring Straße 1",postalCode:"8724",addressLocality:"Spielberg",addressCountry:"AT"}},
  {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:COUNTRY[lang],item:SITE+"/"+lang+"/places/austria"},{"@type":"ListItem",position:2,name:PARENT_CITY[lang],item:SITE+"/"+lang+"/places/austria/spielberg"},{"@type":"ListItem",position:3,name:CITY[lang],item:canonical}]}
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
 '<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/austria">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+'/places/austria/spielberg">'+escapeHtml(PARENT_CITY[lang])+'</a><span aria-hidden="true">›</span><span aria-current="page">'+escapeHtml(CITY[lang])+'</span></nav>',
 '<div class="hero-grid"><div class="copy"><p class="kicker">'+escapeHtml(t.kicker)+'</p><h1>'+escapeHtml(CITY[lang])+'</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang).replace(/&/g,'&amp;')+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div></div>',
 '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="3522" height="2545" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">'+PHOTO.author+' / Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section>',
 '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(t.story)+'</p><div class="fact"><strong>'+escapeHtml(t.factLabel)+'</strong> '+escapeHtml(t.fact)+'</div></article></section>',
 '<section class="visit" style="padding:34px clamp(24px,12vw,190px) 48px;background:#142437;border-top:1px solid #293b4c"><div style="max-width:900px;margin:auto"><h2 style="font:700 26px Manrope,sans-serif;color:#f4f1e9">'+escapeHtml(t.visitTitle)+'</h2><p style="color:#b8c5cd;line-height:1.8">'+escapeHtml(t.visitText)+'</p><p><a style="color:#f1c08d;margin-right:18px" href="https://www.redbullring.com/en/history/" target="_blank" rel="noopener noreferrer">'+escapeHtml(t.officialLabel)+' ↗</a><a style="color:#f1c08d" href="https://www.formula1.com/en/information/red-bull-ring-spielberg.1s7EC2bGta7o1thZkVPbbq" target="_blank" rel="noopener noreferrer">'+escapeHtml(t.ticketsLabel)+' ↗</a></p></div></section>',
 '</main>','<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/austria/spielberg">'+escapeHtml(t.back)+' ↗</a></footer>',
 '</div></body></html>'
 ].join("\n");
 return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}});
}
