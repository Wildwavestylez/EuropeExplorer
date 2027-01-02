import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/valence"
const DESTINATION_ID="fr-valence"
const CENTER={"lat":"44.9334","lon":"4.8924","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
// Wikimedia Commons attribution verified: Florian Pépellin, CC BY-SA 4.0.
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Rue_des_Alpes_c%C3%B4t%C3%A9_Rh%C3%B4ne_%C3%A0_Valence_%28mai_2025%29.JPG?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Rue_des_Alpes_côté_Rhône_à_Valence_(mai_2025).JPG","author":"Florian Pépellin","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":3092,"height":2352}
const REGION_PATH="/places/france/auvergne-rhone-alpes"
const COUNTRY_PATH="/places/france"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Valence","Valence, France","Valence, Drôme","Valence, Auvergne","Valence, Auvergne-Rhône-Alpes"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francie",
    "title": "Valence – město na Rhôně mezi historií a alpskými výhledy | Europe Explorer",
    "description": "Město na Rhôně mezi historickým centrem a alpskými výhledy.",
    "kicker": "Město na Rhôně mezi historickým centrem a alpskými výhledy",
    "lead": "Valence spojuje římské kořeny, renesanční měšťanské domy a promenády nad Rhônou. Z Champ de Mars se otevírá pohled k parku Jouvet i na protější kopce Ardèche.",
    "support": "Mapa vás provede starým městem, kolem katedrály Saint-Apollinaire a Maison des Têtes až na Champ de Mars ke kiosku Peynet.",
    "cta": "Prozkoumat Valence na mapě",
    "storyTitle": "Od římské Valentia k městu Peynetových milenců",
    "factLabel": "Věděli jste?",
    "fact": "Kiosek na Champ de Mars proslavil v roce 1942 ilustrátor Raymond Peynet; jeho kresba dala vzniknout slavným zamilovaným postavám.",
    "imageAlt": "Ulice Rue des Alpes v centru Valence směrem k Rhôně",
    "back": "Zpět do Auvergne-Rhône-Alpes",
    "story": "Valence vyrostlo na důležitém přechodu přes Rhônu, kde se už v římské době rozvíjela Valentia. Poloha mezi údolím řeky a cestami do vnitrozemí z něj učinila obchodní i správní centrum. Nejstarší dochovanou stavbou města je katedrála Saint-Apollinaire, jejíž počátky sahají do středověku a která připomíná někdejší biskupské sídlo. V historickém jádru stojí Maison des Têtes, městský palác z počátku 16. století, pojmenovaný podle bohaté výzdoby s vytesanými hlavami a postavami; jeho architektura spojuje pozdní gotiku s renesančními prvky. Nad parkem Jouvet leží Champ de Mars, někdejší promenáda založená v 18. století. Její hudební pavilon vznikl roku 1862 a dnešní podobu získal při přestavbě v roce 1890 podle návrhu Eugèna Poitoux. V roce 1942 jej nakreslil Raymond Peynet a jeho ilustrace inspirovala postavy zamilovaných, které se staly známým symbolem města. Kiosek byl oficiálně pojmenován po Peynetovi v roce 1966 a od roku 1982 je chráněnou památkou. Valence tak nabízí vrstvy dějin, které se čtou v ulicích i v otevřeném prostoru nad řekou."
  },
  "de": {
    "locale": "de_DE",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankreich",
    "title": "Valence – eine Rhône-Stadt zwischen Altstadt und Alpenblick | Europe Explorer",
    "description": "Eine Rhône-Stadt zwischen Altstadt und Alpenblick.",
    "kicker": "Eine Rhône-Stadt zwischen Altstadt und Alpenblick",
    "lead": "Valence verbindet römische Wurzeln, Renaissance-Stadthäuser und Promenaden über der Rhône. Vom Champ de Mars reicht der Blick zum Parc Jouvet und zu den Hügeln der Ardèche am anderen Ufer.",
    "support": "Die Karte führt durch die Altstadt, vorbei an der Kathedrale Saint-Apollinaire und dem Maison des Têtes bis zum Champ de Mars mit dem Peynet-Kiosk.",
    "cta": "Valence auf der Karte entdecken",
    "storyTitle": "Von der römischen Valentia zur Stadt der Peynet-Liebenden",
    "factLabel": "Schon gewusst?",
    "fact": "Der Musikpavillon am Champ de Mars wurde 1942 durch den Zeichner Raymond Peynet berühmt; seine Zeichnung inspirierte das bekannte Liebespaar.",
    "imageAlt": "Die Rue des Alpes im Zentrum von Valence in Richtung Rhône",
    "back": "Zurück nach Auvergne-Rhône-Alpes",
    "story": "Valence entstand an einem wichtigen Übergang über die Rhône, an dem sich bereits in römischer Zeit die Siedlung Valentia entwickelte. Die Lage zwischen Flusstal und den Wegen ins Landesinnere machte den Ort zu einem Handels- und Verwaltungszentrum. Das älteste erhaltene Bauwerk ist die Kathedrale Saint-Apollinaire, deren mittelalterliche Ursprünge an die frühere Bischofsstadt erinnern. In der Altstadt steht das Maison des Têtes, ein Stadthaus aus dem frühen 16. Jahrhundert. Seinen Namen verdankt es den zahlreichen gemeißelten Köpfen und Figuren; die Fassade verbindet spätgotische Formen mit Elementen der Renaissance. Oberhalb des Parc Jouvet liegt der Champ de Mars, eine Promenade, die im späten 18. Jahrhundert angelegt wurde. Ein erster Musikpavillon entstand dort 1862; die heutige Konstruktion entwarf Eugène Poitoux für den Neubau von 1890. Berühmt wurde der Kiosk 1942, als der Zeichner Raymond Peynet ihn auf einer Reise nach Valence skizzierte und damit seine später weltbekannten Liebesfiguren schuf. 1966 erhielt der Pavillon offiziell den Namen Kiosque Peynet, seit 1982 steht er unter Denkmalschutz. Valence erzählt seine Geschichte damit nicht nur in Kirchen und Bürgerhäusern, sondern auch auf einer offenen Terrasse mit weitem Blick über Fluss und Landschaft."
  },
  "en": {
    "locale": "en_GB",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Valence – a Rhône city between historic streets and Alpine views | Europe Explorer",
    "description": "A Rhône city between historic streets and Alpine views.",
    "kicker": "A Rhône city between historic streets and Alpine views",
    "lead": "Valence brings together Roman roots, Renaissance townhouses and promenades above the Rhône. From the Champ de Mars, views open towards Parc Jouvet and the Ardèche hills on the opposite bank.",
    "support": "The map guides you through the old town, past Saint-Apollinaire Cathedral and the Maison des Têtes to the Champ de Mars and the Peynet bandstand.",
    "cta": "Explore Valence on the map",
    "storyTitle": "From Roman Valentia to the town of Peynet’s lovers",
    "factLabel": "Did you know?",
    "fact": "The bandstand on the Champ de Mars became famous in 1942 when illustrator Raymond Peynet sketched it and created his celebrated lovers.",
    "imageAlt": "Rue des Alpes in central Valence, looking towards the Rhône",
    "back": "Back to Auvergne-Rhône-Alpes",
    "story": "Valence grew around an important crossing of the Rhône, where the Roman settlement of Valentia developed. Its position between the river corridor and routes into the interior made it a centre for trade and administration. The oldest surviving building is Saint-Apollinaire Cathedral, whose medieval origins recall the town’s former role as a bishopric. In the historic centre, the Maison des Têtes is a town mansion built in the early sixteenth century. It takes its name from the many sculpted heads and figures decorating its façade and courtyard, where late Gothic forms meet Renaissance details. Above Parc Jouvet lies the Champ de Mars, a public promenade laid out in the late eighteenth century. A music pavilion was installed there in 1862, before the present structure was designed by Eugène Poitoux for its replacement in 1890. The kiosk gained wider fame in 1942 when illustrator Raymond Peynet visited Valence and drew a violinist beneath its roof with a young admirer listening nearby. The scene inspired his much-loved characters, known as the Lovers of Peynet. The pavilion was officially named after the artist in 1966 and listed as a historic monument in 1982. Valence therefore tells its story through medieval religious heritage, Renaissance architecture and a public terrace overlooking the Rhône valley."
  },
  "es": {
    "locale": "es_ES",
    "region": "Auvernia-Ródano-Alpes",
    "country": "Francia",
    "title": "Valence – una ciudad del Ródano entre historia y vistas alpinas | Europe Explorer",
    "description": "Una ciudad del Ródano entre el casco histórico y las vistas alpinas.",
    "kicker": "Una ciudad del Ródano entre el casco histórico y las vistas alpinas",
    "lead": "Valence reúne raíces romanas, casas renacentistas y paseos sobre el Ródano. Desde el Champ de Mars se contemplan el parque Jouvet y las colinas de Ardèche, al otro lado del río.",
    "support": "El mapa recorre el casco antiguo, la catedral de Saint-Apollinaire y la Maison des Têtes hasta el Champ de Mars y el quiosco Peynet.",
    "cta": "Explorar Valence en el mapa",
    "storyTitle": "De la Valentia romana a la ciudad de los enamorados de Peynet",
    "factLabel": "¿Sabías que…?",
    "fact": "El quiosco del Champ de Mars se hizo famoso en 1942, cuando el ilustrador Raymond Peynet lo dibujó e imaginó a su célebre pareja de enamorados.",
    "imageAlt": "La Rue des Alpes en el centro de Valence, en dirección al Ródano",
    "back": "Volver a Auvernia-Ródano-Alpes",
    "story": "Valence creció junto a un importante paso sobre el Ródano, donde ya en época romana se desarrolló el asentamiento de Valentia. Su posición entre el corredor fluvial y las rutas hacia el interior favoreció su papel comercial y administrativo. El edificio más antiguo que se conserva es la catedral de Saint-Apollinaire, cuyos orígenes medievales recuerdan la antigua sede episcopal. En el casco histórico destaca la Maison des Têtes, una residencia urbana construida a comienzos del siglo XVI. Debe su nombre a las numerosas cabezas y figuras esculpidas en la fachada y el patio, donde conviven formas del gótico tardío y detalles renacentistas. Sobre el parque Jouvet se extiende el Champ de Mars, un paseo público trazado a finales del siglo XVIII. Allí se instaló un primer quiosco musical en 1862; el pabellón actual fue diseñado por Eugène Poitoux para sustituirlo en 1890. El lugar alcanzó fama en 1942, cuando el ilustrador Raymond Peynet visitó Valence y dibujó bajo su cubierta a un violinista y a una joven que lo escuchaba. De aquella escena nacieron sus conocidos enamorados. El quiosco recibió oficialmente el nombre de Peynet en 1966 y fue declarado monumento histórico en 1982. Valence reúne así patrimonio religioso, arquitectura renacentista y un mirador urbano abierto al valle del Ródano."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Valence – une ville du Rhône entre patrimoine et horizons alpins | Europe Explorer",
    "description": "Une ville du Rhône entre centre ancien et horizons alpins.",
    "kicker": "Une ville du Rhône entre centre ancien et horizons alpins",
    "lead": "Valence associe héritage romain, demeures Renaissance et promenades au-dessus du Rhône. Depuis le Champ de Mars, le regard porte vers le parc Jouvet et les collines de l’Ardèche, sur l’autre rive.",
    "support": "La carte traverse le centre ancien, passe par la cathédrale Saint-Apollinaire et la Maison des Têtes, puis rejoint le Champ de Mars et le kiosque Peynet.",
    "cta": "Explorer Valence sur la carte",
    "storyTitle": "De Valentia romaine à la ville des amoureux de Peynet",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le kiosque du Champ de Mars devient célèbre en 1942 lorsque l’illustrateur Raymond Peynet le dessine et imagine ses célèbres amoureux.",
    "imageAlt": "La rue des Alpes au centre de Valence, en direction du Rhône",
    "back": "Retour en Auvergne-Rhône-Alpes",
    "story": "Valence s’est développée près d’un passage important sur le Rhône, où la cité romaine de Valentia prit forme. Sa position entre le couloir fluvial et les routes vers l’intérieur en fit un centre commercial et administratif. Le plus ancien édifice conservé est la cathédrale Saint-Apollinaire, dont les origines médiévales rappellent l’ancien siège épiscopal. Dans le centre ancien, la Maison des Têtes est un hôtel particulier construit au début du XVIe siècle. Elle doit son nom aux nombreux visages et personnages sculptés sur sa façade et dans sa cour, où se rencontrent gothique flamboyant et Renaissance. Au-dessus du parc Jouvet s’étend le Champ de Mars, promenade aménagée à la fin du XVIIIe siècle. Un premier kiosque à musique y est installé en 1862 ; l’édifice actuel est conçu par Eugène Poitoux lors de son remplacement en 1890. Le lieu devient célèbre en 1942, lorsque Raymond Peynet dessine un violoniste sous le kiosque et une jeune admiratrice qui l’écoute. Cette scène inspire ses personnages des amoureux. Le pavillon prend officiellement le nom de kiosque Peynet en 1966 et est classé monument historique en 1982. Valence associe ainsi patrimoine religieux, architecture Renaissance et grand espace public ouvert sur la vallée du Rhône."
  },
  "it": {
    "locale": "it_IT",
    "region": "Alvernia-Rodano-Alpi",
    "country": "Francia",
    "title": "Valence – una città sul Rodano tra storia e panorami alpini | Europe Explorer",
    "description": "Una città sul Rodano tra centro storico e panorami alpini.",
    "kicker": "Una città sul Rodano tra centro storico e panorami alpini",
    "lead": "Valence unisce origini romane, palazzi rinascimentali e passeggiate sopra il Rodano. Dal Champ de Mars lo sguardo raggiunge il parco Jouvet e le colline dell’Ardèche sulla riva opposta.",
    "support": "La mappa attraversa il centro storico, passa dalla cattedrale di Saint-Apollinaire e dalla Maison des Têtes, fino al Champ de Mars e al chiosco Peynet.",
    "cta": "Esplora Valence sulla mappa",
    "storyTitle": "Dalla Valentia romana alla città degli innamorati di Peynet",
    "factLabel": "Lo sapevi?",
    "fact": "Il chiosco del Champ de Mars divenne famoso nel 1942, quando l’illustratore Raymond Peynet lo disegnò creando la sua celebre coppia di innamorati.",
    "imageAlt": "Rue des Alpes nel centro di Valence, verso il Rodano",
    "back": "Torna in Alvernia-Rodano-Alpi",
    "story": "Valence si sviluppò presso un importante attraversamento del Rodano, dove in epoca romana nacque l’insediamento di Valentia. La posizione tra il corridoio fluviale e le vie verso l’entroterra favorì il suo ruolo commerciale e amministrativo. L’edificio più antico conservato è la cattedrale di Saint-Apollinaire, le cui origini medievali ricordano l’antica sede vescovile. Nel centro storico si trova la Maison des Têtes, dimora urbana costruita all’inizio del XVI secolo. Deve il nome alle numerose teste e figure scolpite sulla facciata e nel cortile, dove il gotico fiammeggiante incontra elementi rinascimentali. Sopra il parco Jouvet si apre il Champ de Mars, passeggiata pubblica realizzata alla fine del Settecento. Un primo chiosco musicale fu installato nel 1862; quello attuale venne progettato da Eugène Poitoux per la ricostruzione del 1890. Il luogo divenne celebre nel 1942, quando l’illustratore Raymond Peynet disegnò un violinista sotto la copertura e una giovane ascoltatrice. Da quella scena nacquero i suoi famosi innamorati. Il chiosco fu intitolato ufficialmente a Peynet nel 1966 e classificato monumento storico nel 1982. Valence racconta così la propria storia attraverso la cattedrale, le dimore rinascimentali e una terrazza panoramica sul Rodano."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankrijk",
    "title": "Valence – een Rhône-stad tussen historie en Alpenuitzicht | Europe Explorer",
    "description": "Een Rhône-stad tussen historische straten en uitzicht op de Alpen.",
    "kicker": "Een Rhône-stad tussen historische straten en uitzicht op de Alpen",
    "lead": "Valence combineert Romeinse wortels, renaissancehuizen en wandelpromenades boven de Rhône. Vanaf de Champ de Mars kijk je uit op Parc Jouvet en de heuvels van de Ardèche aan de overkant.",
    "support": "De kaart voert door de oude stad, langs de kathedraal Saint-Apollinaire en het Maison des Têtes naar de Champ de Mars en de Peynet-kiosk.",
    "cta": "Ontdek Valence op de kaart",
    "storyTitle": "Van Romeins Valentia tot de stad van Peynets geliefden",
    "factLabel": "Wist je dat?",
    "fact": "De muziekkiosk op de Champ de Mars werd in 1942 beroemd toen illustrator Raymond Peynet hem tekende en zijn geliefde personages bedacht.",
    "imageAlt": "Rue des Alpes in het centrum van Valence, richting de Rhône",
    "back": "Terug naar Auvergne-Rhône-Alpes",
    "story": "Valence groeide bij een belangrijke oversteek van de Rhône, waar in de Romeinse tijd de nederzetting Valentia ontstond. De ligging tussen de riviercorridor en routes naar het binnenland maakte de plaats tot een handels- en bestuurscentrum. Het oudste bewaard gebleven gebouw is de kathedraal Saint-Apollinaire, waarvan de middeleeuwse oorsprong herinnert aan de vroegere bisschopszetel. In het historische centrum staat het Maison des Têtes, een stadspaleis uit het begin van de zestiende eeuw. Het dankt zijn naam aan de vele gebeeldhouwde hoofden en figuren op de gevel en in de binnenplaats, waar laatgotische vormen samengaan met renaissance-elementen. Boven Parc Jouvet ligt de Champ de Mars, een openbare promenade die aan het einde van de achttiende eeuw werd aangelegd. In 1862 kwam er een muziekkiosk; de huidige constructie werd in 1890 ontworpen door Eugène Poitoux. De kiosk werd beroemd in 1942, toen illustrator Raymond Peynet er een violist en een luisterende jonge vrouw tekende. Die scène vormde de inspiratie voor zijn bekende geliefden. In 1966 kreeg het paviljoen officieel de naam Kiosque Peynet en in 1982 werd het beschermd als historisch monument. Valence vertelt zijn verhaal zo via religieus erfgoed, renaissancearchitectuur en een open plein met uitzicht over de Rhônevallei."
  }
}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){
  const lang=SUPPORTED.includes(params.lang)?params.lang:'en'
  const t=T[lang]
  const cityName=t.title.split(' – ')[0]
  const canonical=SITE+'/'+lang+SLUG
  const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('')
  const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('')
  const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]}
  const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">'+esc(cityName)+'</span></div></div>'
  const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
  const html=`<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${esc(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head>
<body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><div class="hero-action"><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>
<section class="explore">${discovery}</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}

export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
