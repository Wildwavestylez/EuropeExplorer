import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/pravcicka-brana'
const ID = 'cz-pravcicka-brana'
const NAME = 'Pravčická brána'
const CENTER = { lat: '50.883978', lon: '14.281381', zoom: '15' }
const DESTINATION = { lat: 50.883978, lon: 14.281381 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Prav%C4%8Dick%C3%A1_br%C3%A1na_(Prebischtor)_-_by_Pudelek.jpg?width=1600',
  filePage: 'https://commons.wikimedia.org/wiki/File:Prav%C4%8Dick%C3%A1_br%C3%A1na_(Prebischtor)_-_by_Pudelek.jpg',
  author: 'Pudelek',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const REGION = { cs: 'Severní Čechy', de: 'Nordböhmen', en: 'Northern Bohemia', es: 'Bohemia del Norte', fr: 'Bohême du Nord', it: 'Boemia settentrionale', nl: 'Noord-Bohemen' }
const REGION_ROUTE = '/places/czechia/north-bohemia'
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Pravčická brána – největší pískovcový skalní oblouk Evropy | Europe Explorer',
    description: 'Objevte Pravčickou bránu, monumentální přírodní skalní oblouk v Českém Švýcarsku. Poznejte její geologický původ, historii turistiky i Sokolí hnízdo.',
    kicker: 'Pískovcový oblouk, který se stal symbolem celé krajiny',
    lead: 'Vysoko nad lesy Českého Švýcarska se otevírá kamenná brána, kterou nevystavěl člověk. Pravčická brána je největším přírodním pískovcovým skalním obloukem v Evropě a jedním z nejvýraznějších symbolů české krajiny.',
    support: 'Prozkoumejte na mapě její polohu nad Hřenskem, okolní vyhlídky i další místa Labských pískovců.',
    cta: 'Prozkoumat Pravčickou bránu na mapě',
    storyTitle: 'Moře, písek a miliony let trpělivé eroze',
    factLabel: 'Věděli jste?',
    fact: 'Oblouk má rozpětí přibližně 26,5 metru a jeho otvor je vysoký asi 16 metrů. Vrchol brány leží zhruba 21 metrů nad jejím úpatím.',
    imageAlt: 'Pravčická brána, mohutný přírodní pískovcový oblouk v Českém Švýcarsku',
    back: 'Zpět na Severní Čechy'
  },
  de: {
    locale: 'de_DE',
    title: 'Pravčická brána – das größte natürliche Sandstein-Felsentor Europas | Europe Explorer',
    description: 'Entdecken Sie das Prebischtor, einen monumentalen natürlichen Sandsteinbogen in der Böhmischen Schweiz. Erfahren Sie mehr über Geologie, Tourismusgeschichte und das Falkennest.',
    kicker: 'Ein Felsbogen als Wahrzeichen einer ganzen Landschaft',
    lead: 'Hoch über den Wäldern der Böhmischen Schweiz öffnet sich ein steinernes Tor, das kein Mensch erbaut hat. Das Prebischtor ist der größte natürliche Sandstein-Felsbogen Europas und eines der markantesten Wahrzeichen Tschechiens.',
    support: 'Entdecken Sie auf der Karte seine Lage oberhalb von Hřensko, die umliegenden Aussichtspunkte und weitere Orte im Elbsandsteingebirge.',
    cta: 'Das Prebischtor auf der Karte entdecken',
    storyTitle: 'Meer, Sand und Millionen Jahre geduldiger Erosion',
    factLabel: 'Schon gewusst?',
    fact: 'Der Bogen hat eine Spannweite von etwa 26,5 Metern und eine Öffnungshöhe von rund 16 Metern. Der höchste Punkt liegt ungefähr 21 Meter über dem Fuß der Felsformation.',
    imageAlt: 'Das Prebischtor, ein gewaltiger natürlicher Sandsteinbogen in der Böhmischen Schweiz',
    back: 'Zurück nach Nordböhmen'
  },
  en: {
    locale: 'en_GB',
    title: 'Pravčická brána – Europe’s largest natural sandstone arch | Europe Explorer',
    description: 'Discover Pravčická brána, the monumental natural sandstone arch in Bohemian Switzerland. Explore its geological origins, tourism history and the Falcon’s Nest.',
    kicker: 'A sandstone arch that became the symbol of an entire landscape',
    lead: 'High above the forests of Bohemian Switzerland stands a stone gateway shaped by nature, not built by people. Pravčická brána is the largest natural sandstone arch in Europe and one of the most recognisable landmarks in Czechia.',
    support: 'Explore its position above Hřensko, the nearby viewpoints and other places in the Elbe Sandstone Mountains on the map.',
    cta: 'Explore Pravčická brána on the map',
    storyTitle: 'Sea, sand and millions of years of patient erosion',
    factLabel: 'Did you know?',
    fact: 'The arch spans approximately 26.5 metres and its opening is about 16 metres high. The top of the formation rises roughly 21 metres above its base.',
    imageAlt: 'Pravčická brána, the monumental natural sandstone arch in Bohemian Switzerland',
    back: 'Back to Northern Bohemia'
  },
  es: {
    locale: 'es_ES',
    title: 'Pravčická brána – el mayor arco natural de arenisca de Europa | Europe Explorer',
    description: 'Descubre Pravčická brána, el monumental arco natural de arenisca de la Suiza Checa. Conoce su origen geológico, la historia del turismo y el Nido del Halcón.',
    kicker: 'Un arco de arenisca convertido en símbolo de todo un paisaje',
    lead: 'Sobre los bosques de la Suiza Checa se alza una puerta de piedra esculpida por la naturaleza, no construida por el ser humano. Pravčická brána es el mayor arco natural de arenisca de Europa y uno de los paisajes más emblemáticos de Chequia.',
    support: 'Explora en el mapa su ubicación sobre Hřensko, los miradores cercanos y otros lugares de las Montañas de Arenisca del Elba.',
    cta: 'Explorar Pravčická brána en el mapa',
    storyTitle: 'Mar, arena y millones de años de paciente erosión',
    factLabel: '¿Sabías que…?',
    fact: 'El arco tiene una luz de unos 26,5 metros y una abertura de aproximadamente 16 metros de altura. Su punto más alto se eleva unos 21 metros sobre la base.',
    imageAlt: 'Pravčická brána, el monumental arco natural de arenisca en la Suiza Checa',
    back: 'Volver a Bohemia del Norte'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Pravčická brána – la plus grande arche naturelle de grès d’Europe | Europe Explorer',
    description: 'Découvrez Pravčická brána, l’arche naturelle monumentale de grès de la Suisse bohémienne. Explorez son origine géologique, son histoire touristique et le Nid du Faucon.',
    kicker: 'Une arche de grès devenue le symbole de tout un paysage',
    lead: 'Au-dessus des forêts de la Suisse bohémienne se dresse une porte de pierre façonnée par la nature et non par l’homme. Pravčická brána est la plus grande arche naturelle de grès d’Europe et l’un des sites emblématiques de la Tchéquie.',
    support: 'Explorez sur la carte sa position au-dessus de Hřensko, les belvédères voisins et les autres sites des monts gréseux de l’Elbe.',
    cta: 'Explorer Pravčická brána sur la carte',
    storyTitle: 'Mer, sable et des millions d’années d’érosion patiente',
    factLabel: 'Le saviez-vous ?',
    fact: 'L’arche présente une portée d’environ 26,5 mètres et une ouverture haute d’environ 16 mètres. Son sommet se trouve à près de 21 mètres au-dessus de sa base.',
    imageAlt: 'Pravčická brána, la monumentale arche naturelle de grès de la Suisse bohémienne',
    back: 'Retour en Bohême du Nord'
  },
  it: {
    locale: 'it_IT',
    title: 'Pravčická brána – il più grande arco naturale di arenaria d’Europa | Europe Explorer',
    description: 'Scopri Pravčická brána, il monumentale arco naturale di arenaria della Svizzera Boema. Esplora la sua origine geologica, la storia del turismo e il Nido del Falco.',
    kicker: 'Un arco di arenaria diventato simbolo di un intero paesaggio',
    lead: 'Sopra le foreste della Svizzera Boema si apre una porta di pietra modellata dalla natura, non costruita dall’uomo. Pravčická brána è il più grande arco naturale di arenaria d’Europa e uno dei luoghi simbolo della Cechia.',
    support: 'Esplora sulla mappa la sua posizione sopra Hřensko, i punti panoramici vicini e gli altri luoghi delle Montagne di arenaria dell’Elba.',
    cta: 'Esplora Pravčická brána sulla mappa',
    storyTitle: 'Mare, sabbia e milioni di anni di lenta erosione',
    factLabel: 'Lo sapevi?',
    fact: 'L’arco ha una luce di circa 26,5 metri e un’apertura alta circa 16 metri. La sommità si trova a circa 21 metri sopra la base della formazione.',
    imageAlt: 'Pravčická brána, il monumentale arco naturale di arenaria nella Svizzera Boema',
    back: 'Torna alla Boemia settentrionale'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Pravčická brána – Europa’s grootste natuurlijke zandstenen boog | Europe Explorer',
    description: 'Ontdek Pravčická brána, de monumentale natuurlijke zandstenen boog in Boheems Zwitserland. Leer over de geologische oorsprong, de toeristische geschiedenis en het Valkennest.',
    kicker: 'Een zandstenen boog als symbool van een heel landschap',
    lead: 'Hoog boven de bossen van Boheems Zwitserland staat een stenen poort die door de natuur is gevormd en niet door mensen is gebouwd. Pravčická brána is de grootste natuurlijke zandstenen boog van Europa en een van de bekendste herkenningspunten van Tsjechië.',
    support: 'Ontdek op de kaart de ligging boven Hřensko, de nabijgelegen uitzichtpunten en andere plekken in het Elbezandsteengebergte.',
    cta: 'Ontdek Pravčická brána op de kaart',
    storyTitle: 'Zee, zand en miljoenen jaren geduldige erosie',
    factLabel: 'Wist je dat?',
    fact: 'De boog heeft een overspanning van ongeveer 26,5 meter en een opening van circa 16 meter hoog. Het hoogste punt ligt ongeveer 21 meter boven de voet van de rotsformatie.',
    imageAlt: 'Pravčická brána, de monumentale natuurlijke zandstenen boog in Boheems Zwitserland',
    back: 'Terug naar Noord-Bohemen'
  }
}

const STORIES = {
  cs: 'Pravčická brána vznikla v pískovcových vrstvách, které se ukládaly na dně mělkého křídového moře přibližně před 90 miliony let. Když moře ustoupilo, zůstala rozsáhlá pískovcová tabule, kterou později rozrušovala voda, vítr, mráz a gravitační pohyby. Z dlouhého působení těchto sil se zrodila skalní okna, věže a nakonec i tento mimořádný oblouk. Lidé jej začali objevovat jako výletní cíl nejpozději v první polovině 19. století. Roku 1827 zde Clary-Aldringenové zřídili první výčep a vybírali vstupné; v roce 1881 nechali postavit výletní hotel Prebischtor, dnešní Sokolí hnízdo. Budova s romantickou podobou se stala neoddělitelnou součástí obrazu brány. V roce 2000 vznikl Národní park České Švýcarsko, který chrání jedinečnou krajinu pískovcových skal, lesů a hlubokých údolí. Samotný oblouk je natolik křehký, že na jeho vrchol se nevstupuje – obdivovat jej lze z okolních vyhlídek. Pravčická brána tak připomíná, že nejpůsobivější architekturu v krajině vytváří čas.',
  de: 'Das Prebischtor entstand in Sandsteinschichten, die vor etwa 90 Millionen Jahren auf dem Grund eines flachen Kreidemeeres abgelagert wurden. Nach dem Rückzug des Meeres blieb eine ausgedehnte Sandsteinplatte zurück, die später durch Wasser, Wind, Frost und Schwerkraft geformt wurde. Über lange Zeit entstanden Felsfenster, Türme und schließlich dieser außergewöhnliche Bogen. Spätestens in der ersten Hälfte des 19. Jahrhunderts wurde das Tor zu einem Ausflugsziel. 1827 richteten die Clary-Aldringen hier einen Ausschank ein und erhoben Eintritt; 1881 ließen sie das Ausflugshotel Prebischtor errichten, das heutige Falkennest. Das romantische Gebäude wurde zu einem festen Bestandteil des Landschaftsbildes. Im Jahr 2000 wurde der Nationalpark Böhmische Schweiz gegründet, um die einzigartige Landschaft aus Sandsteinfelsen, Wäldern und tiefen Tälern zu schützen. Der Felsbogen ist so empfindlich, dass sein oberer Teil nicht betreten werden darf; bewundern lässt er sich von den umliegenden Aussichtspunkten. Das Prebischtor erinnert daran, dass die eindrucksvollste Architektur der Natur von der Zeit geschaffen wird.',
  en: 'Pravčická brána formed in sandstone layers deposited on the floor of a shallow Cretaceous sea around 90 million years ago. When the sea retreated, it left an extensive sandstone plateau that was later shaped by water, wind, frost and gravity. Over immense spans of time, these forces carved rock windows and towers, as well as this extraordinary arch. By the first half of the nineteenth century at the latest, the gateway had become an excursion destination. In 1827 the Clary-Aldringen family established a refreshment stop and charged an entrance fee; in 1881 they built the Prebischtor excursion hotel, now known as the Falcon’s Nest. Its romantic silhouette became inseparable from the image of the arch. Bohemian Switzerland National Park was established in 2000 to protect the remarkable landscape of sandstone formations, forests and deep valleys. The arch itself is too fragile to be climbed, so visitors admire it from the surrounding viewpoints. Pravčická brána is a reminder that nature’s most impressive architecture is made by time.',
  es: 'Pravčická brána se formó en capas de arenisca depositadas en el fondo de un mar poco profundo del Cretácico hace unos 90 millones de años. Cuando el mar se retiró, dejó una extensa meseta de arenisca que después fue modelada por el agua, el viento, las heladas y la gravedad. A lo largo de enormes periodos de tiempo, estas fuerzas crearon ventanas y torres rocosas, además de este arco extraordinario. Como mínimo desde la primera mitad del siglo XIX, la puerta se convirtió en destino de excursiones. En 1827 la familia Clary-Aldringen instaló aquí un puesto de bebidas y comenzó a cobrar entrada; en 1881 construyó el hotel Prebischtor, hoy conocido como Nido del Halcón. Su silueta romántica pasó a formar parte inseparable de la imagen del arco. El Parque Nacional de la Suiza Checa se creó en 2000 para proteger el singular paisaje de formaciones de arenisca, bosques y profundos valles. El arco es demasiado frágil para subir a él, por lo que se contempla desde los miradores cercanos. Pravčická brána recuerda que la arquitectura más impresionante del paisaje es obra del tiempo.',
  fr: 'Pravčická brána s’est formée dans des couches de grès déposées au fond d’une mer peu profonde du Crétacé, il y a environ 90 millions d’années. Lorsque la mer s’est retirée, elle a laissé un vaste plateau de grès ensuite sculpté par l’eau, le vent, le gel et la gravité. Au fil de périodes immenses, ces forces ont créé des fenêtres et des tours rocheuses, ainsi que cette arche exceptionnelle. Au plus tard dans la première moitié du XIXe siècle, le site était devenu une destination d’excursion. En 1827, la famille Clary-Aldringen y installa un débit de boissons et fit payer l’entrée ; en 1881, elle fit construire l’hôtel Prebischtor, aujourd’hui appelé Nid du Faucon. Sa silhouette romantique est devenue indissociable de l’image de l’arche. Le parc national de la Suisse bohémienne fut créé en 2000 afin de protéger ce paysage unique de rochers de grès, de forêts et de vallées profondes. L’arche est trop fragile pour être escaladée : on l’admire depuis les belvédères voisins. Pravčická brána rappelle que la plus belle architecture du paysage est l’œuvre du temps.',
  it: 'Pravčická brána si è formata in strati di arenaria depositati sul fondo di un mare poco profondo del Cretaceo circa 90 milioni di anni fa. Quando il mare si ritirò, lasciò un vasto altopiano di arenaria che in seguito fu modellato dall’acqua, dal vento, dal gelo e dalla gravità. Nel corso di tempi lunghissimi queste forze crearono finestre e torri di roccia, oltre a questo straordinario arco. Al più tardi nella prima metà del XIX secolo il luogo era già una meta di escursioni. Nel 1827 la famiglia Clary-Aldringen vi aprì un punto di ristoro e introdusse un biglietto d’ingresso; nel 1881 fece costruire l’albergo escursionistico Prebischtor, oggi noto come Nido del Falco. La sua sagoma romantica divenne inseparabile dall’immagine dell’arco. Il Parco nazionale della Svizzera Boema fu istituito nel 2000 per proteggere il paesaggio unico di formazioni di arenaria, foreste e profonde vallate. L’arco è troppo fragile per essere scalato e si ammira dai punti panoramici circostanti. Pravčická brána ricorda che l’architettura più suggestiva della natura è opera del tempo.',
  nl: 'Pravčická brána ontstond in zandsteenlagen die ongeveer 90 miljoen jaar geleden op de bodem van een ondiepe Krijtzee werden afgezet. Toen de zee zich terugtrok, bleef een uitgestrekt zandsteenplateau achter dat later door water, wind, vorst en zwaartekracht werd gevormd. In de loop van zeer lange tijd ontstonden zo rotsvensters en torens, maar ook deze uitzonderlijke boog. Uiterlijk in de eerste helft van de negentiende eeuw was de poort al een geliefde bestemming voor uitstapjes. In 1827 richtte de familie Clary-Aldringen hier een drankgelegenheid in en werd entreegeld geheven; in 1881 liet zij het uitstapjeshotel Prebischtor bouwen, tegenwoordig bekend als het Valkennest. Het romantische gebouw werd onlosmakelijk verbonden met het beeld van de boog. Het Nationaal Park Boheems Zwitserland werd in 2000 opgericht om het unieke landschap van zandsteenrotsen, bossen en diepe dalen te beschermen. De boog is te kwetsbaar om te beklimmen en kan vanaf de omliggende uitzichtpunten worden bewonderd. Pravčická brána herinnert eraan dat de indrukwekkendste architectuur van de natuur door de tijd wordt gemaakt.'
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, ID)
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'Landform', name: NAME, alternateName: ['Prebischtor', 'Pravcice Gate'], description: t.description, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon }, containedInPlace: { '@type': 'AdministrativeArea', name: REGION[lang] }, url: canonical },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + REGION_ROUTE },
        { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
      ]
    }
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px;color:#9aabb7;font:11px 'DM Mono',monospace;letter-spacing:.7px}.crumb a{color:#e5ad72;text-decoration:none}.crumb span{margin:0 9px;color:#657b8c}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${REGION_ROUTE}">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">${NAME}</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${NAME}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="6000" height="4000" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(STORIES[lang])}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discoveryHtml}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_ROUTE}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
