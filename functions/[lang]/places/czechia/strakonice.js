import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationRelated } from '../../../_lib/destination-related.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/strakonice'
const NAME = 'Strakonice'
// The map and registry focus on the castle at the confluence of the Otava and Volyňka.
const CENTER = { lat: '49.25816', lon: '13.90104', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Strakonice_hrad_W_2018.jpg/1280px-Strakonice_hrad_W_2018.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Strakonice_hrad_W_2018.jpg',
  author: 'Draceane',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION = {
  cs: 'Jižní Čechy', de: 'Südböhmen', en: 'South Bohemia',
  es: 'Bohemia del Sur', fr: 'Bohême du Sud',
  it: 'Boemia meridionale', nl: 'Zuid-Bohemen'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Strakonice – hrad maltézských rytířů a město dudácké tradice | Europe Explorer',
    description: 'Poznejte Strakonice: středověký hrad nad soutokem Otavy a Volyňky, příběh maltézských rytířů a dudáckou tradici Pootaví.',
    kicker: 'Město, kde se potkává hrad, řeky a dudácká tradice',
    lead: 'Strakonice vyrostly u soutoku Otavy a Volyňky pod hradem, který po staletí spojoval příběhy šlechtického rodu Bavorů a maltézských rytířů. Město si dodnes uchovává osobitou hudební tradici, díky níž se mu říká dudácké.',
    support: 'Na mapě Europe Exploreru můžete prozkoumat strakonický hrad, historické centrum i místa podél obou řek.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Hrad, který po staletí spojoval dva světy',
    story: 'Příběh Strakonic je úzce spojený s hradem na skalním ostrohu nad soutokem Otavy a Volyňky. Už kolem roku 1243 zdejší palác sdíleli světští páni Bavorové ze Strakonic a johanité, členové rytířského řádu svatého Jana Jeruzalémského. Na počátku 15. století získal řád celý hrad a roku 1402 se Strakonice dostaly do církevního vlastnictví. Jeho velkopřevorství zde sídlilo až do roku 1693 a řád si k městu uchoval majetkové vazby ještě dlouho poté. Samotné město získalo městská práva roku 1367. V hradním areálu se potkávají různé stavební vrstvy: gotický kostel sv. Prokopa, věž Rumpál, kapitulní síň a ambity s cennými nástěnnými malbami i renesanční věž Jelenka. Dnes zde sídlí Muzeum středního Pootaví, založené roku 1894. Jeho dudácká expozice připomíná tradici, která je pro Strakonicko typická po generace; muzeum uchovává největší sbírku dud ve střední Evropě. Strakonice tak nejsou jen městem s výraznou hradní dominantou, ale místem, kde se středověká církevní a šlechtická historie přirozeně prolíná s živou lidovou kulturou.',
    factLabel: 'Věděli jste?',
    fact: 'Muzeum středního Pootaví ve strakonickém hradě uchovává největší sbírku dud ve střední Evropě.',
    imageAlt: 'Západní pohled na strakonický hrad s gotickou věží Rumpál',
    back: 'Zpět na Českou republiku'
  },
  de: {
    locale: 'de_DE',
    title: 'Strakonice – die Burg des Malteserordens und die Tradition der Dudelsäcke | Europe Explorer',
    description: 'Entdecken Sie Strakonice: die mittelalterliche Burg am Zusammenfluss von Otava und Volyňka, die Geschichte des Malteserordens und die Dudelsacktradition.',
    kicker: 'Eine Stadt zwischen Burg, Flüssen und Dudelsacktradition',
    lead: 'Strakonice entstand am Zusammenfluss von Otava und Volyňka unterhalb einer Burg, die jahrhundertelang die Geschichte der Herren von Bavor und des Malteserordens verband. Bis heute prägt eine besondere Dudelsacktradition das kulturelle Leben der Stadt.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte die Burg Strakonice, die historische Altstadt und die Ufer beider Flüsse.',
    cta: 'Auf der Karte entdecken',
    storyTitle: 'Eine Burg, die zwei Welten miteinander verband',
    story: 'Die Geschichte von Strakonice ist eng mit der Burg auf dem Felsvorsprung über dem Zusammenfluss von Otava und Volyňka verbunden. Bereits um 1243 wurde der dortige Palast sowohl von den weltlichen Herren von Bavor als auch von den Johannitern, einem Ritterorden des heiligen Johannes, genutzt. Zu Beginn des 15. Jahrhunderts gelangte die gesamte Burg in den Besitz des Ordens; 1402 kam Strakonice unter kirchliche Herrschaft. Der Großprioriatssitz blieb bis 1693 hier, und die Verbindung des Ordens zur Stadt reichte noch weit darüber hinaus. Stadtrechte erhielt Strakonice 1367. Im Burgareal begegnen sich mehrere Bauperioden: die gotische St.-Prokop-Kirche, der Turm Rumpál, der Kapitelsaal und Kreuzgang mit wertvollen Wandmalereien sowie der Renaissance-Turm Jelenka. Heute beherbergt die Burg das 1894 gegründete Museum der mittleren Otava-Region. Seine Dudelsackausstellung erinnert an eine Musiktradition, die das Umland seit Generationen prägt; das Museum bewahrt die größte Dudelsacksammlung Mitteleuropas. Strakonice ist damit nicht nur eine Stadt mit einer markanten Burg, sondern ein Ort, an dem sich mittelalterliche Adels- und Ordensgeschichte mit lebendiger Volkskultur verbindet.',
    factLabel: 'Schon gewusst?',
    fact: 'Das Museum der mittleren Otava-Region in der Burg Strakonice bewahrt die größte Dudelsacksammlung Mitteleuropas.',
    imageAlt: 'Westansicht der Burg Strakonice mit dem gotischen Turm Rumpál',
    back: 'Zurück zu Tschechien'
  },
  en: {
    locale: 'en_US',
    title: 'Strakonice – the castle of the Knights of Malta and a town of bagpipe tradition | Europe Explorer',
    description: 'Discover Strakonice: its medieval castle above the Otava and Volyňka confluence, the history of the Knights of Malta and its distinctive bagpipe tradition.',
    kicker: 'A town of castles, rivers and bagpipes',
    lead: 'Strakonice grew where the Otava and Volyňka rivers meet, beneath a castle whose story links the noble Bavor family with the Knights of Malta. The town also preserves a distinctive musical heritage that has made bagpipes part of its identity.',
    support: 'Explore Strakonice Castle, the historic centre and places along both rivers on the Europe Explorer map.',
    cta: 'Explore on the map',
    storyTitle: 'A castle that brought two worlds together',
    story: 'The story of Strakonice is closely tied to the castle on a rocky spur above the meeting point of the Otava and Volyňka rivers. By around 1243, its palace was shared by the secular Lords of Bavor of Strakonice and the Hospitallers, members of the Order of Saint John of Jerusalem. By the early 15th century the order had gained the entire castle, and in 1402 Strakonice came under ecclesiastical ownership. The order’s Grand Priory remained based here until 1693, while its property ties to the town continued much longer. Strakonice itself received town rights in 1367. The castle complex brings together several architectural periods: the Gothic Church of St Procopius, Rumpál Tower, a chapter hall and cloister with valuable wall paintings, as well as the Renaissance Jelenka Tower. Today the castle houses the Museum of the Central Otava Region, founded in 1894. Its bagpipe exhibition celebrates a musical tradition that has shaped the wider region for generations; the museum holds the largest collection of bagpipes in Central Europe. Strakonice is therefore more than a town with a striking castle: it is a place where medieval noble and religious history meets a living folk tradition.',
    factLabel: 'Did you know?',
    fact: 'The Museum of the Central Otava Region in Strakonice Castle holds the largest collection of bagpipes in Central Europe.',
    imageAlt: 'Western view of Strakonice Castle with its Gothic Rumpál Tower',
    back: 'Back to Czechia'
  },
  es: {
    locale: 'es_ES',
    title: 'Strakonice – el castillo de los Caballeros de Malta y la tradición de las gaitas | Europe Explorer',
    description: 'Descubre Strakonice: su castillo medieval en la confluencia del Otava y el Volyňka, la historia de los Caballeros de Malta y su tradición gaitera.',
    kicker: 'Una ciudad de castillo, ríos y gaitas',
    lead: 'Strakonice creció donde se unen los ríos Otava y Volyňka, bajo un castillo que enlaza la historia de la familia noble de los Bavor con la Orden de Malta. La ciudad conserva además una tradición musical muy particular, ligada a la gaita.',
    support: 'Explora en el mapa de Europe Explorer el castillo de Strakonice, el centro histórico y las orillas de ambos ríos.',
    cta: 'Explorar en el mapa',
    storyTitle: 'Un castillo que unió dos mundos',
    story: 'La historia de Strakonice está estrechamente ligada al castillo situado sobre un espolón rocoso en la confluencia de los ríos Otava y Volyňka. Hacia 1243, el palacio era compartido por los señores laicos de la familia Bavor y los hospitalarios, miembros de la Orden de San Juan de Jerusalén. A comienzos del siglo XV, la orden obtuvo el castillo entero y, en 1402, Strakonice pasó a manos eclesiásticas. El gran priorato permaneció en la ciudad hasta 1693, aunque los vínculos patrimoniales de la orden continuaron durante mucho más tiempo. Strakonice recibió sus derechos municipales en 1367. En el recinto del castillo conviven varias etapas arquitectónicas: la iglesia gótica de San Procopio, la torre Rumpál, la sala capitular y el claustro con valiosas pinturas murales, además de la torre renacentista Jelenka. Hoy el castillo alberga el Museo de la Región del Otava Medio, fundado en 1894. Su exposición de gaitas recuerda una tradición musical que caracteriza la región desde hace generaciones; el museo conserva la mayor colección de gaitas de Europa Central. Strakonice es, por tanto, mucho más que una ciudad con un castillo destacado: es un lugar donde la historia medieval de la nobleza y las órdenes religiosas se encuentra con una cultura popular viva.',
    factLabel: '¿Sabías que…?',
    fact: 'El Museo de la Región del Otava Medio, en el castillo de Strakonice, conserva la mayor colección de gaitas de Europa Central.',
    imageAlt: 'Vista occidental del castillo de Strakonice con la torre gótica Rumpál',
    back: 'Volver a Chequia'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Strakonice – le château des chevaliers de Malte et la tradition de la cornemuse | Europe Explorer',
    description: 'Découvrez Strakonice : son château médiéval au confluent de l’Otava et de la Volyňka, l’histoire des chevaliers de Malte et sa tradition de cornemuse.',
    kicker: 'Une ville de château, de rivières et de cornemuses',
    lead: 'Strakonice s’est développée au confluent de l’Otava et de la Volyňka, sous un château dont l’histoire unit la famille noble des Bavor et l’ordre de Malte. La ville conserve également une tradition musicale singulière liée à la cornemuse.',
    support: 'Explorez sur la carte Europe Explorer le château de Strakonice, le centre historique et les rives des deux rivières.',
    cta: 'Explorer sur la carte',
    storyTitle: 'Un château qui a réuni deux mondes',
    story: 'L’histoire de Strakonice est étroitement liée au château établi sur un promontoire rocheux dominant la confluence de l’Otava et de la Volyňka. Vers 1243, le palais était partagé entre les seigneurs laïcs de la famille Bavor et les Hospitaliers, membres de l’ordre de Saint-Jean de Jérusalem. Au début du XVe siècle, l’ordre obtint l’ensemble du château et, en 1402, Strakonice passa sous autorité ecclésiastique. Le grand prieuré demeura dans la ville jusqu’en 1693, tandis que les liens patrimoniaux de l’ordre se prolongèrent bien au-delà. Strakonice reçut ses franchises urbaines en 1367. Le château réunit plusieurs périodes architecturales : l’église gothique Saint-Procope, la tour Rumpál, la salle capitulaire et le cloître ornés de précieuses peintures murales, ainsi que la tour Renaissance Jelenka. Le château abrite aujourd’hui le Musée de la moyenne vallée de l’Otava, fondé en 1894. Son exposition consacrée à la cornemuse rappelle une tradition musicale qui caractérise la région depuis des générations ; le musée conserve la plus grande collection de cornemuses d’Europe centrale. Strakonice est donc bien plus qu’une ville dominée par un château remarquable : c’est un lieu où l’histoire médiévale des seigneurs et des ordres religieux rencontre une culture populaire vivante.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Le Musée de la moyenne vallée de l’Otava, installé dans le château de Strakonice, conserve la plus grande collection de cornemuses d’Europe centrale.',
    imageAlt: 'Vue occidentale du château de Strakonice avec la tour gothique Rumpál',
    back: 'Retour en Tchéquie'
  },
  it: {
    locale: 'it_IT',
    title: 'Strakonice – il castello dei Cavalieri di Malta e la tradizione delle cornamuse | Europe Explorer',
    description: 'Scopri Strakonice: il castello medievale alla confluenza di Otava e Volyňka, la storia dei Cavalieri di Malta e la tradizione delle cornamuse.',
    kicker: 'Una città di castello, fiumi e cornamuse',
    lead: 'Strakonice è sorta alla confluenza dei fiumi Otava e Volyňka, sotto un castello la cui storia intreccia la famiglia nobile dei Bavor e l’Ordine di Malta. La città conserva anche una tradizione musicale distintiva legata alla cornamusa.',
    support: 'Esplora sulla mappa di Europe Explorer il castello di Strakonice, il centro storico e le rive dei due fiumi.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Un castello che unì due mondi',
    story: 'La storia di Strakonice è strettamente legata al castello costruito su uno sperone roccioso sopra la confluenza dell’Otava e della Volyňka. Intorno al 1243 il palazzo era condiviso dai signori laici della famiglia Bavor e dagli Ospitalieri, membri dell’Ordine di San Giovanni di Gerusalemme. All’inizio del XV secolo l’ordine ottenne l’intero castello e nel 1402 Strakonice passò sotto proprietà ecclesiastica. Il Gran Priorato rimase in città fino al 1693, mentre i legami patrimoniali dell’ordine continuarono molto più a lungo. Strakonice ottenne i diritti cittadini nel 1367. Nel complesso del castello si incontrano diverse epoche architettoniche: la chiesa gotica di San Procopio, la torre Rumpál, la sala capitolare e il chiostro con preziosi affreschi, oltre alla torre rinascimentale Jelenka. Oggi il castello ospita il Museo della Media Otava, fondato nel 1894. La sua esposizione dedicata alle cornamuse racconta una tradizione musicale che caratterizza la regione da generazioni; il museo conserva la più grande collezione di cornamuse dell’Europa centrale. Strakonice è quindi molto più di una città dominata da un castello suggestivo: è un luogo in cui la storia medievale della nobiltà e degli ordini religiosi incontra una cultura popolare ancora viva.',
    factLabel: 'Lo sapevi?',
    fact: 'Il Museo della Media Otava, nel castello di Strakonice, conserva la più grande collezione di cornamuse dell’Europa centrale.',
    imageAlt: 'Veduta occidentale del castello di Strakonice con la torre gotica Rumpál',
    back: 'Torna in Cechia'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Strakonice – het kasteel van de Maltezer Orde en de doedelzaktraditie | Europe Explorer',
    description: 'Ontdek Strakonice: het middeleeuwse kasteel bij de samenvloeiing van de Otava en Volyňka, de geschiedenis van de Maltezer Orde en de doedelzaktraditie.',
    kicker: 'Een stad van kastelen, rivieren en doedelzakken',
    lead: 'Strakonice groeide waar de Otava en Volyňka samenkomen, onder een kasteel dat eeuwenlang de geschiedenis van de adellijke familie Bavor en de Maltezer Orde verbond. De stad bewaart ook een bijzondere muzikale traditie waarin de doedelzak centraal staat.',
    support: 'Ontdek op de Europe Explorer-kaart het kasteel van Strakonice, de historische binnenstad en de oevers van beide rivieren.',
    cta: 'Ontdek op de kaart',
    storyTitle: 'Een kasteel dat twee werelden samenbracht',
    story: 'De geschiedenis van Strakonice is nauw verbonden met het kasteel op een rotsachtige uitloper boven de samenvloeiing van de Otava en de Volyňka. Rond 1243 werd het paleis gedeeld door de wereldlijke heren van de familie Bavor en de johannieters, leden van de Orde van Sint-Jan van Jeruzalem. Aan het begin van de vijftiende eeuw kreeg de orde het volledige kasteel in handen en in 1402 kwam Strakonice onder kerkelijk eigendom. De zetel van het grootprioraat bleef tot 1693 in de stad, terwijl de bezitsbanden van de orde nog veel langer voortduurden. Strakonice kreeg in 1367 stadsrechten. In het kasteelcomplex komen verschillende bouwperioden samen: de gotische Sint-Procopiuskerk, de Rumpál-toren, de kapittelzaal en kloostergang met waardevolle muurschilderingen, en de renaissancetoren Jelenka. Tegenwoordig is in het kasteel het Museum van de Midden-Otava gevestigd, opgericht in 1894. De tentoonstelling over doedelzakken belicht een muziektraditie die de streek al generaties lang kenmerkt; het museum bezit de grootste doedelzakcollectie van Centraal-Europa. Strakonice is daarmee meer dan een stad met een markant kasteel: het is een plek waar middeleeuwse adellijke en religieuze geschiedenis samenkomt met een levende volkscultuur.',
    factLabel: 'Wist je dat?',
    fact: 'Het Museum van de Midden-Otava in het kasteel van Strakonice bezit de grootste doedelzakcollectie van Centraal-Europa.',
    imageAlt: 'Westelijk aanzicht van kasteel Strakonice met de gotische Rumpál-toren',
    back: 'Terug naar Tsjechië'
  }
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const region = regionRegistry.regions.find(item => item.id === 'cz-south-bohemia')
  if (!region || region.record_status !== 'active' || !['source_implemented', 'published'].includes(region.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = SITE + '/' + lang + region.route
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: REGION[lang], item: regionUrl },
    { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Strakonitz'], containedInPlace: { '@type': 'AdministrativeArea', name: 'South Bohemian Region' }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="article"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:42px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(38px,5.5vw,68px)/1.08 Manrope,sans-serif;letter-spacing:-2.6px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:35px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 36px}.hero h1{letter-spacing:-1.6px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region.route}">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(NAME)}</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(NAME)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="853" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${destinationRelated(lang, 'cz-strakonice')}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
