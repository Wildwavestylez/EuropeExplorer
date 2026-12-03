import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/ceska-lipa'
const CENTER = { lat: '50.6864319', lon: '14.5378875', zoom: '16' }
const REPRESENTATIVE = { lat: 50.6864319, lon: 14.5378875 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Vodn%C3%AD_hrad_Lip%C3%BD_(14).jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:Vodn%C3%AD_hrad_Lip%C3%BD_(14).jpg',
  author: 'Marie Čcheidzeová',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION = {
  cs: 'Severní Čechy', de: 'Nordböhmen', en: 'Northern Bohemia',
  es: 'Bohemia del Norte', fr: 'Bohême du Nord',
  it: 'Boemia settentrionale', nl: 'Noord-Bohemen'
}
const COUNTRY = {
  cs: 'Česko', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Česká Lípa – město hradu Lipý, Valdštejna a starých řemesel | Europe Explorer',
    description: 'Poznejte Českou Lípu, historické město na Ploučnici s vodním hradem Lipý, renesančním Červeným domem a augustiniánským klášterem založeným Albrechtem z Valdštejna.',
    kicker: 'Město, kde se středověký hrad potkává s Valdštejnovým odkazem',
    lead: 'Česká Lípa vyrostla u brodu přes Ploučnici pod ochranou vodního hradu Lipý. Její příběh spojuje středověké šlechtické rody, renesanční architekturu, klášterní vzdělanost i někdejší slávu textilních řemesel.',
    support: 'Mapové zajímavosti z České Lípy a okolí pro vás postupně připravujeme.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Od vodního hradu k městu řemesel a vzdělanosti',
    story: 'Počátky České Lípy jsou spojené s hradem Lipý, který vznikl na strategickém místě u řeky Ploučnice a důležité cesty směrem do Lužice. Osada se postupně proměnila v město, jehož rozvoj je spojován především s Ronovci a později s Berk y z Dubé. Hrad, založený ve 13. století, nebyl jen sídlem vrchnosti: chránil brod a pomáhal utvářet podobu celého sídla. Z jeho někdejšího areálu se dochovaly části opevnění, branská věž i gotické sklepy. Hned vedle stojí renesanční Červený dům, letohrádek spojovaný s Jetřichem Berk ou z Dubé a datovaný do roku 1583. Jeho sgrafitová výzdoba připomíná dobu, kdy se šlechtická reprezentace promítala i do městského prostředí. Výraznou proměnu přineslo 17. století. Albrecht z Valdštejna založil v České Lípě augustiniánský klášter s latinskou školou a zamýšlel z města vytvořit jedno z důležitých center své domény. Rozsáhlý klášterní areál se čtyřmi křídly a kostelem Všech svatých se budoval po dlouhá desetiletí; dnes v něm sídlí Vlastivědné muzeum a galerie. Česká Lípa později prosperovala díky řemeslům a textilní výrobě, která proslavila zdejší dílny i za hranicemi regionu. Historické jádro si zachovalo městskou památkovou zónu, v níž se vedle středověkých stop objevují měšťanské domy, kostely i pozdější architektura. Dnešní město je zároveň přirozeným výchozím bodem k poznávání Českolipska – krajiny, kde se potkávají pískovcové skály, rybníky, lesy a hrady.',
    factLabel: 'Věděli jste?',
    fact: 'Vlastivědný spolek Excursionsclub, jeden z předchůdců dnešního muzea, vznikl už roku 1878. Muzejní spolek zahájil činnost v roce 1899 a muzeum se veřejnosti otevřelo v roce 1900.',
    imageAlt: 'Zříceniny vodního hradu Lipý v historickém centru České Lípy',
    back: 'Zpět na Česko'
  },
  de: {
    locale: 'de_DE',
    title: 'Česká Lípa – Burg Lipý, Wallenstein und die Geschichte des Handwerks | Europe Explorer',
    description: 'Entdecken Sie Česká Lípa an der Ploučnice mit der Wasserburg Lipý, dem Renaissancebau Rotes Haus und dem von Albrecht von Wallenstein gegründeten Augustinerkloster.',
    kicker: 'Eine Stadt zwischen mittelalterlicher Burg und Wallensteins Erbe',
    lead: 'Česká Lípa entstand an einer Furt über die Ploučnice unter dem Schutz der Wasserburg Lipý. Ihre Geschichte verbindet böhmische Adelsfamilien, Renaissancearchitektur, klösterliche Bildung und die einst bedeutende Textilhandwerkskunst.',
    support: 'Die Kartenhighlights von Česká Lípa und Umgebung ergänzen wir nach und nach.',
    cta: 'Auf der Karte erkunden',
    storyTitle: 'Von der Wasserburg zur Stadt des Handwerks und der Bildung',
    story: 'Die Anfänge von Česká Lípa sind eng mit der Burg Lipý verbunden. Sie entstand an einer strategischen Stelle an der Ploučnice und an einem wichtigen Weg in Richtung Lausitz. Aus der Siedlung entwickelte sich allmählich eine Stadt, deren Aufstieg vor allem mit den Herren von Ronov und später mit den Berka von Dubá verbunden ist. Die im 13. Jahrhundert errichtete Burg war nicht nur Herrschaftssitz: Sie schützte die Furt und prägte die Entwicklung des Ortes. Von der einstigen Anlage sind Teile der Befestigung, ein Torturm und gotische Keller erhalten. Direkt daneben steht das Rote Haus, ein Renaissance-Lusthaus, das mit Jetřich Berka von Dubá verbunden und auf 1583 datiert wird. Seine Sgraffitodekoration erinnert an eine Zeit, in der adlige Repräsentation auch das Stadtbild prägte. Einen wichtigen Wandel brachte das 17. Jahrhundert. Albrecht von Wallenstein gründete in Česká Lípa ein Augustinerkloster mit Lateinschule und wollte die Stadt zu einem bedeutenden Zentrum seiner Herrschaft machen. Der große Klosterkomplex mit vier Flügeln und der Allerheiligenkirche entstand über viele Jahrzehnte; heute beherbergt er das Heimatkundemuseum und die Galerie. Später florierte Česká Lípa dank des Handwerks und der Textilproduktion, deren Erzeugnisse auch über die Region hinaus bekannt wurden. Die historische Innenstadt steht heute unter Denkmalschutz und vereint mittelalterliche Spuren, Bürgerhäuser, Kirchen und jüngere Architektur. Zugleich ist die Stadt ein guter Ausgangspunkt, um das Gebiet von Českolipsko zu entdecken – eine Landschaft aus Sandsteinfelsen, Teichen, Wäldern und Burgen.',
    factLabel: 'Schon gewusst?',
    fact: 'Der Heimatkundliche Verein Excursionsclub, einer der Vorläufer des heutigen Museums, wurde bereits 1878 gegründet. Der Museumsverein nahm 1899 seine Tätigkeit auf; das Museum öffnete 1900.',
    imageAlt: 'Ruinen der Wasserburg Lipý im historischen Zentrum von Česká Lípa',
    back: 'Zurück nach Tschechien'
  },
  en: {
    locale: 'en_US',
    title: 'Česká Lípa – Lipý Castle, Wallenstein and a heritage of craftsmanship | Europe Explorer',
    description: 'Discover Česká Lípa on the Ploučnice, with the medieval water castle of Lipý, the Renaissance Red House and the Augustinian monastery founded by Albrecht von Wallenstein.',
    kicker: 'A town shaped by a medieval castle and Wallenstein’s legacy',
    lead: 'Česká Lípa grew beside a ford across the Ploučnice, under the protection of the water castle of Lipý. Its story brings together medieval noble families, Renaissance architecture, monastic learning and a once-thriving textile trade.',
    support: 'We are gradually adding map discoveries from Česká Lípa and the surrounding area.',
    cta: 'Explore on the map',
    storyTitle: 'From a water castle to a town of crafts and learning',
    story: 'The origins of Česká Lípa are closely linked to Lipý Castle, built in a strategic position beside the Ploučnice River and an important route towards Lusatia. The settlement gradually developed into a town associated first with the Ronovci family and later with the Berka lords of Dubá. Founded in the 13th century, the castle was more than a noble residence: it protected the river crossing and helped shape the settlement around it. Parts of the fortifications, a gate tower and Gothic cellars have survived from the former complex. Beside it stands the Red House, a Renaissance summer residence associated with Jetřich Berka of Dubá and dated to 1583. Its sgraffito decoration recalls a period when aristocratic ambition left a visible mark on the town. The 17th century brought another defining chapter. Albrecht von Wallenstein established an Augustinian monastery and Latin school in Česká Lípa, intending to make the town one of the important centres of his domain. The extensive four-wing complex, with the Church of All Saints, took many decades to complete; today it houses the Local History Museum and Gallery. Later, crafts and textile production brought prosperity, and the town’s workshops became known beyond the region. The historic centre is now a protected urban conservation area, where medieval traces stand alongside burgher houses, churches and later architecture. Česká Lípa is also a natural starting point for exploring Českolipsko, a varied landscape of sandstone formations, ponds, forests and castles.',
    factLabel: 'Did you know?',
    fact: 'The Excursionsclub local-history society, one of the forerunners of today’s museum, was founded in 1878. The Museum Society began its work in 1899, and the museum opened to the public in 1900.',
    imageAlt: 'Ruins of Lipý Water Castle in the historic centre of Česká Lípa',
    back: 'Back to Czechia'
  },
  es: {
    locale: 'es_ES',
    title: 'Česká Lípa – el castillo de Lipý, Wallenstein y la tradición artesanal | Europe Explorer',
    description: 'Descubre Česká Lípa, junto al río Ploučnice, con el castillo acuático medieval de Lipý, la Casa Roja renacentista y el monasterio agustino fundado por Albrecht von Wallenstein.',
    kicker: 'Una ciudad entre un castillo medieval y el legado de Wallenstein',
    lead: 'Česká Lípa nació junto a un vado del río Ploučnice, protegida por el castillo acuático de Lipý. Su historia reúne linajes nobiliarios medievales, arquitectura renacentista, cultura monástica y una antigua tradición textil.',
    support: 'Estamos incorporando poco a poco nuevos lugares de interés de Česká Lípa y sus alrededores al mapa.',
    cta: 'Explorar en el mapa',
    storyTitle: 'De castillo acuático a ciudad de oficios y conocimiento',
    story: 'Los orígenes de Česká Lípa están ligados al castillo de Lipý, levantado en un lugar estratégico junto al río Ploučnice y una ruta importante hacia Lusacia. El asentamiento fue creciendo hasta convertirse en una ciudad cuyo desarrollo se asocia primero con la familia Ronovec y después con los señores de Berka de Dubá. Fundado en el siglo XIII, el castillo no era solo una residencia señorial: protegía el vado y condicionó la forma del núcleo urbano. Del antiguo recinto se conservan partes de las fortificaciones, una torre de acceso y bodegas góticas. Justo al lado se encuentra la Casa Roja, una residencia renacentista vinculada a Jetřich Berka de Dubá y fechada en 1583. Su decoración de esgrafiados recuerda una época en la que la representación aristocrática también transformaba el paisaje urbano. El siglo XVII trajo otro cambio decisivo. Albrecht von Wallenstein fundó en Česká Lípa un monasterio agustino con escuela latina y quiso convertir la ciudad en uno de los centros importantes de sus dominios. El amplio complejo de cuatro alas, con la iglesia de Todos los Santos, se construyó a lo largo de muchas décadas; hoy alberga el Museo de Historia Local y la Galería. Más tarde, los oficios y la producción textil impulsaron la prosperidad de la ciudad y dieron fama a sus talleres más allá de la región. El centro histórico está protegido como zona de conservación urbana y conserva huellas medievales junto a casas burguesas, iglesias y edificios de épocas posteriores. Además, Česká Lípa es un punto de partida natural para descubrir Českolipsko, un paisaje de formaciones de arenisca, estanques, bosques y castillos.',
    factLabel: '¿Sabías que…?',
    fact: 'La sociedad histórica local Excursionsclub, precursora de parte de la actividad museística actual, se fundó en 1878. La asociación del museo comenzó su labor en 1899 y el museo abrió al público en 1900.',
    imageAlt: 'Ruinas del castillo acuático de Lipý en el centro histórico de Česká Lípa',
    back: 'Volver a Chequia'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Česká Lípa – le château de Lipý, Wallenstein et l’histoire de l’artisanat | Europe Explorer',
    description: 'Découvrez Česká Lípa, sur la Ploučnice, avec le château d’eau médiéval de Lipý, la Maison rouge Renaissance et le monastère augustin fondé par Albrecht von Wallenstein.',
    kicker: 'Une ville entre château médiéval et héritage de Wallenstein',
    lead: 'Česká Lípa s’est développée près d’un gué de la Ploučnice, à l’abri du château d’eau de Lipý. Son histoire mêle familles nobles médiévales, architecture Renaissance, enseignement monastique et tradition textile autrefois florissante.',
    support: 'Nous ajoutons progressivement à la carte les lieux à découvrir à Česká Lípa et dans ses environs.',
    cta: 'Explorer sur la carte',
    storyTitle: 'Du château d’eau à une ville d’artisanat et de savoir',
    story: 'Les origines de Česká Lípa sont étroitement liées au château de Lipý, construit dans une position stratégique près de la Ploučnice et d’une voie importante en direction de la Lusace. Le village s’est progressivement transformé en ville, dont le développement est d’abord associé aux Ronovci, puis aux seigneurs Berka de Dubá. Fondé au XIIIe siècle, le château n’était pas seulement une résidence seigneuriale : il protégeait le gué et contribuait à façonner la ville. De l’ancien ensemble subsistent des parties des fortifications, une tour-porte et des caves gothiques. Tout près se trouve la Maison rouge, un pavillon Renaissance lié à Jetřich Berka de Dubá et daté de 1583. Ses sgraffites rappellent une époque où le prestige aristocratique marquait aussi le paysage urbain. Le XVIIe siècle apporta une nouvelle transformation. Albrecht von Wallenstein fonda à Česká Lípa un monastère augustin avec une école latine, souhaitant faire de la ville l’un des centres importants de son domaine. Le vaste ensemble à quatre ailes, avec l’église de Tous-les-Saints, fut construit sur plusieurs décennies ; il abrite aujourd’hui le musée régional et une galerie. Plus tard, l’artisanat et la production textile contribuèrent à la prospérité de la ville, dont les ateliers furent connus bien au-delà de la région. Le centre historique est aujourd’hui protégé en tant que zone de conservation urbaine et associe traces médiévales, maisons bourgeoises, églises et architecture plus récente. Česká Lípa constitue également un point de départ naturel pour découvrir le Českolipsko, un paysage de formations de grès, d’étangs, de forêts et de châteaux.',
    factLabel: 'Le saviez-vous ?',
    fact: 'L’Excursionsclub, société d’histoire locale à l’origine d’une partie de l’activité muséale actuelle, fut fondé en 1878. La société du musée commença ses activités en 1899 et le musée ouvrit en 1900.',
    imageAlt: 'Ruines du château d’eau de Lipý dans le centre historique de Česká Lípa',
    back: 'Retour en Tchéquie'
  },
  it: {
    locale: 'it_IT',
    title: 'Česká Lípa – il castello di Lipý, Wallenstein e la tradizione artigiana | Europe Explorer',
    description: 'Scopri Česká Lípa sulla Ploučnice, con il castello d’acqua medievale di Lipý, la Casa Rossa rinascimentale e il monastero agostiniano fondato da Albrecht von Wallenstein.',
    kicker: 'Una città tra un castello medievale e l’eredità di Wallenstein',
    lead: 'Česká Lípa nacque vicino a un guado sulla Ploučnice, protetta dal castello d’acqua di Lipý. La sua storia intreccia famiglie nobili medievali, architettura rinascimentale, cultura monastica e un’antica tradizione tessile.',
    support: 'Stiamo aggiungendo gradualmente alla mappa i luoghi da scoprire a Česká Lípa e nei dintorni.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Dal castello d’acqua a una città di mestieri e cultura',
    story: 'Le origini di Česká Lípa sono strettamente legate al castello di Lipý, costruito in una posizione strategica presso il fiume Ploučnice e lungo un’importante via verso la Lusazia. L’insediamento si trasformò gradualmente in una città il cui sviluppo è legato prima ai Ronovci e poi ai signori Berka di Dubá. Fondato nel XIII secolo, il castello non era soltanto una residenza nobiliare: proteggeva il guado e contribuì a definire la forma dell’abitato. Dell’antico complesso restano parti delle fortificazioni, una torre d’ingresso e cantine gotiche. Accanto sorge la Casa Rossa, una residenza estiva rinascimentale legata a Jetřich Berka di Dubá e datata al 1583. Le sue decorazioni a sgraffito ricordano un’epoca in cui il prestigio aristocratico lasciava il segno anche nel paesaggio urbano. Il XVII secolo portò un’altra svolta. Albrecht von Wallenstein fondò a Česká Lípa un monastero agostiniano con una scuola latina, con l’intenzione di fare della città uno dei centri importanti dei suoi domini. Il vasto complesso a quattro ali, con la chiesa di Ognissanti, fu costruito nell’arco di molti decenni; oggi ospita il Museo di storia locale e una galleria. In seguito, l’artigianato e la produzione tessile favorirono la prosperità cittadina e resero note le botteghe locali anche fuori dalla regione. Il centro storico è oggi una zona di conservazione urbana, dove le tracce medievali convivono con case borghesi, chiese e architetture più recenti. Česká Lípa è anche un punto di partenza naturale per esplorare il territorio di Českolipsko, tra formazioni di arenaria, stagni, boschi e castelli.',
    factLabel: 'Lo sapevi?',
    fact: 'L’Excursionsclub, associazione di storia locale e precursore di parte dell’attività museale odierna, fu fondato nel 1878. La società del museo iniziò nel 1899 e il museo aprì al pubblico nel 1900.',
    imageAlt: 'Rovine del castello d’acqua di Lipý nel centro storico di Česká Lípa',
    back: 'Torna in Cechia'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Česká Lípa – kasteel Lipý, Wallenstein en een rijke ambachtelijke geschiedenis | Europe Explorer',
    description: 'Ontdek Česká Lípa aan de Ploučnice, met het middeleeuwse waterkasteel Lipý, het renaissancegebouw het Rode Huis en het augustijnenklooster van Albrecht von Wallenstein.',
    kicker: 'Een stad tussen een middeleeuws kasteel en het erfgoed van Wallenstein',
    lead: 'Česká Lípa ontstond bij een voorde in de Ploučnice, onder bescherming van het waterkasteel Lipý. De geschiedenis verbindt middeleeuwse adellijke families, renaissancearchitectuur, kloosteronderwijs en een ooit bloeiende textielnijverheid.',
    support: 'We voegen geleidelijk kaartlocaties van Česká Lípa en de omgeving toe.',
    cta: 'Verken op de kaart',
    storyTitle: 'Van waterkasteel tot stad van ambacht en kennis',
    story: 'De oorsprong van Česká Lípa is nauw verbonden met kasteel Lipý, dat op een strategische plek aan de Ploučnice en een belangrijke route richting Lausitz werd gebouwd. De nederzetting groeide geleidelijk uit tot een stad waarvan de ontwikkeling eerst met de familie Ronovci en later met de heren Berka van Dubá wordt verbonden. Het in de dertiende eeuw gestichte kasteel was meer dan een adellijke residentie: het beschermde de rivieroversteek en bepaalde mede de vorm van de nederzetting. Van het voormalige complex zijn delen van de vestingwerken, een poorttoren en gotische kelders bewaard gebleven. Direct daarnaast staat het Rode Huis, een renaissance-zomerverblijf dat wordt verbonden met Jetřich Berka van Dubá en uit 1583 dateert. De sgraffitoversiering herinnert aan een tijd waarin adellijke representatie ook het stadsbeeld vormgaf. De zeventiende eeuw bracht een nieuwe ontwikkeling. Albrecht von Wallenstein stichtte in Česká Lípa een augustijnenklooster met Latijnse school en wilde de stad tot een belangrijk centrum van zijn domein maken. Het grote complex met vier vleugels en de Allerheiligenkerk werd in vele decennia gebouwd; tegenwoordig is hier het streekmuseum en de galerie gevestigd. Later zorgden ambachten en textielproductie voor welvaart en werden de plaatselijke werkplaatsen ook buiten de regio bekend. De historische binnenstad is nu een beschermd stadsgezicht, waar middeleeuwse sporen samengaan met burgerhuizen, kerken en latere architectuur. Česká Lípa is bovendien een natuurlijk vertrekpunt om Českolipsko te verkennen: een landschap van zandsteenformaties, vijvers, bossen en kastelen.',
    factLabel: 'Wist je dat?',
    fact: 'De lokale historische vereniging Excursionsclub, een voorloper van een deel van het huidige museumwerk, werd al in 1878 opgericht. De museumvereniging begon in 1899 en het museum opende in 1900.',
    imageAlt: 'Ruïnes van het waterkasteel Lipý in het historische centrum van Česká Lípa',
    back: 'Terug naar Tsjechië'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view:'map', country:'CZ', lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang })
  return '/?' + params.toString()
}
export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status:404, headers:{'content-type':'text/plain; charset=utf-8'} })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const region = regionRegistry.regions.find(item => item.id === 'cz-north-bohemia')
  const regionIsLinkable = region && region.record_status === 'active' && ['source_implemented','published'].includes(region.publication_status) && region.source_file && region.route && region.supported_languages.includes(lang)
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type':'ListItem', position:1, name:COUNTRY[lang], item:SITE + '/' + lang + '/places/czechia' },
    ...(regionIsLinkable ? [{ '@type':'ListItem', position:2, name:REGION[lang], item:SITE + '/' + lang + region.route }] : []),
    { '@type':'ListItem', position:regionIsLinkable ? 3 : 2, name:'Česká Lípa', item:canonical }
  ]
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Česká Lípa', alternateName:['Böhmisch Leipa','Ceska Lipa'], containedInPlace:{ '@type':'AdministrativeArea', name:'Liberecký kraj, Czechia' }, description:t.description, url:canonical, geo:{ '@type':'GeoCoordinates', latitude:REPRESENTATIVE.lat, longitude:REPRESENTATIVE.lon } },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:breadcrumbItems }
  ]
  const html = '<!doctype html>\n<html lang="' + lang + '">\n<head>\n' +
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n' +
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">\n' +
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates + '\n' +
    '<meta name="robots" content="index,follow,max-image-preview:large">\n' +
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">\n' +
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">\n' +
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g,'\\u003c') + '</script>\n' +
    '<style>\n' +
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);\n' +
    ':root{font-family:"DM Sans",sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}\n' +
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px "DM Mono",monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n' +
    '.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}\n' +
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n' +
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n' +
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px "DM Mono",monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n' +
    '</style>\n</head>\n<body><div class="shell">\n' +
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>\n' +
    '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span>' +
    (regionIsLinkable ? '<a href="/' + lang + region.route + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span>' : '') +
    '<span aria-current="page">Česká Lípa</span></nav>\n' +
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>Česká Lípa</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>\n' +
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="3071" height="2303" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>\n' +
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section></main>\n' +
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>\n' +
    '</div></body></html>'
  return new Response(html, { headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'} })
}
