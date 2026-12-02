import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/holasovice'
const NAME = 'Holašovice'
const CENTER = { lat: '48.9696389', lon: '14.2726111', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = {
  cs: 'Jižní Čechy', de: 'Südböhmen', en: 'South Bohemia',
  es: 'Bohemia del Sur', fr: 'Bohême du Sud',
  it: 'Boemia meridionale', nl: 'Zuid-Bohemen'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Hola%C5%A1ovice_-_panoramio_%2811%29.jpg/1280px-Hola%C5%A1ovice_-_panoramio_%2811%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Hola%C5%A1ovice_-_panoramio_(11).jpg',
  author: 'Mister No',
  license: 'CC BY 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0/'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Holašovice – selské baroko a vesnice UNESCO v jižních Čechách | Europe Explorer',
    description: 'Poznejte Holašovice, jihočeskou vesnickou památkovou rezervaci UNESCO. Objevte selské baroko, historickou náves a příběh živé vesnice.',
    kicker: 'Vesnice, kde se baroko zabydlelo na selských štítech',
    lead: 'Holašovice nejsou velkolepým zámkem ani městskou památkovou rezervací. Jejich kouzlo se skrývá v celé návsi, kde se za zdobenými štíty a branami dodnes odehrává obyčejný život jihočeské vesnice.',
    support: 'Na mapě Europe Exploreru můžete prozkoumat Holašovice i další zajímavá místa v okolní krajině Blanského lesa.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Selská usedlost jako obraz bohatství a řemeslné dovednosti',
    story: 'Holašovice byly písemně doloženy už roku 1292 a jejich půdorys si uchoval středověké uspořádání. To, co dnes návštěvníka zaujme nejvíc, však vznikalo především v 19. století. Přibližně mezi lety 1840 a 1855 přestavovali místní hospodáři starší hospodářské objekty a dřevěné stodoly do reprezentativních zděných usedlostí. Jejich průčelí dostala široké volutové štíty, štukovou výzdobu, niky, pilastry a barevné detaily inspirované městskou a zámeckou architekturou. Tak vznikla podoba známá jako jihočeské selské baroko – nikoli kopie skutečných šlechtických paláců, ale osobitý venkovský jazyk, kterým bohatnoucí sedláci dávali najevo své postavení i vkus. Kolem rozlehlé obdélné návsi stojí soubor 23 historických usedlostí; prostor doplňuje kaple svatého Jana Nepomuckého, kovárna, kříž a rybníček. Výjimečná není jen výzdoba jednotlivých domů, ale také to, že se zachoval celek vesnice včetně historické parcelace a vztahu domů k návsi. Dne 5. prosince 1998 byly Holašovice zapsány na Seznam světového dědictví UNESCO. Přesto nejde o pouhou kulisu: řada usedlostí zůstává obydlená a vesnice si zachovává svůj každodenní rytmus.',
    factLabel: 'Věděli jste?',
    fact: 'Holašovice jsou na seznamu UNESCO od 5. prosince 1998. Oceněna nebyla jen výzdoba domů, ale také mimořádně zachovaný středověký půdorys vesnice.',
    imageAlt: 'Historické selské usedlosti a návesní rybník v Holašovicích',
    back: 'Zpět na Českou republiku'
  },
  de: {
    locale: 'de_DE',
    title: 'Holašovice – südböhmischer Bauernbarock und UNESCO-Dorf | Europe Explorer',
    description: 'Entdecken Sie Holašovice in Südböhmen: ein UNESCO-Dorf mit Bauernbarock, historischem Dorfplatz und lebendiger ländlicher Tradition.',
    kicker: 'Wo der Barock auf den Giebeln der Bauernhöfe heimisch wurde',
    lead: 'Holašovice ist weder ein prächtiges Schloss noch eine städtische Altstadt. Der besondere Reiz liegt im ganzen Dorfplatz: Hinter verzierten Giebeln und Hoftoren spielt sich bis heute das alltägliche Leben eines südböhmischen Dorfes ab.',
    support: 'Entdecken Sie Holašovice und weitere interessante Orte in der Landschaft des Blanský les auf der Europe-Explorer-Karte.',
    cta: 'Auf der Karte entdecken',
    storyTitle: 'Bauernhöfe als Ausdruck von Wohlstand und handwerklichem Können',
    story: 'Holašovice ist bereits 1292 urkundlich belegt; der Grundriss des Dorfes bewahrt bis heute seine mittelalterliche Ordnung. Das Erscheinungsbild, das Besucher heute besonders beeindruckt, entstand jedoch vor allem im 19. Jahrhundert. Etwa zwischen 1840 und 1855 ließen die Bauern ältere Wirtschaftsgebäude und hölzerne Scheunen zu repräsentativen gemauerten Höfen umbauen. Die Fassaden erhielten breite Volutengiebel, Stuckschmuck, Nischen, Pilaster und farbige Details, die von städtischer und herrschaftlicher Architektur inspiriert waren. So entwickelte sich der südböhmische Bauernbarock – keine bloße Kopie adeliger Paläste, sondern eine eigenständige ländliche Formensprache, mit der wohlhabender werdende Bauern ihren Status und Geschmack zeigten. Rund um den großen rechteckigen Dorfplatz stehen 23 historische Gehöfte. Hinzu kommen die Kapelle des heiligen Johannes von Nepomuk, eine Schmiede, ein Kreuz und ein kleiner Teich. Außergewöhnlich ist nicht nur die Gestaltung einzelner Häuser, sondern der erhaltene Zusammenhang des Dorfes mit seiner historischen Parzellierung und der Beziehung der Höfe zum Dorfplatz. Am 5. Dezember 1998 wurden Holašovice in die UNESCO-Welterbeliste aufgenommen. Dennoch ist das Dorf keine bloße Kulisse: Viele Höfe sind weiterhin bewohnt, und der Alltag gehört nach wie vor zum Ortsbild.',
    factLabel: 'Schon gewusst?',
    fact: 'Holašovice gehören seit dem 5. Dezember 1998 zum UNESCO-Welterbe. Gewürdigt wurden nicht nur die Fassaden, sondern auch der außergewöhnlich gut erhaltene mittelalterliche Dorfgrundriss.',
    imageAlt: 'Historische Bauernhöfe und Dorfteich in Holašovice',
    back: 'Zurück zu Tschechien'
  },
  en: {
    locale: 'en_US',
    title: 'Holašovice – South Bohemian Folk Baroque and UNESCO village | Europe Explorer',
    description: 'Discover Holašovice, a UNESCO-listed South Bohemian village known for Folk Baroque farmsteads, its historic green and living rural community.',
    kicker: 'Where Baroque found a home on the gables of farmsteads',
    lead: 'Holašovice is neither a grand palace nor an urban historic centre. Its character belongs to the entire village green, where ornate gables and gateways frame the everyday life of a South Bohemian village.',
    support: 'Explore Holašovice and other places in the surrounding Blanský les landscape on the Europe Explorer map.',
    cta: 'Explore on the map',
    storyTitle: 'Farmsteads that tell a story of prosperity and craftsmanship',
    story: 'Holašovice was first recorded in writing in 1292, and its layout still follows a medieval village plan. Yet the appearance that visitors admire today took shape mainly during the nineteenth century. Between about 1840 and 1855, local farmers transformed older agricultural buildings and wooden barns into substantial, carefully decorated farmsteads. Their façades acquired broad scroll-shaped gables, stucco ornament, niches, pilasters and colourful details inspired by urban and manor-house architecture. The result became known as South Bohemian Folk Baroque: not an imitation of aristocratic palaces, but a distinctive rural architectural language through which prosperous farmers expressed their standing and taste. Twenty-three historic farmsteads stand around the broad rectangular village green, accompanied by the Chapel of St John of Nepomuk, a forge, a cross and a small pond. The significance lies not only in the decoration of individual houses, but in the survival of the village as a coherent whole, including its historic plot layout and the relationship between the farmsteads and the green. On 5 December 1998, Holašovice was inscribed on the UNESCO World Heritage List. It is not simply an open-air museum, however: many of the farmsteads remain homes, and ordinary village life continues within this remarkable setting.',
    factLabel: 'Did you know?',
    fact: 'Holašovice joined the UNESCO World Heritage List on 5 December 1998. The recognition covers both its architecture and its exceptionally well-preserved medieval village layout.',
    imageAlt: 'Historic Folk Baroque farmsteads and the village pond in Holašovice',
    back: 'Back to Czechia'
  },
  es: {
    locale: 'es_ES',
    title: 'Holašovice – barroco popular de Bohemia del Sur y pueblo UNESCO | Europe Explorer',
    description: 'Descubre Holašovice, pueblo de Bohemia del Sur inscrito por la UNESCO, famoso por sus granjas de barroco popular y su plaza histórica.',
    kicker: 'Donde el barroco encontró su lugar en los frontones rurales',
    lead: 'Holašovice no es un gran palacio ni un casco histórico urbano. Su carácter reside en toda la plaza del pueblo, donde los frontones decorados y los portones siguen enmarcando la vida cotidiana de una localidad rural de Bohemia del Sur.',
    support: 'Explora Holašovice y otros lugares del paisaje de Blanský les en el mapa de Europe Explorer.',
    cta: 'Explorar en el mapa',
    storyTitle: 'Granjas que cuentan una historia de prosperidad y oficio',
    story: 'Holašovice aparece documentada por primera vez en 1292 y su trazado conserva la organización medieval del pueblo. Sin embargo, la imagen que hoy sorprende a los visitantes tomó forma sobre todo durante el siglo XIX. Aproximadamente entre 1840 y 1855, los campesinos locales transformaron antiguos edificios agrícolas y graneros de madera en grandes casas de labor de fábrica, cuidadosamente decoradas. Sus fachadas recibieron frontones de volutas, adornos de estuco, nichos, pilastras y detalles de color inspirados en la arquitectura urbana y señorial. Así nació el barroco popular de Bohemia del Sur: no una simple copia de los palacios aristocráticos, sino un lenguaje arquitectónico rural propio con el que los campesinos enriquecidos expresaban su posición y su gusto. Veintitrés granjas históricas rodean la amplia plaza rectangular, junto con la capilla de San Juan Nepomuceno, una herrería, una cruz y un pequeño estanque. Su valor no reside únicamente en la decoración de cada edificio, sino en la conservación del conjunto, incluido el parcelario histórico y la relación de las casas con la plaza. El 5 de diciembre de 1998, Holašovice fue inscrita en la Lista del Patrimonio Mundial de la UNESCO. Aun así, no es un museo al aire libre: muchas granjas siguen habitadas y la vida cotidiana continúa en este entorno excepcional.',
    factLabel: '¿Sabías que…?',
    fact: 'Holašovice forma parte del Patrimonio Mundial de la UNESCO desde el 5 de diciembre de 1998. Se reconocieron tanto su arquitectura como su trazado medieval excepcionalmente conservado.',
    imageAlt: 'Granjas históricas de barroco popular y estanque en Holašovice',
    back: 'Volver a Chequia'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Holašovice – baroque paysan de Bohême du Sud et village UNESCO | Europe Explorer',
    description: 'Découvrez Holašovice, village de Bohême du Sud inscrit à l’UNESCO, connu pour ses fermes de baroque paysan et sa place historique.',
    kicker: 'Quand le baroque s’est installé sur les pignons des fermes',
    lead: 'Holašovice n’est ni un grand palais ni un centre historique urbain. Son caractère appartient à toute la place du village, où les pignons ornés et les portails encadrent encore la vie quotidienne d’un village de Bohême du Sud.',
    support: 'Explorez Holašovice et les autres lieux du paysage du Blanský les sur la carte Europe Explorer.',
    cta: 'Explorer sur la carte',
    storyTitle: 'Des fermes qui racontent la prospérité et le savoir-faire',
    story: 'Holašovice est mentionné dans les documents dès 1292 et son plan conserve l’organisation médiévale du village. Pourtant, l’aspect qui impressionne aujourd’hui les visiteurs s’est surtout formé au XIXe siècle. Entre 1840 et 1855 environ, les agriculteurs locaux transformèrent d’anciens bâtiments agricoles et des granges en bois en fermes maçonnées plus imposantes et richement décorées. Les façades reçurent de larges pignons à volutes, des ornements en stuc, des niches, des pilastres et des détails colorés inspirés de l’architecture urbaine et seigneuriale. Ainsi naquit le baroque paysan de Bohême du Sud : non pas une simple copie des palais aristocratiques, mais un langage architectural rural original grâce auquel les paysans devenus plus aisés affichaient leur statut et leur goût. Vingt-trois fermes historiques entourent la vaste place rectangulaire, avec la chapelle Saint-Jean-Népomucène, une forge, une croix et un petit étang. La valeur du lieu tient autant à la décoration des maisons qu’à la conservation de l’ensemble du village, de son parcellaire historique et de l’organisation des fermes autour de la place. Le 5 décembre 1998, Holašovice a été inscrit sur la Liste du patrimoine mondial de l’UNESCO. Le village n’est pourtant pas un musée à ciel ouvert : de nombreuses fermes restent habitées et la vie quotidienne se poursuit dans ce décor remarquable.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Holašovice est inscrit au patrimoine mondial de l’UNESCO depuis le 5 décembre 1998, pour son architecture et son plan médiéval remarquablement préservé.',
    imageAlt: 'Fermes historiques de style baroque paysan et étang du village de Holašovice',
    back: 'Retour en Tchéquie'
  },
  it: {
    locale: 'it_IT',
    title: 'Holašovice – barocco popolare della Boemia meridionale e borgo UNESCO | Europe Explorer',
    description: 'Scopri Holašovice, borgo della Boemia meridionale patrimonio UNESCO, celebre per le fattorie in stile barocco popolare e la piazza storica.',
    kicker: 'Dove il barocco ha trovato casa sui frontoni delle fattorie',
    lead: 'Holašovice non è un grande palazzo né un centro storico urbano. Il suo carattere appartiene all’intera piazza del villaggio, dove frontoni decorati e portali incorniciano ancora la vita quotidiana di una comunità rurale della Boemia meridionale.',
    support: 'Esplora sulla mappa di Europe Explorer Holašovice e gli altri luoghi del paesaggio del Blanský les.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Fattorie che raccontano prosperità e abilità artigiana',
    story: 'Holašovice è attestata nei documenti già nel 1292 e conserva ancora l’impianto medievale del villaggio. L’aspetto che oggi colpisce i visitatori, tuttavia, prese forma soprattutto nel XIX secolo. Tra il 1840 e il 1855 circa, i contadini locali trasformarono vecchi edifici agricoli e fienili in legno in grandi fattorie in muratura, curate nei dettagli. Le facciate furono arricchite da ampi frontoni a volute, decorazioni in stucco, nicchie, lesene e dettagli colorati ispirati all’architettura urbana e signorile. Nacque così il barocco popolare della Boemia meridionale: non una semplice imitazione dei palazzi aristocratici, ma un linguaggio architettonico rurale originale con cui i contadini più agiati esprimevano il proprio prestigio e gusto. Ventitré fattorie storiche circondano la grande piazza rettangolare, insieme alla cappella di San Giovanni Nepomuceno, a una fucina, a una croce e a un piccolo stagno. Il valore del luogo non risiede soltanto nelle decorazioni delle singole case, ma nella conservazione dell’intero insieme, compresa la trama storica dei lotti e il rapporto delle fattorie con la piazza. Il 5 dicembre 1998 Holašovice è entrata nella Lista del patrimonio mondiale dell’UNESCO. Non è però un museo all’aperto: molte fattorie sono ancora abitate e la vita quotidiana continua in questo scenario speciale.',
    factLabel: 'Lo sapevi?',
    fact: 'Holašovice fa parte del patrimonio mondiale UNESCO dal 5 dicembre 1998, grazie all’architettura e all’impianto medievale del villaggio eccezionalmente conservato.',
    imageAlt: 'Fattorie storiche in stile barocco popolare e stagno del villaggio a Holašovice',
    back: 'Torna in Cechia'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Holašovice – Zuid-Boheemse volksbarok en UNESCO-dorp | Europe Explorer',
    description: 'Ontdek Holašovice, een Zuid-Boheems UNESCO-dorp met boerderijen in volksbarokstijl, een historisch dorpsplein en een levende gemeenschap.',
    kicker: 'Waar barok een plek kreeg op de geveltoppen van boerderijen',
    lead: 'Holašovice is geen groot paleis en ook geen stedelijk historisch centrum. Het karakter schuilt in het hele dorpsplein, waar versierde geveltoppen en poorten nog altijd het dagelijkse leven van een Zuid-Boheems dorp omringen.',
    support: 'Ontdek Holašovice en andere plekken in het landschap van het Blanský les op de Europe Explorer-kaart.',
    cta: 'Ontdek op de kaart',
    storyTitle: 'Boerderijen als verhaal van welvaart en vakmanschap',
    story: 'Holašovice wordt al in 1292 schriftelijk vermeld en het dorp heeft zijn middeleeuwse plattegrond behouden. Het uiterlijk dat bezoekers vandaag zo bijzonder vinden, ontstond echter vooral in de negentiende eeuw. Tussen ongeveer 1840 en 1855 lieten plaatselijke boeren oudere bedrijfsgebouwen en houten schuren verbouwen tot grotere, rijk versierde stenen boerderijen. De gevels kregen brede krulgevels, stucwerk, nissen, pilasters en kleurige details die waren geïnspireerd op stedelijke en adellijke architectuur. Zo ontstond de Zuid-Boheemse volksbarok: geen eenvoudige kopie van adellijke paleizen, maar een eigen landelijke bouwstijl waarmee welvarender boeren hun positie en smaak lieten zien. Rond het ruime rechthoekige dorpsplein staan 23 historische boerderijen, samen met de kapel van de heilige Johannes Nepomuk, een smederij, een kruis en een kleine vijver. De bijzondere waarde ligt niet alleen in de versiering van afzonderlijke huizen, maar ook in het bewaard gebleven geheel, met de historische perceelindeling en de samenhang tussen de boerderijen en het plein. Op 5 december 1998 werd Holašovice opgenomen op de Werelderfgoedlijst van UNESCO. Toch is het dorp geen openluchtmuseum: veel boerderijen zijn nog bewoond en het gewone dorpsleven gaat hier gewoon door.',
    factLabel: 'Wist je dat?',
    fact: 'Holašovice staat sinds 5 december 1998 op de UNESCO-Werelderfgoedlijst. Zowel de architectuur als de uitzonderlijk goed bewaarde middeleeuwse dorpsplattegrond werden erkend.',
    imageAlt: 'Historische boerderijen in volksbarokstijl en de dorpsvijver in Holašovice',
    back: 'Terug naar Tsjechië'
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
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: NAME, alternateName: ['Holasovice', 'Holašovice Historic Village'], containedInPlace: { '@type': 'AdministrativeArea', name: 'South Bohemian Region' }, description: t.description, url: canonical },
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
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:clamp(38px,6vw,78px) clamp(24px,7vw,100px) 48px;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;gap:10px;align-items:center;flex-wrap:wrap;color:#aab7c0;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.crumb a{color:#f2a65a;text-decoration:none}.crumb a:hover{text-decoration:underline}.copy{max-width:920px;margin-top:35px}.kicker{color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:650 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.lead{max-width:850px;color:#d0d9df;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0}.map-support{max-width:790px;color:#9eafb9;font-size:14px;line-height:1.7;margin:18px 0 25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:240px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{max-width:1280px;margin:0 auto;padding:0 clamp(22px,5vw,70px)}.hero-photo{display:block;width:100%;height:auto;object-fit:contain}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:0 auto;padding:54px clamp(22px,5vw,70px) 62px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region.route}">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Holašovice</span></nav>
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Holašovice</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
</section>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1888" height="1080" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
