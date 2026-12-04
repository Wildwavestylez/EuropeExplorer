import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../../functions/_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/humpolec'
const CENTER = { lat: '49.5415', lon: '15.3598', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Humpolec%2C_Horn%C3%AD_n%C3%A1m%C4%9Bst%C3%AD_%C4%8Dp._301%2C_304%2C_306.jpg/1280px-Humpolec%2C_Horn%C3%AD_n%C3%A1m%C4%9Bst%C3%AD_%C4%8Dp._301%2C_304%2C_306.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Humpolec,_Horn%C3%AD_n%C3%A1m%C4%9Bst%C3%AD_%C4%8Dp._301,_304,_306.jpg',
  author: 'ŠJů',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'
}
const REGION = { cs: 'Vysočina', de: 'Vysočina', en: 'Vysočina', es: 'Vysočina', fr: 'Vysočina', it: 'Vysočina', nl: 'Vysočina' }
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}

const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Humpolec – město soukeníků, pivovarníků a příběhu Hliníka | Europe Explorer",
    "description": "Objevte Humpolec: kostel sv. Mikuláše, historické náměstí, čtvrť Zichpil, pivovarskou tradici, galerii 8smička a hrad Orlík.",
    "kicker": "Historické město na cestě mezi Prahou a Brnem",
    "lead": "Město, kterému se říkalo Český Manchester, dnes spojuje příběh soukenických mistrů, pivovar s tradicí od roku 1597, jedinečnou čtvrť Zichpil a hradní vyhlídku nad krajinou Vysočiny.",
    "support": "Prozkoumejte Humpolec, jeho historické centrum a výletní cíle v okolí na mapě Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od stříbrných žil k Českému Manchesteru – a Hliníkovi",
    "factLabel": "Věděli jste?",
    "fact": "Humpolec získal přezdívku Český Manchester díky soukenictví; pivovar tu vaří pivo už od roku 1597.",
    "imageAlt": "Historické domy na Horním náměstí v Humpolci, fotografované v roce 2024.",
    "story": "Humpolec leží na historické cestě mezi Čechami a Moravou, přibližně na půli cesty mezi Prahou a Brnem. První písemné zmínky o osadě pocházejí už z 12. století. Ve 13. století přinesla městu rozkvět těžba stříbra, po jejím útlumu se však zdejší řemeslníci přeorientovali na soukenictví. Výroba kvalitního sukna vynesla Humpolci přezdívku Český Manchester a v 19. století se město stalo významným průmyslovým centrem Vysočiny. Pivovarnictví má v Humpolci dlouhou tradici: pivovar byl založen roku 1597 a po obnově v 90. letech na ni navázal Rodinný pivovar Bernard. Nad Horním náměstím se tyčí kostel sv. Mikuláše, jehož gotické počátky sahají do 13. století; věž nabízí výhled na město i okolní vrchovinu. Starou tvář Humpolce připomíná čtvrť Zichpil s bývalou židovskou zástavbou, synagogou, tolerančním kostelem a skanzenem. Milovníci architektury mohou objevit Medovu vilu od Josefa Gočára, zatímco galerie 8smička přináší současné umění do bývalého továrního areálu. Nedaleko centra stojí zřícenina hradu Orlík, jejíž věž slouží jako rozhledna. A pak je tu Hliník – nejslavnější fiktivní obyvatel města, který se sem odstěhoval ve filmu Marečku, podejte mi pero! Humpolec tak nabízí neobvyklé spojení středověké historie, průmyslového dědictví, kultury i laskavého humoru."
  },
  "de": {
    "locale": "de_DE",
    "title": "Humpolec – Stadt der Tuchmacher, Brauer und der Geschichte von Hliník | Europe Explorer",
    "description": "Entdecken Sie Humpolec mit der Nikolauskirche, dem historischen Zentrum, dem Viertel Zichpil, der Brautradition, der Galerie 8smička und der Burg Orlík.",
    "kicker": "Historische Stadt zwischen Prag und Brünn",
    "lead": "Einst als tschechisches Manchester bekannt, verbindet Humpolec die Geschichte der Tuchmacher mit einer Brauerei seit 1597, dem besonderen Viertel Zichpil und der Burgruine Orlík über der Landschaft der Vysočina.",
    "support": "Entdecken Sie das historische Zentrum von Humpolec und Ausflugsziele in der Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Vom Silberbergbau zum tschechischen Manchester – und zu Hliník",
    "factLabel": "Schon gewusst?",
    "fact": "Wegen seiner Tuchmacher erhielt Humpolec den Beinamen tschechisches Manchester; die Brauerei besteht seit 1597.",
    "imageAlt": "Historische Häuser am Horní náměstí in Humpolec, aufgenommen im Jahr 2024.",
    "story": "Humpolec liegt an einer historischen Verbindung zwischen Böhmen und Mähren, ungefähr auf halbem Weg zwischen Prag und Brünn. Die ersten schriftlichen Erwähnungen der Siedlung stammen aus dem 12. Jahrhundert. Im 13. Jahrhundert brachte der Silberbergbau wirtschaftlichen Aufschwung. Als die Förderung zurückging, wandten sich die örtlichen Handwerker der Tuchherstellung zu. Die hochwertige Wollstoffproduktion brachte der Stadt den Beinamen tschechisches Manchester ein und machte sie im 19. Jahrhundert zu einem bedeutenden Industriestandort der Vysočina. Auch das Brauwesen hat hier eine lange Geschichte: Eine Brauerei wurde bereits 1597 gegründet; nach ihrer Wiederbelebung in den 1990er Jahren knüpfte die Familienbrauerei Bernard an diese Tradition an. Über dem Horní náměstí erhebt sich die Nikolauskirche mit gotischen Ursprüngen aus dem 13. Jahrhundert. Ihr Turm bietet einen weiten Blick über die Stadt und das Hügelland. Das historische Viertel Zichpil erinnert mit ehemaligen jüdischen Häusern, Synagoge, Toleranzkirche und Freilichtmuseum an die vielfältige Vergangenheit der Stadt. Architekturfreunde entdecken die von Josef Gočár entworfene Med-Villa; die Galerie 8smička bringt zeitgenössische Kunst in ein ehemaliges Fabrikgebäude. Nur wenige Kilometer entfernt liegt die Burgruine Orlík mit einem Aussichtsturm. Und dann ist da noch Hliník, der berühmteste fiktive Einwohner Humpolecs, der sich in der tschechischen Filmkomödie „Marečku, podejte mi pero!“ hierher abmeldete. So verbindet Humpolec mittelalterliche Geschichte, Industrieerbe, Kultur und einen besonderen Sinn für Humor."
  },
  "en": {
    "locale": "en_US",
    "title": "Humpolec – the town of clothmakers, brewers and the story of Hliník | Europe Explorer",
    "description": "Discover Humpolec: St Nicholas Church, the historic square, Zichpil quarter, brewing heritage, 8smička art gallery and Orlík Castle.",
    "kicker": "A historic town between Prague and Brno",
    "lead": "Once nicknamed the Czech Manchester, Humpolec brings together the legacy of its clothmakers, a brewery dating to 1597, the distinctive Zichpil quarter and a castle lookout above the Vysočina landscape.",
    "support": "Explore Humpolec’s historic centre and nearby places on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "From silver mines to the Czech Manchester – and Hliník",
    "factLabel": "Did you know?",
    "fact": "Humpolec earned the nickname Czech Manchester through its cloth industry; its brewing tradition dates back to 1597.",
    "imageAlt": "Historic buildings on Horní náměstí in Humpolec, photographed in 2024.",
    "story": "Humpolec stands on a historic route between Bohemia and Moravia, roughly halfway between Prague and Brno. The settlement is first mentioned in written sources in the twelfth century. Silver mining brought prosperity in the thirteenth century, but as the deposits declined, local craftspeople turned to clothmaking. The production of fine woollen cloth earned Humpolec the nickname the Czech Manchester and made it an important industrial town in the Vysočina Highlands during the nineteenth century. Brewing has an even longer local story: a brewery was founded here in 1597, and the Bernard family brewery revived the tradition after 1991. Above Horní Square stands St Nicholas Church, whose oldest Gothic parts date back to the thirteenth century. Its tower offers views across the town and the surrounding uplands. The old quarter of Zichpil preserves traces of the town’s Jewish community, including a former synagogue, a Protestant Tolerance Church and an open-air museum. Architecture enthusiasts can seek out Medova Villa, designed by Josef Gočár, while the 8smička gallery brings contemporary art to a converted industrial building. A short walk beyond the centre leads towards the ruins of Orlík Castle, where the surviving tower serves as a lookout. Humpolec also has one of the most unusual local legends in the country: Hliník, a fictional character from the beloved comedy „Marečku, podejte mi pero!“, supposedly moved here. The town embraced the joke with its own Hliníkárium. Together, medieval roots, industrial heritage, art and gentle humour make Humpolec a memorable stop in the heart of Vysočina."
  },
  "es": {
    "locale": "es_ES",
    "title": "Humpolec – la ciudad de los paños, la cerveza y la historia de Hliník | Europe Explorer",
    "description": "Descubre Humpolec: la iglesia de San Nicolás, la plaza histórica, el barrio de Zichpil, la tradición cervecera, la galería 8smička y el castillo de Orlík.",
    "kicker": "Una ciudad histórica entre Praga y Brno",
    "lead": "Conocida como la Manchester checa, Humpolec reúne el legado de sus fabricantes de paños, una cervecería fundada en 1597, el singular barrio de Zichpil y las vistas desde el castillo de Orlík.",
    "support": "Explora el centro histórico de Humpolec y los lugares cercanos en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De las minas de plata a la Manchester checa… y a Hliník",
    "factLabel": "¿Sabías que…?",
    "fact": "Humpolec recibió el apodo de Manchester checa por su industria textil; su tradición cervecera se remonta a 1597.",
    "imageAlt": "Edificios históricos de Horní náměstí en Humpolec, fotografiados en 2024.",
    "story": "Humpolec se encuentra en una antigua ruta entre Bohemia y Moravia, aproximadamente a medio camino entre Praga y Brno. El asentamiento aparece en documentos escritos desde el siglo XII. La minería de plata impulsó su prosperidad en el siglo XIII, pero cuando los yacimientos comenzaron a agotarse, los artesanos locales se dedicaron a fabricar paños. La producción de tejidos de lana de calidad dio a Humpolec el sobrenombre de Manchester checa y convirtió la ciudad en un importante centro industrial de Vysočina durante el siglo XIX. La cerveza también forma parte de su historia: aquí se fundó una cervecería en 1597 y la cervecería familiar Bernard recuperó esa tradición en 1991. Sobre la plaza Horní náměstí se alza la iglesia de San Nicolás, cuyos orígenes góticos se remontan al siglo XIII. Su torre ofrece vistas de la ciudad y de las colinas circundantes. El antiguo barrio de Zichpil conserva huellas de la comunidad judía, con una antigua sinagoga, una iglesia protestante de tolerancia y un pequeño museo al aire libre. Los amantes de la arquitectura pueden visitar la villa Medova, diseñada por Josef Gočár, mientras que la galería 8smička lleva el arte contemporáneo a una antigua fábrica. A poca distancia del centro se encuentran las ruinas del castillo de Orlík, cuya torre funciona como mirador. Humpolec también es famoso por Hliník, un personaje ficticio de la comedia checa „Marečku, podejte mi pero!“, que supuestamente se mudó a la ciudad. Los habitantes adoptaron la broma y crearon el Hliníkárium. Así, Humpolec combina historia medieval, patrimonio industrial, cultura y un peculiar sentido del humor."
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Humpolec – la ville des drapiers, des brasseurs et de l’histoire de Hliník | Europe Explorer",
    "description": "Découvrez Humpolec : l’église Saint-Nicolas, la place historique, le quartier de Zichpil, la tradition brassicole, la galerie 8smička et le château d’Orlík.",
    "kicker": "Une ville historique entre Prague et Brno",
    "lead": "Surnommée autrefois le Manchester tchèque, Humpolec associe l’héritage des drapiers, une brasserie fondée en 1597, le quartier singulier de Zichpil et le panorama du château d’Orlík.",
    "support": "Explorez le centre historique de Humpolec et les sites des environs sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Des mines d’argent au Manchester tchèque… et à Hliník",
    "factLabel": "Le saviez-vous ?",
    "fact": "Humpolec doit son surnom de Manchester tchèque à son industrie drapière ; sa tradition brassicole remonte à 1597.",
    "imageAlt": "Maisons historiques de la place Horní náměstí à Humpolec, photographiées en 2024.",
    "story": "Humpolec se trouve sur une ancienne route reliant la Bohême et la Moravie, à peu près à mi-chemin entre Prague et Brno. Le village est mentionné dans les sources écrites dès le XIIe siècle. L’exploitation de l’argent apporte la prospérité au XIIIe siècle, mais lorsque les gisements s’épuisent, les artisans se tournent vers la fabrication de draps. La production de tissus de laine de qualité vaut à Humpolec le surnom de Manchester tchèque et fait de la ville un centre industriel important de la Vysočina au XIXe siècle. La bière fait également partie de son histoire : une brasserie est fondée ici en 1597 et la brasserie familiale Bernard relance cette tradition en 1991. Au-dessus de la place Horní náměstí se dresse l’église Saint-Nicolas, dont les parties gothiques les plus anciennes remontent au XIIIe siècle. Sa tour offre une vue sur la ville et les collines environnantes. Le vieux quartier de Zichpil conserve les traces de la communauté juive, avec une ancienne synagogue, une église protestante de tolérance et un musée de plein air. Les amateurs d’architecture peuvent découvrir la villa Medova, conçue par Josef Gočár, tandis que la galerie 8smička installe l’art contemporain dans une ancienne usine. À quelques kilomètres du centre, les ruines du château d’Orlík offrent un belvédère depuis leur tour conservée. Humpolec possède aussi une légende insolite : Hliník, personnage fictif d’une comédie tchèque populaire, aurait déménagé dans cette ville. Les habitants ont adopté cette plaisanterie et créé le Hliníkárium. Humpolec réunit ainsi histoire médiévale, patrimoine industriel, culture et humour."
  },
  "it": {
    "locale": "it_IT",
    "title": "Humpolec – la città dei tessitori, dei birrai e della storia di Hliník | Europe Explorer",
    "description": "Scopri Humpolec: la chiesa di San Nicola, la piazza storica, il quartiere Zichpil, la tradizione birraria, la galleria 8smička e il castello di Orlík.",
    "kicker": "Una città storica tra Praga e Brno",
    "lead": "Un tempo soprannominata la Manchester ceca, Humpolec unisce l’eredità dei tessitori, un birrificio fondato nel 1597, il caratteristico quartiere Zichpil e il panorama del castello di Orlík.",
    "support": "Esplora il centro storico di Humpolec e i luoghi vicini sulla mappa di Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Dalle miniere d’argento alla Manchester ceca… e a Hliník",
    "factLabel": "Lo sapevi?",
    "fact": "Humpolec fu soprannominata Manchester ceca per la sua industria tessile; la tradizione birraria risale al 1597.",
    "imageAlt": "Edifici storici di Horní náměstí a Humpolec, fotografati nel 2024.",
    "story": "Humpolec sorge su un’antica via tra Boemia e Moravia, all’incirca a metà strada tra Praga e Brno. L’insediamento compare nelle fonti scritte già nel XII secolo. Nel XIII secolo l’estrazione dell’argento portò prosperità, ma con l’esaurimento dei giacimenti gli artigiani locali si dedicarono alla produzione di tessuti di lana. La qualità dei panni diede alla città il soprannome di Manchester ceca e nel XIX secolo Humpolec divenne un importante centro industriale della Vysočina. Anche la birra ha una lunga storia locale: un birrificio fu fondato nel 1597 e la famiglia Bernard ne riprese la tradizione nel 1991. Sopra la piazza Horní náměstí si erge la chiesa di San Nicola, le cui parti gotiche più antiche risalgono al XIII secolo. Dalla torre si ammira la città e il paesaggio collinare circostante. Il quartiere storico di Zichpil conserva le tracce della comunità ebraica, con un’antica sinagoga, una chiesa protestante di tolleranza e un museo all’aperto. Gli appassionati di architettura possono visitare la villa Medova, progettata da Josef Gočár, mentre la galleria 8smička porta l’arte contemporanea in un ex edificio industriale. Poco fuori dal centro si trovano le rovine del castello di Orlík, la cui torre è oggi un punto panoramico. Humpolec è noto anche per Hliník, personaggio immaginario della celebre commedia ceca „Marečku, podejte mi pero!“, che nella storia si sarebbe trasferito proprio qui. La città ha fatto propria la battuta e ha creato l’Hliníkárium. Humpolec offre così un incontro insolito tra storia medievale, patrimonio industriale, cultura e ironia."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Humpolec – de stad van lakenwevers, brouwers en het verhaal van Hliník | Europe Explorer",
    "description": "Ontdek Humpolec: de Sint-Nicolaaskerk, het historische plein, de wijk Zichpil, de brouwtraditie, galerie 8smička en kasteel Orlík.",
    "kicker": "Een historische stad tussen Praag en Brno",
    "lead": "Humpolec, ooit het Tsjechische Manchester genoemd, verbindt de geschiedenis van de lakenwevers met een brouwerij uit 1597, de bijzondere wijk Zichpil en het uitzicht vanaf kasteel Orlík.",
    "support": "Ontdek het historische centrum van Humpolec en bezienswaardigheden in de omgeving op de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van zilvermijnen naar het Tsjechische Manchester – en Hliník",
    "factLabel": "Wist je dat?",
    "fact": "Humpolec kreeg de bijnaam Tsjechisch Manchester dankzij de textielnijverheid; de brouwtraditie gaat terug tot 1597.",
    "imageAlt": "Historische huizen aan het Horní náměstí in Humpolec, gefotografeerd in 2024.",
    "story": "Humpolec ligt aan een historische route tussen Bohemen en Moravië, ongeveer halverwege Praag en Brno. De nederzetting wordt al in schriftelijke bronnen uit de twaalfde eeuw genoemd. In de dertiende eeuw zorgde zilvermijnbouw voor welvaart. Toen de mijnen uitgeput raakten, richtten lokale ambachtslieden zich op de productie van wollen laken. De kwaliteit van het textiel leverde Humpolec de bijnaam Tsjechisch Manchester op en maakte de stad in de negentiende eeuw tot een belangrijk industrieel centrum van Vysočina. Ook bier hoort bij de lokale geschiedenis: in 1597 werd hier een brouwerij opgericht en de familie Bernard blies de traditie in 1991 nieuw leven in. Boven het Horní náměstí staat de Sint-Nicolaaskerk, waarvan de oudste gotische delen uit de dertiende eeuw stammen. De toren biedt uitzicht over de stad en het omliggende heuvelland. De oude wijk Zichpil bewaart sporen van de Joodse gemeenschap, met een voormalige synagoge, een protestantse tolerantiekerk en een openluchtmuseum. Architectuurliefhebbers kunnen de door Josef Gočár ontworpen Medova-villa ontdekken; galerie 8smička brengt hedendaagse kunst naar een voormalig fabrieksgebouw. Net buiten het centrum liggen de ruïnes van kasteel Orlík, waarvan de toren nu als uitkijkpunt dient. Humpolec heeft bovendien een bijzondere lokale legende: Hliník, een fictief personage uit een geliefde Tsjechische filmkomedie, zou naar de stad zijn verhuisd. De inwoners namen de grap over en richtten het Hliníkárium op. Zo brengt Humpolec middeleeuwse geschiedenis, industrieel erfgoed, kunst en een flinke dosis humor samen."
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

  const region = regionRegistry.regions.find(item => item.id === 'cz-vysocina')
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
    { '@type': 'ListItem', position: 3, name: 'Humpolec', item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Humpolec', alternateName: ['Gumpolds', 'Humpolec'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 49.5415, longitude: 15.3598 } },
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
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region.route}">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Humpolec</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Humpolec</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="807" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${await destinationDiscoveryHtml(lang, 'cz-humpolec')}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
