import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/teplicke-skaly'
const DESTINATION_ID = 'cz-teplicke-skaly'
const CENTER = { lat: '50.59643', lon: '16.12448', zoom: '14' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Teplick%C3%A9-sk%C3%A1ly-080606-32.jpg/1280px-Teplick%C3%A9-sk%C3%A1ly-080606-32.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Teplick%C3%A9-sk%C3%A1ly-080606-32.jpg',
  author: 'Grzegorz W. Tężycki',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Teplické skály – skalní labyrint Broumovska | Europe Explorer',
    description: 'Objevte Teplické skály, mohutné pískovcové stěny, skalní průchody, vyhlídku Střmen i chladnou rokli Sibiř.',
    kicker: 'Pískovcový labyrint pod Chrámovými stěnami',
    lead: 'Teplické skály působí jako kamenné město ukryté v hlubokém lese. Monumentální stěny, úzké soutěsky a zvláštní ticho zde vytvářejí krajinu, která je drsnější a sevřenější než sousední Adršpach.',
    support: 'Na mapě Europe Exploreru najdete polohu skalního města a jeho okolí; místní okruh vede mezi hlavními skalními útvary.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Krajina, kterou voda vytesala do pískovce',
    factLabel: 'Věděli jste?',
    fact: 'Některé stěny v oblasti Chrámových stěn dosahují výšky přes 70 metrů a v jejich skalních dutinách hnízdí sokol stěhovavý.',
    imageAlt: 'Vysoké pískovcové věže a skalní průchod v Teplických skalách',
    back: 'Zpět na Východní Čechy',
    story: 'Teplické skály patří k nejvýraznějším částem národní přírodní rezervace Adršpašsko-teplické skály. Pískovec zde po miliony let rozrušovala voda, mráz i vítr a postupně otevřely soustavu hlubokých roklí, úzkých průchodů a vysokých skalních stěn. Oproti sousednímu Adršpachu působí zdejší věže mohutněji a celé skalní město má sevřenější, divočejší charakter. Od hlavního vstupu vede modře značený okruh dlouhý přibližně šest kilometrů. Prochází kolem Ozvěny a skalního hradu Střmen, jehož vrchol slouží jako vyhlídka přístupná po ocelových schodech. Dál se otevírají Chrámové stěny, jejichž výška místy přesahuje sedmdesát metrů, a prostor zvaný Amfiteátr. Trasa pokračuje Anenským údolím do soutěsky Sibiř, kde se díky chladnému mikroklimatu může sníh udržet až do pozdního jara či začátku léta. Teplické a Adršpašské skály propojuje Vlčí rokle, takže lze obě skalní města spojit do delšího pěšího výletu. Některé úseky mohou být sezoně uzavřeny kvůli ochraně hnízdících ptáků.'
  },
  de: {
    locale: 'de_DE',
    title: 'Teplické Felsen – Sandsteinlabyrinth in Nordböhmen | Europe Explorer',
    description: 'Entdecken Sie die Teplické Felsen mit mächtigen Sandsteinwänden, engen Schluchten, der Burg Střmen und dem kühlen Tal Sibiř.',
    kicker: 'Ein Sandsteinlabyrinth unter den Tempelwänden',
    lead: 'Die Teplické Felsen wirken wie eine steinerne Stadt tief im Wald. Gewaltige Wände, schmale Schluchten und eine besondere Stille prägen eine Landschaft, die rauer und geschlossener wirkt als das benachbarte Adršpach.',
    support: 'Die Europe-Explorer-Karte zeigt die Lage der Felsenstadt und ihre Umgebung; der örtliche Rundweg führt zwischen den markanten Felsformationen hindurch.',
    cta: 'Auf der Karte erkunden',
    storyTitle: 'Eine vom Wasser geformte Sandsteinlandschaft',
    factLabel: 'Schon gewusst?',
    fact: 'Einige Wände der Tempelwände sind über 70 Meter hoch; in den Felsnischen brütet der Wanderfalke.',
    imageAlt: 'Hohe Sandsteintürme und ein Felsspalt in den Teplické Felsen',
    back: 'Zurück nach Ostböhmen',
    story: 'Die Teplické Felsen gehören zu den eindrucksvollsten Bereichen des Nationalen Naturreservats Adršpašsko-teplické skály. Über Millionen Jahre haben Wasser, Frost und Wind den Sandstein geformt und ein Netz aus tiefen Schluchten, schmalen Durchgängen und hohen Felswänden geschaffen. Im Vergleich zum benachbarten Adršpach wirken die Felsgebilde massiver; die Felsenstadt erscheint geschlossener und wilder. Vom Haupteingang führt ein blau markierter Rundweg über etwa sechs Kilometer durch das Gebiet. Er verläuft an der Echo-Stelle und an der Felsenburg Střmen vorbei, deren Gipfel über Stahltreppen als Aussichtspunkt erreichbar ist. Weiter öffnen sich die Tempelwände, die stellenweise mehr als siebzig Meter hoch aufragen, sowie der Bereich Amphitheater. Der Weg führt durch das Anenský-Tal in die Schlucht Sibiř. Dank ihres kühlen Mikroklimas kann sich dort Schnee bis ins späte Frühjahr oder sogar in den Frühsommer halten. Die Teplické und die Adršpašské Felsen sind durch die Wolfsschlucht verbunden und lassen sich so zu einer längeren Wanderung kombinieren. Einzelne Abschnitte können saisonal zum Schutz brütender Vögel gesperrt sein.'
  },
  en: {
    locale: 'en_US',
    title: 'Teplice Rocks – a sandstone maze in northern Czechia | Europe Explorer',
    description: 'Explore the Teplice Rocks, with towering sandstone walls, narrow ravines, the Střmen viewpoint and the cool gorge of Sibiř.',
    kicker: 'A sandstone maze beneath the Temple Walls',
    lead: 'The Teplice Rocks feel like a stone city hidden deep in the forest. Monumental cliffs, narrow ravines and an unusual stillness create a landscape that is wilder and more enclosed than neighbouring Adršpach.',
    support: 'The Europe Explorer map shows the rock city and its surroundings; the local walking circuit winds between its striking formations.',
    cta: 'Explore on the map',
    storyTitle: 'A landscape carved into sandstone',
    factLabel: 'Did you know?',
    fact: 'Some cliffs in the Temple Walls rise more than 70 metres, and peregrine falcons nest in their rocky recesses.',
    imageAlt: 'Tall sandstone towers and a narrow rock passage in the Teplice Rocks',
    back: 'Back to East Bohemia',
    story: 'The Teplice Rocks form one of the most striking parts of the Adršpach-Teplice Rocks National Nature Reserve. Over millions of years, water, frost and wind have worn the sandstone into a network of deep ravines, narrow passages and towering walls. Compared with neighbouring Adršpach, the formations here are bulkier and the rock city feels more enclosed and untamed. From the main entrance, a blue-marked circuit of roughly six kilometres leads through the area. It passes the Echo, named for the sound bouncing back from the opposite slope, and the rock castle of Střmen, whose summit is now a viewpoint reached by metal stairs. Further on, the Temple Walls rise more than seventy metres in places, opening into a broad section known as the Amphitheatre. The route then follows Anenské Valley into the gorge of Sibiř. Its unusually cool microclimate can preserve patches of snow into late spring or even early summer. The Teplice and Adršpach rock cities are linked by Wolf Gorge, allowing walkers to combine both areas in a longer outing. Some sections may close temporarily during the nesting season to protect rare birds, including peregrine falcons.'
  },
  es: {
    locale: 'es_ES',
    title: 'Rocas de Teplice – laberinto de arenisca en Chequia | Europe Explorer',
    description: 'Descubre las Rocas de Teplice, sus enormes paredes de arenisca, desfiladeros, el mirador de Střmen y la fría garganta de Sibiř.',
    kicker: 'Un laberinto de arenisca bajo los Muros del Templo',
    lead: 'Las Rocas de Teplice parecen una ciudad de piedra escondida en lo profundo del bosque. Sus enormes paredes, estrechos desfiladeros y silencio especial forman un paisaje más salvaje y cerrado que el cercano Adršpach.',
    support: 'El mapa de Europe Explorer muestra la ubicación de la ciudad rocosa y sus alrededores; el circuito local serpentea entre sus formaciones más singulares.',
    cta: 'Explorar en el mapa',
    storyTitle: 'Un paisaje tallado en arenisca',
    factLabel: '¿Sabías que…?',
    fact: 'Algunas paredes de los Muros del Templo superan los 70 metros y en sus cavidades anida el halcón peregrino.',
    imageAlt: 'Altas torres de arenisca y un estrecho paso rocoso en las Rocas de Teplice',
    back: 'Volver a Bohemia Oriental',
    story: 'Las Rocas de Teplice forman una de las zonas más impresionantes de la Reserva Natural Nacional de las Rocas de Adršpach y Teplice. Durante millones de años, el agua, las heladas y el viento erosionaron la arenisca y crearon una red de gargantas profundas, pasadizos estrechos y paredes monumentales. Frente al cercano Adršpach, aquí las formaciones parecen más macizas y la ciudad rocosa resulta más cerrada y agreste. Desde la entrada principal parte un circuito azul de unos seis kilómetros. El camino pasa por el lugar de la Eco y por el castillo rocoso de Střmen, cuya cima funciona hoy como mirador y se alcanza mediante escaleras metálicas. Más adelante aparecen los Muros del Templo, que en algunos puntos superan los setenta metros, y el espacio abierto conocido como Anfiteatro. La ruta continúa por el valle de Anenské hasta la garganta de Sibiř. Gracias a su microclima frío, allí la nieve puede permanecer hasta finales de primavera o incluso comienzos del verano. La garganta de los Lobos conecta las Rocas de Teplice con las de Adršpach y permite unir ambos recorridos en una excursión más larga. Algunos tramos pueden cerrarse temporalmente durante la época de nidificación para proteger aves poco comunes, entre ellas el halcón peregrino.'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Rochers de Teplice – labyrinthe de grès en Tchéquie | Europe Explorer',
    description: 'Explorez les rochers de Teplice, leurs hautes parois de grès, leurs gorges étroites, le belvédère de Střmen et le ravin frais de Sibiř.',
    kicker: 'Un labyrinthe de grès sous les murailles du Temple',
    lead: 'Les rochers de Teplice évoquent une cité de pierre cachée au cœur de la forêt. Falaises monumentales, passages étroits et silence singulier composent un paysage plus sauvage et resserré que celui d’Adršpach, tout proche.',
    support: 'La carte Europe Explorer situe la cité rocheuse et ses environs ; le circuit pédestre local serpente entre ses formations remarquables.',
    cta: 'Explorer sur la carte',
    storyTitle: 'Un paysage sculpté dans le grès',
    factLabel: 'Le saviez-vous ?',
    fact: 'Certaines parois des murailles du Temple dépassent 70 mètres et abritent des sites de nidification du faucon pèlerin.',
    imageAlt: 'Hautes tours de grès et passage rocheux étroit dans les rochers de Teplice',
    back: 'Retour en Bohême orientale',
    story: 'Les rochers de Teplice constituent l’un des secteurs les plus spectaculaires de la réserve naturelle nationale des rochers d’Adršpach et de Teplice. Pendant des millions d’années, l’eau, le gel et le vent ont sculpté le grès en un réseau de ravins profonds, de passages étroits et de hautes parois. Par rapport à Adršpach, tout proche, les formations paraissent ici plus massives et la cité rocheuse plus resserrée, presque sauvage. Depuis l’entrée principale, un circuit balisé en bleu d’environ six kilomètres traverse le site. Il passe par l’Écho, nommé ainsi parce que le son rebondit sur le versant opposé, puis par le château rocheux de Střmen, dont le sommet est aujourd’hui un belvédère accessible par des escaliers métalliques. Plus loin, les murailles du Temple s’élèvent par endroits à plus de soixante-dix mètres, avant de s’ouvrir sur un espace appelé Amphithéâtre. Le sentier suit ensuite la vallée d’Anenské jusqu’au ravin de Sibiř. Son microclimat particulièrement frais peut conserver la neige jusqu’à la fin du printemps, voire au début de l’été. Le ravin des Loups relie les rochers de Teplice à ceux d’Adršpach et permet de combiner les deux sites lors d’une longue randonnée. Certains passages peuvent être fermés temporairement pendant la nidification afin de protéger les oiseaux rares, notamment le faucon pèlerin.'
  },
  it: {
    locale: 'it_IT',
    title: 'Rocce di Teplice – labirinto di arenaria in Cechia | Europe Explorer',
    description: 'Scopri le Rocce di Teplice, le grandi pareti di arenaria, le gole strette, il belvedere di Střmen e il fresco canyon di Sibiř.',
    kicker: 'Un labirinto di arenaria sotto le Pareti del Tempio',
    lead: 'Le Rocce di Teplice sembrano una città di pietra nascosta nel cuore della foresta. Pareti monumentali, gole strette e un silenzio particolare creano un paesaggio più selvaggio e raccolto rispetto alla vicina Adršpach.',
    support: 'La mappa Europe Explorer mostra la posizione della città rocciosa e dei suoi dintorni; il percorso locale si snoda tra le formazioni più caratteristiche.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Un paesaggio scolpito nell’arenaria',
    factLabel: 'Lo sapevi?',
    fact: 'Alcune pareti delle Pareti del Tempio superano i 70 metri e ospitano i nidi del falco pellegrino.',
    imageAlt: 'Alte torri di arenaria e uno stretto passaggio roccioso nelle Rocce di Teplice',
    back: 'Torna in Boemia orientale',
    story: 'Le Rocce di Teplice sono una delle parti più suggestive della Riserva Naturale Nazionale delle Rocce di Adršpach e Teplice. Per milioni di anni acqua, gelo e vento hanno modellato l’arenaria, aprendo una rete di gole profonde, passaggi stretti e pareti altissime. Rispetto alla vicina Adršpach, qui le formazioni appaiono più massicce e la città rocciosa ha un carattere più raccolto e selvaggio. Dall’ingresso principale parte un circuito segnalato in blu lungo circa sei chilometri. Il sentiero passa accanto all’Eco e al castello roccioso di Střmen, la cui cima è oggi un punto panoramico raggiungibile tramite scale metalliche. Più avanti si innalzano le Pareti del Tempio, che in alcuni punti superano i settanta metri, e si apre lo spazio chiamato Anfiteatro. Il percorso prosegue nella valle di Anenské fino alla gola di Sibiř. Grazie al suo microclima freddo, qui la neve può resistere fino alla tarda primavera o persino all’inizio dell’estate. La Gola dei Lupi collega le Rocce di Teplice a quelle di Adršpach e permette di unire le due aree in una camminata più lunga. Alcuni tratti possono essere chiusi temporaneamente durante la stagione della nidificazione per proteggere gli uccelli rari, tra cui il falco pellegrino.'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Rotsen van Teplice – zandsteenlabyrint in Tsjechië | Europe Explorer',
    description: 'Ontdek de rotsen van Teplice met hoge zandstenen wanden, nauwe kloven, het uitzichtpunt Střmen en de koele kloof Sibiř.',
    kicker: 'Een zandsteenlabyrint onder de Tempelmuren',
    lead: 'De rotsen van Teplice lijken op een stenen stad diep in het bos. Monumentale wanden, smalle kloven en een bijzondere stilte vormen een ruiger en meer besloten landschap dan het naburige Adršpach.',
    support: 'De Europe Explorer-kaart toont de ligging van de rotsstad en de omgeving; de wandelroute voert langs de opvallendste rotsformaties.',
    cta: 'Verkennen op de kaart',
    storyTitle: 'Een landschap uitgesleten in zandsteen',
    factLabel: 'Wist je dat?',
    fact: 'Sommige wanden van de Tempelmuren zijn meer dan 70 meter hoog en bieden nestplaatsen aan slechtvalken.',
    imageAlt: 'Hoge zandstenen torens en een smalle rotspassage in de rotsen van Teplice',
    back: 'Terug naar Oost-Bohemen',
    story: 'De rotsen van Teplice behoren tot de indrukwekkendste delen van het Nationaal Natuurreservaat Adršpach-Teplice. Gedurende miljoenen jaren sleten water, vorst en wind het zandsteen uit tot een netwerk van diepe kloven, nauwe doorgangen en hoge rotswanden. Vergeleken met het naburige Adršpach zijn de formaties hier forser en voelt de rotsstad meer omsloten en ongerept aan. Vanaf de hoofdingang loopt een blauw gemarkeerde rondwandeling van ongeveer zes kilometer door het gebied. De route passeert de Echo en de rotsburcht Střmen, waarvan de top tegenwoordig als uitzichtpunt bereikbaar is via metalen trappen. Verderop rijzen de Tempelmuren op, op sommige plaatsen meer dan zeventig meter hoog, en opent zich een ruimte die het Amfitheater wordt genoemd. Het pad loopt vervolgens door het Anenský-dal naar de kloof Sibiř. Dankzij het koele microklimaat kan sneeuw daar tot laat in het voorjaar of zelfs het begin van de zomer blijven liggen. De Wolfskloof verbindt de rotsen van Teplice met die van Adršpach, zodat wandelaars beide gebieden in één langere tocht kunnen combineren. Sommige delen kunnen tijdens het broedseizoen tijdelijk worden afgesloten om zeldzame vogels, waaronder slechtvalken, te beschermen.'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon,
    zoom: CENTER.zoom, lang
  }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) {
    return new Response('Not found', {
      status: 404,
      headers: { 'content-type': 'text/plain; charset=utf-8' }
    })
  }

  const t = LANGS[lang]
  const region = (regionRegistry.regions || []).find(item =>
    item.id === 'cz-east-bohemia' &&
    item.record_status === 'active' &&
    ['source_implemented', 'published'].includes(item.publication_status) &&
    item.route && item.supported_languages?.includes(lang) &&
    item.destination_ids?.includes(DESTINATION_ID)
  )
  const regionName = region?.localized_names?.[lang] || 'Východní Čechy'
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumbHtml = '<nav class="crumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    (region
      ? '<a href="/' + lang + region.route + '">' + escapeHtml(regionName) + '</a>'
      : '<span>' + escapeHtml(regionName) + '</span>') +
    '<span aria-hidden="true">›</span><span aria-current="page">Teplické skály</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Landform',
      name: 'Teplické skály',
      alternateName: ['Teplice Rocks', 'Wekelsdorfer Felsen', 'Teplické skalní město'],
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 50.59643, longitude: 16.12448 },
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Hradec Králové Region, Czechia' }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: regionName, item: region ? SITE + '/' + lang + region.route : SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 3, name: 'Teplické skály', item: canonical }
      ]
    }
  ]
  const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumbHtml}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Teplické skály</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${await destinationDiscoveryHtml(lang, DESTINATION_ID)}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${region?.route || '/places/czechia'}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
