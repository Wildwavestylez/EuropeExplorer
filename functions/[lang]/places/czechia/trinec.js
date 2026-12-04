import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/trinec'
const CENTER = { lat: '49.6775', lon: '18.6708', zoom: '15' }
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Widok_na_Hut%C4%99_trzynieck%C4%85_i_Beskid_%C5%9Al%C4%85sko-Morawski_01.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Widok_na_Hut%C4%99_trzynieck%C4%85_i_Beskid_%C5%9Al%C4%85sko-Morawski_01.JPG',
  author: 'Hons084',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia',
  fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  cs: 'Severní Morava a Slezsko',
  de: 'Nordmähren und Schlesien',
  en: 'North Moravia and Silesia',
  es: 'Moravia del Norte y Silesia',
  fr: 'Moravie du Nord et Silésie',
  it: 'Moravia settentrionale e Slesia',
  nl: 'Noord-Moravië en Silezië'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Třinec – ocelové srdce pod Beskydami | Europe Explorer",
    "description": "Poznejte Třinec, město s hutnickou tradicí od roku 1839, muzeem železáren, kostelem sv. Alberta a beskydskou kulisou Javorového.",
    "kicker": "Město, kde se ocel potkává s horami",
    "lead": "Třinec vyrostl z malé zemědělské obce v průmyslové centrum, jehož rytmus po generace udávají železárny. Nad komíny a halami se přitom zvedají svahy Beskyd a vrchol Javorového.",
    "support": "Na mapě Europe Exploreru můžete objevovat třinecké zajímavosti, historická místa i beskydské okolí.",
    "cta": "Prozkoumat Třinec na mapě",
    "storyTitle": "Od vesnice k městu oceli",
    "story": "Ještě v první polovině 19. století byl Třinec zemědělskou obcí na Těšínsku. První písemná zmínka pochází z roku 1444, skutečný zlom však přišel 1. dubna 1839, kdy Těšínská komora uvedla do provozu dřevouhelnou vysokou pec a položila základ Třineckým železárnám. V okolí tehdy nechyběla železná ruda, vápenec, dřevo ani voda, která pomáhala pohánět výrobu. Další proměnu přinesla Košicko-bohumínská dráha, jejíž provoz v úseku Těšín–Žilina začal roku 1871. Železnice otevřela cestu surovinám i odbytu a z malé vsi postupně vyrostlo průmyslové město. Třinec byl povýšen na město v roce 1931. Jeho příběh dnes připomíná Muzeum Třineckých železáren a města Třince, zatímco novogotický kostel sv. Alberta připomíná dobu prudkého růstu hutě. Nad městem se zvedá Javorový, který propojuje industriální krajinu s Beskydami.",
    "factLabel": "Věděli jste?",
    "fact": "Třinecké železárny byly založeny 1. dubna 1839 a dnes patří k nejvýznamnějším výrobcům oceli v Česku.",
    "imageAlt": "Třinecké železárny a panorama Moravskoslezských Beskyd",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Třinec – Stahlstadt am Fuß der Beskiden | Europe Explorer",
    "description": "Entdecken Sie Třinec mit seiner Stahltradition seit 1839, dem Hüttenmuseum, der St.-Alberts-Kirche und dem Berg Javorový.",
    "kicker": "Wo Stahl auf die Berge trifft",
    "lead": "Aus einem kleinen Bauerndorf wurde ein bedeutendes Industriestädtchen, dessen Leben seit Generationen von den Stahlwerken geprägt wird. Dahinter erheben sich die Beskiden mit dem Gipfel Javorový.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Sehenswürdigkeiten von Třinec und die Beskiden rund um die Stadt.",
    "cta": "Třinec auf der Karte entdecken",
    "storyTitle": "Vom Dorf zur Stadt des Stahls",
    "story": "Noch in der ersten Hälfte des 19. Jahrhunderts war Třinec ein landwirtschaftlich geprägtes Dorf im Teschener Gebiet. Die erste schriftliche Erwähnung stammt aus dem Jahr 1444. Der entscheidende Wandel begann am 1. April 1839, als die Teschener Kammer einen Holzkohle-Hochofen in Betrieb nahm und damit den Grundstein für die Třinecer Eisenwerke legte. In der Umgebung gab es Eisenerz, Kalkstein, Holz und Wasser als wichtige Voraussetzungen für die Produktion. Eine weitere Wende brachte die Kaschau-Oderberger Bahn: Der Abschnitt zwischen Teschen und Žilina wurde 1871 eröffnet. Die Eisenbahn erleichterte den Transport von Rohstoffen und Waren und ließ aus dem Dorf allmählich eine Industriestadt werden. 1931 erhielt Třinec das Stadtrecht. Das Museum der Třinecer Eisenwerke und der Stadt erzählt diese Entwicklung, während die neugotische St.-Alberts-Kirche an die Zeit des industriellen Aufschwungs erinnert. Über der Stadt erhebt sich der Javorový und verbindet die industrielle Landschaft mit den Beskiden.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Třinecer Eisenwerke wurden am 1. April 1839 gegründet und zählen heute zu den bedeutenden Stahlproduzenten Tschechiens.",
    "imageAlt": "Die Třinecer Eisenwerke vor dem Panorama der Mährisch-Schlesischen Beskiden",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Třinec – steel city beneath the Beskids | Europe Explorer",
    "description": "Explore Třinec, shaped by ironmaking since 1839, with its steelworks museum, St Albert’s Church and the nearby Javorový mountain.",
    "kicker": "Where steel meets the mountains",
    "lead": "Třinec grew from a small farming village into an industrial centre shaped for generations by its steelworks. Beyond the chimneys and workshops, the slopes of the Beskids rise towards Javorový.",
    "support": "Explore Třinec’s places of interest, industrial heritage and the surrounding Beskids on the Europe Explorer map.",
    "cta": "Explore Třinec on the map",
    "storyTitle": "From farming village to steel town",
    "story": "In the first half of the 19th century, Třinec was still a farming village in the historic Těšín region. Its first written record dates from 1444, but the decisive turning point came on 1 April 1839, when the Těšín Chamber put a charcoal-fired blast furnace into operation and laid the foundations of the Třinec Ironworks. The surrounding area offered iron ore, limestone, timber and water, all essential to early production. Another transformation followed the arrival of the Košice–Bohumín railway: the section between Těšín and Žilina opened in 1871, improving the movement of raw materials and finished goods. A village gradually became an industrial town, receiving town status in 1931. The Museum of the Třinec Ironworks and the Town of Třinec preserves this layered history, while the neo-Gothic Church of St Albert recalls the era of rapid industrial growth. Above the town, Javorový mountain forms a striking link between the working landscape and the Beskids.",
    "factLabel": "Did you know?",
    "fact": "The Třinec Ironworks were founded on 1 April 1839 and remain one of the Czech Republic’s major steel producers.",
    "imageAlt": "Třinec Ironworks with the Moravian-Silesian Beskids in the background",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Třinec – ciudad del acero a los pies de los Beskides | Europe Explorer",
    "description": "Descubre Třinec, marcada por la siderurgia desde 1839, su museo industrial, la iglesia de San Alberto y la montaña Javorový.",
    "kicker": "Donde el acero se encuentra con las montañas",
    "lead": "Třinec pasó de ser una pequeña aldea agrícola a convertirse en un centro industrial marcado durante generaciones por sus acerías. Al fondo se alzan las laderas de los Beskides y el monte Javorový.",
    "support": "Explora en el mapa de Europe Explorer el patrimonio industrial de Třinec y los paisajes de los Beskides.",
    "cta": "Explorar Třinec en el mapa",
    "storyTitle": "De aldea agrícola a ciudad del acero",
    "story": "En la primera mitad del siglo XIX, Třinec todavía era una aldea agrícola de la región histórica de Těšín. Su primera mención escrita data de 1444, pero el cambio decisivo llegó el 1 de abril de 1839, cuando la Cámara de Těšín puso en marcha un alto horno alimentado con carbón vegetal y sentó las bases de las acerías de Třinec. En los alrededores había mineral de hierro, piedra caliza, madera y agua, recursos esenciales para la producción inicial. Otra transformación llegó con el ferrocarril Košice–Bohumín: el tramo entre Těšín y Žilina se abrió en 1871 y facilitó el transporte de materias primas y productos. Poco a poco, la aldea se convirtió en una ciudad industrial, reconocida como ciudad en 1931. El Museo de las Acerías de Třinec y de la Ciudad conserva esta historia, mientras que la iglesia neogótica de San Alberto recuerda la época de expansión industrial. Sobre la ciudad se eleva Javorový, que une el paisaje fabril con las montañas de los Beskides.",
    "factLabel": "¿Sabías que…?",
    "fact": "Las acerías de Třinec se fundaron el 1 de abril de 1839 y siguen siendo uno de los grandes productores de acero de Chequia.",
    "imageAlt": "Acerías de Třinec con las montañas Beskides al fondo",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Třinec – la ville de l’acier au pied des Beskides | Europe Explorer",
    "description": "Découvrez Třinec, façonnée par la sidérurgie depuis 1839, son musée industriel, l’église Saint-Albert et le mont Javorový.",
    "kicker": "Là où l’acier rencontre les montagnes",
    "lead": "D’un petit village agricole, Třinec est devenue une ville industrielle dont les aciéries rythment la vie depuis des générations. À l’horizon, les Beskides s’élèvent vers le sommet du Javorový.",
    "support": "Explorez sur la carte Europe Explorer le patrimoine industriel de Třinec et les paysages des Beskides.",
    "cta": "Explorer Třinec sur la carte",
    "storyTitle": "Du village agricole à la ville de l’acier",
    "story": "Dans la première moitié du XIXe siècle, Třinec était encore un village agricole de la région historique de Těšín. Sa première mention écrite date de 1444, mais le tournant décisif survint le 1er avril 1839, lorsque la Chambre de Těšín mit en service un haut-fourneau au charbon de bois, posant les bases des forges de Třinec. Les environs offraient du minerai de fer, du calcaire, du bois et de l’eau, ressources essentielles aux débuts de la production. Une nouvelle transformation suivit l’arrivée du chemin de fer Košice–Bohumín : le tronçon entre Těšín et Žilina ouvrit en 1871 et facilita le transport des matières premières comme des produits finis. Le village devint peu à peu une ville industrielle, élevée au rang de ville en 1931. Le musée des aciéries et de la ville de Třinec conserve cette mémoire, tandis que l’église néogothique Saint-Albert rappelle l’époque de l’essor industriel. Au-dessus de la ville, le Javorový relie le paysage ouvrier aux montagnes des Beskides.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les aciéries de Třinec ont été fondées le 1er avril 1839 et restent parmi les principaux producteurs d’acier de Tchéquie.",
    "imageAlt": "Les aciéries de Třinec devant le panorama des Beskides moravo-silésiennes",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Třinec – la città dell’acciaio ai piedi dei Beschidi | Europe Explorer",
    "description": "Scopri Třinec, città segnata dalla siderurgia dal 1839, con il museo delle acciaierie, la chiesa di Sant’Alberto e il monte Javorový.",
    "kicker": "Dove l’acciaio incontra le montagne",
    "lead": "Da piccolo villaggio agricolo, Třinec è diventata un centro industriale segnato da generazioni dalla presenza delle acciaierie. Sullo sfondo si innalzano i Beschidi e il monte Javorový.",
    "support": "Esplora sulla mappa di Europe Explorer il patrimonio industriale di Třinec e i paesaggi dei Beschidi.",
    "cta": "Esplora Třinec sulla mappa",
    "storyTitle": "Da villaggio agricolo a città dell’acciaio",
    "story": "Nella prima metà dell’Ottocento Třinec era ancora un villaggio agricolo nella regione storica di Těšín. La prima menzione scritta risale al 1444, ma la svolta decisiva arrivò il 1º aprile 1839, quando la Camera di Těšín mise in funzione un altoforno a carbone di legna, ponendo le basi delle ferriere di Třinec. Nei dintorni si trovavano minerale di ferro, calcare, legname e acqua, risorse fondamentali per la produzione iniziale. Un’altra trasformazione seguì l’arrivo della ferrovia Košice–Bohumín: il tratto tra Těšín e Žilina fu aperto nel 1871 e rese più agevole il trasporto di materie prime e prodotti finiti. Il villaggio divenne gradualmente una città industriale e ottenne lo status di città nel 1931. Il Museo delle Ferriere e della Città di Třinec conserva questa storia, mentre la chiesa neogotica di Sant’Alberto ricorda l’epoca della rapida crescita industriale. Sopra la città si innalza il monte Javorový, che unisce il paesaggio industriale ai Beschidi.",
    "factLabel": "Lo sapevi?",
    "fact": "Le ferriere di Třinec furono fondate il 1º aprile 1839 e sono tuttora tra i principali produttori di acciaio della Cechia.",
    "imageAlt": "Le acciaierie di Třinec con i Beschidi moravo-slesiani sullo sfondo",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Třinec – staalstad aan de voet van het Beskidengebergte | Europe Explorer",
    "description": "Ontdek Třinec, gevormd door de staalindustrie sinds 1839, met het industriemuseum, de Sint-Albertuskerk en de berg Javorový.",
    "kicker": "Waar staal en bergen elkaar ontmoeten",
    "lead": "Třinec groeide van een klein landbouwdorp uit tot een industriestad die al generaties door de staalfabrieken wordt gevormd. Daarachter rijzen de hellingen van het Beskidengebergte op naar de Javorový.",
    "support": "Ontdek op de kaart van Europe Explorer het industriële erfgoed van Třinec en het Beskidenlandschap rondom de stad.",
    "cta": "Ontdek Třinec op de kaart",
    "storyTitle": "Van landbouwdorp tot staalstad",
    "story": "In de eerste helft van de negentiende eeuw was Třinec nog een landbouwdorp in de historische regio Těšín. De eerste schriftelijke vermelding dateert uit 1444, maar de beslissende ommekeer kwam op 1 april 1839. Toen nam de Těšínse Kamer een houtskoolgestookte hoogoven in gebruik en legde daarmee de basis voor de ijzerfabrieken van Třinec. In de omgeving waren ijzererts, kalksteen, hout en water beschikbaar, onmisbare voorwaarden voor de vroege productie. Een volgende verandering bracht de spoorlijn Košice–Bohumín: het traject tussen Těšín en Žilina werd in 1871 geopend en maakte het vervoer van grondstoffen en producten eenvoudiger. Het dorp groeide geleidelijk uit tot een industriestad en kreeg in 1931 stadsrechten. Het Museum van de IJzerfabrieken en de Stad Třinec bewaart dit gelaagde verhaal; de neogotische Sint-Albertuskerk herinnert aan de periode van snelle industriële groei. Boven de stad rijst de Javorový op, die het industriële landschap met de Beskiden verbindt.",
    "factLabel": "Wist je dat?",
    "fact": "De ijzerfabrieken van Třinec werden op 1 april 1839 opgericht en behoren nog steeds tot de belangrijkste staalproducenten van Tsjechië.",
    "imageAlt": "De staalfabrieken van Třinec met het Moravisch-Silezische Beskidengebergte",
    "back": "Terug naar Europe Explorer"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<a href="/' + lang + '/places/czechia/north-moravia-silesia">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Český Těšín</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Český Těšín',
      alternateName: ['Hawierzów'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Moravian-Silesian Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.746317, longitude: 18.625572 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/czechia/north-moravia-silesia' },
        { '@type': 'ListItem', position: 3, name: 'Český Těšín', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-cesky-tesin')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Třinec</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="3264" height="2176" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
