import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/hluboka-nad-vltavou'
const CENTER = { lat: '49.050848', lon: '14.4390453', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const NAME = 'Zámek Hluboká nad Vltavou'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/2/27/Wider_detail_of_Hlubok%C3%A1_Castle_in_Hlubok%C3%A1_nad_Vltavou%2C_%C4%8Cesk%C3%A9_Bud%C4%9Bjovice_District.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Wider_detail_of_Hlubok%C3%A1_Castle_in_Hlubok%C3%A1_nad_Vltavou,_%C4%8Cesk%C3%A9_Bud%C4%9Bjovice_District.JPG',
  author: 'Jiří Sedláček',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const REGION = {
  cs: 'Jižní Čechy', de: 'Südböhmen', en: 'South Bohemia',
  es: 'Bohemia del Sur', fr: 'Bohême du Sud',
  it: 'Boemia meridionale', nl: 'Zuid-Bohemen'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}

const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Zámek Hluboká nad Vltavou – příběh novogotické perly inspirované Windsorem | Europe Explorer',
    description: 'Poznejte zámek Hluboká nad Vltavou: královský hrad ze 13. století, schwarzenberskou přestavbu v novogotickém stylu, inspiraci Windsorem i zámecký park.',
    kicker: 'Romantická novogotika nad Vltavou',
    lead: 'Bílé věže, cimbuří a bohatě členěné fasády dávají Hluboké podobu pohádkového sídla. Za dnešním vzhledem se však skrývá příběh královského hradu, několika šlechtických rodů a velkolepé přestavby, která proměnila starší zámek v jednu z nejvýraznějších romantických staveb v Česku.',
    support: 'Prohlédněte si zámek a jeho okolí na mapě Europe Explorer. Mapa vám pomůže zasadit historické sídlo do krajiny nad Vltavou.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Od královského hradu k českému Windsoru',
    story: 'Na skalnatém ostrohu nad Vltavou založili čeští králové v polovině 13. století strážní hrad. Jeho podoba se v dalších staletích několikrát změnila. Páni z Hradce získali panství roku 1561 a o dva roky později nechali gotický hrad přestavět na renesanční zámek. Po období dalších majitelů koupil Hlubokou v roce 1661 Jan Adolf I. ze Schwarzenbergu. Schwarzenbergové nejprve nechali sídlo upravit barokně, zásadní proměna však přišla v 19. století. Kníže Jan Adolf II. a jeho manželka Eleonora se při cestách do Anglie inspirovali královským Windsorem a rozhodli se dát Hluboké romantickou novogotickou podobu. Přestavba probíhala v letech 1840–1871. Podle plánů vídeňského architekta Franze Beera v ní pokračoval schwarzenberský stavitel Damasus Deworezky, který se významně podílel také na podobě reprezentativních interiérů. Součástí proměny nebyl jen samotný zámek, ale také park a okolní krajina. Výsledkem je architektonický celek, jehož věže, cimbuří a členité průčelí odkazují k romantické představě středověkého sídla, zatímco interiéry připomínají bohatství a kulturní ambice rodu Schwarzenbergů. Rod zámek vlastnil do konce roku 1939; roku 1947 byl majetek zestátněn zvláštním zákonem Lex Schwarzenberg.',
    factLabel: 'Věděli jste?',
    fact: 'Hlavní inspirací novogotické přestavby nebyl žádný český hrad, ale anglický královský Windsor. Současná podoba Hluboké vznikala po více než tři desetiletí.',
    imageAlt: 'Novogotický zámek Hluboká nad Vltavou s věžemi a cimbuřím, pohled na hlavní průčelí',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Schloss Hluboká – die neugotische Perle nach dem Vorbild von Windsor | Europe Explorer',
    description: 'Entdecken Sie Schloss Hluboká: eine königliche Burg aus dem 13. Jahrhundert, den neugotischen Umbau der Schwarzenberger, das Vorbild Windsor und den Schlosspark.',
    kicker: 'Romantische Neugotik über der Moldau',
    lead: 'Helle Türme, Zinnen und reich gegliederte Fassaden verleihen Schloss Hluboká das Aussehen einer märchenhaften Residenz. Hinter dieser Gestalt verbirgt sich jedoch die Geschichte einer königlichen Burg, mehrerer Adelsfamilien und eines großen Umbaus, der das Schloss zu einem der markantesten romantischen Bauwerke Tschechiens machte.',
    support: 'Entdecken Sie das Schloss und seine Umgebung auf der Europe-Explorer-Karte und betrachten Sie die historische Residenz im Landschaftsraum über der Moldau.',
    cta: 'Auf der Karte entdecken',
    storyTitle: 'Von der königlichen Burg zum böhmischen Windsor',
    story: 'Auf einem felsigen Vorsprung über der Moldau gründeten die böhmischen Könige Mitte des 13. Jahrhunderts eine Wachburg. In den folgenden Jahrhunderten veränderte sie mehrfach ihr Aussehen. Die Herren von Neuhaus erwarben die Herrschaft 1561 und ließen die gotische Burg zwei Jahre später zu einem Renaissance-Schloss umbauen. Nach weiteren Besitzerwechseln kaufte Jan Adolf I. von Schwarzenberg Hluboká im Jahr 1661. Die Schwarzenberger ließen den Sitz zunächst barock umgestalten; die entscheidende Veränderung erfolgte jedoch im 19. Jahrhundert. Fürst Jan Adolf II. und seine Frau Eleonore ließen sich auf ihren Englandreisen vom königlichen Schloss Windsor inspirieren und entschieden sich für eine romantische neugotische Neugestaltung. Der Umbau dauerte von 1840 bis 1871. Begonnen wurde er nach Plänen des Wiener Architekten Franz Beer; nach dessen Tod führte der Schwarzenberger Baumeister Damasus Deworezky die Arbeiten weiter und prägte besonders die repräsentativen Innenräume. Zur Umgestaltung gehörten nicht nur das Schloss selbst, sondern auch der Park und die umgebende Landschaft. Das Ergebnis ist ein Ensemble mit Türmen, Zinnen und bewegten Fassaden, das an eine romantische Vorstellung des Mittelalters erinnert. Die Innenräume spiegeln zugleich den Reichtum und die kulturellen Ambitionen der Familie Schwarzenberg wider. Die Familie blieb bis Ende 1939 Eigentümerin; 1947 wurde der Besitz durch das Sondergesetz Lex Schwarzenberg verstaatlicht.',
    factLabel: 'Schon gewusst?',
    fact: 'Das wichtigste Vorbild für den neugotischen Umbau war nicht eine böhmische Burg, sondern das englische Königsschloss Windsor. Die heutige Gestalt entstand über mehr als drei Jahrzehnte.',
    imageAlt: 'Neugotisches Schloss Hluboká mit Türmen und Zinnen, Blick auf die Hauptfassade',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Hluboká Castle – the Gothic Revival landmark inspired by Windsor | Europe Explorer',
    description: 'Discover Hluboká Castle: a 13th-century royal stronghold, its Schwarzenberg Gothic Revival transformation, the influence of Windsor and the landscaped park.',
    kicker: 'Romantic Gothic Revival above the Vltava',
    lead: 'Bright towers, battlements and richly articulated façades give Hluboká Castle the appearance of a storybook residence. Yet behind its striking silhouette lies the story of a royal stronghold, successive noble families and an ambitious transformation that made it one of the most distinctive Romantic landmarks in Czechia.',
    support: 'Explore the castle and its surroundings on the Europe Explorer map, and see how this historic residence sits within the landscape above the Vltava.',
    cta: 'Explore on the map',
    storyTitle: 'From royal stronghold to the Windsor of Bohemia',
    story: 'The Bohemian kings founded a guard castle on a rocky promontory above the Vltava in the mid-13th century. Its appearance changed several times over the centuries. The Lords of Hradec acquired the estate in 1561 and, two years later, had the Gothic castle remodelled as a Renaissance château. After a succession of other owners, Jan Adolf I of Schwarzenberg bought Hluboká in 1661. The Schwarzenbergs first gave the residence a Baroque makeover, but its defining transformation came in the 19th century. Prince Jan Adolf II and his wife Eleonora drew inspiration from their travels in England and chose Windsor Castle as the principal model for a romantic Gothic Revival redesign. The reconstruction took place between 1840 and 1871. It began to the plans of Viennese architect Franz Beer; after his death, the Schwarzenberg architect Damasus Deworezky continued the work and played a major role in shaping the sumptuous interiors. The transformation extended beyond the building itself to the park and the surrounding landscape. The result is an architectural ensemble of towers, battlements and varied façades that evokes a romantic vision of the Middle Ages, while the interiors reflect the wealth and cultural ambitions of the Schwarzenberg family. The family remained at Hluboká until the end of 1939; in 1947 the estate was nationalised under the special Lex Schwarzenberg law.',
    factLabel: 'Did you know?',
    fact: 'The main model for Hluboká’s Gothic Revival transformation was not a Czech castle but England’s royal Windsor Castle. The present appearance took shape over more than three decades.',
    imageAlt: 'Gothic Revival Hluboká Castle with towers and battlements, view of the main façade',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Castillo de Hluboká – la joya neogótica inspirada en Windsor | Europe Explorer',
    description: 'Descubre el castillo de Hluboká: una fortaleza real del siglo XIII, su transformación neogótica bajo los Schwarzenberg, la inspiración de Windsor y el parque.',
    kicker: 'Romanticismo neogótico sobre el Moldava',
    lead: 'Sus torres claras, almenas y fachadas llenas de detalles dan al castillo de Hluboká el aspecto de una residencia de cuento. Pero detrás de su silueta se esconde la historia de una fortaleza real, varias familias nobles y una gran transformación que lo convirtió en uno de los monumentos románticos más singulares de Chequia.',
    support: 'Explora el castillo y sus alrededores en el mapa de Europe Explorer y descubre cómo se integra esta residencia histórica en el paisaje sobre el Moldava.',
    cta: 'Explorar en el mapa',
    storyTitle: 'De fortaleza real al Windsor de Bohemia',
    story: 'Los reyes de Bohemia fundaron una fortaleza de vigilancia sobre un promontorio rocoso junto al Moldava a mediados del siglo XIII. A lo largo de los siglos, el edificio cambió de aspecto en varias ocasiones. Los señores de Hradec adquirieron el dominio en 1561 y, dos años después, transformaron el castillo gótico en una residencia renacentista. Tras pasar por otros propietarios, Jan Adolf I de Schwarzenberg compró Hluboká en 1661. Los Schwarzenberg remodelaron primero la residencia en estilo barroco, pero su transformación decisiva llegó en el siglo XIX. El príncipe Jan Adolf II y su esposa Eleonora se inspiraron en sus viajes por Inglaterra y eligieron el castillo real de Windsor como modelo principal para una reconstrucción romántica neogótica. Las obras se desarrollaron entre 1840 y 1871. El proyecto comenzó según los planos del arquitecto vienés Franz Beer; tras su muerte, el arquitecto de la familia, Damasus Deworezky, continuó los trabajos y contribuyó especialmente al diseño de los lujosos interiores. La transformación abarcó también el parque y el paisaje circundante. El resultado es un conjunto de torres, almenas y fachadas articuladas que evoca una imagen romántica de la Edad Media, mientras que los interiores reflejan la riqueza y las ambiciones culturales de los Schwarzenberg. La familia permaneció en Hluboká hasta finales de 1939; en 1947, la propiedad fue nacionalizada mediante la ley especial Lex Schwarzenberg.',
    factLabel: '¿Sabías que…?',
    fact: 'El principal modelo de la reconstrucción neogótica no fue un castillo checo, sino el castillo real inglés de Windsor. La forma actual se creó durante más de tres décadas.',
    imageAlt: 'Castillo neogótico de Hluboká con torres y almenas, vista de la fachada principal',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Château de Hluboká – le joyau néogothique inspiré de Windsor | Europe Explorer',
    description: 'Découvrez le château de Hluboká : forteresse royale du XIIIe siècle, transformation néogothique des Schwarzenberg, modèle de Windsor et parc paysager.',
    kicker: 'Le romantisme néogothique au-dessus de la Vltava',
    lead: 'Ses tours claires, ses créneaux et ses façades richement composées donnent au château de Hluboká l’allure d’une demeure de conte. Derrière cette silhouette se cache pourtant l’histoire d’une forteresse royale, de plusieurs familles nobles et d’une transformation ambitieuse qui en a fait l’un des monuments romantiques les plus singuliers de Tchéquie.',
    support: 'Explorez le château et ses environs sur la carte Europe Explorer et découvrez son inscription dans le paysage qui domine la Vltava.',
    cta: 'Explorer sur la carte',
    storyTitle: 'De forteresse royale au Windsor de Bohême',
    story: 'Les rois de Bohême fondèrent une forteresse de garde sur un promontoire rocheux dominant la Vltava au milieu du XIIIe siècle. Au fil des siècles, son apparence changea à plusieurs reprises. Les seigneurs de Hradec acquirent le domaine en 1561 et firent transformer le château gothique en résidence Renaissance deux ans plus tard. Après plusieurs changements de propriétaires, Jan Adolf Ier de Schwarzenberg acheta Hluboká en 1661. Les Schwarzenberg donnèrent d’abord au château une apparence baroque, mais sa transformation décisive eut lieu au XIXe siècle. Le prince Jan Adolf II et son épouse Eleonora s’inspirèrent de leurs voyages en Angleterre et choisirent le château royal de Windsor comme modèle principal d’une reconstruction romantique néogothique. Les travaux se déroulèrent de 1840 à 1871. Le projet fut lancé d’après les plans de l’architecte viennois Franz Beer ; après sa mort, l’architecte des Schwarzenberg, Damasus Deworezky, poursuivit les travaux et contribua surtout à la conception des somptueux intérieurs. La transformation concerna également le parc et le paysage environnant. L’ensemble qui en résulte, avec ses tours, ses créneaux et ses façades animées, évoque une vision romantique du Moyen Âge, tandis que les intérieurs témoignent de la richesse et des ambitions culturelles de la famille Schwarzenberg. La famille demeura à Hluboká jusqu’à la fin de 1939 ; en 1947, le domaine fut nationalisé par la loi spéciale Lex Schwarzenberg.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Le modèle principal de la reconstruction néogothique n’était pas un château tchèque, mais le château royal anglais de Windsor. La silhouette actuelle prit forme pendant plus de trente ans.',
    imageAlt: 'Château néogothique de Hluboká avec ses tours et ses créneaux, vue de la façade principale',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Castello di Hluboká – il gioiello neogotico ispirato a Windsor | Europe Explorer',
    description: 'Scopri il castello di Hluboká: fortezza reale del XIII secolo, ricostruzione neogotica degli Schwarzenberg, modello di Windsor e parco storico.',
    kicker: 'Romanticismo neogotico sopra la Moldava',
    lead: 'Le torri chiare, i merli e le facciate riccamente articolate conferiscono al castello di Hluboká l’aspetto di una residenza fiabesca. Dietro questa sagoma si cela però la storia di una fortezza reale, di diverse famiglie nobili e di una grande trasformazione che lo ha reso uno dei monumenti romantici più caratteristici della Cechia.',
    support: 'Esplora il castello e i suoi dintorni sulla mappa di Europe Explorer e osserva come questa residenza storica si inserisce nel paesaggio sopra la Moldava.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Da fortezza reale al Windsor della Boemia',
    story: 'I re di Boemia fondarono una fortezza di guardia su uno sperone roccioso sopra la Moldava verso la metà del XIII secolo. Nei secoli successivi l’edificio cambiò aspetto più volte. I signori di Hradec acquisirono il dominio nel 1561 e, due anni dopo, trasformarono il castello gotico in una residenza rinascimentale. Dopo il passaggio ad altri proprietari, Jan Adolf I di Schwarzenberg acquistò Hluboká nel 1661. Gli Schwarzenberg diedero inizialmente alla residenza un aspetto barocco, ma la trasformazione decisiva arrivò nel XIX secolo. Il principe Jan Adolf II e sua moglie Eleonora si ispirarono ai loro viaggi in Inghilterra e scelsero il castello reale di Windsor come modello principale per una ricostruzione romantica neogotica. I lavori si svolsero tra il 1840 e il 1871. Il progetto iniziò secondo i piani dell’architetto viennese Franz Beer; dopo la sua morte, l’architetto degli Schwarzenberg, Damasus Deworezky, proseguì i lavori e contribuì soprattutto alla progettazione degli splendidi interni. La trasformazione interessò anche il parco e il paesaggio circostante. Ne nacque un complesso di torri, merli e facciate articolate che richiama un’immagine romantica del Medioevo, mentre gli interni riflettono la ricchezza e le ambizioni culturali della famiglia Schwarzenberg. La famiglia rimase a Hluboká fino alla fine del 1939; nel 1947 la proprietà fu nazionalizzata con la legge speciale Lex Schwarzenberg.',
    factLabel: 'Lo sapevi?',
    fact: 'Il modello principale della ricostruzione neogotica non fu un castello ceco, ma il castello reale inglese di Windsor. L’aspetto attuale prese forma in oltre trent’anni.',
    imageAlt: 'Castello neogotico di Hluboká con torri e merli, vista della facciata principale',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Kasteel Hluboká – het neogotische juweel geïnspireerd op Windsor | Europe Explorer',
    description: 'Ontdek kasteel Hluboká: een koninklijke burcht uit de 13e eeuw, de neogotische verbouwing door de Schwarzenbergs, Windsor als voorbeeld en het landschapspark.',
    kicker: 'Romantische neogotiek boven de Moldau',
    lead: 'De lichte torens, kantelen en rijk gelede gevels geven kasteel Hluboká het uiterlijk van een sprookjesachtige residentie. Achter dat beeld schuilt echter het verhaal van een koninklijke burcht, verschillende adellijke families en een ingrijpende verbouwing die het kasteel tot een van de opvallendste romantische monumenten van Tsjechië maakte.',
    support: 'Ontdek het kasteel en de omgeving op de kaart van Europe Explorer en bekijk hoe deze historische residentie deel uitmaakt van het landschap boven de Moldau.',
    cta: 'Ontdek op de kaart',
    storyTitle: 'Van koninklijke burcht tot de Windsor van Bohemen',
    story: 'De Boheemse koningen stichtten halverwege de dertiende eeuw een wachtburcht op een rotsachtige uitloper boven de Moldau. In de eeuwen daarna veranderde het gebouw verschillende keren van uiterlijk. De heren van Hradec verwierven het domein in 1561 en lieten de gotische burcht twee jaar later verbouwen tot een renaissancekasteel. Na verschillende andere eigenaren kocht Jan Adolf I van Schwarzenberg Hluboká in 1661. De Schwarzenbergs gaven de residentie eerst een barok uiterlijk, maar de beslissende verandering kwam in de negentiende eeuw. Prins Jan Adolf II en zijn vrouw Eleonora lieten zich tijdens hun reizen door Engeland inspireren en kozen Windsor Castle als belangrijkste voorbeeld voor een romantische neogotische verbouwing. De werkzaamheden vonden plaats tussen 1840 en 1871. Het project begon volgens de plannen van de Weense architect Franz Beer; na zijn dood zette de Schwarzenbergse bouwmeester Damasus Deworezky het werk voort en had hij vooral invloed op de rijke interieurs. Ook het park en het omliggende landschap werden bij de verandering betrokken. Zo ontstond een geheel van torens, kantelen en levendige gevels dat een romantisch beeld van de middeleeuwen oproept, terwijl de interieurs de rijkdom en culturele ambities van de familie Schwarzenberg weerspiegelen. De familie bleef tot eind 1939 eigenaar; in 1947 werd het bezit genationaliseerd op grond van de bijzondere wet Lex Schwarzenberg.',
    factLabel: 'Wist je dat?',
    fact: 'Het belangrijkste voorbeeld voor de neogotische verbouwing was niet een Tsjechisch kasteel, maar het Engelse koninklijke Windsor Castle. De huidige vorm ontstond in ruim dertig jaar.',
    imageAlt: 'Neogotisch kasteel Hluboká met torens en kantelen, zicht op de voorgevel',
    back: 'Terug naar Europe Explorer'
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

  const region = regionRegistry.regions.find(item => item.id === 'cz-south-bohemia')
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
    { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
  ]
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Hluboká nad Vltavou',
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: Number(CENTER.lat), longitude: Number(CENTER.lon) }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'TouristAttraction',
      name: NAME,
      alternateName: 'Schloss Frauenberg',
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      geo: { '@type': 'GeoCoordinates', latitude: Number(CENTER.lat), longitude: Number(CENTER.lon) },
      containedInPlace: { '@type': 'AdministrativeArea', name: REGION[lang] + ', ' + COUNTRY[lang] }
    },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="article"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:42px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(38px,5.5vw,68px)/1.08 Manrope,sans-serif;letter-spacing:-2.6px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:35px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 36px}.hero h1{letter-spacing:-1.6px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region.route}">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(NAME)}</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(NAME)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1000" height="667" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
