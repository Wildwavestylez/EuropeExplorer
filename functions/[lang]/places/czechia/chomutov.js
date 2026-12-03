import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/chomutov'
const CENTER = { lat: '50.46083', lon: '13.41722', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Chomutov%2C_radnice_-_b%C3%BDv._komenda_%C5%98%C3%A1du_n%C4%9Bmeck%C3%BDch_ryt%C3%AD%C5%99%C5%AF%2C_s_kostelem_sv._Kate%C5%99iny_Dm441155-885_IMG_2719_2022-08-02_07.51.jpg/1280px-Chomutov%2C_radnice_-_b%C3%BDv._komenda_%C5%98%C3%A1du_n%C4%9Bmeck%C3%BDch_ryt%C3%AD%C5%99%C5%AF%2C_s_kostelem_sv._Kate%C5%99iny_Dm441155-885_IMG_2719_2022-08-02_07.51.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Chomutov,_radnice_-_b%C3%BDv._komenda_%C5%98%C3%A1du_n%C4%9Bmeck%C3%BDch_ryt%C3%AD%C5%99%C5%AF,_s_kostelem_sv._Kate%C5%99iny_Dm441155-885_IMG_2719_2022-08-02_07.51.jpg',
  author: 'Michielverbeek',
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
    "title": "Chomutov – řád německých rytířů, historické centrum a Kamencové jezero | Europe Explorer",
    "description": "Poznejte Chomutov: bývalou komendu německých rytířů, gotický kostel sv. Kateřiny, jezuitský areál a jedinečné Kamencové jezero.",
    "kicker": "Město, kde se středověká komenda proměnila v radnici",
    "lead": "Chomutov leží na úpatí Krušných hor, na staré cestě mezi Čechami a Saskem. Jeho historické jádro dodnes připomíná dobu, kdy zde působil řád německých rytířů: bývalá komenda s kostelem svaté Kateřiny se proměnila v radnici a muzeum, zatímco nedaleko města vzniklo zatopením kamencového dolu pozoruhodné Kamencové jezero.",
    "support": "Otevřete Chomutov v mapě Europe Exploreru a objevujte historické centrum i krajinu na úpatí Krušných hor.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od řádové komendy k městu průmyslu a jezer",
    "story": "První písemná zpráva o Chomutově pochází z roku 1252. Tehdy Bedřich z Chomutova daroval městečko řádu německých rytířů, který zde vybudoval opevněnou komendu a kostel svaté Kateřiny. Ten patří k nejstarším stavebním památkám města a jeho počátky se kladou přibližně k roku 1260. Areál později prošel proměnou v šlechtické sídlo a po vykoupení města z poddanství roku 1605 se Chomutov stal svobodným královským městem. Zámek byl následně přestavěn na radnici, která dodnes tvoří jeden z nejvýraznějších historických celků náměstí 1. máje. Jižní část centra připomíná další kapitolu zdejších dějin – rozsáhlý jezuitský areál s kostelem svatého Ignáce. Ve druhé polovině 19. století přinesla těžba uhlí, železářství a železnice rychlý průmyslový rozvoj. Chomutov má ale i nečekaně klidnou tvář: Kamencové jezero vzniklo kolem roku 1809 zatopením starého kamencového dolu. Jeho voda s obsahem kamence a plocha téměř šestnácti hektarů z něj udělaly mimořádný přírodní a rekreační fenomén Krušnohoří.",
    "factLabel": "Věděli jste?",
    "fact": "Kamencové jezero vzniklo přibližně v roce 1809 zatopením starého kamencového dolu a jeho vodní plocha má téměř 16 hektarů.",
    "imageAlt": "Historická radnice, bývalá komenda řádu německých rytířů, s gotickým kostelem svaté Kateřiny na náměstí 1. máje v Chomutově",
    "back": "Zpět na Česko"
  },
  "de": {
    "locale": "de_DE",
    "title": "Komotau – Deutscher Orden, historische Altstadt und Alaunsee | Europe Explorer",
    "description": "Entdecken Sie Komotau mit der ehemaligen Kommende des Deutschen Ordens, der gotischen Katharinenkirche, dem Jesuitenareal und dem Alaunsee.",
    "kicker": "Eine Stadt, in der aus einer Ordenskommende das Rathaus wurde",
    "lead": "Komotau liegt am Fuß des Erzgebirges an einer alten Route zwischen Böhmen und Sachsen. Die historische Altstadt erinnert bis heute an die Zeit des Deutschen Ordens: Aus der ehemaligen Kommende mit der Katharinenkirche wurde ein Rathaus- und Museumsensemble. In der Nähe entstand durch die Flutung eines alten Alaunbergwerks der außergewöhnliche Alaunsee.",
    "support": "Öffne Komotau auf der Europe-Explorer-Karte und entdecke die historische Altstadt und die Landschaft am Fuß des Erzgebirges.",
    "cta": "Auf der Karte erkunden",
    "storyTitle": "Von der Ordenskommende zur Industrie- und Seenstadt",
    "story": "Die erste schriftliche Nachricht über Komotau stammt aus dem Jahr 1252. Damals schenkte Friedrich von Chomutov den Ort dem Deutschen Orden, der hier eine befestigte Kommende und die Katharinenkirche errichtete. Die Kirche gehört zu den ältesten Baudenkmälern der Stadt; ihre Anfänge werden ungefähr auf das Jahr 1260 datiert. Später wurde der Komplex zum Adelssitz umgestaltet. Nachdem sich die Stadt 1605 aus der Grundherrschaft freigekauft hatte, wurde Komotau zur freien königlichen Stadt. Das Schloss wurde anschließend zum Rathaus umgebaut und prägt bis heute das historische Ensemble am Platz des 1. Mai. Im südlichen Teil der Altstadt erzählt die weitläufige Jesuitenanlage mit der Ignatiuskirche von einer weiteren Epoche der Stadtgeschichte. In der zweiten Hälfte des 19. Jahrhunderts sorgten Kohlebergbau, Eisenindustrie und Eisenbahn für einen raschen wirtschaftlichen Aufschwung. Komotau besitzt jedoch auch eine überraschend ruhige Seite: Der Alaunsee entstand um 1809 durch die Flutung eines alten Alaunbergwerks. Sein alaunhaltiges Wasser und eine Wasserfläche von fast sechzehn Hektar machen ihn zu einer ungewöhnlichen Natur- und Freizeitlandschaft am Erzgebirge.",
    "factLabel": "Wussten Sie schon?",
    "fact": "Der Alaunsee entstand um 1809 durch die Flutung eines alten Alaunbergwerks und umfasst eine Wasserfläche von knapp 16 Hektar.",
    "imageAlt": "Historisches Rathaus, ehemalige Kommende des Deutschen Ordens, mit der gotischen Katharinenkirche am Platz des 1. Mai in Komotau",
    "back": "Zurück nach Tschechien"
  },
  "en": {
    "locale": "en_US",
    "title": "Chomutov – the Teutonic Order, historic centre and Alum Lake | Europe Explorer",
    "description": "Explore Chomutov: its former Teutonic Order commandery, Gothic Church of St Catherine, Jesuit complex and remarkable Alum Lake.",
    "kicker": "A town where a medieval commandery became the town hall",
    "lead": "Chomutov lies at the foot of the Ore Mountains, along an old route between Bohemia and Saxony. Its historic centre still reflects the era of the Teutonic Order: the former commandery and Church of St Catherine became a town hall and museum complex, while a flooded alum mine on the edge of town created the remarkable Alum Lake.",
    "support": "Open Chomutov on the Europe Explorer map and discover its historic centre and the foothills of the Ore Mountains.",
    "cta": "Explore on the map",
    "storyTitle": "From a medieval commandery to an industrial town by a lake",
    "story": "The first written record of Chomutov dates from 1252, when Frederick of Chomutov granted the settlement to the Teutonic Order. The order established a fortified commandery here, together with the Church of St Catherine. The church is among the town’s oldest architectural monuments, with origins dating to around 1260. The complex later became an aristocratic residence. After the town bought its freedom from manorial rule in 1605, Chomutov became a free royal town; the former castle was subsequently converted into the town hall, which remains a defining part of the ensemble around 1 May Square. The extensive Jesuit complex and the Church of St Ignatius mark another important chapter in the southern part of the historic centre. Coal mining, ironmaking and the railway brought rapid industrial growth in the second half of the nineteenth century. Yet Chomutov also has a surprisingly tranquil side. Alum Lake was formed around 1809 when an abandoned alum mine flooded. Its alum-rich water and a surface area of almost sixteen hectares have made it an unusual natural and recreational landmark at the edge of the Ore Mountains.",
    "factLabel": "Did you know?",
    "fact": "Alum Lake formed around 1809 when an old alum mine flooded; its water surface covers almost 16 hectares.",
    "imageAlt": "Historic town hall, formerly a Teutonic Order commandery, beside the Gothic Church of St Catherine in Chomutov’s 1 May Square",
    "back": "Back to Czechia"
  },
  "es": {
    "locale": "es_ES",
    "title": "Chomutov – la Orden Teutónica, el centro histórico y el lago de alumbre | Europe Explorer",
    "description": "Descubre Chomutov: la antigua encomienda de la Orden Teutónica, la iglesia gótica de Santa Catalina, el conjunto jesuita y el singular lago de alumbre.",
    "kicker": "La ciudad donde una encomienda medieval se convirtió en ayuntamiento",
    "lead": "Chomutov se encuentra al pie de los Montes Metálicos, en una antigua ruta entre Bohemia y Sajonia. Su centro histórico conserva la memoria de la Orden Teutónica: la antigua encomienda y la iglesia de Santa Catalina forman hoy un conjunto de ayuntamiento y museo. En las afueras, una antigua mina de alumbre inundada dio origen al extraordinario lago de alumbre.",
    "support": "Abre Chomutov en el mapa de Europe Explorer y descubre su centro histórico y las estribaciones de los Montes Metálicos.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De encomienda medieval a ciudad industrial junto a un lago",
    "story": "La primera referencia escrita a Chomutov data de 1252, cuando Federico de Chomutov donó el asentamiento a la Orden Teutónica. La orden estableció aquí una encomienda fortificada junto con la iglesia de Santa Catalina. Esta iglesia se cuenta entre los monumentos arquitectónicos más antiguos de la ciudad y sus orígenes se sitúan alrededor de 1260. Más tarde, el conjunto se transformó en residencia señorial. En 1605, tras comprar su libertad del dominio señorial, Chomutov se convirtió en ciudad real libre; el antiguo castillo fue transformado posteriormente en ayuntamiento y sigue siendo una pieza esencial del conjunto de la plaza del 1 de Mayo. En la parte sur del centro histórico, el amplio complejo jesuita y la iglesia de San Ignacio recuerdan otra etapa importante. La minería del carbón, la siderurgia y el ferrocarril impulsaron un rápido crecimiento industrial durante la segunda mitad del siglo XIX. Pero Chomutov también tiene un lado sorprendentemente tranquilo: el lago de alumbre se formó hacia 1809 al inundarse una antigua mina. Sus aguas con contenido de alumbre y una superficie de casi dieciséis hectáreas lo convierten en un paisaje natural y recreativo singular al pie de los Montes Metálicos.",
    "factLabel": "¿Sabías que…?",
    "fact": "El lago de alumbre se formó hacia 1809 al inundarse una antigua mina y ocupa una superficie de agua de casi 16 hectáreas.",
    "imageAlt": "Ayuntamiento histórico, antigua encomienda de la Orden Teutónica, junto a la iglesia gótica de Santa Catalina en Chomutov",
    "back": "Volver a Chequia"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Chomutov – l’Ordre teutonique, le centre historique et le lac d’alun | Europe Explorer",
    "description": "Découvrez Chomutov : l’ancienne commanderie de l’Ordre teutonique, l’église gothique Sainte-Catherine, le complexe jésuite et le remarquable lac d’alun.",
    "kicker": "Une ville où une commanderie médiévale est devenue l’hôtel de ville",
    "lead": "Chomutov se trouve au pied des monts Métallifères, sur une ancienne route reliant la Bohême à la Saxe. Son centre historique garde la mémoire de l’Ordre teutonique : l’ancienne commanderie et l’église Sainte-Catherine forment aujourd’hui un ensemble réunissant hôtel de ville et musée. Aux abords de la ville, l’inondation d’une ancienne mine d’alun a donné naissance au remarquable lac d’alun.",
    "support": "Ouvrez Chomutov sur la carte Europe Explorer et découvrez son centre historique ainsi que les contreforts des monts Métallifères.",
    "cta": "Explorer sur la carte",
    "storyTitle": "D’une commanderie médiévale à une ville industrielle au bord d’un lac",
    "story": "La première mention écrite de Chomutov remonte à 1252, lorsque Frédéric de Chomutov fit don du bourg à l’Ordre teutonique. Celui-ci y établit une commanderie fortifiée ainsi que l’église Sainte-Catherine. Cette église compte parmi les plus anciens monuments de la ville et ses origines sont situées vers 1260. L’ensemble fut ensuite transformé en résidence seigneuriale. En 1605, après avoir racheté sa liberté de la tutelle seigneuriale, Chomutov devint une ville royale libre ; l’ancien château fut par la suite transformé en hôtel de ville, qui demeure un élément majeur de la place du 1er Mai. Au sud du centre historique, le vaste ensemble jésuite et l’église Saint-Ignace témoignent d’une autre période importante. L’exploitation du charbon, la sidérurgie et le chemin de fer entraînèrent un développement industriel rapide dans la seconde moitié du XIXe siècle. Chomutov possède pourtant un visage étonnamment paisible : le lac d’alun s’est formé vers 1809 à la suite de l’inondation d’une ancienne mine. Son eau contenant de l’alun et sa superficie de près de seize hectares en font un site naturel et de loisirs singulier au pied des monts Métallifères.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le lac d’alun s’est formé vers 1809 après l’inondation d’une ancienne mine et couvre près de 16 hectares.",
    "imageAlt": "Hôtel de ville historique, ancienne commanderie de l’Ordre teutonique, avec l’église gothique Sainte-Catherine à Chomutov",
    "back": "Retour en Tchéquie"
  },
  "it": {
    "locale": "it_IT",
    "title": "Chomutov – l’Ordine Teutonico, il centro storico e il lago di allume | Europe Explorer",
    "description": "Scopri Chomutov: l’antica commenda dell’Ordine Teutonico, la chiesa gotica di Santa Caterina, il complesso gesuitico e il singolare lago di allume.",
    "kicker": "La città in cui una commenda medievale divenne municipio",
    "lead": "Chomutov sorge ai piedi dei Monti Metalliferi, lungo un’antica via tra Boemia e Sassonia. Il centro storico conserva la memoria dell’Ordine Teutonico: l’antica commenda e la chiesa di Santa Caterina formano oggi un complesso di municipio e museo. Poco fuori dal centro, l’allagamento di una vecchia miniera di allume ha creato il singolare lago di allume.",
    "support": "Apri Chomutov sulla mappa di Europe Explorer e scopri il centro storico e le pendici dei Monti Metalliferi.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Da commenda medievale a città industriale affacciata su un lago",
    "story": "La prima testimonianza scritta di Chomutov risale al 1252, quando Federico di Chomutov donò l’insediamento all’Ordine Teutonico. L’ordine vi fondò una commenda fortificata insieme alla chiesa di Santa Caterina. La chiesa è tra i monumenti architettonici più antichi della città e le sue origini vengono collocate intorno al 1260. In seguito il complesso fu trasformato in residenza signorile. Nel 1605, dopo aver riscattato la propria libertà dal dominio feudale, Chomutov divenne città regia libera; l’antico castello fu poi trasformato in municipio e ancora oggi caratterizza l’insieme di piazza 1° Maggio. Nella parte meridionale del centro storico, il vasto complesso gesuitico e la chiesa di Sant’Ignazio raccontano un altro capitolo importante. L’estrazione del carbone, la siderurgia e la ferrovia favorirono una rapida crescita industriale nella seconda metà dell’Ottocento. Chomutov ha però anche un volto sorprendentemente tranquillo: il lago di allume si formò intorno al 1809 quando una vecchia miniera venne allagata. Le sue acque contenenti allume e la superficie di quasi sedici ettari ne fanno un luogo naturale e ricreativo insolito ai piedi dei Monti Metalliferi.",
    "factLabel": "Lo sapevi?",
    "fact": "Il lago di allume si formò intorno al 1809 dopo l’allagamento di una vecchia miniera e ha una superficie di quasi 16 ettari.",
    "imageAlt": "Municipio storico, un tempo commenda dell’Ordine Teutonico, con la chiesa gotica di Santa Caterina a Chomutov",
    "back": "Torna in Cechia"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Chomutov – de Duitse Orde, de historische binnenstad en het Aluinmeer | Europe Explorer",
    "description": "Ontdek Chomutov: de voormalige commanderij van de Duitse Orde, de gotische Sint-Catharinakerk, het jezuïetencomplex en het bijzondere Aluinmeer.",
    "kicker": "Een stad waar een middeleeuwse commanderij het stadhuis werd",
    "lead": "Chomutov ligt aan de voet van het Ertsgebergte, aan een oude route tussen Bohemen en Saksen. Het historische centrum herinnert nog altijd aan de Duitse Orde: de voormalige commanderij en de Sint-Catharinakerk vormen nu een ensemble van stadhuis en museum. Aan de rand van de stad ontstond door het vollopen van een oude alu mijn het bijzondere Aluinmeer.",
    "support": "Open Chomutov op de kaart van Europe Explorer en ontdek de historische binnenstad en de uitlopers van het Ertsgebergte.",
    "cta": "Verken op de kaart",
    "storyTitle": "Van middeleeuwse commanderij tot industriestad aan een meer",
    "story": "De eerste schriftelijke vermelding van Chomutov dateert uit 1252. In dat jaar schonk Frederik van Chomutov de plaats aan de Duitse Orde, die hier een versterkte commanderij en de Sint-Catharinakerk bouwde. De kerk behoort tot de oudste architectonische monumenten van de stad; haar oorsprong wordt rond 1260 geplaatst. Later werd het complex omgevormd tot een adellijke residentie. Nadat de stad zich in 1605 had vrijgekocht van het heerlijke gezag, werd Chomutov een vrije koninklijke stad. Het voormalige kasteel werd vervolgens verbouwd tot stadhuis en vormt nog steeds een belangrijk onderdeel van het historische ensemble rond het 1 Mei-plein. In het zuidelijke deel van de oude stad herinneren het omvangrijke jezuïetencomplex en de Sint-Ignatiuskerk aan een andere belangrijke periode. Kolenwinning, ijzerindustrie en spoorwegen brachten in de tweede helft van de negentiende eeuw een snelle industriële groei. Toch heeft Chomutov ook een verrassend rustige kant: het Aluinmeer ontstond rond 1809 toen een oude alu mijn onder water liep. Het aluinrijke water en een oppervlakte van bijna zestien hectare maken het tot een bijzonder natuur- en recreatiegebied aan de voet van het Ertsgebergte.",
    "factLabel": "Wist je dat?",
    "fact": "Het Aluinmeer ontstond rond 1809 toen een oude alu mijn volliep; het wateroppervlak is bijna 16 hectare groot.",
    "imageAlt": "Historisch stadhuis, voormalige commanderij van de Duitse Orde, met de gotische Sint-Catharinakerk in Chomutov",
    "back": "Terug naar Tsjechië"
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
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const region = regionRegistry.regions.find(item => item.id === 'cz-north-bohemia')
  const regionIsLinkable = region && region.record_status === 'active' &&
    ['source_implemented', 'published'].includes(region.publication_status) &&
    region.source_file && region.route && region.supported_languages.includes(lang)
  const regionUrl = regionIsLinkable ? SITE + '/' + lang + region.route : null
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    ...(regionIsLinkable ? [{ '@type': 'ListItem', position: 2, name: REGION[lang], item: regionUrl }] : []),
    { '@type': 'ListItem', position: regionIsLinkable ? 3 : 2, name: 'Chomutov', item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Chomutov', alternateName: ['Komotau'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Ústecký kraj, Czechia' }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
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
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:48px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 28px;color:#879aa8;font:11px 'DM Mono',monospace}.crumb a{color:#e4ad73;text-decoration:none;border-bottom:1px solid #e4ad7366;padding-bottom:2px}.crumb a:hover{text-decoration:underline}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#f2a65a;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:24px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span>${regionIsLinkable ? '<a href="/' + lang + region.route + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span>' : ''}<span aria-current="page">Chomutov</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Chomutov</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="819" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
