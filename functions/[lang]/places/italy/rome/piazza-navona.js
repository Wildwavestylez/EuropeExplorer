const SITE='https://europe-explorer.org';
const SLUG='/places/italy/rome/piazza-navona';
const CENTER={lat:'41.899004',lon:'12.473061',zoom:'17'};
const SUPPORTED=['cs','de','en','es','fr','it','nl'];
const COUNTRY={cs:'Itálie',de:'Italien',en:'Italy',es:'Italia',fr:'Italie',it:'Italia',nl:'Italië'};
const PHOTO={src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Piazza_Navona_Panorama.jpg/1280px-Piazza_Navona_Panorama.jpg",filePage:"https://commons.wikimedia.org/wiki/File:Piazza_Navona_Panorama.jpg",author:'Nils Holle',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'};
const OFFICIAL='https://www.turismoroma.it/en/places/navona-square';
const TICKETS=OFFICIAL;
const LANGS={
  "cs": {
    "locale": "cs_IT",
    "name": "Piazza Navona",
    "title": "Piazza Navona v Římě – barokní náměstí na antickém stadionu | Europe Explorer",
    "description": "Objevte Piazza Navona, římské barokní náměstí vystavěné na půdorysu stadionu císaře Domitiana. Berniniho fontána, Borrominiho kostel, historie a mapa.",
    "kicker": "Barokní divadlo vystavěné na stopách antického stadionu",
    "lead": "Piazza Navona si zachovala protáhlý oválný tvar někdejšího stadionu císaře Domitiana. Dnes ji rámují barokní paláce, kostel Sant’Agnese in Agone a tři fontány, z nichž nejznámější je Berniniho Fontána čtyř řek.",
    "support": "Prohlédněte si Piazza Navona na mapě Europe Exploreru a objevte historické centrum Říma v jejím okolí.",
    "cta": "Prozkoumat Piazza Navona na mapě",
    "storyTitle": "Od arény císaře Domitiana k barokní scéně",
    "story": "Piazza Navona si zachovala v obrysu stadionu, který nechal císař Domitianus vybudovat pro atletické soutěže a slavnostní hry. Otevřen byl roku 86 n. l. a jeho tribuny pojaly tisíce diváků. Když antická aréna ztratila svou původní funkci, její dlouhý oválný půdorys nezmizel: postupně jej vyplnily domy a paláce, zatímco uprostřed zůstal veřejný prostor. V 17. století proměnil papež Inocenc X. náměstí v reprezentativní scénu rodu Pamphilj. Gian Lorenzo Bernini vytvořil Fontánu čtyř řek, jejíž postavy představují Nil, Gangu, Dunaj a Río de la Plata. Proti ní se zvedá kostel Sant’Agnese in Agone, jehož podobu zásadně ovlivnil Francesco Borromini. Na koncích náměstí stojí také Fontana del Moro a Fontana del Nettuno.",
    "factLabel": "Věděli jste?",
    "fact": "Půdorys náměstí stále kopíruje Domitianův stadion, otevřený roku 86 n. l. Zbytky arény leží přibližně pět až šest metrů pod dnešní úrovní ulic.",
    "visitTitle": "Naplánujte si návštěvu",
    "visitText": "Piazza Navona je veřejné náměstí v historickém centru Říma a lze ji objevovat při běžné procházce městem. Venkovní prostor nemá běžnou vstupenku ani jednotnou otevírací dobu. Kostel Sant’Agnese in Agone a případné výstavy či podzemní archeologické prostory mohou mít vlastní návštěvní režim. Pokud chcete navštívit i tyto interiéry, ověřte si aktuální podmínky přímo u provozovatele. Náměstí je živé po celý den; pro klidnější fotografování bývá příjemné přijít ráno.",
    "officialLabel": "Oficiální turistické informace – Roma",
    "imageAlt": "Pohled na Piazza Navona, Fontánu čtyř řek a kostel Sant’Agnese in Agone",
    "back": "Zpět na průvodce Římem",
    "photo": "Foto"
  },
  "de": {
    "locale": "de_IT",
    "name": "Piazza Navona",
    "title": "Piazza Navona in Rom – Barock auf antikem Stadion | Europe Explorer",
    "description": "Entdecken Sie die Piazza Navona, Roms Barockplatz auf dem Grundriss des Domitian-Stadions. Berninis Brunnen, Borrominis Kirche, Geschichte und Karte.",
    "kicker": "Barocke Bühne auf den Spuren eines antiken Stadions",
    "lead": "Die Piazza Navona hat die lang gestreckte ovale Form des einstigen Stadions von Kaiser Domitian bewahrt. Heute rahmen barocke Paläste, die Kirche Sant’Agnese in Agone und drei Brunnen den Platz; am bekanntesten ist Berninis Vierströmebrunnen.",
    "support": "Entdecken Sie die Piazza Navona auf der Europe-Explorer-Karte und erkunden Sie die historische Umgebung Roms.",
    "cta": "Piazza Navona auf der Karte entdecken",
    "storyTitle": "Von Domitians Arena zur barocken Bühne",
    "story": "Die Piazza Navona bewahrt den Grundriss eines Stadions, das Kaiser Domitian für athletische Wettkämpfe und öffentliche Spiele errichten ließ. Es wurde 86 n. Chr. eröffnet und bot Tausenden Zuschauern Platz. Als die antike Arena ihre ursprüngliche Funktion verlor, blieb ihre lang gestreckte ovale Form erhalten: Häuser und Paläste entstanden entlang der früheren Tribünen, während in der Mitte ein öffentlicher Platz bestehen blieb. Im 17. Jahrhundert machte Papst Innozenz X. den Ort zur repräsentativen Bühne der Familie Pamphilj. Gian Lorenzo Bernini schuf den Vierströmebrunnen mit Allegorien von Nil, Ganges, Donau und Río de la Plata. Gegenüber erhebt sich Sant’Agnese in Agone, deren barocke Gestalt Francesco Borromini entscheidend prägte.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Grundriss des Platzes folgt noch immer dem Stadion Domitians, das 86 n. Chr. eröffnet wurde. Reste der Arena liegen etwa fünf bis sechs Meter unter dem heutigen Straßenniveau.",
    "visitTitle": "Besuch planen",
    "visitText": "Die Piazza Navona ist ein öffentlicher Platz im historischen Zentrum Roms und lässt sich bei einem normalen Stadtspaziergang besuchen. Für den Außenbereich gibt es keine reguläre Eintrittskarte und keine einheitlichen Öffnungszeiten. Die Kirche Sant’Agnese in Agone sowie mögliche Ausstellungen oder archäologische Untergeschosse können eigene Besuchsregeln haben. Wenn Sie auch diese Innenräume besichtigen möchten, prüfen Sie die aktuellen Bedingungen direkt beim jeweiligen Betreiber. Der Platz ist den ganzen Tag belebt; für ruhigere Fotos lohnt sich häufig ein Besuch am Morgen.",
    "officialLabel": "Offizielle Tourismusinformationen – Roma",
    "imageAlt": "Blick auf die Piazza Navona, den Vierströmebrunnen und Sant’Agnese in Agone",
    "back": "Zurück zum Rom-Stadtführer",
    "photo": "Foto"
  },
  "en": {
    "locale": "en_IT",
    "name": "Piazza Navona",
    "title": "Piazza Navona in Rome – Baroque square on an ancient stadium | Europe Explorer",
    "description": "Explore Piazza Navona, Rome’s Baroque square built on the footprint of Domitian’s Stadium. Discover Bernini’s fountain, Borromini’s church, history and map.",
    "kicker": "A Baroque stage built on the footprint of an ancient stadium",
    "lead": "Piazza Navona retains the long oval outline of the stadium commissioned by Emperor Domitian. Today the square is framed by Baroque palaces, the church of Sant’Agnese in Agone and three fountains, the best known being Bernini’s Fountain of the Four Rivers.",
    "support": "Explore Piazza Navona on the Europe Explorer map and discover the historic streets around it.",
    "cta": "Explore Piazza Navona on the map",
    "storyTitle": "From Domitian’s arena to a Baroque stage",
    "story": "Piazza Navona still follows the outline of a stadium commissioned by Emperor Domitian for athletic contests and public games. It opened in 86 CE and once accommodated thousands of spectators. When the ancient arena ceased to serve its original purpose, its long oval footprint survived: houses and palaces gradually rose along the former seating, while the central space remained open. In the seventeenth century, Pope Innocent X transformed the piazza into a grand stage for the Pamphilj family. Gian Lorenzo Bernini designed the Fountain of the Four Rivers, whose figures represent the Nile, Ganges, Danube and Río de la Plata. Opposite stands Sant’Agnese in Agone, whose Baroque appearance was shaped by Francesco Borromini.",
    "factLabel": "Did you know?",
    "fact": "The square still follows the plan of Domitian’s Stadium, inaugurated in 86 CE. Remains of the ancient arena lie about five to six metres below today’s street level.",
    "visitTitle": "Plan your visit",
    "visitText": "Piazza Navona is a public square in Rome’s historic centre and can be visited as part of an ordinary walk through the city. The open square has no regular admission ticket or single set of opening hours. Sant’Agnese in Agone church, exhibitions and any underground archaeological spaces may have their own visiting arrangements. If you plan to enter these interiors, check current conditions directly with the relevant operator. The square is lively throughout the day; early morning is often a pleasant time for quieter photographs.",
    "officialLabel": "Official visitor information – Roma",
    "imageAlt": "View of Piazza Navona, the Fountain of the Four Rivers and Sant’Agnese in Agone",
    "back": "Back to the Rome city guide",
    "photo": "Photo"
  },
  "es": {
    "locale": "es_IT",
    "name": "Piazza Navona",
    "title": "Piazza Navona en Roma – una plaza barroca sobre un estadio antiguo | Europe Explorer",
    "description": "Descubre Piazza Navona, la plaza barroca de Roma construida sobre el antiguo estadio de Domiciano. Historia, fuentes, arquitectura y mapa.",
    "kicker": "Un escenario barroco sobre la huella de un estadio antiguo",
    "lead": "Piazza Navona conserva la alargada forma ovalada del estadio que mandó construir el emperador Domiciano. Hoy la rodean palacios barrocos, la iglesia de Sant’Agnese in Agone y tres fuentes; la más conocida es la Fuente de los Cuatro Ríos de Bernini.",
    "support": "Explora Piazza Navona en el mapa de Europe Explorer y descubre las calles históricas que la rodean.",
    "cta": "Explorar Piazza Navona en el mapa",
    "storyTitle": "De la arena de Domiciano al escenario barroco",
    "story": "Piazza Navona conserva el contorno del estadio que el emperador Domiciano mandó construir para competiciones atléticas y juegos públicos. Se inauguró en el año 86 d. C. y sus gradas podían acoger a miles de espectadores. Cuando la antigua arena perdió su función, sobrevivió su alargada planta ovalada: poco a poco surgieron casas y palacios sobre las antiguas gradas, mientras el espacio central permaneció abierto. En el siglo XVII, el papa Inocencio X convirtió la plaza en un gran escenario para la familia Pamphili. Gian Lorenzo Bernini diseñó la Fuente de los Cuatro Ríos, cuyas figuras representan el Nilo, el Ganges, el Danubio y el Río de la Plata. Enfrente se alza Sant’Agnese in Agone, cuya forma barroca fue marcada por Francesco Borromini.",
    "factLabel": "¿Sabías que…?",
    "fact": "La plaza sigue el trazado del estadio de Domiciano, inaugurado en el año 86 d. C. Los restos de la antigua arena se encuentran unos cinco o seis metros bajo el nivel actual de la calle.",
    "visitTitle": "Prepara tu visita",
    "visitText": "Piazza Navona es una plaza pública del centro histórico de Roma y se puede visitar durante un paseo normal por la ciudad. El espacio exterior no tiene una entrada habitual ni un horario único. La iglesia de Sant’Agnese in Agone, las exposiciones y los posibles espacios arqueológicos subterráneos pueden tener condiciones de visita propias. Si deseas acceder a esos interiores, consulta las normas vigentes directamente con cada responsable. La plaza tiene actividad durante todo el día; las primeras horas de la mañana suelen ser agradables para hacer fotografías con menos gente.",
    "officialLabel": "Información turística oficial – Roma",
    "imageAlt": "Vista de Piazza Navona, la Fuente de los Cuatro Ríos y Sant’Agnese in Agone",
    "back": "Volver a la guía de Roma",
    "photo": "Foto"
  },
  "fr": {
    "locale": "fr_IT",
    "name": "Piazza Navona",
    "title": "Piazza Navona à Rome – une place baroque sur un stade antique | Europe Explorer",
    "description": "Découvrez la Piazza Navona, place baroque de Rome aménagée sur l’ancien stade de Domitien. Fontaine du Bernin, église de Borromini, histoire et carte.",
    "kicker": "Une scène baroque sur les traces d’un stade antique",
    "lead": "La Piazza Navona a conservé la longue forme ovale du stade commandé par l’empereur Domitien. Aujourd’hui, des palais baroques, l’église Sant’Agnese in Agone et trois fontaines encadrent la place, dont la célèbre Fontaine des Quatre-Fleuves du Bernin.",
    "support": "Explorez la Piazza Navona sur la carte Europe Explorer et découvrez les rues historiques qui l’entourent.",
    "cta": "Explorer la Piazza Navona sur la carte",
    "storyTitle": "De l’arène de Domitien à la scène baroque",
    "story": "La Piazza Navona conserve le tracé du stade que l’empereur Domitien fit construire pour les compétitions athlétiques et les jeux publics. Inauguré en 86 apr. J.-C., il accueillait des milliers de spectateurs. Lorsque l’arène antique perdit sa fonction, sa longue forme ovale demeura : des maisons et des palais s’élevèrent sur les anciennes tribunes, tandis que l’espace central resta ouvert. Au XVIIe siècle, le pape Innocent X transforma la place en une grande scène destinée à célébrer la famille Pamphilj. Gian Lorenzo Bernini conçut la Fontaine des Quatre-Fleuves, dont les figures représentent le Nil, le Gange, le Danube et le Río de la Plata. En face se dresse l’église Sant’Agnese in Agone, dont Francesco Borromini marqua profondément l’architecture baroque.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La place suit toujours le tracé du stade de Domitien, inauguré en 86 apr. J.-C. Les vestiges de l’arène se trouvent à environ cinq ou six mètres sous le niveau actuel de la rue.",
    "visitTitle": "Préparer votre visite",
    "visitText": "La Piazza Navona est une place publique du centre historique de Rome, accessible lors d’une promenade ordinaire dans la ville. L’espace extérieur ne possède ni billet d’entrée habituel ni horaires uniques. L’église Sant’Agnese in Agone, les expositions et les éventuels espaces archéologiques souterrains peuvent avoir leurs propres conditions de visite. Pour découvrir ces intérieurs, vérifiez les modalités actuelles auprès de chaque responsable. La place est animée toute la journée ; le matin est souvent un moment agréable pour prendre des photos plus tranquillement.",
    "officialLabel": "Informations touristiques officielles – Roma",
    "imageAlt": "Vue de la Piazza Navona, de la Fontaine des Quatre-Fleuves et de Sant’Agnese in Agone",
    "back": "Retour au guide de Rome",
    "photo": "Photo"
  },
  "it": {
    "locale": "it_IT",
    "name": "Piazza Navona",
    "title": "Piazza Navona a Roma – la piazza barocca sullo stadio antico | Europe Explorer",
    "description": "Scopri Piazza Navona, la piazza barocca di Roma sorta sullo stadio di Domiziano. La fontana di Bernini, la chiesa di Borromini, storia e mappa.",
    "kicker": "Una scena barocca sulle tracce di uno stadio antico",
    "lead": "Piazza Navona conserva la forma ovale e allungata dello stadio voluto dall’imperatore Domiziano. Oggi la piazza è incorniciata da palazzi barocchi, dalla chiesa di Sant’Agnese in Agone e da tre fontane, tra cui spicca la Fontana dei Quattro Fiumi di Bernini.",
    "support": "Esplora Piazza Navona sulla mappa di Europe Explorer e scopri le vie storiche che la circondano.",
    "cta": "Esplora Piazza Navona sulla mappa",
    "storyTitle": "Dall’arena di Domiziano al palcoscenico barocco",
    "story": "Piazza Navona conserva il perimetro dello stadio che l’imperatore Domiziano fece costruire per le gare atletiche e gli spettacoli pubblici. Inaugurato nell’86 d.C., poteva accogliere migliaia di spettatori. Quando l’arena antica perse la sua funzione, la sua lunga forma ovale rimase: case e palazzi sorsero lungo le antiche tribune, mentre al centro sopravvisse uno spazio aperto. Nel Seicento papa Innocenzo X trasformò la piazza in una scenografia monumentale per celebrare la famiglia Pamphilj. Gian Lorenzo Bernini progettò la Fontana dei Quattro Fiumi, con le figure del Nilo, del Gange, del Danubio e del Río de la Plata. Di fronte si trova Sant’Agnese in Agone, la cui architettura barocca fu segnata da Francesco Borromini.",
    "factLabel": "Lo sapevi?",
    "fact": "La piazza segue ancora il tracciato dello stadio di Domiziano, inaugurato nell’86 d.C. I resti dell’antica arena si trovano circa cinque o sei metri sotto l’attuale livello stradale.",
    "visitTitle": "Organizza la visita",
    "visitText": "Piazza Navona è una piazza pubblica nel centro storico di Roma e si visita liberamente durante una passeggiata in città. Lo spazio esterno non prevede un normale biglietto d’ingresso né un unico orario di apertura. La chiesa di Sant’Agnese in Agone, le mostre e gli eventuali ambienti archeologici sotterranei possono avere regole di visita specifiche. Se desideri entrare in questi spazi, verifica le condizioni aggiornate direttamente con i rispettivi gestori. La piazza è vivace durante tutta la giornata; il mattino è spesso un momento piacevole per fotografarla con maggiore tranquillità.",
    "officialLabel": "Informazioni turistiche ufficiali – Roma",
    "imageAlt": "Veduta di Piazza Navona, della Fontana dei Quattro Fiumi e di Sant’Agnese in Agone",
    "back": "Torna alla guida di Roma",
    "photo": "Foto"
  },
  "nl": {
    "locale": "nl_IT",
    "name": "Piazza Navona",
    "title": "Piazza Navona in Rome – barok plein op een antiek stadion | Europe Explorer",
    "description": "Ontdek Piazza Navona, het barokke plein van Rome op de plek van Domitianus’ stadion. Bernini’s fontein, Borromini’s kerk, geschiedenis en kaart.",
    "kicker": "Een barok decor op de plek van een antiek stadion",
    "lead": "Piazza Navona heeft de langgerekte ovale vorm behouden van het stadion dat keizer Domitianus liet bouwen. Tegenwoordig wordt het plein omringd door barokke paleizen, de kerk Sant’Agnese in Agone en drie fonteinen, waarvan Bernini’s Vierstromenfontein de bekendste is.",
    "support": "Ontdek Piazza Navona op de Europe Explorer-kaart en verken de historische straten eromheen.",
    "cta": "Ontdek Piazza Navona op de kaart",
    "storyTitle": "Van Domitianus’ arena naar een barok toneel",
    "story": "Piazza Navona volgt de omtrek van het stadion dat keizer Domitianus liet bouwen voor atletiekwedstrijden en openbare spelen. Het stadion werd in 86 n.Chr. geopend en bood plaats aan duizenden toeschouwers. Toen de antieke arena haar oorspronkelijke functie verloor, bleef de langgerekte ovale vorm behouden: huizen en paleizen verrezen langs de voormalige tribunes, terwijl in het midden een open plein bleef bestaan. In de zeventiende eeuw maakte paus Innocentius X van het plein een indrukwekkend decor voor de familie Pamphilj. Gian Lorenzo Bernini ontwierp de Vierstromenfontein, met beelden van de Nijl, de Ganges, de Donau en de Río de la Plata. Daartegenover staat de kerk Sant’Agnese in Agone, waarvan Francesco Borromini het barokke aanzien sterk bepaalde.",
    "factLabel": "Wist je dat?",
    "fact": "Het plein volgt nog altijd de plattegrond van Domitianus’ stadion, dat in 86 n.Chr. werd geopend. Resten van de arena liggen ongeveer vijf tot zes meter onder het huidige straatniveau.",
    "visitTitle": "Plan je bezoek",
    "visitText": "Piazza Navona is een openbaar plein in het historische centrum van Rome en kan tijdens een gewone stadswandeling worden bezocht. Voor de open ruimte is geen regulier toegangsbewijs of vaste algemene openingstijd. De kerk Sant’Agnese in Agone, tentoonstellingen en eventuele ondergrondse archeologische ruimtes kunnen eigen bezoekregels hebben. Controleer de actuele voorwaarden rechtstreeks bij de betreffende beheerder als je deze interieurs wilt bezoeken. Het plein is de hele dag levendig; vroeg in de ochtend is het vaak aangenaam om rustigere foto’s te maken.",
    "officialLabel": "Officiële toeristische informatie – Roma",
    "imageAlt": "Uitzicht op Piazza Navona, de Vierstromenfontein en Sant’Agnese in Agone",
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
 const jsonLd=[{'@context':'https://schema.org','@type':'TouristAttraction',name:t.name,alternateName:['Piazza Navona','Navona Square','Piazza Navona Roma'],description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:41.899004,longitude:12.473061},containedInPlace:{'@type':'City',name:'Rome'},address:{'@type':'PostalAddress',streetAddress:'Piazza Navona',addressLocality:'Roma',addressCountry:'IT'}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/italy'},{'@type':'ListItem',position:2,name:lang==='cs'?'Řím':lang==='de'?'Rom':lang==='es'||lang==='it'?'Roma':'Rome',item:SITE+'/'+lang+'/places/italy/rome'},{'@type':'ListItem',position:3,name:t.name,item:canonical}]}];
 const html=['<!doctype html>','<html lang="'+lang+'"><head>','<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">','<title>'+escapeHtml(t.title)+'</title><meta name="description" content="'+escapeHtml(t.description)+'">','<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,'<meta name="robots" content="index,follow,max-image-preview:large">','<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+escapeHtml(t.title)+'"><meta property="og:description" content="'+escapeHtml(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+escapeHtml(t.imageAlt)+'"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+escapeHtml(t.title)+'"><meta name="twitter:description" content="'+escapeHtml(t.description)+'"><meta name="twitter:image" content="'+PHOTO.src+'">','<script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script>','<style>','@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:30px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;gap:9px;align-items:center;flex-wrap:wrap;color:#8093a1;font:11px DM Mono,monospace;margin:0 0 28px}.crumb a{color:#c3d0d8;text-decoration:none}.hero-grid{display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr);align-items:center;gap:clamp(28px,5vw,72px);max-width:1440px;margin:auto}.copy{max-width:720px}.kicker{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;color:#f2a65a;margin:0 0 18px}.hero h1{font:700 clamp(42px,5.6vw,76px)/1.04 Manrope,sans-serif;letter-spacing:-2.5px;color:#f4f1e9;margin:0 0 22px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.7;margin:0}.map-support{max-width:650px;color:#9fb0bb;font-size:14px;line-height:1.7;margin:17px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:245px;min-height:54px}.photo-wrap{margin:0;min-width:0}.hero-photo{display:block;width:100%;height:auto;max-height:none;object-fit:contain;border-radius:4px}.photo-credit{margin-top:10px;color:#8fa1ad;font-size:11px;line-height:1.6}.photo-credit a{color:#c5d2d9}.story{padding:58px clamp(24px,12vw,190px) 48px;background:#101c2b}.story article{max-width:900px;margin:auto}.story h2,.visit h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 20px}.story p{font-size:16px;line-height:1.9;color:#c1ccd3;margin:0}.fact{margin-top:25px;padding:19px 22px;border-left:3px solid #f2a65a;background:#172b3d;color:#d4dde2;line-height:1.7}.fact strong{color:#f2a65a}.visit{padding:38px clamp(24px,12vw,190px) 62px;background:#142437;border-top:1px solid #293b4c}.visit-inner{max-width:900px;margin:auto}.visit p{max-width:800px;color:#b8c5cd;font-size:15px;line-height:1.8}.visit-links{display:flex;flex-wrap:wrap;gap:12px;margin-top:22px}.visit-links a{display:inline-flex;align-items:center;min-height:48px;padding:12px 16px;border:1px solid #53697a;border-radius:4px;color:#f1c08d;text-decoration:none;font:600 13px Manrope,sans-serif}.foot{padding:24px clamp(24px,8vw,130px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:16px;color:#8495a1;font:10px DM Mono,monospace;letter-spacing:1px}.foot a{color:#f2a65a;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding:27px 22px 36px}.hero h1{font-size:clamp(40px,10vw,62px);letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.map-support{font-size:13px}.hero-action{margin-top:18px}.cta{width:100%}.topbar{align-items:flex-start;flex-direction:column;padding:12px 18px}.languages{justify-content:flex-start}.story{padding:38px 23px}.story p{font-size:15px;line-height:1.8}.visit{padding:32px 23px 42px}.visit-links{flex-direction:column}.visit-links a{justify-content:center}.foot{flex-direction:column}}','</style></head><body><div class="shell">','<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header>','<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/italy">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+'/places/italy/rome">'+(lang==='cs'?'Řím':lang==='de'?'Rom':lang==='es'||lang==='it'?'Roma':'Rome')+'</a><span aria-hidden="true">›</span><span aria-current="page">'+escapeHtml(t.name)+'</span></nav><div class="hero-grid"><div class="copy"><p class="kicker">'+escapeHtml(t.kicker)+'</p><h1>'+escapeHtml(t.name)+'</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang).replace(/&/g,'&amp;')+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div></div><figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="685" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">'+escapeHtml(t.photo)+': '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section>','<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(t.story)+'</p><div class="fact"><strong>'+escapeHtml(t.factLabel)+'</strong> '+escapeHtml(t.fact)+'</div></article></section>','<section class="visit" aria-labelledby="visit-title"><div class="visit-inner"><h2 id="visit-title">'+escapeHtml(t.visitTitle)+'</h2><p>'+escapeHtml(t.visitText)+'</p><div class="visit-links"><a href="'+OFFICIAL+'" target="_blank" rel="noopener noreferrer">'+escapeHtml(t.officialLabel)+' ↗</a><a href="'+TICKETS+'" target="_blank" rel="noopener noreferrer">'+escapeHtml(t.officialLabel)+' ↗</a></div></div></section></main>','<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/italy/rome">'+escapeHtml(t.back)+' ↗</a></footer></div></body></html>'].join('\n');
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}});
}
