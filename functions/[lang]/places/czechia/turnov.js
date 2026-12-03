import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/turnov'
const CENTER = { lat: '50.5874406', lon: '15.1581', zoom: '16' }
const REPRESENTATIVE = { lat: 50.5874406, lon: 15.1581 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Turnov_n%C3%A1m._%C4%8Cesk%C3%A9ho_r%C3%A1je_1.jpg/1280px-Turnov_n%C3%A1m._%C4%8Cesk%C3%A9ho_r%C3%A1je_1.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Turnov_n%C3%A1m._%C4%8Cesk%C3%A9ho_r%C3%A1je_1.jpg',
  author: 'VitVit',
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
  "cs": {
    "locale": "cs_CZ",
    "title": "Turnov – srdce Českého ráje a město českých granátů | Europe Explorer",
    "description": "Objevte Turnov, historické město na Jizeře a bránu do Českého ráje. Poznejte tradici broušení drahokamů, Muzeum Českého ráje, synagogu i Dlaskův statek.",
    "kicker": "Město, kde se drahé kameny mění v příběhy Českého ráje",
    "lead": "Turnov leží na Jizeře v krajině, které se ne náhodou říká Český ráj. Po staletí se tu brousily drahokamy a vznikaly šperky s českými granáty – řemeslo, které městu přineslo světové jméno.",
    "support": "Na mapě Europe Exploreru můžete prozkoumat historické centrum Turnova, jeho památky i výchozí místa do skalních měst a krajiny Českého ráje.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od středověkého města k evropskému centru kamenářství",
    "story": "Turnov vznikl kolem poloviny 13. století na obchodní cestě podél Jizery. Jeho počátky jsou spojeny s rodem Markvarticů a první písemná zmínka o městě pochází z roku 1272. Poloha na řece a na cestách mezi severními Čechami a vnitrozemím pomohla rozvoji řemesel i obchodu. Nejvýraznější stopu však Turnovu vtisklo kamenářství. Místní jaspisy se zpracovávaly už v dávné minulosti, později sem putovaly surové drahokamy z různých částí světa, aby se zde brousily pro evropské zlatnické dílny. Roku 1715 se turnovští prospektoři a kamenáři sdružili do vlastního bratrstva. Od počátku 18. století se rozvíjela také výroba imitací drahokamů z kompozičního skla; v 19. století se tato technologie stala jedním ze základů jabloneckého bižuterního průmyslu. Roku 1884 byla v Turnově založena odborná šperkařská škola, která navázala na mimořádnou místní řemeslnou tradici. Muzeum Českého ráje, založené roku 1886, dnes vypráví příběh geologie, drahých kamenů, šperkařství i regionálních dějin. Historické centrum doplňuje synagoga, jedna z mála původních severočeských synagog, které přežily druhou světovou válku. Kousek za městem v Dolánkách stojí Dlaskův statek z roku 1716, mimořádný příklad lidové roubené architektury. Turnov je zároveň přirozenou branou do Českého ráje – krajiny pískovcových skal, hradů, zámků a stezek nad údolím Jizery.",
    "factLabel": "Věděli jste?",
    "fact": "Turnovské kamenářské bratrstvo vzniklo roku 1715. Odborná šperkařská škola, která navázala na místní tradici, byla založena v roce 1884.",
    "imageAlt": "Náměstí Českého ráje v Turnově s historickými domy, kostelem a Mariánským sloupem",
    "back": "Zpět na Česko"
  },
  "de": {
    "locale": "de_DE",
    "title": "Turnov – das Herz des Böhmischen Paradieses und die Stadt der Granatschmuckkunst | Europe Explorer",
    "description": "Entdecken Sie Turnov an der Iser, das Tor zum Böhmischen Paradies. Erfahren Sie mehr über Edelsteinschliff, Granatschmuck, das Museum des Böhmischen Paradieses und den historischen Dlask-Hof.",
    "kicker": "Eine Stadt, in der Edelsteine Geschichten des Böhmischen Paradieses erzählen",
    "lead": "Turnov liegt an der Iser in einer Landschaft, die nicht ohne Grund Böhmisches Paradies heißt. Seit Jahrhunderten werden hier Edelsteine geschliffen und Schmuck mit böhmischen Granaten gefertigt – ein Handwerk, das die Stadt weltweit bekannt machte.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie die historische Innenstadt, ihre Sehenswürdigkeiten und die Ausgangspunkte zu den Felsenstädten des Böhmischen Paradieses.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Von der mittelalterlichen Stadt zum Zentrum der Edelsteinbearbeitung",
    "story": "Turnov entstand um die Mitte des 13. Jahrhunderts an einer Handelsroute entlang der Iser. Seine Anfänge sind mit dem Geschlecht der Markwartinger verbunden; die erste schriftliche Erwähnung der Stadt stammt aus dem Jahr 1272. Die Lage am Fluss und an den Verkehrswegen zwischen Nordböhmen und dem Landesinneren begünstigte Handel und Handwerk. Den unverwechselbaren Ruf verdankt Turnov jedoch vor allem der Edelsteinbearbeitung. Schon früh wurden örtliche Jaspisvorkommen verarbeitet; später gelangten Rohsteine aus verschiedenen Teilen der Welt hierher, um für europäische Goldschmiedewerkstätten geschliffen zu werden. 1715 schlossen sich die Turnauer Steinschleifer und Prospektoren zu einer eigenen Bruderschaft zusammen. Seit dem frühen 18. Jahrhundert entwickelte sich außerdem die Herstellung von Edelsteinimitationen aus Glasfluss. Im 19. Jahrhundert wurde diese Technik zu einer Grundlage der Gablonzer Bijouterieindustrie. 1884 entstand in Turnov eine Fachschule für Schmuckgestaltung, die an die außergewöhnliche Handwerkstradition anknüpfte. Das 1886 gegründete Museum des Böhmischen Paradieses erzählt heute von Geologie, Edelsteinen, Schmuckkunst und Regionalgeschichte. Zum historischen Stadtbild gehört auch die Synagoge, eine der wenigen ursprünglichen Synagogen Nordböhmens, die den Zweiten Weltkrieg überstanden. Im nahe gelegenen Dolánky steht der Dlask-Hof aus dem Jahr 1716, ein bemerkenswertes Beispiel traditioneller böhmischer Blockhausarchitektur. Zugleich ist Turnov das natürliche Tor zum Böhmischen Paradies mit seinen Sandsteinfelsen, Burgen, Schlössern und Wanderwegen über dem Isertal.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Bruderschaft der Turnauer Steinschleifer wurde 1715 gegründet. Die Fachschule für Schmuckgestaltung folgte 1884.",
    "imageAlt": "Der Platz des Böhmischen Paradieses in Turnov mit historischen Häusern, Kirche und Mariensäule",
    "back": "Zurück nach Tschechien"
  },
  "en": {
    "locale": "en_US",
    "title": "Turnov – the heart of Bohemian Paradise and a town of Czech garnet craftsmanship | Europe Explorer",
    "description": "Discover Turnov on the Jizera River, gateway to Bohemian Paradise. Explore its gemstone-cutting heritage, the Museum of Bohemian Paradise, historic synagogue and Dlask Farm.",
    "kicker": "A town where gemstones tell the story of Bohemian Paradise",
    "lead": "Turnov stands on the Jizera River in a landscape aptly known as Bohemian Paradise. For centuries, gemstones have been cut and jewellery set with Czech garnets made here – a craft that gave the town an international reputation.",
    "support": "Explore Turnov’s historic centre, landmarks and gateways to the sandstone landscapes of Bohemian Paradise on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "From medieval settlement to a centre of gemstone craftsmanship",
    "story": "Turnov took shape around the middle of the 13th century on a trade route beside the Jizera River. Its beginnings are associated with the Markvartice family, and the town’s first written record dates from 1272. Its riverside position and routes linking northern Bohemia with the interior encouraged trade and skilled crafts. Yet Turnov became widely known above all for working precious stones. Local jasper was used in ancient times; later, rough gemstones from across the known world were brought here to be cut for European jewellery workshops. In 1715, local prospectors and stonecutters formed their own brotherhood. From the early 18th century, the town also developed the production of gemstone imitations from glass composition. In the 19th century, this technique became one of the foundations of the costume-jewellery industry in nearby Jablonec nad Nisou. A specialist jewellery school was founded in Turnov in 1884, continuing the town’s distinctive craft tradition. The Museum of Bohemian Paradise, established in 1886, now explores geology, precious stones, jewellery, local history and folk culture. The town also preserves a synagogue, one of the few original synagogues in northern Bohemia to survive the Second World War. Just outside Turnov, in Dolánky, Dlask Farm dates from 1716 and is an outstanding example of traditional timbered rural architecture. Turnov is also a natural gateway to Bohemian Paradise, a landscape of sandstone rock formations, castles, chateaux and trails above the Jizera valley.",
    "factLabel": "Did you know?",
    "fact": "Turnov’s stonecutters formed their own craft brotherhood in 1715. The town’s specialist jewellery school followed in 1884.",
    "imageAlt": "The Bohemian Paradise Square in Turnov, with historic buildings, a church and Marian column",
    "back": "Back to Czechia"
  },
  "es": {
    "locale": "es_ES",
    "title": "Turnov – el corazón del Paraíso de Bohemia y la tradición de los granates checos | Europe Explorer",
    "description": "Descubre Turnov, junto al río Jizera y puerta de entrada al Paraíso de Bohemia. Conoce su tradición de talla de piedras preciosas, el museo regional, la sinagoga y la granja Dlask.",
    "kicker": "Una ciudad donde las piedras preciosas cuentan la historia del Paraíso de Bohemia",
    "lead": "Turnov se encuentra junto al río Jizera, en un paisaje conocido con razón como el Paraíso de Bohemia. Durante siglos se han tallado aquí piedras preciosas y elaborado joyas con granates checos, un oficio que dio fama internacional a la ciudad.",
    "support": "En el mapa de Europe Explorer puedes descubrir el centro histórico de Turnov, sus monumentos y las puertas de entrada a los paisajes rocosos del Paraíso de Bohemia.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De villa medieval a centro europeo de la talla de gemas",
    "story": "Turnov surgió hacia mediados del siglo XIII junto a una ruta comercial que seguía el río Jizera. Sus orígenes están vinculados a la familia noble de los Markvartice y la primera mención escrita de la ciudad data de 1272. Su posición junto al río y en las rutas entre el norte de Bohemia y el interior favoreció el comercio y los oficios artesanos. Sin embargo, Turnov debe su fama sobre todo al trabajo de las piedras preciosas. El jaspe local ya se utilizaba en épocas antiguas; más tarde llegaron piedras en bruto de distintas partes del mundo para ser talladas y destinadas a los talleres de joyería europeos. En 1715, los buscadores y talladores de piedras de Turnov fundaron su propia hermandad. Desde comienzos del siglo XVIII también se desarrolló la fabricación de imitaciones de gemas con vidrio compuesto. En el siglo XIX esta técnica se convirtió en una de las bases de la industria de bisutería de la cercana Jablonec nad Nisou. En 1884 se fundó en Turnov una escuela profesional de joyería que dio continuidad a esta tradición artesanal. El Museo del Paraíso de Bohemia, creado en 1886, presenta hoy la geología, las piedras preciosas, la joyería, la historia local y la cultura popular. La ciudad conserva también una sinagoga, una de las pocas sinagogas originales del norte de Bohemia que sobrevivieron a la Segunda Guerra Mundial. En Dolánky, a las afueras, se encuentra la granja Dlask, construida en 1716 y ejemplo excepcional de arquitectura rural tradicional de madera. Turnov es además una puerta natural al Paraíso de Bohemia, con sus formaciones de arenisca, castillos, palacios y senderos sobre el valle del Jizera.",
    "factLabel": "¿Sabías que…?",
    "fact": "Los talladores de piedra de Turnov fundaron su propia hermandad artesanal en 1715. La escuela profesional de joyería abrió en 1884.",
    "imageAlt": "La plaza del Paraíso de Bohemia en Turnov, con edificios históricos, una iglesia y la columna mariana",
    "back": "Volver a Chequia"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Turnov – le cœur du Paradis de Bohême et la tradition du grenat tchèque | Europe Explorer",
    "description": "Découvrez Turnov, sur la Jizera et aux portes du Paradis de Bohême. Explorez son savoir-faire lapidaire, le musée régional, la synagogue et la ferme historique de Dlask.",
    "kicker": "Une ville où les pierres précieuses racontent le Paradis de Bohême",
    "lead": "Turnov s’étend au bord de la Jizera, dans un paysage justement appelé le Paradis de Bohême. Depuis des siècles, on y taille des pierres précieuses et réalise des bijoux ornés de grenats de Bohême, un artisanat qui a fait connaître la ville dans le monde entier.",
    "support": "La carte Europe Explorer vous invite à découvrir le centre historique de Turnov, ses monuments et les accès aux paysages rocheux du Paradis de Bohême.",
    "cta": "Explorer sur la carte",
    "storyTitle": "D’une ville médiévale à un centre de taille des pierres précieuses",
    "story": "Turnov s’est développé vers le milieu du XIIIe siècle sur une route commerciale longeant la Jizera. Ses origines sont liées à la famille des Markvartice et la première mention écrite de la ville date de 1272. Sa position au bord de la rivière et sur les voies reliant le nord de la Bohême à l’intérieur du pays favorisa le commerce et l’artisanat. Turnov doit toutefois sa renommée avant tout au travail des pierres précieuses. Le jaspe local était déjà utilisé dans l’Antiquité ; plus tard, des pierres brutes venues de différentes régions du monde y furent apportées pour être taillées et rejoindre les ateliers de joaillerie européens. En 1715, les prospecteurs et lapidaires de Turnov fondèrent leur propre confrérie. Dès le début du XVIIIe siècle, la fabrication d’imitations de pierres précieuses en verre composé se développa également. Au XIXe siècle, cette technique devint l’un des fondements de l’industrie de la bijouterie de Jablonec nad Nisou, toute proche. Une école professionnelle de joaillerie fut créée à Turnov en 1884, prolongeant cette tradition artisanale singulière. Fondé en 1886, le Musée du Paradis de Bohême présente aujourd’hui la géologie, les pierres précieuses, la joaillerie, l’histoire locale et la culture populaire. La ville conserve aussi une synagogue, l’une des rares synagogues originales du nord de la Bohême à avoir survécu à la Seconde Guerre mondiale. À Dolánky, juste à l’extérieur de la ville, la ferme de Dlask, datant de 1716, constitue un remarquable exemple d’architecture rurale traditionnelle en bois. Turnov est enfin une porte d’entrée naturelle vers le Paradis de Bohême, ses formations de grès, ses châteaux et ses sentiers au-dessus de la vallée de la Jizera.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La confrérie des lapidaires de Turnov fut fondée en 1715. L’école professionnelle de joaillerie ouvrit ses portes en 1884.",
    "imageAlt": "La place du Paradis de Bohême à Turnov, avec ses bâtiments historiques, une église et une colonne mariale",
    "back": "Retour en Tchéquie"
  },
  "it": {
    "locale": "it_IT",
    "title": "Turnov – il cuore del Paradiso Boemo e la tradizione dei granati cechi | Europe Explorer",
    "description": "Scopri Turnov, sul fiume Jizera e porta d’accesso al Paradiso Boemo. Esplora la tradizione del taglio delle gemme, il museo regionale, la sinagoga e la fattoria Dlask.",
    "kicker": "Una città in cui le gemme raccontano il Paradiso Boemo",
    "lead": "Turnov sorge sulle rive della Jizera, in un paesaggio giustamente chiamato Paradiso Boemo. Da secoli qui si lavorano pietre preziose e si creano gioielli con granati boemi: un mestiere che ha reso la città famosa nel mondo.",
    "support": "Sulla mappa di Europe Explorer puoi esplorare il centro storico di Turnov, i suoi monumenti e gli accessi ai paesaggi rocciosi del Paradiso Boemo.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Da centro medievale a capitale della lavorazione delle gemme",
    "story": "Turnov si sviluppò intorno alla metà del XIII secolo lungo una via commerciale che costeggiava il fiume Jizera. Le sue origini sono legate alla famiglia dei Markvartic e la prima menzione scritta della città risale al 1272. La posizione sul fiume e sulle vie di collegamento tra la Boemia settentrionale e l’interno favorì il commercio e l’artigianato. Turnov deve però la sua fama soprattutto alla lavorazione delle pietre preziose. Il diaspro locale veniva utilizzato già nell’antichità; in seguito arrivarono pietre grezze da diverse parti del mondo, destinate alla lavorazione per le botteghe orafe europee. Nel 1715 i cercatori e tagliatori di pietre di Turnov fondarono una propria confraternita. Dall’inizio del XVIII secolo si sviluppò anche la produzione di imitazioni di gemme in vetro composito. Nell’Ottocento questa tecnica divenne una delle basi dell’industria della bigiotteria della vicina Jablonec nad Nisou. Nel 1884 fu fondata a Turnov una scuola professionale di oreficeria, erede di una tradizione artigiana particolare. Il Museo del Paradiso Boemo, fondato nel 1886, racconta oggi la geologia, le pietre preziose, la gioielleria, la storia locale e la cultura popolare. La città conserva anche una sinagoga, una delle poche sinagoghe originali della Boemia settentrionale sopravvissute alla Seconda guerra mondiale. A Dolánky, appena fuori città, si trova la fattoria Dlask del 1716, notevole esempio di architettura rurale tradizionale in legno. Turnov è inoltre una porta naturale verso il Paradiso Boemo, con le sue formazioni di arenaria, i castelli e i sentieri sopra la valle della Jizera.",
    "factLabel": "Lo sapevi?",
    "fact": "La confraternita dei tagliatori di pietre di Turnov nacque nel 1715. La scuola professionale di oreficeria fu fondata nel 1884.",
    "imageAlt": "La piazza del Paradiso Boemo a Turnov, con edifici storici, una chiesa e la colonna mariana",
    "back": "Torna in Cechia"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Turnov – het hart van het Boheems Paradijs en de traditie van Tsjechische granaten | Europe Explorer",
    "description": "Ontdek Turnov aan de Jizera, de toegangspoort tot het Boheems Paradijs. Leer over het slijpen van edelstenen, het streekmuseum, de synagoge en de historische Dlask-boerderij.",
    "kicker": "Een stad waar edelstenen de verhalen van het Boheems Paradijs vertellen",
    "lead": "Turnov ligt aan de Jizera in een landschap dat niet voor niets het Boheems Paradijs heet. Al eeuwenlang worden hier edelstenen geslepen en sieraden met Boheemse granaten gemaakt – een ambacht dat de stad wereldwijde bekendheid gaf.",
    "support": "Op de Europe Explorer-kaart ontdek je het historische centrum van Turnov, de monumenten en de toegang tot de rotslandschappen van het Boheems Paradijs.",
    "cta": "Verken op de kaart",
    "storyTitle": "Van middeleeuwse stad tot centrum van edelsteenslijpen",
    "story": "Turnov ontstond rond het midden van de dertiende eeuw aan een handelsroute langs de Jizera. De oorsprong is verbonden met de adellijke familie Markvartice; de eerste schriftelijke vermelding van de stad dateert uit 1272. De ligging aan de rivier en op routes tussen Noord-Bohemen en het binnenland stimuleerde handel en ambacht. Toch dankt Turnov zijn bekendheid vooral aan de bewerking van edelstenen. Lokaal jaspis werd al in de oudheid gebruikt; later werden ruwe edelstenen uit verschillende delen van de wereld naar Turnov gebracht om te worden geslepen voor Europese juweliersateliers. In 1715 richtten plaatselijke zoekers en steenslijpers een eigen broederschap op. Vanaf het begin van de achttiende eeuw ontwikkelde ook de productie van edelsteenimitaties uit glassamenstelling zich snel. In de negentiende eeuw werd deze techniek een van de fundamenten van de bijouterie-industrie in het nabijgelegen Jablonec nad Nisou. In 1884 werd in Turnov een vakschool voor sieraden opgericht, als voortzetting van de bijzondere ambachtstraditie. Het Museum van het Boheems Paradijs, gesticht in 1886, vertelt tegenwoordig over geologie, edelstenen, sieraden, lokale geschiedenis en volkscultuur. De stad heeft ook een synagoge behouden, een van de weinige oorspronkelijke synagogen in Noord-Bohemen die de Tweede Wereldoorlog hebben overleefd. In Dolánky, net buiten Turnov, staat de Dlask-boerderij uit 1716, een bijzonder voorbeeld van traditionele houten plattelandsarchitectuur. Turnov is bovendien een natuurlijke toegangspoort tot het Boheems Paradijs, met zandsteenformaties, kastelen en wandelroutes boven het Jizeradal.",
    "factLabel": "Wist je dat?",
    "fact": "De steenslijpers van Turnov richtten in 1715 hun eigen ambachtsbroederschap op. De vakschool voor sieraden volgde in 1884.",
    "imageAlt": "Het Plein van het Boheems Paradijs in Turnov met historische huizen, een kerk en een Mariakolom",
    "back": "Terug naar Tsjechië"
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
    { '@type':'ListItem', position:regionIsLinkable ? 3 : 2, name:'Turnov', item:canonical }
  ]
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Turnov', alternateName:['Turnau'], containedInPlace:{ '@type':'AdministrativeArea', name:'Liberecký kraj, Czechia' }, description:t.description, url:canonical, geo:{ '@type':'GeoCoordinates', latitude:REPRESENTATIVE.lat, longitude:REPRESENTATIVE.lon } },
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
    '<span aria-current="page">Turnov</span></nav>\n' +
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>Turnov</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>\n' +
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="689" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>\n' +
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section></main>\n' +
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>\n' +
    '</div></body></html>'
  return new Response(html, { headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'} })
}
