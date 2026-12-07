const SITE='https://europe-explorer.org';
const SLUG='/places/italy/rome/st-peters-basilica';
const CENTER={lat:'41.902236',lon:'12.456911',zoom:'17'};
const SUPPORTED=['cs','de','en','es','fr','it','nl'];
const COUNTRY={cs:'Itálie',de:'Italien',en:'Italy',es:'Italia',fr:'Italie',it:'Italia',nl:'Italië'};
const PHOTO={src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/01_St_Peter%27s_Basilica_Facade.jpg/1280px-01_St_Peter%27s_Basilica_Facade.jpg",filePage:"https://commons.wikimedia.org/wiki/File:01_St_Peter%27s_Basilica_Facade.jpg",author:'NateBergin',license:'CC BY 4.0',licenseUrl:'https://creativecommons.org/licenses/by/4.0/'};
const OFFICIAL='https://www.basilicasanpietro.va/en';
const TICKETS='https://www.basilicasanpietro.va/en/products/the-basilica';
const LANGS={
  "cs": {
    "locale": "cs_VA",
    "name": "Bazilika svatého Petra",
    "title": "Bazilika svatého Petra ve Vatikánu – Michelangelova Pieta a kupole | Europe Explorer",
    "description": "Poznejte baziliku svatého Petra ve Vatikánu: Michelangelovu Pietu, Berniniho baldachýn, monumentální kupoli a informace k návštěvě.",
    "kicker": "Místo, kde se renesanční architektura setkává s barokním divadlem",
    "lead": "Bazilika svatého Petra dominuje stejnojmennému náměstí a patří k nejvýraznějším stavbám Vatikánu. Uvnitř se pod monumentální kupolí propojují Michelangelova Pieta, Berniniho baldachýn a staletí umělecké i duchovní historie.",
    "support": "Najděte baziliku svatého Petra na mapě Europe Exploreru a prozkoumejte srdce Vatikánu i okolí stejnojmenného náměstí.",
    "cta": "Zobrazit baziliku na mapě",
    "storyTitle": "Stavba vyrůstající nad tradicí apoštolova hrobu",
    "story": "Podle křesťanské tradice je bazilika svatého Petra spojena s místem pohřbu apoštola Petra. První velký chrám zde nechal vybudovat císař Konstantin ve 4. století. Jeho nástupkyně, dnešní bazilika, vznikala od roku 1506 a její stavba se protáhla na více než jedno století. Na projektu se vystřídali významní architekti, mezi nimi Bramante, Michelangelo, Carlo Maderno a Gian Lorenzo Bernini. Michelangelo navrhl podobu kupole, která se stala jedním ze symbolů římského panoramatu. Maderno prodloužil chrámovou loď a vytvořil průčelí obrácené k náměstí. Uvnitř přitahuje pozornost Berniniho monumentální bronzový baldachýn nad hlavním oltářem i Michelangelova Pieta, kterou vytvořil ještě jako mladý sochař. Bernini později navrhl také kolonádu náměstí, jež objímá prostor před bazilikou. Celek tak spojuje několik generací umělců do jedinečné architektonické kompozice.",
    "factLabel": "Věděli jste?",
    "fact": "Michelangelo začal pracovat na Pietě roku 1498, když mu bylo přibližně 23 let.",
    "visitTitle": "Naplánujte si návštěvu",
    "visitText": "Bazilika se od 1. června 2026 otevírá každý den v 7:00 a zavírá ve 20:00; poslední vstup je podle oficiálního oznámení povolen do 19:15 s ohledem na návštěvnický provoz a bezpečnostní kontroly. Rezervace návštěvy, prohlídky kupole i komentované prohlídky nabízí oficiální web baziliky. Počítejte s bezpečnostní kontrolou a pravidly vhodného oděvu; během bohoslužeb nebo zvláštních událostí se režim může změnit. Před cestou ověřte aktuální informace.",
    "officialLabel": "Oficiální web a informace k návštěvě",
    "ticketLabel": "Oficiální rezervace návštěvy",
    "imageAlt": "Průčelí baziliky svatého Petra s kupolí ve Vatikánu",
    "back": "Zpět na průvodce Římem",
    "photo": "Foto"
  },
  "de": {
    "locale": "de_VA",
    "name": "Petersdom",
    "title": "Petersdom im Vatikan – Michelangelos Pietà und die Kuppel | Europe Explorer",
    "description": "Entdecken Sie den Petersdom im Vatikan: Michelangelos Pietà, Berninis Baldachin, die monumentale Kuppel und Besucherinformationen.",
    "kicker": "Renaissance trifft barocke Inszenierung",
    "lead": "Der Petersdom prägt den gleichnamigen Platz und gehört zu den eindrucksvollsten Bauwerken des Vatikans. Unter der gewaltigen Kuppel begegnen Besucher Michelangelos Pietà, Berninis Baldachin und Jahrhunderten geistlicher und künstlerischer Geschichte.",
    "support": "Finden Sie den Petersdom auf der Europe-Explorer-Karte und erkunden Sie das Herz des Vatikans rund um den Petersplatz.",
    "cta": "Petersdom auf der Karte ansehen",
    "storyTitle": "Ein Bauwerk über dem überlieferten Grab des Apostels",
    "story": "Nach christlicher Überlieferung steht der Petersdom an der Begräbnisstätte des Apostels Petrus. Kaiser Konstantin ließ hier im 4. Jahrhundert eine erste große Kirche errichten. Der heutige Bau entstand ab 1506; seine Fertigstellung zog sich über mehr als ein Jahrhundert hin. Bedeutende Architekten prägten das Projekt, darunter Bramante, Michelangelo, Carlo Maderno und Gian Lorenzo Bernini. Michelangelo entwarf die Kuppel, die bis heute die Silhouette Roms mitbestimmt. Maderno verlängerte das Langhaus und gestaltete die Fassade zum Platz. Im Inneren ziehen Berninis monumentaler bronzener Baldachin über dem Hauptaltar und Michelangelos Pietà die Blicke auf sich, die der Künstler noch als junger Mann schuf. Bernini entwarf später auch die Kolonnaden, die den Petersplatz umfassen. So verbindet der Komplex mehrere Generationen von Künstlern zu einem außergewöhnlichen architektonischen Ganzen. Der Petersdom ist zugleich ein lebendiger Ort des Gottesdienstes und ein bedeutendes Zeugnis europäischer Kunstgeschichte.",
    "factLabel": "Schon gewusst?",
    "fact": "Michelangelo begann die Pietà 1498, als er ungefähr 23 Jahre alt war.",
    "visitTitle": "Besuch planen",
    "visitText": "Seit dem 1. Juni 2026 ist der Petersdom täglich von 7:00 bis 20:00 Uhr geöffnet. Der letzte Einlass ist laut offizieller Mitteilung bis 19:15 Uhr möglich, abhängig vom Besucheraufkommen und den Sicherheitskontrollen. Reservierungen, Kuppelbesuche und Führungen bietet die offizielle Website an. Planen Sie Zeit für die Sicherheitskontrolle ein und beachten Sie die Kleidungsvorschriften. Während Gottesdiensten oder besonderer Veranstaltungen kann der Zugang abweichen. Prüfen Sie vor der Anreise die aktuellen Hinweise.",
    "officialLabel": "Offizielle Website und Besucherinformationen",
    "ticketLabel": "Offizielle Besuchsreservierung",
    "imageAlt": "Fassade des Petersdoms mit seiner Kuppel in der Vatikanstadt",
    "back": "Zurück zum Rom-Stadtführer",
    "photo": "Foto"
  },
  "en": {
    "locale": "en_VA",
    "name": "St Peter’s Basilica",
    "title": "St Peter’s Basilica in the Vatican – Michelangelo’s Pietà and the Dome | Europe Explorer",
    "description": "Discover St Peter’s Basilica in the Vatican: Michelangelo’s Pietà, Bernini’s Baldachin, the monumental dome and official visitor information.",
    "kicker": "Renaissance architecture meets Baroque spectacle",
    "lead": "St Peter’s Basilica presides over its famous square and is one of the Vatican’s defining landmarks. Beneath the monumental dome, Michelangelo’s Pietà and Bernini’s Baldachin bring together centuries of artistic, architectural and spiritual history.",
    "support": "Find St Peter’s Basilica on the Europe Explorer map and explore the heart of Vatican City around St Peter’s Square.",
    "cta": "View the basilica on the map",
    "storyTitle": "A great church built above the apostle’s traditional tomb",
    "story": "Christian tradition places the burial site of the apostle Peter beneath St Peter’s Basilica. Emperor Constantine commissioned the first major church here in the 4th century. The present basilica began to take shape in 1506, and its construction continued for more than a century. Several leading architects contributed, including Bramante, Michelangelo, Carlo Maderno and Gian Lorenzo Bernini. Michelangelo designed the dome that remains a defining feature of Rome’s skyline. Maderno extended the nave and created the façade facing the square. Inside, visitors encounter Bernini’s monumental bronze Baldachin above the papal altar and Michelangelo’s Pietà, sculpted when he was still a young artist. Bernini later designed the sweeping colonnades that embrace the square outside. The result brings together several generations of artists in one remarkable architectural composition. The basilica remains both an active place of worship and a major expression of European artistic history, not simply a monument to admire from a distance.",
    "factLabel": "Did you know?",
    "fact": "Michelangelo began carving the Pietà in 1498, when he was about 23 years old.",
    "visitTitle": "Plan your visit",
    "visitText": "Since 1 June 2026, the basilica has been open daily from 7:00 am to 8:00 pm. The official notice gives 7:15 pm as the latest permitted entry, subject to visitor flow and security checks. The official website provides reservations for visits, dome access and guided tours. Allow time for security screening and follow the dress code. Access arrangements may change during liturgical celebrations or special events, so check the official information before travelling.",
    "officialLabel": "Official website and visitor information",
    "ticketLabel": "Official visit reservations",
    "imageAlt": "The façade and dome of St Peter’s Basilica in Vatican City",
    "back": "Back to the Rome city guide",
    "photo": "Photo"
  },
  "es": {
    "locale": "es_VA",
    "name": "Basílica de San Pedro",
    "title": "Basílica de San Pedro en el Vaticano – la Piedad y la cúpula | Europe Explorer",
    "description": "Descubre la basílica de San Pedro en el Vaticano: la Piedad de Miguel Ángel, el baldaquino de Bernini, su gran cúpula e información para la visita.",
    "kicker": "La arquitectura renacentista se encuentra con el espectáculo barroco",
    "lead": "La basílica de San Pedro domina la plaza homónima y es uno de los grandes símbolos del Vaticano. Bajo su monumental cúpula, la Piedad de Miguel Ángel y el baldaquino de Bernini reúnen siglos de historia artística, arquitectónica y espiritual.",
    "support": "Localiza la basílica de San Pedro en el mapa de Europe Explorer y explora el corazón de la Ciudad del Vaticano y su plaza.",
    "cta": "Ver la basílica en el mapa",
    "storyTitle": "Un templo levantado sobre la tumba tradicional del apóstol",
    "story": "Según la tradición cristiana, la basílica de San Pedro se alza sobre el lugar donde fue enterrado el apóstol Pedro. En el siglo IV, el emperador Constantino mandó construir aquí una primera gran iglesia. La basílica actual comenzó en 1506 y su construcción se prolongó durante más de un siglo. En el proyecto participaron arquitectos destacados como Bramante, Miguel Ángel, Carlo Maderno y Gian Lorenzo Bernini. Miguel Ángel diseñó la cúpula que sigue definiendo el perfil de Roma. Maderno amplió la nave y proyectó la fachada orientada hacia la plaza. En el interior destacan el monumental baldaquino de bronce de Bernini sobre el altar mayor y la Piedad de Miguel Ángel, esculpida cuando aún era muy joven. Bernini diseñó también la gran columnata que abraza la plaza. El conjunto reúne así varias generaciones de artistas en una composición arquitectónica excepcional. La basílica continúa siendo un lugar de culto activo y un testimonio esencial de la historia del arte europeo.",
    "factLabel": "¿Sabías que…?",
    "fact": "Miguel Ángel comenzó la Piedad en 1498, cuando tenía unos 23 años.",
    "visitTitle": "Prepara tu visita",
    "visitText": "Desde el 1 de junio de 2026, la basílica abre todos los días de 7:00 a 20:00. El último acceso se permite hasta las 19:15, según la afluencia y los controles de seguridad. La web oficial ofrece reservas para visitar la basílica, subir a la cúpula y realizar visitas guiadas. Reserva tiempo para los controles y respeta las normas de vestimenta. El acceso puede variar durante celebraciones litúrgicas y actos especiales; consulta la información oficial antes de viajar.",
    "officialLabel": "Web oficial e información para visitantes",
    "ticketLabel": "Reservas oficiales de visita",
    "imageAlt": "Fachada y cúpula de la basílica de San Pedro en la Ciudad del Vaticano",
    "back": "Volver a la guía de Roma",
    "photo": "Foto"
  },
  "fr": {
    "locale": "fr_VA",
    "name": "Basilique Saint-Pierre",
    "title": "Basilique Saint-Pierre au Vatican – Pietà de Michel-Ange et coupole | Europe Explorer",
    "description": "Découvrez la basilique Saint-Pierre au Vatican : la Pietà de Michel-Ange, le baldaquin du Bernin, la grande coupole et les informations de visite.",
    "kicker": "L’architecture de la Renaissance rencontre le théâtre baroque",
    "lead": "La basilique Saint-Pierre domine la place qui porte son nom et compte parmi les monuments majeurs du Vatican. Sous sa coupole monumentale, la Pietà de Michel-Ange et le baldaquin du Bernin réunissent des siècles d’histoire artistique, architecturale et spirituelle.",
    "support": "Repérez la basilique Saint-Pierre sur la carte Europe Explorer et découvrez le cœur de la Cité du Vatican autour de sa place.",
    "cta": "Voir la basilique sur la carte",
    "storyTitle": "Un édifice élevé au-dessus du tombeau traditionnel de l’apôtre",
    "story": "Selon la tradition chrétienne, la basilique Saint-Pierre se trouve au-dessus du lieu où aurait été enterré l’apôtre Pierre. Au IVe siècle, l’empereur Constantin fit construire ici une première grande église. La basilique actuelle fut entreprise en 1506 et son chantier se poursuivit pendant plus d’un siècle. Plusieurs grands architectes y travaillèrent, parmi lesquels Bramante, Michel-Ange, Carlo Maderno et Gian Lorenzo Bernini. Michel-Ange conçut la coupole qui marque encore le paysage de Rome. Maderno allongea la nef et dessina la façade tournée vers la place. À l’intérieur, le monumental baldaquin de bronze du Bernin surmonte le maître-autel, tandis que la Pietà de Michel-Ange témoigne du talent précoce du sculpteur. Bernini conçut ensuite les grandes colonnades qui embrassent la place. L’ensemble réunit ainsi plusieurs générations d’artistes dans une composition architecturale remarquable. La basilique demeure à la fois un lieu de culte vivant et un témoignage majeur de l’histoire artistique européenne.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Michel-Ange commença la Pietà en 1498, à l’âge d’environ 23 ans.",
    "visitTitle": "Préparer votre visite",
    "visitText": "Depuis le 1er juin 2026, la basilique est ouverte tous les jours de 7 h à 20 h. Selon l’annonce officielle, la dernière entrée est autorisée jusqu’à 19 h 15, sous réserve de l’affluence et des contrôles de sécurité. Le site officiel permet de réserver une visite, l’accès à la coupole et des visites guidées. Prévoyez du temps pour les contrôles et respectez les règles vestimentaires. L’accès peut être modifié lors des célébrations liturgiques ou d’événements particuliers ; vérifiez les informations officielles avant votre départ.",
    "officialLabel": "Site officiel et informations aux visiteurs",
    "ticketLabel": "Réservations officielles",
    "imageAlt": "Façade et coupole de la basilique Saint-Pierre dans la Cité du Vatican",
    "back": "Retour au guide de Rome",
    "photo": "Photo"
  },
  "it": {
    "locale": "it_VA",
    "name": "Basilica di San Pietro",
    "title": "Basilica di San Pietro in Vaticano – Pietà di Michelangelo e cupola | Europe Explorer",
    "description": "Scopri la Basilica di San Pietro in Vaticano: la Pietà di Michelangelo, il baldacchino del Bernini, la cupola monumentale e le informazioni per la visita.",
    "kicker": "L’architettura rinascimentale incontra la scenografia barocca",
    "lead": "La Basilica di San Pietro domina l’omonima piazza ed è uno dei simboli più riconoscibili del Vaticano. Sotto la cupola monumentale, la Pietà di Michelangelo e il baldacchino del Bernini raccontano secoli di storia artistica, architettonica e spirituale.",
    "support": "Trova la Basilica di San Pietro sulla mappa di Europe Explorer ed esplora il cuore della Città del Vaticano intorno alla piazza.",
    "cta": "Vedi la basilica sulla mappa",
    "storyTitle": "Una grande chiesa costruita sopra la tomba tradizionale dell’apostolo",
    "story": "Secondo la tradizione cristiana, la Basilica di San Pietro sorge sul luogo della sepoltura dell’apostolo Pietro. Nel IV secolo l’imperatore Costantino fece costruire qui una prima grande chiesa. L’edificio attuale prese forma dal 1506 e il cantiere proseguì per oltre un secolo. Al progetto lavorarono architetti di primo piano, tra cui Bramante, Michelangelo, Carlo Maderno e Gian Lorenzo Bernini. Michelangelo disegnò la cupola che ancora caratterizza il profilo di Roma. Maderno allungò la navata e realizzò la facciata rivolta verso la piazza. All’interno spiccano il monumentale baldacchino bronzeo del Bernini sopra l’altare maggiore e la Pietà di Michelangelo, scolpita quando l’artista era ancora giovane. Bernini progettò poi anche il colonnato che abbraccia la piazza. Il complesso riunisce così diverse generazioni di artisti in una composizione architettonica straordinaria. La basilica resta un luogo di culto vivo e una testimonianza fondamentale della storia artistica europea.",
    "factLabel": "Lo sapevi?",
    "fact": "Michelangelo iniziò a scolpire la Pietà nel 1498, quando aveva circa 23 anni.",
    "visitTitle": "Organizza la visita",
    "visitText": "Dal 1º giugno 2026 la basilica è aperta ogni giorno dalle 7:00 alle 20:00. L’ultimo ingresso è consentito fino alle 19:15, secondo l’avviso ufficiale e in base all’affluenza e ai controlli di sicurezza. Il sito ufficiale permette di prenotare la visita, l’accesso alla cupola e visite guidate. Considera il tempo necessario per i controlli e rispetta le norme sull’abbigliamento. L’accesso può cambiare durante le celebrazioni liturgiche o gli eventi speciali: verifica le informazioni ufficiali prima della partenza.",
    "officialLabel": "Sito ufficiale e informazioni per i visitatori",
    "ticketLabel": "Prenotazioni ufficiali",
    "imageAlt": "Facciata e cupola della Basilica di San Pietro nella Città del Vaticano",
    "back": "Torna alla guida di Roma",
    "photo": "Foto"
  },
  "nl": {
    "locale": "nl_VA",
    "name": "Sint-Pietersbasiliek",
    "title": "Sint-Pietersbasiliek in Vaticaanstad – Michelangelo’s Pietà en koepel | Europe Explorer",
    "description": "Ontdek de Sint-Pietersbasiliek in Vaticaanstad: Michelangelo’s Pietà, Bernini’s baldakijn, de monumentale koepel en officiële bezoekersinformatie.",
    "kicker": "Renaissancearchitectuur ontmoet barokke grandeur",
    "lead": "De Sint-Pietersbasiliek beheerst het gelijknamige plein en is een van de bekendste monumenten van het Vaticaan. Onder de monumentale koepel brengen Michelangelo’s Pietà en Bernini’s baldakijn eeuwen aan kunst, architectuur en geloof samen.",
    "support": "Vind de Sint-Pietersbasiliek op de kaart van Europe Explorer en ontdek het hart van Vaticaanstad rond het Sint-Pietersplein.",
    "cta": "Bekijk de basiliek op de kaart",
    "storyTitle": "Een basiliek boven het traditionele graf van de apostel",
    "story": "Volgens de christelijke traditie staat de Sint-Pietersbasiliek boven de begraafplaats van de apostel Petrus. Keizer Constantijn liet hier in de vierde eeuw de eerste grote kerk bouwen. De huidige basiliek kwam vanaf 1506 tot stand; de bouw duurde meer dan een eeuw. Verschillende vooraanstaande architecten werkten eraan, onder wie Bramante, Michelangelo, Carlo Maderno en Gian Lorenzo Bernini. Michelangelo ontwierp de koepel die nog altijd de skyline van Rome bepaalt. Maderno verlengde het middenschip en ontwierp de gevel aan het plein. Binnen trekken Bernini’s monumentale bronzen baldakijn boven het hoofdaltaar en Michelangelo’s Pietà de aandacht; hij maakte dit beeld toen hij nog jong was. Bernini ontwierp later ook de colonnades die het plein omarmen. Zo bracht het complex verschillende generaties kunstenaars samen in één bijzondere architectonische compositie. De basiliek is nog altijd een actieve gebedsplaats en tegelijk een belangrijk getuigenis van de Europese kunstgeschiedenis.",
    "factLabel": "Wist je dat?",
    "fact": "Michelangelo begon in 1498 aan de Pietà, toen hij ongeveer 23 jaar oud was.",
    "visitTitle": "Plan je bezoek",
    "visitText": "Sinds 1 juni 2026 is de basiliek dagelijks geopend van 7.00 tot 20.00 uur. Volgens de officiële aankondiging is de laatste toegang mogelijk tot 19.15 uur, afhankelijk van de bezoekersstroom en veiligheidscontroles. Via de officiële website kun je een bezoek, toegang tot de koepel en rondleidingen reserveren. Houd rekening met de veiligheidscontrole en de kledingvoorschriften. Tijdens vieringen en bijzondere evenementen kan de toegang wijzigen; controleer daarom vooraf de officiële informatie.",
    "officialLabel": "Officiële website en bezoekersinformatie",
    "ticketLabel": "Officiële bezoekreserveringen",
    "imageAlt": "Gevel en koepel van de Sint-Pietersbasiliek in Vaticaanstad",
    "back": "Terug naar de stadsgids van Rome",
    "photo": "Foto"
  }
};

function escapeHtml(value){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));}
function mapUrl(lang){const params=new URLSearchParams({view:'map',country:'VA',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+params.toString();}
export async function onRequestGet({params}){
 const lang=String(params?.lang||'').toLowerCase();
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG;
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('');
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('');
 const jsonLd=[{'@context':'https://schema.org','@type':'TouristAttraction',name:t.name,alternateName:['St Peter’s Basilica','Musei Vaticani','Museos Vaticanos','Musées du Vatican','Vatikanische Museen','Vaticaanse Musea'],description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:41.902236,longitude:12.456911},containedInPlace:{'@type':'City',name:'Rome'},address:{'@type':'PostalAddress',streetAddress:'Piazza San Pietro',postalCode:'00165',addressLocality:'Rome',addressCountry:'VA'}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/italy'},{'@type':'ListItem',position:2,name:lang==='cs'?'Řím':lang==='de'?'Rom':lang==='es'||lang==='it'?'Roma':'Rome',item:SITE+'/'+lang+'/places/italy/rome'},{'@type':'ListItem',position:3,name:t.name,item:canonical}]}];
 const html=['<!doctype html>','<html lang="'+lang+'"><head>','<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">','<title>'+escapeHtml(t.title)+'</title><meta name="description" content="'+escapeHtml(t.description)+'">','<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,'<meta name="robots" content="index,follow,max-image-preview:large">','<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+escapeHtml(t.title)+'"><meta property="og:description" content="'+escapeHtml(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+escapeHtml(t.imageAlt)+'"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+escapeHtml(t.title)+'"><meta name="twitter:description" content="'+escapeHtml(t.description)+'"><meta name="twitter:image" content="'+PHOTO.src+'">','<script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script>','<style>','@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:30px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;gap:9px;align-items:center;flex-wrap:wrap;color:#8093a1;font:11px DM Mono,monospace;margin:0 0 28px}.crumb a{color:#c3d0d8;text-decoration:none}.hero-grid{display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr);align-items:center;gap:clamp(28px,5vw,72px);max-width:1440px;margin:auto}.copy{max-width:720px}.kicker{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;color:#f2a65a;margin:0 0 18px}.hero h1{font:700 clamp(42px,5.6vw,76px)/1.04 Manrope,sans-serif;letter-spacing:-2.5px;color:#f4f1e9;margin:0 0 22px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.7;margin:0}.map-support{max-width:650px;color:#9fb0bb;font-size:14px;line-height:1.7;margin:17px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:245px;min-height:54px}.photo-wrap{margin:0;min-width:0}.hero-photo{display:block;width:100%;height:auto;max-height:none;object-fit:contain;border-radius:4px}.photo-credit{margin-top:10px;color:#8fa1ad;font-size:11px;line-height:1.6}.photo-credit a{color:#c5d2d9}.story{padding:58px clamp(24px,12vw,190px) 48px;background:#101c2b}.story article{max-width:900px;margin:auto}.story h2,.visit h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 20px}.story p{font-size:16px;line-height:1.9;color:#c1ccd3;margin:0}.fact{margin-top:25px;padding:19px 22px;border-left:3px solid #f2a65a;background:#172b3d;color:#d4dde2;line-height:1.7}.fact strong{color:#f2a65a}.visit{padding:38px clamp(24px,12vw,190px) 62px;background:#142437;border-top:1px solid #293b4c}.visit-inner{max-width:900px;margin:auto}.visit p{max-width:800px;color:#b8c5cd;font-size:15px;line-height:1.8}.visit-links{display:flex;flex-wrap:wrap;gap:12px;margin-top:22px}.visit-links a{display:inline-flex;align-items:center;min-height:48px;padding:12px 16px;border:1px solid #53697a;border-radius:4px;color:#f1c08d;text-decoration:none;font:600 13px Manrope,sans-serif}.foot{padding:24px clamp(24px,8vw,130px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:16px;color:#8495a1;font:10px DM Mono,monospace;letter-spacing:1px}.foot a{color:#f2a65a;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding:27px 22px 36px}.hero h1{font-size:clamp(40px,10vw,62px);letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.map-support{font-size:13px}.hero-action{margin-top:18px}.cta{width:100%}.topbar{align-items:flex-start;flex-direction:column;padding:12px 18px}.languages{justify-content:flex-start}.story{padding:38px 23px}.story p{font-size:15px;line-height:1.8}.visit{padding:32px 23px 42px}.visit-links{flex-direction:column}.visit-links a{justify-content:center}.foot{flex-direction:column}}','</style></head><body><div class="shell">','<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header>','<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/italy">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+'/places/italy/rome">'+(lang==='cs'?'Řím':lang==='de'?'Rom':lang==='es'||lang==='it'?'Roma':'Rome')+'</a><span aria-hidden="true">›</span><span aria-current="page">'+escapeHtml(t.name)+'</span></nav><div class="hero-grid"><div class="copy"><p class="kicker">'+escapeHtml(t.kicker)+'</p><h1>'+escapeHtml(t.name)+'</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang).replace(/&/g,'&amp;')+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div></div><figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="851" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">'+escapeHtml(t.photo)+': '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section>','<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(t.story)+'</p><div class="fact"><strong>'+escapeHtml(t.factLabel)+'</strong> '+escapeHtml(t.fact)+'</div></article></section>','<section class="visit" aria-labelledby="visit-title"><div class="visit-inner"><h2 id="visit-title">'+escapeHtml(t.visitTitle)+'</h2><p>'+escapeHtml(t.visitText)+'</p><div class="visit-links"><a href="'+OFFICIAL+'" target="_blank" rel="noopener noreferrer">'+escapeHtml(t.officialLabel)+' ↗</a><a href="'+TICKETS+'" target="_blank" rel="noopener noreferrer">'+escapeHtml(t.ticketLabel)+' ↗</a></div></div></section></main>','<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/italy/rome">'+escapeHtml(t.back)+' ↗</a></footer></div></body></html>'].join('\n');
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}});
}
