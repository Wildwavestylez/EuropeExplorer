import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/milevsko'
const NAME = 'Milevsko'
// The map frame is centred on Náměstí Edvarda Beneše, the historic town square.
// The map frame keeps the historic square, church and old millrace in one visitor-friendly view.
const CENTER = { lat: '49.450300', lon: '14.359322', zoom: '16' }
const DESTINATION = { lat: 49.450300, lon: 14.359322 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Milevsko-kl%C3%A1%C5%A1ter2009b.jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:Milevsko-kl%C3%A1%C5%A1ter2009b.jpg',
  author: 'Ben Skála',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-south-bohemia')
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Milevsko – románský klášter, Jarlochova kronika a slavné maškary | Europe Explorer',
    description: 'Objevte Milevsko: klášter založený roku 1187, románskou baziliku, kostel sv. Jiljí, Jarlochovu kroniku i tradici Milevských maškar.',
    kicker: 'Město, kde se středověké dějiny potkávají s živou tradicí',
    lead: 'Milevsko je známé nejstarším klášterem jižních Čech, mimořádnou románskou bazilikou a masopustním průvodem, který každoročně proměňuje město v barevné jeviště. Jeho příběh spojuje Jarlochovu kroniku, staré kostely i tradici, která žije už od 19. století.',
    support: 'Prozkoumejte klášterní areál, historické náměstí i další zajímavá místa Milevska na mapě Europe Exploreru.',
    cta: 'Prozkoumat Milevsko na mapě',
    storyTitle: 'Město Jarlochovy kroniky a nejstaršího kláštera jižních Čech',
    story: 'Milevsko leží na staré křižovatce cest v krajině severního Písecka. Písemná zmínka z roku 1184 připomíná sídlo velmože Jiřího z Milevska, který zde roku 1187 založil premonstrátskou kanonii. První opat Jarloch, známý také jako Gerlachus, vedl komunitu mnichů přišlých ze Želivi a sepsal letopis, jenž navazuje na Kosmovu kronikářskou tradici a patří k nejstarším českým středověkým kronikám dochovaným v originále. Srdcem areálu je románská trojlodní bazilika Navštívení Panny Marie, později upravovaná v gotickém a barokním slohu. Nedaleko stojí kostel sv. Jiljí, jehož počátky předcházejí založení kláštera. Ve 14. století byl klášter významným duchovním a hospodářským centrem, ale roku 1420 jej zasáhlo husitské násilí. K jeho příběhu patří také Latinská škola, muzeum a nález části hřebu spojovaného s relikvií Svatého kříže v roce 2020. Město však nežije jen minulostí: Milevské maškary, doložené od roku 1862, vrcholí masopustním průvodem. V roce 2026 se ho účastnilo rekordních 1 287 masek.',
    factLabel: 'Věděli jste?',
    fact: 'Milevské maškary mají podobu velkého organizovaného průvodu od roku 1862. V únoru 2026 se do něj zapojilo 1 287 masek, což byl český rekord.',
    imageAlt: 'Románská bazilika v areálu premonstrátského kláštera v Milevsku',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Milevsko – romanisches Kloster, Jarlochs Chronik und Maskenumzug | Europe Explorer',
    description: 'Entdecken Sie Milevsko mit seinem 1187 gegründeten Kloster, der romanischen Basilika, der St.-Ägidius-Kirche und dem berühmten Faschingsumzug.',
    kicker: 'Eine Stadt zwischen mittelalterlicher Geschichte und lebendiger Tradition',
    lead: 'Milevsko ist für das älteste Kloster Südböhmens, seine außergewöhnliche romanische Basilika und einen farbenfrohen Faschingsumzug bekannt. Die Stadt verbindet die Chronik des Abtes Jarloch, alte Kirchen und eine Tradition, die seit dem 19. Jahrhundert weiterlebt.',
    support: 'Entdecken Sie die Klosteranlage, den historischen Platz und weitere Sehenswürdigkeiten von Milevsko auf der Europe-Explorer-Karte.',
    cta: 'Milevsko auf der Karte entdecken',
    storyTitle: 'Die Stadt der Jarloch-Chronik und des ältesten Klosters Südböhmens',
    story: 'Milevsko liegt an einer alten Wegekreuzung im Norden des Bezirks Písek. Eine Urkunde aus dem Jahr 1184 erwähnt den Sitz des Adeligen Jiří von Milevsko, der hier 1187 eine Prämonstratenser-Kanonie gründete. Der erste Abt Jarloch, auch Gerlachus genannt, leitete die aus Želiv eingetroffene Gemeinschaft und verfasste einen Geschichtsbericht, der an die Chroniktradition des Cosmas anknüpft und zu den ältesten im Original erhaltenen böhmischen mittelalterlichen Chroniken zählt. Mittelpunkt der Anlage ist die romanische dreischiffige Basilika Mariä Heimsuchung, die später gotisch und barock umgestaltet wurde. In der Nähe steht die St.-Ägidius-Kirche, deren Ursprünge älter sind als das Kloster. Im 14. Jahrhundert war das Kloster ein bedeutendes geistliches und wirtschaftliches Zentrum, bevor es 1420 von den Hussiten schwer getroffen wurde. Zur Geschichte gehören auch die Lateinschule, das Museum und der Fund eines Nagelfragments, das mit der Reliquie des Heiligen Kreuzes verbunden wird und 2020 entdeckt wurde. Milevsko lebt zugleich durch seine Maskenumzüge: Die organisierte Tradition ist seit 1862 belegt. Im Jahr 2026 nahmen rekordverdächtige 1.287 Masken teil.',
    factLabel: 'Schon gewusst?',
    fact: 'Der große Maskenumzug von Milevsko ist seit 1862 dokumentiert. Im Februar 2026 nahmen 1.287 Maskierte teil – ein tschechischer Rekord.',
    imageAlt: 'Romanische Basilika in der Prämonstratenser-Klosteranlage von Milevsko',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Milevsko – Romanesque monastery, Jarloch’s chronicle and carnival masks | Europe Explorer',
    description: 'Discover Milevsko: its monastery founded in 1187, Romanesque basilica, St Giles Church, Jarloch’s chronicle and famous carnival procession.',
    kicker: 'A town where medieval history meets a living tradition',
    lead: 'Milevsko is known for South Bohemia’s oldest monastery, an exceptional Romanesque basilica and a carnival procession that fills the streets with colour. Its story brings together the chronicle of Abbot Jarloch, ancient churches and a popular tradition dating back to the nineteenth century.',
    support: 'Explore the monastery grounds, historic square and other places of interest in Milevsko on the Europe Explorer map.',
    cta: 'Explore Milevsko on the map',
    storyTitle: 'The town of Jarloch’s chronicle and South Bohemia’s oldest monastery',
    story: 'Milevsko stands at an old crossroads in the northern Písek region. A record from 1184 mentions the residence of the nobleman Jiří of Milevsko, who founded a Premonstratensian canonry here in 1187. Its first abbot, Jarloch, also known as Gerlachus, led monks who came from Želiv and wrote a chronicle continuing the tradition of Cosmas of Prague. It is among the oldest Czech medieval chronicles preserved in its original manuscript. The heart of the complex is the Romanesque three-aisled Basilica of the Visitation of the Virgin Mary, later altered in Gothic and Baroque styles. Nearby stands St Giles Church, whose origins predate the monastery. In the fourteenth century the monastery became an important spiritual and economic centre, but it was devastated during the Hussite campaigns of 1420. Its story also includes the Latin School, the town museum and the 2020 discovery of a fragment of a nail associated with the relic of the True Cross. Milevsko is not only about the Middle Ages: its organised carnival masks procession has been documented since 1862. In 2026, a record 1,287 masked participants joined the parade.',
    factLabel: 'Did you know?',
    fact: 'Milevsko’s organised carnival procession dates back to 1862. In February 2026, 1,287 masked participants took part, setting a Czech record.',
    imageAlt: 'Romanesque basilica in the Premonstratensian monastery complex in Milevsko',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Milevsko – monasterio románico, crónica de Jarloch y carnaval | Europe Explorer',
    description: 'Descubre Milevsko: su monasterio fundado en 1187, la basílica románica, la iglesia de San Gil y el famoso desfile de máscaras.',
    kicker: 'Una ciudad donde la historia medieval convive con una tradición viva',
    lead: 'Milevsko destaca por el monasterio más antiguo de Bohemia del Sur, una basílica románica excepcional y un desfile de carnaval lleno de color. Su historia une la crónica del abad Jarloch, antiguas iglesias y una tradición popular documentada desde el siglo XIX.',
    support: 'Explora el recinto monástico, la plaza histórica y otros lugares de interés de Milevsko en el mapa de Europe Explorer.',
    cta: 'Explorar Milevsko en el mapa',
    storyTitle: 'La ciudad de la crónica de Jarloch y del monasterio más antiguo del sur de Bohemia',
    story: 'Milevsko se encuentra en un antiguo cruce de caminos del norte de la región de Písek. Un documento de 1184 menciona la residencia del noble Jiří de Milevsko, quien fundó aquí una canonjía premonstratense en 1187. Su primer abad, Jarloch, también llamado Gerlachus, dirigió a los monjes llegados desde Želiv y escribió una crónica que continúa la tradición de Cosmas de Praga. Es una de las crónicas medievales checas más antiguas conservadas en su manuscrito original. El centro del conjunto es la basílica románica de tres naves de la Visitación de la Virgen María, transformada posteriormente con elementos góticos y barrocos. Cerca se encuentra la iglesia de San Gil, cuyos orígenes son anteriores al monasterio. En el siglo XIV, el monasterio fue un importante centro espiritual y económico, hasta que sufrió la violencia de las guerras husitas en 1420. Su historia incluye también la Escuela Latina, el museo local y el hallazgo en 2020 de un fragmento de clavo relacionado con la reliquia de la Santa Cruz. Milevsko también conserva una tradición festiva: el desfile organizado de máscaras está documentado desde 1862. En 2026 participaron 1.287 personas enmascaradas, un récord checo.',
    factLabel: '¿Sabías que…?',
    fact: 'El desfile de máscaras de Milevsko está documentado desde 1862. En febrero de 2026 participaron 1.287 personas, estableciendo un récord checo.',
    imageAlt: 'Basílica románica del conjunto del monasterio premonstratense de Milevsko',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Milevsko – monastère roman, chronique de Jarloch et carnaval | Europe Explorer',
    description: 'Découvrez Milevsko : son monastère fondé en 1187, sa basilique romane, l’église Saint-Gilles et son célèbre défilé de masques.',
    kicker: 'Une ville où le Moyen Âge rencontre une tradition vivante',
    lead: 'Milevsko est connue pour le plus ancien monastère de Bohême du Sud, une basilique romane remarquable et un défilé de carnaval haut en couleur. Son histoire associe la chronique de l’abbé Jarloch, de très anciennes églises et une tradition populaire attestée depuis le XIXe siècle.',
    support: 'Explorez le monastère, la place historique et les autres lieux remarquables de Milevsko sur la carte Europe Explorer.',
    cta: 'Explorer Milevsko sur la carte',
    storyTitle: 'La ville de la chronique de Jarloch et du plus ancien monastère de Bohême du Sud',
    story: 'Milevsko se trouve à un ancien carrefour de routes, dans le nord du district de Písek. Un document de 1184 mentionne la résidence du noble Jiří de Milevsko, qui fonda ici une maison canoniale prémontrée en 1187. Son premier abbé, Jarloch, également appelé Gerlachus, dirigea les religieux venus de Želiv et rédigea une chronique prolongeant la tradition de Cosmas de Prague. Elle compte parmi les plus anciennes chroniques médiévales tchèques conservées dans leur manuscrit original. Le cœur du site est la basilique romane à trois nefs de la Visitation de la Vierge Marie, remaniée plus tard dans les styles gothique et baroque. À proximité se trouve l’église Saint-Gilles, dont les origines précèdent le monastère. Au XIVe siècle, le monastère devint un centre spirituel et économique majeur, avant d’être durement touché par les guerres hussites en 1420. Son histoire comprend aussi l’École latine, le musée municipal et la découverte en 2020 d’un fragment de clou associé à la relique de la Vraie Croix. Milevsko reste également animé par son carnaval : le défilé organisé de masques est attesté depuis 1862. En 2026, un record tchèque de 1 287 participants masqués y a été enregistré.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Le défilé de masques de Milevsko est attesté depuis 1862. En février 2026, 1 287 personnes masquées y ont participé, un record tchèque.',
    imageAlt: 'Basilique romane dans l’ensemble du monastère prémontré de Milevsko',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Milevsko – monastero romanico, cronaca di Jarloch e carnevale | Europe Explorer',
    description: 'Scopri Milevsko: il monastero fondato nel 1187, la basilica romanica, la chiesa di San Egidio e la celebre sfilata in maschera.',
    kicker: 'Una città dove il Medioevo incontra una tradizione viva',
    lead: 'Milevsko è famosa per il più antico monastero della Boemia meridionale, una notevole basilica romanica e una colorata sfilata di carnevale. La sua storia intreccia la cronaca dell’abate Jarloch, chiese antiche e una tradizione popolare documentata dal XIX secolo.',
    support: 'Esplora il complesso monastico, la piazza storica e gli altri luoghi d’interesse di Milevsko sulla mappa di Europe Explorer.',
    cta: 'Esplora Milevsko sulla mappa',
    storyTitle: 'La città della cronaca di Jarloch e del più antico monastero della Boemia meridionale',
    story: 'Milevsko sorge su un antico incrocio di vie nel nord del distretto di Písek. Un documento del 1184 ricorda la residenza del nobile Jiří di Milevsko, che qui fondò una canonica premostratense nel 1187. Il primo abate, Jarloch, noto anche come Gerlachus, guidò i monaci giunti da Želiv e scrisse una cronaca che prosegue la tradizione di Cosma di Praga. È una delle più antiche cronache medievali ceche conservate nel manoscritto originale. Il cuore del complesso è la basilica romanica a tre navate della Visitazione della Vergine Maria, modificata in seguito in stile gotico e barocco. Poco distante sorge la chiesa di Sant’Egidio, le cui origini precedono il monastero. Nel XIV secolo il monastero fu un importante centro spirituale ed economico, ma nel 1420 subì le devastazioni delle guerre hussite. La sua storia comprende anche la Scuola Latina, il museo cittadino e il ritrovamento nel 2020 di un frammento di chiodo associato alla reliquia della Vera Croce. Milevsko è viva anche grazie al carnevale: la sfilata organizzata in maschera è documentata dal 1862. Nel 2026 vi hanno partecipato 1.287 maschere, stabilendo un record ceco.',
    factLabel: 'Lo sapevi?',
    fact: 'La sfilata in maschera di Milevsko è documentata dal 1862. Nel febbraio 2026 vi hanno preso parte 1.287 persone mascherate, un record ceco.',
    imageAlt: 'Basilica romanica nel complesso del monastero premostratense di Milevsko',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Milevsko – romaans klooster, kroniek van Jarloch en carnaval | Europe Explorer',
    description: 'Ontdek Milevsko: het in 1187 gestichte klooster, de romaanse basiliek, de Sint-Gilliskerk en de beroemde carnavalsoptocht.',
    kicker: 'Een stad waar middeleeuwse geschiedenis en levende traditie samenkomen',
    lead: 'Milevsko staat bekend om het oudste klooster van Zuid-Bohemen, een bijzondere romaanse basiliek en een kleurrijke carnavalsoptocht. Het verhaal verbindt de kroniek van abt Jarloch, oude kerken en een volkstraditie die sinds de negentiende eeuw is vastgelegd.',
    support: 'Ontdek het kloostercomplex, het historische plein en andere bezienswaardigheden van Milevsko op de Europe Explorer-kaart.',
    cta: 'Ontdek Milevsko op de kaart',
    storyTitle: 'De stad van Jarlochs kroniek en het oudste klooster van Zuid-Bohemen',
    story: 'Milevsko ligt op een oude kruising van handelswegen in het noorden van het district Písek. Een oorkonde uit 1184 vermeldt de residentie van edelman Jiří van Milevsko, die hier in 1187 een premonstratenzer kanunnikenhuis stichtte. De eerste abt, Jarloch, ook bekend als Gerlachus, leidde de monniken die uit Želiv kwamen en schreef een kroniek die voortbouwt op de traditie van Cosmas van Praag. Het is een van de oudste Tsjechische middeleeuwse kronieken die in het oorspronkelijke handschrift bewaard zijn gebleven. Het hart van het complex is de romaanse basiliek met drie beuken, gewijd aan Maria Visitatie, later aangepast in gotische en barokke stijl. Vlakbij staat de Sint-Gilliskerk, waarvan de oorsprong ouder is dan het klooster. In de veertiende eeuw was het klooster een belangrijk geestelijk en economisch centrum, totdat het in 1420 zwaar werd getroffen door de Hussietenoorlogen. Ook de Latijnse school, het stadsmuseum en de vondst in 2020 van een nagelfragment dat met de reliek van het Ware Kruis wordt verbonden, horen bij zijn verhaal. Milevsko leeft daarnaast door het carnaval: de georganiseerde maskeradeoptocht is sinds 1862 gedocumenteerd. In 2026 deden een recordaantal van 1.287 gemaskerde deelnemers mee.',
    factLabel: 'Wist je dat?',
    fact: 'De georganiseerde maskeradeoptocht van Milevsko is sinds 1862 gedocumenteerd. In februari 2026 deden 1.287 gemaskerde deelnemers mee, een Tsjechisch record.',
    imageAlt: 'Romaanse basiliek in het premonstratenzer kloostercomplex van Milevsko',
    back: 'Terug naar Europe Explorer'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>\"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', "'": '&#39;' })[char])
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
  const regionName = region?.localized_names?.[lang] || 'South Bohemia'
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
    { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Milevsko Monastery', 'Jarlochovo Milevsko'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-milevsko')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="932">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}',
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER / DISCOVER</span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + (region?.route || '/places/czechia/south-bohemia') + '">' + escapeHtml(regionName) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + NAME + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>' + NAME + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="932" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}