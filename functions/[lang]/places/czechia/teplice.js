import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import relationsData from '../../../../data/geography/relations-data.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/teplice'
const CENTER = { lat: '50.637778', lon: '13.825306', zoom: '16' }
const REPRESENTATIVE = { lat: 50.637778, lon: 13.825306 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/9/9e/Teplice_-_Z%C3%A1meck%C3%A9_n%C3%A1m%C4%9Bst%C3%AD_-_View_ESE_on_Morov%C3%BD_sloup_Nejsv%C4%9Bt%C4%9Bj%C5%A1%C3%AD_Trojice_-_Plague_Column_1719_by_Maty%C3%A1%C5%A1_Bernard_Braun.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Teplice_-_Z%C3%A1meck%C3%A9_n%C3%A1m%C4%9Bst%C3%AD_-_View_ESE_on_Morov%C3%BD_sloup_Nejsv%C4%9Bt%C5%A1%C3%AD_Trojice_-_Plague_Column_1719_by_Maty%C3%A1%C5%A1_Bernard_Braun.jpg',
  author: 'Txllxt TxllxT',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION = { cs: 'Severní Čechy', de: 'Nordböhmen', en: 'Northern Bohemia', es: 'Bohemia del Norte', fr: 'Bohême du Nord', it: 'Boemia settentrionale', nl: 'Noord-Bohemen' }
const COUNTRY = { cs: 'Česko', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Teplice – nejstarší lázně v Čechách a někdejší Malá Paříž | Europe Explorer",
    "description": "Objevte Teplice, historické lázeňské město s románskými kořeny, zámkem královny Judity, lázeňskou architekturou a příběhy Beethovena i polárníka Julia Payera.",
    "kicker": "Město teplých pramenů, císařů a umělců",
    "lead": "Teplice vyrostly kolem teplých minerálních pramenů a po staletí lákaly panovníky, skladatele i cestovatele. Historické lázeňské domy, zámecké náměstí a parky dodnes připomínají dobu, kdy se městu přezdívalo Malá Paříž.",
    "support": "Na mapě Europe Exploreru můžete projít lázeňské centrum, zámecký areál i další zajímavá místa pod Krušnými horami.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "U teplých vod vzniklo město, kam přijížděla Evropa",
    "story": "Příběh Teplic je spojený s vodou, která zde vyvěrá z hlubin země. Minerální prameny daly místu jméno i důvod, proč se sem lidé vraceli po mnoho staletí. Už nálezy keltských a římských mincí v jednom z pramenů připomínají dávné osídlení zdejší krajiny. Významný zlom přišel ve druhé polovině 12. století, kdy česká královna Judita založila „u vod teplých“ benediktinský klášter zasvěcený svatému Janu Křtiteli. Jeho románské pozůstatky jsou dodnes součástí zámeckého areálu, v němž dnes sídlí Regionální muzeum. Z klášterního zázemí se postupně vyvinulo šlechtické sídlo a Teplice se proměnily v proslulé lázeňské město. V 18. a 19. století sem přijížděli evropští panovníci, diplomaté, hudebníci a další osobnosti. Pobývali zde například Ludwig van Beethoven, Johann Wolfgang Goethe, Frédéric Chopin či Franz Liszt. Díky společenskému životu, promenádám, parkům a reprezentativním lázeňským domům získaly Teplice přezdívku Malá Paříž. Město má ale i výraznou stopu v dějinách objevování: narodil se zde Julius Payer, polárník a malíř, který se účastnil arktických výprav a proslul realistickými obrazy ledové krajiny. Nad městem se navíc zvedá Doubravská hora s pozůstatky pozdně gotického hradu, takže lázeňský výlet může pokračovat i za hranice historického centra.",
    "factLabel": "Věděli jste?",
    "fact": "Teplický rodák Julius Payer (1841–1915) byl polární badatel i malíř. Jeho jméno dnes připomíná mimo jiné Payerův ostrov a Payerův ledovec v Zemi Františka Josefa.",
    "imageAlt": "Morový sloup Nejsvětější Trojice z roku 1719 na Zámeckém náměstí v Teplicích",
    "back": "Zpět na Česko"
  },
  "de": {
    "locale": "de_DE",
    "title": "Teplitz – Böhmens ältester Kurort und das einstige Klein-Paris | Europe Explorer",
    "description": "Entdecken Sie Teplitz mit seiner alten Kurtradition, dem Schloss der Königin Judith, historischer Bäderarchitektur und den Geschichten von Beethoven und Julius Payer.",
    "kicker": "Eine Stadt der warmen Quellen, Kaiser und Künstler",
    "lead": "Teplitz entstand rund um warme Mineralquellen und zog über Jahrhunderte Herrscher, Komponisten und Reisende an. Historische Kurhäuser, der Schlossplatz und weitläufige Parks erinnern an die Zeit, als die Stadt Klein-Paris genannt wurde.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das Kurviertel, das Schlossensemble und weitere Orte am Fuß des Erzgebirges.",
    "cta": "Auf der Karte erkunden",
    "storyTitle": "An warmen Quellen entstand ein Treffpunkt Europas",
    "story": "Die Geschichte von Teplitz ist eng mit dem warmen Wasser verbunden, das hier aus der Tiefe der Erde aufsteigt. Die Mineralquellen gaben dem Ort seinen Namen und machten ihn über viele Jahrhunderte zu einem Ziel für Erholungssuchende. Keltische und römische Münzfunde in einer der Quellen erinnern an die lange Besiedlungsgeschichte der Umgebung. Ein wichtiger Wendepunkt kam in der zweiten Hälfte des 12. Jahrhunderts: Die böhmische Königin Judith gründete „bei den warmen Wassern“ ein Benediktinerinnenkloster zu Ehren Johannes des Täufers. Romanische Reste dieser Anlage gehören noch heute zum Schlosskomplex, in dem sich das Regionalmuseum befindet. Aus dem Kloster entwickelte sich später ein Adelssitz, während Teplitz zu einem berühmten Kurort wurde. Im 18. und 19. Jahrhundert kamen europäische Herrscher, Diplomaten, Musiker und andere prominente Gäste hierher. Unter ihnen waren Ludwig van Beethoven, Johann Wolfgang Goethe, Frédéric Chopin und Franz Liszt. Mit gesellschaftlichem Leben, Promenaden, Parks und repräsentativen Kurhäusern erhielt die Stadt den Beinamen Klein-Paris. Teplitz besitzt auch eine Verbindung zur Geschichte der Polarforschung: Hier wurde Julius Payer geboren, ein Polarforscher und Maler, der an Arktisexpeditionen teilnahm und für seine realistischen Darstellungen der Eislandschaften bekannt wurde. Über der Stadt erhebt sich außerdem der Doubravská hora mit den Resten einer spätgotischen Burg – ein Ausflug in die Kurstadt lässt sich so leicht um einen Blick in die umliegende Landschaft erweitern.",
    "factLabel": "Schon gewusst?",
    "fact": "Der in Teplitz geborene Julius Payer (1841–1915) war Polarforscher und Maler. In Franz-Josef-Land erinnern unter anderem die Payer-Insel und der Payer-Eisberg an seinen Namen.",
    "imageAlt": "Die Dreifaltigkeitssäule von 1719 auf dem Schlossplatz in Teplitz",
    "back": "Zurück nach Tschechien"
  },
  "en": {
    "locale": "en_US",
    "title": "Teplice – the Czech lands’ oldest spa town and former Little Paris | Europe Explorer",
    "description": "Discover Teplice, a historic spa town shaped by thermal springs, Queen Judith’s monastery, elegant spa architecture and visitors such as Beethoven and polar explorer Julius Payer.",
    "kicker": "A town of warm springs, emperors and artists",
    "lead": "Teplice grew around warm mineral springs and attracted rulers, composers and travellers for centuries. Historic spa houses, the castle square and leafy parks still evoke the era when the town was nicknamed Little Paris.",
    "support": "Explore the spa quarter, the castle complex and other places beneath the Ore Mountains on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "A meeting place for Europe grew around warm springs",
    "story": "The story of Teplice begins with the warm water rising from deep underground. Its mineral springs gave the town its name and drew visitors over many centuries. Celtic and Roman coins found in one of the springs point to the long human history of this landscape. A defining chapter began in the second half of the 12th century, when Queen Judith of Bohemia founded a Benedictine convent „by the warm waters“, dedicated to St John the Baptist. Romanesque remains of the monastery survive within the castle complex, which now houses the Regional Museum. The religious foundation later developed into an aristocratic residence, while Teplice became a celebrated spa town. During the 18th and 19th centuries, European rulers, diplomats, musicians and other notable guests travelled here. Among them were Ludwig van Beethoven, Johann Wolfgang Goethe, Frédéric Chopin and Franz Liszt. With its social life, promenades, parks and grand spa buildings, Teplice earned the nickname Little Paris. The town also has a remarkable connection to polar exploration: Julius Payer, the explorer and painter who took part in Arctic expeditions and became known for his realistic depictions of polar landscapes, was born here. Above the town, the hill of Doubravská hora preserves the remains of a late-Gothic castle, offering another perspective on the landscape beyond the historic spa centre.",
    "factLabel": "Did you know?",
    "fact": "Julius Payer (1841–1915), born in Teplice, was both a polar explorer and a painter. Payer Island and Payer Iceberg in Franz Josef Land are among the places that bear his name.",
    "imageAlt": "The 1719 Holy Trinity Plague Column on Castle Square in Teplice",
    "back": "Back to Czechia"
  },
  "es": {
    "locale": "es_ES",
    "title": "Teplice – la ciudad balnearia más antigua de Bohemia y la antigua Pequeña París | Europe Explorer",
    "description": "Descubre Teplice, ciudad balnearia histórica de manantiales termales, el castillo vinculado a la reina Judith y las visitas de Beethoven y del explorador polar Julius Payer.",
    "kicker": "Una ciudad de aguas termales, emperadores y artistas",
    "lead": "Teplice creció alrededor de manantiales minerales cálidos y durante siglos atrajo a gobernantes, compositores y viajeros. Sus edificios balnearios, la plaza del castillo y los parques recuerdan la época en que se la conocía como la Pequeña París.",
    "support": "Explora en el mapa de Europe Explorer el barrio balneario, el conjunto del castillo y otros lugares al pie de los Montes Metálicos.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Una ciudad europea nació junto a las aguas cálidas",
    "story": "La historia de Teplice está ligada al agua caliente que brota de las profundidades. Sus manantiales minerales dieron nombre al lugar y atrajeron visitantes durante muchos siglos. Las monedas celtas y romanas halladas en uno de los manantiales recuerdan la larga presencia humana en este paisaje. Un capítulo decisivo comenzó en la segunda mitad del siglo XII, cuando la reina Judith de Bohemia fundó un convento benedictino „junto a las aguas cálidas“, dedicado a san Juan Bautista. Los restos románicos del monasterio siguen formando parte del conjunto del castillo, donde hoy se encuentra el Museo Regional. La fundación religiosa se transformó más tarde en residencia nobiliaria y Teplice se convirtió en una célebre ciudad balnearia. Durante los siglos XVIII y XIX llegaron gobernantes europeos, diplomáticos, músicos y otras personalidades. Entre sus visitantes estuvieron Ludwig van Beethoven, Johann Wolfgang Goethe, Frédéric Chopin y Franz Liszt. La vida social, los paseos, los parques y los elegantes edificios termales dieron a la ciudad el apodo de Pequeña París. Teplice también está vinculada a la historia de la exploración polar: aquí nació Julius Payer, explorador y pintor que participó en expediciones árticas y destacó por sus representaciones realistas de los paisajes helados. Sobre la ciudad se alza además la colina de Doubravská hora, donde se conservan restos de un castillo gótico tardío; así, la visita al centro balneario puede continuar hacia el paisaje que lo rodea.",
    "factLabel": "¿Sabías que…?",
    "fact": "Julius Payer (1841–1915), nacido en Teplice, fue explorador polar y pintor. La isla Payer y el iceberg Payer, en la Tierra de Francisco José, llevan su nombre.",
    "imageAlt": "La columna de la Santísima Trinidad de 1719 en la plaza del Castillo de Teplice",
    "back": "Volver a Chequia"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Teplice – la plus ancienne ville thermale de Bohême, autrefois la Petite Paris | Europe Explorer",
    "description": "Découvrez Teplice, ville thermale historique marquée par ses sources chaudes, le monastère de la reine Judith et les séjours de Beethoven et de l’explorateur Julius Payer.",
    "kicker": "Une ville de sources chaudes, d’empereurs et d’artistes",
    "lead": "Teplice s’est développée autour de sources minérales chaudes et a attiré pendant des siècles souverains, compositeurs et voyageurs. Ses maisons de cure, la place du château et ses parcs évoquent encore l’époque où la ville était surnommée la Petite Paris.",
    "support": "Explorez sur la carte Europe Explorer le quartier thermal, le château et les lieux remarquables au pied des monts Métallifères.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Une ville au cœur de l’Europe autour des eaux chaudes",
    "story": "L’histoire de Teplice est indissociable de l’eau chaude qui jaillit des profondeurs. Ses sources minérales ont donné son nom à la ville et attiré des visiteurs pendant de nombreux siècles. Des monnaies celtes et romaines découvertes dans l’une des sources témoignent de l’ancienneté de la présence humaine dans ce paysage. Un tournant important survint dans la seconde moitié du XIIe siècle, lorsque la reine Judith de Bohême fonda un couvent bénédictin „près des eaux chaudes“, dédié à saint Jean-Baptiste. Les vestiges romans du monastère font toujours partie du château, qui abrite aujourd’hui le musée régional. La fondation religieuse devint ensuite une résidence aristocratique, tandis que Teplice s’affirma comme une célèbre ville thermale. Aux XVIIIe et XIXe siècles, souverains européens, diplomates, musiciens et autres personnalités vinrent séjourner ici. Parmi eux figuraient Ludwig van Beethoven, Johann Wolfgang Goethe, Frédéric Chopin et Franz Liszt. La vie mondaine, les promenades, les parcs et les grands établissements thermaux valurent à la ville le surnom de Petite Paris. Teplice possède également un lien remarquable avec l’exploration polaire : Julius Payer, explorateur et peintre ayant participé à des expéditions arctiques et connu pour ses représentations réalistes des paysages glacés, y est né. Au-dessus de la ville, la colline de Doubravská hora conserve les vestiges d’un château gothique tardif et offre une autre manière de découvrir les environs du centre thermal.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Né à Teplice, Julius Payer (1841–1915) fut explorateur polaire et peintre. L’île Payer et l’iceberg Payer, dans la Terre François-Joseph, portent notamment son nom.",
    "imageAlt": "La colonne de la Sainte-Trinité de 1719 sur la place du Château à Teplice",
    "back": "Retour en Tchéquie"
  },
  "it": {
    "locale": "it_IT",
    "title": "Teplice – la più antica città termale della Boemia, un tempo Piccola Parigi | Europe Explorer",
    "description": "Scopri Teplice, città termale storica nata attorno alle sorgenti calde, con il castello legato alla regina Giuditta e le visite di Beethoven e dell’esploratore Julius Payer.",
    "kicker": "Una città di sorgenti calde, imperatori e artisti",
    "lead": "Teplice si sviluppò intorno a sorgenti minerali calde e per secoli attirò sovrani, compositori e viaggiatori. Gli edifici termali storici, la piazza del castello e i parchi ricordano ancora l’epoca in cui la città era soprannominata Piccola Parigi.",
    "support": "Esplora sulla mappa di Europe Explorer il quartiere termale, il complesso del castello e altri luoghi ai piedi dei Monti Metalliferi.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Una città europea nata intorno alle acque calde",
    "story": "La storia di Teplice è legata all’acqua calda che sgorga dalle profondità della terra. Le sorgenti minerali diedero il nome al luogo e attirarono visitatori per molti secoli. Monete celtiche e romane ritrovate in una delle sorgenti testimoniano l’antica presenza umana in questo paesaggio. Una svolta importante arrivò nella seconda metà del XII secolo, quando la regina Giuditta di Boemia fondò un convento benedettino „presso le acque calde“, dedicato a san Giovanni Battista. I resti romanici del monastero fanno ancora parte del complesso del castello, che oggi ospita il Museo Regionale. La fondazione religiosa si trasformò in seguito in residenza aristocratica, mentre Teplice divenne una rinomata città termale. Nei secoli XVIII e XIX vi giunsero sovrani europei, diplomatici, musicisti e altre personalità. Tra gli ospiti figuravano Ludwig van Beethoven, Johann Wolfgang Goethe, Frédéric Chopin e Franz Liszt. La vita mondana, le passeggiate, i parchi e i grandi edifici termali valsero alla città il soprannome di Piccola Parigi. Teplice ha anche un legame speciale con la storia dell’esplorazione polare: qui nacque Julius Payer, esploratore e pittore che partecipò a spedizioni artiche e divenne noto per le sue rappresentazioni realistiche dei paesaggi ghiacciati. Sopra la città si trova inoltre la collina di Doubravská hora, con i resti di un castello tardogotico, che offre un’altra prospettiva sul territorio oltre il centro termale.",
    "factLabel": "Lo sapevi?",
    "fact": "Julius Payer (1841–1915), nato a Teplice, fu esploratore polare e pittore. L’isola Payer e l’iceberg Payer nella Terra di Francesco Giuseppe portano il suo nome.",
    "imageAlt": "La colonna della Santissima Trinità del 1719 in piazza del Castello a Teplice",
    "back": "Torna in Cechia"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Teplice – de oudste kuurstad van Bohemen en het vroegere Klein Parijs | Europe Explorer",
    "description": "Ontdek Teplice, een historische kuurstad met warme bronnen, het kasteel van koningin Judith en verhalen over Beethoven en poolreiziger Julius Payer.",
    "kicker": "Een stad van warme bronnen, keizers en kunstenaars",
    "lead": "Teplice groeide rond warme mineraalbronnen en trok eeuwenlang vorsten, componisten en reizigers aan. Historische kuurhuizen, het kasteelplein en groene parken herinneren aan de tijd waarin de stad Klein Parijs werd genoemd.",
    "support": "Verken op de Europe Explorer-kaart het kuurgebied, het kasteelcomplex en andere bijzondere plekken aan de voet van het Ertsgebergte.",
    "cta": "Verken op de kaart",
    "storyTitle": "Een Europese ontmoetingsplaats bij warm water",
    "story": "De geschiedenis van Teplice is verbonden met het warme water dat diep uit de aarde omhoogkomt. De mineraalbronnen gaven de plaats haar naam en trokken eeuwenlang bezoekers aan. Keltische en Romeinse munten die in een van de bronnen zijn gevonden, herinneren aan de lange menselijke geschiedenis van dit landschap. Een belangrijk keerpunt kwam in de tweede helft van de twaalfde eeuw, toen de Boheemse koningin Judith „bij de warme wateren“ een benedictinessenklooster stichtte ter ere van Johannes de Doper. Romaanse resten van het klooster maken nog altijd deel uit van het kasteelcomplex, waar tegenwoordig het Regionaal Museum is gevestigd. De religieuze stichting werd later een adellijke residentie, terwijl Teplice uitgroeide tot een beroemde kuurstad. In de achttiende en negentiende eeuw kwamen Europese vorsten, diplomaten, musici en andere bekende gasten naar de stad. Onder hen waren Ludwig van Beethoven, Johann Wolfgang Goethe, Frédéric Chopin en Franz Liszt. Het sociale leven, de promenades, parken en statige kuurgebouwen bezorgden Teplice de bijnaam Klein Parijs. De stad heeft ook een bijzondere band met de poolgeschiedenis: Julius Payer, ontdekkingsreiziger en schilder die deelnam aan Arctische expedities en bekend werd om zijn realistische ijslandschappen, werd hier geboren. Boven de stad ligt bovendien de heuvel Doubravská hora met de resten van een laatgotisch kasteel, een mooie aanleiding om het kuurcentrum te combineren met een uitstap in de omgeving.",
    "factLabel": "Wist je dat?",
    "fact": "Julius Payer (1841–1915), geboren in Teplice, was poolreiziger en schilder. Onder meer Payer Island en Payer Iceberg in Franz Jozefland zijn naar hem genoemd.",
    "imageAlt": "De Drievuldigheidszuil uit 1719 op het Kasteelplein in Teplice",
    "back": "Terug naar Tsjechië"
  }
}
const RELATED_COPY = {
cs:{heading:'Pokračujte v objevování Evropy',intro:'Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.'},
de:{heading:'Europa weiter entdecken',intro:'Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung – unabhängig von Regional- und Staatsgrenzen.'},
en:{heading:'Keep exploring Europe',intro:'The eight closest other destinations by straight-line distance, regardless of regional or national borders.'},
es:{heading:'Sigue descubriendo Europa',intro:'Los otros ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.'},
fr:{heading:'Continuez à explorer l’Europe',intro:'Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.'},
it:{heading:'Continua a esplorare l’Europa',intro:'Le altre otto destinazioni più vicine in linea d’aria, senza considerare i confini regionali o nazionali.'},
nl:{heading:'Ontdek verder in Europa',intro:'De acht dichtstbijzijnde andere bestemmingen in vogelvlucht, ongeacht regionale of landsgrenzen.'}
}
const DISTANCE = { cs:'přibližně', de:'ca.', en:'approx.', es:'aprox.', fr:'env.', it:'circa', nl:'ca.' }
const TYPE = {
cs:{city:'město',landmark:'památka',historic_area:'historická oblast',museum:'muzeum',natural_place:'přírodní místo',other:'destinace'},
de:{city:'Stadt',landmark:'Sehenswürdigkeit',historic_area:'historisches Gebiet',museum:'Museum',natural_place:'Naturgebiet',other:'Reiseziel'},
en:{city:'city',landmark:'landmark',historic_area:'historic area',museum:'museum',natural_place:'natural place',other:'destination'},
es:{city:'ciudad',landmark:'monumento',historic_area:'zona histórica',museum:'museo',natural_place:'espacio natural',other:'destino'},
fr:{city:'ville',landmark:'monument',historic_area:'quartier historique',museum:'musée',natural_place:'site naturel',other:'destination'},
it:{city:'città',landmark:'monumento',historic_area:'area storica',museum:'museo',natural_place:'luogo naturale',other:'destinazione'},
nl:{city:'stad',landmark:'bezienswaardigheid',historic_area:'historisch gebied',museum:'museum',natural_place:'natuurgebied',other:'bestemming'}
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view:'map', country:'CZ', lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang })
  return '/?' + params.toString()
}
function relatedHtml(lang) {
  const copy = RELATED_COPY[lang]
  const links = relationsData.relations?.['cz-teplice']?.[lang] ?? []
  if (!copy || !links.length) return ''
  const cards = links.map(item => {
    const type = TYPE[lang][item.type] || TYPE[lang].other
    return '<a class="related-card" href="/' + lang + escapeHtml(item.route) + '"><strong>' + escapeHtml(item.name) + '</strong><span>' + escapeHtml(type) + '</span><small>' + escapeHtml(DISTANCE[lang]) + ' ' + item.distance_km + ' km</small></a>'
  }).join('')
  return '<section class="related" aria-labelledby="related-title"><div class="related-inner"><h2 id="related-title">' + escapeHtml(copy.heading) + '</h2><p class="related-intro">' + escapeHtml(copy.intro) + '</p><div class="related-grid">' + cards + '</div></div></section>'
}
export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status:404, headers:{'content-type':'text/plain; charset=utf-8'} })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const region = regionRegistry.regions.find(item => item.id === 'cz-north-bohemia')
  const regionIsLinkable = region && region.record_status === 'active' && ['source_implemented','published'].includes(region.publication_status) && region.source_file && region.route && region.supported_languages.includes(lang)
  const regionUrl = regionIsLinkable ? SITE + '/' + lang + region.route : null
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type':'ListItem', position:1, name:COUNTRY[lang], item:SITE + '/' + lang + '/places/czechia' },
    ...(regionIsLinkable ? [{ '@type':'ListItem', position:2, name:REGION[lang], item:regionUrl }] : []),
    { '@type':'ListItem', position:regionIsLinkable ? 3 : 2, name:'Teplice', item:canonical }
  ]
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Teplice', alternateName:['Teplitz','Teplitz-Schönau'], containedInPlace:{ '@type':'AdministrativeArea', name:'Ústecký kraj, Czechia' }, description:t.description, url:canonical, geo:{ '@type':'GeoCoordinates', latitude:REPRESENTATIVE.lat, longitude:REPRESENTATIVE.lon } },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:breadcrumbItems }
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.related{padding:38px clamp(22px,5.5vw,90px) 54px;border-top:1px solid #263647}.related-inner{max-width:1180px;margin:0 auto}.related h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:0 0 10px}.related-intro{color:#aab8c2;line-height:1.7;margin:0 0 22px}.related-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.related-card{display:block;padding:18px;border:1px solid #34495b;border-radius:10px;background:#142437;color:#eef2f4;text-decoration:none;min-width:0}.related-card strong{display:block;margin-bottom:7px}.related-card span{display:block;color:#aab8c2;font-size:13px;line-height:1.55}.related-card small{display:block;margin-top:12px;color:#e5a45f;font:11px monospace}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}.related-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.related-grid{grid-template-columns:1fr}}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:520px){.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span>${regionIsLinkable ? '<a href="/' + lang + region.route + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span>' : ''}<span aria-current="page">Teplice</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Teplice</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3934" height="5902" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${relatedHtml(lang)}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'} })
}
