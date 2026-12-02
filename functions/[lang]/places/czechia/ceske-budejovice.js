import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/ceske-budejovice'
const CENTER = { lat: '48.97456', lon: '14.47428', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/P9056904_panorama.jpg/1280px-P9056904_panorama.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:P9056904_panorama.jpg',
  author: 'ZdeněkK',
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
    title: 'České Budějovice – královské město Černé věže a Samsonovy kašny | Europe Explorer',
    description: 'Objevte České Budějovice: královské město založené roku 1265, rozlehlé náměstí, Černou věž a příběh první evropské koněspřežky.',
    kicker: 'Královské město, kde se potkává středověký plán s barokní elegancí',
    lead: 'České Budějovice vyrostly na soutoku Vltavy a Malše jako promyšleně založené královské město. Jejich velkorysé náměstí, Černá věž a Samsonova kašna dodnes připomínají dobu, kdy se zde rozhodovalo o obchodu i podobě jižních Čech.',
    support: 'Na mapě Europe Exploreru můžete prozkoumat historické centrum, jeho památky i další místa v okolí.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Město vyměřené jako královský projekt',
    story: 'České Budějovice nevznikaly postupným srůstáním vesnic. Král Přemysl Otakar II. zde roku 1265 založil nové královské město, které mělo upevnit panovnickou moc na jihu Čech a stát se protiváhou silných šlechtických rodů. Zvíkovský purkrabí Hirzo nechal vyměřit pravidelnou síť ulic kolem mimořádně rozlehlého náměstí. Tento středověký plán je v půdorysu centra čitelný dodnes. Město bohatlo z obchodu, řemesel i stříbra z nedalekého Rudolfova; jeho význam posílila poloha na cestách mezi Prahou, Lincem a alpským prostorem. Po ničivém požáru roku 1641 získalo centrum výraznou barokní podobu. Právě do této obnovy patří také Samsonova kašna, dokončená ve dvacátých letech 18. století. Její obrovská kamenná nádrž měla vedle reprezentativní funkce sloužit městskému vodovodu. O více než století později se Budějovice staly výchozím bodem koněspřežné železnice do Lince, otevřené roku 1832 – jedné z průkopnických evropských železničních tratí. Ve městě se tak potkává středověká urbanistická vize, barokní sebevědomí i technická odvaha 19. století.',
    factLabel: 'Věděli jste?',
    fact: 'Velký kamenný díl Samsonovy kašny se do města dopravoval mimořádně obtížně. Podle turistického portálu musela být kvůli průjezdu rozšířena Vídeňská brána a náklad táhlo 62 koní.',
    imageAlt: 'Panoramatický pohled na náměstí Přemysla Otakara II. v Českých Budějovicích se Samsonovou kašnou, Černou věží a radnicí',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Budweis – Königsstadt mit Schwarzem Turm und Samsonbrunnen | Europe Explorer',
    description: 'Entdecken Sie Budweis: die 1265 gegründete Königsstadt mit großem Marktplatz, Schwarzem Turm und der Geschichte der ersten europäischen Pferdebahn.',
    kicker: 'Eine Königsstadt zwischen mittelalterlichem Stadtplan und barocker Eleganz',
    lead: 'Budweis entstand am Zusammenfluss von Moldau und Maltsch als planmäßig angelegte Königsstadt. Der weite Marktplatz, der Schwarze Turm und der Samsonbrunnen erinnern bis heute an die Zeit, in der die Stadt Handel und die Entwicklung Südböhmens prägte.',
    support: 'Auf der Europe-Explorer-Karte können Sie die historische Altstadt, ihre Sehenswürdigkeiten und weitere Orte der Umgebung erkunden.',
    cta: 'Auf der Karte entdecken',
    storyTitle: 'Eine Stadt als königliches Bauprojekt',
    story: 'Budweis entstand nicht durch das allmähliche Zusammenwachsen kleiner Dörfer. König Přemysl Otakar II. gründete hier 1265 eine neue Königsstadt, um die königliche Macht in Südböhmen zu festigen und den Einfluss mächtiger Adelsgeschlechter auszugleichen. Hirzo, Burggraf von Zvíkov, ließ ein regelmäßiges Straßennetz um einen ungewöhnlich großen Marktplatz abstecken. Dieser mittelalterliche Entwurf ist im Grundriss der Altstadt noch heute zu erkennen. Handel, Handwerk und der Silberbergbau im nahen Rudolfov brachten Wohlstand; zusätzlich profitierte die Stadt von den Verkehrswegen zwischen Prag, Linz und dem Alpenraum. Nach dem verheerenden Brand von 1641 erhielt das Zentrum über Jahrzehnte ein neues, barock geprägtes Gesicht. Aus dieser Epoche stammt auch der Samsonbrunnen, der in den 1720er-Jahren entstand. Sein großes steinernes Becken sollte nicht nur repräsentieren, sondern auch die städtische Wasserversorgung unterstützen. Gut ein Jahrhundert später wurde Budweis zum Ausgangspunkt der Pferdebahn nach Linz, die 1832 eröffnet wurde und zu den frühen Eisenbahnverbindungen Europas gehörte. So begegnen sich hier mittelalterliche Stadtplanung, barockes Selbstbewusstsein und der technische Aufbruch des 19. Jahrhunderts.',
    factLabel: 'Schon gewusst?',
    fact: 'Ein großes steinernes Bauteil des Samsonbrunnens ließ sich nur mit erheblichem Aufwand in die Stadt bringen. Laut dem offiziellen Tourismusportal musste dafür das Wiener Tor verbreitert werden; 62 Pferde zogen die Last.',
    imageAlt: 'Panoramablick auf den Přemysl-Otakar-II.-Platz in Budweis mit Samsonbrunnen, Schwarzem Turm und Rathaus',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'České Budějovice – a royal city of towers, fountains and railway history | Europe Explorer',
    description: 'Explore České Budějovice, founded in 1265: a grand medieval square, the Black Tower, Samson Fountain and the pioneering horse-drawn railway to Linz.',
    kicker: 'A royal city where medieval planning meets Baroque confidence',
    lead: 'České Budějovice grew at the meeting of the Vltava and Malše as a carefully planned royal town. Its vast square, Black Tower and Samson Fountain still recall the period when the city helped shape trade and power in southern Bohemia.',
    support: 'Explore the historic centre, its landmarks and other places nearby on the Europe Explorer map.',
    cta: 'Explore on the map',
    storyTitle: 'A city laid out as a royal project',
    story: 'České Budějovice did not emerge through the gradual merging of neighbouring villages. In 1265, King Ottokar II of Bohemia founded a new royal town here to strengthen royal authority in the south and balance the power of the region’s great noble families. Hirzo, Burgrave of Zvíkov, laid out a regular street grid around an exceptionally broad square. That medieval plan is still legible in the shape of the historic centre. Trade, crafts and silver from nearby Rudolfov helped the town prosper, while its position on routes linking Prague, Linz and the Alpine lands added to its importance. After a devastating fire in 1641, the centre was rebuilt over many decades and took on much of its Baroque character. The Samson Fountain belongs to this period of renewal: completed in the 1720s, its monumental stone basin served both as civic ornament and as part of the town’s water supply. More than a century later, České Budějovice became the starting point of the horse-drawn railway to Linz, opened in 1832 and among Europe’s pioneering railway lines. The city brings together a medieval urban vision, Baroque ambition and the engineering confidence of the nineteenth century.',
    factLabel: 'Did you know?',
    fact: 'One of the large stone elements of Samson Fountain was difficult to bring into town. The official tourism portal says the Vienna Gate had to be widened and 62 horses were used to haul the load.',
    imageAlt: 'Panoramic view of Přemysl Otakar II Square in České Budějovice with Samson Fountain, the Black Tower and the town hall',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'České Budějovice – ciudad real de la Torre Negra y la fuente de Sansón | Europe Explorer',
    description: 'Descubre České Budějovice, fundada en 1265: una gran plaza medieval, la Torre Negra, la fuente de Sansón y la pionera línea ferroviaria hacia Linz.',
    kicker: 'Una ciudad real donde el trazado medieval se encuentra con la elegancia barroca',
    lead: 'České Budějovice nació en la confluencia del Moldava y el Malše como una ciudad real cuidadosamente planificada. Su amplia plaza, la Torre Negra y la fuente de Sansón recuerdan la época en que la ciudad marcaba el comercio y el poder en el sur de Bohemia.',
    support: 'Explora el centro histórico, sus monumentos y otros lugares cercanos en el mapa de Europe Explorer.',
    cta: 'Explorar en el mapa',
    storyTitle: 'Una ciudad trazada como proyecto real',
    story: 'České Budějovice no surgió de la unión gradual de aldeas vecinas. En 1265, el rey Přemysl Otakar II fundó aquí una nueva ciudad real para reforzar la autoridad de la Corona en el sur y contrarrestar el poder de las grandes familias nobles de la región. Hirzo, burgrave de Zvíkov, trazó una red regular de calles alrededor de una plaza excepcionalmente amplia. Aún hoy, el plano del centro histórico conserva la huella de aquel proyecto medieval. El comercio, los oficios y la plata extraída en la cercana Rudolfov impulsaron su prosperidad; también fue importante su posición en las rutas entre Praga, Linz y el espacio alpino. Tras el devastador incendio de 1641, el centro se reconstruyó durante décadas y adquirió buena parte de su carácter barroco. A esa renovación pertenece la fuente de Sansón, terminada en la década de 1720. Su gran pila de piedra no solo era ornamental: también formaba parte del abastecimiento de agua de la ciudad. Más de un siglo después, České Budějovice se convirtió en el punto de partida del ferrocarril de tracción animal hacia Linz, inaugurado en 1832 y pionero en la historia ferroviaria europea. Aquí conviven la visión urbanística medieval, la ambición barroca y el impulso técnico del siglo XIX.',
    factLabel: '¿Sabías que…?',
    fact: 'Uno de los grandes bloques de piedra de la fuente de Sansón fue muy difícil de transportar hasta la ciudad. Según el portal turístico oficial, hubo que ensanchar la Puerta de Viena y emplear 62 caballos.',
    imageAlt: 'Vista panorámica de la plaza Přemysl Otakar II de České Budějovice con la fuente de Sansón, la Torre Negra y el ayuntamiento',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'České Budějovice – cité royale, Tour noire et fontaine de Samson | Europe Explorer',
    description: 'Découvrez České Budějovice, fondée en 1265 : une vaste place médiévale, la Tour noire, la fontaine de Samson et le chemin de fer pionnier vers Linz.',
    kicker: 'Une cité royale où le plan médiéval rencontre l’élégance baroque',
    lead: 'České Budějovice s’est développée au confluent de la Vltava et de la Malše comme une cité royale soigneusement planifiée. Sa grande place, la Tour noire et la fontaine de Samson rappellent l’époque où la ville façonnait le commerce et le pouvoir en Bohême du Sud.',
    support: 'Explorez le centre historique, ses monuments et les lieux des environs sur la carte Europe Explorer.',
    cta: 'Explorer sur la carte',
    storyTitle: 'Une ville conçue comme un projet royal',
    story: 'České Budějovice n’est pas née de la réunion progressive de villages voisins. En 1265, le roi Přemysl Otakar II y fonda une nouvelle cité royale afin de renforcer l’autorité du souverain dans le sud et de contrebalancer les grandes familles nobles de la région. Hirzo, burgrave de Zvíkov, fit tracer un réseau régulier de rues autour d’une place exceptionnellement vaste. Ce plan médiéval reste lisible dans la forme du centre historique. Le commerce, l’artisanat et l’argent extrait près de Rudolfov contribuèrent à la prospérité de la ville ; sa position sur les routes entre Prague, Linz et les régions alpines renforça encore son importance. Après le grand incendie de 1641, le centre fut reconstruit pendant plusieurs décennies et prit une forte empreinte baroque. La fontaine de Samson appartient à cette période : achevée dans les années 1720, son immense bassin de pierre servait à la fois d’ornement civique et d’élément du réseau d’eau municipal. Plus d’un siècle plus tard, České Budějovice devint le point de départ du chemin de fer hippomobile vers Linz, inauguré en 1832 et pionnier à l’échelle européenne. La ville réunit ainsi vision urbaine médiévale, ambition baroque et audace technique du XIXe siècle.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Un grand élément de pierre de la fontaine de Samson fut particulièrement difficile à transporter. Selon le portail touristique officiel, la porte de Vienne dut être élargie et 62 chevaux furent mobilisés.',
    imageAlt: 'Vue panoramique de la place Přemysl Otakar II à České Budějovice avec la fontaine de Samson, la Tour noire et l’hôtel de ville',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'České Budějovice – città reale, Torre Nera e fontana di Sansone | Europe Explorer',
    description: 'Scopri České Budějovice, fondata nel 1265: la grande piazza medievale, la Torre Nera, la fontana di Sansone e la pionieristica ferrovia per Linz.',
    kicker: 'Una città reale dove il progetto medievale incontra l’eleganza barocca',
    lead: 'České Budějovice nacque alla confluenza della Moldava e della Malše come città reale progettata con cura. La grande piazza, la Torre Nera e la fontana di Sansone ricordano il periodo in cui la città contribuì a plasmare il commercio e il potere nella Boemia meridionale.',
    support: 'Esplora il centro storico, i suoi monumenti e altri luoghi nei dintorni sulla mappa di Europe Explorer.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Una città progettata come iniziativa reale',
    story: 'České Budějovice non nacque dalla graduale fusione di villaggi vicini. Nel 1265 il re Přemysl Otakar II fondò qui una nuova città reale per rafforzare l’autorità della Corona nel sud e bilanciare il potere delle grandi famiglie nobili della regione. Hirzo, burgravio di Zvíkov, tracciò una rete regolare di strade attorno a una piazza insolitamente ampia. Quel progetto medievale è ancora leggibile nella forma del centro storico. Commercio, artigianato e argento estratto nella vicina Rudolfov contribuirono alla prosperità; importante fu anche la posizione sulle vie che collegavano Praga, Linz e l’area alpina. Dopo il devastante incendio del 1641, il centro venne ricostruito nel corso di decenni e assunse un marcato carattere barocco. A questa stagione appartiene la fontana di Sansone, completata negli anni Venti del Settecento. La grande vasca in pietra aveva una funzione ornamentale, ma contribuiva anche all’approvvigionamento idrico cittadino. Più di un secolo dopo, České Budějovice divenne il capolinea della ferrovia a cavalli per Linz, inaugurata nel 1832 e tra le prime linee ferroviarie europee. Qui si incontrano visione urbanistica medievale, ambizione barocca e audacia tecnica ottocentesca.',
    factLabel: 'Lo sapevi?',
    fact: 'Un grande elemento in pietra della fontana di Sansone fu difficile da trasportare in città. Secondo il portale turistico ufficiale, fu necessario allargare la Porta di Vienna e impiegare 62 cavalli.',
    imageAlt: 'Veduta panoramica di piazza Přemysl Otakar II a České Budějovice con la fontana di Sansone, la Torre Nera e il municipio',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'České Budějovice – koningsstad met de Zwarte Toren en Samsonfontein | Europe Explorer',
    description: 'Ontdek České Budějovice, gesticht in 1265: een groot middeleeuws plein, de Zwarte Toren, de Samsonfontein en de vroege spoorlijn naar Linz.',
    kicker: 'Een koningsstad waar middeleeuwse stadsplanning en barokke elegantie samenkomen',
    lead: 'České Budějovice groeide aan de samenvloeiing van de Moldau en de Malše uit tot een zorgvuldig geplande koningsstad. Het ruime plein, de Zwarte Toren en de Samsonfontein herinneren aan de tijd waarin de stad de handel en de macht in Zuid-Bohemen mede vormgaf.',
    support: 'Ontdek het historische centrum, de bezienswaardigheden en andere plekken in de omgeving op de Europe Explorer-kaart.',
    cta: 'Ontdek op de kaart',
    storyTitle: 'Een stad ontworpen als koninklijk project',
    story: 'České Budějovice ontstond niet door het geleidelijk samensmelten van naburige dorpen. In 1265 stichtte koning Přemysl Otakar II hier een nieuwe koningsstad om het koninklijk gezag in het zuiden te versterken en tegenwicht te bieden aan machtige adellijke families. Hirzo, burggraaf van Zvíkov, liet een regelmatig stratenpatroon uitzetten rond een uitzonderlijk groot plein. Dat middeleeuwse ontwerp is nog altijd herkenbaar in de plattegrond van het historische centrum. Handel, ambachten en zilver uit het nabijgelegen Rudolfov brachten welvaart; ook de ligging aan routes tussen Praag, Linz en de Alpen was belangrijk. Na de verwoestende brand van 1641 werd het centrum gedurende tientallen jaren herbouwd en kreeg het een uitgesproken barok karakter. De Samsonfontein hoort bij die vernieuwing: het monumentale stenen bekken werd in de jaren 1720 voltooid en diende niet alleen als stadsversiering, maar ook voor de watervoorziening. Ruim een eeuw later werd České Budějovice het beginpunt van de paardenspoorweg naar Linz, geopend in 1832 en een van de pioniers van de Europese spoorweggeschiedenis. Zo komen middeleeuwse stadsvisie, barokke ambitie en de technische durf van de negentiende eeuw hier samen.',
    factLabel: 'Wist je dat?',
    fact: 'Een groot stenen onderdeel van de Samsonfontein was lastig naar de stad te vervoeren. Volgens het officiële toeristische portaal moest de Weense Poort worden verbreed en trokken 62 paarden de lading.',
    imageAlt: 'Panoramisch uitzicht op het Přemysl Otakar II-plein in České Budějovice met de Samsonfontein, de Zwarte Toren en het stadhuis',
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
    { '@type': 'ListItem', position: 3, name: 'České Budějovice', item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'České Budějovice', alternateName: ['Budweis', 'Budějce'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 48.97456, longitude: 14.47428 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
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
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region.route}">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">České Budějovice</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>České Budějovice</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="310" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
