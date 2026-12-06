import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/slovakia/trencin-region'
const REGION_ID = 'sk-trencin-region'
const CENTER = { lat: 48.9, lon: 18.1, zoom: 8 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)

const LANGS = {
  cs: {
    locale: 'cs_SK', name: 'Trenčianský kraj',
    title: 'Trenčianský kraj – Trenčín, Pováží, Bílé Karpaty a Bojnice | Europe Explorer',
    description: 'Objevte Trenčianský kraj: Trenčín, hrady Beckov a Čachtice, Bojnický zámek, lázně, Bílé Karpaty a horní Nitru.',
    kicker: 'Údolí Váhu, horské hřebeny a hrady nad starými cestami',
    hook: 'Trenčianský kraj se rozkládá na severozápadě Slovenska podél Váhu, který tvoří přirozenou osu jeho krajiny. Nad údolími se zvedají Bílé Karpaty, Javorníky a Strážovské vrchy; na jihovýchodě se otevírá hornonitranská kotlina s městy Prievidza a Bojnice. Historické hrady, lázeňská místa a průmyslová města tu vyprávějí odlišné kapitoly jednoho regionu.',
    scope: 'Administrativní kraj tvoří devět okresů: Bánovce nad Bebravou, Ilava, Myjava, Nové Mesto nad Váhom, Partizánske, Považská Bystrica, Prievidza, Púchov a Trenčín. Na západě sousedí s Českem.',
    cta: 'Prozkoumat kraj na mapě',
    areasHeading: 'Čtyři krajiny Trenčianského kraje',
    areasIntro: 'Od údolí Váhu přes karpatské hřebeny až po horní Nitru se mění reliéf, historie i způsob, jakým lidé krajinu využívali.',
    areas: [
      ['Střední Pováží a Trenčín', 'Trenčínský hrad dominuje údolí Váhu, pod nímž leží historické město. Směrem na sever a jih navazují Nové Mesto nad Váhom, Ilava, Púchov i další sídla spojená s řekou a někdejšími obchodními cestami.'],
      ['Hrady a příběhy Pováží', 'Beckov a Čachtice patří k nejvýraznějším hradním zříceninám Slovenska. Na skalních ostrozích připomínají středověkou kontrolu cest údolím, šlechtické rody i proměny pohraničního prostoru.'],
      ['Bílé Karpaty a horské oblasti', 'Západní a severní okraj kraje tvoří Bílé Karpaty a Javorníky. Lesnaté hřebeny, louky a rozptýlené obce kontrastují s hustěji osídleným údolím Váhu a nabízejí prostor pro pěší turistiku.'],
      ['Horní Nitra a lázeňská tradice', 'Prievidza a Bojnice představují kulturní centrum horní Nitry. Bojnický zámek patří k nejznámějším památkám Slovenska; termální a minerální prameny využívají také lázně v Bojnicích, Trenčianských Teplicích a Nimnici.']
    ],
    mapHeading: 'Objevujte Trenčianský kraj v mapě',
    mapText: 'Mapa Europe Exploreru nabízí geografický přehled kraje a jeho okolí. Dostupnost jednotlivých míst se může lišit podle aktuálního mapového pokrytí.',
    placesHeading: 'Města a místa k objevování',
    placesIntro: 'Odkazy vedou pouze na samostatné průvodce, které už jsou v Europe Exploreru skutečně dokončené.',
    emptyPlaces: 'Další městské a místní průvodce pro Trenčianský kraj připravujeme. Odkazy přidáme po dokončení jednotlivých stránek.',
    back: 'Zpět na průvodce Slovenskem',
    tag: 'REGIONÁLNÍ PRŮVODCE',
    breadcrumbHome: 'Slovensko'
  },
  de: {
    locale: 'de_SK', name: 'Region Trenčín',
    title: 'Region Trenčín – Waagtal, Weiße Karpaten und Schloss Bojnice | Europe Explorer',
    description: 'Entdecken Sie die Region Trenčín mit der Burg Trenčín, Beckov und Čachtice, Schloss Bojnice, Kurorten und den Weißen Karpaten.',
    kicker: 'Das Waagtal zwischen Karpatenkämmen und historischen Burgen',
    hook: 'Die Region Trenčín liegt im Nordwesten der Slowakei und wird landschaftlich vom Fluss Waag geprägt. Über dem Tal erheben sich die Weißen Karpaten, die Javorníky und die Strážov-Berge. Im Südosten öffnet sich das obere Nitratal mit Prievidza und Bojnice. Burgen, Kurorte und Industriestädte erzählen hier sehr unterschiedliche Kapitel einer gemeinsamen Landschaft.',
    scope: 'Die Verwaltungsregion umfasst neun Bezirke: Bánovce nad Bebravou, Ilava, Myjava, Nové Mesto nad Váhom, Partizánske, Považská Bystrica, Prievidza, Púchov und Trenčín. Im Westen grenzt sie an Tschechien.',
    cta: 'Die Region auf der Karte entdecken',
    areasHeading: 'Vier Landschaften der Region Trenčín',
    areasIntro: 'Vom Waagtal über die Karpatenkämme bis zum oberen Nitra-Becken verändern sich Landschaft, Geschichte und Siedlungsbild.',
    areas: [
      ['Mittleres Waagtal und Trenčín', 'Die Burg Trenčín beherrscht das Waagtal; zu ihren Füßen liegt die historische Stadt. Nördlich und südlich schließen sich Orte wie Nové Mesto nad Váhom, Ilava und Púchov an, deren Entwicklung eng mit dem Fluss und alten Handelswegen verbunden ist.'],
      ['Burgen und Geschichten des Waagtals', 'Beckov und Čachtice zählen zu den markantesten Burgruinen der Slowakei. Auf steilen Felsen erinnern sie an die mittelalterliche Kontrolle der Talwege, an Adelsfamilien und an die wechselvolle Geschichte des Grenzraums.'],
      ['Weiße Karpaten und Berglandschaften', 'Den westlichen und nördlichen Rand der Region prägen die Weißen Karpaten und die Javorníky. Bewaldete Höhenzüge, Wiesen und verstreute Dörfer bilden einen deutlichen Kontrast zum dichter besiedelten Waagtal.'],
      ['Oberes Nitratal und Kurtradition', 'Prievidza und Bojnice bilden ein kulturelles Zentrum des oberen Nitragebiets. Schloss Bojnice gehört zu den bekanntesten Denkmälern der Slowakei; Thermal- und Mineralquellen werden auch in Bojnice, Trenčianske Teplice und Nimnica genutzt.']
    ],
    mapHeading: 'Entdecken Sie die Region Trenčín auf der Karte',
    mapText: 'Die Europe-Explorer-Karte bietet einen geografischen Überblick über die Region und ihre Umgebung. Die Verfügbarkeit einzelner Orte hängt von der aktuellen Kartenabdeckung ab.',
    placesHeading: 'Städte und Orte zum Entdecken',
    placesIntro: 'Die Links führen ausschließlich zu eigenständigen Reiseführern, die bei Europe Explorer bereits umgesetzt sind.',
    emptyPlaces: 'Weitere Stadt- und Ortsführer für die Region Trenčín sind in Vorbereitung und werden nach Fertigstellung ergänzt.',
    back: 'Zurück zum Slowakei-Reiseführer',
    tag: 'REGIONALER REISEFÜHRER',
    breadcrumbHome: 'Slowakei'
  },
  en: {
    locale: 'en_SK', name: 'Trenčín Region',
    title: 'Trenčín Region – the Váh Valley, White Carpathians and Bojnice | Europe Explorer',
    description: 'Explore Slovakia’s Trenčín Region: Trenčín Castle, Beckov and Čachtice, Bojnice Castle, spa towns and the White Carpathians.',
    kicker: 'The Váh valley between Carpathian ridges and historic castles',
    hook: 'Slovakia’s Trenčín Region stretches across the north-west of the country, with the Váh River forming its natural spine. The White Carpathians, Javorníky and Strážov Mountains rise above the valley, while the Upper Nitra Basin opens to the south-east around Prievidza and Bojnice. Castles, spa towns and industrial centres reveal distinct chapters of the region’s story.',
    scope: 'The administrative region has nine districts: Bánovce nad Bebravou, Ilava, Myjava, Nové Mesto nad Váhom, Partizánske, Považská Bystrica, Prievidza, Púchov and Trenčín. It borders Czechia to the west.',
    cta: 'Explore the region on the map',
    areasHeading: 'Four landscapes of the Trenčín Region',
    areasIntro: 'From the Váh valley across Carpathian ridges to the Upper Nitra, the terrain, history and settlement patterns continually change.',
    areas: [
      ['Middle Váh and Trenčín', 'Trenčín Castle commands the Váh valley, with the historic town below. Nové Mesto nad Váhom, Ilava and Púchov continue the chain of settlements shaped by the river and former trade routes.'],
      ['Castles and stories of the Váh', 'Beckov and Čachtice are among Slovakia’s most striking castle ruins. Their rocky outcrops recall medieval control of the valley routes, noble families and the changing history of this frontier landscape.'],
      ['White Carpathians and mountain country', 'The White Carpathians and Javorníky define much of the region’s western and northern edge. Forested ridges, meadows and scattered villages contrast with the more densely settled Váh valley and invite walking and outdoor exploration.'],
      ['Upper Nitra and spa heritage', 'Prievidza and Bojnice form a cultural centre in the Upper Nitra area. Bojnice Castle is one of Slovakia’s best-known landmarks, while thermal and mineral springs also support spas in Bojnice, Trenčianske Teplice and Nimnica.']
    ],
    mapHeading: 'Explore the Trenčín Region on the map',
    mapText: 'The Europe Explorer map provides a geographic overview of the region and its surroundings. Individual places may vary in availability according to current map coverage.',
    placesHeading: 'Towns and places to discover',
    placesIntro: 'Links are shown only for dedicated guides that have already been implemented in Europe Explorer.',
    emptyPlaces: 'More town and local guides for the Trenčín Region are being prepared and will appear here when complete.',
    back: 'Back to the Slovakia guide',
    tag: 'REGIONAL GUIDE',
    breadcrumbHome: 'Slovakia'
  },
  es: {
    locale: 'es_SK', name: 'Región de Trenčín',
    title: 'Región de Trenčín – valle del Váh, Cárpatos Blancos y Bojnice | Europe Explorer',
    description: 'Descubre la región eslovaca de Trenčín: el castillo de Trenčín, Beckov y Čachtice, Bojnice, balnearios y los Cárpatos Blancos.',
    kicker: 'El valle del Váh entre montañas carpáticas y castillos históricos',
    hook: 'La región de Trenčín se extiende por el noroeste de Eslovaquia y tiene en el río Váh su eje natural. Sobre el valle se elevan los Cárpatos Blancos, los montes Javorníky y Strážov; al sureste se abre la cuenca del alto Nitra, en torno a Prievidza y Bojnice. Castillos, balnearios y ciudades industriales muestran capítulos muy distintos de una misma región.',
    scope: 'La región administrativa comprende nueve distritos: Bánovce nad Bebravou, Ilava, Myjava, Nové Mesto nad Váhom, Partizánske, Považská Bystrica, Prievidza, Púchov y Trenčín. Al oeste limita con Chequia.',
    cta: 'Explorar la región en el mapa',
    areasHeading: 'Cuatro paisajes de la región de Trenčín',
    areasIntro: 'Desde el valle del Váh, pasando por las sierras carpáticas, hasta el alto Nitra cambian el relieve, la historia y los asentamientos.',
    areas: [
      ['Považí central y Trenčín', 'El castillo de Trenčín domina el valle del Váh y la ciudad histórica se extiende a sus pies. Nové Mesto nad Váhom, Ilava y Púchov continúan la cadena de localidades vinculadas al río y a antiguas rutas comerciales.'],
      ['Castillos e historias del Váh', 'Beckov y Čachtice figuran entre las ruinas de castillos más llamativas de Eslovaquia. Sus peñascos recuerdan el control medieval de las rutas del valle, las familias nobles y la cambiante historia de esta zona fronteriza.'],
      ['Cárpatos Blancos y paisajes de montaña', 'Los Cárpatos Blancos y los montes Javorníky marcan buena parte del oeste y norte de la región. Crestas boscosas, prados y pueblos dispersos contrastan con el valle del Váh, más densamente poblado.'],
      ['Alto Nitra y tradición termal', 'Prievidza y Bojnice forman un centro cultural del alto Nitra. El castillo de Bojnice es uno de los monumentos más conocidos de Eslovaquia; las aguas termales y minerales también se aprovechan en Bojnice, Trenčianske Teplice y Nimnica.']
    ],
    mapHeading: 'Explora la región de Trenčín en el mapa',
    mapText: 'El mapa de Europe Explorer ofrece una visión geográfica de la región y sus alrededores. La disponibilidad de cada lugar depende de la cobertura cartográfica actual.',
    placesHeading: 'Ciudades y lugares por descubrir',
    placesIntro: 'Los enlaces aparecen únicamente para guías propias que ya están implementadas en Europe Explorer.',
    emptyPlaces: 'Estamos preparando más guías de ciudades y localidades de la región de Trenčín.',
    back: 'Volver a la guía de Eslovaquia',
    tag: 'GUÍA REGIONAL',
    breadcrumbHome: 'Eslovaquia'
  },
  fr: {
    locale: 'fr_SK', name: 'Région de Trenčín',
    title: 'Région de Trenčín – vallée du Váh, Carpates blanches et Bojnice | Europe Explorer',
    description: 'Découvrez la région de Trenčín : château de Trenčín, ruines de Beckov et Čachtice, château de Bojnice, stations thermales et Carpates blanches.',
    kicker: 'La vallée du Váh entre crêtes carpatiques et châteaux historiques',
    hook: 'La région de Trenčín s’étend au nord-ouest de la Slovaquie et s’organise autour du Váh, son axe naturel. Les Carpates blanches, les Javorníky et les monts Strážov dominent la vallée ; au sud-est s’ouvre le bassin de la haute Nitra, autour de Prievidza et Bojnice. Châteaux, stations thermales et villes industrielles racontent des facettes très différentes d’un même territoire.',
    scope: 'Cette région administrative comprend neuf districts : Bánovce nad Bebravou, Ilava, Myjava, Nové Mesto nad Váhom, Partizánske, Považská Bystrica, Prievidza, Púchov et Trenčín. Elle est frontalière de la Tchéquie à l’ouest.',
    cta: 'Explorer la région sur la carte',
    areasHeading: 'Quatre paysages de la région de Trenčín',
    areasIntro: 'De la vallée du Váh aux crêtes des Carpates et au bassin de la haute Nitra, les reliefs, l’histoire et les habitats se transforment.',
    areas: [
      ['Moyenne vallée du Váh et Trenčín', 'Le château de Trenčín domine la vallée, au-dessus de la vieille ville. Nové Mesto nad Váhom, Ilava et Púchov prolongent cette succession de villes façonnées par le fleuve et les anciennes routes commerciales.'],
      ['Châteaux et récits du Váh', 'Beckov et Čachtice comptent parmi les ruines de châteaux les plus remarquables de Slovaquie. Leurs promontoires rocheux évoquent le contrôle médiéval des routes de vallée, les familles nobles et l’histoire mouvante de cette région frontalière.'],
      ['Carpates blanches et paysages de montagne', 'Les Carpates blanches et les Javorníky dessinent une grande partie des limites occidentale et septentrionale. Crêtes boisées, prairies et villages dispersés contrastent avec la vallée du Váh, plus densément peuplée.'],
      ['Haute Nitra et tradition thermale', 'Prievidza et Bojnice forment un centre culturel de la haute Nitra. Le château de Bojnice est l’un des monuments les plus connus du pays ; les sources thermales et minérales alimentent aussi les stations de Bojnice, Trenčianske Teplice et Nimnica.']
    ],
    mapHeading: 'Explorer la région de Trenčín sur la carte',
    mapText: 'La carte Europe Explorer donne une vue géographique de la région et de ses environs. La disponibilité des lieux dépend de la couverture cartographique actuelle.',
    placesHeading: 'Villes et lieux à découvrir',
    placesIntro: 'Les liens ne présentent que les guides dédiés déjà disponibles dans Europe Explorer.',
    emptyPlaces: 'D’autres guides de villes et de localités de la région de Trenčín seront ajoutés une fois terminés.',
    back: 'Retour au guide de la Slovaquie',
    tag: 'GUIDE RÉGIONAL',
    breadcrumbHome: 'Slovaquie'
  },
  it: {
    locale: 'it_SK', name: 'Regione di Trenčín',
    title: 'Regione di Trenčín – valle del Váh, Carpazi Bianchi e Bojnice | Europe Explorer',
    description: 'Scopri la regione di Trenčín: il castello di Trenčín, le rovine di Beckov e Čachtice, Bojnice, le terme e i Carpazi Bianchi.',
    kicker: 'La valle del Váh tra creste carpatiche e castelli storici',
    hook: 'La regione di Trenčín si estende nella Slovacchia nord-occidentale e ha nel fiume Váh il suo asse naturale. Sopra la valle si innalzano i Carpazi Bianchi, i monti Javorníky e Strážov; a sud-est si apre il bacino dell’alto Nitra, intorno a Prievidza e Bojnice. Castelli, località termali e città industriali raccontano capitoli diversi di uno stesso territorio.',
    scope: 'La regione amministrativa comprende nove distretti: Bánovce nad Bebravou, Ilava, Myjava, Nové Mesto nad Váhom, Partizánske, Považská Bystrica, Prievidza, Púchov e Trenčín. A ovest confina con la Repubblica Ceca.',
    cta: 'Esplora la regione sulla mappa',
    areasHeading: 'Quattro paesaggi della regione di Trenčín',
    areasIntro: 'Dalla valle del Váh alle creste dei Carpazi e al bacino dell’alto Nitra cambiano paesaggio, storia e insediamenti.',
    areas: [
      ['Medio Váh e Trenčín', 'Il castello di Trenčín domina la valle del Váh, sopra il centro storico. Nové Mesto nad Váhom, Ilava e Púchov proseguono la sequenza di centri legati al fiume e alle antiche vie commerciali.'],
      ['Castelli e storie del Váh', 'Beckov e Čachtice sono tra le rovine castellane più suggestive della Slovacchia. I loro speroni rocciosi ricordano il controllo medievale delle vie di valle, le famiglie nobili e la storia mutevole di questa zona di confine.'],
      ['Carpazi Bianchi e paesaggi montani', 'I Carpazi Bianchi e i monti Javorníky caratterizzano gran parte del margine occidentale e settentrionale. Creste boscose, prati e villaggi sparsi contrastano con la valle del Váh, più densamente abitata.'],
      ['Alto Nitra e tradizione termale', 'Prievidza e Bojnice sono un centro culturale dell’alto Nitra. Il castello di Bojnice è uno dei monumenti più noti del paese; sorgenti termali e minerali sono sfruttate anche nelle terme di Bojnice, Trenčianske Teplice e Nimnica.']
    ],
    mapHeading: 'Esplora la regione di Trenčín sulla mappa',
    mapText: 'La mappa di Europe Explorer offre una visione geografica della regione e dei suoi dintorni. La disponibilità dei singoli luoghi dipende dalla copertura cartografica attuale.',
    placesHeading: 'Città e luoghi da scoprire',
    placesIntro: 'I collegamenti sono mostrati soltanto per le guide dedicate già realizzate in Europe Explorer.',
    emptyPlaces: 'Altre guide di città e località della regione di Trenčín saranno aggiunte quando saranno completate.',
    back: 'Torna alla guida della Slovacchia',
    tag: 'GUIDA REGIONALE',
    breadcrumbHome: 'Slovacchia'
  },
  nl: {
    locale: 'nl_SK', name: 'Regio Trenčín',
    title: 'Regio Trenčín – het Váh-dal, de Witte Karpaten en Bojnice | Europe Explorer',
    description: 'Ontdek de Slowaakse regio Trenčín: kasteel Trenčín, Beckov en Čachtice, kasteel Bojnice, kuuroorden en de Witte Karpaten.',
    kicker: 'Het Váh-dal tussen Karpatenruggen en historische kastelen',
    hook: 'De regio Trenčín ligt in het noordwesten van Slowakije en wordt gevormd door de rivier de Váh, de natuurlijke ruggengraat van het gebied. Boven het dal rijzen de Witte Karpaten, Javorníky en het Strážov-gebergte op. In het zuidoosten opent zich het bekken van de bovenloop van de Nitra rond Prievidza en Bojnice. Kastelen, kuuroorden en industriesteden vertellen elk een ander hoofdstuk van de regio.',
    scope: 'De bestuurlijke regio bestaat uit negen districten: Bánovce nad Bebravou, Ilava, Myjava, Nové Mesto nad Váhom, Partizánske, Považská Bystrica, Prievidza, Púchov en Trenčín. In het westen grenst zij aan Tsjechië.',
    cta: 'Ontdek de regio op de kaart',
    areasHeading: 'Vier landschappen van de regio Trenčín',
    areasIntro: 'Van het Váh-dal via beboste Karpatenruggen naar het bekken van de bovenloop van de Nitra veranderen landschap, geschiedenis en nederzettingen.',
    areas: [
      ['Midden-Váh en Trenčín', 'Kasteel Trenčín torent boven het Váh-dal uit, met de historische stad aan de voet. Nové Mesto nad Váhom, Ilava en Púchov vormen een reeks plaatsen die door de rivier en oude handelsroutes zijn beïnvloed.'],
      ['Kastelen en verhalen van de Váh', 'Beckov en Čachtice behoren tot de meest opvallende kasteelruïnes van Slowakije. Hun rotsachtige hoogten herinneren aan middeleeuwse controle over de dalroutes, adellijke families en de veranderlijke geschiedenis van dit grensgebied.'],
      ['Witte Karpaten en berglandschap', 'De Witte Karpaten en Javorníky bepalen een groot deel van de westelijke en noordelijke rand. Beboste bergkammen, weiden en verspreide dorpen contrasteren met het dichter bevolkte Váh-dal.'],
      ['Boven-Nitra en kuurtraditie', 'Prievidza en Bojnice vormen een cultureel centrum van de bovenloop van de Nitra. Kasteel Bojnice is een van de bekendste monumenten van Slowakije; thermale en minerale bronnen worden ook benut in kuuroorden van Bojnice, Trenčianske Teplice en Nimnica.']
    ],
    mapHeading: 'Ontdek de regio Trenčín op de kaart',
    mapText: 'De Europe Explorer-kaart biedt een geografisch overzicht van de regio en haar omgeving. De beschikbaarheid van afzonderlijke plaatsen hangt af van de actuele kaartdekking.',
    placesHeading: 'Steden en plekken om te ontdekken',
    placesIntro: 'Links worden alleen getoond voor eigen gidsen die al in Europe Explorer zijn uitgewerkt.',
    emptyPlaces: 'Meer stads- en plaatsgidsen voor de regio Trenčín worden voorbereid en verschijnen zodra ze klaar zijn.',
    back: 'Terug naar de gids voor Slowakije',
    tag: 'REGIOGIDS',
    breadcrumbHome: 'Slowakije'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang) || !REGION) return new Response('Not found', { status: 404 })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const countryUrl = '/' + lang + '/places/slovakia'
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const destinations = REGION.destination_ids
    .map(id => destinationRegistry.destinations.find(item => item.id === id))
    .filter(item => item && item.route && item.source_file && item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status))
  const placeCards = destinations.map(item => '<a class="place-card" href="/' + lang + item.route + '"><span class="place-name">' + escapeHtml(item.localized_names?.[lang] || item.name) + '</span><span class="card-arrow" aria-hidden="true">↗</span></a>').join('')
  const placesSection = '<section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">' + escapeHtml(t.placesHeading) + '</h2><p class="section-intro">' + escapeHtml(t.placesIntro) + '</p>' + (placeCards ? '<div class="place-grid">' + placeCards + '</div>' : '<p class="empty">' + escapeHtml(t.emptyPlaces) + '</p>') + '</section>'
  const areaCards = t.areas.map(([name, description]) => '<article class="area-card"><h3>' + escapeHtml(name) + '</h3><p>' + escapeHtml(description) + '</p></article>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'AdministrativeArea', name: t.name, containedInPlace: { '@type': 'Country', name: 'Slovakia' }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t.breadcrumbHome, item: SITE + countryUrl }, { '@type': 'ListItem', position: 2, name: t.name, item: canonical }] }
  ]
  return new Response(`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:470px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:850px;position:relative;z-index:2}.breadcrumb{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.breadcrumb a{color:#f2a65a;text-decoration:none}.breadcrumb a:hover{text-decoration:underline}.kicker{margin-top:27px;color:#9aabb7;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.support{font-size:14px;color:#9eafb9;margin-top:18px;line-height:1.7}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible,.place-card:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span,.card-arrow{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid-lines{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font:9px 'DM Mono',monospace;letter-spacing:1px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.content{padding:48px clamp(24px,10vw,160px) 74px}.section-heading{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:850px}.area-grid,.place-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.area-card,.place-card{position:relative;display:flex;flex-direction:column;gap:10px;min-height:132px;padding:21px 20px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none}.area-card h3{font:600 16px Manrope,sans-serif;margin:0;color:#f2a65a}.area-card p,.place-description{color:#aab7c0;font-size:13px;line-height:1.6;margin:0}.place-card[href]:hover{border-color:#f2a65a;transform:translateY(-2px)}.place-name{font:600 16px Manrope,sans-serif;padding-right:24px}.card-arrow{position:absolute;right:18px;top:18px;color:#f2a65a}.places-section{padding-top:55px}.empty{color:#aab7c0;line-height:1.7;border:1px dashed #34495b;padding:20px}.map-note{margin-top:42px;padding:28px;border:1px solid #34495a;background:#142334;border-radius:5px}.map-note h2{font:600 23px Manrope,sans-serif;color:#f4f1e9;margin:0 0 10px}.map-note p{color:#aebdc6;line-height:1.7;margin:0;max-width:760px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.art{right:-55px;opacity:.26}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.68}.art{right:-155px;top:52%;opacity:.18}.cta{width:100%;min-width:0}.content{padding:38px 23px 52px}.area-grid,.place-grid{grid-template-columns:1fr}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="${countryUrl}">${escapeHtml(t.breadcrumbHome)}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(t.name)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="support">${escapeHtml(t.scope)}</p><div class="hero-action"><a class="cta" href="/?view=map&amp;country=SK&amp;lat=${CENTER.lat}&amp;lon=${CENTER.lon}&amp;zoom=${CENTER.zoom}&amp;lang=${lang}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">${CENTER.lat}° · ${CENTER.lon}°</span></div></section>
<section class="content" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">${escapeHtml(t.areasHeading)}</h2><p class="section-intro">${escapeHtml(t.areasIntro)}</p><div class="area-grid">${areaCards}</div>
<section class="map-note" aria-labelledby="map-heading"><h2 id="map-heading">${escapeHtml(t.mapHeading)}</h2><p>${escapeHtml(t.mapText)}</p></section>
${placesSection}
</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="${countryUrl}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
