import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/horovice'
const NAME = 'Hořovice'
const CENTER = { lat: '49.8363153', lon: '13.9027975', zoom: '16' }
const DESTINATION = { lat: 49.8363153, lon: 13.9027975 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nov%C3%BD%20z%C3%A1mek%2C%20Ho%C5%99ovice.jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:Nov%C3%BD_z%C3%A1mek,_Ho%C5%99ovice.jpg',
  author: 'Nefronus',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-central-bohemia')
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Hořovice – město dvou zámků na prahu Brd | Europe Explorer',
    description: 'Poznejte Hořovice, město dvou zámků. Objevte Nový zámek s parkem, Starý zámek, barokní památky i příběh zdejších cvočkařů.',
    kicker: 'Město dvou zámků na prahu Brd',
    lead: 'Hořovice spojují dva šlechtické zámky, barokní srdce města a příběh řemeslníků, jejichž práce kdysi živila celý kraj pod Brdy.',
    support: 'Na mapě Europe Exploreru můžete prozkoumat hořovické památky, historická zákoutí i krajinu v okolí města.',
    cta: 'Prozkoumat Hořovice na mapě',
    storyTitle: 'Dva zámky a příběh města pod Brdy',
    story: 'Hořovice mají neobvyklou historickou dvojici sídel. Starý zámek navazuje na někdejší tvrz Žirotínů, písemně připomínanou už roku 1233. Nové město založil Plichta ze Žirotína se synem Ješkem na počátku 14. století; zakládací listina se nedochovala, její obsah však známe z pozdějšího opisu. Nový zámek vznikal na přelomu 17. a 18. století za Vrbnů a v letech 1856–1868 jej Friedrich Wilhelm z Hanau upravil v pozdně klasicistním duchu. Palackého náměstí připomíná barokní kostel Nejsvětější Trojice, Loretu i mariánský sloup. Hořovice proslavilo také cvočkařství a železářství; právě zdejší těžké poměry zachytil Jan Neruda v fejetonu z roku 1866.',
    factLabel: 'Věděli jste?',
    fact: 'Jan Neruda nazval Hořovice roku 1866 ve fejetonu „Výlet do kraje bídy“ českým Betlémem. Popsal tak chudobu místních domáckých výrobců kovových hřebíků – cvočkařů.',
    imageAlt: 'Nový zámek Hořovice fotografovaný z přilehlého zámeckého parku',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Hořovice – die Stadt der zwei Schlösser am Rand des Brdy-Gebirges | Europe Explorer',
    description: 'Entdecken Sie Hořovice mit zwei Adelssitzen, dem Neuen Schloss und seinem Park, dem Alten Schloss und barocken Sehenswürdigkeiten.',
    kicker: 'Zwei Schlösser vor der Kulisse des Brdy-Gebirges',
    lead: 'Hořovice vereint zwei historische Adelssitze, ein barock geprägtes Stadtzentrum und die Geschichte der Nagelschmiede, deren Handwerk einst die Region prägte.',
    support: 'Auf der Europe-Explorer-Karte können Sie die Sehenswürdigkeiten von Hořovice und die Landschaft der Umgebung entdecken.',
    cta: 'Hořovice auf der Karte entdecken',
    storyTitle: 'Zwei Schlösser und eine Stadt am Fuß des Brdy-Gebirges',
    story: 'Hořovice besitzt eine ungewöhnliche historische Doppelanlage. Das Alte Schloss geht auf den Herrensitz der Herren von Žirotín zurück, der bereits 1233 schriftlich erwähnt wird. Die neue Stadt gründete Plichta von Žirotín mit seinem Sohn Ješek zu Beginn des 14. Jahrhunderts; die Gründungsurkunde ging verloren, ihr Inhalt ist jedoch durch eine spätere Abschrift überliefert. Das Neue Schloss entstand um die Wende vom 17. zum 18. Jahrhundert unter den Herren von Vrbno. Friedrich Wilhelm von Hanau ließ es zwischen 1856 und 1868 spätklassizistisch umgestalten. Am Palacký-Platz erinnern die Dreifaltigkeitskirche, die Loreto-Kapelle und die Mariensäule an das barocke Erbe. Bekannt wurde die Gegend auch durch Nagelschmiede und Eisenverarbeitung. Jan Neruda schilderte 1866 in einem Feuilleton die Armut der heimischen Nagelmacher.',
    factLabel: 'Schon gewusst?',
    fact: 'Jan Neruda bezeichnete Hořovice 1866 in seinem Feuilleton „Ausflug ins Elend“ als das böhmische Bethlehem – eine Anspielung auf die Not der Nagelschmiede.',
    imageAlt: 'Das Neue Schloss Hořovice, aufgenommen vom angrenzenden Schlosspark',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Hořovice – the town of two chateaux on the edge of the Brdy Hills | Europe Explorer',
    description: 'Discover Hořovice, a Central Bohemian town with two historic chateaux, a landscaped park, Baroque landmarks and a remarkable industrial past.',
    kicker: 'Two chateaux at the gateway to the Brdy Hills',
    lead: 'Hořovice brings together two historic aristocratic residences, a Baroque town centre and the story of metalworkers whose craft once shaped life in the foothills of the Brdy.',
    support: 'Explore the chateaux, historic streets and surrounding countryside on the Europe Explorer map.',
    cta: 'Explore Hořovice on the map',
    storyTitle: 'Two chateaux and a town beneath the Brdy Hills',
    story: 'Hořovice has an unusual pair of historic residences. The Old Chateau grew from the Žirotín family manor, recorded in writing as early as 1233. Plichta of Žirotín and his son Ješek founded the new town in the early fourteenth century; its charter has been lost, but its wording survives in a later record. The New Chateau took shape around the turn of the eighteenth century under the Vrbno family. Between 1856 and 1868, Friedrich Wilhelm of Hanau had it remodelled in a late Neoclassical style. Baroque Hořovice can also be found around Palacký Square, with the Church of the Holy Trinity, a Loreto chapel and a Marian column. The region was known for nail-making and ironworking. In 1866, writer Jan Neruda described the hardship of local nail-makers in a celebrated feuilleton.',
    factLabel: 'Did you know?',
    fact: 'In an 1866 feuilleton, Jan Neruda called Hořovice the “Bethlehem of Bohemia”, referring to the poverty of its home-based metal nail-makers.',
    imageAlt: 'The New Chateau in Hořovice photographed from its landscaped park',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Hořovice – la ciudad de los dos palacios a las puertas de los montes Brdy | Europe Explorer',
    description: 'Descubre Hořovice, una localidad de Bohemia Central con dos residencias históricas, un parque, monumentos barrocos y un pasado metalúrgico.',
    kicker: 'Dos palacios junto a los montes Brdy',
    lead: 'Hořovice reúne dos antiguas residencias señoriales, un centro urbano de herencia barroca y la historia de los artesanos del metal que marcaron la vida de la región.',
    support: 'Explora los palacios, las calles históricas y el paisaje de los alrededores en el mapa de Europe Explorer.',
    cta: 'Explorar Hořovice en el mapa',
    storyTitle: 'Dos palacios y una ciudad al pie de los montes Brdy',
    story: 'Hořovice conserva una pareja poco habitual de residencias históricas. El Palacio Viejo tiene su origen en la sede de los señores de Žirotín, documentada ya en 1233. Plichta de Žirotín y su hijo Ješek fundaron la nueva ciudad a comienzos del siglo XIV; el acta fundacional se perdió, aunque su contenido se conoce por una copia posterior. El Palacio Nuevo tomó forma entre finales del siglo XVII y comienzos del XVIII bajo la familia Vrbno. Entre 1856 y 1868, Friedrich Wilhelm de Hanau lo reformó en estilo neoclásico tardío. La plaza Palacký conserva la huella barroca en la iglesia de la Santísima Trinidad, la capilla de Loreto y la columna mariana. La zona también fue conocida por la fabricación artesanal de clavos y el trabajo del hierro. En 1866, Jan Neruda describió la pobreza de aquellos trabajadores en uno de sus artículos.',
    factLabel: '¿Sabías que…?',
    fact: 'En un artículo de 1866, Jan Neruda llamó a Hořovice el «Belén de Bohemia», aludiendo a la pobreza de sus fabricantes artesanales de clavos.',
    imageAlt: 'El Palacio Nuevo de Hořovice visto desde el parque del palacio',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Hořovice – la ville aux deux châteaux aux portes des monts Brdy | Europe Explorer',
    description: 'Découvrez Hořovice, en Bohême centrale : deux demeures historiques, un parc, des monuments baroques et une histoire liée au travail du métal.',
    kicker: 'Deux châteaux au pied des monts Brdy',
    lead: 'Hořovice associe deux anciennes demeures aristocratiques, un centre marqué par le baroque et l’histoire des artisans du métal qui ont façonné la région.',
    support: 'Explorez les châteaux, les rues historiques et les paysages alentour sur la carte Europe Explorer.',
    cta: 'Explorer Hořovice sur la carte',
    storyTitle: 'Deux châteaux et une ville au pied des monts Brdy',
    story: 'Hořovice possède un ensemble historique peu courant de deux résidences. Le Vieux Château trouve son origine dans le domaine des seigneurs de Žirotín, attesté par écrit dès 1233. Plichta de Žirotín et son fils Ješek fondèrent la nouvelle ville au début du XIVe siècle ; la charte de fondation a disparu, mais son contenu est connu par une copie ultérieure. Le Nouveau Château prit forme à la charnière des XVIIe et XVIIIe siècles sous la famille de Vrbno. Entre 1856 et 1868, Friedrich Wilhelm de Hanau le fit remanier dans un style néoclassique tardif. La place Palacký conserve plusieurs témoins du baroque : l’église de la Sainte-Trinité, une chapelle de Lorette et une colonne mariale. La région était également réputée pour la fabrication artisanale de clous et le travail du fer. En 1866, Jan Neruda évoqua la misère des cloutiers locaux dans un feuilleton.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Dans un feuilleton de 1866, Jan Neruda surnomma Hořovice la « Bethléem de Bohême », en référence à la pauvreté des artisans qui fabriquaient des clous.',
    imageAlt: 'Le Nouveau Château de Hořovice photographié depuis son parc paysager',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Hořovice – la città dei due castelli alle porte dei monti Brdy | Europe Explorer',
    description: 'Scopri Hořovice, in Boemia centrale: due residenze storiche, un parco, monumenti barocchi e una storia legata alla lavorazione dei metalli.',
    kicker: 'Due castelli ai piedi dei monti Brdy',
    lead: 'Hořovice unisce due antiche residenze nobiliari, un centro dal carattere barocco e la storia degli artigiani del metallo che segnarono la vita della regione.',
    support: 'Esplora i castelli, le vie storiche e il paesaggio circostante sulla mappa di Europe Explorer.',
    cta: 'Esplora Hořovice sulla mappa',
    storyTitle: 'Due castelli e una città ai piedi dei monti Brdy',
    story: 'Hořovice conserva una coppia insolita di residenze storiche. Il Castello Vecchio deriva dalla sede signorile degli Žirotín, attestata per iscritto già nel 1233. Plichta di Žirotín e suo figlio Ješek fondarono la nuova città all’inizio del XIV secolo; l’atto di fondazione è andato perduto, ma il suo contenuto è noto grazie a una copia successiva. Il Castello Nuovo prese forma tra la fine del Seicento e l’inizio del Settecento sotto la famiglia Vrbno. Tra il 1856 e il 1868 Friedrich Wilhelm di Hanau lo fece rinnovare in stile neoclassico tardo. In piazza Palacký restano testimonianze barocche come la chiesa della Santissima Trinità, la cappella di Loreto e la colonna mariana. La zona era nota anche per la produzione artigianale di chiodi e la lavorazione del ferro. Nel 1866 Jan Neruda raccontò la povertà dei chiodai locali in un suo feuilleton.',
    factLabel: 'Lo sapevi?',
    fact: 'In un feuilleton del 1866, Jan Neruda definì Hořovice la «Betlemme boema», riferendosi alla povertà degli artigiani che producevano chiodi.',
    imageAlt: 'Il Castello Nuovo di Hořovice fotografato dal parco circostante',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Hořovice – de stad van twee kastelen aan de rand van het Brdygebergte | Europe Explorer',
    description: 'Ontdek Hořovice in Midden-Bohemen: twee historische kastelen, een park, barokke monumenten en een verleden van metaalbewerking.',
    kicker: 'Twee kastelen aan de voet van het Brdygebergte',
    lead: 'Hořovice brengt twee historische adellijke residenties samen met een barok stadscentrum en het verhaal van metaalbewerkers die het leven in de streek vormgaven.',
    support: 'Ontdek de kastelen, historische straten en het landschap rond Hořovice op de Europe Explorer-kaart.',
    cta: 'Ontdek Hořovice op de kaart',
    storyTitle: 'Twee kastelen en een stad aan de voet van het Brdygebergte',
    story: 'Hořovice heeft een bijzondere historische tweeling van adellijke residenties. Het Oude Kasteel gaat terug op het landgoed van de heren van Žirotín, dat al in 1233 schriftelijk wordt vermeld. Plichta van Žirotín en zijn zoon Ješek stichtten de nieuwe stad aan het begin van de veertiende eeuw; de oorkonde is verloren gegaan, maar de inhoud is uit een latere kopie bekend. Het Nieuwe Kasteel kreeg rond de overgang van de zeventiende naar de achttiende eeuw vorm onder de familie Vrbno. Tussen 1856 en 1868 liet Friedrich Wilhelm van Hanau het in laat-neoclassicistische stijl verbouwen. Op het Palackýplein herinneren de Drievuldigheidskerk, een Loreto-kapel en een Mariakolom aan het barokke verleden. De streek stond ook bekend om handmatige spijkerproductie en ijzerbewerking. In 1866 beschreef Jan Neruda de armoede van de plaatselijke spijkermakers.',
    factLabel: 'Wist je dat?',
    fact: 'Jan Neruda noemde Hořovice in een feuilleton uit 1866 het „Bethlehem van Bohemen”, een verwijzing naar de armoede van de ambachtelijke spijkermakers.',
    imageAlt: 'Het Nieuwe Kasteel van Hořovice gezien vanuit het omliggende kasteelpark',
    back: 'Terug naar Europe Explorer'
  }
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = region?.route ? SITE + '/' + lang + region.route : SITE + '/' + lang + '/places/czechia'
  const regionName = region?.localized_names?.[lang] || 'Central Bohemia'
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
    { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Horovice', 'Horschowitz'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-horovice')
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="855">',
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
    '</style>', '</head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER / DISCOVER</span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + (region?.route || '/places/czechia/central-bohemia') + '">' + escapeHtml(regionName) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + NAME + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>' + NAME + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="855" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml, '</main>', '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
