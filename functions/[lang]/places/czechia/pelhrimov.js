import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../../functions/_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/pelhrimov'
const CENTER = { lat: '49.430778', lon: '15.223456', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/20240804_Pelh%C5%99imov%2C_Masarykovo_n%C3%A1m%C4%9Bst%C3%AD.jpg/1280px-20240804_Pelh%C5%99imov%2C_Masarykovo_n%C3%A1m%C4%9Bst%C3%AD.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:20240804_Pelh%C5%99imov%2C_Masarykovo_n%C3%A1m%C4%9Bst%C3%AD.jpg',
  author: 'Martin Kozák',
  license: 'CC0 1.0',
  licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/'
}
const REGION = { cs: 'Vysočina', de: 'Vysočina', en: 'Vysočina', es: 'Vysočina', fr: 'Vysočina', it: 'Vysočina', nl: 'Vysočina' }
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}

const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Pelhřimov – historické město a město rekordů | Europe Explorer",
    "description": "Objevte Pelhřimov: Masarykovo náměstí, městské brány, kostel sv. Bartoloměje a Muzeum rekordů a kuriozit.",
    "kicker": "Brána Vysočiny s neobyčejnými příběhy",
    "lead": "Za historickými hradbami čeká náměstí s podloubími, věž sv. Bartoloměje i brána plná rekordů. Pelhřimov spojuje středověké dědictví s překvapivě hravou tváří.",
    "support": "Prozkoumejte historické centrum Pelhřimova a další zajímavá místa Vysočiny na mapě Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Město, kde se historie potkává s rekordy",
    "factLabel": "Věděli jste?",
    "fact": "Historické jádro Pelhřimova bylo vyhlášeno městskou památkovou rezervací v roce 1969.",
    "imageAlt": "Pohled z věže kostela sv. Bartoloměje na Masarykovo náměstí v Pelhřimově.",
    "back": "Zpět na Europe Explorer",
    "story": "Pelhřimov se v historických pramenech připomíná už ve 13. století. Starší osídlení se soustředilo kolem kostela sv. Víta, zatímco nové město se rozvinulo jižněji kolem pravidelného čtvercového Masarykova náměstí. Město patřilo pražským biskupům a tradice spojuje jeho počátky se jménem biskupa Pelhřima, latinsky Pelegrina. Od 14. století získávalo kamenné hradby a dodnes se zachovala část opevnění se třemi městskými branami. Náměstí obklopují renesanční a barokní domy s podloubími; mezi nejvýraznější patří Šrejnarovský dům a Fárův dům s kubisticky pojatou fasádou. Nad střechami se zvedá věž kostela sv. Bartoloměje, z níž se otevírá pohled na město i zvlněnou krajinu Vysočiny. V Dolní, neboli Jihlavské bráně sídlí Muzeum rekordů a kuriozit, které dalo Pelhřimovu známou přezdívku město rekordů. Za návštěvu stojí také zámek pánů z Říčan, kostel sv. Víta a městské sady. Pelhřimov spojuje středověké městské jádro, pestrou architekturu a hravou současnou tvář."
  },
  "de": {
    "locale": "de_DE",
    "title": "Pelhřimov – historische Stadt und Stadt der Rekorde | Europe Explorer",
    "description": "Entdecken Sie Pelhřimov mit dem Masarykovo náměstí, den Stadttoren, der St.-Bartholomäus-Kirche und dem Rekordmuseum.",
    "kicker": "Das Tor zur Vysočina voller besonderer Geschichten",
    "lead": "Hinter den historischen Mauern warten Arkadenhäuser, der Turm von St. Bartholomäus und ein Tor voller Rekorde. Pelhřimov verbindet mittelalterliches Erbe mit einer überraschend spielerischen Seite.",
    "support": "Entdecken Sie die Altstadt von Pelhřimov und weitere sehenswerte Orte der Vysočina auf der Europe-Explorer-Karte.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Eine Stadt, in der Geschichte auf Rekorde trifft",
    "factLabel": "Schon gewusst?",
    "fact": "Die historische Altstadt von Pelhřimov wurde 1969 zum städtischen Denkmalreservat erklärt.",
    "imageAlt": "Blick vom Turm der St.-Bartholomäus-Kirche auf den Masarykovo-Platz in Pelhřimov.",
    "back": "Zurück zu Europe Explorer",
    "story": "Pelhřimov wird bereits in Schriftquellen des 13. Jahrhunderts erwähnt. Die ältere Siedlung lag bei der St.-Veits-Kirche, während sich die neue Stadt weiter südlich rund um das regelmäßige quadratische Masarykovo náměstí entwickelte. Der Ort gehörte den Prager Bischöfen; der Überlieferung nach geht sein Name auf Bischof Pelhřim zurück, lateinisch Pelegrinus. Seit dem 14. Jahrhundert erhielt die Stadt steinerne Befestigungen, von denen Teile mit drei Stadttoren erhalten geblieben sind. Renaissance- und Barockhäuser mit Arkaden säumen den Hauptplatz. Sehenswert sind das Šrejnar-Haus und das Fára-Haus mit seiner kubistisch geprägten Fassade. Über den Dächern erhebt sich der Turm der St.-Bartholomäus-Kirche, von dem sich ein weiter Blick über die Stadt und die sanften Höhen der Vysočina bietet. Im Unteren Tor, auch Jihlava-Tor genannt, befindet sich das Museum der Rekorde und Kuriositäten, das Pelhřimov den Beinamen Stadt der Rekorde eingebracht hat. Hinzu kommen das Schloss der Herren von Říčany, die St.-Veits-Kirche und die Stadtgärten. Pelhřimov verbindet mittelalterliche Stadtgeschichte, vielfältige Architektur und einen überraschend spielerischen Charakter."
  },
  "en": {
    "locale": "en_US",
    "title": "Pelhřimov – historic town and the Town of Records | Europe Explorer",
    "description": "Discover Pelhřimov: Masaryk Square, medieval town gates, St Bartholomew’s Church and the Museum of Records and Curiosities.",
    "kicker": "The gateway to Vysočina, full of unusual stories",
    "lead": "Behind its historic walls are arcaded townhouses, the tower of St Bartholomew and a gate filled with world records. Pelhřimov blends medieval heritage with a wonderfully playful identity.",
    "support": "Explore historic Pelhřimov and other remarkable places in Vysočina on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "Where history meets extraordinary records",
    "factLabel": "Did you know?",
    "fact": "Pelhřimov’s historic core was declared an urban heritage reserve in 1969.",
    "imageAlt": "View from the tower of St Bartholomew’s Church over Masaryk Square in Pelhřimov.",
    "back": "Back to Europe Explorer",
    "story": "Pelhřimov appears in historical records as early as the thirteenth century. Its older settlement grew around the Church of St Vitus, while the new town developed farther south around the regular, square-shaped Masaryk Square. The town belonged to the bishops of Prague, and local tradition links its name to Bishop Pelhřim, known in Latin as Pelegrinus. From the fourteenth century onward, stone fortifications were built, and sections of the walls with three town gates have survived. Renaissance and Baroque houses with arcades line the square, including the notable Šrejnar House and Fára House, whose façade takes on a Cubist character. Above the rooftops rises the tower of St Bartholomew’s Church, offering views across the town and the rolling Vysočina countryside. The Lower Gate, also known as the Jihlava Gate, now houses the Museum of Records and Curiosities, which gave Pelhřimov its popular nickname, the Town of Records. Other highlights include the former chateau of the Lords of Říčany, St Vitus’s Church and the town gardens. Pelhřimov brings together a preserved historic core, diverse architecture and a playful modern identity."
  },
  "es": {
    "locale": "es_ES",
    "title": "Pelhřimov – ciudad histórica y ciudad de los récords | Europe Explorer",
    "description": "Descubre Pelhřimov: la plaza Masaryk, las puertas medievales, la iglesia de San Bartolomé y el Museo de los Récords.",
    "kicker": "La puerta de Vysočina llena de historias extraordinarias",
    "lead": "Tras sus murallas históricas esperan casas con soportales, la torre de San Bartolomé y una puerta repleta de récords. Pelhřimov une patrimonio medieval y una identidad muy singular.",
    "support": "Explora el centro histórico de Pelhřimov y otros lugares destacados de Vysočina en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Donde la historia se encuentra con los récords",
    "factLabel": "¿Sabías que…?",
    "fact": "El centro histórico de Pelhřimov fue declarado reserva monumental urbana en 1969.",
    "imageAlt": "Vista desde la torre de la iglesia de San Bartolomé hacia la plaza Masaryk de Pelhřimov.",
    "back": "Volver a Europe Explorer",
    "story": "Pelhřimov aparece en documentos históricos desde el siglo XIII. El asentamiento más antiguo creció alrededor de la iglesia de San Vito, mientras que la nueva ciudad se desarrolló más al sur, en torno a la regular plaza cuadrada de Masaryk. La localidad perteneció a los obispos de Praga y la tradición relaciona su nombre con el obispo Pelhřim, llamado Pelegrino en latín. Desde el siglo XIV se construyeron fortificaciones de piedra, de las que aún se conservan tramos de muralla y tres puertas históricas. La plaza está rodeada de casas renacentistas y barrocas con soportales; destacan la Casa Šrejnar y la Casa Fára, cuya fachada presenta formas cubistas. Sobre los tejados se alza la torre de la iglesia de San Bartolomé, desde donde se contempla la ciudad y las suaves colinas de Vysočina. La Puerta Baja, también llamada Puerta de Jihlava, alberga hoy el Museo de los Récords y las Curiosidades, que dio a Pelhřimov su apodo de ciudad de los récords. También merecen una visita el antiguo castillo de los señores de Říčany, la iglesia de San Vito y los jardines municipales. Pelhřimov combina patrimonio medieval, arquitectura diversa y una identidad moderna llena de curiosidades."
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Pelhřimov – ville historique et ville des records | Europe Explorer",
    "description": "Découvrez Pelhřimov : la place Masaryk, les portes médiévales, l’église Saint-Barthélemy et le Musée des records.",
    "kicker": "La porte de la Vysočina aux histoires étonnantes",
    "lead": "Derrière les anciennes fortifications se trouvent des maisons à arcades, la tour Saint-Barthélemy et une porte consacrée aux records. Pelhřimov mêle patrimoine médiéval et esprit ludique.",
    "support": "Explorez le centre historique de Pelhřimov et les lieux remarquables de la Vysočina sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Là où l’histoire rencontre les records",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le centre historique de Pelhřimov a été classé réserve patrimoniale urbaine en 1969.",
    "imageAlt": "Vue depuis la tour de l’église Saint-Barthélemy sur la place Masaryk à Pelhřimov.",
    "back": "Retour à Europe Explorer",
    "story": "Pelhřimov est mentionnée dans les sources historiques dès le XIIIe siècle. Le premier noyau d’habitat se développa autour de l’église Saint-Guy, tandis que la nouvelle ville prit forme plus au sud, autour de la place carrée et régulière Masaryk. La localité appartenait aux évêques de Prague et la tradition associe son nom à l’évêque Pelhřim, appelé Pelegrinus en latin. À partir du XIVe siècle, la ville se dota de fortifications en pierre, dont subsistent des portions de remparts et trois portes historiques. Des maisons Renaissance et baroques à arcades bordent la place ; la maison Šrejnar et la maison Fára, à la façade d’inspiration cubiste, comptent parmi les plus remarquables. Au-dessus des toits s’élève la tour de l’église Saint-Barthélemy, qui offre une vue sur la ville et les collines de la Vysočina. La porte basse, dite porte de Jihlava, abrite aujourd’hui le Musée des records et des curiosités, à l’origine du surnom de Pelhřimov : la ville des records. La ville possède aussi le château des seigneurs de Říčany, l’église Saint-Guy et les jardins municipaux. Pelhřimov associe patrimoine médiéval, diversité architecturale et identité contemporaine pleine de surprises."
  },
  "it": {
    "locale": "it_IT",
    "title": "Pelhřimov – città storica e città dei record | Europe Explorer",
    "description": "Scopri Pelhřimov: piazza Masaryk, porte medievali, chiesa di San Bartolomeo e Museo dei Record e delle Curiosità.",
    "kicker": "La porta della Vysočina, ricca di storie insolite",
    "lead": "Dietro le mura storiche si trovano case con portici, la torre di San Bartolomeo e una porta piena di record. Pelhřimov unisce il patrimonio medievale a un’identità sorprendentemente giocosa.",
    "support": "Esplora il centro storico di Pelhřimov e gli altri luoghi interessanti della Vysočina sulla mappa di Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Dove la storia incontra i record",
    "factLabel": "Lo sapevi?",
    "fact": "Il centro storico di Pelhřimov è stato dichiarato riserva monumentale urbana nel 1969.",
    "imageAlt": "Veduta dalla torre della chiesa di San Bartolomeo su piazza Masaryk a Pelhřimov.",
    "back": "Torna a Europe Explorer",
    "story": "Pelhřimov compare nelle fonti storiche già nel XIII secolo. Il nucleo abitato più antico si sviluppò intorno alla chiesa di San Vito, mentre la città nuova crebbe più a sud attorno alla regolare piazza quadrata Masaryk. La località appartenne ai vescovi di Praga e la tradizione collega il suo nome al vescovo Pelhřim, in latino Pelegrinus. Dal XIV secolo furono costruite fortificazioni in pietra, di cui restano tratti delle mura e tre porte cittadine. La piazza è circondata da case rinascimentali e barocche con portici; tra le più notevoli figurano la Casa Šrejnar e la Casa Fára, dalla facciata con forme cubiste. Sopra i tetti si innalza la torre della chiesa di San Bartolomeo, da cui si gode una vista sulla città e sulle dolci colline della Vysočina. La Porta Inferiore, detta anche Porta di Jihlava, ospita oggi il Museo dei Record e delle Curiosità, che ha dato a Pelhřimov il soprannome di città dei record. Da visitare anche il castello dei signori di Říčany, la chiesa di San Vito e i giardini municipali. Pelhřimov unisce un centro storico ricco, architetture diverse e un’identità contemporanea sorprendente."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Pelhřimov – historische stad en Stad van de Records | Europe Explorer",
    "description": "Ontdek Pelhřimov: het Masarykovo-plein, middeleeuwse stadspoorten, de Sint-Bartholomeüskerk en het Museum van Records en Curiosa.",
    "kicker": "De poort naar Vysočina vol bijzondere verhalen",
    "lead": "Achter de historische stadsmuren wachten huizen met arcades, de toren van Sint-Bartholomeüs en een poort vol records. Pelhřimov combineert middeleeuws erfgoed met een speelse identiteit.",
    "support": "Ontdek het historische centrum van Pelhřimov en andere bijzondere plekken in Vysočina op de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Waar geschiedenis en records samenkomen",
    "factLabel": "Wist je dat?",
    "fact": "Het historische centrum van Pelhřimov werd in 1969 uitgeroepen tot stedelijk monumentenreservaat.",
    "imageAlt": "Uitzicht vanaf de toren van de Sint-Bartholomeüskerk op het Masarykovo-plein in Pelhřimov.",
    "back": "Terug naar Europe Explorer",
    "story": "Pelhřimov wordt al in historische bronnen uit de dertiende eeuw genoemd. De oudste nederzetting groeide rond de Sint-Vituskerk, terwijl de nieuwe stad zich verder naar het zuiden ontwikkelde rond het regelmatige, vierkante Masarykovo náměstí. De plaats behoorde toe aan de bisschoppen van Praag; volgens de overlevering verwijst de naam naar bisschop Pelhřim, in het Latijn Pelegrinus. Vanaf de veertiende eeuw kreeg de stad stenen verdedigingswerken. Delen van de stadsmuur en drie historische stadspoorten zijn bewaard gebleven. Renaissance- en barokhuizen met arcades omringen het plein. Opvallend zijn het Šrejnarhuis en het Fárahuis met zijn kubistische gevelvormen. Boven de daken steekt de toren van de Sint-Bartholomeüskerk uit, met uitzicht over de stad en het glooiende landschap van Vysočina. In de Lage Poort, ook de Jihlava-poort genoemd, is tegenwoordig het Museum van Records en Curiosa gevestigd. Dit museum bezorgde Pelhřimov de bijnaam Stad van de Records. Andere bezienswaardigheden zijn het kasteel van de heren van Říčany, de Sint-Vituskerk en de stadstuinen. Pelhřimov combineert middeleeuws erfgoed, uiteenlopende bouwstijlen en een speelse moderne identiteit."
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
    { '@type': 'ListItem', position: 3, name: 'Pelhřimov', item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Pelhřimov', alternateName: ['Pilgrams', 'Pelegrin'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 49.430778, longitude: 15.223456 } },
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
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region.route}">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Pelhřimov</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Pelhřimov</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${await destinationDiscoveryHtml(lang, 'cz-pelhrimov')}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
