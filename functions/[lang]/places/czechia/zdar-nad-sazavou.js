// Seven-language destination guide for Žďár nad Sázavou and its historic town centre.
import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../../functions/_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/zdar-nad-sazavou'
const CENTER = { lat: '49.562180', lon: '15.940138', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/%C5%BD%C4%8F%C3%A1r_nad_S%C3%A1zavou_%28Saar%29%2C_Hauptplatz_mit_Pests%C3%A4ule_und_Rathaus_%2839627995870%29.jpg/1280px-%C5%BD%C4%8F%C3%A1r_nad_S%C3%A1zavou_%28Saar%29%2C_Hauptplatz_mit_Pests%C3%A4ule_und_Rathaus_%2839627995870%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:%C5%BD%C4%8F%C3%A1r_nad_S%C3%A1zavou_(Saar),_Hauptplatz_mit_Pests%C3%A4ule_und_Rathaus_(39627995870).jpg',
  author: 'Herbert Frank',
  license: 'CC BY 2.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/'
}
const REGION = { cs: 'Vysočina', de: 'Vysočina', en: 'Vysočina', es: 'Vysočina', fr: 'Vysočina', it: 'Vysočina', nl: 'Vysočina' }
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}

const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Žďár nad Sázavou – město na březích řeky a příběhy starého centra | Europe Explorer",
    "description": "Objevte Žďár nad Sázavou bez zkratky přes známé poutní místo: náměstí Republiky, Starou radnici, kostel sv. Prokopa, středověkou tvrz, Regionální muzeum a park Farská humna.",
    "kicker": "Město na řece Sázavě v srdci Vysočiny",
    "lead": "Žďár nad Sázavou není jen jméno na železniční mapě. V jeho centru se potkává příběh středověkého městečka, staré radnice, gotického kostela, někdejší tvrze a řeky, která formovala zdejší krajinu.",
    "support": "Poznejte historické náměstí, nejstarší městské uličky i zelené břehy Sázavy na mapě Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Město, které vyrostlo u brodu přes Sázavu",
    "factLabel": "Věděli jste?",
    "fact": "Žďár získal městská práva roku 1607. Na Staré radnici dnes najdete devítizvonkovou zvonkohru a kašnu, které se rozeznívají společně.",
    "imageAlt": "Stará radnice a sloup Nejsvětější Trojice na náměstí Republiky ve Žďáru nad Sázavou.",
    "back": "Zpět na Českou republiku",
    "story": "Žďár nad Sázavou vyrostl na cestě přes řeku Sázavu, v krajině, kde se od středověku potkávaly obchodní stezky, řemesla a život kolem vody. Osada vznikla ve 13. století v souvislosti s cisterciáckým klášterem založeným roku 1252. První písemná zmínka o Žďáru jako městečku pochází z roku 1293 a městská práva získal roku 1607. Dnešní historické jádro se soustředí kolem náměstí Republiky, kde stojí Stará radnice s klasicistním průčelím z 18. století. Po rekonstrukci znovu otevřela na podzim 2026 a propojuje návštěvnické centrum, kulturu i městskou historii. Její fasádu zdobí devítizvonková zvonkohra a před budovou stojí kašna se symbolikou pěti pramenů řek Vysočiny. Jen pár kroků od náměstí se zvedá kostel sv. Prokopa, poprvé písemně připomínaný roku 1391 a přestavěný v pozdně gotickém slohu v 16. století. V jeho sousedství stojí středověká tvrz, jedna z nejstarších dochovaných staveb města, v níž sídlí Regionální muzeum. Další vrstvu místní paměti odkrývá Moučkův dům se stálou expozicí dějin Žďáru. Historické centrum prošlo výraznou proměnou v druhé polovině 20. století, ale jeho staré uličky, kostelní návrší a zákoutí nad řekou stále vyprávějí příběhy dávného městečka. Na procházku a odpočinek láká park Farská humna a nábřeží Sázavy. Žďár tak nabízí mnohem víc než rychlou zastávku: je to živé město, kde se průmyslová současnost potkává s poctivě zachovanou místní historií."
  },
  "de": {
    "locale": "de_DE",
    "title": "Žďár nad Sázavou – Stadt an der Sázava mit historischem Zentrum | Europe Explorer",
    "description": "Entdecken Sie Žďár nad Sázavou: den Platz der Republik, das Alte Rathaus, die Prokopkirche, die mittelalterliche Feste, das Regionalmuseum und den Park Farská humna.",
    "kicker": "Eine Stadt am Fluss Sázava im Herzen der Vysočina",
    "lead": "Žďár nad Sázavou ist mehr als ein Name auf der Bahnkarte. Im Zentrum begegnen sich die Geschichte einer mittelalterlichen Kleinstadt, ein altes Rathaus, eine gotische Kirche, eine ehemalige Feste und der Fluss, der die Landschaft geprägt hat.",
    "support": "Entdecken Sie den historischen Platz, alte Gassen und die grünen Ufer der Sázava auf der Karte von Europe Explorer.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Eine Stadt, die an einer Furt über die Sázava entstand",
    "factLabel": "Schon gewusst?",
    "fact": "Žďár erhielt 1607 das Stadtrecht. Am Alten Rathaus gibt es heute ein Glockenspiel mit neun Glocken und einen Brunnen, die gemeinsam erklingen.",
    "imageAlt": "Altes Rathaus und Dreifaltigkeitssäule auf dem Platz der Republik in Žďár nad Sázavou.",
    "back": "Zurück zu Tschechien",
    "story": "Žďár nad Sázavou entstand an einem Übergang über die Sázava, in einer Landschaft, in der sich seit dem Mittelalter Handelswege, Handwerk und das Leben am Wasser begegneten. Die Siedlung entwickelte sich im 13. Jahrhundert im Zusammenhang mit dem 1252 gegründeten Zisterzienserkloster. Die erste schriftliche Erwähnung Žďárs als Marktflecken stammt aus dem Jahr 1293; das Stadtrecht erhielt der Ort 1607. Das historische Zentrum gruppiert sich heute um den Platz der Republik. Dort steht das Alte Rathaus mit seiner klassizistischen Fassade aus dem 18. Jahrhundert. Nach einer umfassenden Erneuerung wurde es im Herbst 2026 wiedereröffnet und verbindet Besucherzentrum, Kultur und Stadtgeschichte. An der Fassade befindet sich ein Glockenspiel mit neun Glocken; davor steht ein Brunnen, dessen Gestaltung auf die fünf Quellen der Flüsse der Vysočina verweist. Nur wenige Schritte entfernt erhebt sich die Prokopkirche, die erstmals 1391 erwähnt und im 16. Jahrhundert spätgotisch umgebaut wurde. Neben ihr steht eine mittelalterliche Feste, eines der ältesten erhaltenen Gebäude der Stadt, in dem heute das Regionalmuseum untergebracht ist. Das Moučkův-Haus ergänzt den Rundgang mit einer Dauerausstellung zur Stadtgeschichte. Das historische Zentrum wurde in der zweiten Hälfte des 20. Jahrhunderts stark verändert, doch alte Gassen, der Kirchhügel und kleine Plätze über dem Fluss erzählen weiterhin vom früheren Marktflecken. Für einen Spaziergang bieten sich der Park Farská humna und die Uferwege an der Sázava an. So zeigt sich Žďár als lebendige Stadt, in der industrielle Gegenwart und sorgfältig bewahrte lokale Geschichte zusammenfinden."
  },
  "en": {
    "locale": "en_US",
    "title": "Žďár nad Sázavou – a town on the Sázava with a historic heart | Europe Explorer",
    "description": "Discover Žďár nad Sázavou: Republic Square, the Old Town Hall, St Procopius Church, the medieval fortress, the Regional Museum and Farská humna Park.",
    "kicker": "A Sázava riverside town in the heart of Vysočina",
    "lead": "Žďár nad Sázavou is more than a name on a railway map. Its centre brings together the story of a medieval market town, an old town hall, a Gothic church, a former fortress and the river that shaped the landscape.",
    "support": "Explore the historic square, old lanes and green banks of the Sázava on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "A town that grew beside a crossing of the Sázava",
    "factLabel": "Did you know?",
    "fact": "Žďár received town rights in 1607. The Old Town Hall now features a nine-bell carillon and a fountain designed to work together.",
    "imageAlt": "The Old Town Hall and Holy Trinity Column on Republic Square in Žďár nad Sázavou.",
    "back": "Back to Czechia",
    "story": "Žďár nad Sázavou grew beside a crossing of the Sázava River, in a landscape where trade routes, crafts and riverside life met in the Middle Ages. The settlement developed in the thirteenth century in connection with a Cistercian community founded in 1252. The first written reference to Žďár as a market town dates from 1293, and it received town rights in 1607. Today, the historic centre gathers around Republic Square, where the Old Town Hall stands with its Neoclassical façade added in the eighteenth century. After a major restoration, the building reopened in autumn 2026 as a place for visitors, culture and local history. Its façade carries a carillon of nine bells, while a fountain in front of the building symbolises five river springs of the Vysočina region. A short walk away is St Procopius Church, first mentioned in 1391 and rebuilt in the Late Gothic style during the sixteenth century. Beside it stands a medieval fortress, one of the oldest surviving buildings in town and now home to the Regional Museum. The nearby Mouček House adds another chapter with its permanent exhibition on the town's past. Much of the historic centre was reshaped in the second half of the twentieth century, yet its old lanes, church hill and small riverside corners still preserve the feel of the former market town. For a quieter break, follow the Sázava embankment or wander through Farská humna Park. Žďár is a living town where its industrial present meets a local history that is still easy to discover on foot."
  },
  "es": {
    "locale": "es_ES",
    "title": "Žďár nad Sázavou – una ciudad junto al río Sázava y su centro histórico | Europe Explorer",
    "description": "Descubre Žďár nad Sázavou: la plaza de la República, el Ayuntamiento Viejo, la iglesia de San Procopio, la fortaleza medieval, el museo regional y el parque Farská humna.",
    "kicker": "Una ciudad junto al Sázava en el corazón de Vysočina",
    "lead": "Žďár nad Sázavou es mucho más que un nombre en un mapa ferroviario. Su centro reúne la historia de una villa medieval, un antiguo ayuntamiento, una iglesia gótica, una fortaleza y el río que dio forma al paisaje.",
    "support": "Explora la plaza histórica, las calles antiguas y las orillas verdes del Sázava en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Una ciudad nacida junto a un vado del río Sázava",
    "factLabel": "¿Sabías que…?",
    "fact": "Žďár obtuvo los derechos de ciudad en 1607. El Ayuntamiento Viejo cuenta hoy con un carillón de nueve campanas y una fuente que funcionan en armonía.",
    "imageAlt": "Ayuntamiento Viejo y columna de la Santísima Trinidad en la plaza de la República de Žďár nad Sázavou.",
    "back": "Volver a Chequia",
    "story": "Žďár nad Sázavou nació junto a un paso sobre el río Sázava, en un paisaje donde desde la Edad Media se cruzaban rutas comerciales, oficios y la vida junto al agua. El asentamiento se desarrolló en el siglo XIII en relación con una comunidad cisterciense fundada en 1252. La primera mención escrita de Žďár como pequeña villa mercantil data de 1293 y obtuvo los derechos de ciudad en 1607. Hoy el centro histórico se organiza alrededor de la plaza de la República, donde se encuentra el Ayuntamiento Viejo, con una fachada neoclásica incorporada en el siglo XVIII. Tras una importante restauración, reabrió en otoño de 2026 como espacio para visitantes, cultura e historia local. Su fachada luce un carillón de nueve campanas y delante hay una fuente cuya composición simboliza cinco manantiales de los ríos de Vysočina. A pocos pasos se alza la iglesia de San Procopio, mencionada por primera vez en 1391 y reconstruida en estilo gótico tardío durante el siglo XVI. A su lado se conserva una fortaleza medieval, uno de los edificios más antiguos de la ciudad y sede actual del Museo Regional. La cercana Casa Mouček completa el recorrido con una exposición permanente sobre la historia local. Gran parte del centro histórico cambió profundamente en la segunda mitad del siglo XX, pero sus callejuelas, la colina de la iglesia y los rincones junto al río todavía cuentan la historia de la antigua villa. Para pasear con calma, puedes seguir el paseo junto al Sázava o descansar en el parque Farská humna. Žďár es hoy una ciudad viva donde el presente industrial convive con una memoria local que se descubre caminando."
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Žďár nad Sázavou – une ville au bord de la Sázava et son centre historique | Europe Explorer",
    "description": "Découvrez Žďár nad Sázavou : la place de la République, l’ancien hôtel de ville, l’église Saint-Procope, la forteresse médiévale, le musée régional et le parc Farská humna.",
    "kicker": "Une ville au bord de la Sázava, au cœur de la Vysočina",
    "lead": "Žďár nad Sázavou est bien plus qu’un nom sur une carte ferroviaire. Son centre raconte une petite ville médiévale, un ancien hôtel de ville, une église gothique, une forteresse et la rivière qui a façonné le paysage.",
    "support": "Explorez la place historique, les vieilles ruelles et les rives verdoyantes de la Sázava sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Une ville née près d’un passage sur la Sázava",
    "factLabel": "Le saviez-vous ?",
    "fact": "Žďár a reçu ses droits de ville en 1607. L’ancien hôtel de ville possède aujourd’hui un carillon de neuf cloches et une fontaine conçus pour dialoguer.",
    "imageAlt": "Ancien hôtel de ville et colonne de la Sainte-Trinité sur la place de la République à Žďár nad Sázavou.",
    "back": "Retour en Tchéquie",
    "story": "Žďár nad Sázavou s’est développé près d’un passage sur la rivière Sázava, dans un paysage où se croisaient depuis le Moyen Âge routes commerciales, artisanat et vie au bord de l’eau. Le village prit forme au XIIIe siècle en lien avec une communauté cistercienne fondée en 1252. La première mention écrite de Žďár comme bourg date de 1293 et la localité obtint le statut de ville en 1607. Aujourd’hui, le centre historique s’organise autour de la place de la République, où se dresse l’ancien hôtel de ville, doté d’une façade néoclassique au XVIIIe siècle. Après une importante restauration, il a rouvert à l’automne 2026 comme lieu d’accueil, de culture et de mémoire locale. Sa façade porte un carillon de neuf cloches et, devant le bâtiment, une fontaine évoque les cinq sources des rivières de la Vysočina. À quelques pas se trouve l’église Saint-Procope, mentionnée pour la première fois en 1391 et reconstruite dans le style gothique tardif au XVIe siècle. À côté se conserve une forteresse médiévale, l’un des plus anciens bâtiments de la ville, qui abrite aujourd’hui le musée régional. La maison Mouček toute proche complète la visite avec une exposition permanente consacrée à l’histoire locale. Une grande partie du centre a été profondément transformée dans la seconde moitié du XXe siècle, mais les vieilles ruelles, la colline de l’église et les recoins au-dessus de la rivière racontent encore l’histoire de l’ancien bourg. Pour une promenade tranquille, suivez les berges de la Sázava ou faites une pause dans le parc Farská humna. Žďár est une ville vivante où le présent industriel rencontre une histoire locale que l’on découvre à pied."
  },
  "it": {
    "locale": "it_IT",
    "title": "Žďár nad Sázavou – città sul fiume Sázava e il suo centro storico | Europe Explorer",
    "description": "Scopri Žďár nad Sázavou: piazza della Repubblica, il Vecchio Municipio, la chiesa di San Procopio, la fortezza medievale, il museo regionale e il parco Farská humna.",
    "kicker": "Una città sulla Sázava nel cuore della Vysočina",
    "lead": "Žďár nad Sázavou è molto più di un nome su una carta ferroviaria. Il suo centro racconta una cittadina medievale, un antico municipio, una chiesa gotica, una fortezza e il fiume che ha modellato il paesaggio.",
    "support": "Esplora la piazza storica, le vecchie strade e le rive verdi della Sázava sulla mappa di Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Una città nata accanto a un guado sulla Sázava",
    "factLabel": "Lo sapevi?",
    "fact": "Žďár ottenne i diritti di città nel 1607. Il Vecchio Municipio ospita oggi un carillon di nove campane e una fontana che dialogano tra loro.",
    "imageAlt": "Vecchio Municipio e colonna della Santissima Trinità in piazza della Repubblica a Žďár nad Sázavou.",
    "back": "Torna in Cechia",
    "story": "Žďár nad Sázavou si sviluppò accanto a un passaggio sul fiume Sázava, in un paesaggio dove nel Medioevo si incontravano vie commerciali, artigianato e vita lungo l’acqua. L’insediamento crebbe nel XIII secolo in relazione a una comunità cistercense fondata nel 1252. La prima menzione scritta di Žďár come borgo mercantile risale al 1293 e i diritti di città arrivarono nel 1607. Oggi il centro storico si raccoglie attorno a piazza della Repubblica, dove sorge il Vecchio Municipio con la facciata neoclassica aggiunta nel XVIII secolo. Dopo un importante restauro, ha riaperto nell’autunno 2026 come spazio per visitatori, cultura e storia locale. Sulla facciata si trova un carillon di nove campane e davanti all’edificio una fontana richiama le cinque sorgenti dei fiumi della Vysočina. A pochi passi si innalza la chiesa di San Procopio, citata per la prima volta nel 1391 e ricostruita in stile tardo gotico nel XVI secolo. Accanto si conserva una fortezza medievale, uno degli edifici più antichi della città, oggi sede del Museo Regionale. La vicina Casa Mouček completa il percorso con una mostra permanente dedicata alla storia locale. Gran parte del centro storico fu trasformata profondamente nella seconda metà del Novecento, ma le vecchie viuzze, il colle della chiesa e gli angoli sopra il fiume raccontano ancora la storia dell’antico borgo. Per una passeggiata tranquilla si possono seguire le rive della Sázava o riposare nel parco Farská humna. Žďár è una città viva, dove il presente industriale incontra una memoria locale che si può scoprire camminando."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Žďár nad Sázavou – stad aan de Sázava met een historisch centrum | Europe Explorer",
    "description": "Ontdek Žďár nad Sázavou: het Plein van de Republiek, het Oude Stadhuis, de Sint-Prokopiuskerk, de middeleeuwse burcht, het streekmuseum en park Farská humna.",
    "kicker": "Een stad aan de Sázava in het hart van Vysočina",
    "lead": "Žďár nad Sázavou is meer dan een naam op een spoorwegkaart. Het centrum vertelt het verhaal van een middeleeuws stadje, een oud stadhuis, een gotische kerk, een voormalige burcht en de rivier die het landschap vormde.",
    "support": "Ontdek het historische plein, oude straatjes en de groene oevers van de Sázava op de kaart van Europe Explorer.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Een stad die ontstond bij een oversteek van de Sázava",
    "factLabel": "Wist je dat?",
    "fact": "Žďár kreeg in 1607 stadsrechten. Het Oude Stadhuis heeft tegenwoordig een klokkenspel met negen klokken en een fontein die samen klinken.",
    "imageAlt": "Het Oude Stadhuis en de Drievuldigheidszuil op het Plein van de Republiek in Žďár nad Sázavou.",
    "back": "Terug naar Tsjechië",
    "story": "Žďár nad Sázavou groeide bij een oversteek van de rivier de Sázava, in een landschap waar in de middeleeuwen handelsroutes, ambachten en het leven aan het water samenkwamen. De nederzetting ontwikkelde zich in de dertiende eeuw in verband met een cisterciënzergemeenschap die in 1252 werd gesticht. De eerste schriftelijke vermelding van Žďár als marktplaats dateert uit 1293; in 1607 kreeg de plaats stadsrechten. Het historische centrum ligt tegenwoordig rond het Plein van de Republiek, waar het Oude Stadhuis staat met zijn classicistische gevel uit de achttiende eeuw. Na een grote restauratie heropende het gebouw in de herfst van 2026 als plek voor bezoekers, cultuur en lokale geschiedenis. Aan de gevel hangt een klokkenspel met negen klokken en ervoor staat een fontein die verwijst naar vijf rivierbronnen in Vysočina. Op korte loopafstand staat de Sint-Prokopiuskerk, voor het eerst vermeld in 1391 en in de zestiende eeuw verbouwd in laatgotische stijl. Ernaast staat een middeleeuwse burcht, een van de oudste bewaard gebleven gebouwen van de stad, waarin nu het streekmuseum is gevestigd. Het nabijgelegen Mouček-huis voegt een permanente tentoonstelling over de stadsgeschiedenis toe. Een groot deel van het historische centrum veranderde ingrijpend in de tweede helft van de twintigste eeuw, maar oude straatjes, de kerkheuvel en kleine plekken boven de rivier vertellen nog steeds over het vroegere stadje. Voor een rustige wandeling kun je langs de Sázava lopen of uitrusten in park Farská humna. Žďár is een levende stad waar het industriële heden samengaat met een lokale geschiedenis die je al wandelend kunt ontdekken."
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

  const region = regionRegistry.regions.find(item => item.id === 'cz-vysocina')
  if (!region || region.record_status !== 'active' || !['source_implemented', 'published'].includes(region.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = SITE + '/' + lang + region.route
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: REGION[lang], item: regionUrl },
    { '@type': 'ListItem', position: 3, name: 'Žďár nad Sázavou', item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Žďár nad Sázavou', alternateName: ['Saar'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 49.562180, longitude: 15.940138 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region.route}">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Žďár nad Sázavou</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Žďár nad Sázavou</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="865" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${await destinationDiscoveryHtml(lang, 'cz-zdar-nad-sazavou')}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
