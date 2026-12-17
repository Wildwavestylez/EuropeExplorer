const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/burg-hochosterwitz'
const DESTINATION_ID = 'at-burg-hochosterwitz'
const CENTER = { lat: '46.756249', lon: '14.452337', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Rakousko', de: 'Österreich', en: 'Austria', es: 'Austria',
  fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk'
}
const REGION = {
  route: '/places/austria/kaernten',
  cs: 'Korutany', de: 'Kärnten', en: 'Carinthia', es: 'Carintia',
  fr: 'Carinthie', it: 'Carinzia', nl: 'Karinthië'
}
const PARENT = { route: '/places/austria/sankt-veit-an-der-glan', name: 'Sankt Veit an der Glan' }
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Burg_Hochosterwitz_Nordseite_01.jpg/960px-Burg_Hochosterwitz_Nordseite_01.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Burg_Hochosterwitz_Nordseite_01.jpg',
  author: 'Uoaei1',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 960,
  height: 640
}
const T = {
  cs: {
    locale: 'cs_AT', name: 'Hrad Hochosterwitz',
    title: 'Hrad Hochosterwitz – pevnost se čtrnácti branami v Korutanech | Europe Explorer',
    description: 'Objevte hrad Hochosterwitz na skalním vrchu v Korutanech: čtrnáct opevněných bran, renesanční dědictví Khevenhüllerů a výhledy do krajiny.',
    kicker: 'Korutanská pevnost na strmém skalním vrchu',
    lead: 'Nad krajinou Krappfeldu se zvedá jedna z nejvýraznějších rakouských pevností. K hradu vede cesta skrze čtrnáct opevněných bran a za hradbami čeká renesanční dědictví rodu Khevenhüllerů.',
    support: 'Najděte hrad na jeho skutečném místě na mapě Europe Exploreru a prozkoumejte také Korutany.',
    cta: 'Prozkoumat hrad na mapě',
    storyTitle: 'Pevnost, která se otevírá branou za branou',
    story: 'Hochosterwitz je písemně doložen roku 860; podoba hradu se v pramenech objevuje později. Na skalním vrchu z vápence a dolomitu nad Krappfeldem vznikla pevnost, která chránila cestu a poskytovala útočiště. Roku 1541 získal hradní léno Christoph Khevenhüller. Jeho příbuzný Georg hrad roku 1571 koupil a nechal přestavět; hlavní práce skončily roku 1586. Přístupová cesta vede v několika obloucích skrze čtrnáct opevněných bran, které tvořily promyšlený obranný systém. Za hradbami se zachovala nádvoří, kostel a kaple, zbrojnice i renesanční obrazová sbírka. Hrad zůstal po generace spojen s rodem Khevenhüllerů. Jeho silueta nad krajinou patří k nejznámějším symbolům Korutan. Z hradních ochozů se otevírá široký pohled na okolní korutanskou krajinu.',
    factLabel: 'Věděli jste?', fact: 'Přístupová cesta vede skrze čtrnáct opevněných bran, které postupně chrání cestu vzhůru k hradu.',
    imageAlt: 'Severní pohled na hrad Hochosterwitz na strmém skalním vrchu v Korutanech.',
    visitTitle: 'Naplánujte si návštěvu',
    visitText: 'Na hrad lze vystoupat historickou cestou přes čtrnáct bran nebo využít pozemní lanovou dráhu Fürst-Max-Bahn. Areál zahrnuje muzeum, zbrojnici a hradní prostory. Před cestou si na oficiálním webu ověřte aktuální otevírací dobu, přístup a dostupnost jednotlivých částí.',
    officialLabel: 'Oficiální informace pro návštěvníky',
    historyLabel: 'Historie hradu',
    back: 'Zpět na průvodce Sankt Veit'
  },
  de: {
    locale: 'de_AT', name: 'Burg Hochosterwitz',
    title: 'Burg Hochosterwitz – die Festung mit 14 Toren in Kärnten | Europe Explorer',
    description: 'Entdecken Sie Burg Hochosterwitz auf ihrem Felsen in Kärnten: vierzehn Wehrtore, das Renaissance-Erbe der Khevenhüller und weite Ausblicke.',
    kicker: 'Kärntner Festung auf einem steilen Felsen',
    lead: 'Über dem Krappfeld erhebt sich eine der markantesten Burgen Österreichs. Der Weg hinauf führt durch vierzehn befestigte Tore; hinter den Mauern lebt das Renaissance-Erbe der Familie Khevenhüller weiter.',
    support: 'Finden Sie die Burg an ihrem tatsächlichen Standort auf der Europe-Explorer-Karte und entdecken Sie Kärnten.',
    cta: 'Burg auf der Karte entdecken',
    storyTitle: 'Eine Festung hinter vierzehn Toren',
    story: 'Hochosterwitz ist 860 erstmals urkundlich belegt; die Burg selbst wird in späteren Quellen deutlicher sichtbar. Auf einem steilen Felsen aus Kalk- und Dolomitgestein über dem Krappfeld entstand eine Festung, die Schutz bot und eine wichtige Route beherrschte. 1541 erhielt Christoph Khevenhüller das Pfandrecht. Sein Verwandter Georg kaufte die Burg 1571 und ließ sie ausbauen; die Hauptarbeiten endeten 1586. Der Weg hinauf führt in mehreren Kehren durch vierzehn befestigte Tore, die ein ausgeklügeltes Verteidigungssystem bildeten. Hinter den Mauern liegen Höfe, Burgkirche und Kapelle, Zeughaus und eine Renaissance-Bildersammlung. Die Burg blieb über Generationen mit der Familie Khevenhüller verbunden. Ihre weithin sichtbare Silhouette zählt zu den bekanntesten Wahrzeichen Kärntens.',
    factLabel: 'Schon gewusst?', fact: 'Der historische Burgweg führt durch vierzehn befestigte Tore bis hinauf zur Hochburg.',
    imageAlt: 'Nordansicht der Burg Hochosterwitz auf einem steilen Felsen in Kärnten.',
    visitTitle: 'Ihren Besuch planen',
    visitText: 'Zur Burg gelangen Sie zu Fuß über den historischen Weg mit seinen vierzehn Toren oder mit der Fürst-Max-Bahn. Zum Areal gehören ein Museum, das Zeughaus und historische Innenräume. Bitte prüfen Sie Öffnungszeiten, Zugänglichkeit und das aktuelle Besucherangebot vor der Anreise auf der offiziellen Website.',
    officialLabel: 'Offizielle Besucherinformationen',
    historyLabel: 'Geschichte der Burg',
    back: 'Zurück zum Reiseführer Sankt Veit'
  },
  en: {
    locale: 'en_AT', name: 'Hochosterwitz Castle',
    title: 'Hochosterwitz Castle – Carinthia’s fortress of fourteen gates | Europe Explorer',
    description: 'Explore Hochosterwitz Castle on its rocky hill in Carinthia: fourteen fortified gates, the Khevenhüller Renaissance legacy and sweeping views.',
    kicker: 'A Carinthian fortress rising from a rocky peak',
    lead: 'One of Austria’s most striking fortresses crowns the landscape above the Krappfeld plain. Its approach passes through fourteen fortified gates, while the castle preserves the Renaissance legacy of the Khevenhüller family.',
    support: 'Find the castle at its precise location on the Europe Explorer map and discover more of Carinthia.',
    cta: 'Explore the castle on the map',
    storyTitle: 'A fortress approached gate by gate',
    story: 'Hochosterwitz is first documented in 860, although the castle itself appears more clearly in later sources. A fortress rose on a steep limestone and dolomite crag above the Krappfeld plain, protecting a route and offering refuge in times of danger. In 1541 Christoph Khevenhüller received the castle as a fief. His relative Georg purchased it in 1571 and rebuilt the complex; the main works were completed by 1586. The approach winds uphill through fourteen fortified gates, forming a carefully planned defensive sequence. Inside the walls are courtyards, a castle church and chapel, an armoury and a collection of Renaissance paintings. The castle has remained associated with the Khevenhüller family for generations. Its dramatic silhouette has become one of Carinthia’s best-known landmarks.',
    factLabel: 'Did you know?', fact: 'The historic route to the castle passes through fourteen fortified gates before reaching the upper fortress.',
    imageAlt: 'North view of Hochosterwitz Castle crowning a steep rocky hill in Carinthia.',
    visitTitle: 'Plan your visit',
    visitText: 'You can reach the castle on foot by following the historic route through its fourteen gates, or take the Fürst-Max-Bahn funicular. The complex includes a museum, an armoury and historic interiors. Check the official website for current opening times, access arrangements and visitor information before travelling.',
    officialLabel: 'Official visitor information',
    historyLabel: 'Castle history',
    back: 'Back to the Sankt Veit guide'
  },
  es: {
    locale: 'es_AT', name: 'Castillo de Hochosterwitz',
    title: 'Castillo de Hochosterwitz – fortaleza de catorce puertas en Carintia | Europe Explorer',
    description: 'Descubre el castillo de Hochosterwitz sobre su peñasco en Carintia: catorce puertas fortificadas, legado renacentista y vistas panorámicas.',
    kicker: 'Una fortaleza carintia sobre un peñasco',
    lead: 'Una de las fortalezas más llamativas de Austria domina la llanura de Krappfeld. El camino de acceso atraviesa catorce puertas fortificadas y el recinto conserva el legado renacentista de la familia Khevenhüller.',
    support: 'Localiza el castillo en su emplazamiento exacto con el mapa de Europe Explorer y descubre también Carintia.',
    cta: 'Explorar el castillo en el mapa',
    storyTitle: 'Una fortaleza que se descubre puerta a puerta',
    story: 'Hochosterwitz aparece por primera vez en un documento del año 860, aunque el castillo se conoce mejor por fuentes posteriores. La fortaleza se alza sobre un peñasco de caliza y dolomía que domina la llanura de Krappfeld y protegía una ruta. En 1541 Christoph Khevenhüller recibió los derechos señoriales. Su pariente Georg compró el castillo en 1571 y lo reconstruyó; las obras principales concluyeron en 1586. El camino de acceso asciende en varias curvas y atraviesa catorce puertas fortificadas, que formaban una defensa escalonada. Tras las murallas se conservan patios, iglesia y capilla del castillo, una armería y una colección de pintura renacentista. La fortaleza siguió vinculada a la familia Khevenhüller. Su silueta se convirtió en uno de los símbolos más reconocibles de Carintia.',
    factLabel: '¿Sabías que…?', fact: 'El camino histórico de subida atraviesa catorce puertas fortificadas antes de llegar al recinto superior.',
    imageAlt: 'Vista norte del castillo de Hochosterwitz sobre un escarpado peñasco de Carintia.',
    visitTitle: 'Prepara tu visita',
    visitText: 'Se puede subir al castillo a pie por el camino histórico de las catorce puertas o utilizar el funicular Fürst-Max-Bahn. El recinto cuenta con museo, armería y espacios históricos. Antes de viajar, consulta en la web oficial los horarios, los accesos y las condiciones actuales de visita.',
    officialLabel: 'Información oficial para visitantes',
    historyLabel: 'Historia del castillo',
    back: 'Volver a la guía de Sankt Veit'
  },
  fr: {
    locale: 'fr_AT', name: 'Château de Hochosterwitz',
    title: 'Château de Hochosterwitz – forteresse aux quatorze portes en Carinthie | Europe Explorer',
    description: 'Découvrez le château de Hochosterwitz sur son éperon rocheux en Carinthie : quatorze portes fortifiées, héritage Renaissance et panoramas.',
    kicker: 'Une forteresse de Carinthie dressée sur son rocher',
    lead: 'L’une des forteresses les plus remarquables d’Autriche domine la plaine du Krappfeld. Le chemin d’accès franchit quatorze portes fortifiées et le château conserve l’héritage Renaissance de la famille Khevenhüller.',
    support: 'Repérez le château à son emplacement exact sur la carte Europe Explorer et découvrez la Carinthie.',
    cta: 'Explorer le château sur la carte',
    storyTitle: 'Une forteresse qui se découvre porte après porte',
    story: 'Hochosterwitz est mentionné pour la première fois dans un document de 860, même si le château apparaît plus clairement dans des sources ultérieures. Une forteresse s’élève sur un escarpement rocheux au-dessus du Krappfeld ; elle protégeait une route et offrait un refuge. En 1541, Christoph Khevenhüller obtint les droits seigneuriaux. Son parent Georg acheta le château en 1571 et le fit reconstruire ; les principaux travaux s’achevèrent en 1586. Le chemin d’accès monte en lacets à travers quatorze portes fortifiées, formant un système défensif. Derrière les remparts se trouvent des cours, l’église et la chapelle du château, une armurerie et des peintures de la Renaissance. Le château resta lié à la famille Khevenhüller longtemps. Sa silhouette est devenue l’un des emblèmes de la Carinthie.',
    factLabel: 'Le saviez-vous ?', fact: 'Le chemin historique qui mène au château traverse quatorze portes fortifiées.',
    imageAlt: 'Vue du nord du château de Hochosterwitz dressé sur un éperon rocheux en Carinthie.',
    visitTitle: 'Préparer votre visite',
    visitText: 'Vous pouvez monter au château à pied par le chemin historique et ses quatorze portes, ou emprunter le funiculaire Fürst-Max-Bahn. Le site comprend un musée, une armurerie et des espaces historiques. Consultez le site officiel avant votre déplacement pour vérifier les horaires, les accès et les conditions de visite.',
    officialLabel: 'Informations officielles pour les visiteurs',
    historyLabel: 'Histoire du château',
    back: 'Retour au guide de Sankt Veit'
  },
  it: {
    locale: 'it_AT', name: 'Castello di Hochosterwitz',
    title: 'Castello di Hochosterwitz – fortezza delle quattordici porte in Carinzia | Europe Explorer',
    description: 'Scopri il castello di Hochosterwitz sul suo sperone roccioso in Carinzia: quattordici porte fortificate, eredità rinascimentale e panorami.',
    kicker: 'Una fortezza carinziana su uno sperone roccioso',
    lead: 'Una delle fortezze più spettacolari dell’Austria domina la pianura del Krappfeld. La salita attraversa quattordici porte fortificate e il castello conserva l’eredità rinascimentale della famiglia Khevenhüller.',
    support: 'Trova il castello nella sua posizione esatta sulla mappa di Europe Explorer e scopri la Carinzia.',
    cta: 'Esplora il castello sulla mappa',
    storyTitle: 'Una fortezza da scoprire porta dopo porta',
    story: 'Hochosterwitz è menzionato per la prima volta in un documento dell’860, ma il castello emerge più chiaramente in fonti successive. La fortezza sorge su uno sperone di calcare e dolomia sopra il Krappfeld e proteggeva una via importante. Nel 1541 Christoph Khevenhüller ottenne i diritti feudali. Il suo parente Georg acquistò il castello nel 1571 e lo fece ricostruire; i lavori principali terminarono nel 1586. La strada d’accesso sale con numerosi tornanti e attraversa quattordici porte fortificate, parte di un sistema difensivo. All’interno delle mura si trovano cortili, la chiesa e la cappella del castello, un’armeria e dipinti rinascimentali. La fortezza restò legata alla famiglia Khevenhüller. La sua sagoma è diventata uno dei simboli più riconoscibili della Carinzia.',
    factLabel: 'Lo sapevi?', fact: 'La strada storica per raggiungere il castello attraversa quattordici porte fortificate.',
    imageAlt: 'Vista settentrionale del castello di Hochosterwitz sulla sua rupe in Carinzia.',
    visitTitle: 'Organizza la visita',
    visitText: 'È possibile salire a piedi lungo il percorso storico attraverso le quattordici porte oppure utilizzare la funicolare Fürst-Max-Bahn. Il complesso comprende un museo, un’armeria e ambienti storici. Prima della partenza consulta il sito ufficiale per verificare orari, accessibilità e condizioni di visita.',
    officialLabel: 'Informazioni ufficiali per i visitatori',
    historyLabel: 'Storia del castello',
    back: 'Torna alla guida di Sankt Veit'
  },
  nl: {
    locale: 'nl_AT', name: 'Kasteel Hochosterwitz',
    title: 'Kasteel Hochosterwitz – vesting met veertien poorten in Karinthië | Europe Explorer',
    description: 'Ontdek kasteel Hochosterwitz op zijn rots boven het Krappfeld: veertien versterkte poorten, renaissance-erfgoed en weidse uitzichten.',
    kicker: 'Een Karinthische vesting op een steile rots',
    lead: 'Een van de opvallendste vestingen van Oostenrijk torent boven het Krappfeld uit. De toegangsweg voert door veertien versterkte poorten en binnen de muren leeft het renaissance-erfgoed van de familie Khevenhüller voort.',
    support: 'Vind het kasteel op de exacte locatie op de Europe Explorer-kaart en ontdek ook Karinthië.',
    cta: 'Ontdek het kasteel op de kaart',
    storyTitle: 'Een vesting die poort voor poort wordt ontdekt',
    story: 'Hochosterwitz wordt voor het eerst genoemd in een oorkonde uit 860, het kasteel is beter bekend uit latere bronnen. Op een steile rots van kalksteen en dolomiet boven het Krappfeld verrees een vesting die een route beschermde en als toevlucht diende. In 1541 kreeg Christoph Khevenhüller het leenrecht. Zijn verwant Georg kocht het kasteel in 1571 en liet het verbouwen; de belangrijkste werkzaamheden waren in 1586 voltooid. De toegangsweg slingert omhoog en voert door veertien versterkte poorten, samen een doordachte verdedigingslinie. Binnen de muren liggen binnenplaatsen, de burchtkerk en een kapel, een wapenkamer en renaissanceschilderijen. Het kasteel bleef verbonden met de familie Khevenhüller. De markante burcht groeide uit tot een van de bekendste herkenningspunten van Karinthië.',
    factLabel: 'Wist je dat?', fact: 'De historische toegangsroute loopt door veertien versterkte poorten omhoog naar het kasteel.',
    imageAlt: 'Noordelijk aanzicht van kasteel Hochosterwitz op een steile rots in Karinthië.',
    visitTitle: 'Plan je bezoek',
    visitText: 'Je kunt het kasteel te voet bereiken via de historische route met veertien poorten of met de Fürst-Max-Bahn. Het complex omvat een museum, een wapenkamer en historische vertrekken. Controleer vóór vertrek de officiële website voor actuele openingstijden, toegang en bezoekersinformatie.',
    officialLabel: 'Officiële bezoekersinformatie',
    historyLabel: 'Geschiedenis van het kasteel',
    back: 'Terug naar de gids van Sankt Veit'
  }
}
function esc(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}
function breadcrumbHtml(lang) {
  return '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/austria">' + esc(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION.route + '">' + esc(REGION[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + PARENT.route + '">' + esc(PARENT.name) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + esc(T[lang].name) + '</span></nav>'
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = T[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/austria' },
    { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + REGION.route },
    { '@type': 'ListItem', position: 3, name: PARENT.name, item: SITE + '/' + lang + PARENT.route },
    { '@type': 'ListItem', position: 4, name: t.name, item: canonical }
  ]
  const jsonLd = [
    {
      '@context': 'https://schema.org', '@type': 'TouristAttraction', name: t.name,
      alternateName: ['Burg Hochosterwitz', 'Hochosterwitz Castle', 'Hochosterwitz'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Sankt Georgen am Längsee, Carinthia, Austria' },
      address: { '@type': 'PostalAddress', streetAddress: 'Hochosterwitz 1', addressLocality: 'Sankt Georgen am Längsee', addressRegion: 'Carinthia', addressCountry: 'AT' },
      geo: { '@type': 'GeoCoordinates', latitude: 46.756249, longitude: 14.452337 },
      description: t.description, url: canonical, image: PHOTO.src,
      sameAs: ['https://www.burg-hochosterwitz.com/en/', 'https://www.bda.gv.at/dam/jcr:cd27b166-4f7b-45d9-8389-9aa61eaee1d1/Osterwitz_Burg_Hochosterwitz_Denkmalanlage.pdf']
    },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + esc(t.title) + '</title><meta name="description" content="' + esc(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + esc(t.title) + '"><meta property="og:description" content="' + esc(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + esc(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '"><meta property="og:image:type" content="image/jpeg">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + esc(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:0 auto}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:28px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.visit{padding:36px clamp(24px,8vw,130px) 54px;background:#142437;border-top:1px solid #293b4c}.visit-inner{max-width:1180px;margin:0 auto}.visit h2{font:650 clamp(23px,3vw,32px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 12px}.visit p{max-width:850px;color:#b9c6cf;line-height:1.8}.visit-links{display:flex;flex-wrap:wrap;gap:12px;margin-top:20px}.visit-links a{display:inline-flex;align-items:center;min-height:48px;padding:12px 16px;border:1px solid #53697a;border-radius:4px;color:#f1c08d;text-decoration:none;font:600 13px Manrope,sans-serif}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}.visit{padding:32px 24px 42px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.visit-links{flex-direction:column}.visit-links a{justify-content:center}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>', '</head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="hero-inner">' + breadcrumbHtml(lang) + '<div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + esc(t.kicker) + '</p><h1>' + esc(t.name) + '</h1><p class="lead">' + esc(t.lead) + '</p><p class="map-support">' + esc(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + esc(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + esc(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + esc(PHOTO.author) + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + esc(t.storyTitle) + '</h2><p class="story-text">' + esc(t.story) + '</p><div class="fact"><strong>' + esc(t.factLabel) + '</strong> ' + esc(t.fact) + '</div></article></section>',
    '<section class="visit" aria-labelledby="visit-title"><div class="visit-inner"><h2 id="visit-title">' + esc(t.visitTitle) + '</h2><p>' + esc(t.visitText) + '</p><div class="visit-links"><a href="https://www.burg-hochosterwitz.com/en/" target="_blank" rel="noopener noreferrer">' + esc(t.officialLabel) + ' ↗</a><a href="https://www.burg-hochosterwitz.com/en/history/" target="_blank" rel="noopener noreferrer">' + esc(t.historyLabel) + ' ↗</a></div></div></section>',
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + PARENT.route + '">' + esc(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
