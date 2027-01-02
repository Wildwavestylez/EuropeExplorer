import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/bourg-en-bresse"
const DESTINATION_ID="fr-bourg-en-bresse"
const CENTER={"lat":"46.20518","lon":"5.22503","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
// Wikimedia Commons attribution verified: Christophe.Finot, CC BY-SA 3.0.
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Monast%C3%A8re_Royal_de_Brou_119.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Monast%C3%A8re_Royal_de_Brou_119.jpg","author":"Christophe.Finot","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":3456,"height":2304}
const REGION_PATH="/places/france/auvergne-rhone-alpes"
const COUNTRY_PATH="/places/france"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Bourg-en-Bresse","Bourg en Bresse","Bourg-en-Bresse, France","Bourg-en-Bresse, Ain","Bourg-en-Bresse, Auvergne-Rhône-Alpes"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francie",
    "title": "Bourg-en-Bresse – gotický klášter Brou a savojské dědictví | Europe Explorer",
    "description": "Poznejte Bourg-en-Bresse, historické město v kraji Bresse, kde se středověké savojské dějiny setkávají s mimořádným gotickým klášterem Brou.",
    "kicker": "Město savojské minulosti a gotického mistrovství",
    "lead": "Bourg-en-Bresse vyrostlo na obchodních cestách historické Bresse a dodnes v něm zůstávají čitelné stopy savojské minulosti i ambiciózního renesančního projektu Marguerite d’Autriche.",
    "support": "Mapa vás provede historickým centrem, kolem kláštera Brou, hrázděných domů, kostela Notre-Dame a dalších míst spojených s městskými dějinami.",
    "cta": "Prozkoumat Bourg-en-Bresse na mapě",
    "storyTitle": "Od savojského pohraničního města k odkazu Marguerite d’Autriche",
    "factLabel": "Věděli jste?",
    "fact": "Marguerite d’Autriche položila základní kámen kláštera Brou 28. srpna 1506. Stavba byla dokončena roku 1532 a stala se jedním z vrcholných děl pozdní gotiky ve Francii.",
    "imageAlt": "Královský klášter Brou v Bourg-en-Bresse",
    "back": "Zpět do Auvergne-Rhône-Alpes",
    "story": "Bourg-en-Bresse leží v historické krajině Bresse, na místě osídleném už v době galské a římské. Ve středověku se město rozvíjelo jako opevněné obchodní centrum na cestě mezi Mâconem a Turínem. Roku 1272 připadla Bresse savojskému rodu a Bourg se stalo důležitým pohraničním městem. Z této doby se v centru zachovaly hrázděné domy i městská struktura, která se postupně rozšiřovala kolem tržišť a obchodních ulic. Nejvýraznější kapitolu městského příběhu otevřela Marguerite d’Autriche, vévodkyně savojská a pozdější regentka Nizozemí. Po smrti svého manžela Philiberta le Beau nechala vybudovat královský klášter Brou jako místo posledního odpočinku a mimořádný umělecký celek. Základní kámen položila v roce 1506, stavba kostela začala roku 1512 a celý komplex byl dokončen roku 1532. Tři klášterní dvory, bohatá kamenická výzdoba, vitráže, hrobky a barevná střecha z glazovaných tašek spojují vlámské a francouzské pozdně gotické vlivy. Bourg-en-Bresse se v 16. století postupně stalo součástí Francie a dnes je správním centrem departementu Ain. Vedle Brou připomínají jeho dějiny také kostel Notre-Dame, městské domy a někdejší lékárna Hôtel-Dieu."
  },
  "de": {
    "locale": "de_DE",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankreich",
    "title": "Bourg-en-Bresse – das gotische Kloster Brou und das savoyische Erbe | Europe Explorer",
    "description": "Entdecken Sie Bourg-en-Bresse in der historischen Bresse, wo mittelalterliche savoyische Geschichte auf das außergewöhnliche gotische Kloster Brou trifft.",
    "kicker": "Eine Stadt savoyischer Geschichte und gotischer Kunst",
    "lead": "Bourg-en-Bresse entwickelte sich an den Handelswegen der historischen Bresse. Bis heute prägen savoyische Spuren und das ambitionierte Bauprojekt von Margarete von Österreich das Stadtbild.",
    "support": "Die Karte führt durch die Altstadt, zum Kloster Brou, zu Fachwerkhäusern, zur Kirche Notre-Dame und zu weiteren Orten der Stadtgeschichte.",
    "cta": "Bourg-en-Bresse auf der Karte entdecken",
    "storyTitle": "Von der savoyischen Grenzstadt zum Vermächtnis Margaretes von Österreich",
    "factLabel": "Schon gewusst?",
    "fact": "Margarete von Österreich legte am 28. August 1506 den Grundstein des Klosters Brou. Der Bau wurde 1532 vollendet und gilt als eines der herausragenden spätgotischen Werke Frankreichs.",
    "imageAlt": "Königliches Kloster Brou in Bourg-en-Bresse",
    "back": "Zurück nach Auvergne-Rhône-Alpes",
    "story": "Bourg-en-Bresse liegt in der historischen Landschaft Bresse, an einem Ort, der bereits in gallischer und römischer Zeit besiedelt war. Im Mittelalter entwickelte sich die Stadt zu einem befestigten Handelszentrum an der Route zwischen Mâcon und Turin. 1272 fiel die Bresse an das Haus Savoyen, und Bourg wurde zu einem wichtigen Grenzort. Fachwerkhäuser und der Verlauf der alten Markt- und Handelsstraßen erinnern noch heute an diese Epoche. Das prägendste Kapitel der Stadtgeschichte begann mit Margarete von Österreich, Herzogin von Savoyen und späterer Statthalterin der Niederlande. Nach dem Tod ihres Mannes Philibert le Beau ließ sie das königliche Kloster Brou als Grabstätte und außergewöhnliches Kunstensemble errichten. Den Grundstein legte sie 1506, der Bau der Kirche begann 1512, und der gesamte Komplex wurde 1532 vollendet. Drei Kreuzgänge, kunstvolle Steinmetzarbeiten, Glasfenster, monumentale Grabmäler und ein farbiges Dach aus glasierten Ziegeln verbinden flämische und französische spätgotische Einflüsse. Im 16. Jahrhundert wurde Bourg-en-Bresse schrittweise Teil Frankreichs; heute ist die Stadt Verwaltungssitz des Départements Ain. Neben Brou erinnern die Kirche Notre-Dame, historische Stadthäuser und die ehemalige Apotheke des Hôtel-Dieu an die wechselvolle Vergangenheit."
  },
  "en": {
    "locale": "en_GB",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Bourg-en-Bresse – the Gothic monastery of Brou and its Savoyard legacy | Europe Explorer",
    "description": "Explore Bourg-en-Bresse in the historic Bresse, where medieval Savoyard history meets the remarkable Gothic monastery of Brou.",
    "kicker": "A town of Savoyard history and Gothic artistry",
    "lead": "Bourg-en-Bresse grew along the trading routes of the historic Bresse region. Its streets still reveal a Savoyard past and the extraordinary Renaissance-era project commissioned by Margaret of Austria.",
    "support": "The map leads through the historic centre, past the monastery of Brou, timber-framed houses, Notre-Dame church and other places tied to the town’s story.",
    "cta": "Explore Bourg-en-Bresse on the map",
    "storyTitle": "From Savoyard frontier town to the legacy of Margaret of Austria",
    "factLabel": "Did you know?",
    "fact": "Margaret of Austria laid the first stone of the monastery of Brou on 28 August 1506. The complex was completed in 1532 and is one of France’s great late-Gothic monuments.",
    "imageAlt": "The Royal Monastery of Brou in Bourg-en-Bresse",
    "back": "Back to Auvergne-Rhône-Alpes",
    "story": "Bourg-en-Bresse stands in the historic landscape of Bresse, on a site occupied since Gaulish and Roman times. During the Middle Ages it developed into a fortified market town on the trading route between Mâcon and Turin. In 1272 Bresse passed to the House of Savoy, making Bourg an important frontier town. Timber-framed houses and the pattern of its old market streets still recall that period. The most distinctive chapter in the town’s history began with Margaret of Austria, Duchess of Savoy and later Regent of the Netherlands. After the death of her husband, Philibert the Handsome, she commissioned the Royal Monastery of Brou as a place of burial and an ambitious artistic foundation. She laid its first stone in 1506; work on the church began in 1512, and the entire complex was completed in 1532. Its three cloisters, elaborate stonework, stained glass, monumental tombs and colourful glazed-tile roof bring together Flemish and French late-Gothic influences. Bourg-en-Bresse gradually became part of France during the sixteenth century and is now the administrative centre of the Ain department. Beyond Brou, the church of Notre-Dame, historic townhouses and the former Hôtel-Dieu apothecary preserve other layers of the town’s history."
  },
  "es": {
    "locale": "es_ES",
    "region": "Auvernia-Ródano-Alpes",
    "country": "Francia",
    "title": "Bourg-en-Bresse – el monasterio gótico de Brou y el legado de Saboya | Europe Explorer",
    "description": "Descubre Bourg-en-Bresse, en la histórica región de Bresse, donde la historia medieval de Saboya se encuentra con el extraordinario monasterio gótico de Brou.",
    "kicker": "Una ciudad de historia saboyana y arte gótico",
    "lead": "Bourg-en-Bresse creció junto a las rutas comerciales de la histórica Bresse. Sus calles conservan huellas del pasado saboyano y del extraordinario proyecto artístico impulsado por Margarita de Austria.",
    "support": "El mapa te guía por el centro histórico, el monasterio de Brou, las casas con entramado de madera, la iglesia de Notre-Dame y otros lugares ligados a la historia local.",
    "cta": "Explorar Bourg-en-Bresse en el mapa",
    "storyTitle": "De ciudad fronteriza de Saboya al legado de Margarita de Austria",
    "factLabel": "¿Sabías que…?",
    "fact": "Margarita de Austria colocó la primera piedra del monasterio de Brou el 28 de agosto de 1506. El conjunto se terminó en 1532 y es una de las grandes obras del gótico tardío francés.",
    "imageAlt": "Monasterio Real de Brou en Bourg-en-Bresse",
    "back": "Volver a Auvernia-Ródano-Alpes",
    "story": "Bourg-en-Bresse se encuentra en el paisaje histórico de Bresse, en un lugar habitado desde época gala y romana. Durante la Edad Media se convirtió en una villa fortificada y comercial en la ruta entre Mâcon y Turín. En 1272, Bresse pasó a la Casa de Saboya y Bourg adquirió importancia como ciudad fronteriza. Las casas con entramado de madera y el trazado de las antiguas calles de mercado aún recuerdan aquella etapa. El capítulo más singular de su historia comenzó con Margarita de Austria, duquesa de Saboya y más tarde regente de los Países Bajos. Tras la muerte de su esposo, Filiberto el Hermoso, encargó el monasterio real de Brou como lugar de sepultura y gran fundación artística. Colocó la primera piedra en 1506; las obras de la iglesia comenzaron en 1512 y el conjunto se terminó en 1532. Sus tres claustros, la ornamentación de piedra, las vidrieras, los sepulcros monumentales y el tejado de tejas vidriadas reúnen influencias flamencas y francesas del gótico tardío. Bourg-en-Bresse pasó gradualmente a formar parte de Francia durante el siglo XVI y hoy es la capital administrativa del departamento de Ain. Además de Brou, la iglesia de Notre-Dame, las casas históricas y la antigua farmacia del Hôtel-Dieu conservan otras capas de su pasado."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Bourg-en-Bresse – le monastère gothique de Brou et l’héritage savoyard | Europe Explorer",
    "description": "Découvrez Bourg-en-Bresse, au cœur de la Bresse historique, où l’histoire savoyarde rencontre le remarquable monastère gothique royal de Brou.",
    "kicker": "Une ville d’histoire savoyarde et d’art gothique",
    "lead": "Bourg-en-Bresse s’est développée sur les routes commerciales de la Bresse historique. Ses rues gardent la mémoire de son passé savoyard et du grand projet artistique de Marguerite d’Autriche.",
    "support": "La carte vous conduit dans le centre ancien, au monastère de Brou, devant les maisons à colombages, l’église Notre-Dame et d’autres lieux liés à l’histoire de la ville.",
    "cta": "Explorer Bourg-en-Bresse sur la carte",
    "storyTitle": "De ville frontière savoyarde à l’héritage de Marguerite d’Autriche",
    "factLabel": "Le saviez-vous ?",
    "fact": "Marguerite d’Autriche posa la première pierre du monastère de Brou le 28 août 1506. L’ensemble fut achevé en 1532 et compte parmi les grands monuments du gothique flamboyant en France.",
    "imageAlt": "Monastère royal de Brou à Bourg-en-Bresse",
    "back": "Retour en Auvergne-Rhône-Alpes",
    "story": "Bourg-en-Bresse se situe dans le paysage historique de la Bresse, sur un site occupé dès les époques gauloise et romaine. Au Moyen Âge, la ville devient un centre marchand fortifié sur la route reliant Mâcon à Turin. En 1272, la Bresse est rattachée à la maison de Savoie et Bourg prend l’importance d’une ville frontière. Les maisons à colombages et le tracé des anciennes rues commerçantes rappellent encore cette période. Le chapitre le plus marquant de l’histoire locale s’ouvre avec Marguerite d’Autriche, duchesse de Savoie puis régente des Pays-Bas. Après la mort de son époux Philibert le Beau, elle fait édifier le monastère royal de Brou comme lieu de sépulture et fondation artistique ambitieuse. Elle en pose la première pierre en 1506 ; la construction de l’église commence en 1512 et l’ensemble est achevé en 1532. Ses trois cloîtres, ses sculptures de pierre, ses vitraux, ses tombeaux monumentaux et sa toiture colorée de tuiles vernissées associent des influences flamandes et françaises du gothique tardif. Bourg-en-Bresse devient progressivement française au XVIe siècle et constitue aujourd’hui le chef-lieu du département de l’Ain. L’église Notre-Dame, les demeures anciennes et l’ancienne apothicairerie de l’Hôtel-Dieu complètent ce patrimoine."
  },
  "it": {
    "locale": "it_IT",
    "region": "Alvernia-Rodano-Alpi",
    "country": "Francia",
    "title": "Bourg-en-Bresse – il monastero gotico di Brou e l’eredità sabauda | Europe Explorer",
    "description": "Scopri Bourg-en-Bresse nella storica Bresse, dove la storia medievale dei Savoia incontra lo straordinario monastero gotico di Brou.",
    "kicker": "Una città di storia sabauda e arte gotica",
    "lead": "Bourg-en-Bresse si è sviluppata lungo le vie commerciali della storica Bresse. Le sue strade conservano le tracce del passato sabaudo e del grande progetto artistico voluto da Margherita d’Austria.",
    "support": "La mappa conduce nel centro storico, al monastero di Brou, tra case a graticcio, la chiesa di Notre-Dame e altri luoghi legati alla storia cittadina.",
    "cta": "Esplora Bourg-en-Bresse sulla mappa",
    "storyTitle": "Da città di confine sabauda all’eredità di Margherita d’Austria",
    "factLabel": "Lo sapevi?",
    "fact": "Margherita d’Austria posò la prima pietra del monastero di Brou il 28 agosto 1506. Il complesso fu completato nel 1532 ed è uno dei grandi monumenti del tardo gotico francese.",
    "imageAlt": "Monastero reale di Brou a Bourg-en-Bresse",
    "back": "Torna in Alvernia-Rodano-Alpi",
    "story": "Bourg-en-Bresse sorge nel paesaggio storico della Bresse, in un luogo abitato già in epoca gallica e romana. Nel Medioevo si sviluppò come centro commerciale fortificato sulla strada tra Mâcon e Torino. Nel 1272 la Bresse passò alla Casa di Savoia e Bourg divenne un’importante città di frontiera. Le case a graticcio e l’impianto delle antiche vie del mercato ricordano ancora quel periodo. Il capitolo più singolare della storia cittadina iniziò con Margherita d’Austria, duchessa di Savoia e in seguito reggente dei Paesi Bassi. Dopo la morte del marito Filiberto il Bello, commissionò il monastero reale di Brou come luogo di sepoltura e ambiziosa fondazione artistica. Posò la prima pietra nel 1506; i lavori della chiesa iniziarono nel 1512 e l’intero complesso fu completato nel 1532. I tre chiostri, la ricca scultura in pietra, le vetrate, le tombe monumentali e il tetto policromo in tegole smaltate uniscono influenze fiamminghe e francesi del tardo gotico. Nel XVI secolo Bourg-en-Bresse entrò progressivamente a far parte della Francia e oggi è capoluogo amministrativo del dipartimento dell’Ain. La chiesa di Notre-Dame, le dimore storiche e l’antica farmacia dell’Hôtel-Dieu conservano altri strati della sua memoria."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankrijk",
    "title": "Bourg-en-Bresse – het gotische klooster van Brou en het Savoyaardse erfgoed | Europe Explorer",
    "description": "Ontdek Bourg-en-Bresse in het historische Bresse, waar middeleeuwse Savoyaardse geschiedenis samenkomt met het bijzondere gotische klooster van Brou.",
    "kicker": "Een stad van Savoyaardse geschiedenis en gotische kunst",
    "lead": "Bourg-en-Bresse groeide langs de handelsroutes van het historische Bresse. De straten bewaren sporen van het Savoyaardse verleden en van het bijzondere bouwproject van Margaretha van Oostenrijk.",
    "support": "De kaart voert door het historische centrum, langs het klooster van Brou, vakwerkhuizen, de kerk Notre-Dame en andere plekken uit de stadsgeschiedenis.",
    "cta": "Ontdek Bourg-en-Bresse op de kaart",
    "storyTitle": "Van Savoyaardse grensstad tot het erfgoed van Margaretha van Oostenrijk",
    "factLabel": "Wist je dat?",
    "fact": "Margaretha van Oostenrijk legde op 28 augustus 1506 de eerste steen van het klooster van Brou. Het complex werd in 1532 voltooid en geldt als een van de grote laatgotische monumenten van Frankrijk.",
    "imageAlt": "Koninklijk klooster van Brou in Bourg-en-Bresse",
    "back": "Terug naar Auvergne-Rhône-Alpes",
    "story": "Bourg-en-Bresse ligt in het historische landschap van Bresse, op een plek die al in de Gallische en Romeinse tijd werd bewoond. In de middeleeuwen groeide de plaats uit tot een versterkt handelscentrum aan de route tussen Mâcon en Turijn. In 1272 kwam Bresse in handen van het Huis Savoye en werd Bourg een belangrijke grensstad. Vakwerkhuizen en het patroon van de oude marktstraten herinneren nog aan die periode. Het meest bijzondere hoofdstuk van de stadsgeschiedenis begon met Margaretha van Oostenrijk, hertogin van Savoye en later landvoogdes van de Nederlanden. Na de dood van haar echtgenoot Filibert de Schone liet zij het koninklijke klooster van Brou bouwen als grafmonument en ambitieus kunstwerk. Zij legde de eerste steen in 1506; de bouw van de kerk begon in 1512 en het hele complex werd in 1532 voltooid. De drie kloostergangen, het verfijnde beeldhouwwerk, de glas-in-loodramen, monumentale graftombes en het kleurrijke dak van geglazuurde dakpannen brengen Vlaamse en Franse laatgotische invloeden samen. In de zestiende eeuw werd Bourg-en-Bresse geleidelijk onderdeel van Frankrijk; tegenwoordig is het de bestuurlijke hoofdstad van het departement Ain. Ook de kerk Notre-Dame, historische herenhuizen en de voormalige apotheek van het Hôtel-Dieu bewaren andere lagen van het verleden."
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
