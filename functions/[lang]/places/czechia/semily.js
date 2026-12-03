import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/semily'
const CENTER = { lat: '50.602897', lon: '15.334678', zoom: '16' }
const REPRESENTATIVE = { lat: 50.602897, lon: 15.334678 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Semily%2C_kostel_sv._Petra_a_Pavla.jpg/960px-Semily%2C_kostel_sv._Petra_a_Pavla.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Semily%2C_kostel_sv._Petra_a_Pavla.jpg',
  author: 'Stanislav Dusík',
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
  cs: {
    locale: 'cs_CZ',
    title: 'Semily – město na Jizeře, Jílovecké roubenky a kraj Riegra | Europe Explorer',
    description: 'Objevte Semily v Horním Pojizeří. Poznejte kostel sv. Petra a Pavla, Jílovecké roubenky, Muzeum a Pojizerskou galerii i příběhy Riegra a Olbrachta.',
    kicker: 'Město mezi hlubokým údolím Jizery a podhorskou krajinou',
    lead: 'Semily leží v údolí Jizery v srdci Horního Pojizeří. Město spojuje výraznou novorománskou dominantu, dochované roubené domky řemeslníků a příběhy osobností, které ovlivnily českou politiku i literaturu.',
    support: 'Na mapě Europe Exploreru můžete prozkoumat historické centrum Semil, památky v údolí Jizery i zajímavá místa širšího Podkrkonoší.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Semily – město řeky, řemesel a výrazných osobností',
    story: 'Semily se rozvíjely v údolí Jizery, kde řeka a její přítok Oleška po staletí poháněly mlýny a menší provozy. Vedle zemědělství a obchodu se tu dařilo tkalcovství, výrobě příze a plátna i barvení látek. Významný impuls přinesla železnice Pardubice–Liberec, otevřená roku 1858, která podpořila rozvoj textilní a dřevozpracující výroby. Samotný název Semily se ustálil až v polovině 19. století, kdy se sídlo také proměnilo v město. Jeho dnešní podobu výrazně určuje novorománský kostel sv. Petra a Pavla, dokončený roku 1911 podle návrhu architekta Bohumila Štěrby. Věž s proskleným vyhlídkovým ochozem je přístupná po 122 schodech a nabízí pohled na město i okolní kopce. Z původního barokního kostela, který stál na stejném místě, se zachovaly mimo jiné pískovcové sochy světců v průčelí. Jinou tvář starších Semil představují tři roubené chalupy v Jílovecké ulici. Pocházejí z přelomu 19. a 20. století a připomínají skromné bydlení řemeslníků, dělníků a domkařů. V červené roubence se návštěvníci mohou seznámit s pilníkářstvím a tradičním životem v Podkrkonoší; navazující expozice v okolních domech představuje také lidové léčitelství Pojizeří a Podkrkonoší. Kulturní paměť města uchovává Muzeum a Pojizerská galerie, sídlící v rodném domě spisovatele Ivana Olbrachta. Semily jsou spojeny také s jeho otcem Antalem Staškem a s politikem Františkem Ladislavem Riegrem, jehož socha od Ladislava Šalouna stojí v parku na Riegrově náměstí. Město tak nabízí víc než průchod údolím: na malé ploše se tu potkávají průmyslové dědictví, lidová architektura, literární historie a krajina řeky, která utvářela zdejší život.',
    factLabel: 'Věděli jste?',
    fact: 'Semilský kostel sv. Petra a Pavla má vyhlídkový ochoz ve výšce 39,5 metru. Dostanete se k němu po 122 schodech.',
    imageAlt: 'Novorománský kostel svatého Petra a Pavla v Semilech s vysokou věží',
    back: 'Zpět na Česko'
  },
  de: {
    locale: 'de_DE',
    title: 'Semily – die Stadt an der Iser, historische Blockhäuser und Riegers Heimat | Europe Explorer',
    description: 'Entdecken Sie Semily im oberen Isertal: die Kirche St. Peter und Paul, die Blockhäuser in der Jílovecká-Straße, das Regionalmuseum und die Geschichten von Rieger und Olbracht.',
    kicker: 'Eine Stadt zwischen dem tiefen Isertal und dem böhmischen Vorgebirge',
    lead: 'Semily liegt im Tal der Iser im Herzen des oberen Isergebiets. Die Stadt verbindet eine markante neuromanische Kirche, erhaltene Handwerkerhäuser in Blockbauweise und die Lebensgeschichten bedeutender tschechischer Politiker und Schriftsteller.',
    support: 'Auf der Europe-Explorer-Karte entdecken Sie die historische Innenstadt von Semily, ihre Denkmäler im Isertal und weitere Orte des Riesengebirgsvorlands.',
    cta: 'Auf der Karte entdecken',
    storyTitle: 'Semily – eine Stadt des Flusses, des Handwerks und prägender Persönlichkeiten',
    story: 'Semily entwickelte sich im Tal der Iser, wo der Fluss und sein Nebenfluss Oleška über Jahrhunderte Mühlen und kleinere Betriebe antrieben. Neben Landwirtschaft und Handel blühten Weberei, Garn- und Leinenherstellung sowie Textilfärberei. Einen wichtigen Impuls brachte die Eisenbahnstrecke Pardubice–Liberec, die 1858 eröffnet wurde und die Textil- und Holzindustrie förderte. Der Name Semily setzte sich erst in der Mitte des 19. Jahrhunderts durch, als der Ort auch Stadtrecht erhielt. Das heutige Stadtbild prägt besonders die neuromanische Kirche St. Peter und Paul, die 1911 nach einem Entwurf des Architekten Bohumil Štěrba fertiggestellt wurde. Ihr Turm besitzt einen verglasten Aussichtsumgang, der über 122 Stufen erreichbar ist und einen Blick auf die Stadt und die umliegenden Hügel bietet. Vom älteren Barockbau, der zuvor an derselben Stelle stand, blieben unter anderem die Sandsteinstatuen der Heiligen an der Fassade erhalten. Eine andere Seite des alten Semily zeigen drei traditionelle Blockhäuser in der Jílovecká-Straße. Sie stammen aus der Zeit um 1900 und erinnern an das bescheidene Leben von Handwerkern, Fabrikarbeitern und kleinen Hausbesitzern. Im roten Blockhaus können Besucher die historische Feilenherstellung und das traditionelle Leben im Vorgebirge kennenlernen; weitere Räume widmen sich der Volksheilkunde des Iser- und Riesengebirgsvorlands. Das kulturelle Gedächtnis der Stadt bewahrt das Museum und die Isergalerie im Geburtshaus des Schriftstellers Ivan Olbracht. Mit Semily verbunden sind auch sein Vater Antal Stašek und der Politiker František Ladislav Rieger, dessen Denkmal von Ladislav Šaloun im Park am Riegerplatz steht. Semily ist somit mehr als ein Ort im Flusstal: Auf engem Raum begegnen sich Industriegeschichte, Volksarchitektur, Literatur und die Landschaft des Flusses, der das Leben der Region geprägt hat.',
    factLabel: 'Schon gewusst?',
    fact: 'Der Aussichtsumgang der Kirche St. Peter und Paul liegt 39,5 Meter hoch. Er ist über 122 Stufen erreichbar.',
    imageAlt: 'Neuromanische Kirche St. Peter und Paul in Semily mit ihrem hohen Turm',
    back: 'Zurück nach Tschechien'
  },
  en: {
    locale: 'en_US',
    title: 'Semily – a town on the Jizera, traditional timber houses and Rieger’s home | Europe Explorer',
    description: 'Discover Semily in the Upper Jizera region. Explore the Church of St Peter and Paul, the Jílovecká timber houses, the regional museum and the stories of Rieger and Olbracht.',
    kicker: 'A town between the deep Jizera valley and the Bohemian foothills',
    lead: 'Semily lies in the Jizera valley at the heart of the Upper Jizera region. Its character brings together a striking Neo-Romanesque church, preserved timber homes of local craftspeople and the stories of influential Czech politicians and writers.',
    support: 'Explore Semily’s historic centre, landmarks in the Jizera valley and places across the wider foothills on the Europe Explorer map.',
    cta: 'Explore on the map',
    storyTitle: 'Semily – a town shaped by its river, crafts and remarkable people',
    story: 'Semily grew in the valley of the Jizera, where the river and its tributary Oleška powered mills and small workshops for centuries. Agriculture and trade were joined by weaving, yarn and linen production, and textile printing. A major change came with the Pardubice–Liberec railway, opened in 1858, which encouraged the growth of textile and woodworking industries. The name Semily became established only in the middle of the 19th century, when the settlement also developed into a town. Its skyline is dominated by the Neo-Romanesque Church of St Peter and Paul, completed in 1911 to a design by architect Bohumil Štěrba. The tower has a glazed viewing gallery reached by 122 steps, offering views over the town and surrounding hills. Sandstone statues of the saints on the façade are among the surviving features of the earlier Baroque church that stood on the same site. A different picture of old Semily survives in the three timber-framed cottages on Jílovecká Street. Dating from around the turn of the 20th century, they recall the modest homes of craftspeople, factory workers and smallholders. The red cottage introduces visitors to traditional file-making and life in the foothills, while nearby exhibition rooms explore folk healing in the Jizera and Krkonoše regions. The town’s cultural memory is preserved by the Museum and Jizera Gallery, housed in the birthplace of writer Ivan Olbracht. Semily is also associated with his father, the writer Antal Stašek, and with politician František Ladislav Rieger, whose statue by Ladislav Šaloun stands in the park on Rieger Square. Semily is therefore more than a stop in a river valley: industrial heritage, vernacular architecture, literary history and a landscape shaped by the river meet within a compact town.',
    factLabel: 'Did you know?',
    fact: 'The viewing gallery of the Church of St Peter and Paul stands 39.5 metres above the ground and is reached by 122 steps.',
    imageAlt: 'Neo-Romanesque Church of Saints Peter and Paul in Semily with its tall tower',
    back: 'Back to Czechia'
  },
  es: {
    locale: 'es_ES',
    title: 'Semily – una ciudad junto al Jizera, casas tradicionales y la tierra de Rieger | Europe Explorer',
    description: 'Descubre Semily, en la región del alto Jizera. Conoce la iglesia de San Pedro y San Pablo, las casas de madera de Jílovecká, el museo regional y las historias de Rieger y Olbracht.',
    kicker: 'Una ciudad entre el profundo valle del Jizera y las estribaciones de Bohemia',
    lead: 'Semily se encuentra en el valle del río Jizera, en el corazón del Alto Pojizeří. Su identidad reúne una destacada iglesia neorrománica, antiguas casas de madera de artesanos y las historias de importantes políticos y escritores checos.',
    support: 'En el mapa de Europe Explorer puedes explorar el centro histórico de Semily, sus monumentos junto al Jizera y otros lugares de las estribaciones cercanas.',
    cta: 'Explorar en el mapa',
    storyTitle: 'Semily – una ciudad marcada por el río, los oficios y sus grandes figuras',
    story: 'Semily creció en el valle del Jizera, donde el río y su afluente Oleška movieron durante siglos molinos y pequeños talleres. Junto a la agricultura y el comercio prosperaron el tejido, la producción de hilo y lino y la estampación de tejidos. La apertura en 1858 de la línea ferroviaria entre Pardubice y Liberec impulsó el desarrollo de la industria textil y maderera. El nombre Semily se consolidó a mediados del siglo XIX, cuando el asentamiento adquirió también carácter urbano. El perfil de la ciudad está dominado por la iglesia neorrománica de San Pedro y San Pablo, terminada en 1911 según el proyecto del arquitecto Bohumil Štěrba. Su torre cuenta con una galería acristalada a la que se llega subiendo 122 escalones y desde la que se contemplan la ciudad y las colinas circundantes. En la fachada se conservan estatuas de arenisca procedentes del anterior templo barroco que ocupaba el mismo lugar. Otra imagen del Semily antiguo se conserva en las tres casas tradicionales de madera de la calle Jílovecká. Construidas alrededor del cambio al siglo XX, recuerdan las viviendas humildes de artesanos, obreros fabriles y pequeños propietarios. En la casa roja se puede conocer el antiguo oficio de fabricar limas y la vida tradicional de las estribaciones; otros espacios cercanos presentan la medicina popular de las regiones del Jizera y los Krkonoše. La memoria cultural de la ciudad se conserva en el Museo y Galería del Jizera, instalado en la casa natal del escritor Ivan Olbracht. Semily también está vinculada a su padre, el escritor Antal Stašek, y al político František Ladislav Rieger, cuya estatua, obra de Ladislav Šaloun, se encuentra en el parque de la plaza Rieger. Semily es mucho más que una parada en un valle: en esta pequeña ciudad se encuentran el patrimonio industrial, la arquitectura popular, la historia literaria y un paisaje modelado por el río.',
    factLabel: '¿Sabías que…?',
    fact: 'La galería panorámica de la iglesia de San Pedro y San Pablo se encuentra a 39,5 metros de altura y se alcanza tras subir 122 escalones.',
    imageAlt: 'Iglesia neorrománica de San Pedro y San Pablo en Semily con su alta torre',
    back: 'Volver a Chequia'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Semily – ville de la Jizera, maisons traditionnelles et terre de Rieger | Europe Explorer',
    description: 'Découvrez Semily, dans la haute vallée de la Jizera. Explorez l’église Saints-Pierre-et-Paul, les maisons en bois de la rue Jílovecká, le musée régional et les figures de Rieger et Olbracht.',
    kicker: 'Une ville entre la profonde vallée de la Jizera et les contreforts de Bohême',
    lead: 'Semily se trouve dans la vallée de la Jizera, au cœur du Haut-Pojizeří. Son identité associe une remarquable église néoromane, des maisons en bois préservées et les histoires de personnalités tchèques de la politique et de la littérature.',
    support: 'La carte Europe Explorer vous invite à découvrir le centre historique de Semily, ses monuments dans la vallée de la Jizera et les sites des contreforts voisins.',
    cta: 'Explorer sur la carte',
    storyTitle: 'Semily – une ville façonnée par sa rivière, ses métiers et ses grandes figures',
    story: 'Semily s’est développée dans la vallée de la Jizera, où la rivière et son affluent Oleška ont alimenté pendant des siècles moulins et petits ateliers. À l’agriculture et au commerce se sont ajoutés le tissage, la production de fil et de toile ainsi que l’impression des étoffes. L’ouverture en 1858 de la ligne ferroviaire Pardubice–Liberec a favorisé l’essor des industries textile et du bois. Le nom de Semily ne s’est imposé qu’au milieu du XIXe siècle, époque où le bourg prit également un caractère urbain. La silhouette de la ville est dominée par l’église néoromane Saints-Pierre-et-Paul, achevée en 1911 d’après les plans de l’architecte Bohumil Štěrba. Sa tour possède une galerie panoramique vitrée, accessible par 122 marches, qui offre une vue sur la ville et les collines environnantes. Les statues en grès des saints sur la façade proviennent de l’église baroque qui occupait auparavant le même emplacement. Un autre visage de l’ancien Semily subsiste dans les trois maisons à colombages de la rue Jílovecká. Datant des environs de 1900, elles rappellent les modestes logements d’artisans, d’ouvriers d’usine et de petits propriétaires. La maison rouge permet de découvrir la fabrication traditionnelle des limes et la vie dans les contreforts ; des espaces voisins présentent également les pratiques de médecine populaire du bassin de la Jizera et des monts des Géants. La mémoire culturelle de la ville est conservée au Musée et à la Galerie de la Jizera, installés dans la maison natale de l’écrivain Ivan Olbracht. Semily est aussi liée à son père, l’écrivain Antal Stašek, et à l’homme politique František Ladislav Rieger, dont la statue réalisée par Ladislav Šaloun se trouve dans le parc de la place Rieger. Semily est donc bien plus qu’une étape dans une vallée : patrimoine industriel, architecture vernaculaire, histoire littéraire et paysage fluvial s’y rencontrent à petite échelle.',
    factLabel: 'Le saviez-vous ?',
    fact: 'La galerie panoramique de l’église Saints-Pierre-et-Paul se trouve à 39,5 mètres de hauteur et s’atteint par 122 marches.',
    imageAlt: 'Église néoromane Saints-Pierre-et-Paul à Semily et sa haute tour',
    back: 'Retour en Tchéquie'
  },
  it: {
    locale: 'it_IT',
    title: 'Semily – la città sulla Jizera, le case tradizionali e la terra di Rieger | Europe Explorer',
    description: 'Scopri Semily, nell’Alta valle della Jizera. Visita la chiesa dei Santi Pietro e Paolo, le case in legno di Jílovecká, il museo regionale e le storie di Rieger e Olbracht.',
    kicker: 'Una città tra la profonda valle della Jizera e le pendici della Boemia',
    lead: 'Semily sorge nella valle della Jizera, nel cuore dell’Alto Pojizeří. La città unisce una notevole chiesa neoromanica, antiche case in legno degli artigiani e le storie di importanti politici e scrittori cechi.',
    support: 'Sulla mappa di Europe Explorer puoi esplorare il centro storico di Semily, i monumenti nella valle della Jizera e altri luoghi delle vicine colline pedemontane.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Semily – una città plasmata dal fiume, dai mestieri e dai suoi personaggi',
    story: 'Semily si sviluppò nella valle della Jizera, dove il fiume e il suo affluente Oleška alimentarono per secoli mulini e piccole attività. Accanto all’agricoltura e al commercio prosperarono la tessitura, la produzione di filati e tele e la stampa dei tessuti. L’apertura nel 1858 della ferrovia Pardubice–Liberec favorì la crescita delle industrie tessili e della lavorazione del legno. Il nome Semily si affermò soltanto a metà Ottocento, quando l’insediamento assunse anche carattere urbano. Il profilo della città è dominato dalla chiesa neoromanica dei Santi Pietro e Paolo, completata nel 1911 su progetto dell’architetto Bohumil Štěrba. La torre ospita una galleria panoramica vetrata, raggiungibile salendo 122 gradini, da cui si osservano la città e le colline circostanti. Sulla facciata sono conservate statue in arenaria provenienti dalla precedente chiesa barocca che sorgeva nello stesso luogo. Un’altra immagine della Semily di un tempo sopravvive nelle tre case tradizionali in legno di via Jílovecká. Risalenti al passaggio tra Ottocento e Novecento, ricordano le abitazioni modeste di artigiani, operai e piccoli proprietari. Nella casa rossa si può conoscere l’antica lavorazione delle lime e la vita tradizionale delle colline; gli spazi vicini raccontano anche la medicina popolare della valle della Jizera e dei Krkonoše. La memoria culturale della città è custodita dal Museo e dalla Galleria della Jizera, ospitati nella casa natale dello scrittore Ivan Olbracht. Semily è legata anche a suo padre, lo scrittore Antal Stašek, e al politico František Ladislav Rieger, la cui statua realizzata da Ladislav Šaloun si trova nel parco della piazza Rieger. Semily è quindi molto più di una tappa in una valle: qui si incontrano patrimonio industriale, architettura popolare, storia letteraria e un paesaggio modellato dal fiume.',
    factLabel: 'Lo sapevi?',
    fact: 'La galleria panoramica della chiesa dei Santi Pietro e Paolo si trova a 39,5 metri di altezza ed è raggiungibile salendo 122 gradini.',
    imageAlt: 'Chiesa neoromanica dei Santi Pietro e Paolo a Semily con la sua alta torre',
    back: 'Torna in Cechia'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Semily – stad aan de Jizera, traditionele houten huizen en de geboortegrond van Rieger | Europe Explorer',
    description: 'Ontdek Semily in het Boven-Jizeragebied. Bekijk de Sint-Petrus-en-Pauluskerk, de houten huizen in de Jíloveckástraat, het streekmuseum en de verhalen van Rieger en Olbracht.',
    kicker: 'Een stad tussen het diepe Jizeradal en de Boheemse uitlopers',
    lead: 'Semily ligt in het dal van de Jizera, in het hart van het Boven-Pojizeří. De stad combineert een opvallende neoromaanse kerk, bewaard gebleven houten ambachtshuizen en de verhalen van invloedrijke Tsjechische politici en schrijvers.',
    support: 'Ontdek op de Europe Explorer-kaart het historische centrum van Semily, monumenten in het Jizeradal en andere plekken in de omliggende uitlopers.',
    cta: 'Verken op de kaart',
    storyTitle: 'Semily – een stad gevormd door de rivier, ambachten en bijzondere inwoners',
    story: 'Semily ontwikkelde zich in het dal van de Jizera, waar de rivier en haar zijrivier Oleška eeuwenlang molens en kleine werkplaatsen aandreven. Naast landbouw en handel bloeiden het weven, de productie van garen en linnen en het bedrukken van stoffen. De opening van de spoorlijn Pardubice–Liberec in 1858 gaf de textiel- en houtindustrie een belangrijke impuls. De naam Semily raakte pas halverwege de negentiende eeuw ingeburgerd, toen de plaats ook een stedelijk karakter kreeg. De skyline wordt gedomineerd door de neoromaanse Sint-Petrus-en-Pauluskerk, die in 1911 werd voltooid naar een ontwerp van architect Bohumil Štěrba. De toren heeft een glazen uitzichtgalerij die via 122 treden bereikbaar is en uitzicht biedt over de stad en de omliggende heuvels. De zandstenen beelden van de heiligen aan de gevel zijn afkomstig uit de oudere barokke kerk die op dezelfde plek stond. Een ander beeld van het oude Semily is bewaard gebleven in de drie traditionele houten huizen in de Jíloveckástraat. Ze dateren uit de overgang naar de twintigste eeuw en herinneren aan de bescheiden woningen van ambachtslieden, fabrieksarbeiders en kleine grondbezitters. In het rode huis kunnen bezoekers kennismaken met het traditionele vijlenmaken en het leven in de uitlopers; nabijgelegen ruimtes tonen ook de volksgeneeskunde van het Jizera- en Reuzengebergte. Het culturele geheugen van de stad wordt bewaard door het Museum en de Jizera-galerie, gevestigd in het geboortehuis van schrijver Ivan Olbracht. Semily is ook verbonden met zijn vader, schrijver Antal Stašek, en met politicus František Ladislav Rieger, wiens standbeeld van Ladislav Šaloun in het park aan het Riegerplein staat. Semily is daarmee meer dan een halte in een rivierdal: industrieel erfgoed, volksarchitectuur, literatuurgeschiedenis en een door de rivier gevormd landschap komen hier samen.',
    factLabel: 'Wist je dat?',
    fact: 'De uitzichtgalerij van de Sint-Petrus-en-Pauluskerk bevindt zich 39,5 meter boven de grond en is bereikbaar via 122 treden.',
    imageAlt: 'Neoromaanse Sint-Petrus-en-Pauluskerk in Semily met haar hoge toren',
    back: 'Terug naar Tsjechië'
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
    { '@type':'ListItem', position:regionIsLinkable ? 3 : 2, name:'Semily', item:canonical }
  ]
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Semily', alternateName:['Semil','Semille'], containedInPlace:{ '@type':'AdministrativeArea', name:'Liberecký kraj, Czechia' }, description:t.description, url:canonical, geo:{ '@type':'GeoCoordinates', latitude:REPRESENTATIVE.lat, longitude:REPRESENTATIVE.lon } },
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
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(280px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n' +
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n' +
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px "DM Mono",monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n' +
    '</style>\n</head>\n<body><div class="shell">\n' +
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>\n' +
    '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span>' +
    (regionIsLinkable ? '<a href="/' + lang + region.route + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span>' : '') +
    '<span aria-current="page">Semily</span></nav>\n' +
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>Semily</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>\n' +
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="960" height="1660" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>\n' +
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section></main>\n' +
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>\n' +
    '</div></body></html>'
  return new Response(html, { headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'} })
}
