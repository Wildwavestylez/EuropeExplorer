import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/jablonec-nad-nisou'
const CENTER = { lat: '50.72405', lon: '15.17045', zoom: '16' }
const REPRESENTATIVE = { lat: 50.72405, lon: 15.17045 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Jablonec_nad_Nisou_-_M%C3%ADrov%C3%A9_n%C3%A1m%C4%9Bst%C3%AD_s_novou_radnic%C3%AD_%28prosinec_2018%29_%281%29.jpg/1280px-Jablonec_nad_Nisou_-_M%C3%ADrov%C3%A9_n%C3%A1m%C4%9Bst%C3%AD_s_novou_radnic%C3%AD_%28prosinec_2018%29_%281%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Jablonec_nad_Nisou_-_M%C3%ADrov%C3%A9_n%C3%A1m%C4%9Bst%C3%AD_s_novou_radnic%C3%AD_%28prosinec_2018%29_%281%29.jpg',
  author: 'MartinVeselka',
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
    "title": "Jablonec nad Nisou – město skla, bižuterie a Jizerských hor | Europe Explorer",
    "description": "Objevte Jablonec nad Nisou, světové centrum skla a bižuterie. Poznejte novou radnici, příběh jabloneckého zboží, sklářské muzeum i přehradu Mšeno.",
    "kicker": "Město, jehož skleněný lesk putoval z Jizerských hor do celého světa",
    "lead": "Jablonec nad Nisou vyrostl v zelené kotlině pod Jizerskými horami. Z někdejší sklářské osady se během několika staletí proměnil v průmyslové město, jehož sklo a bižuterie získaly světové jméno.",
    "support": "Na mapě Europe Exploreru můžete objevovat historické centrum, architekturu, muzea i přehradu Mšeno a další místa v okolí.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od sklářské osady k městu, které znala světová móda",
    "story": "První písemná zmínka o Jablonci pochází z roku 1356. Středověká osada však neměla dlouhého trvání: roku 1469 ji vypálila vojska lužických protivníků krále Jiřího z Poděbrad a místo na čas zaniklo. Nový rozvoj přinesla kolonizace Jizerských hor v 16. století. Do kraje bohatého na dřevo, vodu a písek přicházeli sklářští odborníci z Novoborska a Krušnohoří a zakládali hutě, jejichž výrobky postupně získávaly stále širší odbytiště. V 18. století se ke sklu přidala bižuterie. Korálky, knoflíky, skleněné kameny a další drobné ozdoby se staly žádaným exportním zbožím a jméno „jablonecké zboží“ se rozšířilo po Evropě i za její hranice. Roku 1808 byl Jablonec povýšen na městys a 28. března 1866 na město. Obchodní prosperita se promítla do prudkého stavebního rozvoje: historismus, secese i funkcionalismus dnes vytvářejí překvapivě pestrou podobu centra. Jednou z dominant je Nová radnice na Mírovém náměstí, dokončená roku 1933 podle návrhu architekta Karla Wintera. Příběh zdejšího řemesla uchovává Státní muzeum skla a bižuterie. Jeho počátky sahají k první stálé expozici otevřené roku 1904 a dnešní sbírky zahrnují přibližně dvanáct milionů předmětů. Jablonec má i svou vodní tvář: přehrada Mšeno, které se přezdívá Jablonecké moře, vznikla na začátku 20. století jako technické vodní dílo a dnes patří k oblíbeným místům odpočinku. Město tak spojuje průmyslové dědictví světového významu s horskou krajinou, která začíná téměř za jeho posledními domy.",
    "factLabel": "Věděli jste?",
    "fact": "První stálá expozice jabloneckého muzea byla otevřena už v roce 1904. Dnešní sbírkový fond Státního muzea skla a bižuterie čítá přibližně 12 milionů unikátních předmětů.",
    "imageAlt": "Nová radnice na Mírovém náměstí v Jablonci nad Nisou za zimního večera",
    "back": "Zpět na Česko"
  },
  "de": {
    "locale": "de_DE",
    "title": "Jablonec nad Nisou (Gablonz) – Stadt des Glases, Schmucks und Isergebirges | Europe Explorer",
    "description": "Entdecken Sie Jablonec nad Nisou: weltbekannt für Glas und Modeschmuck, mit dem Neuen Rathaus, dem Glasmuseum und dem Mšeno-Stausee.",
    "kicker": "Eine Stadt, deren gläserner Glanz aus dem Isergebirge in die Welt gelangte",
    "lead": "Jablonec nad Nisou liegt in einem grünen Talkessel am Fuß des Isergebirges. Aus einer Glasmachersiedlung entwickelte sich eine Industriestadt, deren Glas und Modeschmuck weltweit bekannt wurden.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, Architektur, Museen, den Mšeno-Stausee und weitere Orte der Umgebung.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Von der Glasmachersiedlung zur Stadt der Weltmode",
    "story": "Die erste schriftliche Erwähnung von Jablonec stammt aus dem Jahr 1356. Die mittelalterliche Siedlung bestand jedoch nicht dauerhaft: 1469 wurde sie von Truppen der Lausitzer Gegner König Georgs von Podiebrad niedergebrannt und zeitweise aufgegeben. Einen neuen Aufschwung brachte die Besiedlung des Isergebirges im 16. Jahrhundert. Glasmacher aus der Region Nový Bor und dem Erzgebirge kamen in das wald-, wasser- und sandreiche Gebiet und gründeten Glashütten. Im 18. Jahrhundert kam zum Glas der Modeschmuck hinzu. Perlen, Knöpfe, Glassteine und andere Zierwaren wurden zu gefragten Exportartikeln; der Begriff „Gablonzer Waren“ verbreitete sich in Europa und darüber hinaus. 1808 wurde Jablonec zum Marktflecken erhoben, am 28. März 1866 erhielt es Stadtrecht. Der wirtschaftliche Erfolg prägte auch das Stadtbild: Historismus, Jugendstil und Funktionalismus bilden bis heute ein vielfältiges architektonisches Ensemble. Zu den markanten Bauwerken gehört das Neue Rathaus am Friedensplatz, das 1933 nach Plänen des Architekten Karl Winter fertiggestellt wurde. Die Geschichte des örtlichen Handwerks bewahrt das Staatliche Museum für Glas und Schmuck. Seine Anfänge reichen bis zur Eröffnung der ersten Dauerausstellung im Jahr 1904 zurück; heute umfassen die Sammlungen rund zwölf Millionen Objekte. Auch Wasser gehört zum Stadtbild: Der Mšeno-Stausee, von Einheimischen „Gablonzer Meer“ genannt, entstand zu Beginn des 20. Jahrhunderts als wasserbauliches Schutzbauwerk und ist heute ein beliebtes Erholungsgebiet. So verbindet Jablonec ein international bedeutendes industrielles Erbe mit der Berglandschaft des Isergebirges, die direkt vor den Toren der Stadt beginnt.",
    "factLabel": "Schon gewusst?",
    "fact": "Die erste Dauerausstellung des Museums in Jablonec wurde bereits 1904 eröffnet. Die Sammlungen des Staatlichen Museums für Glas und Schmuck umfassen heute rund zwölf Millionen einzigartige Objekte.",
    "imageAlt": "Das Neue Rathaus am Friedensplatz in Jablonec nad Nisou an einem winterlichen Abend",
    "back": "Zurück nach Tschechien"
  },
  "en": {
    "locale": "en_US",
    "title": "Jablonec nad Nisou – the Czech city of glass, jewellery and the Jizera Mountains | Europe Explorer",
    "description": "Explore Jablonec nad Nisou, a world-renowned centre of glass and costume jewellery, with its New Town Hall, glass museum and Mšeno Reservoir.",
    "kicker": "A city whose glass brilliance travelled from the Jizera Mountains around the world",
    "lead": "Jablonec nad Nisou grew in a green basin beneath the Jizera Mountains. A former glassmaking settlement developed into an industrial city whose glass and costume jewellery became known across the world.",
    "support": "Explore the historic centre, architecture, museums, Mšeno Reservoir and other nearby places on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "From a glassmaking settlement to a city of global fashion",
    "story": "The first written record of Jablonec dates from 1356. The medieval settlement did not last uninterrupted: in 1469 it was burned by Lusatian forces opposing King George of Poděbrady and was abandoned for a time. A new period of growth began with the colonisation of the Jizera Mountains in the 16th century. Glassmaking specialists from the Nový Bor region and the Ore Mountains came to an area rich in timber, water and sand, establishing glassworks whose products gradually reached wider markets. In the 18th century, costume jewellery joined glass as a major local craft. Beads, buttons, glass stones and other ornaments became sought-after exports, and the name “Gablonz goods” became familiar across Europe and beyond. Jablonec was elevated to township status in 1808 and became a town on 28 March 1866. Its commercial success transformed the built environment: historicist, Art Nouveau and functionalist architecture now give the centre a remarkably varied character. One of its landmarks is the New Town Hall on Mírové Square, completed in 1933 to a design by architect Karl Winter. The story of local craftsmanship is preserved by the State Museum of Glass and Jewellery. Its beginnings date back to the first permanent exhibition, opened in 1904, and its collections now contain around twelve million objects. Water has also shaped the city. Mšeno Reservoir, affectionately known as the “Jablonec Sea”, was built in the early 20th century as an important water-management and flood-protection structure; today it is a favourite place for recreation. Jablonec brings together an industrial heritage of international significance and the mountain landscape of the Jizera Mountains, which begins just beyond the city streets.",
    "factLabel": "Did you know?",
    "fact": "The museum’s first permanent exhibition opened in 1904. Today, the State Museum of Glass and Jewellery holds a collection of around 12 million unique objects.",
    "imageAlt": "The New Town Hall on Mírové Square in Jablonec nad Nisou on a winter evening",
    "back": "Back to Czechia"
  },
  "es": {
    "locale": "es_ES",
    "title": "Jablonec nad Nisou – la ciudad checa del vidrio, la bisutería y los montes Jizera | Europe Explorer",
    "description": "Descubre Jablonec nad Nisou, célebre por su vidrio y bisutería, con el Ayuntamiento Nuevo, el museo del vidrio y el embalse de Mšeno.",
    "kicker": "Una ciudad cuyo brillo de cristal viajó desde los montes Jizera al mundo entero",
    "lead": "Jablonec nad Nisou creció en una cuenca verde al pie de los montes Jizera. Un antiguo asentamiento de vidrieros se transformó en una ciudad industrial cuyo vidrio y bisutería alcanzaron fama internacional.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, la arquitectura, los museos, el embalse de Mšeno y otros lugares cercanos.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De asentamiento vidriero a ciudad de la moda internacional",
    "story": "La primera mención escrita de Jablonec data de 1356. Sin embargo, el asentamiento medieval no tuvo una continuidad tranquila: en 1469 fue incendiado por tropas de los adversarios lusacios del rey Jorge de Poděbrady y quedó temporalmente abandonado. Su nuevo desarrollo comenzó con la colonización de los montes Jizera en el siglo XVI. Especialistas vidrieros de la región de Nový Bor y de los Montes Metálicos llegaron a una zona rica en madera, agua y arena, donde fundaron talleres y hornos de vidrio. En el siglo XVIII, la bisutería se sumó a la producción de vidrio. Cuentas, botones, piedras de cristal y otros adornos se convirtieron en productos de exportación muy solicitados; el nombre de «artículos de Gablonz» se difundió por Europa y más allá. Jablonec obtuvo el rango de municipio en 1808 y el de ciudad el 28 de marzo de 1866. La prosperidad comercial transformó también su arquitectura: el historicismo, el modernismo y el funcionalismo conviven en un centro urbano de gran variedad. Uno de sus edificios emblemáticos es el Ayuntamiento Nuevo, en la plaza Mírové, terminado en 1933 según el proyecto del arquitecto Karl Winter. La historia de la artesanía local se conserva en el Museo Estatal del Vidrio y la Bisutería. Sus orígenes se remontan a la primera exposición permanente, inaugurada en 1904, y hoy sus colecciones reúnen alrededor de doce millones de objetos. El agua también forma parte de la identidad urbana. El embalse de Mšeno, conocido cariñosamente como el «mar de Jablonec», se construyó a comienzos del siglo XX como una importante obra hidráulica y de protección contra inundaciones; hoy es un popular espacio recreativo. Jablonec combina así un patrimonio industrial de alcance internacional con el paisaje montañoso de los Jizera, que comienza prácticamente al final de sus calles.",
    "factLabel": "¿Sabías que…?",
    "fact": "La primera exposición permanente del museo abrió sus puertas en 1904. Hoy, el Museo Estatal del Vidrio y la Bisutería conserva alrededor de 12 millones de objetos únicos.",
    "imageAlt": "El Ayuntamiento Nuevo en la plaza Mírové de Jablonec nad Nisou durante una tarde invernal",
    "back": "Volver a Chequia"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Jablonec nad Nisou – la ville du verre, de la bijouterie et des monts Jizera | Europe Explorer",
    "description": "Découvrez Jablonec nad Nisou, célèbre pour son verre et sa bijouterie fantaisie, avec son nouvel hôtel de ville, son musée et le réservoir de Mšeno.",
    "kicker": "Une ville dont l’éclat du verre a voyagé des monts Jizera jusqu’au monde entier",
    "lead": "Jablonec nad Nisou s’est développée dans une vallée verdoyante au pied des monts Jizera. D’un ancien village de verriers, elle est devenue une ville industrielle dont le verre et la bijouterie fantaisie ont acquis une renommée internationale.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, l’architecture, les musées, le réservoir de Mšeno et les environs.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Du village de verriers à la ville de la mode internationale",
    "story": "La première mention écrite de Jablonec date de 1356. Le village médiéval ne connut toutefois pas une existence continue : en 1469, il fut incendié par les troupes des adversaires lusaciens du roi Georges de Poděbrady et resta quelque temps abandonné. Un nouvel essor commença avec la colonisation des monts Jizera au XVIe siècle. Des maîtres verriers de la région de Nový Bor et des monts Métallifères s’installèrent dans cette région riche en bois, en eau et en sable, où ils fondèrent des verreries. Au XVIIIe siècle, la bijouterie fantaisie vint compléter la production de verre. Perles, boutons, pierres de verre et autres ornements devinrent des produits d’exportation recherchés ; le nom de « produits de Gablonz » se répandit dans toute l’Europe et au-delà. Jablonec fut élevée au rang de bourg en 1808, puis au rang de ville le 28 mars 1866. La prospérité commerciale transforma également son paysage urbain : historicisme, Art nouveau et fonctionnalisme composent aujourd’hui un centre à l’architecture très variée. L’un de ses monuments majeurs est le Nouvel Hôtel de Ville, sur la place Mírové, achevé en 1933 d’après les plans de l’architecte Karl Winter. L’histoire de l’artisanat local est préservée par le Musée national du verre et de la bijouterie. Ses origines remontent à l’ouverture de sa première exposition permanente en 1904 ; ses collections comptent aujourd’hui environ douze millions d’objets. L’eau fait aussi partie de l’identité de la ville. Le réservoir de Mšeno, affectueusement surnommé la « mer de Jablonec », fut construit au début du XXe siècle comme ouvrage hydraulique et de protection contre les crues ; il est aujourd’hui un lieu de loisirs très apprécié. Jablonec associe ainsi un patrimoine industriel de portée internationale aux paysages des monts Jizera, qui commencent presque au bout de ses rues.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La première exposition permanente du musée a ouvert en 1904. Aujourd’hui, le Musée national du verre et de la bijouterie conserve environ 12 millions d’objets uniques.",
    "imageAlt": "Le Nouvel Hôtel de Ville sur la place Mírové à Jablonec nad Nisou lors d’une soirée d’hiver",
    "back": "Retour en Tchéquie"
  },
  "it": {
    "locale": "it_IT",
    "title": "Jablonec nad Nisou – la città del vetro, della bigiotteria e dei monti Jizera | Europe Explorer",
    "description": "Scopri Jablonec nad Nisou, famosa nel mondo per il vetro e la bigiotteria, con il Nuovo Municipio, il museo e il bacino di Mšeno.",
    "kicker": "Una città il cui splendore di vetro ha viaggiato dai monti Jizera in tutto il mondo",
    "lead": "Jablonec nad Nisou è cresciuta in una conca verde ai piedi dei monti Jizera. Da antico insediamento di vetrai si è trasformata in una città industriale, famosa nel mondo per il vetro e la bigiotteria.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico, l’architettura, i musei, il bacino di Mšeno e i luoghi vicini.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Da villaggio di vetrai a città della moda internazionale",
    "story": "La prima menzione scritta di Jablonec risale al 1356. L’insediamento medievale, tuttavia, non ebbe una storia ininterrotta: nel 1469 fu incendiato dalle truppe lusaziane avversarie del re Giorgio di Poděbrady e rimase temporaneamente abbandonato. Una nuova fase di sviluppo iniziò con la colonizzazione dei monti Jizera nel XVI secolo. Maestri vetrai provenienti dalla regione di Nový Bor e dai Monti Metalliferi raggiunsero una zona ricca di legname, acqua e sabbia, dove fondarono vetrerie. Nel XVIII secolo al vetro si affiancò la produzione di bigiotteria. Perline, bottoni, pietre di vetro e altri ornamenti divennero prodotti d’esportazione molto richiesti; il nome «merci di Gablonz» si diffuse in tutta Europa e oltre. Nel 1808 Jablonec fu elevata al rango di borgo e il 28 marzo 1866 ottenne lo status di città. La prosperità commerciale trasformò anche il volto urbano: storicismo, Art Nouveau e funzionalismo convivono oggi in un centro dall’architettura sorprendentemente varia. Uno dei suoi edifici simbolo è il Nuovo Municipio sulla piazza Mírové, completato nel 1933 su progetto dell’architetto Karl Winter. La storia dell’artigianato locale è custodita dal Museo statale del vetro e della bigiotteria. Le sue origini risalgono alla prima esposizione permanente, inaugurata nel 1904, e oggi le collezioni comprendono circa dodici milioni di oggetti. Anche l’acqua ha un ruolo nell’identità cittadina. Il bacino di Mšeno, affettuosamente chiamato «mare di Jablonec», fu realizzato all’inizio del XX secolo come opera idraulica e di protezione dalle inondazioni; oggi è un apprezzato luogo di svago. Jablonec unisce così un patrimonio industriale di fama internazionale al paesaggio montano dei monti Jizera, che comincia appena oltre le ultime case.",
    "factLabel": "Lo sapevi?",
    "fact": "La prima esposizione permanente del museo fu inaugurata nel 1904. Oggi il Museo statale del vetro e della bigiotteria custodisce circa 12 milioni di oggetti unici.",
    "imageAlt": "Il Nuovo Municipio sulla piazza Mírové a Jablonec nad Nisou in una sera d’inverno",
    "back": "Torna in Cechia"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Jablonec nad Nisou – de stad van glas, sieraden en het IJzergebergte | Europe Explorer",
    "description": "Ontdek Jablonec nad Nisou, internationaal bekend om glas en sieraden, met het Nieuwe Stadhuis, het glasmuseum en het stuwmeer van Mšeno.",
    "kicker": "Een stad waarvan de glans van glas vanuit het IJzergebergte de wereld veroverde",
    "lead": "Jablonec nad Nisou groeide in een groene vallei aan de voet van het IJzergebergte. Een voormalige nederzetting van glasmakers ontwikkelde zich tot een industriestad waarvan glas en sieraden wereldwijd bekend werden.",
    "support": "Ontdek op de Europe Explorer-kaart het historische centrum, de architectuur, musea, het stuwmeer van Mšeno en andere plekken in de omgeving.",
    "cta": "Verken op de kaart",
    "storyTitle": "Van glasmakersnederzetting tot stad van internationale mode",
    "story": "De eerste schriftelijke vermelding van Jablonec dateert uit 1356. De middeleeuwse nederzetting kende echter geen ononderbroken bestaan: in 1469 werd zij door Lausitzische troepen van tegenstanders van koning George van Poděbrady platgebrand en tijdelijk verlaten. Een nieuwe bloeiperiode begon met de kolonisatie van het IJzergebergte in de zestiende eeuw. Glasmakers uit de regio Nový Bor en het Ertsgebergte trokken naar het gebied, dat rijk was aan hout, water en zand, en stichtten er glasblazerijen. In de achttiende eeuw kwam daar de productie van sieraden bij. Kralen, knopen, glazen stenen en andere versieringen werden gewilde exportproducten; de naam ‘Gablonzer waren’ raakte in Europa en daarbuiten bekend. In 1808 kreeg Jablonec de status van marktplaats en op 28 maart 1866 werd het een stad. De handelswelvaart veranderde ook het stadsbeeld: historisme, art nouveau en functionalisme geven het centrum een opvallend gevarieerd karakter. Een van de markante gebouwen is het Nieuwe Stadhuis aan het Mírovéplein, voltooid in 1933 naar een ontwerp van architect Karl Winter. De geschiedenis van het plaatselijke vakmanschap wordt bewaard in het Staatsmuseum voor Glas en Sieraden. De oorsprong gaat terug tot de eerste permanente tentoonstelling, geopend in 1904; tegenwoordig omvat de collectie ongeveer twaalf miljoen voorwerpen. Ook water hoort bij het karakter van de stad. Het stuwmeer van Mšeno, liefkozend de ‘zee van Jablonec’ genoemd, werd aan het begin van de twintigste eeuw aangelegd als waterbouwkundig werk en bescherming tegen overstromingen. Tegenwoordig is het een geliefde plek voor ontspanning. Zo combineert Jablonec een industrieel erfgoed van internationale betekenis met het berglandschap van het IJzergebergte, dat direct achter de stadsrand begint.",
    "factLabel": "Wist je dat?",
    "fact": "De eerste permanente museumtentoonstelling opende al in 1904. De collectie van het Staatsmuseum voor Glas en Sieraden omvat tegenwoordig ongeveer 12 miljoen unieke voorwerpen.",
    "imageAlt": "Het Nieuwe Stadhuis aan het Mírovéplein in Jablonec nad Nisou op een winteravond",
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
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type':'ListItem', position:1, name:COUNTRY[lang], item:SITE + '/' + lang + '/places/czechia' },
    ...(regionIsLinkable ? [{ '@type':'ListItem', position:2, name:REGION[lang], item:SITE + '/' + lang + region.route }] : []),
    { '@type':'ListItem', position:regionIsLinkable ? 3 : 2, name:'Jablonec nad Nisou', item:canonical }
  ]
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Jablonec nad Nisou', alternateName:['Gablonz an der Neiße','Gablonz'], containedInPlace:{ '@type':'AdministrativeArea', name:'Liberecký kraj, Czechia' }, description:t.description, url:canonical, geo:{ '@type':'GeoCoordinates', latitude:REPRESENTATIVE.lat, longitude:REPRESENTATIVE.lon } },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:breadcrumbItems }
  ]
  const html = '<!doctype html>\\n<html lang="' + lang + '">\\n<head>\\n' +
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\\n' +
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">\\n' +
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates + '\\n' +
    '<meta name="robots" content="index,follow,max-image-preview:large">\\n' +
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">\\n' +
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">\\n' +
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g,'\\\\u003c') + '</script>\\n' +
    '<style>\\n' +
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);\\n' +
    ':root{font-family:"DM Sans",sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}\\n' +
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px "DM Mono",monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\\n' +
    '.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}\\n' +
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\\n' +
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\\n' +
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px "DM Mono",monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\\n' +
    '</style>\\n</head>\\n<body><div class="shell">\\n' +
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>\\n' +
    '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span>' +
    (regionIsLinkable ? '<a href="/' + lang + region.route + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span>' : '') +
    '<span aria-current="page">Jablonec nad Nisou</span></nav>\\n' +
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>Jablonec nad Nisou</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>\\n' +
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="2592" height="1944" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>\\n' +
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section></main>\\n' +
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>\\n' +
    '</div></body></html>'
  return new Response(html, { headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'} })
}
