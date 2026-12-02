import { westBohemiaBreadcrumb, westBohemiaRelated } from '../../../_lib/west-bohemia-navigation.js'
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/karlovy-vary'
const CENTER = { lat: '50.22585', lon: '12.8820', zoom: '17' }
const LANGS = {
  cs: {
    locale:'cs_CZ', title:'Karlovy Vary – Mlýnská kolonáda, prameny a příběh Josefa Zítka | Europe Explorer',
    description:'Objevte Karlovy Vary: Mlýnskou kolonádu Josefa Zítka, pět minerálních pramenů, lázeňskou architekturu a příběh světového lázeňského města.',
    eyebrow:'ČESKO · ZÁPADNÍ ČECHY', kicker:'Město, kde se architektura potkává s léčivými prameny',
    lead:'V údolí říčky Teplé vyrostlo jedno z nejslavnějších evropských lázeňských měst. Jeho podobu dodnes určuje dlouhá promenáda Mlýnské kolonády – dílo architekta, jehož životní příběh se později propojil i s jihočeskými Lčovicemi.',
    hook:'Karlovy Vary nejsou jen souborem krásných kolonád. Jsou městem, které vyrostlo kolem horkých minerálních pramenů a postupně proměnilo celé údolí Teplé v jedinečnou lázeňskou krajinu. Podle známé pověsti objevil zdejší horký pramen při lovu doprovod Karla IV.; město získalo privilegia roku 1370. Nejvýraznější architektonickou stopu zanechalo 19. století, kdy se podél řeky začaly řadit kolonády, lázeňské domy, divadlo a reprezentativní hotely. Od roku 2021 jsou Karlovy Vary součástí sériového zápisu UNESCO Great Spa Towns of Europe.',
    support:'Na mapě prozkoumejte kolonády, prameny, lázeňské památky i další místa v údolí Teplé.',
    cta:'Prozkoumat město', back:'Zpět na Europe Explorer', tag:'LÁZEŇSKÉ MĚSTO',
    imageAlt:'Dlouhá sloupová Mlýnská kolonáda v Karlových Varech, navržená Josefem Zítkem',
    storyTitle:'Kolonáda, která nese Zítkův rukopis',
    story:'Největší a nejdelší karlovarská kolonáda vznikala v letech 1871 až 1881 podle projektu Josefa Zítka. Monumentální pseudorenesanční stavba s dlouhým sloupovým průčelím působí téměř jako kamenný chrám zasvěcený lázeňské promenádě. Její horní atiku zdobí dvanáct alegorických soch představujících měsíce roku a uvnitř se nachází pět minerálních pramenů: Mlýnský, Rusalka, knížete Václava, Libuše a Skalní. Slavnostní otevření se konalo 5. června 1881. Kolonáda tak není pouhou kulisou pro procházku – je promyšlenou architekturou, která spojuje léčebný rituál, společenský život a reprezentaci města.',
    personalTitle:'Od Karlových Varů až do Lčovic',
    personal:'Josef Zítek je spojený také s příběhem, který vede daleko od západočeských lázní. Po požáru Národního divadla v roce 1881 se stáhl z velkých veřejných zakázek a pozdější léta trávil převážně na zámku ve Lčovicích na Šumavě, který patřil jeho manželce. Právě tam se jeho život propojil s krajinou malých jihočeských obcí. Je to krásná připomínka, že za monumentální stavbou v Karlových Varech nestojí jen slavné jméno z učebnic, ale člověk s vlastním, mnohem tišším životním příběhem.',
    fact:'Mlýnská kolonáda ukrývá pět minerálních pramenů a její atiku zdobí dvanáct soch měsíců v roce.'
  },
  de: {
    locale:'de_DE', title:'Karlsbad – die Mühlbrunnenkolonnade und Josef Zíteks Geschichte | Europe Explorer',
    description:'Entdecke Karlsbad mit der Mühlbrunnenkolonnade von Josef Zítek, fünf Mineralquellen und der Architektur eines berühmten europäischen Kurortes.',
    eyebrow:'TSCHECHIEN · WESTBÖHMEN', kicker:'Wo Architektur auf heilende Quellen trifft',
    lead:'Im Tal der Teplá entstand einer der berühmtesten Kurorte Europas. Sein Bild prägt bis heute die lange Mühlbrunnenkolonnade – ein Werk eines Architekten, dessen Lebensgeschichte später auch mit dem südböhmischen Lčovice verbunden war.',
    hook:'Karlsbad ist weit mehr als eine Reihe schöner Kolonnaden. Die Stadt wuchs rund um heiße Mineralquellen und verwandelte das Tal der Teplá nach und nach in eine einzigartige Kur-Landschaft. Der Überlieferung nach entdeckte das Gefolge Karls IV. die Quelle während einer Jagd; 1370 erhielt der Ort Stadtrechte. Sein architektonisches Gesicht wurde besonders im 19. Jahrhundert geprägt, als Kolonnaden, Kurhäuser, Theater und repräsentative Hotels entlang des Flusses entstanden. Seit 2021 gehört Karlsbad zum seriellen UNESCO-Welterbe Great Spa Towns of Europe.',
    support:'Entdecke auf der Karte Kolonnaden, Quellen, Kurdenkmäler und weitere Orte im Tal der Teplá.',
    cta:'Stadt erkunden', back:'Zurück zu Europe Explorer', tag:'KURSTADT',
    imageAlt:'Die lange Säulenhalle der Mühlbrunnenkolonnade in Karlsbad, entworfen von Josef Zítek',
    storyTitle:'Eine Kolonnade mit Zíteks Handschrift',
    story:'Die größte und längste Kolonnade Karlsbads entstand zwischen 1871 und 1881 nach einem Entwurf von Josef Zítek. Mit ihrer monumentalen Säulenfront wirkt die neorenaissanceartige Anlage beinahe wie ein steinerner Tempel der Kurpromenade. Die Attika schmücken zwölf allegorische Figuren der Monate; im Inneren entspringen fünf Mineralquellen: Mühlbrunnen, Rusalka, Fürst-Wenzel-, Libussa- und Felsenquelle. Die feierliche Eröffnung fand am 5. Juni 1881 statt. Die Kolonnade ist damit weit mehr als eine schöne Kulisse: Sie verbindet die Trinkkur, das gesellschaftliche Leben und die repräsentative Architektur der Stadt.',
    personalTitle:'Von Karlsbad bis nach Lčovice',
    personal:'Josef Zíteks Lebensgeschichte führt auch weit weg von den westböhmischen Kurorten. Nach dem Brand des Prager Nationaltheaters im Jahr 1881 zog er sich von großen öffentlichen Bauaufträgen zurück und verbrachte seine späteren Jahre überwiegend auf Schloss Lčovice im Böhmerwald, das seiner Frau gehörte. Dort verband sich sein Leben mit der stilleren Landschaft südböhmischer Dörfer. Hinter dem berühmten Architektennamen stand also auch ein Mensch mit einer ganz anderen, ruhigeren Lebensgeschichte.',
    fact:'Die Mühlbrunnenkolonnade beherbergt fünf Mineralquellen; zwölf allegorische Figuren stellen die Monate dar.'
  },
  en: {
    locale:'en_US', title:'Karlovy Vary – the Mill Colonnade and the story of Josef Zítek | Europe Explorer',
    description:'Explore Karlovy Vary, the Mill Colonnade designed by Josef Zítek, its five mineral springs and the heritage of a celebrated European spa town.',
    eyebrow:'CZECHIA · WEST BOHEMIA', kicker:'Where architecture meets healing springs',
    lead:'In the valley of the Teplá River grew one of Europe’s most celebrated spa towns. Its identity is still shaped by the long Mill Colonnade – a landmark by an architect whose later life became connected with Lčovice in South Bohemia.',
    hook:'Karlovy Vary is more than a collection of elegant colonnades. It grew around hot mineral springs and gradually transformed the Teplá valley into a remarkable spa landscape. According to the familiar legend, members of Charles IV’s hunting party discovered the spring; the settlement received town privileges in 1370. Much of the town’s distinctive architectural character emerged in the 19th century, when colonnades, spa houses, a theatre and grand hotels lined the river. Since 2021, Karlovy Vary has formed part of the UNESCO World Heritage property Great Spa Towns of Europe.',
    support:'Explore the colonnades, springs, spa landmarks and other places throughout the Teplá valley on the map.',
    cta:'Explore the city', back:'Back to Europe Explorer', tag:'SPA TOWN',
    imageAlt:'The long colonnaded facade of the Mill Colonnade in Karlovy Vary, designed by Josef Zítek',
    storyTitle:'A colonnade bearing Zítek’s signature',
    story:'The largest and longest colonnade in Karlovy Vary was built between 1871 and 1881 to a design by Josef Zítek. Its monumental Neo-Renaissance structure, with a seemingly endless row of columns, feels almost like a stone temple devoted to the spa promenade. Twelve allegorical statues representing the months of the year decorate the attic, while five mineral springs emerge inside: the Mill, Rusalka, Prince Wenceslas, Libuše and Rock springs. The colonnade officially opened on 5 June 1881. It is not simply an elegant backdrop for a stroll; it is architecture designed around the rituals of the spa, public life and the city’s civic identity.',
    personalTitle:'From Karlovy Vary to Lčovice',
    personal:'Josef Zítek’s story also leads far beyond the West Bohemian spa region. After the fire that devastated Prague’s National Theatre in 1881, he withdrew from major public commissions and spent much of his later life at Lčovice Chateau in the Šumava foothills, which belonged to his wife. There, his life became connected with the quieter landscape of small South Bohemian villages. It is a reminder that behind the famous architect’s name was a person with a more private and unexpected story.',
    fact:'The Mill Colonnade shelters five mineral springs, and twelve allegorical statues represent the months of the year.'
  },
  es: {
    locale:'es_ES', title:'Karlovy Vary – la Columnata del Molino y la historia de Josef Zítek | Europe Explorer',
    description:'Descubre Karlovy Vary, la Columnata del Molino diseñada por Josef Zítek, sus cinco manantiales minerales y su patrimonio termal.',
    eyebrow:'CHEQUIA · BOHEMIA OCCIDENTAL', kicker:'Donde la arquitectura se encuentra con las aguas termales',
    lead:'En el valle del río Teplá nació una de las ciudades balneario más famosas de Europa. Su imagen sigue marcada por la larga Columnata del Molino, obra de un arquitecto cuya vida posterior también quedó ligada a Lčovice, en Bohemia del Sur.',
    hook:'Karlovy Vary es mucho más que un conjunto de elegantes columnatas. La ciudad creció alrededor de fuentes minerales calientes y transformó poco a poco el valle del Teplá en un paisaje termal único. Según la conocida leyenda, miembros del séquito de Carlos IV descubrieron el manantial durante una cacería; la localidad recibió privilegios urbanos en 1370. Gran parte de su carácter arquitectónico actual surgió en el siglo XIX, cuando aparecieron junto al río columnatas, casas de baños, un teatro y grandes hoteles. Desde 2021, Karlovy Vary forma parte del bien UNESCO Great Spa Towns of Europe.',
    support:'Explora en el mapa las columnatas, los manantiales, los monumentos balnearios y otros lugares del valle del Teplá.',
    cta:'Explorar la ciudad', back:'Volver a Europe Explorer', tag:'CIUDAD BALNEARIO',
    imageAlt:'La larga fachada porticada de la Columnata del Molino de Karlovy Vary, diseñada por Josef Zítek',
    storyTitle:'Una columnata con la firma de Zítek',
    story:'La mayor y más larga columnata de Karlovy Vary se construyó entre 1871 y 1881 según el proyecto de Josef Zítek. Su monumental estructura neorrenacentista, con una larga sucesión de columnas, parece casi un templo de piedra dedicado al paseo balneario. La parte superior está adornada con doce esculturas alegóricas que representan los meses del año y en su interior brotan cinco manantiales minerales: Molino, Rusalka, Príncipe Wenceslao, Libuše y Roca. La inauguración oficial tuvo lugar el 5 de junio de 1881. No es solo un hermoso escenario para pasear, sino una arquitectura que une los rituales termales, la vida social y la identidad de la ciudad.',
    personalTitle:'De Karlovy Vary a Lčovice',
    personal:'La historia de Josef Zítek también nos lleva mucho más allá de los balnearios de Bohemia occidental. Tras el incendio que dañó gravemente el Teatro Nacional de Praga en 1881, se apartó de los grandes encargos públicos y pasó buena parte de sus últimos años en el castillo de Lčovice, en las estribaciones de Šumava, propiedad de su esposa. Allí su vida quedó ligada al paisaje más tranquilo de los pequeños pueblos de Bohemia del Sur. Detrás del célebre nombre del arquitecto había también una persona con una historia íntima e inesperada.',
    fact:'La Columnata del Molino alberga cinco manantiales minerales y doce esculturas alegóricas de los meses del año.'
  },
  fr: {
    locale:'fr_FR', title:'Karlovy Vary – la colonnade du Moulin et l’histoire de Josef Zítek | Europe Explorer',
    description:'Découvrez Karlovy Vary, la colonnade du Moulin conçue par Josef Zítek, ses cinq sources minérales et son patrimoine thermal.',
    eyebrow:'TCHÉQUIE · BOHÊME DE L’OUEST', kicker:'Quand l’architecture rencontre les sources thermales',
    lead:'Dans la vallée de la Teplá s’est développée l’une des villes thermales les plus célèbres d’Europe. Son identité reste marquée par la longue colonnade du Moulin, œuvre d’un architecte dont la vie s’est ensuite liée à Lčovice, en Bohême du Sud.',
    hook:'Karlovy Vary ne se résume pas à un ensemble de belles colonnades. La ville s’est développée autour de sources minérales chaudes et a peu à peu transformé la vallée de la Teplá en un paysage thermal singulier. Selon la légende, des membres de la suite de Charles IV découvrirent la source lors d’une chasse ; la localité reçut ses privilèges urbains en 1370. Une grande partie de son caractère architectural actuel date du XIXe siècle, lorsque colonnades, établissements thermaux, théâtre et grands hôtels se sont installés le long de la rivière. Depuis 2021, Karlovy Vary fait partie du bien UNESCO Great Spa Towns of Europe.',
    support:'Explorez sur la carte les colonnades, les sources, les monuments thermaux et d’autres lieux de la vallée de la Teplá.',
    cta:'Explorer la ville', back:'Retour à Europe Explorer', tag:'VILLE THERMALE',
    imageAlt:'La longue façade à colonnades de la colonnade du Moulin à Karlovy Vary, conçue par Josef Zítek',
    storyTitle:'Une colonnade portant la signature de Zítek',
    story:'La plus grande et la plus longue colonnade de Karlovy Vary fut construite entre 1871 et 1881 d’après le projet de Josef Zítek. Son architecture néo-Renaissance monumentale, rythmée par une longue rangée de colonnes, évoque presque un temple de pierre dédié à la promenade thermale. L’attique est orné de douze statues allégoriques représentant les mois de l’année et cinq sources minérales jaillissent à l’intérieur : les sources du Moulin, Rusalka, du Prince Venceslas, Libuše et du Rocher. Son inauguration officielle eut lieu le 5 juin 1881. Elle n’est pas qu’un décor élégant : son architecture unit les rituels thermaux, la vie sociale et l’identité de la ville.',
    personalTitle:'De Karlovy Vary à Lčovice',
    personal:'L’histoire de Josef Zítek mène aussi bien au-delà des villes thermales de Bohême occidentale. Après l’incendie qui ravagea le Théâtre national de Prague en 1881, il se retira des grands projets publics et passa une grande partie de ses dernières années au château de Lčovice, dans les contreforts de la Šumava, qui appartenait à son épouse. Sa vie se lia alors au paysage plus discret des petits villages de Bohême du Sud. Derrière le nom célèbre de l’architecte se trouvait aussi un homme à l’existence plus intime et inattendue.',
    fact:'La colonnade du Moulin abrite cinq sources minérales et douze statues allégoriques figurant les mois de l’année.'
  },
  it: {
    locale:'it_IT', title:'Karlovy Vary – il Colonnato del Mulino e la storia di Josef Zítek | Europe Explorer',
    description:'Scopri Karlovy Vary, il Colonnato del Mulino progettato da Josef Zítek, le sue cinque sorgenti minerali e il patrimonio termale.',
    eyebrow:'CECHIA · BOEMIA OCCIDENTALE', kicker:'Dove l’architettura incontra le sorgenti termali',
    lead:'Nella valle del fiume Teplá è nata una delle città termali più celebri d’Europa. La sua immagine è ancora dominata dal lungo Colonnato del Mulino, opera di un architetto la cui vita si legò in seguito anche a Lčovice, nella Boemia meridionale.',
    hook:'Karlovy Vary è molto più di un insieme di eleganti colonnati. La città nacque attorno a sorgenti minerali calde e trasformò gradualmente la valle del Teplá in un paesaggio termale unico. Secondo la leggenda, alcuni membri del seguito di Carlo IV scoprirono la sorgente durante una battuta di caccia; la località ottenne i privilegi cittadini nel 1370. Gran parte del suo carattere architettonico attuale risale al XIX secolo, quando lungo il fiume sorsero colonnati, edifici termali, un teatro e grandi alberghi. Dal 2021 Karlovy Vary fa parte del sito UNESCO Great Spa Towns of Europe.',
    support:'Esplora sulla mappa i colonnati, le sorgenti, i monumenti termali e gli altri luoghi della valle del Teplá.',
    cta:'Esplora la città', back:'Torna a Europe Explorer', tag:'CITTÀ TERMALE',
    imageAlt:'La lunga facciata colonnata del Colonnato del Mulino a Karlovy Vary, progettato da Josef Zítek',
    storyTitle:'Un colonnato con la firma di Zítek',
    story:'Il colonnato più grande e lungo di Karlovy Vary fu costruito tra il 1871 e il 1881 su progetto di Josef Zítek. La sua monumentale struttura neorinascimentale, con una lunga sequenza di colonne, sembra quasi un tempio di pietra dedicato alla passeggiata termale. L’attico è decorato con dodici statue allegoriche che rappresentano i mesi dell’anno e al suo interno sgorgano cinque sorgenti minerali: Mulino, Rusalka, Principe Venceslao, Libuše e Roccia. L’inaugurazione ufficiale avvenne il 5 giugno 1881. Non è soltanto uno scenario elegante, ma un’architettura che unisce i rituali termali, la vita sociale e l’identità della città.',
    personalTitle:'Da Karlovy Vary a Lčovice',
    personal:'La storia di Josef Zítek conduce anche molto lontano dalle terme della Boemia occidentale. Dopo l’incendio che devastò il Teatro Nazionale di Praga nel 1881, si ritirò dai grandi incarichi pubblici e trascorse gran parte degli ultimi anni al castello di Lčovice, ai piedi della Šumava, che apparteneva a sua moglie. La sua vita si legò così al paesaggio più quieto dei piccoli villaggi della Boemia meridionale. Dietro il nome celebre dell’architetto c’era anche una persona con una storia privata e inattesa.',
    fact:'Il Colonnato del Mulino ospita cinque sorgenti minerali e dodici statue allegoriche dei mesi dell’anno.'
  },
  nl: {
    locale:'nl_NL', title:'Karlovy Vary – de Molencolonnade en het verhaal van Josef Zítek | Europe Explorer',
    description:'Ontdek Karlovy Vary, de Molencolonnade van Josef Zítek, vijf mineraalbronnen en het erfgoed van deze beroemde kuurstad.',
    eyebrow:'TSJECHIË · WEST-BOHEMEN', kicker:'Waar architectuur en geneeskrachtige bronnen samenkomen',
    lead:'In het dal van de Teplá groeide een van Europa’s beroemdste kuuroorden. Het stadsbeeld wordt nog altijd bepaald door de lange Molencolonnade – een ontwerp van een architect wiens latere leven ook verbonden raakte met Lčovice in Zuid-Bohemen.',
    hook:'Karlovy Vary is veel meer dan een verzameling elegante colonnades. De stad groeide rond warme mineraalbronnen en veranderde het dal van de Teplá geleidelijk in een bijzonder kuurlandschap. Volgens de bekende legende ontdekten leden van het gevolg van Karel IV de bron tijdens een jacht; in 1370 kreeg de plaats stadsrechten. Een groot deel van het huidige architectonische karakter ontstond in de 19e eeuw, toen colonnades, kuurgebouwen, een theater en statige hotels langs de rivier verschenen. Sinds 2021 maakt Karlovy Vary deel uit van het UNESCO-werelderfgoed Great Spa Towns of Europe.',
    support:'Ontdek op de kaart de colonnades, bronnen, kuurmonumenten en andere plekken in het dal van de Teplá.',
    cta:'Verken de stad', back:'Terug naar Europe Explorer', tag:'KUURSTAD',
    imageAlt:'De lange zuilengalerij van de Molencolonnade in Karlovy Vary, ontworpen door Josef Zítek',
    storyTitle:'Een colonnade met de signatuur van Zítek',
    story:'De grootste en langste colonnade van Karlovy Vary werd tussen 1871 en 1881 gebouwd naar een ontwerp van Josef Zítek. Met haar monumentale neorenaissancevorm en lange rij zuilen lijkt het bouwwerk bijna op een stenen tempel voor de kuurpromenade. De attiek is versierd met twaalf allegorische beelden van de maanden; binnen ontspringen vijf mineraalbronnen: de Molenbron, Rusalka, Prins Wenceslas, Libuše en de Rotsbron. De officiële opening vond plaats op 5 juni 1881. De colonnade is meer dan een fraaie achtergrond voor een wandeling: ze verbindt de kuurrituelen, het sociale leven en de identiteit van de stad.',
    personalTitle:'Van Karlovy Vary naar Lčovice',
    personal:'Het levensverhaal van Josef Zítek voert ook ver buiten de kuuroorden van West-Bohemen. Na de brand die in 1881 het Nationaal Theater in Praag zwaar beschadigde, trok hij zich terug uit grote openbare opdrachten en bracht hij een groot deel van zijn latere leven door op het kasteel van Lčovice aan de voet van het Šumava-gebergte, dat eigendom was van zijn vrouw. Daar raakte zijn leven verbonden met het rustigere landschap van kleine Zuid-Boheemse dorpen. Achter de beroemde architectennaam ging dus ook een mens schuil met een persoonlijker en onverwacht verhaal.',
    fact:'De Molencolonnade herbergt vijf mineraalbronnen en twaalf allegorische beelden van de maanden.'
  }
}
const SUPPORTED = Object.keys(LANGS)
const PHOTO = {
  src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Mill_Colonnade_in_Karlovy_Vary.jpg/960px-Mill_Colonnade_in_Karlovy_Vary.jpg',
  filePage:'https://commons.wikimedia.org/wiki/File:Mill_Colonnade_in_Karlovy_Vary.jpg',
  author:'Mattsjc', license:'CC BY 4.0', licenseUrl:'https://creativecommons.org/licenses/by/4.0/'
}
function escapeHtml(value='') {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang})
  return '/?' + params.toString()
}
export async function onRequestGet({params}) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {'@context':'https://schema.org','@type':'City','name':'Karlovy Vary','alternateName':['Karlsbad','Carlsbad'],'containedInPlace':{'@type':'AdministrativeArea','name':'Karlovy Vary Region'},'description':t.description,'url':canonical},
    {'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':[
      {'@type':'ListItem','position':1,'name':lang==='cs'?'Česko':lang==='de'?'Tschechien':lang==='en'?'Czechia':lang==='es'?'Chequia':lang==='fr'?'Tchéquie':lang==='it'?'Cechia':'Tsjechië','item':SITE+'/'+lang+'/places/czechia'},
      {'@type':'ListItem','position':2,'name':lang==='cs'?'Západní Čechy':lang==='de'?'Westböhmen':lang==='en'?'West Bohemia':lang==='es'?'Bohemia Occidental':lang==='fr'?'Bohême occidentale':lang==='it'?'Boemia occidentale':'West-Bohemen','item':SITE+'/'+lang+'/places/czechia/west-bohemia'},
      {'@type':'ListItem','position':3,'name':'Karlovy Vary','item':canonical}
    ]}
  ]
  const html = \`<!doctype html>
<html lang="\${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>\${escapeHtml(t.title)}</title><meta name="description" content="\${escapeHtml(t.description)}">
<link rel="canonical" href="\${canonical}"><link rel="alternate" hreflang="x-default" href="\${SITE}/en\${SLUG}">\${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="\${t.locale}"><meta property="og:title" content="\${escapeHtml(t.title)}"><meta property="og:description" content="\${escapeHtml(t.description)}"><meta property="og:url" content="\${canonical}"><meta property="og:image" content="\${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="\${PHOTO.src}">
<script type="application/ld+json">\${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:grid;grid-template-columns:1fr 1fr;gap:42px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.story-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">\${languageLinks}</nav></header>
<main>
<section class="hero"><div class="crumb">\${westBohemiaBreadcrumb(lang,'cz-karlovy-vary')}</div><div class="hero-grid">
<div class="copy"><div class="kicker">\${escapeHtml(t.kicker)}</div><h1>Karlovy Vary</h1><p class="lead">\${escapeHtml(t.lead)}</p><p class="hook">\${escapeHtml(t.hook)}</p><p class="map-support">\${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="\${mapUrl(lang)}">\${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<div class="photo-wrap"><img class="hero-photo" src="\${PHOTO.src}" width="1280" height="960" alt="\${escapeHtml(t.imageAlt)}" fetchpriority="high"><p class="photo-credit">Photo: \${escapeHtml(PHOTO.author)} · <a href="\${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="\${PHOTO.licenseUrl}" target="_blank" rel="noopener noreferrer">\${escapeHtml(PHOTO.license)}</a></p></div>
</div></section>
<section class="story" aria-label="Karlovy Vary story"><div class="story-grid"><article><h2>\${escapeHtml(t.storyTitle)}</h2><p>\${escapeHtml(t.story)}</p><div class="fact">\${escapeHtml(t.fact)}</div></article><article><h2>\${escapeHtml(t.personalTitle)}</h2><p>\${escapeHtml(t.personal)}</p></article></div></section>
<div class="explore">\${westBohemiaRelated(lang,'cz-karlovy-vary')}</div>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">\${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>\`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
