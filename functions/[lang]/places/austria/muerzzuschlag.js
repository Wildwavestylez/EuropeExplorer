import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/muerzzuschlag'
const DESTINATION_ID = 'at-muerzzuschlag'
const CENTER = { lat: '47.606000', lon: '15.673000', zoom: '16' }
// This town-centre view keeps the Brahms-Haus and the historic railway quarter within reach.
const SUPPORTED = ["cs","de","en","es","fr","it","nl"]
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/e/e5/M%C3%BCrzzuschlag_-_S%C3%BCdbahnmuseum.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:M%C3%BCrzzuschlag_-_S%C3%BCdbahnmuseum.JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 4480,
  "height": 2836
}
function escapeHtml(value = '') { return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]) }
function escapeHtml(value = '') { return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]) }
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Mürzzuschlag – železniční dědictví Semmeringu a ocelářská historie | Europe Explorer",
    "description": "Poznejte Mürzzuschlag ve Štýrsku: světové dědictví Semmeringské dráhy, muzeum Südbahn, Brahmsův odkaz a průmyslovou minulost.",
    "kicker": "Město železnice a oceli v údolí Mürz",
    "lead": "Mürzzuschlag leží u severního portálu Semmeringské dráhy, jedné z nejslavnějších horských železnic Evropy. Jeho příběh spojuje železářství, ocelářství i hudbu Johannesa Brahmse.",
    "support": "Prozkoumejte historické centrum, železniční muzeum i místa spojená s Brahmsem na mapě Europe Exploreru.",
    "cta": "Prozkoumat Mürzzuschlag na mapě",
    "storyTitle": "Město, kde se potkává ocel, hudba a horská železnice",
    "factLabel": "Věděli jste?",
    "fact": "Mürzzuschlag získal městská práva roku 1923; Semmeringská dráha byla zapsána na seznam UNESCO v roce 1998.",
    "imageAlt": "Budova muzea Südbahn v Mürzzuschlagu, věnovaného historii Semmeringské dráhy.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti bez ohledu na státní hranice.",
    "distance": "cca",
    "back": "Zpět do Štýrska",
    "tag": "MAPA OBJEVOVÁNÍ",
    "story": "Mürzzuschlag vyrostl v údolí řeky Mürz a roku 1227 se objevuje v básni Ulricha von Liechtensteina. Roku 1360 získalo železné právo, které mu vyhradilo výrobu drobného železného zboží mezi Leobenem a Semmeringem. Staré hamry později proměnil Johann H. A. Bleckmann v ocelářský podnik; roku 1912 zde byl vyvinut raný typ nerezové oceli. Město má ale i výraznou kulturní stopu. Johannes Brahms zde během pobytů v letech 1884 a 1885 dokončil svou Čtvrtou symfonii a jeho dům dnes připomíná muzeum. Nejvíce Mürzzuschlag utvářela železnice: horská trať přes Semmering, otevřená roku 1854, přinesla do údolí novou éru cestování. Její viadukty, tunely a technická řešení jsou součástí světového dědictví UNESCO. V bývalých železničních halách na příběh navazuje muzeum Südbahn."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Mürzzuschlag – Semmeringbahn, Eisenbahnerbe und Stahlgeschichte | Europe Explorer",
    "description": "Entdecken Sie Mürzzuschlag in der Steiermark: UNESCO-Welterbe Semmeringbahn, SÜDBAHN Museum, Brahms und Industriegeschichte.",
    "kicker": "Eisenbahn- und Stahlstadt im Mürztal",
    "lead": "Mürzzuschlag liegt am Nordportal der Semmeringbahn, einer der berühmtesten Gebirgsstrecken Europas. Die Stadt verbindet Eisenverarbeitung, Stahlindustrie und die Musikgeschichte von Johannes Brahms.",
    "support": "Entdecken Sie die Altstadt, das Eisenbahnmuseum und die Orte von Brahms auf der Europe-Explorer-Karte.",
    "cta": "Mürzzuschlag auf der Karte entdecken",
    "storyTitle": "Wo Stahl, Musik und Gebirgsbahn zusammenkommen",
    "factLabel": "Schon gewusst?",
    "fact": "Mürzzuschlag erhielt 1923 das Stadtrecht; die Semmeringbahn gehört seit 1998 zum UNESCO-Welterbe.",
    "imageAlt": "Das Gebäude des SÜDBAHN Museums in Mürzzuschlag, das der Geschichte der Semmeringbahn gewidmet ist.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen anderen Ziele nach Luftlinienentfernung, unabhängig von Staatsgrenzen.",
    "distance": "ca.",
    "back": "Zurück in die Steiermark",
    "tag": "ENTDECKUNGSKARTE",
    "story": "Mürzzuschlag entstand im Tal der Mürz und wird 1227 in einem Gedicht Ulrichs von Liechtenstein erwähnt. 1360 erhielt der Ort das Eisenrecht für kleine Eisenwaren zwischen Leoben und dem Semmering. Johann H. A. Bleckmann entwickelte die alten Hammerwerke später zu einem Stahlbetrieb; 1912 wurde hier ein früher rostfreier Stahl hergestellt. Johannes Brahms verbrachte hier die Sommer 1884 und 1885 und vollendete seine Vierte Symphonie. Das Brahms-Museum erinnert daran. Am stärksten prägte die Eisenbahn den Ort: Die 1854 eröffnete Gebirgsbahn über den Semmering brachte eine neue Ära des Reisens ins Mürztal. Ihre Viadukte, Tunnel und technischen Bauwerke gehören zum UNESCO-Welterbe. Das SÜDBAHN Museum erzählt die Geschichte in früheren Bahnhallen weiter."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Mürzzuschlag – Semmering Railway heritage and steelmaking history | Europe Explorer",
    "description": "Discover Mürzzuschlag in Styria: the UNESCO-listed Semmering Railway, the SÜDBAHN Museum, Brahms and the town’s industrial past.",
    "kicker": "A railway and steel town in the Mürz valley",
    "lead": "Mürzzuschlag stands at the northern gateway to the Semmering Railway, one of Europe’s best-known mountain lines. Its story brings together ironworking, steelmaking and the music of Johannes Brahms.",
    "support": "Explore the historic centre, railway museum and Brahms connections with the Europe Explorer map.",
    "cta": "Explore Mürzzuschlag on the map",
    "storyTitle": "Where steel, music and a mountain railway meet",
    "factLabel": "Did you know?",
    "fact": "Mürzzuschlag received town rights in 1923; the Semmering Railway joined the UNESCO World Heritage List in 1998.",
    "imageAlt": "The SÜDBAHN Museum building in Mürzzuschlag, dedicated to the history of the Semmering Railway.",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of national borders.",
    "distance": "approx.",
    "back": "Back to Styria",
    "tag": "DISCOVERY MAP",
    "story": "Mürzzuschlag grew in the Mürz valley and appears in a poem by Ulrich von Liechtenstein in 1227. In 1360 it received an iron-working privilege for small goods between Leoben and the Semmering. Johann H. A. Bleckmann later developed the old hammer mills into a steelworks; an early form of stainless steel was produced here in 1912. The town also has a cultural story: Johannes Brahms spent the summers of 1884 and 1885 here and completed his Fourth Symphony. The Brahms Museum recalls that connection. Yet railways shaped Mürzzuschlag most profoundly. Opened in 1854, the mountain line across the Semmering brought a new age of travel to the valley. Its viaducts, tunnels and engineering works are part of UNESCO World Heritage. The SÜDBAHN Museum continues the story in former railway halls."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Mürzzuschlag – patrimonio ferroviario del Semmering e pasado siderúrgico | Europe Explorer",
    "description": "Descubre Mürzzuschlag, en Estiria: el ferrocarril del Semmering, Patrimonio Mundial de la UNESCO, el Museo SÜDBAHN y Brahms.",
    "kicker": "Ciudad ferroviaria y siderúrgica en el valle del Mürz",
    "lead": "Mürzzuschlag se encuentra en la entrada norte del ferrocarril del Semmering, una de las grandes rutas de montaña de Europa. Su historia une el hierro, la industria del acero y la música de Johannes Brahms.",
    "support": "Explora el casco histórico, el museo ferroviario y los lugares de Brahms en el mapa de Europe Explorer.",
    "cta": "Explorar Mürzzuschlag en el mapa",
    "storyTitle": "Donde se encuentran el acero, la música y el ferrocarril alpino",
    "factLabel": "¿Sabías que…?",
    "fact": "Mürzzuschlag obtuvo derechos de ciudad en 1923; el ferrocarril del Semmering es Patrimonio Mundial desde 1998.",
    "imageAlt": "Edificio del Museo SÜDBAHN en Mürzzuschlag, dedicado a la historia del ferrocarril del Semmering.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras nacionales.",
    "distance": "aprox.",
    "back": "Volver a Estiria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "Mürzzuschlag creció en el valle del Mürz y aparece en un poema de Ulrich von Liechtenstein de 1227. En 1360 recibió un privilegio para producir pequeños artículos de hierro entre Leoben y el Semmering. Johann H. A. Bleckmann convirtió después los antiguos martinetes en una empresa metalúrgica; en 1912 se produjo aquí un temprano acero inoxidable. Johannes Brahms pasó aquí los veranos de 1884 y 1885 y terminó su Cuarta sinfonía. El Museo Brahms recuerda ese vínculo. Sin embargo, el ferrocarril marcó Mürzzuschlag más profundamente. Inaugurada en 1854, la línea de montaña sobre el Semmering abrió una nueva era de viajes por el valle. Sus viaductos, túneles y obras técnicas forman parte del Patrimonio Mundial de la UNESCO. El Museo SÜDBAHN continúa la historia en antiguas naves ferroviarias."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Mürzzuschlag – patrimoine ferroviaire du Semmering et histoire de l’acier | Europe Explorer",
    "description": "Découvrez Mürzzuschlag en Styrie : la ligne du Semmering classée par l’UNESCO, le musée SÜDBAHN, Brahms et l’histoire industrielle.",
    "kicker": "Ville du rail et de l’acier dans la vallée de la Mürz",
    "lead": "Mürzzuschlag se trouve à l’entrée nord de la ligne du Semmering, l’une des grandes voies ferrées de montagne d’Europe. Son histoire associe travail du fer, industrie sidérurgique et musique de Johannes Brahms.",
    "support": "Explorez le centre historique, le musée ferroviaire et les lieux liés à Brahms sur la carte Europe Explorer.",
    "cta": "Explorer Mürzzuschlag sur la carte",
    "storyTitle": "Là où se rencontrent acier, musique et chemin de fer alpin",
    "factLabel": "Le saviez-vous ?",
    "fact": "Mürzzuschlag obtint le statut de ville en 1923 ; la ligne du Semmering est inscrite à l’UNESCO depuis 1998.",
    "imageAlt": "Le bâtiment du musée SÜDBAHN à Mürzzuschlag, consacré à l’histoire de la ligne du Semmering.",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières nationales.",
    "distance": "env.",
    "back": "Retour en Styrie",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Mürzzuschlag s’est développé dans la vallée de la Mürz et apparaît en 1227 dans un poème d’Ulrich von Liechtenstein. En 1360, la localité obtint un privilège pour fabriquer de petits objets en fer entre Leoben et le Semmering. Johann H. A. Bleckmann transforma ensuite les anciens martinets en aciérie ; un acier inoxydable précurseur y fut produit en 1912. Johannes Brahms y séjourna durant les étés 1884 et 1885 et y acheva sa Quatrième Symphonie. Le musée Brahms rappelle ce lien. Mais le chemin de fer a marqué Mürzzuschlag plus profondément. Inaugurée en 1854, la ligne de montagne du Semmering ouvrit une nouvelle ère des voyages. Ses viaducs, tunnels et ouvrages techniques font partie du patrimoine mondial de l’UNESCO. Le musée SÜDBAHN poursuit ce récit dans d’anciennes halles ferroviaires."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Mürzzuschlag – patrimonio ferroviario del Semmering e storia dell’acciaio | Europe Explorer",
    "description": "Scopri Mürzzuschlag in Stiria: la ferrovia del Semmering patrimonio UNESCO, il museo SÜDBAHN, Brahms e il passato industriale.",
    "kicker": "Città ferroviaria e siderurgica nella valle della Mürz",
    "lead": "Mürzzuschlag sorge all’ingresso settentrionale della ferrovia del Semmering, una delle più celebri linee alpine d’Europa. La sua storia intreccia lavorazione del ferro, industria siderurgica e musica di Johannes Brahms.",
    "support": "Esplora il centro storico, il museo ferroviario e i luoghi di Brahms con la mappa di Europe Explorer.",
    "cta": "Esplora Mürzzuschlag sulla mappa",
    "storyTitle": "Dove si incontrano acciaio, musica e ferrovia alpina",
    "factLabel": "Lo sapevi?",
    "fact": "Mürzzuschlag ottenne i diritti di città nel 1923; la ferrovia del Semmering è patrimonio UNESCO dal 1998.",
    "imageAlt": "L’edificio del museo SÜDBAHN a Mürzzuschlag, dedicato alla storia della ferrovia del Semmering.",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, senza considerare i confini nazionali.",
    "distance": "ca.",
    "back": "Torna in Stiria",
    "tag": "MAPPA DI SCOPERTA",
    "story": "Mürzzuschlag si sviluppò nella valle della Mürz ed è citata nel 1227 in un poema di Ulrich von Liechtenstein. Nel 1360 ottenne il privilegio di produrre piccoli manufatti in ferro tra Leoben e il Semmering. Johann H. A. Bleckmann trasformò poi le antiche fucine in un’acciaieria; nel 1912 qui fu prodotto un primo tipo di acciaio inossidabile. Johannes Brahms vi trascorse le estati del 1884 e 1885, completando la sua Quarta Sinfonia. Il Museo Brahms ricorda quel legame. Ma fu soprattutto la ferrovia a plasmare Mürzzuschlag. Inaugurata nel 1854, la linea di montagna sul Semmering aprì una nuova era dei viaggi. Viadotti, gallerie e opere tecniche fanno parte del Patrimonio mondiale UNESCO. Il museo SÜDBAHN continua il racconto nelle ex rimesse ferroviarie."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Mürzzuschlag – spoorwegerfgoed van de Semmering en staalgeschiedenis | Europe Explorer",
    "description": "Ontdek Mürzzuschlag in Stiermarken: de Semmeringspoorlijn, UNESCO-werelderfgoed, het SÜDBAHN Museum, Brahms en het industriële verleden.",
    "kicker": "Spoorweg- en staalstad in het Mürztal",
    "lead": "Mürzzuschlag ligt aan de noordelijke toegang tot de Semmeringspoorlijn, een van Europa’s bekendste bergspoorwegen. De geschiedenis verbindt ijzerbewerking, staalindustrie en de muziek van Johannes Brahms.",
    "support": "Verken het historische centrum, het spoorwegmuseum en de plekken van Brahms met de kaart van Europe Explorer.",
    "cta": "Ontdek Mürzzuschlag op de kaart",
    "storyTitle": "Waar staal, muziek en een bergspoorweg samenkomen",
    "factLabel": "Wist je dat?",
    "fact": "Mürzzuschlag kreeg in 1923 stadsrechten; de Semmeringspoorlijn staat sinds 1998 op de UNESCO-Werelderfgoedlijst.",
    "imageAlt": "Het gebouw van het SÜDBAHN Museum in Mürzzuschlag, gewijd aan de geschiedenis van de Semmeringspoorlijn.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht andere dichtstbijzijnde bestemmingen in vogelvlucht, ongeacht landsgrenzen.",
    "distance": "ca.",
    "back": "Terug naar Stiermarken",
    "tag": "ONTDEKKINGSKAART",
    "story": "Mürzzuschlag groeide in het dal van de Mürz en wordt in 1227 genoemd in een gedicht van Ulrich von Liechtenstein. In 1360 kreeg de plaats het ijzerrecht voor kleine ijzerwaren tussen Leoben en de Semmering. Johann H. A. Bleckmann bouwde de oude hamermolens later uit tot een staalbedrijf; in 1912 werd hier een vroege vorm van roestvrij staal gemaakt. Johannes Brahms verbleef hier in de zomers van 1884 en 1885 en voltooide er zijn Vierde symfonie. Het Brahms Museum herinnert daaraan. Toch vormde vooral de spoorweg Mürzzuschlag. De bergspoorlijn over de Semmering opende in 1854 een nieuw reistijdperk in het Mürztal. De viaducten, tunnels en technische bouwwerken behoren tot het UNESCO-werelderfgoed. Het SÜDBAHN Museum vertelt dit verhaal verder in voormalige spoorweghallen."
  }
}
function mapUrl(lang) { return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString() }
export async function onRequestGet({ params }) {
 const lang = String(params.lang || '').toLowerCase()
 if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
 const t = LANGS[lang], canonical = SITE + '/' + lang + SLUG
 const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
 const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
 const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Mürzzuschlag</span></nav>'
 const jsonLd = [
  { '@context': 'https://schema.org', '@type': 'City', name: 'Mürzzuschlag', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.60535, longitude: 15.67238 } },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
   { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
   { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
   { '@type': 'ListItem', position: 3, name: 'Mürzzuschlag', item: canonical }
  ] }
 ]
 const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
 const html = `<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Mürzzuschlag</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back === 'Zurück in die Steiermark' ? 'Zurück zu Europe Explorer' : t.back === 'Back to Styria' ? 'Back to Europe Explorer' : t.back === 'Volver a Estiria' ? 'Volver a Europe Explorer' : t.back === 'Retour en Styrie' ? 'Retour à Europe Explorer' : t.back === 'Torna in Stiria' ? 'Torna a Europe Explorer' : t.back === 'Terug naar Stiermarken' ? 'Terug naar Europe Explorer' : 'Zpět na Europe Explorer')} ↗</a></footer>
</div></body></html>`
 return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
