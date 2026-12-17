const SITE='https://europe-explorer.org';
const SLUG='/places/italy/rome/roman-forum';
const CENTER={lat:'41.892461',lon:'12.483667',zoom:'17'};
const SUPPORTED=['cs','de','en','es','fr','it','nl'];
const COUNTRY={cs:'Itálie',de:'Italien',en:'Italy',es:'Italia',fr:'Italie',it:'Italia',nl:'Italië'};
const PHOTO={src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Roman_Forum_east_end_panorama.jpg/1280px-Roman_Forum_east_end_panorama.jpg",filePage:"https://commons.wikimedia.org/wiki/File:Roman_Forum_east_end_panorama.jpg",author:'Nhartmannphotos',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'};
const OFFICIAL='https://colosseo.it/en/area/the-roman-forum/';
const TICKETS='https://ticketing.colosseo.it/en/';
const LANGS={
  "cs": {
    "locale": "cs_IT",
    "name": "Forum Romanum",
    "title": "Forum Romanum v Římě – srdce antického města | Europe Explorer",
    "description": "Objevte Forum Romanum, někdejší centrum politiky, obchodu a náboženství starověkého Říma. Historie, mapa a oficiální informace k návštěvě.",
    "kicker": "Místo, kde se rozhodovalo o osudu Říma",
    "lead": "Mezi Kapitolem a Palatinem leží prostor, kde se po staletí odehrával veřejný život Říma. Forum Romanum nebylo jen náměstím: bylo politickým jevištěm, tržištěm, náboženským centrem i kulisou triumfálních průvodů.",
    "support": "Najděte Forum Romanum na mapě Europe Exploreru a prozkoumejte antické centrum Říma.",
    "cta": "Prozkoumat Forum Romanum na mapě",
    "storyTitle": "Údolí, které se stalo srdcem říše",
    "story": "Forum Romanum vzniklo v údolí, které bylo původně bažinaté. Po odvodnění na konci 7. století př. n. l. se stalo centrem veřejného života Říma. Na jednom místě se potkával obchod, soudnictví, náboženství i politika. Občané se scházeli na náměstí, senátoři jednali v kurii a řečníci oslovovali dav z řečniště. Podél Svaté cesty vyrostly baziliky, chrámy a vítězné oblouky, které připomínaly moc republiky i císařů. Oblouk Septimia Severa byl vztyčen roku 203 n. l. a sloup císaře Foky z roku 608 patří k posledním antickým monumentům fóra. Po staletích zanášení se část areálu proměnila v pastviny zvané Campo Vaccino. Systematické vykopávky začaly až po sjednocení Itálie. Dnešní ruiny tak zachycují více než tisíc let politického, náboženského a každodenního života starověkého Říma.",
    "factLabel": "Věděli jste?",
    "fact": "Sloup císaře Foky z roku 608 je považován za poslední antický monument vztyčený na Foru Romanu.",
    "visitTitle": "Naplánujte si návštěvu",
    "visitText": "Forum Romanum je součástí archeologického parku Kolosea a vstup se obvykle prodává v kombinovaných vstupenkách s Palatinem, případně také s Koloseem. Areál otevírá v 9:00; zavírací doba se mění podle sezóny a poslední vstup bývá hodinu před uzavřením. V zimním období do 28. února 2027 je aktuální zavírací doba 16:30 a poslední vstup v 15:30. První neděli v měsíci platí bezplatný vstup podle pravidel parku. Před cestou vždy ověřte aktuální časy a podmínky na oficiálním webu.",
    "officialLabel": "Oficiální informace a pravidla návštěvy",
    "ticketLabel": "Oficiální vstupenky – Parco Colosseo",
    "imageAlt": "Panoramatický pohled na ruiny chrámů a bazilik ve Foru Romanu",
    "back": "Zpět na průvodce Římem",
    "photo": "Foto"
  },
  "de": {
    "locale": "de_IT",
    "name": "Forum Romanum",
    "title": "Forum Romanum in Rom – das Herz der antiken Stadt | Europe Explorer",
    "description": "Entdecken Sie das Forum Romanum, einst das politische, wirtschaftliche und religiöse Zentrum des antiken Rom. Geschichte, Karte und Besucherinformationen.",
    "kicker": "Der Ort, an dem Rom Geschichte schrieb",
    "lead": "Zwischen Kapitol und Palatin liegt ein Areal, auf dem sich über Jahrhunderte das öffentliche Leben Roms abspielte. Das Forum Romanum war Marktplatz, politisches Zentrum, religiöser Ort und Bühne triumphaler Prozessionen zugleich.",
    "support": "Entdecken Sie das Forum Romanum auf der Europe-Explorer-Karte und erkunden Sie das antike Zentrum Roms.",
    "cta": "Forum Romanum auf der Karte entdecken",
    "storyTitle": "Ein Tal wird zum Mittelpunkt eines Weltreichs",
    "story": "Das Forum Romanum entstand in einem Tal, das ursprünglich sumpfig war. Nach der Trockenlegung gegen Ende des 7. Jahrhunderts v. Chr. wurde es zum Mittelpunkt des öffentlichen Lebens in Rom. Handel, Recht, Religion und Politik lagen hier dicht beieinander. Bürger versammelten sich auf dem Platz, Senatoren tagten in der Kurie und Redner sprachen von den Rostren zur Menge. Entlang der Via Sacra entstanden Basiliken, Tempel und Triumphbögen, die an die Macht der Republik und später der Kaiser erinnerten. Der Septimius-Severus-Bogen wurde 203 n. Chr. errichtet; die Phokas-Säule aus dem Jahr 608 zählt zu den letzten antiken Monumenten des Forums. Im Laufe der Jahrhunderte wurde ein Teil des Areals von Ablagerungen bedeckt und zum Weideland Campo Vaccino.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Phokas-Säule aus dem Jahr 608 gilt als das letzte antike Monument, das auf dem Forum errichtet wurde.",
    "visitTitle": "Besuch planen",
    "visitText": "Das Forum Romanum gehört zum Archäologischen Park des Kolosseums. Der Eintritt ist üblicherweise in Kombitickets mit dem Palatin und je nach Ticket auch mit dem Kolosseum enthalten. Das Areal öffnet um 9:00 Uhr; die Schließzeit hängt von der Jahreszeit ab, der letzte Einlass erfolgt in der Regel eine Stunde vorher. Im Winterfahrplan bis zum 28. Februar 2027 schließt der Bereich um 16:30 Uhr, letzter Einlass ist um 15:30 Uhr. Am ersten Sonntag des Monats ist der Eintritt nach den Parkregeln kostenlos. Prüfen Sie vor dem Besuch stets den aktuellen Fahrplan und die Bedingungen auf der offiziellen Website.",
    "officialLabel": "Offizielle Informationen und Besuchsregeln",
    "ticketLabel": "Offizielle Tickets – Parco Colosseo",
    "imageAlt": "Panoramablick auf Tempelruinen und Basiliken im Forum Romanum",
    "back": "Zurück zum Rom-Stadtführer",
    "photo": "Foto"
  },
  "en": {
    "locale": "en_IT",
    "name": "Roman Forum",
    "title": "The Roman Forum in Rome – heart of the ancient city | Europe Explorer",
    "description": "Explore the Roman Forum, once the political, commercial and religious centre of ancient Rome. Discover its history, map location and official visitor information.",
    "kicker": "Where the public life of Rome unfolded",
    "lead": "Between the Capitoline and Palatine Hills lies the place where Rome conducted much of its public life for centuries. The Roman Forum was more than a square: it was a political stage, marketplace, religious centre and setting for triumphal processions.",
    "support": "Find the Roman Forum on the Europe Explorer map and explore the ancient heart of Rome.",
    "cta": "Explore the Roman Forum on the map",
    "storyTitle": "A marshy valley becomes the centre of an empire",
    "story": "The Roman Forum developed in a valley that had once been marshland. After it was drained in the late seventh century BCE, it became the centre of public life in Rome. Trade, law, religion and politics shared this space. Citizens gathered in the square, senators met in the Curia, and speakers addressed the crowd from the Rostra. Along the Via Sacra, basilicas, temples and triumphal arches celebrated the power of the Republic and later the emperors. The Arch of Septimius Severus was erected in 203 CE; the Column of Phocas, dating to 608, is among the Forum’s last ancient monuments. Over the centuries, parts of the site were buried by sediment and turned into grazing land known as Campo Vaccino. Systematic excavations began only after Italian unification.",
    "factLabel": "Did you know?",
    "fact": "The Column of Phocas, erected in 608 CE, is regarded as the last ancient monument built in the Roman Forum.",
    "visitTitle": "Plan your visit",
    "visitText": "The Roman Forum is part of the Colosseum Archaeological Park. Admission is usually included in combined tickets with the Palatine Hill and, depending on the ticket, the Colosseum. The area opens at 9:00 am; closing times vary by season and last entry is generally one hour before closing. Under the current winter schedule through 28 February 2027, it closes at 4:30 pm, with last admission at 3:30 pm. Free admission is offered on the first Sunday of the month under the park’s rules. Always check the official timetable and visitor conditions before travelling.",
    "officialLabel": "Official visitor information and rules",
    "ticketLabel": "Official tickets – Parco Colosseo",
    "imageAlt": "Panoramic view across the ruins of temples and basilicas in the Roman Forum",
    "back": "Back to the Rome city guide",
    "photo": "Photo"
  },
  "es": {
    "locale": "es_IT",
    "name": "Foro Romano",
    "title": "Foro Romano de Roma – corazón de la ciudad antigua | Europe Explorer",
    "description": "Descubre el Foro Romano, antiguo centro político, comercial y religioso de Roma. Historia, ubicación en el mapa e información oficial para la visita.",
    "kicker": "El escenario de la vida pública de Roma",
    "lead": "Entre el Capitolio y el Palatino se extiende el lugar donde Roma desarrolló durante siglos buena parte de su vida pública. El Foro Romano fue mucho más que una plaza: reunió política, comercio, religión y ceremonias triunfales.",
    "support": "Encuentra el Foro Romano en el mapa de Europe Explorer y explora el corazón antiguo de Roma.",
    "cta": "Explorar el Foro Romano en el mapa",
    "storyTitle": "Un valle pantanoso convertido en centro del poder",
    "story": "El Foro Romano surgió en un valle que originalmente era pantanoso. Tras su desecación a finales del siglo VII a. C., se convirtió en el centro de la vida pública de Roma. Comercio, justicia, religión y política compartían este espacio. Los ciudadanos se reunían en la plaza, los senadores deliberaban en la Curia y los oradores hablaban desde los Rostra. A lo largo de la Vía Sacra se levantaron basílicas, templos y arcos triunfales que celebraban el poder de la República y después el de los emperadores. El arco de Septimio Severo se erigió en el año 203 d. C.; la columna de Focas, del año 608, figura entre los últimos monumentos antiguos del Foro. Con los siglos, parte del recinto quedó cubierta por sedimentos y se convirtió en pastizal, conocido como Campo Vaccino.",
    "factLabel": "¿Sabías que…?",
    "fact": "La columna de Focas, erigida en el año 608, se considera el último monumento antiguo construido en el Foro Romano.",
    "visitTitle": "Prepara tu visita",
    "visitText": "El Foro Romano forma parte del Parque Arqueológico del Coliseo. La entrada suele estar incluida en billetes combinados con el Palatino y, según el tipo de entrada, también con el Coliseo. El recinto abre a las 9:00; el horario de cierre cambia según la temporada y el último acceso suele ser una hora antes. En el horario de invierno vigente hasta el 28 de febrero de 2027, cierra a las 16:30 y el último acceso es a las 15:30. El primer domingo de cada mes hay entrada gratuita según las normas del parque. Consulta siempre el horario y las condiciones oficiales antes de viajar.",
    "officialLabel": "Información oficial y normas de visita",
    "ticketLabel": "Entradas oficiales – Parco Colosseo",
    "imageAlt": "Vista panorámica de las ruinas de templos y basílicas del Foro Romano",
    "back": "Volver a la guía de Roma",
    "photo": "Foto"
  },
  "fr": {
    "locale": "fr_IT",
    "name": "Forum romain",
    "title": "Le Forum romain de Rome – cœur de la cité antique | Europe Explorer",
    "description": "Découvrez le Forum romain, ancien centre politique, commercial et religieux de Rome. Histoire, carte et informations officielles pour la visite.",
    "kicker": "Le théâtre de la vie publique de Rome",
    "lead": "Entre le Capitole et le Palatin s’étend le lieu où Rome a vécu une grande partie de son histoire publique. Le Forum romain était à la fois un espace politique, un marché, un centre religieux et le décor des processions triomphales.",
    "support": "Repérez le Forum romain sur la carte Europe Explorer et explorez le cœur antique de Rome.",
    "cta": "Explorer le Forum romain sur la carte",
    "storyTitle": "D’un marécage au centre du pouvoir romain",
    "story": "Le Forum romain s’est développé dans une vallée autrefois marécageuse. Assainie à la fin du VIIe siècle av. J.-C., elle est devenue le centre de la vie publique de Rome. Commerce, justice, religion et politique se côtoyaient ici. Les citoyens se réunissaient sur la place, les sénateurs siégeaient dans la Curie et les orateurs parlaient depuis les Rostres. Le long de la Via Sacra se sont élevés basiliques, temples et arcs de triomphe célébrant la République puis les empereurs. L’arc de Septime Sévère fut érigé en 203 apr. J.-C. ; la colonne de Phocas, datée de 608, compte parmi les derniers monuments antiques du Forum. Au fil des siècles, une partie du site fut ensevelie sous les sédiments et transformée en pâturage, le Campo Vaccino.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Érigée en 608, la colonne de Phocas est considérée comme le dernier monument antique construit sur le Forum romain.",
    "visitTitle": "Préparer votre visite",
    "visitText": "Le Forum romain fait partie du Parc archéologique du Colisée. L’entrée est généralement comprise dans des billets combinés avec le Palatin et, selon la formule, le Colisée. Le site ouvre à 9 h ; l’heure de fermeture varie selon la saison et la dernière entrée a généralement lieu une heure avant. Selon l’horaire hivernal en vigueur jusqu’au 28 février 2027, la fermeture est à 16 h 30 et la dernière entrée à 15 h 30. L’accès est gratuit le premier dimanche du mois, selon les règles du parc. Consultez toujours les horaires et les conditions officielles avant votre visite.",
    "officialLabel": "Informations officielles et règles de visite",
    "ticketLabel": "Billets officiels – Parco Colosseo",
    "imageAlt": "Vue panoramique des ruines de temples et de basiliques du Forum romain",
    "back": "Retour au guide de Rome",
    "photo": "Photo"
  },
  "it": {
    "locale": "it_IT",
    "name": "Foro Romano",
    "title": "Foro Romano a Roma – il cuore della città antica | Europe Explorer",
    "description": "Scopri il Foro Romano, antico centro politico, commerciale e religioso di Roma. Storia, posizione sulla mappa e informazioni ufficiali per la visita.",
    "kicker": "Il luogo in cui si svolgeva la vita pubblica di Roma",
    "lead": "Tra il Campidoglio e il Palatino si trova il luogo in cui per secoli si è svolta gran parte della vita pubblica di Roma. Il Foro Romano era insieme spazio politico, mercato, centro religioso e scenario delle processioni trionfali.",
    "support": "Trova il Foro Romano sulla mappa di Europe Explorer ed esplora il cuore antico di Roma.",
    "cta": "Esplora il Foro Romano sulla mappa",
    "storyTitle": "Da valle paludosa a centro del potere",
    "story": "Il Foro Romano nacque in una valle originariamente paludosa. Dopo la bonifica, avviata alla fine del VII secolo a.C., divenne il centro della vita pubblica di Roma. Commercio, giustizia, religione e politica si incontravano qui. I cittadini si riunivano nella piazza, i senatori discutevano nella Curia e gli oratori parlavano alla folla dai Rostri. Lungo la Via Sacra sorsero basiliche, templi e archi trionfali che celebravano la Repubblica e poi gli imperatori. L’Arco di Settimio Severo fu eretto nel 203 d.C.; la Colonna di Foca, del 608, è tra gli ultimi monumenti antichi del Foro. Con i secoli, parte dell’area fu sepolta dai sedimenti e trasformata in pascolo, noto come Campo Vaccino. Gli scavi sistematici iniziarono solo dopo l’Unità d’Italia.",
    "factLabel": "Lo sapevi?",
    "fact": "La Colonna di Foca, innalzata nel 608, è considerata l’ultimo monumento antico costruito nel Foro Romano.",
    "visitTitle": "Organizza la visita",
    "visitText": "Il Foro Romano fa parte del Parco archeologico del Colosseo. L’ingresso è normalmente incluso nei biglietti combinati con il Palatino e, a seconda della formula, anche con il Colosseo. L’area apre alle 9:00; l’orario di chiusura varia in base alla stagione e l’ultimo ingresso avviene generalmente un’ora prima. Nell’orario invernale in vigore fino al 28 febbraio 2027, la chiusura è alle 16:30 e l’ultimo ingresso alle 15:30. La prima domenica del mese l’ingresso è gratuito secondo le regole del parco. Prima della visita consulta sempre orari e condizioni ufficiali.",
    "officialLabel": "Informazioni ufficiali e regole di visita",
    "ticketLabel": "Biglietti ufficiali – Parco Colosseo",
    "imageAlt": "Veduta panoramica delle rovine di templi e basiliche nel Foro Romano",
    "back": "Torna alla guida di Roma",
    "photo": "Foto"
  },
  "nl": {
    "locale": "nl_IT",
    "name": "Forum Romanum",
    "title": "Forum Romanum in Rome – het hart van de oude stad | Europe Explorer",
    "description": "Ontdek het Forum Romanum, ooit het politieke, commerciële en religieuze centrum van Rome. Geschiedenis, kaart en officiële bezoekersinformatie.",
    "kicker": "Waar het openbare leven van Rome samenkwam",
    "lead": "Tussen de Capitolijn en de Palatijn ligt de plek waar eeuwenlang het openbare leven van Rome plaatsvond. Het Forum Romanum was tegelijk politiek toneel, marktplaats, religieus centrum en decor voor triomftochten.",
    "support": "Vind het Forum Romanum op de kaart van Europe Explorer en ontdek het oude hart van Rome.",
    "cta": "Ontdek het Forum Romanum op de kaart",
    "storyTitle": "Van moerassige vallei tot centrum van een rijk",
    "story": "Het Forum Romanum ontstond in een vallei die oorspronkelijk moerassig was. Nadat het gebied aan het einde van de zevende eeuw v.Chr. werd drooggelegd, groeide het uit tot het centrum van het openbare leven in Rome. Handel, rechtspraak, religie en politiek kwamen hier samen. Burgers verzamelden zich op het plein, senatoren vergaderden in de Curia en redenaars spraken vanaf de Rostra. Langs de Via Sacra verrezen basilieken, tempels en triomfbogen die de macht van de Republiek en later de keizers vierden. De Boog van Septimius Severus werd in 203 n.Chr. opgericht; de Zuil van Phocas uit 608 behoort tot de laatste antieke monumenten. Later raakte een deel van het terrein bedolven onder sediment en werd het weidegrond, bekend als Campo Vaccino.",
    "factLabel": "Wist je dat?",
    "fact": "De Zuil van Phocas uit 608 geldt als het laatste antieke monument dat op het Forum Romanum werd opgericht.",
    "visitTitle": "Plan je bezoek",
    "visitText": "Het Forum Romanum maakt deel uit van het Archeologisch Park van het Colosseum. Toegang is meestal inbegrepen bij combinatietickets met de Palatijn en, afhankelijk van het ticket, ook het Colosseum. Het terrein opent om 9.00 uur; de sluitingstijd verschilt per seizoen en de laatste toegang is doorgaans een uur eerder. Volgens het huidige winterrooster tot en met 28 februari 2027 sluit het terrein om 16.30 uur en is de laatste toegang om 15.30 uur. Op de eerste zondag van de maand is toegang gratis volgens de parkregels. Controleer vóór vertrek altijd de officiële tijden en bezoekersvoorwaarden.",
    "officialLabel": "Officiële bezoekersinformatie en regels",
    "ticketLabel": "Officiële tickets – Parco Colosseo",
    "imageAlt": "Panoramisch uitzicht op tempelruïnes en basilieken in het Forum Romanum",
    "back": "Terug naar de stadsgids van Rome",
    "photo": "Foto"
  }
};
function escapeHtml(value){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));}
function mapUrl(lang){const params=new URLSearchParams({view:'map',country:'IT',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+params.toString();}
export async function onRequestGet({params}){
 const lang=String(params?.lang||'').toLowerCase();
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG;
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('');
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('');
 const jsonLd=[{'@context':'https://schema.org','@type':'TouristAttraction',name:t.name,alternateName:['Forum Romanum','Roman Forum','Foro Romano','Foro Romano di Roma','Forum romain'],description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:41.892461,longitude:12.483667},containedInPlace:{'@type':'City',name:'Rome'},address:{'@type':'PostalAddress',streetAddress:'Largo della Salara Vecchia 5/6',addressLocality:'Roma',addressCountry:'IT'}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/italy'},{'@type':'ListItem',position:2,name:lang==='cs'?'Řím':lang==='de'?'Rom':lang==='es'||lang==='it'?'Roma':'Rome',item:SITE+'/'+lang+'/places/italy/rome'},{'@type':'ListItem',position:3,name:t.name,item:canonical}]}];
 const html=['<!doctype html>','<html lang="'+lang+'"><head>','<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">','<title>'+escapeHtml(t.title)+'</title><meta name="description" content="'+escapeHtml(t.description)+'">','<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,'<meta name="robots" content="index,follow,max-image-preview:large">','<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+escapeHtml(t.title)+'"><meta property="og:description" content="'+escapeHtml(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+escapeHtml(t.imageAlt)+'"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+escapeHtml(t.title)+'"><meta name="twitter:description" content="'+escapeHtml(t.description)+'"><meta name="twitter:image" content="'+PHOTO.src+'">','<script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script>','<style>','@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:30px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;gap:9px;align-items:center;flex-wrap:wrap;color:#8093a1;font:11px DM Mono,monospace;margin:0 0 28px}.crumb a{color:#c3d0d8;text-decoration:none}.hero-grid{display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr);align-items:center;gap:clamp(28px,5vw,72px);max-width:1440px;margin:auto}.copy{max-width:720px}.kicker{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;color:#f2a65a;margin:0 0 18px}.hero h1{font:700 clamp(42px,5.6vw,76px)/1.04 Manrope,sans-serif;letter-spacing:-2.5px;color:#f4f1e9;margin:0 0 22px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.7;margin:0}.map-support{max-width:650px;color:#9fb0bb;font-size:14px;line-height:1.7;margin:17px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:245px;min-height:54px}.photo-wrap{margin:0;min-width:0}.hero-photo{display:block;width:100%;height:auto;max-height:none;object-fit:contain;border-radius:4px}.photo-credit{margin-top:10px;color:#8fa1ad;font-size:11px;line-height:1.6}.photo-credit a{color:#c5d2d9}.story{padding:58px clamp(24px,12vw,190px) 48px;background:#101c2b}.story article{max-width:900px;margin:auto}.story h2,.visit h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 20px}.story p{font-size:16px;line-height:1.9;color:#c1ccd3;margin:0}.fact{margin-top:25px;padding:19px 22px;border-left:3px solid #f2a65a;background:#172b3d;color:#d4dde2;line-height:1.7}.fact strong{color:#f2a65a}.visit{padding:38px clamp(24px,12vw,190px) 62px;background:#142437;border-top:1px solid #293b4c}.visit-inner{max-width:900px;margin:auto}.visit p{max-width:800px;color:#b8c5cd;font-size:15px;line-height:1.8}.visit-links{display:flex;flex-wrap:wrap;gap:12px;margin-top:22px}.visit-links a{display:inline-flex;align-items:center;min-height:48px;padding:12px 16px;border:1px solid #53697a;border-radius:4px;color:#f1c08d;text-decoration:none;font:600 13px Manrope,sans-serif}.foot{padding:24px clamp(24px,8vw,130px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:16px;color:#8495a1;font:10px DM Mono,monospace;letter-spacing:1px}.foot a{color:#f2a65a;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding:27px 22px 36px}.hero h1{font-size:clamp(40px,10vw,62px);letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.map-support{font-size:13px}.hero-action{margin-top:18px}.cta{width:100%}.topbar{align-items:flex-start;flex-direction:column;padding:12px 18px}.languages{justify-content:flex-start}.story{padding:38px 23px}.story p{font-size:15px;line-height:1.8}.visit{padding:32px 23px 42px}.visit-links{flex-direction:column}.visit-links a{justify-content:center}.foot{flex-direction:column}}','</style></head><body><div class="shell">','<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header>','<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/italy">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+'/places/italy/rome">'+(lang==='cs'?'Řím':lang==='de'?'Rom':lang==='es'||lang==='it'?'Roma':'Rome')+'</a><span aria-hidden="true">›</span><span aria-current="page">'+escapeHtml(t.name)+'</span></nav><div class="hero-grid"><div class="copy"><p class="kicker">'+escapeHtml(t.kicker)+'</p><h1>'+escapeHtml(t.name)+'</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang).replace(/&/g,'&amp;')+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div></div><figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="644" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">'+escapeHtml(t.photo)+': '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section>','<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(t.story)+'</p><div class="fact"><strong>'+escapeHtml(t.factLabel)+'</strong> '+escapeHtml(t.fact)+'</div></article></section>','<section class="visit" aria-labelledby="visit-title"><div class="visit-inner"><h2 id="visit-title">'+escapeHtml(t.visitTitle)+'</h2><p>'+escapeHtml(t.visitText)+'</p><div class="visit-links"><a href="'+OFFICIAL+'" target="_blank" rel="noopener noreferrer">'+escapeHtml(t.officialLabel)+' ↗</a><a href="'+TICKETS+'" target="_blank" rel="noopener noreferrer">'+escapeHtml(t.ticketLabel)+' ↗</a></div></div></section></main>','<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/italy/rome">'+escapeHtml(t.back)+' ↗</a></footer></div></body></html>'].join('\n');
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}});
}
