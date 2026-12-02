import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/cesky-krumlov'
const CENTER = { lat: '48.8106', lon: '14.3150', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Castle_%C4%8Cesk%C3%BD_Krumlov_%E2%80%93_view_of_the_castle_complex_and_Castle_Tower.jpg/960px-Castle_%C4%8Cesk%C3%BD_Krumlov_%E2%80%93_view_of_the_castle_complex_and_Castle_Tower.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Castle_%C4%8Cesk%C3%BD_Krumlov_%E2%80%93_view_of_the_castle_complex_and_Castle_Tower.jpg',
  author: 'Ludmila Zellner Rotbauerová',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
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
    title: 'Český Krumlov – město Rožmberků v meandru Vltavy | Europe Explorer',
    description: 'Objevte Český Krumlov: hrad nad meandrem Vltavy, renesanční dědictví Rožmberků a výjimečně dochované barokní divadlo UNESCO.',
    kicker: 'Město, kde se gotický hrad proměnil v renesanční a barokní rezidenci',
    lead: 'Český Krumlov není jen malebná kulisa sevřená meandrem Vltavy. Jeho podobu po staletí utvářelo mocné šlechtické sídlo, ambice Rožmberků a mimořádně zachovalé historické město, v němž se gotika, renesance a baroko stále potkávají v každodenních ulicích.',
    support: 'Na mapě Europe Exploreru můžete prozkoumat historické centrum, zámecký areál i další zajímavá místa v okolí.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Příběh pětilisté růže nad Vltavou',
    story: 'Na skalnatém ostrohu nad Vltavou vznikl hrad pánů z Krumlova už před polovinou 13. století. První písemná zmínka o zdejším sídle se objevuje v listině z roku 1253. Když krumlovská větev Vítkovců roku 1302 vymřela, panství přešlo na příbuzné Rožmberky. Právě za jejich dlouhé vlády se město i hrad proměnily v jedno z nejvýznamnějších šlechtických center českých zemí. Středověké opevněné sídlo získávalo podobu reprezentativní renesanční rezidence a jeho okolí rostlo v sevřenou spleť měšťanských domů, dvorů a uliček. Petr Vok prodal panství císaři Rudolfu II. na přelomu let 1601 a 1602; později se zde vystřídali Eggenbergové a Schwarzenbergové. Za Eggenbergů a následně Schwarzenbergů získal zámecký areál výraznou barokní podobu. Jedním z nejpozoruhodnějších dokladů této proměny je zámecké barokní divadlo, dokončené roku 1766. Zachovalo si historické jeviště, hlediště i původní jevištní techniku a patří k mimořádně vzácným evropským divadelním památkám. Historické centrum s hradem, Latránem a městem uvnitř říčního meandru bylo roku 1992 zapsáno na seznam světového dědictví UNESCO. Krumlov tak není pouze souborem krásných fasád: jeho půdorys vypráví příběh šlechtické moci, obchodu a několika staletí proměn.',
    factLabel: 'Věděli jste?',
    fact: 'Zámecké barokní divadlo bylo dokončeno v roce 1766. Dodnes se v něm dochovala historická jevištní technika, dekorace i další vybavení, které z něj činí mimořádně cenný celek.',
    imageAlt: 'Zámecký areál a zámecká věž Českého Krumlova nad meandrem Vltavy',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Český Krumlov – Stadt der Rosenberger in der Moldauschleife | Europe Explorer',
    description: 'Entdecken Sie Český Krumlov: eine Burg über der Moldauschleife, das Renaissance-Erbe der Rosenberger und ein außergewöhnlich erhaltenes Barocktheater.',
    kicker: 'Wo aus einer gotischen Burg eine Renaissance- und Barockresidenz wurde',
    lead: 'Český Krumlov ist weit mehr als eine malerische Kulisse in einer Moldauschleife. Über Jahrhunderte prägten eine mächtige Adelsresidenz, die Ambitionen der Rosenberger und eine außergewöhnlich gut erhaltene Altstadt den Ort – ein Stadtbild, in dem Gotik, Renaissance und Barock bis heute zusammenkommen.',
    support: 'Auf der Europe-Explorer-Karte können Sie die historische Altstadt, das Schlossareal und weitere interessante Orte der Umgebung erkunden.',
    cta: 'Auf der Karte entdecken',
    storyTitle: 'Die Geschichte der fünfblättrigen Rose über der Moldau',
    story: 'Auf einem felsigen Vorsprung hoch über der Moldau entstand die Burg der Herren von Krumau bereits vor der Mitte des 13. Jahrhunderts. Eine frühe schriftliche Erwähnung des Ortes findet sich in einer Urkunde aus dem Jahr 1253. Als die Krumauer Linie der Witigonen 1302 ausstarb, fiel die Herrschaft an ihre Verwandten, die Rosenberger. Unter ihrer langen Herrschaft entwickelten sich Stadt und Burg zu einem der bedeutendsten Adelssitze der böhmischen Länder. Aus der mittelalterlichen befestigten Anlage wurde nach und nach eine repräsentative Renaissance-Residenz; ringsum entstand ein dichtes Gefüge aus Bürgerhäusern, Höfen und engen Gassen. Petr Vok verkaufte die Herrschaft um die Jahreswende 1601/1602 an Kaiser Rudolf II. Später folgten die Eggenberger und die Schwarzenberger. Unter ihnen erhielt das Schlossareal seine ausgeprägte barocke Gestalt. Ein besonders bemerkenswertes Zeugnis dieser Epoche ist das 1766 fertiggestellte Schlosstheater. Bühne, Zuschauerraum und historische Bühnentechnik sind in außergewöhnlichem Umfang erhalten geblieben. Die Altstadt mit Burg, Latrán und der Stadt innerhalb der Moldauschleife wurde 1992 in die UNESCO-Welterbeliste aufgenommen. Český Krumlov ist daher nicht nur eine Folge schöner Fassaden: Sein Stadtgrundriss erzählt von Adelsherrschaft, Handel und Jahrhunderten des Wandels.',
    factLabel: 'Schon gewusst?',
    fact: 'Das Schlosstheater wurde 1766 fertiggestellt. Historische Bühnentechnik, Dekorationen und weitere Ausstattung sind dort in bemerkenswertem Umfang erhalten.',
    imageAlt: 'Schlossanlage und Schlossturm von Český Krumlov über der Moldauschleife',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Český Krumlov – the Rosenberg town in the Vltava meander | Europe Explorer',
    description: 'Explore Český Krumlov: a castle above the Vltava meander, the Renaissance legacy of the Rosenbergs and a remarkably preserved Baroque theatre.',
    kicker: 'Where a Gothic castle became a Renaissance and Baroque residence',
    lead: 'Český Krumlov is more than a picturesque town wrapped in a bend of the Vltava. Its character was shaped over centuries by a powerful aristocratic seat, the ambitions of the Rosenbergs and an unusually intact historic town where Gothic, Renaissance and Baroque details still meet in the streets.',
    support: 'Explore the historic centre, castle complex and other places nearby on the Europe Explorer map.',
    cta: 'Explore on the map',
    storyTitle: 'The story of the five-petalled rose above the Vltava',
    story: 'The castle of the Lords of Krumlov rose on a rocky spur above the Vltava before the middle of the thirteenth century. An early written reference to the settlement appears in a charter of 1253. When the Krumlov branch of the Witigonen family died out in 1302, the estate passed to their relatives, the Rosenbergs. During their long rule, the town and castle became one of the most important aristocratic centres in the Bohemian lands. The medieval fortified seat gradually grew into a prestigious Renaissance residence, while a dense townscape of burgher houses, courtyards and narrow lanes developed around it. Petr Vok sold the estate to Emperor Rudolf II at the turn of 1601 and 1602; the Eggenbergs and later the Schwarzenbergs followed. Under these families, the castle complex acquired much of its distinctive Baroque character. One of the most remarkable survivals from this period is the castle theatre, completed in 1766. Its historic stage, auditorium and original stage machinery have been preserved to an exceptional degree. In 1992, the historic centre – including the castle, Latrán and the town within the river meander – was inscribed on the UNESCO World Heritage List. Český Krumlov is therefore more than a collection of picturesque façades: its streets and buildings tell a story of noble power, trade and centuries of change.',
    factLabel: 'Did you know?',
    fact: 'The castle Baroque Theatre was completed in 1766. Its historic stage machinery, scenery and other fittings have survived to an exceptional extent.',
    imageAlt: 'The castle complex and Castle Tower of Český Krumlov above the Vltava meander',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Český Krumlov – la ciudad de los Rosenberg en el meandro del Moldava | Europe Explorer',
    description: 'Descubre Český Krumlov: un castillo sobre el meandro del Moldava, el legado renacentista de los Rosenberg y un excepcional teatro barroco.',
    kicker: 'Donde un castillo gótico se convirtió en residencia renacentista y barroca',
    lead: 'Český Krumlov es mucho más que una estampa pintoresca rodeada por un meandro del Moldava. Durante siglos, su identidad estuvo marcada por una poderosa residencia nobiliaria, las ambiciones de los Rosenberg y un casco histórico excepcionalmente conservado, donde el gótico, el Renacimiento y el barroco siguen conviviendo.',
    support: 'Explora el centro histórico, el conjunto del castillo y otros lugares de los alrededores en el mapa de Europe Explorer.',
    cta: 'Explorar en el mapa',
    storyTitle: 'La historia de la rosa de cinco pétalos sobre el Moldava',
    story: 'El castillo de los señores de Krumlov se levantó sobre un promontorio rocoso junto al Moldava antes de mediados del siglo XIII. Una de las primeras menciones escritas del lugar aparece en un documento de 1253. Cuando la rama de Krumlov de los Vítkovci se extinguió en 1302, el señorío pasó a sus parientes, los Rosenberg. Durante su largo dominio, la ciudad y el castillo se convirtieron en uno de los centros nobiliarios más importantes de las tierras checas. La fortaleza medieval fue transformándose en una residencia renacentista representativa, mientras a su alrededor crecía un entramado de casas burguesas, patios y callejuelas. Petr Vok vendió el señorío al emperador Rodolfo II entre 1601 y 1602; más tarde llegaron los Eggenberg y los Schwarzenberg. Bajo estas familias, el conjunto del castillo adquirió su marcado carácter barroco. Uno de los testimonios más extraordinarios de esa época es el teatro barroco del castillo, terminado en 1766. Conserva en un estado excepcional el escenario histórico, el auditorio y la maquinaria escénica original. En 1992, el centro histórico –con el castillo, Latrán y la ciudad dentro del meandro del río– fue inscrito en la Lista del Patrimonio Mundial de la UNESCO. Český Krumlov no es solo una sucesión de fachadas bonitas: sus calles cuentan la historia del poder nobiliario, el comercio y varios siglos de transformaciones.',
    factLabel: '¿Sabías que…?',
    fact: 'El teatro barroco del castillo se terminó en 1766 y conserva una parte excepcional de su maquinaria escénica, decorados y equipamiento histórico.',
    imageAlt: 'El conjunto del castillo y la torre de Český Krumlov sobre el meandro del Moldava',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Český Krumlov – la ville des Rosenberg dans un méandre de la Vltava | Europe Explorer',
    description: 'Découvrez Český Krumlov : un château dominant la Vltava, l’héritage Renaissance des Rosenberg et un théâtre baroque exceptionnellement préservé.',
    kicker: 'Quand un château gothique devient résidence Renaissance et baroque',
    lead: 'Český Krumlov est bien plus qu’un décor pittoresque lové dans un méandre de la Vltava. Son identité s’est construite au fil des siècles autour d’une puissante résidence aristocratique, des ambitions des Rosenberg et d’un centre historique remarquablement préservé où gothique, Renaissance et baroque se rencontrent encore.',
    support: 'Explorez le centre historique, le château et les autres lieux des environs sur la carte Europe Explorer.',
    cta: 'Explorer sur la carte',
    storyTitle: 'L’histoire de la rose à cinq pétales au-dessus de la Vltava',
    story: 'Le château des seigneurs de Krumlov fut établi sur un promontoire rocheux dominant la Vltava avant le milieu du XIIIe siècle. Une première mention écrite du lieu apparaît dans un acte de 1253. Lorsque la branche de Krumlov des Vítkovci s’éteignit en 1302, le domaine passa à leurs parents, les Rosenberg. Sous leur longue domination, la ville et le château devinrent l’un des principaux centres aristocratiques des pays de la Couronne de Bohême. La forteresse médiévale se transforma peu à peu en résidence Renaissance prestigieuse, tandis qu’un tissu dense de maisons bourgeoises, de cours et de ruelles se développait autour d’elle. Petr Vok vendit le domaine à l’empereur Rodolphe II au tournant de 1601 et 1602 ; les Eggenberg puis les Schwarzenberg lui succédèrent. Sous ces familles, le château acquit une grande partie de son caractère baroque. Le théâtre baroque du château, achevé en 1766, en est l’un des témoignages les plus remarquables. Sa scène historique, sa salle et sa machinerie d’origine sont conservées dans un état exceptionnel. En 1992, le centre historique – avec le château, Latrán et la ville dans le méandre – fut inscrit sur la Liste du patrimoine mondial de l’UNESCO. Český Krumlov n’est donc pas seulement un ensemble de belles façades : ses rues racontent le pouvoir nobiliaire, le commerce et plusieurs siècles de transformations.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Le théâtre baroque du château fut achevé en 1766. Sa machinerie scénique historique, ses décors et une grande partie de son équipement sont remarquablement préservés.',
    imageAlt: 'Le château et sa tour à Český Krumlov au-dessus du méandre de la Vltava',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Český Krumlov – la città dei Rosenberg nell’ansa della Moldava | Europe Explorer',
    description: 'Scopri Český Krumlov: il castello sopra l’ansa della Moldava, l’eredità rinascimentale dei Rosenberg e un teatro barocco eccezionalmente conservato.',
    kicker: 'Dove un castello gotico divenne una residenza rinascimentale e barocca',
    lead: 'Český Krumlov è molto più di una pittoresca cittadina racchiusa da un’ansa della Moldava. La sua identità si è formata nei secoli attorno a una potente residenza nobiliare, alle ambizioni dei Rosenberg e a un centro storico eccezionalmente conservato, dove gotico, Rinascimento e barocco convivono ancora nelle strade.',
    support: 'Esplora il centro storico, il complesso del castello e altri luoghi nei dintorni sulla mappa di Europe Explorer.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'La storia della rosa a cinque petali sopra la Moldava',
    story: 'Il castello dei signori di Krumlov sorse su uno sperone roccioso sopra la Moldava prima della metà del XIII secolo. Una delle prime menzioni scritte del luogo compare in un documento del 1253. Quando il ramo di Krumlov dei Vítkovci si estinse nel 1302, il dominio passò ai parenti Rosenberg. Durante il loro lungo governo, città e castello divennero uno dei più importanti centri nobiliari delle terre boeme. La fortezza medievale si trasformò gradualmente in una prestigiosa residenza rinascimentale, mentre intorno ad essa si sviluppava un fitto tessuto di case borghesi, cortili e vicoli. Petr Vok vendette il dominio all’imperatore Rodolfo II tra il 1601 e il 1602; in seguito arrivarono gli Eggenberg e poi gli Schwarzenberg. Sotto queste famiglie il complesso acquisì gran parte del suo carattere barocco. Una delle testimonianze più straordinarie di quell’epoca è il teatro barocco del castello, completato nel 1766. Il palcoscenico storico, la sala e i macchinari scenici originali si sono conservati in modo eccezionale. Nel 1992 il centro storico – con il castello, Latrán e la città racchiusa nell’ansa del fiume – è stato iscritto nella Lista del Patrimonio Mondiale UNESCO. Český Krumlov non è quindi soltanto una sequenza di belle facciate: le sue strade raccontano il potere nobiliare, il commercio e secoli di trasformazioni.',
    factLabel: 'Lo sapevi?',
    fact: 'Il teatro barocco del castello fu completato nel 1766. La sua macchina scenica storica, le scenografie e gran parte delle attrezzature sono conservate in modo eccezionale.',
    imageAlt: 'Il complesso del castello e la torre di Český Krumlov sopra l’ansa della Moldava',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Český Krumlov – de stad van de Rosenbergs in de Moldaubocht | Europe Explorer',
    description: 'Ontdek Český Krumlov: een kasteel boven de Moldaubocht, het renaissance-erfgoed van de Rosenbergs en een uitzonderlijk goed bewaard baroktheater.',
    kicker: 'Waar een gotische burcht veranderde in een renaissance- en barokresidentie',
    lead: 'Český Krumlov is meer dan een schilderachtig stadje in een bocht van de Moldau. De identiteit van de plaats werd eeuwenlang gevormd door een machtige adellijke residentie, de ambities van de Rosenbergs en een uitzonderlijk goed bewaard historisch centrum waar gotiek, renaissance en barok nog altijd samenkomen.',
    support: 'Ontdek het historische centrum, het kasteelcomplex en andere bijzondere plekken in de omgeving op de Europe Explorer-kaart.',
    cta: 'Ontdek op de kaart',
    storyTitle: 'Het verhaal van de vijfbladige roos boven de Moldau',
    story: 'Het kasteel van de heren van Krumlov verrees vóór het midden van de dertiende eeuw op een rotsachtige uitloper boven de Moldau. Een vroege schriftelijke vermelding van de plaats staat in een oorkonde uit 1253. Toen de Krumlovse tak van de Witigonen in 1302 uitstierf, ging het bezit over op hun verwanten, de Rosenbergs. Tijdens hun lange heerschappij groeiden stad en kasteel uit tot een van de belangrijkste adellijke centra van de Boheemse landen. De middeleeuwse burcht veranderde geleidelijk in een representatieve renaissance-residentie, terwijl eromheen een dicht stadsweefsel van burgerhuizen, binnenplaatsen en smalle straatjes ontstond. Petr Vok verkocht het domein rond de jaarwisseling van 1601 en 1602 aan keizer Rudolf II; later volgden de Eggenbergs en de Schwarzenbergs. Onder deze families kreeg het kasteelcomplex zijn uitgesproken barokke karakter. Een van de bijzonderste overblijfselen uit die tijd is het baroktheater van het kasteel, voltooid in 1766. Het historische toneel, de zaal en de oorspronkelijke toneeltechniek zijn uitzonderlijk goed bewaard gebleven. In 1992 werd het historische centrum – met het kasteel, Latrán en de stad binnen de rivierbocht – opgenomen op de UNESCO-Werelderfgoedlijst. Český Krumlov is dus niet alleen een verzameling fraaie gevels: de straten vertellen het verhaal van adellijke macht, handel en eeuwen van verandering.',
    factLabel: 'Wist je dat?',
    fact: 'Het baroktheater van het kasteel werd in 1766 voltooid. De historische toneeltechniek, decors en andere onderdelen van de inrichting zijn uitzonderlijk goed bewaard gebleven.',
    imageAlt: 'Het kasteelcomplex en de kasteeltoren van Český Krumlov boven de Moldaubocht',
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
    { '@type': 'ListItem', position: 3, name: 'Český Krumlov', item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Český Krumlov', alternateName: ['Krumau', 'Krumlov'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 48.8106, longitude: 14.3150 } },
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
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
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
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region.route}">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Český Krumlov</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Český Krumlov</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="540" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
