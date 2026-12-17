import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/kaunertal-gepatschferner'
const DESTINATION_ID = 'at-kaunertal-gepatschferner'
const CENTER = { lat: '46.8750', lon: '10.7500', zoom: '11' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/tirol-region'
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gepatschspeicher_in_Kaunertal,_view_heading_north.jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:Gepatschspeicher_in_Kaunertal,_view_heading_north.jpg',
  author: 'Christian Klingler',
  license: 'CC BY-SA 2.0 Germany',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/de/',
  width: 1280,
  height: 960
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  cs: {
    locale: 'cs_AT', country: 'Rakousko', region: 'Tyrolsko',
    title: 'Kaunertal a Gepatschferner – alpské údolí, ledovec a přehrada | Europe Explorer',
    description: 'Objevte Kaunertal v Ötztalských Alpách: ledovec Gepatschferner, šest kilometrů dlouhou přehradu Gepatsch, vysokohorskou silnici a okolní štíty.',
    kicker: 'Údolí, kde se potkává led, voda a alpská technika',
    lead: 'Kaunertal se zařezává mezi hřebeny Ötztalských Alp a stoupá od tyrolských vesnic až k ledovcovému světu. Na jeho konci leží Gepatschferner, ledovcové potoky a mohutná přehrada sevřená vysokými štíty.',
    support: 'Prozkoumejte ledovcové údolí, přehradu Gepatsch i horské scenérie na mapě Europe Exploreru.',
    cta: 'Prozkoumat Kaunertal na mapě',
    storyTitle: 'Od horských pastvin k vodnímu dílu pod ledovcem',
    factLabel: 'Věděli jste?',
    fact: 'Gepatschferner patří mezi největší rakouské ledovce a jeho ústup od poloviny 19. století zanechal v krajině výrazné morénové stopy.',
    imageAlt: 'Přehrada Gepatsch v horním Kaunertalu, s horskou krajinou a chatou Gepatschhaus',
    back: 'Zpět na průvodce Rakouskem',
    story: 'Kaunertal je vysokohorské údolí v Ötztalských Alpách, sevřené hřebeny Kaunergrat a Glockturmkamm. Na jeho horním konci se zvedá Gepatschferner, rozsáhlý ledovec, jehož proměny vědci dlouhodobě sledují. Ledovcová voda stéká do Faggenbachu a napájí Gepatschský rezervoár, který vznikl v letech 1961 až 1964 pro vodní elektrárnu Kaunertal. Jeho hráz měří přibližně 600 metrů a dosahuje výšky 153 metrů; je nejvyšší sypanou přehradní hrází v Rakousku. Z údolí vede 27 kilometrů dlouhá vysokohorská silnice až do výšky 2 750 metrů, kde se otevírá pohled do ledovcového pásma. Krajina tak spojuje tradiční alpské hospodaření, současnou energetiku i křehké prostředí ledovců, které se v oteplujícím se klimatu rychle mění.',
  },
  de: {
    locale: 'de_AT', country: 'Österreich', region: 'Tirol',
    title: 'Kaunertal und Gepatschferner – Hochgebirgstal, Gletscher und Stausee | Europe Explorer',
    description: 'Entdecken Sie das Kaunertal in den Ötztaler Alpen mit Gepatschferner, dem sechs Kilometer langen Gepatschspeicher, Gletscherstraße und Berggipfeln.',
    kicker: 'Wo Eis, Wasser und alpine Technik aufeinandertreffen',
    lead: 'Das Kaunertal zieht sich zwischen den Gebirgskämmen der Ötztaler Alpen bis in die Gletscherwelt hinauf. Am Talschluss liegen der Gepatschferner, seine Schmelzwasserbäche und der große Speichersee vor einer Kulisse hoher Gipfel.',
    support: 'Entdecken Sie Gletschertal, Gepatschspeicher und alpine Berglandschaft auf der Europe-Explorer-Karte.',
    cta: 'Kaunertal auf der Karte entdecken',
    storyTitle: 'Von Almwiesen zum Kraftwerk unter dem Gletscher',
    factLabel: 'Schon gewusst?',
    fact: 'Der Gepatschferner zählt zu Österreichs größten Gletschern; sein Rückzug seit dem 19. Jahrhundert ist an mächtigen Moränen im Tal erkennbar.',
    imageAlt: 'Gepatschspeicher im hinteren Kaunertal mit alpiner Landschaft und Gepatschhaus',
    back: 'Zurück zum Österreich-Reiseführer',
    story: 'Das Kaunertal ist ein hochalpisches Seitental in den Ötztaler Alpen, eingerahmt vom Kaunergrat und vom Glockturmkamm. Am Talschluss liegt der Gepatschferner, einer der größten Gletscher Österreichs und ein seit langem wissenschaftlich untersuchtes Gebiet. Sein Schmelzwasser speist den Faggenbach und den Gepatschspeicher, der zwischen 1961 und 1964 für das Kraftwerk Kaunertal gebaut wurde. Die Staumauer ist rund 600 Meter lang und bis zu 153 Meter hoch; sie gilt als Österreichs höchste Schüttdamm-Anlage. Von Feichten führt die 27 Kilometer lange Kaunertaler Gletscherstraße bis auf 2.750 Meter in die hochalpine Eis- und Felslandschaft. Das Tal zeigt damit mehrere Seiten der Alpen zugleich: traditionelle Berglandwirtschaft, moderne Wasserkraft und eine empfindliche Gletscherwelt, deren Formen sich im wärmeren Klima rasch verändern. Moränen und freigelegte Flächen erzählen dabei sichtbar von der langen Bewegung und dem jüngeren Rückzug des Eises.',
  },
  en: {
    locale: 'en_AT', country: 'Austria', region: 'Tyrol',
    title: 'Kaunertal and Gepatschferner – Alpine valley, glacier and reservoir | Europe Explorer',
    description: 'Explore Kaunertal in the Ötztal Alps: Gepatschferner glacier, the six-kilometre Gepatsch reservoir, the high alpine road and surrounding peaks.',
    kicker: 'Where ice, water and Alpine engineering meet',
    lead: 'Kaunertal climbs between the ridges of the Ötztal Alps from Tyrolean villages into a high glacier landscape. At its head lie Gepatschferner, meltwater streams and a vast reservoir framed by rugged peaks.',
    support: 'Explore the glacier valley, Gepatsch reservoir and mountain scenery on the Europe Explorer map.',
    cta: 'Explore Kaunertal on the map',
    storyTitle: 'From mountain pastures to a reservoir beneath the ice',
    factLabel: 'Did you know?',
    fact: 'Gepatschferner is one of Austria’s largest glaciers, and its retreat since the 19th century has left prominent moraine landforms in the valley.',
    imageAlt: 'Gepatsch reservoir in upper Kaunertal, surrounded by Alpine mountains and the Gepatschhaus',
    back: 'Back to the Austria guide',
    story: 'Kaunertal is a high Alpine valley in the Ötztal Alps, enclosed by the Kaunergrat and Glockturmkamm ranges. At its upper end lies Gepatschferner, one of Austria’s largest glaciers and a landscape closely studied by researchers. Meltwater streams feed the Faggenbach and the Gepatsch reservoir, built between 1961 and 1964 for the Kaunertal hydroelectric plant. Its dam is about 600 metres long and rises 153 metres, making it Austria’s highest embankment dam. From Feichten, the 27-kilometre Kaunertal Glacier Road climbs to 2,750 metres, opening views into the high world of ice and rock. The valley brings several Alpine stories together: traditional mountain farming, modern hydropower and a fragile glacier environment changing rapidly as temperatures rise. Moraines and newly exposed ground make the glacier’s long history and recent retreat visible in the landscape, while the surrounding peaks give the valley its dramatic scale.',
  },
  es: {
    locale: 'es_AT', country: 'Austria', region: 'Tirol',
    title: 'Kaunertal y Gepatschferner – valle alpino, glaciar y embalse | Europe Explorer',
    description: 'Descubre Kaunertal en los Alpes de Ötztal: el glaciar Gepatschferner, el embalse de seis kilómetros, la carretera alpina y sus cumbres.',
    kicker: 'Donde se encuentran el hielo, el agua y la ingeniería alpina',
    lead: 'Kaunertal asciende entre las crestas de los Alpes de Ötztal desde los pueblos tiroleses hasta el paisaje glaciar. En la cabecera del valle se encuentran Gepatschferner, sus arroyos de deshielo y un gran embalse rodeado de altas montañas.',
    support: 'Explora el valle glaciar, el embalse Gepatsch y las montañas en el mapa de Europe Explorer.',
    cta: 'Explorar Kaunertal en el mapa',
    storyTitle: 'De los pastos alpinos a la presa bajo el glaciar',
    factLabel: '¿Sabías que…?',
    fact: 'Gepatschferner es uno de los mayores glaciares de Austria; su retroceso desde el siglo XIX dejó grandes morrenas visibles en el valle.',
    imageAlt: 'Embalse Gepatsch en el alto Kaunertal, rodeado de montañas alpinas y la cabaña Gepatschhaus',
    back: 'Volver a la guía de Austria',
    story: 'Kaunertal es un valle de alta montaña de los Alpes de Ötztal, encajado entre las cordilleras Kaunergrat y Glockturmkamm. En su extremo superior se encuentra Gepatschferner, uno de los mayores glaciares de Austria y un paisaje estudiado desde hace décadas. Sus aguas de deshielo alimentan el Faggenbach y el embalse Gepatsch, construido entre 1961 y 1964 para la central hidroeléctrica de Kaunertal. La presa mide unos 600 metros de longitud y alcanza 153 metros de altura, por lo que es la presa de escollera más alta de Austria. Desde Feichten, la carretera panorámica del glaciar recorre 27 kilómetros y asciende hasta los 2.750 metros, entre roca y hielo. El valle reúne la vida tradicional de montaña, la producción moderna de energía y un entorno glaciar frágil que cambia rápidamente con el calentamiento. Las morrenas y las superficies que el hielo ha dejado al descubierto muestran la huella de su avance y retroceso, mientras las cumbres alpinas dominan todo el paisaje.',
  },
  fr: {
    locale: 'fr_AT', country: 'Autriche', region: 'Tyrol',
    title: 'Kaunertal et Gepatschferner – vallée alpine, glacier et réservoir | Europe Explorer',
    description: 'Découvrez Kaunertal dans les Alpes de l’Ötztal : le glacier Gepatschferner, le réservoir de six kilomètres, la route alpine et les sommets.',
    kicker: 'Là où la glace, l’eau et l’ingénierie alpine se rencontrent',
    lead: 'Kaunertal s’élève entre les crêtes des Alpes de l’Ötztal, des villages tyroliens jusqu’au monde des glaciers. Au fond de la vallée se trouvent Gepatschferner, ses torrents de fonte et un vaste réservoir entouré de hauts sommets.',
    support: 'Explorez la vallée glaciaire, le réservoir de Gepatsch et les paysages alpins sur la carte Europe Explorer.',
    cta: 'Explorer Kaunertal sur la carte',
    storyTitle: 'Des pâturages alpins au barrage sous le glacier',
    factLabel: 'Le saviez-vous ?',
    fact: 'Gepatschferner compte parmi les plus grands glaciers d’Autriche ; son recul depuis le XIXe siècle a laissé de grandes moraines dans la vallée.',
    imageAlt: 'Réservoir de Gepatsch dans le haut Kaunertal, entouré de montagnes alpines et du refuge Gepatschhaus',
    back: 'Retour au guide de l’Autriche',
    story: 'Kaunertal est une vallée de haute montagne des Alpes de l’Ötztal, encadrée par le Kaunergrat et le Glockturmkamm. À son extrémité se trouve Gepatschferner, l’un des plus grands glaciers d’Autriche et un territoire suivi de longue date par les chercheurs. Ses eaux de fonte alimentent le Faggenbach et le réservoir de Gepatsch, construit entre 1961 et 1964 pour la centrale hydroélectrique de Kaunertal. Le barrage mesure environ 600 mètres de long et atteint 153 mètres de haut : c’est le plus haut barrage en remblai d’Autriche. Depuis Feichten, la route panoramique du glacier parcourt 27 kilomètres jusqu’à 2 750 mètres d’altitude, dans un univers de roche et de glace. La vallée associe pastoralisme traditionnel, énergie hydraulique moderne et milieu glaciaire fragile, transformé rapidement par le réchauffement. Les moraines et les terrains libérés par la glace rendent visible son histoire et son recul récent, sous le décor imposant des sommets alpins.',
  },
  it: {
    locale: 'it_AT', country: 'Austria', region: 'Tirolo',
    title: 'Kaunertal e Gepatschferner – valle alpina, ghiacciaio e bacino | Europe Explorer',
    description: 'Scopri Kaunertal nelle Alpi dell’Ötztal: il ghiacciaio Gepatschferner, il bacino lungo sei chilometri, la strada alpina e le vette circostanti.',
    kicker: 'Dove si incontrano ghiaccio, acqua e ingegneria alpina',
    lead: 'Kaunertal risale tra le creste delle Alpi dell’Ötztal, dai villaggi tirolesi fino al paesaggio dei ghiacciai. In fondo alla valle si trovano Gepatschferner, i torrenti di fusione e un grande bacino circondato da alte cime.',
    support: 'Esplora la valle glaciale, il bacino Gepatsch e i panorami alpini sulla mappa di Europe Explorer.',
    cta: 'Esplora Kaunertal sulla mappa',
    storyTitle: 'Dai pascoli alpini alla diga sotto il ghiacciaio',
    factLabel: 'Lo sapevi?',
    fact: 'Gepatschferner è uno dei maggiori ghiacciai austriaci; il suo arretramento dal XIX secolo ha lasciato grandi morene visibili nella valle.',
    imageAlt: 'Bacino Gepatsch nell’alta Kaunertal, circondato dalle montagne alpine e dalla Gepatschhaus',
    back: 'Torna alla guida dell’Austria',
    story: 'Kaunertal è una valle d’alta montagna nelle Alpi dell’Ötztal, racchiusa tra le catene Kaunergrat e Glockturmkamm. All’estremità superiore si trova Gepatschferner, uno dei maggiori ghiacciai austriaci e un territorio studiato da lungo tempo. Le acque di fusione alimentano il Faggenbach e il bacino Gepatsch, costruito tra il 1961 e il 1964 per la centrale idroelettrica di Kaunertal. La diga è lunga circa 600 metri e raggiunge un’altezza di 153 metri: è la più alta diga in terra e roccia dell’Austria. Da Feichten, la strada panoramica del ghiacciaio percorre 27 chilometri fino a 2.750 metri, tra pareti rocciose e ghiaccio. La valle racconta insieme la pastorizia tradizionale, l’energia idroelettrica moderna e un ambiente glaciale fragile, che cambia rapidamente con il riscaldamento. Morene e superfici liberate dal ghiaccio rendono visibile la storia e il recente ritiro del ghiacciaio, mentre le cime alpine definiscono la scala del paesaggio.',
  },
  nl: {
    locale: 'nl_AT', country: 'Oostenrijk', region: 'Tirol',
    title: 'Kaunertal en Gepatschferner – hoogalpien dal, gletsjer en stuwmeer | Europe Explorer',
    description: 'Ontdek Kaunertal in de Ötztaler Alpen: de gletsjer Gepatschferner, het zes kilometer lange Gepatsch-stuwmeer, de hooggebergtweg en omliggende toppen.',
    kicker: 'Waar ijs, water en alpine techniek samenkomen',
    lead: 'Kaunertal klimt tussen de bergkammen van de Ötztaler Alpen vanuit Tiroler dorpen naar een wereld van gletsjers. Aan het einde van het dal liggen Gepatschferner, smeltwaterbeken en een groot stuwmeer, omringd door hoge bergtoppen.',
    support: 'Verken het gletsjerdal, het Gepatsch-stuwmeer en de Alpenlandschappen op de Europe Explorer-kaart.',
    cta: 'Kaunertal op de kaart ontdekken',
    storyTitle: 'Van alpenweiden naar de dam onder de gletsjer',
    factLabel: 'Wist je dat?',
    fact: 'Gepatschferner is een van Oostenrijks grootste gletsjers; de terugtrekking sinds de 19e eeuw liet grote morenen in het dal achter.',
    imageAlt: 'Gepatsch-stuwmeer in het bovenste Kaunertal, omgeven door Alpenbergen en de Gepatschhaus',
    back: 'Terug naar de gids voor Oostenrijk',
    story: 'Kaunertal is een hoogalpien zijdal van de Ötztaler Alpen, omsloten door de Kaunergrat en Glockturmkamm. Aan het bovenste einde ligt Gepatschferner, een van de grootste gletsjers van Oostenrijk en een gebied dat al lange tijd door onderzoekers wordt gevolgd. Het smeltwater voedt de Faggenbach en het Gepatsch-stuwmeer, dat tussen 1961 en 1964 voor de waterkrachtcentrale Kaunertal werd gebouwd. De dam is ongeveer 600 meter lang en 153 meter hoog en geldt als de hoogste stortdam van Oostenrijk. Vanuit Feichten voert de 27 kilometer lange Kaunertaler Gletscherstraße tot 2.750 meter hoogte, door een landschap van rotsen en ijs. Het dal brengt traditioneel berglandbouw, moderne waterkracht en een kwetsbare gletsjeromgeving samen, die door de opwarming snel verandert. Morenen en vrijgekomen grond tonen zichtbaar hoe het ijs zich vroeger uitbreidde en zich recent terugtrekt, met de hoge Alpenpieken als indrukwekkend decor.',
  }
}

function mapUrl(lang) {
  return '/' + lang + '/?' + new URLSearchParams({
    view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon,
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
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow">' +
    '<a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a>' +
    '<span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a>' +
    '<span aria-hidden="true">›</span><span aria-current="page">Kaunertal &amp; Gepatschferner</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristDestination',
      name: 'Kaunertal and Gepatschferner',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 46.875, longitude: 10.75 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Kaunertal & Gepatschferner', item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Kaunertal &amp; Gepatschferner</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
