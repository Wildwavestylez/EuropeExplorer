import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/austria/fuschlsee";
const COUNTRY_PATH = "/places/austria";
const DESTINATION_ID = "at-fuschlsee";
const CENTER = { lat: "47.8002", lon: "13.2997", zoom: "13" };
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY_PATH = "/places/austria";
const PHOTO = {
  src: "https://commons.wikimedia.org/wiki/Special:FilePath/Fuschl_am_See_%28DFdB%29.JPG?width=1600",
  filePage: "https://commons.wikimedia.org/wiki/File:Fuschl_am_See_%28DFdB%29.JPG",
  author: "Dein Freund der Baum", license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", width: 1280, height: 853
};
function escapeHtml(value = '') { return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]) }
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "title": "Fuschlsee – smaragdové jezero a alpská příroda | Europe Explorer",
    "description": "Objevte Fuschlsee v Salcbursku: čisté smaragdové jezero, chráněné břehy, okružní stezku, lesy a horské výhledy.",
    "kicker": "Smaragdové jezero v Salzkammergutu",
    "lead": "Fuschlsee je horské jezero s průzračnou vodou, zalesněnými svahy a jen málo zastavěným pobřežím. Jeho přírodní charakter chrání zákaz motorových člunů a síť pěších cest propojuje vodu, lesy i okolní krajinu.",
    "support": "Prohlédněte si jezero, obec Fuschl am See a okolní přírodní krajinu v mapě Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Čistá voda, klidné břehy a okružní cesta kolem jezera",
    "story": "Fuschlsee leží ve východním Flachgau v Salcbursku a patří do oblasti Salzkammergut. Jezero měří přibližně 4,1 kilometru na délku a 0,9 kilometru na šířku, dosahuje maximální hloubky 67,3 metru a leží zhruba 664 metrů nad mořem. Smaragdový odstín vody, omezená zástavba pobřeží a zákaz motorových člunů pomáhají zachovat jeho klidnou atmosféru i vysokou kvalitu vody. Okružní stezka č. 30 vede v délce asi 11 kilometrů převážně podél břehů; u Schloss Fuschl a odtoku Fuschler Ache prochází přírodně cennou oblastí. Na severním břehu nabízí přírodní naučná trasa Fuschl-SEH-Weg místo zvané Waldandacht, kde se otevírají výhledy na jezero. V létě lákají přírodní koupací místa, během roku pak pěší výlety, lesní úseky a horská panoramata. Historicky se jezeru říkalo „Hofküchensee“, protože ryby z něj bývaly určeny pro stůl salcburských arcibiskupů, kteří využívali Schloss Fuschl jako lovecké sídlo.",
    "imageAlt": "Smaragdově modré Fuschlsee obklopené zalesněnými alpskými svahy a loukami",
    "factLabel": "Věděli jste?",
    "fact": "Fuschlsee dosahuje hloubky 67,3 metru a jeho okružní stezka měří přibližně 11 kilometrů.",
    "back": "Zpět na průvodce Rakouskem"
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "title": "Fuschlsee – Smaragdsee und alpine Naturlandschaft | Europe Explorer",
    "description": "Entdecken Sie den Fuschlsee im Salzburger Land: klares smaragdgrünes Wasser, naturnahe Ufer, Rundwanderweg, Wälder und Bergblicke.",
    "kicker": "Smaragdsee im Salzkammergut",
    "lead": "Der Fuschlsee ist ein Alpensee mit klarem Wasser, bewaldeten Hängen und vergleichsweise wenig verbautem Ufer. Das Motorbootverbot bewahrt seine natürliche Atmosphäre, während Wanderwege See, Wälder und die umliegende Landschaft verbinden.",
    "support": "Entdecken Sie den See, Fuschl am See und die umliegende Natur direkt auf der Europe-Explorer-Karte.",
    "cta": "Auf der Karte erkunden",
    "storyTitle": "Klares Wasser, stille Ufer und der Rundweg am See",
    "story": "Der Fuschlsee liegt im östlichen Flachgau des Salzburger Landes und gehört zum Salzkammergut. Er ist etwa 4,1 Kilometer lang, 0,9 Kilometer breit, bis zu 67,3 Meter tief und liegt rund 664 Meter über dem Meer. Seine smaragdgrüne Farbe, die vergleichsweise geringe Uferverbauung und das Verbot von Motorbooten tragen zum ruhigen Charakter und zur hohen Wasserqualität bei. Der Rundweg Nr. 30 führt auf ungefähr 11 Kilometern größtenteils nahe am Ufer entlang; bei Schloss Fuschl und am Abfluss der Fuschler Ache verläuft er durch eine landschaftlich wertvolle Naturschutzregion. Am Nordufer lädt der Naturlehrpfad Fuschl-SEH-Weg zum Entdecken ein, und bei der Waldandacht öffnet sich ein schöner Blick auf den See. Im Sommer bieten natürliche Badeplätze Erholung, während Wanderungen, Waldwege und Bergpanoramen das Gebiet ganzjährig prägen. Historisch wurde der See „Hofküchensee“ genannt: Der Fischfang war für die Tafel der Salzburger Erzbischöfe bestimmt, die Schloss Fuschl als Jagdsitz nutzten.",
    "imageAlt": "Smaragdgrüner Fuschlsee mit bewaldeten Alpenhängen und Wiesen",
    "factLabel": "Schon gewusst?",
    "fact": "Der Fuschlsee ist bis zu 67,3 Meter tief; sein Rundwanderweg ist ungefähr 11 Kilometer lang.",
    "back": "Zurück zum Österreich-Reiseführer"
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "title": "Lake Fuschl – Emerald waters and Alpine nature | Europe Explorer",
    "description": "Discover Lake Fuschl in Salzburg: clear emerald water, natural shores, a lakeside circuit, woodland and mountain views.",
    "kicker": "An emerald lake in the Salzkammergut",
    "lead": "Lake Fuschl is an Alpine lake known for clear water, wooded slopes and a largely natural shoreline. A motorboat ban helps preserve its peaceful character, while walking paths connect the water with forests and surrounding scenery.",
    "support": "Explore the lake, Fuschl am See and the surrounding natural landscape on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "Clear water, quiet shores and a trail around the lake",
    "story": "Lake Fuschl lies in the eastern Flachgau of Salzburg and forms part of the Salzkammergut. It is about 4.1 kilometres long and 0.9 kilometres wide, reaches a maximum depth of 67.3 metres and sits roughly 664 metres above sea level. Its emerald colour, limited shoreline development and motorboat ban help maintain its tranquil atmosphere and high water quality. Circular trail no. 30 covers around 11 kilometres, following the lakeshore for much of the route; near Schloss Fuschl and the outlet of the Fuschler Ache it passes through an attractive nature reserve. On the northern shore, the Fuschl-SEH-Weg nature trail and the Waldandacht resting place offer opportunities to enjoy the landscape and lake views. In summer, natural bathing spots invite visitors to swim, while walks, woodland paths and mountain panoramas make the area appealing throughout the year. In the era when Salzburg’s archbishops used Schloss Fuschl as a hunting lodge, the lake was known as the “Hofküchensee” because its fish were reserved for the archbishop’s table.",
    "imageAlt": "Emerald blue Lake Fuschl surrounded by wooded Alpine slopes and meadows",
    "factLabel": "Did you know?",
    "fact": "Lake Fuschl reaches 67.3 metres in depth, and its circular walking trail is about 11 kilometres long.",
    "back": "Back to the Austria guide"
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "title": "Fuschlsee – Lago esmeralda y naturaleza alpina | Europe Explorer",
    "description": "Descubre el Fuschlsee en Salzburgo: aguas esmeralda y transparentes, orillas naturales, ruta circular, bosques y vistas de montaña.",
    "kicker": "Lago esmeralda en el Salzkammergut",
    "lead": "El Fuschlsee es un lago alpino de aguas claras, laderas boscosas y una orilla poco urbanizada. La prohibición de embarcaciones a motor ayuda a conservar su ambiente tranquilo, mientras los senderos conectan el lago con los bosques y el paisaje circundante.",
    "support": "Explora el lago, Fuschl am See y la naturaleza de los alrededores en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Agua cristalina, orillas tranquilas y sendero alrededor del lago",
    "story": "El Fuschlsee se encuentra en el Flachgau oriental de Salzburgo y forma parte del Salzkammergut. Tiene unos 4,1 kilómetros de longitud y 0,9 de anchura, alcanza una profundidad máxima de 67,3 metros y se sitúa aproximadamente a 664 metros sobre el nivel del mar. Su color esmeralda, la escasa urbanización de las orillas y la prohibición de barcos a motor contribuyen a preservar su tranquilidad y la calidad del agua. La ruta circular número 30 recorre unos 11 kilómetros, en gran parte junto a la orilla; cerca de Schloss Fuschl y de la desembocadura del arroyo Fuschler Ache atraviesa una zona natural protegida de gran atractivo. En la orilla norte, el sendero natural Fuschl-SEH-Weg y el lugar de descanso Waldandacht permiten disfrutar de la naturaleza y las vistas. En verano hay zonas naturales de baño; durante todo el año, senderos, bosques y panorámicas alpinas invitan a explorar. Antiguamente se conocía como «Hofküchensee», pues la pesca se reservaba para la mesa de los arzobispos de Salzburgo, que utilizaban Schloss Fuschl como pabellón de caza.",
    "imageAlt": "Lago Fuschlsee de color esmeralda rodeado de laderas alpinas boscosas y prados",
    "factLabel": "¿Sabías que…?",
    "fact": "El Fuschlsee alcanza 67,3 metros de profundidad y su ruta circular tiene unos 11 kilómetros.",
    "back": "Volver a la guía de Austria"
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "title": "Fuschlsee – Lac émeraude et nature alpine | Europe Explorer",
    "description": "Découvrez le Fuschlsee dans le Salzbourg : eau limpide, rives naturelles, sentier circulaire, forêts et panoramas alpins.",
    "kicker": "Un lac émeraude du Salzkammergut",
    "lead": "Le Fuschlsee est un lac alpin aux eaux claires, bordé de pentes boisées et de rives peu urbanisées. L’interdiction des bateaux à moteur préserve son atmosphère paisible et les sentiers relient le lac aux forêts et aux paysages environnants.",
    "support": "Explorez le lac, Fuschl am See et les paysages naturels alentour sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Eaux limpides, rives paisibles et sentier autour du lac",
    "story": "Le Fuschlsee se situe dans le Flachgau oriental du Land de Salzbourg et fait partie du Salzkammergut. Il mesure environ 4,1 kilomètres de long et 0,9 kilomètre de large, atteint 67,3 mètres de profondeur maximale et se trouve à quelque 664 mètres d’altitude. Sa couleur émeraude, la faible urbanisation de ses rives et l’interdiction des bateaux à moteur contribuent à préserver son calme et la qualité de son eau. Le circuit pédestre no 30 parcourt environ 11 kilomètres, en longeant le rivage sur la majeure partie du trajet ; près du Schloss Fuschl et de l’embouchure de la Fuschler Ache, il traverse une zone naturelle protégée. Sur la rive nord, le sentier naturel Fuschl-SEH-Weg et le lieu de repos Waldandacht invitent à contempler le paysage. En été, des zones de baignade naturelles attirent les visiteurs ; toute l’année, promenades, forêts et panoramas alpins caractérisent la région. À l’époque où les archevêques de Salzbourg utilisaient Schloss Fuschl comme pavillon de chasse, le lac était surnommé « Hofküchensee », car ses poissons étaient réservés à leur table.",
    "imageAlt": "Lac Fuschlsee aux eaux émeraude entouré de versants alpins boisés et de prairies",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Fuschlsee atteint 67,3 mètres de profondeur et son sentier circulaire mesure environ 11 kilomètres.",
    "back": "Retour au guide de l’Autriche"
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "title": "Fuschlsee – Lago smeraldo e natura alpina | Europe Explorer",
    "description": "Scopri il Fuschlsee nel Salisburghese: acqua limpida color smeraldo, rive naturali, percorso circolare, boschi e panorami alpini.",
    "kicker": "Un lago smeraldo nel Salzkammergut",
    "lead": "Il Fuschlsee è un lago alpino dalle acque limpide, circondato da pendii boscosi e rive poco edificate. Il divieto di motoscafi ne protegge l’atmosfera tranquilla, mentre i sentieri collegano il lago ai boschi e al paesaggio circostante.",
    "support": "Esplora il lago, Fuschl am See e la natura circostante sulla mappa di Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Acque limpide, rive tranquille e sentiero attorno al lago",
    "story": "Il Fuschlsee si trova nel Flachgau orientale del Salisburghese e fa parte del Salzkammergut. È lungo circa 4,1 chilometri e largo 0,9, raggiunge una profondità massima di 67,3 metri e si trova a circa 664 metri sul livello del mare. Il colore smeraldo, la limitata urbanizzazione delle rive e il divieto di motoscafi aiutano a preservare la tranquillità e l’elevata qualità dell’acqua. Il percorso circolare n. 30 si estende per circa 11 chilometri e segue in gran parte la riva; vicino a Schloss Fuschl e allo sbocco del torrente Fuschler Ache attraversa una zona naturale protetta. Sulla sponda settentrionale, il sentiero naturalistico Fuschl-SEH-Weg e il punto di sosta Waldandacht offrono occasioni per ammirare il paesaggio. In estate si può fare il bagno in aree naturali; tutto l’anno invitano passeggiate, boschi e panorami alpini. Un tempo il lago era chiamato «Hofküchensee», perché il pescato era riservato alla tavola degli arcivescovi di Salisburgo, che usavano Schloss Fuschl come residenza di caccia.",
    "imageAlt": "Lago Fuschlsee color smeraldo circondato da pendii alpini boscosi e prati",
    "factLabel": "Lo sapevi?",
    "fact": "Il Fuschlsee raggiunge 67,3 metri di profondità e il suo percorso circolare è lungo circa 11 chilometri.",
    "back": "Torna alla guida dell’Austria"
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "title": "Fuschlsee – Smaragdmeer en alpiene natuur | Europe Explorer",
    "description": "Ontdek de Fuschlsee in Salzburg: helder smaragdgroen water, natuurlijke oevers, een rondwandeling, bossen en berguitzichten.",
    "kicker": "Smaragdmeer in het Salzkammergut",
    "lead": "De Fuschlsee is een Alpenmeer met helder water, beboste hellingen en een grotendeels natuurlijke oever. Het verbod op motorboten beschermt de rustige sfeer; wandelpaden verbinden het meer met bossen en het omliggende landschap.",
    "support": "Verken het meer, Fuschl am See en de omliggende natuur op de Europe Explorer-kaart.",
    "cta": "Verkennen op de kaart",
    "storyTitle": "Helder water, rustige oevers en een wandelroute rond het meer",
    "story": "De Fuschlsee ligt in het oostelijke Flachgau van Salzburg en maakt deel uit van het Salzkammergut. Het meer is ongeveer 4,1 kilometer lang en 0,9 kilometer breed, heeft een maximale diepte van 67,3 meter en ligt circa 664 meter boven zeeniveau. De smaragdgroene kleur, beperkte bebouwing langs de oevers en het verbod op motorboten helpen de rustige sfeer en hoge waterkwaliteit te behouden. Rondwandeling nr. 30 is ongeveer 11 kilometer lang en loopt grotendeels langs de oever; bij Schloss Fuschl en de uitmonding van de Fuschler Ache voert de route door een aantrekkelijk natuurgebied. Aan de noordelijke oever nodigen het natuurpad Fuschl-SEH-Weg en de rustplek Waldandacht uit om van het landschap te genieten. In de zomer zijn er natuurlijke zwemplekken; het hele jaar door trekken wandelpaden, bossen en Alpenpanorama’s bezoekers aan. Vroeger werd het meer «Hofküchensee» genoemd, omdat de visvangst bestemd was voor de tafel van de aartsbisschoppen van Salzburg, die Schloss Fuschl als jachtslot gebruikten.",
    "imageAlt": "Smaragdgroene Fuschlsee omringd door beboste Alpenhellingen en groene weiden",
    "factLabel": "Wist je dat?",
    "fact": "De Fuschlsee is maximaal 67,3 meter diep en de rondwandeling is ongeveer 11 kilometer lang.",
    "back": "Terug naar de Oostenrijk-gids"
  }
};
function mapUrl(lang) { return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString() }
export async function onRequestGet({ params }) {
 const lang = String(params.lang || '').toLowerCase();
 if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
 const t = LANGS[lang], canonical = SITE + '/' + lang + SLUG;
 const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\\n');
 const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('');
 const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><span aria-current="page">Fuschlsee</span></nav>';
 const jsonLd = [{ '@context':'https://schema.org', '@type':'TouristAttraction', name:'Fuschlsee', containedInPlace:{ '@type':'AdministrativeArea', name:'Salzburg, Austria' }, description:t.description, url:canonical, geo:{ '@type':'GeoCoordinates', latitude:47.8002, longitude:13.2997 } }, { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[{ '@type':'ListItem', position:1, name:t.country, item:SITE+'/'+lang+COUNTRY_PATH },{ '@type':'ListItem', position:2, name:'Fuschlsee', item:canonical }] }];
 const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID);
 const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Fuschlsee</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="853" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`;
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
