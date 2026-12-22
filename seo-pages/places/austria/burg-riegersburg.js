const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/burg-riegersburg'
const CENTER = { lat: '47.006451', lon: '15.933270', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = { cs: 'Rakousko', de: 'Österreich', en: 'Austria', es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk' }
const REGION = { cs: 'Štýrsko', de: 'Steiermark', en: 'Styria', es: 'Estiria', fr: 'Styrie', it: 'Stiria', nl: 'Stiermarken' }
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Burg_Riegersburg.jpg/1280px-Burg_Riegersburg.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Burg_Riegersburg.jpg',
  author: 'Haeferl',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1280,
  height: 853
}
const T = {
  cs: {
    photoLabel: 'Foto',
    languageLabel: 'Jazyk',
    locale: 'cs_AT', name: 'Hrad Riegersburg',
    title: 'Hrad Riegersburg – mohutná pevnost na sopečné skále ve Štýrsku | Europe Explorer',
    description: 'Objevte hrad Riegersburg ve Štýrsku: pevnost doloženou roku 1128, čtyři kilometry hradeb a muzea věnovaná dějinám hradu i čarodějnickým procesům.',
    kicker: 'Pevnost, která vyrůstá ze sopečné skály',
    lead: 'Nad jihovýchodním Štýrskem se zvedá hradní komplex, jehož věže a hradby sledují obrys strmé sopečné skály. Riegersburg spojuje středověké kořeny s mohutnou pevnostní architekturou 17. století.',
    support: 'Na mapě Europe Exploreru najdete hrad na jeho skutečném místě nad obcí Riegersburg.',
    cta: 'Najít hrad na mapě',
    storyTitle: 'Sedm bran, jedenáct bastionů a příběh Gallerin',
    story: 'Hradní vrch nad jihovýchodním Štýrskem přitahoval lidi už před tisíci lety; archeologické nálezy dokládají osídlení staré přibližně šest tisíc let. Riegersburg je písemně doložena roku 1128 pod jménem Ruotkerspurch. Dnešní podobu pevnosti výrazně utvářela Elisabeth Katharina von Galler, zvaná Gallerin, která v 17. století nechala areál rozšířit. Sedm bran, jedenáct bastionů, dva příkopy a zhruba čtyři kilometry hradeb proměnily skalní ostroh v mimořádný obranný celek. Roku 1822 koupil hrad při dražbě kníže Jan z Lichtenštejna a rodina jej vlastní dodnes. Hradní muzeum, expozice čarodějnictví a zbrojnice dnes připomínají aristokratický život, vojenské dějiny i temnější kapitoly štýrské minulosti.',
    factLabel: 'Věděli jste?', fact: 'Oficiální historie hradu uvádí sedm bran, jedenáct bastionů, dva příkopy a přibližně čtyři kilometry obranných hradeb.',
    imageAlt: 'Hrad Riegersburg na vrcholu strmé sopečné skály v jihovýchodním Štýrsku',
    visitTitle: 'Naplánujte si návštěvu',
    visitText: 'Do hradu lze vystoupat historickou cestou nebo využít šikmý výtah vybudovaný v roce 2003. Areál nabízí hradní muzeum, Muzeum čarodějnictví a Muzeum zbraní. Otevírací dobu, přístupnost jednotlivých expozic a vstupenky si před cestou ověřte na oficiálním webu.',
    officialLabel: 'Oficiální informace pro návštěvníky', back: 'Zpět do Štýrska'
  },
  de: {
    photoLabel: 'Foto',
    languageLabel: 'Sprache',
    locale: 'de_AT', name: 'Burg Riegersburg',
    title: 'Burg Riegersburg – mächtige Festung auf einem Vulkanfelsen | Europe Explorer',
    description: 'Entdecken Sie die Riegersburg in der Steiermark: eine 1128 erstmals erwähnte Festung mit vier Kilometern Wehrmauern und drei Museen.',
    kicker: 'Eine Festung, die aus dem Vulkanfelsen wächst',
    lead: 'Hoch über der Südoststeiermark folgt die Burg mit ihren Türmen und Mauern dem Umriss eines steilen Vulkanfelsens. Die Riegersburg verbindet mittelalterliche Wurzeln mit der gewaltigen Festungsarchitektur des 17. Jahrhunderts.',
    support: 'Die Europe-Explorer-Karte zeigt die Burg an ihrem tatsächlichen Standort oberhalb des Ortes Riegersburg.',
    cta: 'Burg auf der Karte finden',
    storyTitle: 'Sieben Tore, elf Bastionen und die Geschichte der Gallerin',
    story: 'Der Burgberg über der Südoststeiermark war schon vor Jahrtausenden besiedelt; archäologische Funde belegen eine Nutzung vor rund 6.000 Jahren. Urkundlich erscheint die Riegersburg erstmals 1128 als Ruotkerspurch. Ihr heutiges Erscheinungsbild prägte besonders Elisabeth Katharina von Galler, genannt die Gallerin, die die Festung im 17. Jahrhundert ausbauen ließ. Sieben Tore, elf Bastionen, zwei Gräben und rund vier Kilometer Wehrmauern machten den steilen Felsen zu einer eindrucksvollen Verteidigungsanlage. 1822 erwarb Fürst Johann von Liechtenstein die Burg bei einer Versteigerung; bis heute ist sie im Besitz der fürstlichen Familie. Burgmuseum, Hexenmuseum und Waffenmuseum erzählen heute von höfischem Leben, Militärgeschichte und den dunkleren Kapiteln der steirischen Vergangenheit.',
    factLabel: 'Schon gewusst?', fact: 'Die Burganlage besitzt sieben Tore, elf Bastionen, zwei Gräben und rund vier Kilometer Wehrmauern.',
    imageAlt: 'Burg Riegersburg auf einem steilen Vulkanfelsen in der Südoststeiermark',
    visitTitle: 'Ihren Besuch planen',
    visitText: 'Zur Burg führen der historische Fußweg und ein 2003 errichteter Schrägaufzug. Im Inneren erwarten Sie das Burgmuseum, das Hexenmuseum und das Waffenmuseum. Bitte prüfen Sie Öffnungszeiten, Zugänglichkeit der Ausstellungen und Tickets vor der Anreise auf der offiziellen Website.',
    officialLabel: 'Offizielle Besucherinformationen', back: 'Zurück in die Steiermark'
  },
  en: {
    photoLabel: 'Photo',
    languageLabel: 'Language',
    locale: 'en_AT', name: 'Riegersburg Castle',
    title: 'Riegersburg Castle – a mighty fortress on a volcanic rock | Europe Explorer',
    description: 'Discover Riegersburg Castle in Styria, first recorded in 1128, with four kilometres of defensive walls and museums exploring its history.',
    kicker: 'A fortress rising from volcanic rock',
    lead: 'High above southeastern Styria, towers and ramparts follow the outline of a steep volcanic rock. Riegersburg combines medieval origins with the formidable fortress architecture developed in the seventeenth century.',
    support: 'Find the castle at its precise location above the village of Riegersburg on the Europe Explorer map.',
    cta: 'Find the castle on the map',
    storyTitle: 'Seven gates, eleven bastions and the Gallerin',
    story: 'The rocky hill above southeastern Styria attracted settlers thousands of years ago; archaeological finds point to human activity here around 6,000 years ago. The castle is first documented in 1128 as Ruotkerspurch. Much of the fortress seen today took shape under Elisabeth Katharina von Galler, known as the Gallerin, who expanded it during the seventeenth century. Seven gates, eleven bastions, two moats and four kilometres of defensive walls turned the rock into a formidable stronghold. In 1822, Prince Johann of Liechtenstein bought the castle at auction, and it has remained in the family ever since. Today, the castle museum, Witch Museum and Weapons Museum reveal different layers of Styria’s past, from aristocratic life and military technology to the region’s history of witch trials.',
    factLabel: 'Did you know?', fact: 'The castle’s defences include seven gates, eleven bastions, two moats and about four kilometres of walls.',
    imageAlt: 'Riegersburg Castle crowning a steep volcanic rock in southeastern Styria',
    visitTitle: 'Plan your visit',
    visitText: 'Visitors can climb the historic path or take the inclined lift built in 2003. The complex includes a castle museum, Witch Museum and Weapons Museum. Check current opening times, exhibition access and tickets on the official website before travelling.',
    officialLabel: 'Official visitor information', back: 'Back to Styria'
  },
  es: {
    photoLabel: 'Foto',
    languageLabel: 'Idioma',
    locale: 'es_AT', name: 'Castillo de Riegersburg',
    title: 'Castillo de Riegersburg – fortaleza sobre una roca volcánica | Europe Explorer',
    description: 'Descubre el castillo de Riegersburg, documentado desde 1128, con cuatro kilómetros de murallas y museos sobre la historia de Estiria.',
    kicker: 'Una fortaleza que emerge de la roca volcánica',
    lead: 'Sobre el sureste de Estiria, las torres y murallas del castillo siguen el perfil de una empinada roca volcánica. Riegersburg une sus raíces medievales con la imponente arquitectura defensiva desarrollada en el siglo XVII.',
    support: 'Localiza el castillo sobre el pueblo de Riegersburg en el mapa de Europe Explorer.',
    cta: 'Encontrar el castillo en el mapa',
    storyTitle: 'Siete puertas, once bastiones y la historia de la Gallerin',
    story: 'La colina rocosa sobre el sureste de Estiria estuvo habitada hace unos 6.000 años, según los hallazgos arqueológicos. El castillo aparece documentado por primera vez en 1128 como Ruotkerspurch. Buena parte de la fortaleza actual tomó forma bajo Elisabeth Katharina von Galler, conocida como la Gallerin, que impulsó su ampliación durante el siglo XVII. Siete puertas, once bastiones, dos fosos y cuatro kilómetros de murallas convirtieron el peñasco en un complejo sistema defensivo. En 1822, el príncipe Johann de Liechtenstein adquirió el castillo en una subasta, y desde entonces pertenece a su familia. Hoy, el museo del castillo, el Museo de las Brujas y el Museo de Armas recorren la vida aristocrática, la historia militar y los procesos por brujería de Estiria.',
    factLabel: '¿Sabías que…?', fact: 'La fortaleza cuenta con siete puertas, once bastiones, dos fosos y unos cuatro kilómetros de murallas defensivas.',
    imageAlt: 'Castillo de Riegersburg sobre una empinada roca volcánica en el sureste de Estiria',
    visitTitle: 'Prepara tu visita',
    visitText: 'Se puede subir por el camino histórico o utilizar el ascensor inclinado construido en 2003. El recinto alberga el museo del castillo, el Museo de las Brujas y el Museo de Armas. Consulta los horarios, el acceso a las exposiciones y las entradas en la web oficial antes de viajar.',
    officialLabel: 'Información oficial para visitantes', back: 'Volver a Estiria'
  },
  fr: {
    photoLabel: 'Photo',
    languageLabel: 'Langue',
    locale: 'fr_AT', name: 'Château de Riegersburg',
    title: 'Château de Riegersburg – forteresse sur un rocher volcanique | Europe Explorer',
    description: 'Découvrez le château de Riegersburg, attesté dès 1128, ses quatre kilomètres de remparts et ses musées consacrés à son histoire.',
    kicker: 'Une forteresse dressée sur la roche volcanique',
    lead: 'Au-dessus du sud-est de la Styrie, les tours et les remparts épousent le contour d’un escarpement volcanique. Riegersburg associe des origines médiévales à l’architecture défensive monumentale développée au XVIIe siècle.',
    support: 'Repérez le château au-dessus du village de Riegersburg sur la carte Europe Explorer.',
    cta: 'Localiser le château sur la carte',
    storyTitle: 'Sept portes, onze bastions et la Gallerin',
    story: 'La colline rocheuse qui domine le sud-est de la Styrie était habitée il y a environ 6 000 ans, comme l’attestent les découvertes archéologiques. Le château apparaît dans les sources en 1128 sous le nom de Ruotkerspurch. Une grande partie de la forteresse actuelle prit forme sous Elisabeth Katharina von Galler, surnommée la Gallerin, qui fit agrandir l’ensemble au XVIIe siècle. Sept portes, onze bastions, deux fossés et près de quatre kilomètres de remparts transformèrent l’éperon rocheux en un remarquable système défensif. En 1822, le prince Johann de Liechtenstein acquit le château aux enchères ; il appartient depuis à sa famille. Aujourd’hui, ses musées évoquent la vie aristocratique, les techniques militaires et la mémoire des procès de sorcellerie en Styrie.',
    factLabel: 'Le saviez-vous ?', fact: 'La forteresse compte sept portes, onze bastions, deux fossés et près de quatre kilomètres de remparts.',
    imageAlt: 'Le château de Riegersburg au sommet d’un escarpement volcanique en Styrie du Sud-Est',
    visitTitle: 'Préparer votre visite',
    visitText: 'On peut rejoindre le château par le chemin historique ou par le funiculaire incliné construit en 2003. Le site abrite le musée du château, le musée des Sorcières et le musée des Armes. Consultez les horaires, l’accès aux expositions et la billetterie sur le site officiel avant votre déplacement.',
    officialLabel: 'Informations officielles aux visiteurs', back: 'Retour en Styrie'
  },
  it: {
    photoLabel: 'Foto',
    languageLabel: 'Lingua',
    locale: 'it_AT', name: 'Castello di Riegersburg',
    title: 'Castello di Riegersburg – fortezza su una roccia vulcanica | Europe Explorer',
    description: 'Scopri il castello di Riegersburg, documentato dal 1128, con quattro chilometri di mura difensive e musei dedicati alla sua storia.',
    kicker: 'Una fortezza che domina la roccia vulcanica',
    lead: 'Sopra la Stiria sud-orientale, torri e bastioni seguono il profilo di una ripida roccia vulcanica. Riegersburg unisce origini medievali alla poderosa architettura difensiva sviluppata nel XVII secolo.',
    support: 'Trova il castello nella sua posizione esatta sopra il villaggio di Riegersburg sulla mappa di Europe Explorer.',
    cta: 'Trova il castello sulla mappa',
    storyTitle: 'Sette porte, undici bastioni e la Gallerin',
    story: 'La collina rocciosa sopra la Stiria sud-orientale era abitata già circa 6.000 anni fa, come attestano i reperti archeologici. Il castello compare nei documenti per la prima volta nel 1128 come Ruotkerspurch. Gran parte della fortezza attuale prese forma nel XVII secolo sotto Elisabeth Katharina von Galler, detta la Gallerin, che ne promosse l’ampliamento. Sette porte, undici bastioni, due fossati e circa quattro chilometri di mura difensive trasformarono lo sperone roccioso in un articolato sistema di protezione. Nel 1822 il principe Johann von Liechtenstein acquistò il castello all’asta; da allora appartiene alla famiglia principesca. Oggi i suoi musei raccontano la vita aristocratica, la storia militare e i processi per stregoneria in Stiria.',
    factLabel: 'Lo sapevi?', fact: 'La fortezza comprende sette porte, undici bastioni, due fossati e circa quattro chilometri di mura.',
    imageAlt: 'Il castello di Riegersburg sulla sommità di una ripida roccia vulcanica nella Stiria sud-orientale',
    visitTitle: 'Organizza la visita',
    visitText: 'Si può salire lungo il percorso storico oppure utilizzare l’ascensore inclinato costruito nel 2003. Il complesso ospita il museo del castello, il Museo delle Streghe e il Museo delle Armi. Prima di partire, verifica sul sito ufficiale gli orari, l’accesso alle esposizioni e i biglietti.',
    officialLabel: 'Informazioni ufficiali per i visitatori', back: 'Torna in Stiria'
  },
  nl: {
    photoLabel: 'Foto',
    languageLabel: 'Taal',
    locale: 'nl_AT', name: 'Burcht Riegersburg',
    title: 'Burcht Riegersburg – machtige vesting op vulkanisch gesteente | Europe Explorer',
    description: 'Ontdek burcht Riegersburg, voor het eerst vermeld in 1128, met vier kilometer verdedigingsmuren en musea over de geschiedenis.',
    kicker: 'Een vesting die oprijst uit vulkanisch gesteente',
    lead: 'Hoog boven Zuidoost-Stiermarken volgen torens en muren de contouren van een steile vulkanische rots. Riegersburg verbindt middeleeuwse wortels met de indrukwekkende vestingarchitectuur uit de zeventiende eeuw.',
    support: 'Vind de burcht boven het dorp Riegersburg op de kaart van Europe Explorer.',
    cta: 'Vind de burcht op de kaart',
    storyTitle: 'Zeven poorten, elf bastions en de Gallerin',
    story: 'De rotsachtige heuvel boven Zuidoost-Stiermarken was al ongeveer 6.000 jaar geleden bewoond, zoals archeologische vondsten aantonen. De burcht wordt in 1128 voor het eerst vermeld als Ruotkerspurch. Een groot deel van het huidige vestingcomplex kreeg vorm onder Elisabeth Katharina von Galler, bekend als de Gallerin, die de burcht in de zeventiende eeuw liet uitbreiden. Zeven poorten, elf bastions, twee grachten en ongeveer vier kilometer verdedigingsmuren maakten van de steile rots een indrukwekkend verdedigingswerk. In 1822 kocht prins Johann von Liechtenstein de burcht op een veiling; sindsdien is zij in bezit van de vorstelijke familie. De musea vertellen over adellijk leven, militaire techniek en de geschiedenis van heksenprocessen in Stiermarken.',
    factLabel: 'Wist je dat?', fact: 'De vesting telt zeven poorten, elf bastions, twee grachten en ongeveer vier kilometer verdedigingsmuren.',
    imageAlt: 'Burcht Riegersburg boven op een steile vulkanische rots in Zuidoost-Stiermarken',
    visitTitle: 'Plan je bezoek',
    visitText: 'Je kunt via het historische pad naar boven lopen of de hellende lift uit 2003 nemen. In het complex vind je het burchtmuseum, het Heksenmuseum en het Wapenmuseum. Controleer vóór vertrek de openingstijden, toegang tot de tentoonstellingen en tickets op de officiële website.',
    officialLabel: 'Officiële bezoekersinformatie', back: 'Terug naar Stiermarken'
  }
}
function esc(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  return '/?view=map&country=AT&lat=' + CENTER.lat + '&lon=' + CENTER.lon + '&zoom=' + CENTER.zoom + '&lang=' + lang
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = T[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/austria">' + esc(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + esc(REGION[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + esc(t.name) + '</span></nav>'
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/austria' },
    { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + REGION_PATH },
    { '@type': 'ListItem', position: 3, name: t.name, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: t.name, alternateName: ['Burg Riegersburg', 'Riegersburg Castle', 'Riegersburg'], containedInPlace: { '@type': 'Place', name: 'Riegersburg', containedInPlace: { '@type': 'AdministrativeArea', name: 'Styria, Austria' } }, geo: { '@type': 'GeoCoordinates', latitude: 47.006451, longitude: 15.933270 }, description: t.description, url: canonical, image: PHOTO.src },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + esc(t.title) + '</title><meta name="description" content="' + esc(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + esc(t.title) + '"><meta property="og:description" content="' + esc(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + esc(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + esc(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:0 auto}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:28px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.visit{padding:36px clamp(24px,8vw,130px) 54px;background:#142437;border-top:1px solid #293b4c}.visit-inner{max-width:1180px;margin:0 auto}.visit h2{font:650 clamp(23px,3vw,32px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 12px}.visit p{max-width:850px;color:#b9c6cf;line-height:1.8}.visit-links{display:flex;flex-wrap:wrap;gap:12px;margin-top:20px}.visit-links a{display:inline-flex;align-items:center;min-height:48px;padding:12px 16px;border:1px solid #53697a;border-radius:4px;color:#f1c08d;text-decoration:none;font:600 13px Manrope,sans-serif}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}.visit{padding:32px 24px 42px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.visit-links{flex-direction:column}.visit-links a{justify-content:center}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>', '</head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="' + esc(t.languageLabel) + '">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="hero-inner">' + breadcrumb + '<div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + esc(t.kicker) + '</p><h1>' + esc(t.name) + '</h1><p class="lead">' + esc(t.lead) + '</p><p class="map-support">' + esc(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + esc(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + esc(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">' + esc(t.photoLabel) + ': ' + esc(PHOTO.author) + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + esc(t.storyTitle) + '</h2><p class="story-text">' + esc(t.story) + '</p><div class="fact"><strong>' + esc(t.factLabel) + '</strong> ' + esc(t.fact) + '</div></article></section>',
    '<section class="visit" aria-labelledby="visit-title"><div class="visit-inner"><h2 id="visit-title">' + esc(t.visitTitle) + '</h2><p>' + esc(t.visitText) + '</p><div class="visit-links"><a href="https://www.dieriegersburg.at/en/burg-riegersburg/" target="_blank" rel="noopener noreferrer">' + esc(t.officialLabel) + ' ↗</a></div></div></section>',
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + REGION_PATH + '">' + esc(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
