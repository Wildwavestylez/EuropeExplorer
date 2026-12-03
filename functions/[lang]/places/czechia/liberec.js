import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/liberec'
const CENTER = { lat: '50.7698611', lon: '15.0583056', zoom: '16' }
const REPRESENTATIVE = { lat: 50.7698611, lon: 15.0583056 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Radnice_%28Liberec%29_1.JPG/960px-Radnice_%28Liberec%29_1.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Radnice_(Liberec)_1.JPG',
  author: 'Bjalek Michal',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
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
    title: 'Liberec – město pod Ještědem s novorenesanční radnicí | Europe Explorer',
    description: 'Objevte Liberec, historické město pod Ještědem. Poznejte novorenesanční radnici, textilní minulost, Valdštejnské domky i příběh horského hotelu Ještěd.',
    kicker: 'Město, nad kterým bdí Ještěd a jeho odvážná silueta',
    lead: 'Liberec leží v kotlině mezi Jizerskými a Lužickými horami. Nad jeho střechami se zvedá Ještěd, zatímco v historickém centru připomíná někdejší bohatství města monumentální novorenesanční radnice.',
    support: 'Mapové zajímavosti z Liberce a okolí pro vás připravujeme.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Od soukenického města k severočeské metropoli',
    story: 'Liberec se v písemných pramenech objevuje roku 1352, ale přesné datum jeho založení neznáme. Výraznější rozvoj přišel za Redernů, kteří v 16. století podporovali řemesla a stavěli první významné kamenné budovy. Roku 1577 povýšil císař Rudolf II. Liberec na město. V 19. století se zdejší soukenictví proměnilo v rozsáhlý textilní průmysl a podnikatelský rod Liebiegů pomohl z Liberce vytvořit jedno z hlavních průmyslových center habsburské monarchie. O této době dodnes vypráví nejen tovární areály a Liebiegovo městečko, ale i reprezentativní architektura v centru. Nová radnice, dokončená roku 1893 podle návrhu vídeňského architekta Franze Neumanna, připomíná svou štíhlou věží a bohatou novorenesanční výzdobou spíše katedrálu než úřední budovu. Jen o několik ulic dál stojí Valdštejnské domky – vzácný soubor hrázděných domů ze 17. století. A nad celým městem se zvedá Ještěd: hotel a televizní vysílač architekta Karla Hubáčka, dokončený v roce 1973, spojil technickou stavbu s horským hotelem do jediné nezaměnitelné siluety. Liberec tak v sobě spojuje stopy středověkého sídla, průmyslového rozmachu i moderní architektury.',
    factLabel: 'Věděli jste?',
    fact: 'Liberecká radnice byla dokončena v roce 1893 podle návrhu vídeňského architekta Franze Neumanna. V roce 2023 byla prohlášena za národní kulturní památku.',
    imageAlt: 'Novorenesanční radnice na náměstí Dr. E. Beneše v Liberci',
    back: 'Zpět na Česko'
  },
  de: {
    locale: 'de_DE',
    title: 'Liberec (Reichenberg) – Stadt am Jeschken mit prächtigem Rathaus | Europe Explorer',
    description: 'Entdecken Sie Liberec am Fuß des Jeschken: das Neorenaissance-Rathaus, die Textilgeschichte, die Wallenstein-Häuser und das berühmte Berghotel auf dem Jeschken.',
    kicker: 'Eine Stadt im Schatten des Jeschken und seiner kühnen Silhouette',
    lead: 'Liberec liegt in einem Talkessel zwischen Iser- und Lausitzer Gebirge. Über den Dächern erhebt sich der Jeschken, während das monumentale Neorenaissance-Rathaus im historischen Zentrum an den einstigen Wohlstand der Stadt erinnert.',
    support: 'Kartierte Sehenswürdigkeiten aus Liberec und Umgebung bereiten wir für Sie vor.',
    cta: 'Auf der Karte erkunden',
    storyTitle: 'Von der Tuchmacherstadt zum Zentrum Nordböhmens',
    story: 'Die erste schriftliche Erwähnung von Liberec stammt aus dem Jahr 1352; das genaue Gründungsdatum ist jedoch unbekannt. Einen deutlichen Aufschwung erlebte der Ort unter der Familie von Redern, die im 16. Jahrhundert das Handwerk förderte und bedeutende Steinbauten errichten ließ. 1577 erhob Kaiser Rudolf II. Liberec zur Stadt. Im 19. Jahrhundert entwickelte sich das Tuchmachergewerbe zu einer großen Textilindustrie. Die Unternehmerfamilie Liebieg machte Reichenberg zu einem der wichtigsten Industriestandorte der Habsburgermonarchie. Davon zeugen bis heute ehemalige Fabrikanlagen, das Liebieg-Städtchen und die repräsentative Architektur der Innenstadt. Das Neue Rathaus, 1893 nach Plänen des Wiener Architekten Franz Neumann vollendet, erinnert mit seinem schlanken Turm und der reichen Neorenaissance-Fassade eher an eine Kathedrale als an ein Verwaltungsgebäude. Nur wenige Straßen weiter stehen die Wallenstein-Häuser, eine seltene Gruppe von Fachwerkhäusern aus dem 17. Jahrhundert. Über der Stadt erhebt sich schließlich der Jeschken: Das von Karel Hubáček entworfene Berghotel mit Fernsehsender wurde 1973 fertiggestellt und vereint technische Infrastruktur und Berghotel in einer unverwechselbaren Silhouette. Liberec verbindet so die Spuren einer mittelalterlichen Siedlung mit industriellem Aufschwung und moderner Architektur.',
    factLabel: 'Schon gewusst?',
    fact: 'Das Rathaus von Liberec wurde 1893 nach einem Entwurf des Wiener Architekten Franz Neumann fertiggestellt. 2023 wurde es zum nationalen Kulturdenkmal erklärt.',
    imageAlt: 'Neorenaissance-Rathaus am Dr.-E.-Beneš-Platz in Liberec',
    back: 'Zurück nach Tschechien'
  },
  en: {
    locale: 'en_US',
    title: 'Liberec – the city beneath Ještěd and its striking Neo-Renaissance Town Hall | Europe Explorer',
    description: 'Discover Liberec beneath Ještěd Mountain: its Neo-Renaissance Town Hall, textile-industry heritage, Wallenstein Houses and the landmark mountain hotel and transmitter.',
    kicker: 'A city watched over by Ještěd and its daring silhouette',
    lead: 'Liberec sits in a valley between the Jizera and Lusatian Mountains. Ještěd rises above its rooftops, while the monumental Neo-Renaissance Town Hall recalls the city’s former prosperity in the historic centre.',
    support: 'We are preparing map discoveries from Liberec and the surrounding area.',
    cta: 'Explore on the map',
    storyTitle: 'From a cloth-making town to the centre of northern Bohemia',
    story: 'Liberec first appears in written records in 1352, although the exact date of its foundation is unknown. Its development accelerated under the Redern family, who supported crafts and built some of the town’s first major stone buildings in the 16th century. In 1577, Emperor Rudolf II granted Liberec town status. During the 19th century, cloth-making grew into a major textile industry, and the Liebieg family helped turn the city into one of the leading industrial centres of the Habsburg monarchy. Former factory sites, Liebieg Town and the grand architecture of the centre still recall that era. The New Town Hall, completed in 1893 to a design by Viennese architect Franz Neumann, has a slender tower and ornate Neo-Renaissance façade that make it resemble a cathedral more than a civic building. A few streets away stand the Wallenstein Houses, a rare group of half-timbered buildings from the 17th century. Above the city rises Ještěd: designed by Karel Hubáček and completed in 1973, its mountain hotel and television transmitter combine two functions in one unmistakable silhouette. Liberec brings together the traces of a medieval settlement, an age of industrial expansion and the boldness of modern architecture.',
    factLabel: 'Did you know?',
    fact: 'Liberec Town Hall was completed in 1893 to a design by Viennese architect Franz Neumann. It was declared a national cultural monument in 2023.',
    imageAlt: 'Neo-Renaissance Liberec Town Hall on Dr. E. Beneš Square',
    back: 'Back to Czechia'
  },
  es: {
    locale: 'es_ES',
    title: 'Liberec – la ciudad bajo Ještěd y su monumental ayuntamiento | Europe Explorer',
    description: 'Descubre Liberec, a los pies de Ještěd: su ayuntamiento neorrenacentista, el pasado textil, las casas de Wallenstein y el singular hotel y transmisor de montaña.',
    kicker: 'Una ciudad bajo la silueta inconfundible de Ještěd',
    lead: 'Liberec se encuentra en un valle entre los montes Jizerské y Lužické. Ještěd se eleva sobre sus tejados, mientras que el monumental ayuntamiento neorrenacentista recuerda la antigua prosperidad de la ciudad.',
    support: 'Estamos preparando los puntos de interés de Liberec y sus alrededores para el mapa.',
    cta: 'Explorar en el mapa',
    storyTitle: 'De ciudad de paños a centro de Bohemia del Norte',
    story: 'Liberec aparece por primera vez en documentos escritos en 1352, aunque no se conoce la fecha exacta de su fundación. Su desarrollo se aceleró bajo la familia Redern, que en el siglo XVI impulsó los oficios y promovió la construcción de importantes edificios de piedra. En 1577, el emperador Rodolfo II le concedió el rango de ciudad. Durante el siglo XIX, la fabricación de paños se transformó en una gran industria textil, y la familia empresarial Liebieg contribuyó a convertir Liberec en uno de los principales centros industriales de la monarquía de los Habsburgo. Las antiguas fábricas, el barrio de Liebieg y la arquitectura representativa del centro aún recuerdan aquella época. El nuevo ayuntamiento, terminado en 1893 según el proyecto del arquitecto vienés Franz Neumann, tiene una torre esbelta y una rica fachada neorrenacentista que recuerdan más a una catedral que a un edificio administrativo. A pocas calles se encuentran las casas de Wallenstein, un conjunto poco común de edificios con entramado de madera del siglo XVII. Por encima de la ciudad se alza Ještěd: el hotel de montaña y transmisor de televisión diseñado por Karel Hubáček y terminado en 1973 reúne dos funciones en una silueta inconfundible. Liberec combina así las huellas de un asentamiento medieval, el auge industrial y la audacia de la arquitectura moderna.',
    factLabel: '¿Sabías que…?',
    fact: 'El ayuntamiento de Liberec se terminó en 1893 según el proyecto del arquitecto vienés Franz Neumann. En 2023 fue declarado monumento cultural nacional.',
    imageAlt: 'Ayuntamiento neorrenacentista de Liberec en la plaza Dr. E. Beneš',
    back: 'Volver a Chequia'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Liberec – la ville au pied du Ještěd et son hôtel de ville néo-Renaissance | Europe Explorer',
    description: 'Découvrez Liberec au pied du Ještěd : son hôtel de ville néo-Renaissance, son passé textile, les maisons Wallenstein et le célèbre hôtel-émetteur de montagne.',
    kicker: 'Une ville veillée par la silhouette audacieuse du Ještěd',
    lead: 'Liberec s’étend dans une vallée entre les monts Jizera et les monts de Lusace. Le Ještěd domine ses toits, tandis que le monumental hôtel de ville néo-Renaissance rappelle la prospérité passée du centre historique.',
    support: 'Nous préparons les lieux à découvrir à Liberec et dans ses environs pour la carte.',
    cta: 'Explorer sur la carte',
    storyTitle: 'De la ville des drapiers au centre de la Bohême du Nord',
    story: 'Liberec apparaît dans les sources écrites en 1352, même si la date exacte de sa fondation reste inconnue. La ville se développa surtout sous la famille Redern, qui encouragea les métiers artisanaux et fit construire plusieurs édifices de pierre importants au XVIe siècle. En 1577, l’empereur Rodolphe II lui accorda le statut de ville. Au XIXe siècle, le drapier se transforma en une grande industrie textile, et la famille Liebieg contribua à faire de Liberec l’un des principaux centres industriels de la monarchie des Habsbourg. Les anciennes usines, le quartier Liebieg et l’architecture prestigieuse du centre témoignent encore de cette époque. Le nouvel hôtel de ville, achevé en 1893 d’après les plans de l’architecte viennois Franz Neumann, possède une tour élancée et une façade néo-Renaissance si riche qu’il évoque davantage une cathédrale qu’un bâtiment administratif. À quelques rues de là se trouvent les maisons Wallenstein, un ensemble rare de maisons à colombages du XVIIe siècle. Au-dessus de la ville se dresse le Ještěd : conçu par Karel Hubáček et achevé en 1973, son hôtel de montagne et émetteur de télévision réunissent deux fonctions dans une silhouette immédiatement reconnaissable. Liberec associe ainsi les traces d’un bourg médiéval, l’essor industriel et l’audace de l’architecture moderne.',
    factLabel: 'Le saviez-vous ?',
    fact: 'L’hôtel de ville de Liberec fut achevé en 1893 d’après les plans de l’architecte viennois Franz Neumann. Il a été classé monument culturel national en 2023.',
    imageAlt: 'Hôtel de ville néo-Renaissance de Liberec sur la place Dr. E. Beneš',
    back: 'Retour en Tchéquie'
  },
  it: {
    locale: 'it_IT',
    title: 'Liberec – la città ai piedi dello Ještěd e il suo municipio neorinascimentale | Europe Explorer',
    description: 'Scopri Liberec ai piedi dello Ještěd: il municipio neorinascimentale, il passato tessile, le case di Wallenstein e il celebre hotel e trasmettitore in montagna.',
    kicker: 'Una città dominata dalla silhouette audace dello Ještěd',
    lead: 'Liberec sorge in una conca tra i monti Jizera e Lužické. Lo Ještěd si innalza sopra i tetti, mentre il monumentale municipio neorinascimentale ricorda la passata prosperità del centro storico.',
    support: 'Stiamo preparando i luoghi da scoprire a Liberec e nei dintorni per la mappa.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Da città dei tessitori a centro della Boemia settentrionale',
    story: 'Liberec compare per la prima volta nelle fonti scritte nel 1352, ma non si conosce la data esatta della sua fondazione. Il suo sviluppo accelerò sotto la famiglia Redern, che nel XVI secolo sostenne le attività artigianali e promosse la costruzione dei primi importanti edifici in pietra. Nel 1577 l’imperatore Rodolfo II elevò Liberec al rango di città. Nel XIX secolo la produzione di panni si trasformò in una grande industria tessile e la famiglia imprenditoriale Liebieg contribuì a fare della città uno dei principali centri industriali della monarchia asburgica. Le ex fabbriche, il quartiere Liebieg e l’architettura monumentale del centro ricordano ancora quell’epoca. Il nuovo municipio, completato nel 1893 su progetto dell’architetto viennese Franz Neumann, con la sua torre slanciata e la ricca facciata neorinascimentale ricorda più una cattedrale che un edificio amministrativo. A poche strade di distanza si trovano le case di Wallenstein, un raro complesso di edifici a graticcio del XVII secolo. Sopra la città si innalza lo Ještěd: progettato da Karel Hubáček e completato nel 1973, il suo hotel di montagna e trasmettitore televisivo uniscono due funzioni in una silhouette inconfondibile. Liberec riunisce così le tracce di un insediamento medievale, l’espansione industriale e il coraggio dell’architettura moderna.',
    factLabel: 'Lo sapevi?',
    fact: 'Il municipio di Liberec fu completato nel 1893 su progetto dell’architetto viennese Franz Neumann. Nel 2023 è stato dichiarato monumento culturale nazionale.',
    imageAlt: 'Municipio neorinascimentale di Liberec in piazza Dr. E. Beneš',
    back: 'Torna in Cechia'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Liberec – de stad onder Ještěd en het monumentale neorenaissance-stadhuis | Europe Explorer',
    description: 'Ontdek Liberec aan de voet van Ještěd: het neorenaissance-stadhuis, het textielverleden, de Wallenstein-huizen en het beroemde berg hotel en zendstation.',
    kicker: 'Een stad onder de markante skyline van Ještěd',
    lead: 'Liberec ligt in een vallei tussen het IJzergebergte en het Lausitzer Gebergte. Ještěd torent boven de daken uit, terwijl het monumentale neorenaissance-stadhuis herinnert aan de vroegere welvaart van het historische centrum.',
    support: 'We bereiden kaartlocaties van Liberec en omgeving voor.',
    cta: 'Verken op de kaart',
    storyTitle: 'Van lakenstad tot centrum van Noord-Bohemen',
    story: 'Liberec wordt voor het eerst schriftelijk vermeld in 1352, al is de precieze stichtingsdatum onbekend. De stad ontwikkelde zich vooral onder de familie Redern, die in de zestiende eeuw ambachten stimuleerde en belangrijke stenen gebouwen liet oprichten. In 1577 verleende keizer Rudolf II Liberec stadsrechten. In de negentiende eeuw groeide de lakenindustrie uit tot een grote textielsector en hielp de ondernemersfamilie Liebieg de stad uit te bouwen tot een van de belangrijkste industriële centra van de Habsburgse monarchie. Voormalige fabrieken, Liebiegstad en de monumentale architectuur in het centrum herinneren nog aan die periode. Het nieuwe stadhuis, voltooid in 1893 naar een ontwerp van de Weense architect Franz Neumann, heeft een slanke toren en een rijk versierde neorenaissancegevel die eerder aan een kathedraal dan aan een bestuursgebouw doet denken. Een paar straten verder staan de Wallenstein-huizen, een zeldzame groep vakwerkhuizen uit de zeventiende eeuw. Boven de stad rijst Ještěd op: het berg hotel en de televisiezender, ontworpen door Karel Hubáček en voltooid in 1973, verenigen twee functies in één herkenbare vorm. Liberec brengt zo sporen van een middeleeuwse nederzetting, industriële bloei en gedurfde moderne architectuur samen.',
    factLabel: 'Wist je dat?',
    fact: 'Het stadhuis van Liberec werd in 1893 voltooid naar een ontwerp van de Weense architect Franz Neumann. In 2023 werd het uitgeroepen tot nationaal cultureel monument.',
    imageAlt: 'Neorenaissance-stadhuis van Liberec aan het Dr. E. Benešplein',
    back: 'Terug naar Tsjechië'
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

  const t = LANGS[lang]
  const region = regionRegistry.regions.find(item => item.id === 'cz-north-bohemia')
  const regionIsLinkable = Boolean(region && region.record_status === 'active' && region.publication_status === 'source_implemented' && region.route)
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = [
    { name: COUNTRY[lang], url: SITE + '/' + lang + '/places/czechia' },
    ...(regionIsLinkable ? [{ name: REGION[lang], url: SITE + '/' + lang + region.route }] : []),
    { name: 'Liberec', url: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Liberec', alternateName: ['Reichenberg', 'Liberec'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Liberec Region' }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: REPRESENTATIVE.lat, longitude: REPRESENTATIVE.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumb.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, item: item.url })) }
  ]
  const breadcrumbHtml = '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span>' +
    (regionIsLinkable ? '<a href="/' + lang + region.route + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span>' : '') +
    '<span aria-current="page">Liberec</span>'

  const html = '<!doctype html>\n' +
    '<html lang="' + lang + '">\n<head>\n' +
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n' +
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">\n' +
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates + '\n' +
    '<meta name="robots" content="index,follow,max-image-preview:large">\n' +
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '">\n' +
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">\n' +
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>\n' +
    '<style>\n' +
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);\n' +
    ':root{font-family:"DM Sans",sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}\n' +
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px "DM Mono",monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n' +
    '.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}\n' +
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n' +
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n' +
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px "DM Mono",monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n' +
    '</style>\n</head>\n<body><div class="shell">\n' +
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>\n' +
    '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb">' + breadcrumbHtml + '</nav><div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>Liberec</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>\n' +
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="960" height="1280" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>\n' +
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section></main>\n' +
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>\n' +
    '</div></body></html>'

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
