const SITE = 'https://europe-explorer.org'
const SLUG = '/places/italy/rome/colosseum'
const CENTER = { lat: '41.8902', lon: '12.4922', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Itálie', de: 'Italien', en: 'Italy', es: 'Italia',
  fr: 'Italie', it: 'Italia', nl: 'Italië'
}
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Exterior_of_the_Colosseum_%282%29.jpg/1280px-Exterior_of_the_Colosseum_%282%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Exterior_of_the_Colosseum_(2).jpg',
  author: 'Joseolgon',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'
}
const OFFICIAL = 'https://colosseo.it/en/area/the-colosseum/'
const TICKETS = 'https://ticketing.colosseo.it/en/'

const LANGS = {
  cs: {
    locale: 'cs_IT',
    name: 'Koloseum',
    title: 'Koloseum v Římě – příběh Flaviovského amfiteátru | Europe Explorer',
    description: 'Poznejte Koloseum v Římě: Flaviovský amfiteátr, gladiátorské zápasy, podzemní zákulisí i praktické tipy k návštěvě.',
    kicker: 'Aréna, která se stala symbolem Říma',
    lead: 'Koloseum není jen slavná silueta na pohlednicích. Je to technicky promyšlený amfiteátr, v němž se před téměř dvěma tisíci lety odehrávaly veřejné hry a jehož podzemní chodby dodnes odhalují zákulisí antické podívané.',
    support: 'Najděte Koloseum na mapě Europe Exploreru a prozkoumejte antické centrum Říma v jeho okolí.',
    cta: 'Prozkoumat Koloseum na mapě',
    storyTitle: 'Flaviovská stavba s proměnlivým osudem',
    story: 'Koloseum vzniklo v 1. století našeho letopočtu za vlády flaviovské dynastie. Stavbu zahájil císař Vespasianus a roku 80 ji otevřel jeho syn Titus. Původně se nazývalo Flaviovský amfiteátr; dnešní jméno se spojuje s obrovskou sochou, která stávala nedaleko. V aréně se konaly gladiátorské souboje i lovy divokých zvířat. Diváci přitom neviděli složitý provoz pod svými nohami: v podzemí čekaly chodby, místnosti, výtahy a mechanismy, které dopravovaly účinkující i zvířata k otvorům v podlaze arény. Po zániku antických her stavba neztratila význam, ale její využití se proměňovalo. Ve středověku sloužila mimo jiné jako zdroj stavebního kamene, obydlí i dílny. Teprve pozdější zájem o antické dědictví přinesl systematický výzkum a ochranu. Dnes je Koloseum součástí archeologického srdce Říma a připomíná nejen velkolepost římského stavitelství, ale i proměny města v průběhu staletí.',
    factLabel: 'Věděli jste?',
    fact: 'Název Koloseum se obvykle spojuje s kolosální sochou, která stávala v jeho blízkosti.',
    visitTitle: 'Naplánujte si návštěvu',
    visitText: 'Vstup do Kolosea je vázán na rezervovaný časový slot. Aktuální otevírací dobu, pravidla vstupu a dostupné typy vstupenek vždy ověřte na oficiálním webu archeologického parku.',
    officialLabel: 'Oficiální informace o Koloseu',
    ticketLabel: 'Oficiální prodej vstupenek',
    imageAlt: 'Vnější oblouky a dochované zdivo Kolosea v Římě za slunečného dne',
    back: 'Zpět na průvodce Římem',
    photo: 'Foto'
  },
  de: {
    locale: 'de_IT',
    name: 'Kolosseum',
    title: 'Kolosseum in Rom – Geschichte des flavischen Amphitheaters | Europe Explorer',
    description: 'Entdecken Sie das Kolosseum in Rom: flavisches Amphitheater, Gladiatorenkämpfe, unterirdische Kulissen und praktische Besuchsinformationen.',
    kicker: 'Eine Arena wird zum Wahrzeichen Roms',
    lead: 'Das Kolosseum ist mehr als eine berühmte Silhouette. Es ist ein technisch ausgeklügeltes Amphitheater, in dem vor fast zweitausend Jahren öffentliche Spiele stattfanden und dessen unterirdische Gänge noch heute einen Blick hinter die Kulissen ermöglichen.',
    support: 'Finden Sie das Kolosseum auf der Europe-Explorer-Karte und erkunden Sie das antike Zentrum Roms.',
    cta: 'Kolosseum auf der Karte entdecken',
    storyTitle: 'Ein flavischer Bau mit wechselvoller Geschichte',
    story: 'Das Kolosseum entstand im 1. Jahrhundert n. Chr. unter der flavischen Dynastie. Kaiser Vespasian ließ den Bau beginnen; sein Sohn Titus eröffnete ihn im Jahr 80. Ursprünglich hieß das Gebäude Flavisches Amphitheater. Der heutige Name wird meist mit einer kolossalen Statue in Verbindung gebracht, die in der Nähe stand. In der Arena fanden Gladiatorenkämpfe und Tierhetzen statt. Das Publikum sah jedoch nicht, wie aufwendig die Abläufe unter dem Arenaboden organisiert waren: Unterirdische Gänge, Räume, Aufzüge und Hebevorrichtungen brachten Menschen und Tiere durch Öffnungen nach oben. Nach dem Ende der antiken Spiele änderte sich die Nutzung des Bauwerks mehrfach. Im Mittelalter diente es unter anderem als Steinbruch, Wohnraum und Standort von Werkstätten. Erst das wachsende Interesse am antiken Erbe führte zu systematischen Ausgrabungen und Restaurierungen. Heute gehört das Kolosseum zum archäologischen Herzen Roms. Es erzählt nicht nur von römischer Baukunst, sondern auch davon, wie sich die Stadt über viele Jahrhunderte verändert hat.',
    factLabel: 'Schon gewusst?',
    fact: 'Der Name Kolosseum wird üblicherweise auf eine kolossale Statue zurückgeführt, die einst in der Nähe stand.',
    visitTitle: 'Besuch planen',
    visitText: 'Für den Eintritt ins Kolosseum ist ein reserviertes Zeitfenster erforderlich. Öffnungszeiten, Einlassregeln und verfügbare Ticketarten sollten Sie stets auf der offiziellen Website des archäologischen Parks prüfen.',
    officialLabel: 'Offizielle Informationen zum Kolosseum',
    ticketLabel: 'Offizieller Ticketverkauf',
    imageAlt: 'Die äußeren Bögen und das erhaltene Mauerwerk des Kolosseums in Rom an einem sonnigen Tag',
    back: 'Zurück zum Rom-Stadtführer',
    photo: 'Foto'
  },
  en: {
    locale: 'en_IT',
    name: 'Colosseum',
    title: 'The Colosseum in Rome – history of the Flavian Amphitheatre | Europe Explorer',
    description: 'Explore Rome’s Colosseum: the Flavian Amphitheatre, gladiatorial contests, underground stage machinery and practical visitor information.',
    kicker: 'The arena that became a symbol of Rome',
    lead: 'The Colosseum is more than a familiar postcard silhouette. It is an ingenious amphitheatre where public spectacles took place almost two thousand years ago, while its underground passages still reveal how the ancient shows worked behind the scenes.',
    support: 'Locate the Colosseum on the Europe Explorer map and explore the ancient heart of Rome around it.',
    cta: 'Explore the Colosseum on the map',
    storyTitle: 'A Flavian monument with many later lives',
    story: 'The Colosseum was built in the 1st century CE under the Flavian dynasty. Emperor Vespasian began the project and his son Titus inaugurated the amphitheatre in AD 80. It was first known as the Flavian Amphitheatre; the later name is commonly linked to a colossal statue that once stood nearby. The arena hosted gladiatorial contests and hunts involving wild animals. Spectators saw the spectacle above, but beneath the wooden arena floor a complex service world made it possible: corridors, rooms, lifts and mechanical devices moved performers and animals towards trapdoors opening into the arena. When ancient public games gradually disappeared, the building took on very different roles. In the Middle Ages it became, among other things, a source of building stone, a place of shelter and a setting for workshops. Later interest in classical antiquity led to systematic excavation and conservation. Today the Colosseum stands at the archaeological heart of Rome. Its surviving structure tells a story not only of Roman engineering and entertainment, but also of the many ways the city has reused and reimagined its past.',
    factLabel: 'Did you know?',
    fact: 'The name Colosseum is commonly connected with a colossal statue that once stood nearby.',
    visitTitle: 'Plan your visit',
    visitText: 'Entry to the Colosseum requires a reserved time slot. Always check the archaeological park’s official website for current opening times, entry rules and available ticket types.',
    officialLabel: 'Official Colosseum information',
    ticketLabel: 'Official ticket sales',
    imageAlt: 'The Colosseum’s exterior arches and surviving masonry in Rome on a sunny day',
    back: 'Back to the Rome city guide',
    photo: 'Photo'
  },
  es: {
    locale: 'es_IT',
    name: 'Coliseo',
    title: 'El Coliseo de Roma – historia del anfiteatro Flavio | Europe Explorer',
    description: 'Descubre el Coliseo de Roma: el anfiteatro Flavio, los combates de gladiadores, los espacios subterráneos y consejos para la visita.',
    kicker: 'La arena que se convirtió en símbolo de Roma',
    lead: 'El Coliseo es mucho más que una silueta famosa. Es un anfiteatro de gran ingenio técnico donde se celebraban espectáculos públicos hace casi dos mil años; sus pasadizos subterráneos aún muestran cómo funcionaba todo entre bastidores.',
    support: 'Localiza el Coliseo en el mapa de Europe Explorer y explora el corazón de la Roma antigua.',
    cta: 'Explorar el Coliseo en el mapa',
    storyTitle: 'Un monumento flavio con muchas vidas posteriores',
    story: 'El Coliseo se construyó en el siglo I d. C., durante la dinastía Flavia. El emperador Vespasiano inició las obras y su hijo Tito inauguró el anfiteatro en el año 80. Su nombre original era Anfiteatro Flavio; el nombre actual suele relacionarse con una colosal estatua que se alzaba en las proximidades. La arena acogía combates de gladiadores y cacerías de animales salvajes. El público contemplaba el espectáculo sin ver la compleja maquinaria situada bajo el suelo: pasillos, estancias, elevadores y mecanismos permitían hacer aparecer a personas y animales mediante trampillas. Cuando los juegos antiguos desaparecieron, el edificio adoptó funciones muy distintas. Durante la Edad Media se utilizó, entre otras cosas, como cantera de materiales, refugio y espacio para talleres. El interés posterior por la Antigüedad impulsó las excavaciones y la conservación sistemáticas. Hoy el Coliseo ocupa el corazón arqueológico de Roma y cuenta tanto la historia de la ingeniería romana como la de una ciudad que ha reutilizado y reinterpretado su pasado a lo largo de los siglos.',
    factLabel: '¿Sabías que…?',
    fact: 'El nombre Coliseo suele vincularse a una estatua colosal que estuvo situada en sus inmediaciones.',
    visitTitle: 'Prepara tu visita',
    visitText: 'La entrada al Coliseo requiere reservar una franja horaria. Consulta siempre la web oficial del parque arqueológico para conocer los horarios, las normas de acceso y los tipos de entrada disponibles.',
    officialLabel: 'Información oficial del Coliseo',
    ticketLabel: 'Venta oficial de entradas',
    imageAlt: 'Arcos exteriores y mampostería conservada del Coliseo de Roma en un día soleado',
    back: 'Volver a la guía de Roma',
    photo: 'Foto'
  },
  fr: {
    locale: 'fr_IT',
    name: 'Colisée',
    title: 'Le Colisée de Rome – histoire de l’amphithéâtre Flavien | Europe Explorer',
    description: 'Découvrez le Colisée de Rome : amphithéâtre Flavien, combats de gladiateurs, espaces souterrains et informations pratiques pour la visite.',
    kicker: 'L’arène devenue l’un des symboles de Rome',
    lead: 'Le Colisée est bien plus qu’une silhouette célèbre. Cet amphithéâtre ingénieux accueillait des spectacles publics il y a près de deux mille ans ; ses couloirs souterrains révèlent encore les coulisses de ces représentations.',
    support: 'Repérez le Colisée sur la carte Europe Explorer et explorez le cœur de la Rome antique alentour.',
    cta: 'Explorer le Colisée sur la carte',
    storyTitle: 'Un monument flavien aux usages successifs',
    story: 'Le Colisée fut construit au Ier siècle de notre ère sous la dynastie flavienne. L’empereur Vespasien lança le chantier et son fils Titus inaugura l’amphithéâtre en 80. Il était d’abord appelé amphithéâtre Flavien ; son nom actuel est généralement associé à une statue colossale qui se dressait à proximité. L’arène accueillait des combats de gladiateurs et des chasses aux animaux sauvages. Les spectateurs ne voyaient pas l’organisation complexe située sous le plancher : couloirs, salles, monte-charges et dispositifs mécaniques permettaient de faire surgir hommes et animaux par des trappes. Après la disparition progressive des jeux antiques, le monument connut des usages très différents. Au Moyen Âge, il servit notamment de carrière de pierre, d’abri et de lieu d’ateliers. L’intérêt renouvelé pour l’Antiquité entraîna ensuite des fouilles et des restaurations systématiques. Aujourd’hui, le Colisée se trouve au cœur archéologique de Rome. Sa structure raconte autant l’ingénierie romaine que les transformations successives de la ville et de son patrimoine.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Le nom Colisée est généralement rapproché d’une statue colossale qui se trouvait autrefois à proximité.',
    visitTitle: 'Préparer sa visite',
    visitText: 'L’entrée au Colisée nécessite la réservation d’un créneau horaire. Consultez toujours le site officiel du parc archéologique pour connaître les horaires, les conditions d’accès et les billets disponibles.',
    officialLabel: 'Informations officielles sur le Colisée',
    ticketLabel: 'Billetterie officielle',
    imageAlt: 'Arcs extérieurs et maçonnerie conservée du Colisée de Rome sous le soleil',
    back: 'Retour au guide de Rome',
    photo: 'Photo'
  },
  it: {
    locale: 'it_IT',
    name: 'Colosseo',
    title: 'Il Colosseo a Roma – storia dell’Anfiteatro Flavio | Europe Explorer',
    description: 'Scopri il Colosseo di Roma: l’Anfiteatro Flavio, i combattimenti dei gladiatori, i sotterranei e le informazioni utili per la visita.',
    kicker: 'L’arena diventata simbolo di Roma',
    lead: 'Il Colosseo è molto più di una sagoma famosa. È un anfiteatro progettato con grande ingegno, dove quasi duemila anni fa si svolgevano spettacoli pubblici; i suoi ambienti sotterranei raccontano ancora il lavoro nascosto dietro la scena.',
    support: 'Individua il Colosseo sulla mappa di Europe Explorer ed esplora il cuore archeologico di Roma.',
    cta: 'Esplora il Colosseo sulla mappa',
    storyTitle: 'Un monumento flavio dalle molte vite',
    story: 'Il Colosseo fu costruito nel I secolo d.C. durante la dinastia flavia. L’imperatore Vespasiano avviò i lavori e suo figlio Tito inaugurò l’anfiteatro nell’80. In origine era noto come Anfiteatro Flavio; il nome attuale viene comunemente collegato a una statua colossale che sorgeva nelle vicinanze. Nell’arena si tenevano combattimenti tra gladiatori e cacce ad animali selvatici. Gli spettatori vedevano lo spettacolo, ma non il complesso sistema di servizio sotto il pavimento: corridoi, stanze, montacarichi e dispositivi meccanici permettevano di far apparire uomini e animali attraverso botole. Con la scomparsa dei giochi antichi, l’edificio assunse funzioni molto diverse. Nel Medioevo fu usato anche come cava di materiali, rifugio e sede di botteghe. Il successivo interesse per l’antichità portò a scavi e restauri sistematici. Oggi il Colosseo si trova nel cuore archeologico di Roma e racconta sia l’ingegneria romana sia i molti modi in cui la città ha riutilizzato e reinterpretato il proprio passato.',
    factLabel: 'Lo sapevi?',
    fact: 'Il nome Colosseo viene comunemente collegato a una statua colossale che sorgeva nelle vicinanze.',
    visitTitle: 'Organizza la visita',
    visitText: 'Per entrare al Colosseo è necessario prenotare una fascia oraria. Verifica sempre sul sito ufficiale del parco archeologico gli orari aggiornati, le regole di accesso e le tipologie di biglietto disponibili.',
    officialLabel: 'Informazioni ufficiali sul Colosseo',
    ticketLabel: 'Biglietteria ufficiale',
    imageAlt: 'Archi esterni e muratura conservata del Colosseo a Roma in una giornata di sole',
    back: 'Torna alla guida di Roma',
    photo: 'Foto'
  },
  nl: {
    locale: 'nl_IT',
    name: 'Colosseum',
    title: 'Het Colosseum in Rome – geschiedenis van het Flavische amfitheater | Europe Explorer',
    description: 'Ontdek het Colosseum in Rome: het Flavische amfitheater, gladiatorengevechten, ondergrondse ruimtes en praktische bezoekersinformatie.',
    kicker: 'De arena die uitgroeide tot symbool van Rome',
    lead: 'Het Colosseum is meer dan een bekende ansichtkaart. Het is een technisch vernuftig amfitheater waar bijna tweeduizend jaar geleden openbare spelen plaatsvonden; de ondergrondse gangen laten nog altijd zien hoe de voorstellingen achter de schermen werden georganiseerd.',
    support: 'Vind het Colosseum op de kaart van Europe Explorer en verken het archeologische hart van Rome.',
    cta: 'Ontdek het Colosseum op de kaart',
    storyTitle: 'Een Flavisch monument met een veelzijdig verleden',
    story: 'Het Colosseum werd in de eerste eeuw na Christus gebouwd onder de Flavische dynastie. Keizer Vespasianus begon met de bouw en zijn zoon Titus opende het amfitheater in het jaar 80. Oorspronkelijk heette het het Flavische Amfitheater; de latere naam wordt meestal verbonden met een kolossaal standbeeld dat in de buurt stond. In de arena vonden gladiatorengevechten en jachten op wilde dieren plaats. Het publiek zag de voorstelling, maar niet het ingewikkelde systeem onder de vloer: gangen, kamers, liften en mechanische installaties brachten mensen en dieren via luiken omhoog. Toen de antieke spelen verdwenen, kreeg het gebouw heel andere functies. In de middeleeuwen werd het onder meer gebruikt als steengroeve, schuilplaats en locatie voor werkplaatsen. De latere belangstelling voor de klassieke oudheid leidde tot systematische opgravingen en restauraties. Vandaag staat het Colosseum in het archeologische hart van Rome. Het vertelt niet alleen over Romeinse bouwtechniek, maar ook over de vele manieren waarop de stad haar verleden door de eeuwen heen opnieuw heeft gebruikt.',
    factLabel: 'Wist je dat?',
    fact: 'De naam Colosseum wordt meestal in verband gebracht met een kolossaal standbeeld dat ooit vlakbij stond.',
    visitTitle: 'Plan je bezoek',
    visitText: 'Voor toegang tot het Colosseum moet je een tijdslot reserveren. Controleer altijd de officiële website van het archeologische park voor actuele openingstijden, toegangsregels en beschikbare ticketsoorten.',
    officialLabel: 'Officiële informatie over het Colosseum',
    ticketLabel: 'Officiële kaartverkoop',
    imageAlt: 'De buitenste bogen en het bewaard gebleven metselwerk van het Colosseum in Rome op een zonnige dag',
    back: 'Terug naar de stadsgids Rome',
    photo: 'Foto'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({
    view: 'map',
    country: 'IT',
    lat: CENTER.lat,
    lon: CENTER.lon,
    zoom: CENTER.zoom,
    lang
  })
  return '/?' + params.toString()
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
  const alternates = SUPPORTED
    .map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">')
    .join('\n')
  const languageLinks = SUPPORTED
    .map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
      (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>')
    .join('')

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristAttraction',
      name: t.name,
      alternateName: ['Flavian Amphitheatre', 'Anfiteatro Flavio', 'Amphitheatrum Flavium'],
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      geo: { '@type': 'GeoCoordinates', latitude: 41.8902, longitude: 12.4922 },
      containedInPlace: { '@type': 'City', name: 'Rome' },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Piazza del Colosseo',
        addressLocality: 'Roma',
        addressCountry: 'IT'
      }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/italy' },
        { '@type': 'ListItem', position: 2, name: 'Rome', item: SITE + '/' + lang + '/places/italy/rome' },
        { '@type': 'ListItem', position: 3, name: t.name, item: canonical }
      ]
    }
  ]

  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:30px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;gap:9px;align-items:center;flex-wrap:wrap;color:#8093a1;font:11px DM Mono,monospace;margin:0 0 28px}.crumb a{color:#c3d0d8;text-decoration:none}.crumb a:hover{color:#f2a65a}.hero-grid{display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr);align-items:center;gap:clamp(28px,5vw,72px);max-width:1440px;margin:auto}.copy{max-width:720px}.kicker,.eyebrow,.visual-label{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.kicker{color:#f2a65a;margin:0 0 18px}.hero h1{font:700 clamp(42px,5.6vw,76px)/1.04 Manrope,sans-serif;letter-spacing:-2.5px;color:#f4f1e9;margin:0 0 22px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.7;margin:0}.map-support{max-width:650px;color:#9fb0bb;font-size:14px;line-height:1.7;margin:17px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:245px;min-height:54px}.cta:hover{background:#ffc17e}.cta span{font-size:19px}.photo-wrap{margin:0;min-width:0}.hero-photo{display:block;width:100%;height:auto;max-height:none;object-fit:contain;border-radius:4px}.photo-credit{margin-top:10px;color:#8fa1ad;font-size:11px;line-height:1.6}.photo-credit a{color:#c5d2d9}.story{padding:58px clamp(24px,12vw,190px) 48px;background:#101c2b}.story article{max-width:900px;margin:auto}.story h2,.visit h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 20px}.story p{font-size:16px;line-height:1.9;color:#c1ccd3;margin:0}.fact{margin-top:25px;padding:19px 22px;border-left:3px solid #f2a65a;background:#172b3d;color:#d4dde2;line-height:1.7}.fact strong{color:#f2a65a}.visit{padding:38px clamp(24px,12vw,190px) 62px;background:#142437;border-top:1px solid #293b4c}.visit-inner{max-width:900px;margin:auto}.visit p{max-width:800px;color:#b8c5cd;font-size:15px;line-height:1.8}.visit-links{display:flex;flex-wrap:wrap;gap:12px;margin-top:22px}.visit-links a{display:inline-flex;align-items:center;min-height:48px;padding:12px 16px;border:1px solid #53697a;border-radius:4px;color:#f1c08d;text-decoration:none;font:600 13px Manrope,sans-serif}.visit-links a:hover{border-color:#f2a65a;background:#1b3348}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding:27px 22px 36px}.hero h1{font-size:clamp(40px,10vw,62px);letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.map-support{font-size:13px}.hero-action{margin-top:18px}.cta{width:100%}.photo-wrap{margin-top:0}.story{padding:38px 23px}.story p{font-size:15px;line-height:1.8}.visit{padding:32px 23px 42px}.visit-links{flex-direction:column}.visit-links a{justify-content:center}.topbar{align-items:flex-start;flex-direction:column;padding:12px 18px}.languages{justify-content:flex-start}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/italy">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + '/places/italy/rome">' + (lang === 'cs' ? 'Řím' : lang === 'de' ? 'Rom' : lang === 'es' || lang === 'it' ? 'Roma' : lang === 'fr' ? 'Rome' : lang === 'nl' ? 'Rome' : 'Rome') + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(t.name) + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang).replace(/&/g, '&amp;') + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="853" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">' + escapeHtml(t.photo) + ': ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    '<section class="visit" aria-labelledby="visit-title"><div class="visit-inner"><h2 id="visit-title">' + escapeHtml(t.visitTitle) + '</h2><p>' + escapeHtml(t.visitText) + '</p><div class="visit-links"><a href="' + OFFICIAL + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.officialLabel) + ' ↗</a><a href="' + TICKETS + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.ticketLabel) + ' ↗</a></div></div></section>',
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/italy/rome">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
