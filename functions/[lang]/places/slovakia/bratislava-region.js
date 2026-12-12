import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/slovakia/bratislava-region'
const REGION_ID = 'sk-bratislava-region'
const CENTER = { lat: 48.25, lon: 17.35, zoom: 9 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)

const LANGS = {
  cs: {
    locale: 'cs_SK', name: 'Bratislavský kraj',
    title: 'Bratislavský kraj – Bratislava, Malé Karpaty a Podunají | Europe Explorer',
    description: 'Poznejte Bratislavský kraj: korunovační Bratislavu, Malé Karpaty, Záhoří, Podunajskou nížinu a krajinu na soutoku evropských hranic.',
    kicker: 'Metropole na Dunaji, vinohrady a krajina mezi Karpaty a řekou',
    hook: 'Bratislavský kraj je nejzápadnější částí Slovenska a místem, kde se setkávají různé podoby střední Evropy. Bratislava vyrůstá na Dunaji s dědictvím někdejšího korunovačního města, zatímco severovýchodní obzor zvedají zalesněné svahy Malých Karpat. Na západě se otevírá rovinatější Záhoří, na jihu a východě Podunajská nížina s vodními rameny, lužní krajinou a zemědělskými oblastmi.',
    scope: 'Jde o samosprávný kraj, nikoli pouze o okolí hlavního města. Zahrnuje Bratislavu a okresy Malacky, Pezinok a Senec; jeho krajina sahá od Záhoří přes Malé Karpaty až k Podunají.',
    cta: 'Prozkoumat kraj na mapě',
    areasHeading: 'Čtyři odlišné tváře kraje',
    areasIntro: 'Na relativně malém území se střídá velkoměstské prostředí, karpatské lesy, vinařské svahy i nížinná krajina Dunaje.',
    placesHeading: 'Města a místa k objevování',
    placesIntro: 'Odkazy vedou pouze na samostatné průvodce, které už jsou v Europe Exploreru skutečně dokončené.',
    emptyPlaces: 'Další městské a místní průvodce pro Bratislavský kraj připravujeme. Odkazy přidáme po dokončení jednotlivých stránek.',
    back: 'Zpět na průvodce Slovenskem',
    tag: 'REGIONÁLNÍ PRŮVODCE',
    areas: [
      ['Bratislava a Dunaj', 'Hlavní město s korunovační minulostí, historickým centrem a polohou na významné evropské řece.'],
      ['Malé Karpaty a vinařská města', 'Lesnaté pohoří severovýchodně od Bratislavy, pod jehož svahy leží tradiční vinařská města a obce.'],
      ['Záhoří', 'Západní část kraje s borovými lesy, písečnými půdami, rybníky a otevřenou krajinou směrem k Moravě.'],
      ['Podunají a okolí Sence', 'Nížinná krajina na jihu a východě kraje, vodní plochy, říční ramena a rekreační zázemí v okolí Sence.']
    ]
  },
  de: {
    locale: 'de_SK', name: 'Bratislavaer Region',
    title: 'Bratislavaer Region – Donau, Kleine Karpaten und Weinorte | Europe Explorer',
    description: 'Entdecken Sie die Region Bratislava mit der Krönungsstadt an der Donau, den Kleinen Karpaten, Záhorie und dem Donautiefland.',
    kicker: 'Eine Donaumetropole zwischen Karpaten, Weinbergen und Tiefland',
    hook: 'Die Region Bratislava bildet den westlichsten Teil der Slowakei und vereint unterschiedliche Landschaften Mitteleuropas. Bratislava liegt an der Donau und bewahrt das Erbe einer ehemaligen Krönungsstadt. Im Nordosten erheben sich die bewaldeten Hänge der Kleinen Karpaten. Im Westen öffnet sich die flachere Landschaft von Záhorie, während im Süden und Osten das Donautiefland mit Flussarmen, Auen und landwirtschaftlich geprägten Ebenen liegt.',
    scope: 'Es handelt sich um eine selbstverwaltete Region und nicht nur um das Umland der Hauptstadt. Sie umfasst Bratislava sowie die Bezirke Malacky, Pezinok und Senec und reicht von Záhorie über die Kleinen Karpaten bis zur Donau.',
    cta: 'Die Region auf der Karte entdecken',
    areasHeading: 'Vier Landschaften der Region',
    areasIntro: 'Auf engem Raum wechseln sich Großstadt, Karpatenwälder, Weinberge und die weite Landschaft der Donau ab.',
    placesHeading: 'Städte und Orte zum Entdecken',
    placesIntro: 'Die Links führen ausschließlich zu eigenständigen Reiseführern, die bei Europe Explorer bereits umgesetzt sind.',
    emptyPlaces: 'Weitere Stadt- und Ortsführer für die Region Bratislava sind in Vorbereitung und werden nach Fertigstellung ergänzt.',
    back: 'Zurück zum Slowakei-Reiseführer',
    tag: 'REGIONALER REISEFÜHRER',
    areas: [
      ['Bratislava und die Donau', 'Die Hauptstadt mit Krönungsgeschichte, historischem Zentrum und ihrer Lage am bedeutenden europäischen Strom.'],
      ['Kleine Karpaten und Weinorte', 'Bewaldetes Gebirge nordöstlich von Bratislava, an dessen Hängen traditionsreiche Weinorte liegen.'],
      ['Záhorie', 'Der westliche Teil der Region mit Kiefernwäldern, sandigen Böden, Teichen und offenen Landschaften Richtung March.'],
      ['Donautiefland und Senec', 'Flache Landschaften im Süden und Osten mit Flussarmen, Wasserflächen und Erholungsgebieten rund um Senec.']
    ]
  },
  en: {
    locale: 'en_US', name: 'Bratislava Region',
    title: 'Bratislava Region – the Danube, Little Carpathians and wine country | Europe Explorer',
    description: 'Explore Slovakia’s Bratislava Region: the historic capital on the Danube, the Little Carpathians, Záhorie and the Danubian Lowland.',
    kicker: 'A Danube capital between the Carpathians, vineyards and lowlands',
    hook: 'The Bratislava Region is Slovakia’s westernmost region and a meeting point of several Central European landscapes. Bratislava stands on the Danube, shaped by its past as a coronation city. The wooded slopes of the Little Carpathians rise to the north-east, while the flatter Záhorie landscape opens to the west. South and east of the capital, the Danubian Lowland brings river channels, floodplain scenery and broad agricultural plains.',
    scope: 'This is an administrative self-governing region, not simply the area around the capital. It includes Bratislava and the districts of Malacky, Pezinok and Senec, extending from Záhorie across the Little Carpathians to the Danube lowlands.',
    cta: 'Explore the region on the map',
    areasHeading: 'Four sides of the region',
    areasIntro: 'Within a relatively compact area, urban life gives way to Carpathian woodland, vineyard slopes and the open landscapes of the Danube.',
    placesHeading: 'Towns and places to discover',
    placesIntro: 'Links are shown only for dedicated guides that have already been implemented in Europe Explorer.',
    emptyPlaces: 'More town and local guides for the Bratislava Region are being prepared and will appear here when complete.',
    back: 'Back to the Slovakia guide',
    tag: 'REGIONAL GUIDE',
    areas: [
      ['Bratislava and the Danube', 'The capital, with its coronation heritage, historic centre and setting beside a major European river.'],
      ['Little Carpathians and wine towns', 'A wooded mountain range north-east of Bratislava, with traditional wine towns and villages along its foothills.'],
      ['Záhorie', 'The region’s western landscape of pine forests, sandy soils, ponds and open country towards the Morava River.'],
      ['Danubian Lowland and Senec', 'Lowland scenery south and east of the capital, with river channels, lakes and recreation around Senec.']
    ]
  },
  es: {
    locale: 'es_SK', name: 'Región de Bratislava',
    title: 'Región de Bratislava – Danubio, Pequeños Cárpatos y viñedos | Europe Explorer',
    description: 'Descubre la región eslovaca de Bratislava: la capital histórica junto al Danubio, los Pequeños Cárpatos, Záhorie y la llanura danubiana.',
    kicker: 'Una capital del Danubio entre montañas, viñedos y llanuras',
    hook: 'La región de Bratislava ocupa el extremo occidental de Eslovaquia y reúne varios paisajes de Europa Central. Bratislava se alza junto al Danubio y conserva el legado de su pasado como ciudad de coronación. Al noreste aparecen las laderas boscosas de los Pequeños Cárpatos; al oeste se extiende el paisaje más llano de Záhorie. Hacia el sur y el este, la llanura danubiana presenta brazos fluviales, bosques de ribera y campos abiertos.',
    scope: 'Es una región administrativa autónoma, no solo el entorno de la capital. Incluye Bratislava y los distritos de Malacky, Pezinok y Senec, desde Záhorie y los Pequeños Cárpatos hasta las tierras bajas del Danubio.',
    cta: 'Explorar la región en el mapa',
    areasHeading: 'Cuatro paisajes de la región',
    areasIntro: 'En un territorio relativamente compacto se suceden la ciudad, los bosques carpáticos, las laderas vinícolas y las llanuras del Danubio.',
    placesHeading: 'Ciudades y lugares por descubrir',
    placesIntro: 'Los enlaces aparecen únicamente para guías propias que ya están implementadas en Europe Explorer.',
    emptyPlaces: 'Estamos preparando más guías de ciudades y localidades de la región de Bratislava.',
    back: 'Volver a la guía de Eslovaquia',
    tag: 'GUÍA REGIONAL',
    areas: [
      ['Bratislava y el Danubio', 'La capital, con su pasado de coronaciones, su centro histórico y su ubicación junto a un gran río europeo.'],
      ['Pequeños Cárpatos y pueblos vinícolas', 'Una cadena montañosa boscosa al noreste de Bratislava, con localidades vinícolas tradicionales en sus laderas.'],
      ['Záhorie', 'La parte occidental de la región, con pinares, suelos arenosos, estanques y paisajes abiertos hacia el río Morava.'],
      ['Llanura del Danubio y Senec', 'Tierras bajas al sur y al este, con canales fluviales, lagos y zonas recreativas alrededor de Senec.']
    ]
  },
  fr: {
    locale: 'fr_SK', name: 'Région de Bratislava',
    title: 'Région de Bratislava – Danube, Petites Carpates et vignobles | Europe Explorer',
    description: 'Découvrez la région de Bratislava : la capitale historique sur le Danube, les Petites Carpates, Záhorie et la plaine danubienne.',
    kicker: 'Une capitale danubienne entre Carpates, vignobles et plaines',
    hook: 'La région de Bratislava occupe l’extrême ouest de la Slovaquie et réunit plusieurs paysages d’Europe centrale. Bratislava s’est développée sur le Danube et conserve l’héritage de son passé de ville de couronnement. Au nord-est s’élèvent les versants boisés des Petites Carpates. À l’ouest s’ouvre le paysage plus plat de Záhorie, tandis qu’au sud et à l’est la plaine danubienne déroule bras de rivière, forêts alluviales et espaces agricoles.',
    scope: 'Il s’agit d’une région administrative autonome, et non du seul environnement de la capitale. Elle comprend Bratislava ainsi que les districts de Malacky, Pezinok et Senec, de Záhorie aux Petites Carpates et aux plaines du Danube.',
    cta: 'Explorer la région sur la carte',
    areasHeading: 'Quatre paysages de la région',
    areasIntro: 'Sur un territoire relativement compact se succèdent ville, forêts carpatiques, coteaux viticoles et paysages ouverts du Danube.',
    placesHeading: 'Villes et lieux à découvrir',
    placesIntro: 'Les liens ne présentent que les guides dédiés déjà disponibles dans Europe Explorer.',
    emptyPlaces: 'D’autres guides de villes et de localités de la région de Bratislava seront ajoutés une fois terminés.',
    back: 'Retour au guide de la Slovaquie',
    tag: 'GUIDE RÉGIONAL',
    areas: [
      ['Bratislava et le Danube', 'La capitale, son passé de ville de couronnement, son centre historique et sa situation au bord d’un grand fleuve européen.'],
      ['Petites Carpates et villes viticoles', 'Un massif boisé au nord-est de Bratislava, bordé de villes et villages aux traditions viticoles.'],
      ['Záhorie', 'À l’ouest, des pinèdes, des sols sablonneux, des étangs et des paysages ouverts en direction de la Morava.'],
      ['Plaine danubienne et Senec', 'Les basses terres au sud et à l’est, avec bras fluviaux, plans d’eau et espaces de loisirs autour de Senec.']
    ]
  },
  it: {
    locale: 'it_SK', name: 'Regione di Bratislava',
    title: 'Regione di Bratislava – Danubio, Piccoli Carpazi e vigneti | Europe Explorer',
    description: 'Scopri la regione di Bratislava: la capitale storica sul Danubio, i Piccoli Carpazi, Záhorie e la pianura danubiana.',
    kicker: 'Una capitale sul Danubio tra Carpazi, vigneti e pianure',
    hook: 'La regione di Bratislava è la parte più occidentale della Slovacchia e riunisce diversi paesaggi dell’Europa centrale. Bratislava sorge sul Danubio e conserva l’eredità del suo passato di città delle incoronazioni. A nord-est si innalzano i pendii boscosi dei Piccoli Carpazi; a ovest si apre il paesaggio più pianeggiante di Záhorie. A sud e a est, la pianura danubiana alterna canali fluviali, boschi ripariali e ampie aree agricole.',
    scope: 'È una regione amministrativa autonoma, non soltanto l’area intorno alla capitale. Comprende Bratislava e i distretti di Malacky, Pezinok e Senec, da Záhorie ai Piccoli Carpazi e alla pianura del Danubio.',
    cta: 'Esplora la regione sulla mappa',
    areasHeading: 'Quattro paesaggi della regione',
    areasIntro: 'In un territorio relativamente compatto si alternano città, boschi carpatici, pendii vitati e pianure aperte del Danubio.',
    placesHeading: 'Città e luoghi da scoprire',
    placesIntro: 'I collegamenti sono mostrati soltanto per le guide dedicate già realizzate in Europe Explorer.',
    emptyPlaces: 'Altre guide di città e località della regione di Bratislava saranno aggiunte quando saranno completate.',
    back: 'Torna alla guida della Slovacchia',
    tag: 'GUIDA REGIONALE',
    areas: [
      ['Bratislava e il Danubio', 'La capitale, con il suo passato di città delle incoronazioni, il centro storico e la posizione lungo un grande fiume europeo.'],
      ['Piccoli Carpazi e città del vino', 'Una catena montuosa boscosa a nord-est di Bratislava, con città e villaggi legati alla tradizione vinicola.'],
      ['Záhorie', 'La parte occidentale della regione, con pinete, terreni sabbiosi, stagni e paesaggi aperti verso il fiume Morava.'],
      ['Pianura danubiana e Senec', 'Le pianure a sud e a est, con canali fluviali, laghi e aree ricreative nei dintorni di Senec.']
    ]
  },
  nl: {
    locale: 'nl_SK', name: 'Regio Bratislava',
    title: 'Regio Bratislava – Donau, Kleine Karpaten en wijnplaatsen | Europe Explorer',
    description: 'Ontdek de regio Bratislava: de historische hoofdstad aan de Donau, de Kleine Karpaten, Záhorie en het Donau-laagland.',
    kicker: 'Een Donauhoofdstad tussen Karpaten, wijngaarden en laagland',
    hook: 'De regio Bratislava vormt het westelijkste deel van Slowakije en brengt verschillende landschappen van Midden-Europa samen. Bratislava ligt aan de Donau en draagt het erfgoed van een voormalige kroningsstad. Ten noordoosten rijzen de beboste hellingen van de Kleine Karpaten op. In het westen ligt het vlakkere Záhorie, terwijl ten zuiden en oosten van de hoofdstad het Donau-laagland met rivierarmen, ooibossen en landbouwgebieden begint.',
    scope: 'Dit is een zelfstandige bestuurlijke regio en niet alleen het gebied rond de hoofdstad. De regio omvat Bratislava en de districten Malacky, Pezinok en Senec, van Záhorie via de Kleine Karpaten tot het Donau-laagland.',
    cta: 'Ontdek de regio op de kaart',
    areasHeading: 'Vier gezichten van de regio',
    areasIntro: 'Binnen een relatief klein gebied wisselen stad, Karpatenbossen, wijngaardhellingen en het open Donau-laagland elkaar af.',
    placesHeading: 'Steden en plekken om te ontdekken',
    placesIntro: 'Links worden alleen getoond voor eigen gidsen die al in Europe Explorer zijn uitgewerkt.',
    emptyPlaces: 'Meer stads- en plaatsgidsen voor de regio Bratislava worden voorbereid en verschijnen zodra ze klaar zijn.',
    back: 'Terug naar de gids voor Slowakije',
    tag: 'REGIOGIDS',
    areas: [
      ['Bratislava en de Donau', 'De hoofdstad met haar kroningsverleden, historische centrum en ligging aan een belangrijke Europese rivier.'],
      ['Kleine Karpaten en wijnplaatsen', 'Een beboste bergrug ten noordoosten van Bratislava, met traditionele wijnsteden en dorpen aan de voet.'],
      ['Záhorie', 'Het westelijke deel van de regio met dennenbossen, zandgronden, vijvers en open landschap richting de Morava.'],
      ['Donau-laagland en Senec', 'Laagland ten zuiden en oosten van de hoofdstad, met rivierarmen, meren en recreatie rond Senec.']
    ]
  }
}

const PLACE_DESCRIPTIONS = {
  "cs": {
    "sk-malacky": "Záhorácké město s Pálffyovským kaštieľem, františkánským klášterem a maurskou synagogou.",
    "sk-pezinok": "Vinohradnické město na úpatí Malých Karpat s někdejším vodním hradem a Malokarpatským muzeem.",
    "sk-senec": "Historické obchodní město s renesančním Tureckým domem a rekreačními Slnečnými jazerami.",
    "sk-modra": "Vinohradnické královské město s Hornou bránou, lidovou majolikou a odkazem Ľudovíta Štúra.",
    "sk-svaty-jur": "Historické vinařské městečko s gotickým kostelem sv. Jiří, dřevěnou zvonicí, hradbami a rezervací Šúr.",
    "sk-stupava": "Záhorácké město s Pálffyovským kaštieľem, obnoveným parkem, římskou historií a tradicí fajánse."
  },
  "de": {
    "sk-malacky": "Eine Stadt in Záhorie mit Pálffy-Herrenhaus, Franziskanerkloster und maurischer Synagoge.",
    "sk-pezinok": "Weinstadt am Fuß der Kleinen Karpaten mit ehemaliger Wasserburg und Museum der Kleinen Karpaten.",
    "sk-senec": "Historische Handelsstadt mit dem befestigten Renaissance-Herrenhaus Türkisches Haus und den Sonnenseen.",
    "sk-modra": "Königliche Weinstadt mit Oberem Tor, Volksmajolika und dem Erbe von Ľudovít Štúr.",
    "sk-svaty-jur": "Historische Weinstadt mit gotischer St.-Georgs-Kirche, hölzernem Glockenturm, Stadtmauern und Naturreservat Šúr.",
    "sk-stupava": "Stadt in Záhorie mit Pálffy-Herrenhaus, erneuertem Park, römischer Geschichte und Fayence-Tradition."
  },
  "en": {
    "sk-malacky": "A Záhorie town known for its Pálffy manor, Franciscan monastery and Moorish synagogue.",
    "sk-pezinok": "A wine town beneath the Little Carpathians, with a former water castle and regional wine museum.",
    "sk-senec": "A historic market town with the fortified Renaissance Turkish House and the Sunny Lakes.",
    "sk-modra": "A former royal wine town known for its Upper Gate, folk majolica and the legacy of Ľudovít Štúr.",
    "sk-svaty-jur": "A historic wine town with a Gothic church, wooden belfry, old town walls and Šúr nature reserve.",
    "sk-stupava": "A Záhorie town with the Pálffy manor, restored park, Roman heritage and a distinctive pottery tradition."
  },
  "es": {
    "sk-malacky": "Ciudad de Záhorie con la mansión de los Pálffy, un monasterio franciscano y una sinagoga morisca.",
    "sk-pezinok": "Ciudad vinícola al pie de los Pequeños Cárpatos, con un antiguo castillo de agua y un museo regional.",
    "sk-senec": "Ciudad histórica de mercados con la Casa Turca renacentista fortificada y los Lagos Soleados.",
    "sk-modra": "Antigua ciudad real del vino, conocida por la Puerta Alta, la mayólica popular y Ľudovít Štúr.",
    "sk-svaty-jur": "Localidad vinícola histórica con iglesia gótica, campanario de madera, murallas y reserva natural de Šúr.",
    "sk-stupava": "Localidad de Záhorie con mansión de los Pálffy, parque restaurado, pasado romano y tradición ceramista."
  },
  "fr": {
    "sk-malacky": "Ville de Záhorie avec le manoir des Pálffy, un monastère franciscain et une synagogue mauresque.",
    "sk-pezinok": "Ville viticole au pied des Petites Carpates, avec un ancien château d’eau et un musée régional.",
    "sk-senec": "Ancienne ville de marchés avec la Maison turque fortifiée de la Renaissance et les Lacs ensoleillés.",
    "sk-modra": "Ancienne ville royale viticole, connue pour la Porte supérieure, la majolique et Ľudovít Štúr.",
    "sk-svaty-jur": "Ancienne ville viticole avec église gothique, clocher en bois, remparts et réserve naturelle de Šúr.",
    "sk-stupava": "Ville de Záhorie avec le manoir des Pálffy, un parc restauré, un passé romain et une tradition de faïence."
  },
  "it": {
    "sk-malacky": "Città di Záhorie con il palazzo dei Pálffy, un monastero francescano e una sinagoga moresca.",
    "sk-pezinok": "Città vinicola ai piedi dei Piccoli Carpazi, con un antico castello d’acqua e un museo regionale.",
    "sk-senec": "Storica città di mercato con la Casa Turca rinascimentale fortificata e i Laghi Solari.",
    "sk-modra": "Antica città regia del vino, nota per la Porta Superiore, la maiolica popolare e Ľudovít Štúr.",
    "sk-svaty-jur": "Storica città del vino con chiesa gotica, campanile ligneo, mura antiche e riserva naturale di Šúr.",
    "sk-stupava": "Città di Záhorie con il palazzo dei Pálffy, un parco restaurato, tracce romane e tradizione della faïence."
  },
  "nl": {
    "sk-malacky": "Een stad in Záhorie met het Pálffy-landhuis, een franciscanenklooster en een Moorse synagoge.",
    "sk-pezinok": "Een wijnstad aan de voet van de Kleine Karpaten, met een voormalig waterkasteel en regionaal museum.",
    "sk-senec": "Historische handelsstad met het versterkte renaissance-landhuis Turkse Huis en de Zonnemeren.",
    "sk-modra": "Voormalige koninklijke wijnstad met de Bovenpoort, volksmajolica en het erfgoed van Ľudovít Štúr.",
    "sk-svaty-jur": "Historische wijnstad met gotische kerk, houten klokkentoren, stadsmuren en natuurreservaat Šúr.",
    "sk-stupava": "Stad in Záhorie met het Pálffy-landhuis, een vernieuwd park, Romeins erfgoed en een faience-traditie."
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
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const destinations = REGION.destination_ids
    .map(id => destinationRegistry.destinations.find(item => item.id === id))
    .filter(item => item && item.route && item.source_file && item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status))
  const areaCards = t.areas.map(([name, description]) => '<article class="area-card"><h3>' + escapeHtml(name) + '</h3><p>' + escapeHtml(description) + '</p></article>').join('')
  const placeCards = destinations.map(item => '<a class="place-card" href="/' + lang + item.route + '"><span class="place-name">' + escapeHtml(item.localized_names?.[lang] || item.name) + '</span><span class="place-description">' + escapeHtml(item.name === 'Bratislava' ? t.areas[0][1] : (PLACE_DESCRIPTIONS[lang]?.[item.id] || '')) + '</span><span class="card-arrow" aria-hidden="true">↗</span></a>').join('')
  const placesContent = placeCards || '<p class="empty">' + escapeHtml(t.emptyPlaces) + '</p>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'AdministrativeArea', name: t.name, containedInPlace: { '@type': 'Country', name: 'Slovakia' }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t.name, item: canonical }] }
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
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:470px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:850px;position:relative;z-index:2}.breadcrumb{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.breadcrumb:before{content:'';width:25px;height:1px;background:#f2a65a}.kicker{margin-top:27px;color:#9aabb7;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.support{font-size:14px;color:#9eafb9;margin-top:18px;line-height:1.7}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible,.place-card:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span,.card-arrow{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid-lines{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font:9px 'DM Mono',monospace;letter-spacing:1px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.content{padding:48px clamp(24px,10vw,160px) 74px}.section-heading{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:850px}.area-grid,.place-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.area-card,.place-card{position:relative;display:flex;flex-direction:column;gap:10px;min-height:132px;padding:21px 20px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none}.area-card h3{font:600 16px Manrope,sans-serif;margin:0}.area-card p,.place-description{color:#aab7c0;font-size:13px;line-height:1.6;margin:0}.place-card[href]:hover{border-color:#f2a65a;transform:translateY(-2px)}.place-name{font:600 16px Manrope,sans-serif;padding-right:24px}.card-arrow{position:absolute;right:18px;top:18px;color:#f2a65a}.places-section{padding-top:55px}.empty{color:#aab7c0;line-height:1.7;border:1px dashed #34495b;padding:20px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.art{right:-55px;opacity:.26}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.68}.art{right:-155px;top:52%;opacity:.18}.cta{width:100%;min-width:0}.content{padding:38px 23px 52px}.area-grid,.place-grid{grid-template-columns:1fr}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="breadcrumb" aria-label="Breadcrumb"><span>${escapeHtml(t.name)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="support">${escapeHtml(t.scope)}</p><div class="hero-action"><a class="cta" href="/?view=map&amp;country=SK&amp;lat=${CENTER.lat}&amp;lon=${CENTER.lon}&amp;zoom=${CENTER.zoom}&amp;lang=${lang}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">${CENTER.lat}° · ${CENTER.lon}°</span></div></section>
<section class="content" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">${escapeHtml(t.areasHeading)}</h2><p class="section-intro">${escapeHtml(t.areasIntro)}</p><div class="area-grid">${areaCards}</div>
<section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">${escapeHtml(t.placesHeading)}</h2><p class="section-intro">${escapeHtml(t.placesIntro)}</p><div class="place-grid">${placesContent}</div></section>
</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/slovakia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
