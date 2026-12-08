import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/zelezna-ruda'
const NAME = 'Železná Ruda'
const CENTER = { lat: '49.1375', lon: '13.2337', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Železná_Ruda_(5).jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:Železná_Ruda_(5).jpg',
  author: 'Huhulenik',
  license: 'CC BY 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0/'
}
const REGION = {
  cs: 'Západní Čechy', de: 'Westböhmen', en: 'West Bohemia',
  es: 'Bohemia Occidental', fr: 'Bohême occidentale',
  it: 'Boemia occidentale', nl: 'West-Bohemen'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const region = regionRegistry.regions.find(item => item.id === 'cz-west-bohemia')

const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Železná Ruda – horské město železa, skla a šumavské železnice | Europe Explorer',
    description: 'Poznejte Železnou Rudu: barokní kostel Panny Marie Pomocné, sklářskou tradici, špičácký tunel a příběh česko-bavorského pohraničí.',
    kicker: 'Město, kde se železná ruda proměnila ve sklo a hory otevřela železnice',
    lead: 'Na horním toku Řezné vyrostlo město, jehož dějiny utvářela železná ruda, sklářské hutě i cesta přes Šumavu do Bavorska. Barokní kostel a horská krajina dodnes připomínají jeho pohraniční charakter.',
    support: 'Prozkoumejte historické centrum, kostel, železniční místa i šumavské okolí na mapě Europe Exploreru.',
    cta: 'Prozkoumat Železnou Rudu na mapě',
    storyTitle: 'Od železářské osady k horské bráně Šumavy',
    story: 'Železná Ruda vznikla na počátku 16. století při soutoku Řezné a Železného potoka, poblíž obchodní stezky vedoucí od Dunaje přes Šumavu do vnitrozemí Čech. Roku 1569 se v písemných pramenech objevuje hamr a důl na železnou rudu, které byly pronajaty pasovským podnikatelům. Když těžba a zpracování železa ztrácely význam, nastoupilo sklářství. Hrabě Jindřich Nothaft zahájil roku 1676 budování skláren; zdejší hutě vyráběly tabulové i zrcadlové sklo, které putovalo daleko za hranice regionu. Barokní kostel Panny Marie Pomocné z Hvězdy, vystavěný v letech 1727–1732, získal neobvyklý půdorys šesticípé hvězdy. Novou kapitolu otevřela železnice z Plzně do Bavorska, budovaná v letech 1874–1877. Špičácký tunel se stal na dlouhou dobu nejdelším v Čechách. Trať přivedla do odlehlých hor návštěvníky a pomohla proměnit průmyslovou osadu v horské turistické středisko.',
    factLabel: 'Věděli jste?',
    fact: 'Špičácký železniční tunel měří 1 747 metrů a po mnoho desetiletí patřil k nejdelším železničním tunelům v českých zemích.',
    imageAlt: 'Barokní kostel Panny Marie Pomocné z Hvězdy v Železné Rudě',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Železná Ruda – Bergstadt zwischen Eisen, Glas und Böhmerwaldbahn | Europe Explorer',
    description: 'Entdecken Sie Železná Ruda mit der barocken Marienkirche, der Glastradition, dem Špičák-Tunnel und der Geschichte des böhmisch-bayerischen Grenzlands.',
    kicker: 'Wo aus Eisenerz Glas wurde und die Eisenbahn den Böhmerwald öffnete',
    lead: 'Am oberen Lauf der Řezná entstand eine Stadt, deren Geschichte von Eisenerz, Glashütten und dem Weg über den Böhmerwald nach Bayern geprägt wurde. Die Barockkirche und die Berglandschaft erzählen bis heute von ihrer Grenzlage.',
    support: 'Entdecken Sie Altstadt, Kirche, Eisenbahngeschichte und die Umgebung des Böhmerwalds auf der Europe-Explorer-Karte.',
    cta: 'Železná Ruda auf der Karte entdecken',
    storyTitle: 'Von der Eisenhüttensiedlung zum Tor des Böhmerwalds',
    story: 'Železná Ruda entstand zu Beginn des 16. Jahrhunderts am Zusammenfluss von Řezná und Železný potok, nahe einem Handelsweg von der Donau über den Böhmerwald nach Böhmen. 1569 werden ein Hammerwerk und ein Eisenerzbergwerk erwähnt, die an Unternehmer aus Passau verpachtet wurden. Als Eisengewinnung und -verarbeitung an Bedeutung verloren, entwickelte sich die Glasherstellung. Graf Heinrich Nothaft ließ ab 1676 Glashütten errichten. Sie produzierten Flach- und Spiegelglas, das weit über die Region hinaus verkauft wurde. Die zwischen 1727 und 1732 erbaute barocke Wallfahrtskirche Maria Hilf von der Stern besitzt einen ungewöhnlichen Grundriss in Form eines sechsstrahligen Sterns. Ein neues Kapitel begann mit der Eisenbahn von Pilsen nach Bayern, die zwischen 1874 und 1877 gebaut wurde. Der Špičák-Tunnel war lange Zeit der längste Eisenbahntunnel Böhmens. Die Bahn brachte Besucher in die abgelegenen Berge und verwandelte den früheren Industriestandort allmählich in einen beliebten Urlaubsort.',
    factLabel: 'Schon gewusst?',
    fact: 'Der 1.747 Meter lange Špičák-Eisenbahntunnel gehörte über viele Jahrzehnte zu den längsten Eisenbahntunneln der böhmischen Länder.',
    imageAlt: 'Barocke Wallfahrtskirche Maria Hilf von der Stern in Železná Ruda',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Železná Ruda – a mountain town of iron, glass and railway history | Europe Explorer',
    description: 'Discover Železná Ruda: its Baroque Church of Our Lady of Perpetual Help, glassmaking heritage, Špičák Tunnel and Czech-Bavarian borderland story.',
    kicker: 'Where iron ore gave way to glass and the railway opened the mountains',
    lead: 'On the upper Řezná, a town grew through iron mining, glassworks and the route across the Šumava to Bavaria. Its Baroque church and mountain setting still reveal its distinctive borderland character.',
    support: 'Explore the historic centre, church, railway heritage and the surrounding Šumava on the Europe Explorer map.',
    cta: 'Explore Železná Ruda on the map',
    storyTitle: 'From an ironworking settlement to a gateway to Šumava',
    story: 'Železná Ruda emerged in the early sixteenth century near the meeting of the Řezná and Železný streams, beside a trading route running from the Danube across the Šumava into Bohemia. In 1569, records mention an iron forge and ore mine leased to entrepreneurs from Passau. As iron extraction and processing declined, glassmaking took its place. Count Heinrich Nothaft began establishing glassworks in 1676; local furnaces produced window and mirror glass that travelled far beyond the region. The Baroque Church of Our Lady of Perpetual Help from Hvězda, built between 1727 and 1732, has an unusual six-pointed star plan. A new era began with the railway from Plzeň to Bavaria, constructed between 1874 and 1877. The Špičák Tunnel remained the longest in Bohemia for many years. The railway brought visitors into these once-remote mountains and helped turn an industrial settlement into a centre for mountain tourism.',
    factLabel: 'Did you know?',
    fact: 'At 1,747 metres, the Špičák railway tunnel ranked among the longest railway tunnels in the Czech lands for many decades.',
    imageAlt: 'Baroque Church of Our Lady of Perpetual Help from Hvězda in Železná Ruda',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Železná Ruda – ciudad de montaña entre hierro, vidrio y ferrocarril | Europe Explorer',
    description: 'Descubre Železná Ruda: la iglesia barroca de la Virgen del Socorro, la tradición vidriera, el túnel de Špičák y la historia de la frontera entre Bohemia y Baviera.',
    kicker: 'Donde el hierro dio paso al vidrio y el tren abrió las montañas',
    lead: 'En el curso alto del río Řezná creció una localidad marcada por el mineral de hierro, las fábricas de vidrio y el camino de Šumava hacia Baviera. Su iglesia barroca y su paisaje montañoso conservan el carácter fronterizo del lugar.',
    support: 'Explora el centro histórico, la iglesia, el patrimonio ferroviario y el entorno de Šumava en el mapa de Europe Explorer.',
    cta: 'Explorar Železná Ruda en el mapa',
    storyTitle: 'De asentamiento siderúrgico a puerta de Šumava',
    story: 'Železná Ruda surgió a comienzos del siglo XVI cerca de la confluencia de los arroyos Řezná y Železný, junto a una ruta comercial que atravesaba Šumava desde el Danubio hacia Bohemia. En 1569 aparecen documentados un martinete y una mina de hierro arrendados a empresarios de Passau. Cuando la extracción y el tratamiento del hierro perdieron importancia, prosperó la fabricación de vidrio. El conde Heinrich Nothaft impulsó la construcción de vidrierías desde 1676; sus hornos producían vidrio plano y espejos que se distribuían mucho más allá de la región. La iglesia barroca de Nuestra Señora del Socorro de Hvězda, levantada entre 1727 y 1732, destaca por su planta de estrella de seis puntas. Una nueva etapa comenzó con el ferrocarril de Plzeň a Baviera, construido entre 1874 y 1877. El túnel de Špičák fue durante muchos años el más largo de Bohemia. El tren acercó visitantes a estas montañas remotas y ayudó a transformar el antiguo asentamiento industrial en un destino turístico de montaña.',
    factLabel: '¿Sabías que…?',
    fact: 'Con 1.747 metros, el túnel ferroviario de Špičák estuvo durante décadas entre los más largos de las tierras checas.',
    imageAlt: 'Iglesia barroca de Nuestra Señora del Socorro de Hvězda en Železná Ruda',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Železná Ruda – ville de montagne entre fer, verre et chemin de fer | Europe Explorer',
    description: 'Découvrez Železná Ruda : son église baroque Notre-Dame-du-Secours, son patrimoine verrier, le tunnel de Špičák et son histoire frontalière entre Bohême et Bavière.',
    kicker: 'Là où le fer céda la place au verre et le train ouvrit la montagne',
    lead: 'Sur le cours supérieur de la Řezná, une ville s’est développée grâce au minerai de fer, aux verreries et à la route traversant la Šumava vers la Bavière. Son église baroque et son paysage montagnard racontent encore son identité frontalière.',
    support: 'Explorez le centre historique, l’église, le patrimoine ferroviaire et les environs de la Šumava sur la carte Europe Explorer.',
    cta: 'Explorer Železná Ruda sur la carte',
    storyTitle: 'D’un village sidérurgique à une porte de la Šumava',
    story: 'Železná Ruda est née au début du XVIe siècle près du confluent de la Řezná et du Železný potok, à proximité d’une route commerciale reliant le Danube à la Bohême par la Šumava. En 1569, les archives mentionnent un martinet et une mine de fer affermés à des entrepreneurs de Passau. Lorsque l’extraction et le traitement du fer déclinèrent, la verrerie prit le relais. Le comte Heinrich Nothaft lança la construction de verreries en 1676 ; elles produisaient du verre plat et des miroirs exportés bien au-delà de la région. L’église baroque Notre-Dame-du-Secours de Hvězda, bâtie entre 1727 et 1732, possède un plan inhabituel en étoile à six branches. Une nouvelle époque commença avec la ligne ferroviaire de Plzeň vers la Bavière, construite entre 1874 et 1877. Le tunnel de Špičák fut longtemps le plus long de Bohême. Le train fit découvrir ces montagnes isolées aux visiteurs et contribua à transformer l’ancien village industriel en station touristique de montagne.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Long de 1 747 mètres, le tunnel ferroviaire de Špičák compta pendant plusieurs décennies parmi les plus longs des pays tchèques.',
    imageAlt: 'Église baroque Notre-Dame-du-Secours de Hvězda à Železná Ruda',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Železná Ruda – città di montagna tra ferro, vetro e ferrovia | Europe Explorer',
    description: 'Scopri Železná Ruda: la chiesa barocca della Madonna del Soccorso, la tradizione vetraria, il tunnel di Špičák e la storia del confine boemo-bavarese.',
    kicker: 'Dove il ferro lasciò spazio al vetro e la ferrovia aprì la montagna',
    lead: 'Nell’alto corso della Řezná nacque una città segnata dal minerale di ferro, dalle vetrerie e dalla strada attraverso la Šumava verso la Baviera. La chiesa barocca e il paesaggio montano raccontano ancora la sua identità di frontiera.',
    support: 'Esplora il centro storico, la chiesa, il patrimonio ferroviario e i dintorni della Šumava sulla mappa di Europe Explorer.',
    cta: 'Esplora Železná Ruda sulla mappa',
    storyTitle: 'Da insediamento siderurgico a porta della Šumava',
    story: 'Železná Ruda nacque all’inizio del XVI secolo vicino alla confluenza dei torrenti Řezná e Železný, lungo una via commerciale che dal Danubio attraversava la Šumava verso la Boemia. Nel 1569 le fonti citano un maglio e una miniera di ferro concessi in affitto a imprenditori di Passau. Quando l’estrazione e la lavorazione del ferro persero importanza, si sviluppò la produzione del vetro. Il conte Heinrich Nothaft avviò la costruzione delle vetrerie nel 1676; le fornaci locali producevano vetro piano e specchi destinati anche a mercati lontani. La chiesa barocca della Madonna del Soccorso di Hvězda, costruita tra il 1727 e il 1732, ha una pianta insolita a stella a sei punte. Una nuova fase iniziò con la ferrovia da Plzeň alla Baviera, realizzata tra il 1874 e il 1877. Il tunnel di Špičák rimase per molti anni il più lungo della Boemia. La ferrovia portò visitatori in queste montagne isolate e contribuì a trasformare l’antico centro industriale in una località turistica montana.',
    factLabel: 'Lo sapevi?',
    fact: 'Con i suoi 1.747 metri, il tunnel ferroviario di Špičák fu per molti decenni tra i più lunghi delle terre ceche.',
    imageAlt: 'Chiesa barocca della Madonna del Soccorso di Hvězda a Železná Ruda',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Železná Ruda – bergstad van ijzer, glas en spoorweggeschiedenis | Europe Explorer',
    description: 'Ontdek Železná Ruda: de barokke kerk van Onze-Lieve-Vrouw van Altijddurende Bijstand, de glasnijverheid, de Špičáktunnel en het Tsjechisch-Beierse grensverhaal.',
    kicker: 'Waar ijzer plaatsmaakte voor glas en de spoorweg de bergen ontsloot',
    lead: 'Aan de bovenloop van de Řezná groeide een stad die werd gevormd door ijzererts, glasblazerijen en de route door Šumava naar Beieren. De barokke kerk en het berglandschap vertellen nog altijd over haar grenskarakter.',
    support: 'Ontdek het historische centrum, de kerk, het spoorwegerfgoed en de omgeving van Šumava op de Europe Explorer-kaart.',
    cta: 'Ontdek Železná Ruda op de kaart',
    storyTitle: 'Van ijzerwerkersnederzetting tot toegangspoort van Šumava',
    story: 'Železná Ruda ontstond aan het begin van de zestiende eeuw bij de samenvloeiing van de Řezná en de Železný-beek, vlak bij een handelsroute die vanaf de Donau door Šumava naar Bohemen liep. In 1569 vermelden bronnen een ijzerhamer en een ertsmijn die werden verpacht aan ondernemers uit Passau. Toen de winning en verwerking van ijzer aan belang verloren, kwam de glasnijverheid op. Graaf Heinrich Nothaft liet vanaf 1676 glasblazerijen bouwen. De plaatselijke ovens maakten vlakglas en spiegelglas dat ver buiten de streek werd verhandeld. De barokke kerk van Onze-Lieve-Vrouw van Altijddurende Bijstand van Hvězda, gebouwd tussen 1727 en 1732, heeft een bijzondere plattegrond in de vorm van een zespuntige ster. Een nieuw tijdperk begon met de spoorlijn van Plzeň naar Beieren, aangelegd tussen 1874 en 1877. De Špičáktunnel was lange tijd de langste van Bohemen. De trein bracht bezoekers naar deze afgelegen bergen en hielp de voormalige industriële nederzetting uitgroeien tot een bergbestemming.',
    factLabel: 'Wist je dat?',
    fact: 'De 1.747 meter lange Špičáktunnel behoorde tientallen jaren tot de langste spoorwegtunnels in de Tsjechische landen.',
    imageAlt: 'Barokke kerk van Onze-Lieve-Vrouw van Altijddurende Bijstand van Hvězda in Železná Ruda',
    back: 'Terug naar Europe Explorer'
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

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = region?.route ? SITE + '/' + lang + region.route : SITE + '/' + lang + '/places/czechia'
  const regionName = region?.localized_names?.[lang] || REGION[lang]
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
    { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Eisenstein', 'Markt Eisenstein'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: 49.1375, longitude: 13.2337 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-zelezna-ruda')
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:secure_url" content="${PHOTO.src}"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="751">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER / DISCOVER</span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region?.route || '/places/czechia'}">${escapeHtml(regionName)}</a><span aria-hidden="true">›</span><span aria-current="page">${NAME}</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${NAME}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="751" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discoveryHtml}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
