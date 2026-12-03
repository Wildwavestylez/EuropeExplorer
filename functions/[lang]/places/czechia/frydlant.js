import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/frydlant'
const CENTER = { lat: '50.92148', lon: '15.07869', zoom: '16' }
const REPRESENTATIVE = { lat: 50.92148, lon: 15.07869 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Fr%C3%BDdlant_2017-04_40.jpg/1280px-Fr%C3%BDdlant_2017-04_40.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Fr%C3%BDdlant_2017-04_40.jpg',
  author: 'Miloslav Rejha',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'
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
    "title": "Frýdlant – hrad nad Smědou a příběh Terra Felix | Europe Explorer",
    "description": "Objevte Frýdlant v podhůří Jizerských hor. Poznejte středověký hrad s renesančním zámkem, valdštejnskou Terra Felix, novorenesanční radnici i historické centrum.",
    "kicker": "Město, nad kterým se na čedičové skále zvedá sedm století historie",
    "lead": "Frýdlant leží v údolí Smědé na severním okraji Jizerských hor. Nad městem se tyčí hrad a zámek, v jehož zdech se potkává středověká pevnost, renesanční elegance i příběh Albrechta z Valdštejna.",
    "support": "Na mapě Europe Exploreru můžete prozkoumat historické centrum Frýdlantu, jeho památky i zajímavá místa v okolní krajině.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od pohraniční pevnosti k Terra Felix",
    "story": "Frýdlant vyrostl pod hradem, který vznikl kolem poloviny 13. století na čedičové skále nad Smědou. Jeho poloha chránila obchodní cesty i severní hranici českého království. Roku 1278 získali panství Bibrštejnové a vybudovali zde mohutný hradní palác. V letech 1558–1620 patřil Frýdlant Redernům, za nichž se gotická pevnost proměnila také v reprezentativní šlechtické sídlo: vedle hradu vyrostl renesanční zámek a kaple sv. Anny. Roku 1622 koupil panství Albrecht z Valdštejna. Vytvořil rozsáhlou hospodářskou doménu, jejíž statky zásobovaly jeho vojsko během třicetileté války. Kraji se tehdy říkalo Terra Felix – Šťastná země. Po Valdštejnově smrti přešel Frýdlant na Gallasovy a později Clam-Gallasovy, kteří zdejší sídlo vlastnili až do roku 1945. Mimořádný je i příběh zpřístupnění hradu: už roku 1801 otevřeli Clam-Gallasové část sbírek veřejnosti. Vzniklo tak nejstarší hradní muzeum ve střední Evropě, jehož historické interiéry dodnes představují původní vybavení, zbrojnici i každodenní život šlechtického sídla. Samotné město připomíná také novorenesanční radnice z let 1893–1896, navržená vídeňským architektem Franzem Neumannem. V její budově sídlí muzeum regionu. K dalším zdejším zvláštnostem patří mechanický Frýdlantský betlém spojený s řezbářem Gustavem Simonem. Frýdlant tak není jen kulisou slavného hradu: je historickým centrem kraje, jehož příběh propojuje obchodní stezky, šlechtickou reprezentaci, válečné dějiny i řemeslnou tradici.",
    "factLabel": "Věděli jste?",
    "fact": "Clam-Gallasové zpřístupnili část hradu Frýdlant veřejnosti už v roce 1801. Vzniklo zde nejstarší hradní muzeum ve střední Evropě.",
    "imageAlt": "Hrad a renesanční zámek Frýdlant na čedičové skále nad městem",
    "back": "Zpět na Česko"
  },
  "de": {
    "locale": "de_DE",
    "title": "Friedland im Isergebirge – Burg, Renaissance und die Terra Felix | Europe Explorer",
    "description": "Entdecken Sie Frýdlant (Friedland) am Fuß des Isergebirges: die mittelalterliche Burg mit Renaissance-Schloss, Wallensteins Terra Felix und das historische Stadtzentrum.",
    "kicker": "Eine Stadt, über der sieben Jahrhunderte Geschichte auf einem Basaltfelsen thronen",
    "lead": "Frýdlant, auf Deutsch Friedland, liegt im Tal der Smědá am Nordrand des Isergebirges. Über der Stadt erhebt sich eine Burg- und Schlossanlage, in der mittelalterliche Wehrhaftigkeit, Renaissancekunst und die Geschichte Albrecht von Wallensteins zusammentreffen.",
    "support": "Auf der Europe-Explorer-Karte können Sie die historische Altstadt, ihre Sehenswürdigkeiten und weitere Orte der Umgebung entdecken.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Von der Grenzfestung zur Terra Felix",
    "story": "Friedland entstand unterhalb einer Burg, die um die Mitte des 13. Jahrhunderts auf einem Basaltfelsen über der Smědá errichtet wurde. Ihre Lage sollte Handelswege und die Nordgrenze des Königreichs Böhmen schützen. 1278 kam die Herrschaft an die Bibersteiner, die einen mächtigen Burgpalast errichten ließen. Von 1558 bis 1620 gehörte Friedland den Redern. Unter ihnen wurde die gotische Festung zu einer repräsentativen Adelsresidenz erweitert: Neben der Burg entstanden ein Renaissance-Schloss und die St.-Anna-Kapelle. 1622 erwarb Albrecht von Wallenstein die Herrschaft. Er schuf ein großes Wirtschaftsgebiet, dessen Güter während des Dreißigjährigen Krieges seine Armee versorgten. Die Region erhielt damals den Namen Terra Felix – glückliches Land. Nach Wallensteins Tod ging Friedland an die Gallas und später an die Clam-Gallas über, die das Anwesen bis 1945 besaßen. Bemerkenswert ist auch die frühe Öffnung für Besucher: Bereits 1801 machten die Clam-Gallas einen Teil der Sammlungen zugänglich. Damit entstand das älteste Burgmuseum Mitteleuropas. Die historischen Räume zeigen bis heute originale Ausstattung, eine Waffensammlung und Einblicke in den Alltag einer adeligen Residenz. Die Stadt selbst wird unter anderem vom Neorenaissance-Rathaus geprägt, das 1893 bis 1896 nach Plänen des Wiener Architekten Franz Neumann entstand. Im Gebäude befindet sich ein Museum zur Geschichte der Region. Eine weitere Besonderheit ist die mechanische Friedländer Weihnachtskrippe, die mit dem Schnitzer Gustav Simon verbunden ist. Friedland ist somit weit mehr als die Kulisse seiner berühmten Burg: Es ist das historische Zentrum einer Region, deren Geschichte Handelswege, Adelskultur, Kriegsereignisse und Handwerk verbindet.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Familie Clam-Gallas öffnete Teile der Burg Friedland bereits 1801 für Besucher. Damit entstand das älteste Burgmuseum Mitteleuropas.",
    "imageAlt": "Burg und Renaissance-Schloss Frýdlant auf einem Basaltfelsen über der Stadt",
    "back": "Zurück nach Tschechien"
  },
  "en": {
    "locale": "en_US",
    "title": "Frýdlant – a medieval castle above the Smědá and the story of Terra Felix | Europe Explorer",
    "description": "Discover Frýdlant in the foothills of the Jizera Mountains: its medieval castle and Renaissance château, Wallenstein’s Terra Felix, neo-Renaissance town hall and historic centre.",
    "kicker": "A town crowned by seven centuries of history on a basalt rock",
    "lead": "Frýdlant lies in the Smědá valley on the northern edge of the Jizera Mountains. Above the town rises a castle and château complex where a medieval stronghold, Renaissance elegance and the story of Albrecht von Wallenstein meet.",
    "support": "Explore Frýdlant’s historic centre, landmarks and surrounding places on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "From a border fortress to Terra Felix",
    "story": "Frýdlant grew beneath a castle founded around the middle of the 13th century on a basalt rock above the Smědá River. Its position helped protect trade routes and the northern frontier of the Kingdom of Bohemia. In 1278 the estate passed to the Biberstein family, who built a massive castle palace. From 1558 to 1620 Frýdlant belonged to the Redern family. Under their rule, the Gothic fortress also became a distinguished aristocratic residence: a Renaissance château and the Chapel of St Anne were added beside the castle. In 1622 Albrecht von Wallenstein purchased the estate. He built an extensive economic domain whose lands supplied his army during the Thirty Years’ War. The region became known as Terra Felix – the Happy Land. After Wallenstein’s death, Frýdlant passed to the Gallas and later the Clam-Gallas family, who owned the estate until 1945. The castle has another remarkable distinction: in 1801 the Clam-Gallas family opened part of its collections to the public. This created the oldest castle museum in Central Europe, whose historic interiors still reveal original furnishings, an armoury and the daily life of an aristocratic household. The town itself is also marked by its Neo-Renaissance town hall, built between 1893 and 1896 to a design by Viennese architect Franz Neumann. The building houses a museum dedicated to the region. Another local curiosity is the mechanical Frýdlant Nativity Scene, associated with woodcarver Gustav Simon. Frýdlant is therefore more than the setting of a famous castle: it is the historic centre of a region shaped by trade routes, aristocratic ambition, war and craftsmanship.",
    "factLabel": "Did you know?",
    "fact": "The Clam-Gallas family opened part of Frýdlant Castle to the public as early as 1801, creating the oldest castle museum in Central Europe.",
    "imageAlt": "Frýdlant Castle and Renaissance château rising from a basalt rock above the town",
    "back": "Back to Czechia"
  },
  "es": {
    "locale": "es_ES",
    "title": "Frýdlant – castillo medieval sobre el río Smědá y la historia de Terra Felix | Europe Explorer",
    "description": "Descubre Frýdlant, al pie de los montes Jizera: su castillo medieval y palacio renacentista, la Terra Felix de Wallenstein y el centro histórico.",
    "kicker": "Una ciudad coronada por siete siglos de historia sobre una roca basáltica",
    "lead": "Frýdlant se encuentra en el valle del río Smědá, en el extremo norte de los montes Jizera. Sobre la ciudad se alza un conjunto de castillo y palacio donde se encuentran la fortaleza medieval, la elegancia renacentista y la historia de Albrecht von Wallenstein.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico de Frýdlant, sus monumentos y los lugares de los alrededores.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De fortaleza fronteriza a Terra Felix",
    "story": "Frýdlant creció bajo un castillo levantado hacia mediados del siglo XIII sobre una roca basáltica junto al río Smědá. Su posición protegía las rutas comerciales y la frontera norte del Reino de Bohemia. En 1278 el señorío pasó a la familia Biberstein, que construyó un imponente palacio fortificado. Entre 1558 y 1620 Frýdlant perteneció a los Redern. Bajo su dominio, la fortaleza gótica se convirtió también en una residencia aristocrática representativa: junto al castillo se construyeron un palacio renacentista y la capilla de Santa Ana. En 1622 Albrecht von Wallenstein compró el señorío. Creó un vasto dominio económico cuyas propiedades abastecían a su ejército durante la guerra de los Treinta Años. La región recibió entonces el nombre de Terra Felix, la Tierra Feliz. Tras la muerte de Wallenstein, Frýdlant pasó a los Gallas y más tarde a los Clam-Gallas, que conservaron la propiedad hasta 1945. El castillo posee además una distinción excepcional: en 1801 los Clam-Gallas abrieron al público parte de sus colecciones. Así nació el museo de castillo más antiguo de Europa Central, cuyos interiores históricos aún muestran mobiliario original, una armería y aspectos de la vida cotidiana de una residencia noble. La ciudad también está marcada por su ayuntamiento neorrenacentista, construido entre 1893 y 1896 según el proyecto del arquitecto vienés Franz Neumann. El edificio alberga un museo dedicado a la región. Otra curiosidad local es el belén mecánico de Frýdlant, vinculado al tallista Gustav Simon. Frýdlant es mucho más que el escenario de un castillo famoso: es el centro histórico de una región marcada por las rutas comerciales, la nobleza, la guerra y la artesanía.",
    "factLabel": "¿Sabías que…?",
    "fact": "La familia Clam-Gallas abrió parte del castillo de Frýdlant al público ya en 1801. Así nació el museo de castillo más antiguo de Europa Central.",
    "imageAlt": "Castillo y palacio renacentista de Frýdlant sobre una roca basáltica",
    "back": "Volver a Chequia"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Frýdlant – château médiéval au-dessus de la Smědá et histoire de Terra Felix | Europe Explorer",
    "description": "Découvrez Frýdlant, au pied des monts Jizera : son château médiéval et son palais Renaissance, la Terra Felix de Wallenstein et son centre historique.",
    "kicker": "Une ville couronnée par sept siècles d’histoire sur un rocher basaltique",
    "lead": "Frýdlant se trouve dans la vallée de la Smědá, à la lisière nord des monts Jizera. Au-dessus de la ville s’élève un ensemble fortifié où se rencontrent forteresse médiévale, élégance Renaissance et histoire d’Albrecht von Wallenstein.",
    "support": "Explorez sur la carte Europe Explorer le centre historique de Frýdlant, ses monuments et les sites des environs.",
    "cta": "Explorer sur la carte",
    "storyTitle": "De forteresse frontalière à Terra Felix",
    "story": "Frýdlant s’est développé au pied d’un château construit vers le milieu du XIIIe siècle sur un rocher basaltique dominant la Smědá. Sa position permettait de protéger les routes commerciales et la frontière nord du royaume de Bohême. En 1278, le domaine passa aux Biberstein, qui firent édifier un imposant palais fortifié. De 1558 à 1620, Frýdlant appartint à la famille Redern. Sous leur autorité, la forteresse gothique devint aussi une résidence aristocratique prestigieuse : un palais Renaissance et la chapelle Sainte-Anne furent ajoutés au château. En 1622, Albrecht von Wallenstein acheta le domaine. Il constitua un vaste territoire économique dont les terres approvisionnaient son armée pendant la guerre de Trente Ans. La région fut alors appelée Terra Felix, la Terre heureuse. Après la mort de Wallenstein, Frýdlant passa aux Gallas puis aux Clam-Gallas, qui conservèrent le domaine jusqu’en 1945. Le château possède une autre particularité remarquable : dès 1801, les Clam-Gallas ouvrirent une partie de leurs collections au public. Ce fut la naissance du plus ancien musée de château d’Europe centrale ; ses intérieurs historiques présentent encore du mobilier d’origine, une armurerie et des témoignages de la vie quotidienne d’une résidence noble. La ville est également marquée par son hôtel de ville néo-Renaissance, construit entre 1893 et 1896 d’après les plans de l’architecte viennois Franz Neumann. Le bâtiment abrite un musée consacré à la région. Autre curiosité locale : la crèche mécanique de Frýdlant, liée au sculpteur sur bois Gustav Simon. Frýdlant est donc bien plus que le décor d’un château célèbre : c’est le centre historique d’une région façonnée par les routes commerciales, l’aristocratie, la guerre et l’artisanat.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La famille Clam-Gallas ouvrit une partie du château de Frýdlant au public dès 1801, créant ainsi le plus ancien musée de château d’Europe centrale.",
    "imageAlt": "Le château et palais Renaissance de Frýdlant sur un rocher basaltique dominant la ville",
    "back": "Retour en Tchéquie"
  },
  "it": {
    "locale": "it_IT",
    "title": "Frýdlant – il castello medievale sulla Smědá e la storia di Terra Felix | Europe Explorer",
    "description": "Scopri Frýdlant ai piedi dei monti Jizera: il castello medievale con il palazzo rinascimentale, la Terra Felix di Wallenstein e il centro storico.",
    "kicker": "Una città coronata da sette secoli di storia su una rupe basaltica",
    "lead": "Frýdlant sorge nella valle della Smědá, sul margine settentrionale dei monti Jizera. Sopra la città si innalza un complesso di castello e palazzo in cui si incontrano fortezza medievale, eleganza rinascimentale e la storia di Albrecht von Wallenstein.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico di Frýdlant, i suoi monumenti e i luoghi nei dintorni.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Da fortezza di confine a Terra Felix",
    "story": "Frýdlant si sviluppò ai piedi di un castello costruito intorno alla metà del XIII secolo su una rupe basaltica sopra il fiume Smědá. La sua posizione proteggeva le vie commerciali e il confine settentrionale del Regno di Boemia. Nel 1278 il feudo passò alla famiglia Biberstein, che vi fece costruire un imponente palazzo fortificato. Dal 1558 al 1620 Frýdlant appartenne ai Redern. Sotto il loro dominio, la fortezza gotica divenne anche una prestigiosa residenza aristocratica: accanto al castello furono aggiunti un palazzo rinascimentale e la cappella di Sant’Anna. Nel 1622 Albrecht von Wallenstein acquistò il feudo. Creò un vasto dominio economico, le cui proprietà rifornivano il suo esercito durante la guerra dei Trent’anni. La regione fu allora chiamata Terra Felix, Terra Felice. Dopo la morte di Wallenstein, Frýdlant passò ai Gallas e poi ai Clam-Gallas, che conservarono la proprietà fino al 1945. Il castello vanta un’altra particolarità: già nel 1801 i Clam-Gallas aprirono al pubblico parte delle loro collezioni. Nacque così il più antico museo castellano dell’Europa centrale, i cui ambienti storici conservano arredi originali, un’armeria e testimonianze della vita quotidiana di una residenza nobiliare. La città è caratterizzata anche dal municipio neorinascimentale, costruito tra il 1893 e il 1896 su progetto dell’architetto viennese Franz Neumann. L’edificio ospita un museo dedicato alla regione. Un’altra curiosità locale è il presepe meccanico di Frýdlant, legato all’intagliatore Gustav Simon. Frýdlant è quindi molto più dello scenario di un castello famoso: è il centro storico di una regione plasmata da rotte commerciali, nobiltà, guerre e artigianato.",
    "factLabel": "Lo sapevi?",
    "fact": "La famiglia Clam-Gallas aprì al pubblico parte del castello di Frýdlant già nel 1801, dando vita al più antico museo castellano dell’Europa centrale.",
    "imageAlt": "Il castello e palazzo rinascimentale di Frýdlant su una rupe basaltica sopra la città",
    "back": "Torna in Cechia"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Frýdlant – middeleeuws kasteel boven de Smědá en het verhaal van Terra Felix | Europe Explorer",
    "description": "Ontdek Frýdlant aan de voet van het IJzergebergte: het middeleeuwse kasteel met renaissancepaleis, Wallensteins Terra Felix en het historische centrum.",
    "kicker": "Een stad bekroond door zeven eeuwen geschiedenis op een basaltrots",
    "lead": "Frýdlant ligt in het dal van de Smědá, aan de noordrand van het IJzergebergte. Boven de stad verheft zich een kasteelcomplex waar een middeleeuwse vesting, renaissance-elegantie en het verhaal van Albrecht von Wallenstein samenkomen.",
    "support": "Verken het historische centrum van Frýdlant, de bezienswaardigheden en de omgeving op de Europe Explorer-kaart.",
    "cta": "Verken op de kaart",
    "storyTitle": "Van grensvesting tot Terra Felix",
    "story": "Frýdlant ontstond onder een kasteel dat rond het midden van de dertiende eeuw werd gebouwd op een basaltrots boven de Smědá. De ligging beschermde handelsroutes en de noordgrens van het Koninkrijk Bohemen. In 1278 kwam het domein in handen van de familie Biberstein, die een imposant kasteelpalies liet bouwen. Van 1558 tot 1620 behoorde Frýdlant toe aan de familie Redern. Onder hun bestuur werd de gotische vesting ook een representatieve adellijke residentie: naast het kasteel verrezen een renaissancepaleis en de Sint-Annakerk. In 1622 kocht Albrecht von Wallenstein het domein. Hij bouwde een uitgestrekt economisch gebied op waarvan de landgoederen zijn leger tijdens de Dertigjarige Oorlog bevoorraadden. De streek kreeg toen de naam Terra Felix – het Gelukkige Land. Na Wallensteins dood ging Frýdlant over naar de families Gallas en later Clam-Gallas, die het landgoed tot 1945 bezaten. Het kasteel heeft nog een bijzondere primeur: in 1801 stelden de Clam-Gallas een deel van hun collecties open voor het publiek. Zo ontstond het oudste kasteelmuseum van Centraal-Europa. De historische vertrekken tonen nog altijd originele meubels, een wapencollectie en het dagelijkse leven in een adellijke residentie. De stad wordt ook gekenmerkt door het neorenaissance-stadhuis, dat tussen 1893 en 1896 werd gebouwd naar een ontwerp van de Weense architect Franz Neumann. In het gebouw is een museum over de regio gevestigd. Een andere plaatselijke bijzonderheid is de mechanische kerststal van Frýdlant, verbonden met houtsnijder Gustav Simon. Frýdlant is dus veel meer dan het decor van een beroemd kasteel: het is het historische centrum van een streek gevormd door handelsroutes, adel, oorlog en ambacht.",
    "factLabel": "Wist je dat?",
    "fact": "De familie Clam-Gallas stelde een deel van kasteel Frýdlant al in 1801 open voor bezoekers. Daarmee ontstond het oudste kasteelmuseum van Centraal-Europa.",
    "imageAlt": "Kasteel Frýdlant en het renaissancepaleis op een basaltrots boven de stad",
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
    { '@type':'ListItem', position:regionIsLinkable ? 3 : 2, name:'Frýdlant', item:canonical }
  ]
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Frýdlant', alternateName:['Friedland','Friedland im Isergebirge'], containedInPlace:{ '@type':'AdministrativeArea', name:'Liberecký kraj, Czechia' }, description:t.description, url:canonical, geo:{ '@type':'GeoCoordinates', latitude:REPRESENTATIVE.lat, longitude:REPRESENTATIVE.lon } },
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
    '<span aria-current="page">Frýdlant</span></nav>\n' +
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>Frýdlant</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>\n' +
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="853" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>\n' +
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section></main>\n' +
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>\n' +
    '</div></body></html>'
  return new Response(html, { headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'} })
}
