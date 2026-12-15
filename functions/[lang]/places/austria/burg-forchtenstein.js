const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/burg-forchtenstein'
const CENTER = { lat: '47.709739', lon: '16.331689', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/burgenland'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Forchtenstein_-_Burg_Forchtenstein.jpg/1280px-Forchtenstein_-_Burg_Forchtenstein.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Forchtenstein_-_Burg_Forchtenstein.jpg',
  author: 'Haeferl',
  license: 'CC BY-SA 3.0 AT',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/at/deed.en',
  width: 1280,
  height: 853
}
const LANGS = {
  cs: {
    locale: 'cs_AT', country: 'Rakousko', region: 'Burgenlandsko', name: 'Hrad Forchtenstein',
    title: 'Hrad Forchtenstein – pevnost Esterházyů nad Burgenlandskem | Europe Explorer',
    description: 'Poznejte hrad Forchtenstein: středověkou pevnost Esterházyů, barokní klenotnici z roku 1692 a jednu z nejvýznamnějších zbrojnic v Evropě.',
    kicker: 'Pevnost, která uchovala paměť rodu Esterházyů',
    lead: 'Na skalním výběžku pohoří Rosalia se nad Burgenlandskem zvedá mohutná pevnost, která po staletí střežila důležitou cestu mezi Vídeňským Novým Městem a Šoproní. Za zdmi hradu se uchoval mimořádný svět rodových sbírek, zbraní a umění.',
    support: 'Na mapě Europe Exploreru najdete hrad na jeho skutečném místě v krajině Rosalie.',
    cta: 'Najít hrad na mapě',
    storyTitle: 'Od středověké pevnosti k pokladnici Esterházyů',
    story: 'Hrad začal vyrůstat na strmém skalním ostrohu na počátku 14. století z podnětu hrabat z Mattersburgu. Jeho poloha na východním svahu pohoří Rosalia umožňovala kontrolovat významnou silniční spojku mezi Vídeňským Novým Městem a Šoproní. Ve 16. století přibyl severní trakt a v následujícím století se opevnění dále rozšiřovalo. Roku 1626 přešlo panství Forchtenstein do vlastnictví Esterházyů; ti nechali roku 1635 vybudovat další obranný pás. Za knížete Pavla I. Esterházyho se hrad proměnil také v místo reprezentace a sběratelství. Roku 1692 zde vznikla kunstkamera, označovaná jako klenotnice, jejíž část se dochovala v původních historických skříních. Hrad uchovává také rozsáhlou soukromou zbrojní sbírku s předměty od 16. století a z období třicetileté války. Forchtenstein proto není jen siluetou nad krajinou, ale mimořádným svědectvím o moci, vkusu a kulturních ambicích rodu Esterházyů.',
    factLabel: 'Věděli jste?', fact: 'Kunstkameru neboli klenotnici nechal kníže Pavel I. Esterházy zřídit roku 1692; její část zůstala v původních historických skříních.',
    imageAlt: 'Hrad Forchtenstein s mohutným opevněním na zalesněném skalním ostrohu v Burgenlandsku',
    visitTitle: 'Naplánujte si návštěvu',
    visitText: 'Hradní interiéry, historická zbrojnice i klenotnice se navštěvují podle aktuálního programu, často v rámci prohlídek. Otevírací dobu, dostupnost jednotlivých expozic a vstupenky si před cestou ověřte na oficiálním webu.',
    officialLabel: 'Oficiální informace pro návštěvníky',
    back: 'Zpět na Burgenlandsko'
  },
  de: {
    locale: 'de_AT', country: 'Österreich', region: 'Burgenland', name: 'Burg Forchtenstein',
    title: 'Burg Forchtenstein – die Festung der Esterházy im Burgenland | Europe Explorer',
    description: 'Entdecken Sie Burg Forchtenstein: die mittelalterliche Festung der Esterházy, die barocke Schatzkammer von 1692 und ein bedeutendes historisches Zeughaus.',
    kicker: 'Eine Festung als Gedächtnis der Familie Esterházy',
    lead: 'Auf einem Felsrücken am Rosaliengebirge erhebt sich über dem Burgenland eine mächtige Festung. Jahrhundertelang sicherte sie eine wichtige Verbindung zwischen Wiener Neustadt und Sopron. Hinter ihren Mauern blieb eine außergewöhnliche Welt aus Familiensammlungen, Waffen und Kunst bewahrt.',
    support: 'Die Europe-Explorer-Karte zeigt die Burg an ihrem tatsächlichen Standort am Rosaliengebirge.',
    cta: 'Burg auf der Karte finden',
    storyTitle: 'Von der mittelalterlichen Festung zur Schatzkammer der Esterházy',
    story: 'Der Bau der Burg begann zu Beginn des 14. Jahrhunderts auf einem steilen Felsen am Osthang des Rosaliengebirges. Auftraggeber waren die Grafen von Mattersburg; die Lage ermöglichte die Kontrolle der wichtigen Straße zwischen Wiener Neustadt und Sopron. Im 16. Jahrhundert kam ein Nordflügel hinzu, im 17. Jahrhundert wurde die Befestigung weiter verstärkt. 1626 gelangte die Herrschaft Forchtenstein in den Besitz der Familie Esterházy, die 1635 einen zusätzlichen Zwinger errichten ließ. Unter Fürst Paul I. Esterházy wurde die Burg auch zu einem Ort höfischer Repräsentation und des Sammelns. 1692 richtete er hier eine Kunstkammer ein, die in den Inventaren als Schatzkammer bezeichnet wurde. Ein Teil der Sammlung befindet sich bis heute in den originalen historischen Schränken. Die Burg bewahrt außerdem eine umfangreiche private Waffensammlung mit Stücken seit dem 16. Jahrhundert und aus der Zeit des Dreißigjährigen Krieges. Forchtenstein ist daher weit mehr als eine weithin sichtbare Silhouette: Die Anlage erzählt von Macht, Sammelleidenschaft und kulturellem Anspruch der Esterházy.',
    factLabel: 'Schon gewusst?', fact: 'Fürst Paul I. Esterházy ließ 1692 eine Kunstkammer einrichten, deren Teile bis heute in den originalen historischen Schränken stehen.',
    imageAlt: 'Burg Forchtenstein mit ihren mächtigen Befestigungsanlagen auf einem bewaldeten Felsen im Burgenland',
    visitTitle: 'Ihren Besuch planen',
    visitText: 'Die Innenräume, das historische Zeughaus und die Schatzkammer sind je nach aktuellem Programm zugänglich, vielfach im Rahmen von Führungen. Bitte prüfen Sie Öffnungszeiten, verfügbare Ausstellungen und Tickets vor der Anreise auf der offiziellen Website.',
    officialLabel: 'Offizielle Besucherinformationen',
    back: 'Zurück ins Burgenland'
  },
  en: {
    locale: 'en_AT', country: 'Austria', region: 'Burgenland', name: 'Forchtenstein Castle',
    title: 'Forchtenstein Castle – the Esterházy fortress of Burgenland | Europe Explorer',
    description: 'Discover Forchtenstein Castle: the medieval Esterházy stronghold, its 1692 Baroque treasure chamber and a remarkable historic armoury.',
    kicker: 'A fortress preserving the story of the Esterházy family',
    lead: 'A powerful fortress rises from a rocky spur of the Rosalia range above Burgenland. For centuries it guarded an important route between Wiener Neustadt and Sopron. Behind its walls, an exceptional world of family collections, arms and art has survived.',
    support: 'Find the castle at its precise location in the Rosalia landscape on the Europe Explorer map.',
    cta: 'Find the castle on the map',
    storyTitle: 'From medieval stronghold to the Esterházy treasury',
    story: 'Construction began in the early fourteenth century on a steep rocky outcrop on the eastern slopes of the Rosalia range. The Counts of Mattersburg commissioned the fortress to protect and control the important road linking Wiener Neustadt with Sopron. A northern wing was added in the sixteenth century, and the defences were strengthened further during the seventeenth. In 1626 the lordship of Forchtenstein passed to the Esterházy family, who added an outer defensive enclosure in 1635. Under Prince Paul I Esterházy, the castle also became a setting for dynastic representation and collecting. In 1692 he established an art and curiosity cabinet, recorded in inventories as the treasure chamber. Part of its collection remains displayed in its original historic cabinets. The castle also preserves an extensive private armoury, with weapons and military equipment dating from the sixteenth century and the Thirty Years’ War. Forchtenstein is therefore more than a dramatic landmark above the plain: it offers an unusually tangible account of the Esterházy family’s power, tastes and cultural ambitions.',
    factLabel: 'Did you know?', fact: 'Prince Paul I Esterházy established the castle’s art and curiosity cabinet in 1692; part of it remains in its original historic cabinets.',
    imageAlt: 'Forchtenstein Castle and its extensive fortifications on a wooded rocky ridge in Burgenland',
    visitTitle: 'Plan your visit',
    visitText: 'The historic interiors, armoury and treasure chamber are open according to the current programme, often as part of guided visits. Check opening arrangements, exhibition availability and tickets on the official website before travelling.',
    officialLabel: 'Official visitor information',
    back: 'Back to Burgenland'
  },
  es: {
    locale: 'es_AT', country: 'Austria', region: 'Burgenland', name: 'Castillo de Forchtenstein',
    title: 'Castillo de Forchtenstein – la fortaleza de los Esterházy en Burgenland | Europe Explorer',
    description: 'Descubre el castillo de Forchtenstein: fortaleza medieval de los Esterházy, cámara del tesoro barroca de 1692 y una notable armería histórica.',
    kicker: 'Una fortaleza que conserva la memoria de los Esterházy',
    lead: 'Sobre un espolón rocoso de la sierra de Rosalia se alza una poderosa fortaleza que domina Burgenland. Durante siglos protegió una ruta esencial entre Wiener Neustadt y Sopron. Tras sus murallas se conserva un mundo excepcional de colecciones familiares, armas y obras de arte.',
    support: 'Localiza el castillo en su emplazamiento real, en el paisaje de Rosalia, con el mapa de Europe Explorer.',
    cta: 'Encontrar el castillo en el mapa',
    storyTitle: 'De fortaleza medieval a tesoro de los Esterházy',
    story: 'La construcción comenzó a principios del siglo XIV sobre un peñasco escarpado de la vertiente oriental de la sierra de Rosalia. Los condes de Mattersburg impulsaron la obra para proteger y controlar la importante vía entre Wiener Neustadt y Sopron. En el siglo XVI se añadió un ala norte y durante el XVII se reforzaron las defensas. En 1626 el señorío de Forchtenstein pasó a manos de la familia Esterházy, que hizo construir un recinto defensivo adicional en 1635. Bajo el príncipe Pablo I Esterházy, el castillo se convirtió también en escenario de representación dinástica y coleccionismo. En 1692 fundó una cámara de arte y curiosidades, descrita en los inventarios como cámara del tesoro. Parte de la colección continúa expuesta en sus armarios históricos originales. El castillo conserva además una extensa armería privada con armas y equipo militar desde el siglo XVI y la época de la guerra de los Treinta Años. Forchtenstein es mucho más que una silueta monumental sobre la llanura: permite acercarse a la autoridad, los gustos y las ambiciones culturales de los Esterházy.',
    factLabel: '¿Sabías que…?', fact: 'El príncipe Pablo I Esterházy creó la cámara de arte y curiosidades en 1692; una parte permanece en sus armarios históricos originales.',
    imageAlt: 'Castillo de Forchtenstein y sus extensas fortificaciones sobre una cresta rocosa boscosa en Burgenland',
    visitTitle: 'Prepara tu visita',
    visitText: 'Los interiores históricos, la armería y la cámara del tesoro abren según el programa vigente, a menudo mediante visitas guiadas. Consulta horarios, exposiciones disponibles y entradas en la web oficial antes de viajar.',
    officialLabel: 'Información oficial para visitantes',
    back: 'Volver a Burgenland'
  },
  fr: {
    locale: 'fr_AT', country: 'Autriche', region: 'Burgenland', name: 'Château de Forchtenstein',
    title: 'Château de Forchtenstein – la forteresse des Esterházy au Burgenland | Europe Explorer',
    description: 'Découvrez le château de Forchtenstein : forteresse médiévale des Esterházy, cabinet de curiosités baroque de 1692 et remarquable arsenal historique.',
    kicker: 'Une forteresse gardienne de la mémoire des Esterházy',
    lead: 'Sur un éperon rocheux du massif de Rosalia, une puissante forteresse domine le Burgenland. Pendant des siècles, elle contrôla une voie importante entre Wiener Neustadt et Sopron. Derrière ses remparts a survécu un ensemble exceptionnel de collections familiales, d’armes et d’œuvres d’art.',
    support: 'Retrouvez le château à son emplacement exact dans le paysage de Rosalia sur la carte Europe Explorer.',
    cta: 'Localiser le château sur la carte',
    storyTitle: 'De forteresse médiévale au trésor des Esterházy',
    story: 'La construction commença au début du XIVe siècle sur un rocher escarpé du versant oriental du massif de Rosalia. Les comtes de Mattersburg firent édifier la forteresse afin de protéger et contrôler la route reliant Wiener Neustadt à Sopron. Une aile nord fut ajoutée au XVIe siècle, puis les défenses furent renforcées au cours du XVIIe siècle. En 1626, la seigneurie de Forchtenstein passa à la famille Esterházy, qui fit construire une enceinte avancée en 1635. Sous le prince Paul Ier Esterházy, le château devint aussi un lieu de représentation dynastique et de collection. En 1692, il y créa un cabinet d’art et de curiosités, désigné dans les inventaires comme trésor. Une partie de la collection est encore présentée dans ses armoires historiques d’origine. Le château conserve également un vaste arsenal privé, avec des armes et équipements militaires datant du XVIe siècle et de la guerre de Trente Ans. Forchtenstein est ainsi bien plus qu’un repère spectaculaire au-dessus de la plaine : il témoigne concrètement du pouvoir, du goût et des ambitions culturelles des Esterházy.',
    factLabel: 'Le saviez-vous ?', fact: 'Le prince Paul Ier Esterházy fonda le cabinet d’art et de curiosités en 1692 ; une partie demeure dans ses armoires historiques d’origine.',
    imageAlt: 'Château de Forchtenstein et ses vastes fortifications sur un éperon rocheux boisé du Burgenland',
    visitTitle: 'Préparer votre visite',
    visitText: 'Les intérieurs historiques, l’arsenal et le trésor sont accessibles selon le programme en cours, souvent dans le cadre de visites guidées. Consultez le site officiel avant votre déplacement pour vérifier les horaires, les expositions et les billets.',
    officialLabel: 'Informations officielles pour les visiteurs',
    back: 'Retour au Burgenland'
  },
  it: {
    locale: 'it_AT', country: 'Austria', region: 'Burgenland', name: 'Castello di Forchtenstein',
    title: 'Castello di Forchtenstein – la fortezza degli Esterházy nel Burgenland | Europe Explorer',
    description: 'Scopri il castello di Forchtenstein: fortezza medievale degli Esterházy, camera del tesoro barocca del 1692 e importante armeria storica.',
    kicker: 'Una fortezza che custodisce la memoria degli Esterházy',
    lead: 'Su uno sperone roccioso dei monti Rosalia si erge una possente fortezza che domina il Burgenland. Per secoli controllò un’importante via tra Wiener Neustadt e Sopron. Dietro le sue mura è sopravvissuto un mondo straordinario di collezioni dinastiche, armi e opere d’arte.',
    support: 'Individua il castello nella sua posizione reale, nel paesaggio dei Rosalia, sulla mappa di Europe Explorer.',
    cta: 'Trova il castello sulla mappa',
    storyTitle: 'Da fortezza medievale a scrigno degli Esterházy',
    story: 'La costruzione iniziò all’inizio del XIV secolo su una ripida rupe del versante orientale dei monti Rosalia. I conti di Mattersburg vollero la fortezza per proteggere e controllare l’importante strada tra Wiener Neustadt e Sopron. Nel XVI secolo fu aggiunta un’ala settentrionale e nel corso del XVII secolo le difese vennero ulteriormente rafforzate. Nel 1626 la signoria di Forchtenstein passò alla famiglia Esterházy, che nel 1635 fece costruire un ulteriore recinto difensivo. Sotto il principe Paolo I Esterházy il castello divenne anche luogo di rappresentanza dinastica e collezionismo. Nel 1692 il principe vi istituì una camera d’arte e delle meraviglie, indicata negli inventari come camera del tesoro. Una parte della raccolta è ancora esposta negli armadi storici originali. Il castello conserva inoltre una vasta armeria privata con armi e attrezzature militari dal XVI secolo e dalla guerra dei Trent’anni. Forchtenstein è quindi molto più di una sagoma spettacolare sopra la pianura: racconta in modo tangibile il potere, il gusto e le ambizioni culturali degli Esterházy.',
    factLabel: 'Lo sapevi?', fact: 'Il principe Paolo I Esterházy istituì la camera d’arte e delle meraviglie nel 1692; una parte è rimasta negli armadi storici originali.',
    imageAlt: 'Castello di Forchtenstein con le sue estese fortificazioni su uno sperone roccioso boscoso nel Burgenland',
    visitTitle: 'Organizza la visita',
    visitText: 'Gli interni storici, l’armeria e la camera del tesoro sono visitabili secondo il programma aggiornato, spesso con visite guidate. Prima della partenza verifica sul sito ufficiale orari, esposizioni disponibili e biglietti.',
    officialLabel: 'Informazioni ufficiali per i visitatori',
    back: 'Torna al Burgenland'
  },
  nl: {
    locale: 'nl_AT', country: 'Oostenrijk', region: 'Burgenland', name: 'Kasteel Forchtenstein',
    title: 'Kasteel Forchtenstein – de vesting van de Esterházy in Burgenland | Europe Explorer',
    description: 'Ontdek kasteel Forchtenstein: het middeleeuwse bolwerk van de Esterházy, de barokke schatkamer uit 1692 en een bijzondere historische wapencollectie.',
    kicker: 'Een vesting die de geschiedenis van de Esterházy bewaart',
    lead: 'Op een rotsachtige uitloper van het Rosaliagebergte verheft zich een machtige vesting boven Burgenland. Eeuwenlang bewaakte zij een belangrijke route tussen Wiener Neustadt en Sopron. Achter de muren bleef een bijzondere wereld van familiecollecties, wapens en kunst bewaard.',
    support: 'Bekijk de exacte ligging van het kasteel in het landschap van Rosalia op de kaart van Europe Explorer.',
    cta: 'Bekijk het kasteel op de kaart',
    storyTitle: 'Van middeleeuwse vesting tot schatkamer van de Esterházy',
    story: 'De bouw begon aan het begin van de veertiende eeuw op een steile rots aan de oostzijde van het Rosaliagebergte. De graven van Mattersburg lieten de vesting bouwen om de belangrijke weg tussen Wiener Neustadt en Sopron te beschermen en te controleren. In de zestiende eeuw kwam er een noordvleugel bij; in de zeventiende eeuw werden de verdedigingswerken verder versterkt. In 1626 kwam het domein Forchtenstein in handen van de familie Esterházy, die in 1635 een extra verdedigingsmuur liet aanleggen. Onder vorst Paul I Esterházy werd het kasteel ook een plaats voor dynastieke representatie en verzamelkunst. In 1692 richtte hij er een kunst- en rariteitenkabinet in, dat in de inventarissen als schatkamer werd aangeduid. Een deel van de collectie staat nog altijd in de oorspronkelijke historische kasten. Daarnaast bezit het kasteel een omvangrijke particuliere wapencollectie met stukken vanaf de zestiende eeuw en uit de Dertigjarige Oorlog. Forchtenstein is dus veel meer dan een indrukwekkend silhouet boven de vlakte: het maakt de macht, smaak en culturele ambities van de Esterházy tastbaar.',
    factLabel: 'Wist je dat?', fact: 'Vorst Paul I Esterházy richtte het kunst- en rariteitenkabinet in 1692 in; een deel staat nog in de oorspronkelijke historische kasten.',
    imageAlt: 'Kasteel Forchtenstein met zijn uitgebreide vestingwerken op een beboste rotsrug in Burgenland',
    visitTitle: 'Plan uw bezoek',
    visitText: 'De historische vertrekken, de wapenkamer en de schatkamer zijn volgens het actuele programma te bezoeken, vaak tijdens rondleidingen. Controleer vóór vertrek de openingstijden, beschikbare tentoonstellingen en tickets op de officiële website.',
    officialLabel: 'Officiële bezoekersinformatie',
    back: 'Terug naar Burgenland'
  }
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="crumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(t.name) + '</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: t.name, description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: Number(CENTER.lat), longitude: Number(CENTER.lon) }, address: { '@type': 'PostalAddress', addressLocality: 'Forchtenstein', addressRegion: 'Burgenland', addressCountry: 'AT' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: t.name, item: canonical }
    ] }
  ]
  const officialUrl = lang === 'de' ? 'https://esterhazy.at/burg-forchtenstein/burg-forchtenstein-besucherinformation' : 'https://esterhazy.at/en/forchtenstein-castle/visitor-information-forchtenstein-castle'
  const html = [
    '<!doctype html><html lang="' + lang + '"><head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    ':root{font-family:Arial,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font-weight:800;font-size:13px;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:48px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font-weight:600;font-size:clamp(42px,6vw,76px);line-height:1.05;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:700;font-size:13px;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 42px}.story h2{font-weight:650;font-size:clamp(23px,3vw,34px);line-height:1.2;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.visit{max-width:1180px;margin:0 auto;padding:0 28px 60px}.visit h2{font-weight:650;font-size:clamp(21px,2.5vw,28px);line-height:1.2;color:#f4f1e9;margin:0 0 12px}.visit p{font-size:14px;line-height:1.8;color:#b9c6cf;max-width:850px}.visit a{color:#f2b36e;text-decoration:none;border-bottom:1px solid #f2b36e66}.visit a:hover{color:#fff}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 38px}.visit{padding:0 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 34px}.visit{padding:0 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style></head><body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="crumb">' + breadcrumb + '</div><div class="hero-grid">',
    '<div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    '<section class="visit" aria-labelledby="visit-title"><h2 id="visit-title">' + escapeHtml(t.visitTitle) + '</h2><p>' + escapeHtml(t.visitText) + ' <a href="' + officialUrl + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.officialLabel) + '</a>.</p></section></main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
