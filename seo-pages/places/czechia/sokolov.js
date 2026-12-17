const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/sokolov'
const CENTER = { lat: '50.180583', lon: '12.639028', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = {
  cs: 'Západní Čechy', de: 'Westböhmen', en: 'West Bohemia',
  es: 'Bohemia Occidental', fr: 'Bohême occidentale',
  it: 'Boemia occidentale', nl: 'West-Bohemen'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Sokolov – zámek, hornická historie a příběh sokolníka | Europe Explorer',
    description: 'Poznejte Sokolov: město na soutoku Ohře a Svatavy se zámkem, hornickým muzeem, barokními památkami a příběhem ukrytým v městské kašně.',
    kicker: 'Město, kde se potkává šlechtická minulost s příběhem uhlí',
    lead: 'Sokolov leží v srdci někdejšího hornického kraje, ale jeho příběh nezačíná v dolech. V historickém centru stojí zámek s kořeny ve 13. století, barokní kostely i kašna, která připomíná legendárního sokolníka a dávnou chmelařskou tradici.',
    support: 'Mapové zajímavosti z této oblasti pro vás připravujeme. Na mapě si můžete otevřít polohu historického centra Sokolova.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Od středověké tvrze k městu uhlí a chmele',
    story: 'První písemná zmínka o Sokolovu pochází z 13. dubna 1279 a připomíná šlechtický rod Nothaftů. Archeologický výzkum potvrdil, že na místě dnešního zámku stála už ve 13. století kamenná tvrz. Město získalo práva roku 1313 a v dalších staletích se o zdejší panství střídaly významné rody – Šlikové a po nich Nosticové. Ti zásadně ovlivnili podobu zdejšího sídla: původní hrad byl v 17. století přestavěn na barokní zámek a roku 1805 získal klasicistní podobu. Dnes v něm sídlí Muzeum Sokolov, které uchovává příběhy regionu, jeho přírody i hornictví. Zámecké sklepy s expozicí sokolovského pokladu, geologie a archeologie se návštěvníkům otevřely v roce 2019. Na Starém náměstí se setkávají další vrstvy městské historie. Kostel svatého Jakuba Většího připomíná barokní přestavbu, mariánský sloup byl vztyčen roku 1701 a městská kašna se sochou sokolníka pochází z roku 1717. Postava muže se sokolem a psem odkazuje na pověst o vzniku města; chmelové ratolesti na sloupu zase připomínají dobu, kdy se v okolí pěstoval proslulý chmel. Sokolov se v 19. století proměnil s rozvojem těžby hnědého uhlí a průmyslu v celé pánvi. Právě kontrast šlechtického sídla, starých městských památek a hornické krajiny dává městu jeho osobitý charakter.',
    factLabel: 'Věděli jste?', fact: 'Sokolovská kašna se sochou sokolníka byla instalována roku 1717. Chmelové ratolesti na jejím sloupu připomínají místní chmelařskou tradici, která předcházela rozsáhlé těžbě uhlí.',
    imageAlt: 'Klasicistní zámek Sokolov s věžemi a historickou fasádou',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Sokolov – Schloss, Bergbaugeschichte und die Legende des Falkners | Europe Explorer',
    description: 'Entdecken Sie Sokolov: eine Stadt am Zusammenfluss von Eger und Zwodau mit Schloss, Bergbaumuseum, barocken Sehenswürdigkeiten und einer besonderen Brunnenlegende.',
    kicker: 'Eine Stadt zwischen adeliger Vergangenheit und Kohlegeschichte',
    lead: 'Sokolov liegt im Herzen einer ehemaligen Bergbauregion, doch seine Geschichte beginnt nicht unter Tage. Im historischen Zentrum stehen ein Schloss mit Wurzeln im 13. Jahrhundert, barocke Kirchen und ein Brunnen, der an einen legendären Falkner und den einst berühmten Hopfenanbau erinnert.',
    support: 'Die Kartenhighlights dieser Gegend werden noch ergänzt. Auf der Karte können Sie bereits die Lage der historischen Innenstadt von Sokolov öffnen.',
    cta: 'Auf der Karte entdecken',
    storyTitle: 'Von der mittelalterlichen Burg zur Stadt des Bergbaus und Hopfens',
    story: 'Die erste schriftliche Erwähnung von Sokolov stammt vom 13. April 1279 und nennt die Adelsfamilie Nothaft. Archäologische Untersuchungen bestätigten, dass auf dem Gelände des heutigen Schlosses bereits im 13. Jahrhundert eine steinerne Burg stand. 1313 erhielt der Ort Stadtrechte. In den folgenden Jahrhunderten wechselten bedeutende Adelsgeschlechter als Besitzer der Herrschaft: zunächst die Šlik, später die Nostitz. Sie prägten auch das Schloss: Im 17. Jahrhundert wurde die ältere Burg zu einem Barockschloss umgebaut, 1805 erhielt es sein klassizistisches Erscheinungsbild. Heute beherbergt das Gebäude das Museum Sokolov, das die Geschichte, Natur und Bergbautradition der Region vermittelt. Die Schlosskeller mit Ausstellungen zum Sokolover Schatz, zur Geologie und Archäologie wurden 2019 zugänglich gemacht. Auf dem Alten Platz begegnen Besucher weiteren Kapiteln der Stadtgeschichte. Die Jakobskirche erinnert an die barocke Umgestaltung, die Mariensäule wurde 1701 errichtet und der Stadtbrunnen mit der Figur eines Falkners stammt aus dem Jahr 1717. Der Mann mit Falke und Hund verweist auf eine Sage über die Entstehung der Stadt; Hopfenranken am Säulenschaft erinnern daran, dass die Gegend einst für ihren Hopfen bekannt war. Im 19. Jahrhundert veränderten der Braunkohlebergbau und die Industrie das Gesicht Sokolovs und des gesamten Beckens. Gerade der Kontrast zwischen Adelssitz, historischen Stadtdenkmälern und Bergbaulandschaft macht den besonderen Charakter der Stadt aus.',
    factLabel: 'Schon gewusst?', fact: 'Der Stadtbrunnen mit dem Falkner wurde 1717 aufgestellt. Die Hopfenranken am Säulenschaft erinnern an den Hopfenanbau, der dem großflächigen Kohlebergbau vorausging.',
    imageAlt: 'Das klassizistische Schloss Sokolov mit seinen Türmen und der historischen Fassade',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Sokolov – a château, mining heritage and the legend of the falconer | Europe Explorer',
    description: 'Discover Sokolov, a town at the confluence of the Ohře and Svatava rivers, with a historic château, mining museum, Baroque landmarks and a memorable town-fountain legend.',
    kicker: 'A town where aristocratic history meets the age of coal',
    lead: 'Sokolov lies at the heart of a former mining region, but its story began long before the mines. Its historic centre brings together a château with 13th-century roots, Baroque landmarks and a fountain recalling a legendary falconer and the area’s hop-growing past.',
    support: 'We are preparing the area’s map highlights. You can already open the location of Sokolov’s historic centre on the Europe Explorer map.',
    cta: 'Explore on the map',
    storyTitle: 'From a medieval stronghold to a town shaped by coal and hops',
    story: 'The first written reference to Sokolov dates to 13 April 1279 and mentions the noble Nothaft family. Archaeological research has confirmed that a stone manor stood on the site of today’s château as early as the 13th century. The settlement received town rights in 1313. Over the following centuries, the estate passed between influential noble families, first the Šliks and later the Nostitz family. They also shaped the residence: the earlier castle was rebuilt as a Baroque château in the 17th century, then given its Neoclassical appearance in 1805. Today it houses the Sokolov Museum, whose exhibitions explore the region’s history, natural environment and mining heritage. The château cellars, with displays devoted to the Sokolov treasure, geology and archaeology, opened to visitors in 2019. The Old Square reveals other layers of the town’s past. The Church of St James the Greater recalls the Baroque period, the Marian column was erected in 1701, and the town fountain crowned by a falconer dates from 1717. The figure of a man holding a falcon, with a dog at his feet, refers to a local foundation legend; hop vines around the column recall a time when the district was known for its hop gardens. During the 19th century, brown-coal mining and related industry transformed Sokolov and the surrounding basin. The contrast between the aristocratic residence, historic town monuments and the industrial landscape gives Sokolov its distinctive identity.',
    factLabel: 'Did you know?', fact: 'Sokolov’s falconer fountain was installed in 1717. The hop vines on its column recall the local hop-growing tradition that came before large-scale coal mining.',
    imageAlt: 'Neoclassical Sokolov Château with its towers and historic façade',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Sokolov – castillo, patrimonio minero y la leyenda del halconero | Europe Explorer',
    description: 'Descubre Sokolov, junto a la confluencia de los ríos Ohře y Svatava: un castillo histórico, un museo minero, monumentos barrocos y una curiosa leyenda local.',
    kicker: 'Una ciudad entre el pasado aristocrático y la historia del carbón',
    lead: 'Sokolov se encuentra en el corazón de una antigua región minera, pero su historia comenzó mucho antes de las minas. El centro histórico reúne un castillo con raíces en el siglo XIII, monumentos barrocos y una fuente que recuerda a un legendario halconero y al antiguo cultivo del lúpulo.',
    support: 'Estamos preparando los puntos de interés de esta zona para el mapa. Mientras tanto, puedes abrir la ubicación del centro histórico de Sokolov en Europe Explorer.',
    cta: 'Explorar en el mapa',
    storyTitle: 'De fortaleza medieval a ciudad marcada por el carbón y el lúpulo',
    story: 'La primera mención escrita de Sokolov data del 13 de abril de 1279 y hace referencia a la familia noble Nothaft. Las investigaciones arqueológicas confirmaron que ya en el siglo XIII existía una fortaleza de piedra en el lugar donde hoy se encuentra el castillo. La localidad recibió derechos municipales en 1313. Durante los siglos siguientes, el señorío pasó por manos de importantes familias nobles: primero los Šlik y después los Nostitz. También transformaron la residencia: el antiguo castillo se reconstruyó como palacio barroco en el siglo XVII y en 1805 adquirió su aspecto neoclásico. Actualmente alberga el Museo de Sokolov, dedicado a la historia, la naturaleza y la tradición minera de la región. Las bodegas del castillo, con exposiciones sobre el tesoro de Sokolov, la geología y la arqueología, se abrieron al público en 2019. En la Plaza Vieja aparecen otras capas de la historia local. La iglesia de Santiago el Mayor recuerda la época barroca, la columna mariana se levantó en 1701 y la fuente municipal con la figura de un halconero data de 1717. El hombre con un halcón en la mano y un perro a sus pies alude a una leyenda sobre el origen de la ciudad; las ramas de lúpulo de la columna evocan una época en la que la zona era conocida por sus cultivos. En el siglo XIX, la minería del lignito y la industria transformaron Sokolov y toda la cuenca. El contraste entre la residencia aristocrática, los monumentos históricos y el paisaje industrial define la personalidad de la ciudad.',
    factLabel: '¿Sabías que…?', fact: 'La fuente del halconero de Sokolov se instaló en 1717. Las ramas de lúpulo de su columna recuerdan la tradición local del cultivo del lúpulo, anterior a la minería del carbón a gran escala.',
    imageAlt: 'El castillo neoclásico de Sokolov con sus torres y fachada histórica',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Sokolov – château, patrimoine minier et légende du fauconnier | Europe Explorer',
    description: 'Découvrez Sokolov, au confluent de l’Ohře et de la Svatava : un château historique, un musée minier, des monuments baroques et une légende locale.',
    kicker: 'Une ville entre passé aristocratique et histoire du charbon',
    lead: 'Sokolov se trouve au cœur d’une ancienne région minière, mais son histoire commence bien avant les mines. Son centre historique réunit un château aux origines médiévales, des monuments baroques et une fontaine évoquant un fauconnier légendaire ainsi que l’ancienne culture du houblon.',
    support: 'Nous préparons les points d’intérêt de cette région pour la carte. Vous pouvez déjà ouvrir la position du centre historique de Sokolov dans Europe Explorer.',
    cta: 'Explorer sur la carte',
    storyTitle: 'De la forteresse médiévale à la ville du charbon et du houblon',
    story: 'La première mention écrite de Sokolov date du 13 avril 1279 et cite la famille noble des Nothaft. Les recherches archéologiques ont confirmé qu’une forteresse de pierre se trouvait déjà au XIIIe siècle à l’emplacement du château actuel. La localité obtint ses droits de ville en 1313. Au cours des siècles suivants, le domaine passa entre les mains de grandes familles nobles, d’abord les Šlik puis les Nostitz. Elles transformèrent également la résidence : l’ancien château fut reconstruit en château baroque au XVIIe siècle, avant de recevoir son apparence néoclassique en 1805. Il abrite aujourd’hui le musée de Sokolov, consacré à l’histoire, à la nature et au patrimoine minier de la région. Les caves du château, qui présentent le trésor de Sokolov ainsi que des collections de géologie et d’archéologie, ont été ouvertes au public en 2019. La Vieille Place révèle d’autres strates de l’histoire locale. L’église Saint-Jacques-le-Majeur rappelle les transformations baroques, la colonne mariale fut érigée en 1701 et la fontaine municipale surmontée d’un fauconnier date de 1717. L’homme tenant un faucon, accompagné d’un chien, renvoie à une légende sur la fondation de la ville ; les rameaux de houblon autour de la colonne rappellent l’époque où la région était réputée pour cette culture. Au XIXe siècle, l’exploitation du lignite et l’industrie ont profondément transformé Sokolov et son bassin. Le contraste entre demeure aristocratique, monuments historiques et paysage industriel donne à la ville son caractère singulier.',
    factLabel: 'Le saviez-vous ?', fact: 'La fontaine du fauconnier de Sokolov fut installée en 1717. Les rameaux de houblon sur sa colonne rappellent la tradition locale de culture du houblon, antérieure à l’exploitation industrielle du charbon.',
    imageAlt: 'Le château néoclassique de Sokolov avec ses tours et sa façade historique',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Sokolov – castello, storia mineraria e la leggenda del falconiere | Europe Explorer',
    description: 'Scopri Sokolov, alla confluenza dei fiumi Ohře e Svatava: un castello storico, un museo minerario, monumenti barocchi e una curiosa leggenda locale.',
    kicker: 'Una città tra passato aristocratico e storia del carbone',
    lead: 'Sokolov si trova nel cuore di un’antica regione mineraria, ma la sua storia comincia molto prima delle miniere. Il centro storico riunisce un castello dalle origini medievali, monumenti barocchi e una fontana che ricorda un leggendario falconiere e la tradizione locale del luppolo.',
    support: 'Stiamo preparando i punti di interesse di questa zona per la mappa. Intanto puoi aprire la posizione del centro storico di Sokolov su Europe Explorer.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Dalla fortezza medievale alla città del carbone e del luppolo',
    story: 'La prima menzione scritta di Sokolov risale al 13 aprile 1279 e cita la famiglia nobile dei Nothaft. Le ricerche archeologiche hanno confermato che già nel XIII secolo sul luogo dell’attuale castello sorgeva una fortezza in pietra. La località ottenne i diritti di città nel 1313. Nei secoli successivi la signoria passò tra importanti famiglie nobili: prima gli Šlik e poi i Nostitz. Furono loro a trasformare anche la residenza: il castello più antico venne ricostruito in stile barocco nel XVII secolo e nel 1805 assunse l’aspetto neoclassico. Oggi ospita il Museo di Sokolov, con esposizioni dedicate alla storia, alla natura e all’attività mineraria della regione. Le cantine del castello, con la mostra sul tesoro di Sokolov e le sezioni di geologia e archeologia, sono state aperte al pubblico nel 2019. La Piazza Vecchia racconta altri capitoli della storia cittadina. La chiesa di San Giacomo Maggiore conserva la memoria delle trasformazioni barocche, la colonna mariana fu eretta nel 1701 e la fontana municipale con la statua di un falconiere risale al 1717. La figura con un falco sul braccio e un cane ai piedi richiama una leggenda sulle origini della città; i tralci di luppolo sulla colonna ricordano il periodo in cui la zona era nota per questa coltivazione. Nel XIX secolo l’estrazione della lignite e l’industria cambiarono profondamente Sokolov e l’intero bacino. Il contrasto tra residenza aristocratica, monumenti storici e paesaggio industriale definisce l’identità della città.',
    factLabel: 'Lo sapevi?', fact: 'La fontana del falconiere di Sokolov fu installata nel 1717. I tralci di luppolo sulla colonna ricordano la tradizione locale della coltivazione del luppolo, precedente all’estrazione industriale del carbone.',
    imageAlt: 'Il castello neoclassico di Sokolov con le sue torri e la facciata storica',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Sokolov – kasteel, mijnbouwgeschiedenis en de legende van de valkenier | Europe Explorer',
    description: 'Ontdek Sokolov, bij de samenvloeiing van de Ohře en Svatava: een historisch kasteel, mijnmuseum, barokke monumenten en een bijzondere stadslegende.',
    kicker: 'Een stad tussen adellijk verleden en de geschiedenis van steenkool',
    lead: 'Sokolov ligt in het hart van een voormalige mijnstreek, maar zijn verhaal begon lang voordat de mijnen het landschap veranderden. In het historische centrum staan een kasteel met middeleeuwse wortels, barokke monumenten en een fontein die herinnert aan een legendarische valkenier en de vroegere hopteelt.',
    support: 'We bereiden de bezienswaardigheden van dit gebied voor de kaart voor. Je kunt alvast de ligging van het historische centrum van Sokolov openen op de Europe Explorer-kaart.',
    cta: 'Ontdek op de kaart',
    storyTitle: 'Van middeleeuwse burcht tot stad van steenkool en hop',
    story: 'De eerste schriftelijke vermelding van Sokolov dateert van 13 april 1279 en noemt de adellijke familie Nothaft. Archeologisch onderzoek heeft bevestigd dat op de plaats van het huidige kasteel al in de dertiende eeuw een stenen burcht stond. De plaats kreeg stadsrechten in 1313. In de eeuwen daarna wisselden invloedrijke adellijke families elkaar als bezitters van het landgoed af: eerst de Šliks en later de Nostitz-familie. Zij veranderden ook de residentie: de oudere burcht werd in de zeventiende eeuw verbouwd tot barok kasteel en kreeg in 1805 zijn classicistische uiterlijk. Tegenwoordig is het gebouw de thuisbasis van het Museum Sokolov, met tentoonstellingen over de geschiedenis, natuur en mijnbouw van de streek. De kasteelgewelven met de expositie over de schat van Sokolov, geologie en archeologie werden in 2019 voor bezoekers geopend. Op het Oude Plein komen andere lagen van de stadsgeschiedenis samen. De Sint-Jacobuskerk herinnert aan de barokke periode, de Mariakolom werd in 1701 opgericht en de stadsfontein met een valkenier dateert uit 1717. De man met een valk op zijn arm en een hond aan zijn voeten verwijst naar een legende over het ontstaan van de stad; de hopranken rond de zuil herinneren aan de tijd waarin de streek bekendstond om zijn hopteelt. In de negentiende eeuw veranderden bruinkoolwinning en industrie het aanzien van Sokolov en het hele bekken. Juist het contrast tussen adellijke residentie, historische monumenten en industrieel landschap geeft de stad haar eigen karakter.',
    factLabel: 'Wist je dat?', fact: 'De valkeniersfontein van Sokolov werd in 1717 geplaatst. De hopranken op de zuil herinneren aan de plaatselijke hopteelt, die voorafging aan de grootschalige steenkoolwinning.',
    imageAlt: 'Het classicistische kasteel van Sokolov met zijn torens en historische gevel',
    back: 'Terug naar Europe Explorer'
  }
}
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Z%C3%A1mek_Sokolov_%2812%29.jpg/960px-Z%C3%A1mek_Sokolov_%2812%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Z%C3%A1mek_Sokolov_(12).jpg',
  author: 'Lubor Ferenc',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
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
  const t = LANGS[lang], canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const regionName = REGION[lang]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Sokolov', alternateName: ['Falknov nad Ohří', 'Falkenau an der Eger'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Karlovy Vary Region' }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: lang === 'cs' ? 'Česko' : lang === 'de' ? 'Tschechien' : lang === 'en' ? 'Czechia' : lang === 'es' ? 'Chequia' : lang === 'fr' ? 'Tchéquie' : lang === 'it' ? 'Cechia' : 'Tsjechië', item: SITE + '/' + lang + '/places/czechia' },
      { '@type': 'ListItem', position: 2, name: regionName, item: SITE + '/' + lang + '/places/czechia/west-bohemia' },
      { '@type': 'ListItem', position: 3, name: 'Sokolov', item: canonical }
    ] }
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{margin-bottom:26px;display:flex;gap:10px;flex-wrap:wrap;align-items:center;font:11px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.eyebrow a{color:#f2a65a;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.hero-photo{margin-top:0}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><nav class="eyebrow" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${lang === 'cs' ? 'Česko' : lang === 'de' ? 'Tschechien' : lang === 'en' ? 'Czechia' : lang === 'es' ? 'Chequia' : lang === 'fr' ? 'Tchéquie' : lang === 'it' ? 'Cechia' : 'Tsjechië'}</a><span aria-hidden="true">›</span><a href="/${lang}/places/czechia/west-bohemia">${escapeHtml(regionName)}</a><span aria-hidden="true">›</span><span aria-current="page">Sokolov</span></nav><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Sokolov</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure><img class="hero-photo" src="${PHOTO.src}" width="960" height="640" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
