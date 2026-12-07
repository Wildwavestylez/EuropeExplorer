const SITE='https://europe-explorer.org';
const SLUG='/places/italy/rome/pantheon';
const CENTER={lat:'41.898996',lon:'12.476993',zoom:'17'};
const SUPPORTED=['cs','de','en','es','fr','it','nl'];
const COUNTRY={cs:'Itálie',de:'Italien',en:'Italy',es:'Italia',fr:'Italie',it:'Italia',nl:'Italië'};
const PHOTO={src:'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Ext%C3%A9rieur_du_Panth%C3%A9on_%C3%A0_Rome.jpg/1280px-Ext%C3%A9rieur_du_Panth%C3%A9on_%C3%A0_Rome.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Ext%C3%A9rieur_du_Panth%C3%A9on_%C3%A0_Rome.jpg',author:'Van Der Meulen Christofle',license:'CC0 1.0 Universal Public Domain Dedication',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/'};
const OFFICIAL='https://direzionemuseiroma.cultura.gov.it/en/pantheon/';
const TICKETS='https://portale.museiitaliani.it/b2c/buyTicketless/33f77159-0acd-40c4-8524-701f33aae108';
const LANGS={
  "cs": {
    "locale": "cs_IT",
    "name": "Pantheon",
    "title": "Pantheon v Římě – antická kupole a oculus | Europe Explorer",
    "description": "Objevte římský Pantheon: Hadriánovu kupoli, otvor oculu, antický chrám proměněný v baziliku i oficiální informace k návštěvě.",
    "kicker": "Pod kupolí, která spojuje nebe s antickým Římem",
    "lead": "Pantheon působí zvenčí jako klidný chrám s přísným sloupovým průčelím. Uvnitř se ale otevírá monumentální prostor, jehož betonová kupole a kruhový otvor oculu proměňují světlo v hlavního aktéra celé stavby.",
    "support": "Objevte Pantheon na mapě Europe Exploreru a pokračujte historickým centrem Říma.",
    "cta": "Prozkoumat Pantheon na mapě",
    "storyTitle": "Chrám všech bohů, který přežil změnou svého poslání",
    "story": "Pantheon stojí na místě starší svatyně, kterou nechal vybudovat Marcus Vipsanius Agrippa v letech 27 až 25 př. n. l. Jeho jméno dodnes připomíná nápis na průčelí, dnešní stavba však vznikla za císaře Hadriána, přibližně v letech 118 až 125. Válcovou rotundu kryje kupole o průměru 43,3 metru, jejíž vrchol otevírá téměř devítimetrový oculus. Tím do interiéru vstupuje denní světlo i déšť; voda odtéká nenápadnými otvory v podlaze. Dokonalý geometrický vztah výšky prostoru a průměru kupole vytváří dojem, že člověk stojí uvnitř obrovské koule. Zásadní obrat přišel roku 609, kdy byl chrám vysvěcen jako křesťanská bazilika Santa Maria ad Martyres. Právě nepřerušené náboženské využívání pomohlo stavbu uchovat. Pantheon tak propojuje římské inženýrství, proměny víry i každodenní život města.",
    "factLabel": "Věděli jste?",
    "fact": "Vnitřní výška Pantheonu a průměr jeho kupole jsou téměř totožné: 43,3 metru.",
    "visitTitle": "Naplánujte si návštěvu",
    "visitText": "Oficiální vstupné činí od 1. července 2026 7 €; snížené vstupné pro občany EU ve věku 18–25 let je 2 €. Vstup zdarma mají mimo jiné osoby mladší 18 let a návštěvníci první neděli v měsíci. Běžná otevírací doba je 9:00–19:00, poslední vstup v 18:30. Jde o baziliku, proto platí pravidla vhodného oblečení a během bohoslužeb může být vstup omezen. Před cestou ověřte aktuální informace u správce památky.",
    "officialLabel": "Oficiální informace a pravidla návštěvy",
    "ticketLabel": "Oficiální vstupenky – Musei Italiani",
    "imageAlt": "Vnější pohled na římský Pantheon s antickým sloupovým průčelím",
    "back": "Zpět na průvodce Římem",
    "photo": "Foto"
  },
  "de": {
    "locale": "de_IT",
    "name": "Pantheon",
    "title": "Pantheon in Rom – antike Kuppel und Oculus | Europe Explorer",
    "description": "Entdecken Sie das Pantheon in Rom: Hadrians Kuppel, den Oculus, den antiken Tempel als Basilika und offizielle Besucherinformationen.",
    "kicker": "Unter einer Kuppel zwischen Himmel und antikem Rom",
    "lead": "Von außen wirkt das Pantheon wie ein ruhiger Tempel mit strengem Säulenportikus. Im Inneren öffnet sich jedoch ein monumentaler Raum, in dem die gewaltige Betonkuppe und ihr Oculus das Tageslicht zum eigentlichen Hauptdarsteller machen.",
    "support": "Entdecken Sie das Pantheon auf der Europe-Explorer-Karte und erkunden Sie die historische Altstadt Roms.",
    "cta": "Pantheon auf der Karte entdecken",
    "storyTitle": "Ein Tempel aller Götter, der durch Wandel erhalten blieb",
    "story": "Das Pantheon steht an der Stelle eines älteren Heiligtums, das Marcus Vipsanius Agrippa zwischen 27 und 25 v. Chr. errichten ließ. Sein Name lebt in der Inschrift am Giebel weiter, doch das heutige Gebäude entstand unter Kaiser Hadrian, ungefähr zwischen 118 und 125 n. Chr. Die zylindrische Rotunde trägt eine Kuppel mit 43,3 Metern Durchmesser. Oben öffnet sich der fast neun Meter breite Oculus, durch den Licht und Regen in den Innenraum gelangen; das Wasser fließt über Öffnungen im Boden ab. Höhe und Durchmesser des Raumes entsprechen einander nahezu und erzeugen den Eindruck einer vollkommenen geometrischen Einheit. Eine entscheidende Wende kam 609, als das Bauwerk als christliche Basilika Santa Maria ad Martyres geweiht wurde. Die fortgesetzte religiöse Nutzung trug wesentlich dazu bei, dass der antike Bau erhalten blieb. So verbindet das Pantheon römische Ingenieurskunst, den Wandel religiöser Traditionen und das lebendige Stadtzentrum bis heute.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Innenhöhe des Pantheons entspricht mit rund 43,3 Metern nahezu dem Durchmesser seiner Kuppel.",
    "visitTitle": "Besuch planen",
    "visitText": "Seit dem 1. Juli 2026 kostet das reguläre Ticket 7 €. EU-Bürger zwischen 18 und 25 Jahren zahlen 2 €; unter 18-Jährige und Besucher am ersten Sonntag des Monats haben unter den geltenden Bedingungen freien Eintritt. Üblicherweise ist das Pantheon von 9:00 bis 19:00 Uhr geöffnet, letzter Einlass ist um 18:30 Uhr. Als Basilika gelten angemessene Kleidungsvorschriften; während Gottesdiensten kann der Zugang eingeschränkt sein. Prüfen Sie vor dem Besuch die aktuellen Hinweise der Verwaltung.",
    "officialLabel": "Offizielle Informationen und Besuchsregeln",
    "ticketLabel": "Offizielle Tickets – Musei Italiani",
    "imageAlt": "Außenansicht des Pantheons in Rom mit dem antiken Säulenportikus",
    "back": "Zurück zum Rom-Stadtführer",
    "photo": "Foto"
  },
  "en": {
    "locale": "en_IT",
    "name": "Pantheon",
    "title": "The Pantheon in Rome – ancient dome and oculus | Europe Explorer",
    "description": "Discover Rome’s Pantheon: Hadrian’s dome, the open oculus, its transformation into a basilica and official visitor information.",
    "kicker": "Beneath a dome that opens ancient Rome to the sky",
    "lead": "From the square, the Pantheon looks like a restrained temple fronted by monumental columns. Step inside and the scale changes completely: a vast concrete dome and its open oculus turn daylight into the defining feature of the space.",
    "support": "Find the Pantheon on the Europe Explorer map and continue exploring Rome’s historic centre.",
    "cta": "Explore the Pantheon on the map",
    "storyTitle": "A temple to all gods preserved through a change of purpose",
    "story": "The Pantheon occupies the site of an earlier sanctuary commissioned by Marcus Vipsanius Agrippa between 27 and 25 BCE. His name remains on the façade, but the building seen today was reconstructed under Emperor Hadrian, around 118–125 CE. Its cylindrical rotunda supports a concrete dome measuring 43.3 metres across. At the summit, the nearly nine-metre oculus admits daylight and rain; water is channelled away through discreet openings in the floor. The interior height and the dome’s diameter are almost equal, creating the impression of a perfect geometric whole. A decisive change came in 609, when the structure was consecrated as the Christian Basilica of Santa Maria ad Martyres. Continued religious use helped protect the ancient building from abandonment and dismantling. The Pantheon therefore brings together Roman engineering, changing religious traditions and the everyday life of the city. Its open eye to the sky remains both a remarkable feat of construction and an unforgettable experience for visitors.",
    "factLabel": "Did you know?",
    "fact": "The Pantheon’s interior height and dome diameter are both about 43.3 metres.",
    "visitTitle": "Plan your visit",
    "visitText": "From 1 July 2026, the standard admission fee is €7. EU citizens aged 18–25 pay €2; visitors under 18 and visitors on the first Sunday of each month are among those eligible for free admission under the applicable rules. Usual opening hours are 9:00 am–7:00 pm, with last entry at 6:30 pm. The Pantheon is also a basilica, so appropriate dress is required and access may be restricted during services. Check the official visitor notices before travelling.",
    "officialLabel": "Official visitor information and rules",
    "ticketLabel": "Official tickets – Musei Italiani",
    "imageAlt": "Exterior view of Rome’s Pantheon with its ancient columned portico",
    "back": "Back to the Rome city guide",
    "photo": "Photo"
  },
  "es": {
    "locale": "es_IT",
    "name": "Panteón de Roma",
    "title": "El Panteón de Roma – cúpula antigua y óculo | Europe Explorer",
    "description": "Descubre el Panteón de Roma: la cúpula de Adriano, el óculo abierto, su transformación en basílica y la información oficial para la visita.",
    "kicker": "Bajo una cúpula abierta al cielo de la antigua Roma",
    "lead": "Desde la plaza, el Panteón parece un templo sobrio protegido por un monumental pórtico de columnas. Al entrar, la escala cambia por completo: la enorme cúpula de hormigón y su óculo convierten la luz natural en protagonista.",
    "support": "Encuentra el Panteón en el mapa de Europe Explorer y sigue explorando el centro histórico de Roma.",
    "cta": "Explorar el Panteón en el mapa",
    "storyTitle": "Un templo para todos los dioses que sobrevivió al cambio",
    "story": "El Panteón ocupa el lugar de un santuario anterior, encargado por Marco Vipsanio Agripa entre los años 27 y 25 a. C. Su nombre permanece en la inscripción de la fachada, pero el edificio actual fue reconstruido durante el reinado de Adriano, aproximadamente entre 118 y 125 d. C. La rotonda cilíndrica sostiene una cúpula de 43,3 metros de diámetro. En la parte superior se abre el óculo, de casi nueve metros, por el que entran la luz y la lluvia; el agua se evacua mediante pequeños orificios en el pavimento. La altura interior y el diámetro de la cúpula son casi iguales y crean una sensación de armonía geométrica. En el año 609 llegó un cambio decisivo: el edificio fue consagrado como basílica cristiana de Santa Maria ad Martyres. Su uso religioso continuado contribuyó a conservar esta obra antigua. Así, el Panteón reúne la ingeniería romana, la transformación de las tradiciones religiosas y la vida cotidiana de la ciudad.",
    "factLabel": "¿Sabías que…?",
    "fact": "La altura interior del Panteón y el diámetro de su cúpula miden aproximadamente 43,3 metros.",
    "visitTitle": "Prepara tu visita",
    "visitText": "Desde el 1 de julio de 2026, la entrada general cuesta 7 €. Los ciudadanos de la UE de 18 a 25 años pagan 2 €; los menores de 18 años y quienes visitan el monumento el primer domingo del mes figuran entre los grupos con entrada gratuita según las normas vigentes. El horario habitual es de 9:00 a 19:00, con último acceso a las 18:30. Al ser también una basílica, se exige vestimenta adecuada y el acceso puede limitarse durante los oficios religiosos. Consulta los avisos oficiales antes de viajar.",
    "officialLabel": "Información oficial y normas de visita",
    "ticketLabel": "Entradas oficiales – Musei Italiani",
    "imageAlt": "Vista exterior del Panteón de Roma con su antiguo pórtico de columnas",
    "back": "Volver a la guía de Roma",
    "photo": "Foto"
  },
  "fr": {
    "locale": "fr_IT",
    "name": "Panthéon de Rome",
    "title": "Le Panthéon de Rome – coupole antique et oculus | Europe Explorer",
    "description": "Découvrez le Panthéon de Rome : la coupole d’Hadrien, l’oculus ouvert, sa transformation en basilique et les informations officielles.",
    "kicker": "Sous une coupole ouverte sur le ciel de la Rome antique",
    "lead": "Depuis la place, le Panthéon présente un portique de colonnes à la sobriété monumentale. À l’intérieur, l’échelle change : l’immense coupole en béton et son oculus font de la lumière naturelle le cœur de l’expérience.",
    "support": "Repérez le Panthéon sur la carte Europe Explorer et poursuivez la découverte du centre historique de Rome.",
    "cta": "Explorer le Panthéon sur la carte",
    "storyTitle": "Un temple dédié à tous les dieux préservé par sa nouvelle fonction",
    "story": "Le Panthéon occupe l’emplacement d’un sanctuaire antérieur commandé par Marcus Vipsanius Agrippa entre 27 et 25 av. J.-C. Son nom demeure gravé sur la façade, mais l’édifice actuel fut reconstruit sous l’empereur Hadrien, vers 118–125 apr. J.-C. La rotonde cylindrique soutient une coupole de 43,3 mètres de diamètre. À son sommet, l’oculus, large de près de neuf mètres, laisse entrer la lumière et la pluie ; l’eau s’écoule par de petites ouvertures dans le sol. La hauteur intérieure et le diamètre de la coupole sont presque identiques, donnant au lieu une harmonie géométrique saisissante. Un tournant survient en 609, lorsque le bâtiment est consacré comme basilique chrétienne Santa Maria ad Martyres. Son usage religieux continu a largement contribué à la préservation de ce monument antique. Le Panthéon réunit ainsi l’ingénierie romaine, l’évolution des traditions religieuses et la vie quotidienne de la ville.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La hauteur intérieure du Panthéon et le diamètre de sa coupole atteignent tous deux environ 43,3 mètres.",
    "visitTitle": "Préparer votre visite",
    "visitText": "Depuis le 1er juillet 2026, le billet plein tarif coûte 7 €. Les citoyens de l’UE âgés de 18 à 25 ans paient 2 € ; les moins de 18 ans et les visiteurs du premier dimanche du mois font notamment partie des publics bénéficiant de la gratuité selon les règles en vigueur. Les horaires habituels sont de 9 h à 19 h, dernière entrée à 18 h 30. Le Panthéon étant aussi une basilique, une tenue adaptée est exigée et l’accès peut être limité pendant les offices. Consultez les informations officielles avant votre visite.",
    "officialLabel": "Informations officielles et règles de visite",
    "ticketLabel": "Billets officiels – Musei Italiani",
    "imageAlt": "Vue extérieure du Panthéon de Rome et de son portique antique à colonnes",
    "back": "Retour au guide de Rome",
    "photo": "Photo"
  },
  "it": {
    "locale": "it_IT",
    "name": "Pantheon",
    "title": "Pantheon di Roma – cupola antica e oculo | Europe Explorer",
    "description": "Scopri il Pantheon di Roma: la cupola di Adriano, l’oculo aperto, la trasformazione in basilica e le informazioni ufficiali per la visita.",
    "kicker": "Sotto una cupola aperta sul cielo dell’antica Roma",
    "lead": "Dalla piazza il Pantheon appare come un tempio sobrio, preceduto da un imponente pronao di colonne. All’interno, però, lo spazio si dilata: la grande cupola in calcestruzzo e il suo oculo trasformano la luce naturale nella protagonista.",
    "support": "Trova il Pantheon sulla mappa di Europe Explorer e continua a esplorare il centro storico di Roma.",
    "cta": "Esplora il Pantheon sulla mappa",
    "storyTitle": "Il tempio di tutti gli dèi conservato grazie a una nuova funzione",
    "story": "Il Pantheon sorge sul luogo di un santuario precedente voluto da Marco Vipsanio Agrippa tra il 27 e il 25 a.C. Il suo nome è ancora inciso sul frontone, ma l’edificio attuale fu ricostruito sotto l’imperatore Adriano, intorno al 118–125 d.C. La rotonda cilindrica sostiene una cupola dal diametro di 43,3 metri. In cima si apre l’oculo, largo quasi nove metri, che lascia entrare la luce e la pioggia; l’acqua defluisce attraverso piccoli fori nel pavimento. L’altezza interna e il diametro della cupola sono quasi uguali, creando una straordinaria armonia geometrica. Una svolta decisiva avvenne nel 609, quando l’edificio fu consacrato come basilica cristiana di Santa Maria ad Martyres. La continuità dell’uso religioso contribuì in modo fondamentale alla conservazione del monumento antico. Il Pantheon unisce così l’ingegneria romana, il mutamento delle tradizioni religiose e la vita quotidiana della città.",
    "factLabel": "Lo sapevi?",
    "fact": "L’altezza interna del Pantheon e il diametro della cupola misurano entrambi circa 43,3 metri.",
    "visitTitle": "Organizza la visita",
    "visitText": "Dal 1º luglio 2026 il biglietto intero costa 7 €. I cittadini UE tra 18 e 25 anni pagano 2 €; i minori di 18 anni e i visitatori della prima domenica del mese rientrano tra le categorie gratuite secondo le regole previste. L’orario abituale è 9:00–19:00, con ultimo ingresso alle 18:30. Il Pantheon è anche una basilica: è richiesto un abbigliamento adeguato e l’accesso può essere limitato durante le celebrazioni religiose. Prima della visita consulta gli avvisi ufficiali.",
    "officialLabel": "Informazioni ufficiali e regole di visita",
    "ticketLabel": "Biglietti ufficiali – Musei Italiani",
    "imageAlt": "Veduta esterna del Pantheon di Roma con il pronao antico e le colonne",
    "back": "Torna alla guida di Roma",
    "photo": "Foto"
  },
  "nl": {
    "locale": "nl_IT",
    "name": "Pantheon in Rome",
    "title": "Pantheon in Rome – antieke koepel en oculus | Europe Explorer",
    "description": "Ontdek het Pantheon in Rome: Hadrianus’ koepel, de open oculus, de omvorming tot basiliek en officiële bezoekersinformatie.",
    "kicker": "Onder een koepel die openstaat naar de hemel van Rome",
    "lead": "Vanaf het plein lijkt het Pantheon een sobere tempel met een monumentale zuilenhal. Binnen verandert de schaal volledig: de enorme betonnen koepel en de open oculus maken het daglicht tot het middelpunt van de ruimte.",
    "support": "Vind het Pantheon op de kaart van Europe Explorer en ontdek verder het historische centrum van Rome.",
    "cta": "Ontdek het Pantheon op de kaart",
    "storyTitle": "Een tempel voor alle goden die door verandering behouden bleef",
    "story": "Het Pantheon staat op de plek van een ouder heiligdom dat Marcus Vipsanius Agrippa tussen 27 en 25 v.Chr. liet bouwen. Zijn naam staat nog op de gevel, maar het huidige gebouw werd onder keizer Hadrianus herbouwd, ongeveer tussen 118 en 125 na Chr. De cilindervormige rotonde draagt een koepel met een diameter van 43,3 meter. Bovenin opent de bijna negen meter brede oculus zich naar de hemel en laat licht en regen binnen; het water loopt weg via kleine openingen in de vloer. De binnenhoogte en de diameter van de koepel zijn vrijwel gelijk en geven de ruimte een bijzondere geometrische harmonie. Een beslissende verandering volgde in 609, toen het gebouw werd ingewijd als christelijke basiliek Santa Maria ad Martyres. Het voortdurende religieuze gebruik hielp het antieke monument te behouden. Zo brengt het Pantheon Romeinse bouwkunst, veranderende geloofstradities en het dagelijkse stadsleven samen. De opening naar de hemel blijft een indrukwekkend onderdeel van de ervaring.",
    "factLabel": "Wist je dat?",
    "fact": "De binnenhoogte van het Pantheon en de diameter van de koepel zijn beide ongeveer 43,3 meter.",
    "visitTitle": "Plan je bezoek",
    "visitText": "Sinds 1 juli 2026 kost een regulier ticket €7. EU-burgers van 18 tot en met 25 jaar betalen €2; bezoekers jonger dan 18 jaar en bezoekers op de eerste zondag van de maand behoren volgens de geldende regels tot de gratis groepen. De gebruikelijke openingstijden zijn 9.00–19.00 uur, met laatste toegang om 18.30 uur. Het Pantheon is ook een basiliek: gepaste kleding is verplicht en tijdens diensten kan de toegang worden beperkt. Controleer vóór vertrek de officiële bezoekersinformatie.",
    "officialLabel": "Officiële bezoekersinformatie en regels",
    "ticketLabel": "Officiële tickets – Musei Italiani",
    "imageAlt": "Buitenaanzicht van het Pantheon in Rome met de antieke zuilenportiek",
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
 const jsonLd=[{'@context':'https://schema.org','@type':'TouristAttraction',name:t.name,alternateName:['Pantheon','Pantheon of Rome','Pantheon Roma','Panthéon de Rome'],description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:41.898996,longitude:12.476993},containedInPlace:{'@type':'City',name:'Rome'},address:{'@type':'PostalAddress',streetAddress:'Piazza della Rotonda',addressLocality:'Roma',addressCountry:'IT'}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/italy'},{'@type':'ListItem',position:2,name:lang==='cs'?'Řím':lang==='de'?'Rom':lang==='es'||lang==='it'?'Roma':'Rome',item:SITE+'/'+lang+'/places/italy/rome'},{'@type':'ListItem',position:3,name:t.name,item:canonical}]}];
 const html=['<!doctype html>','<html lang="'+lang+'"><head>','<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">','<title>'+escapeHtml(t.title)+'</title><meta name="description" content="'+escapeHtml(t.description)+'">','<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,'<meta name="robots" content="index,follow,max-image-preview:large">','<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+escapeHtml(t.title)+'"><meta property="og:description" content="'+escapeHtml(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+escapeHtml(t.imageAlt)+'"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'">','<script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script>','<style>','@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:30px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;gap:9px;align-items:center;flex-wrap:wrap;color:#8093a1;font:11px DM Mono,monospace;margin:0 0 28px}.crumb a{color:#c3d0d8;text-decoration:none}.hero-grid{display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr);align-items:center;gap:clamp(28px,5vw,72px);max-width:1440px;margin:auto}.copy{max-width:720px}.kicker{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;color:#f2a65a;margin:0 0 18px}.hero h1{font:700 clamp(42px,5.6vw,76px)/1.04 Manrope,sans-serif;letter-spacing:-2.5px;color:#f4f1e9;margin:0 0 22px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.7;margin:0}.map-support{max-width:650px;color:#9fb0bb;font-size:14px;line-height:1.7;margin:17px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:245px;min-height:54px}.photo-wrap{margin:0;min-width:0}.hero-photo{display:block;width:100%;height:auto;max-height:none;object-fit:contain;border-radius:4px}.photo-credit{margin-top:10px;color:#8fa1ad;font-size:11px;line-height:1.6}.photo-credit a{color:#c5d2d9}.story{padding:58px clamp(24px,12vw,190px) 48px;background:#101c2b}.story article{max-width:900px;margin:auto}.story h2,.visit h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 20px}.story p{font-size:16px;line-height:1.9;color:#c1ccd3;margin:0}.fact{margin-top:25px;padding:19px 22px;border-left:3px solid #f2a65a;background:#172b3d;color:#d4dde2;line-height:1.7}.fact strong{color:#f2a65a}.visit{padding:38px clamp(24px,12vw,190px) 62px;background:#142437;border-top:1px solid #293b4c}.visit-inner{max-width:900px;margin:auto}.visit p{max-width:800px;color:#b8c5cd;font-size:15px;line-height:1.8}.visit-links{display:flex;flex-wrap:wrap;gap:12px;margin-top:22px}.visit-links a{display:inline-flex;align-items:center;min-height:48px;padding:12px 16px;border:1px solid #53697a;border-radius:4px;color:#f1c08d;text-decoration:none;font:600 13px Manrope,sans-serif}.foot{padding:24px clamp(24px,8vw,130px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:16px;color:#8495a1;font:10px DM Mono,monospace;letter-spacing:1px}.foot a{color:#f2a65a;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding:27px 22px 36px}.hero h1{font-size:clamp(40px,10vw,62px);letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.map-support{font-size:13px}.hero-action{margin-top:18px}.cta{width:100%}.topbar{align-items:flex-start;flex-direction:column;padding:12px 18px}.languages{justify-content:flex-start}.story{padding:38px 23px}.story p{font-size:15px;line-height:1.8}.visit{padding:32px 23px 42px}.visit-links{flex-direction:column}.visit-links a{justify-content:center}.foot{flex-direction:column}}','</style></head><body><div class="shell">','<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header>','<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/italy">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+'/places/italy/rome">'+(lang==='cs'?'Řím':lang==='de'?'Rom':lang==='es'||lang==='it'?'Roma':'Rome')+'</a><span aria-hidden="true">›</span><span aria-current="page">'+escapeHtml(t.name)+'</span></nav><div class="hero-grid"><div class="copy"><p class="kicker">'+escapeHtml(t.kicker)+'</p><h1>'+escapeHtml(t.name)+'</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang).replace(/&/g,'&amp;')+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div></div><figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="960" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">'+escapeHtml(t.photo)+': '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section>','<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(t.story)+'</p><div class="fact"><strong>'+escapeHtml(t.factLabel)+'</strong> '+escapeHtml(t.fact)+'</div></article></section>','<section class="visit" aria-labelledby="visit-title"><div class="visit-inner"><h2 id="visit-title">'+escapeHtml(t.visitTitle)+'</h2><p>'+escapeHtml(t.visitText)+'</p><div class="visit-links"><a href="'+OFFICIAL+'" target="_blank" rel="noopener noreferrer">'+escapeHtml(t.officialLabel)+' ↗</a><a href="'+TICKETS+'" target="_blank" rel="noopener noreferrer">'+escapeHtml(t.ticketLabel)+' ↗</a></div></div></section></main>','<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/italy/rome">'+escapeHtml(t.back)+' ↗</a></footer></div></body></html>'].join('\n');
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}});
}
