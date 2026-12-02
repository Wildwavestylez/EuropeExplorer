import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/trebon'
const NAME = 'Třeboň'
const CENTER = { lat: '49.003951', lon: '14.770813', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/T%C5%99ebo%C5%88%2C_Masarykovo_n%C3%A1m%C4%9Bst%C3%AD_%28z%C3%A1%C5%99%C3%AD_2026%29.jpg/1280px-T%C5%99ebo%C5%88%2C_Masarykovo_n%C3%A1m%C4%9Bst%C3%AD_%28z%C3%A1%C5%99%C3%AD_2026%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:T%C5%99ebo%C5%88,_Masarykovo_n%C3%A1m%C4%9Bst%C3%AD_(z%C3%A1%C5%99%C3%AD_2026).jpg',
  author: 'Vojtasekd',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'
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
    title: 'Třeboň – renesanční město v krajině jihočeských rybníků | Europe Explorer',
    description: 'Poznejte Třeboň: renesanční zámek posledních Rožmberků, historické náměstí, městské hradby a krajinu rybníků Třeboňska.',
    kicker: 'Město, které po staletí utvářela voda',
    lead: 'Třeboň spojuje renesanční podobu historického města s krajinou, kterou po staletí formovalo rybníkářství. Za hradbami a podloubími se otevírá příběh Rožmberků, zatímco okolní rybníky, kanály a hráze připomínají mimořádné vodohospodářské dílo jižních Čech.',
    support: 'Na mapě Europe Exploreru můžete prozkoumat historické centrum Třeboně i místa v okolní rybniční krajině.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Renesanční město uprostřed vodní krajiny',
    story: 'Třeboň vyrostla na obchodní cestě mezi Čechami a Rakouskem, ale její podobu zásadně změnila voda. Od středověku se v okolních mokřadech budovaly rybníky a vodní kanály, které postupně proměnily krajinu Třeboňské pánve v rozsáhlou soustavu propojených vodních ploch. Za vlády Rožmberků zažilo město v 15. a 16. století největší rozkvět. Po požáru roku 1562 se původní hrad proměnil v renesanční zámek a historické centrum získalo podobu, kterou si z velké části uchovalo dodnes. Jeho dlouhé náměstí lemují měšťanské domy s renesančními a barokními štíty, nad nimiž vystupuje věž staré radnice. Významnou kapitolu napsal také Petr Vok z Rožmberka, který se roku 1602 přestěhoval do Třeboně a učinil ze zámku své hlavní sídlo. Třeboň tak není jen malebným městem s rybníky za hradbami. Je místem, kde se historie šlechtického sídla, městského života a promyšleného hospodaření s vodou spojily v krajinu s osobitým charakterem.',
    factLabel: 'Věděli jste?',
    fact: 'Petr Vok z Rožmberka se do Třeboně přestěhoval roku 1602. Město se tak na konci jeho života stalo hlavním centrem rožmberského dvora.',
    imageAlt: 'Masarykovo náměstí v Třeboni s historickými měšťanskými domy, Mariánským sloupem a věží radnice',
    back: 'Zpět na Českou republiku'
  },
  de: {
    locale: 'de_DE',
    title: 'Třeboň – Renaissance-Stadt in der südböhmischen Teichlandschaft | Europe Explorer',
    description: 'Entdecken Sie Třeboň mit Renaissance-Schloss, historischem Marktplatz, Stadtbefestigung und der einzigartigen Teichlandschaft Südböhmens.',
    kicker: 'Eine Stadt, die seit Jahrhunderten vom Wasser geprägt wird',
    lead: 'Třeboň verbindet das Renaissance-Erbe einer historischen Stadt mit einer Landschaft, die über Jahrhunderte von der Teichwirtschaft gestaltet wurde. Hinter Mauern und Arkaden begegnet man der Geschichte der Rosenberger; ringsum erzählen Teiche, Kanäle und Dämme von einem außergewöhnlichen wasserbaulichen Werk Südböhmens.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte die historische Altstadt von Třeboň und Orte in der umliegenden Teichlandschaft.',
    cta: 'Auf der Karte entdecken',
    storyTitle: 'Eine Renaissance-Stadt inmitten einer Wasserlandschaft',
    story: 'Třeboň entwickelte sich an einem Handelsweg zwischen Böhmen und Österreich, doch entscheidend geprägt wurde die Stadt vom Wasser. Seit dem Mittelalter entstanden in den umliegenden Feuchtgebieten Teiche und Kanäle, die das Becken von Třeboň nach und nach in ein weit verzweigtes System von Wasserflächen verwandelten. Unter der Herrschaft der Rosenberger erlebte die Stadt im 15. und 16. Jahrhundert ihre größte Blüte. Nach dem Brand von 1562 wurde die ursprüngliche Burg zu einem Renaissance-Schloss umgebaut, während das historische Zentrum weitgehend seine bis heute erkennbare Gestalt erhielt. Entlang des lang gestreckten Marktplatzes stehen Bürgerhäuser mit Renaissance- und Barockgiebeln; darüber erhebt sich der Turm des alten Rathauses. Eine besondere Rolle spielte Petr Vok von Rosenberg, der 1602 nach Třeboň übersiedelte und das Schloss zu seinem Hauptsitz machte. Třeboň ist deshalb weit mehr als eine hübsche Stadt neben zahlreichen Teichen. Hier verbinden sich die Geschichte eines Adelssitzes, das Leben einer historischen Stadt und die jahrhundertelange Kunst des Wasserbaus zu einer Landschaft mit unverwechselbarem Charakter.',
    factLabel: 'Schon gewusst?',
    fact: 'Petr Vok von Rosenberg zog 1602 nach Třeboň. Gegen Ende seines Lebens wurde die Stadt damit zum Mittelpunkt des Rosenberger Hofes.',
    imageAlt: 'Masaryk-Platz in Třeboň mit historischen Bürgerhäusern, Mariensäule und Rathausturm',
    back: 'Zurück zu Tschechien'
  },
  en: {
    locale: 'en_US',
    title: 'Třeboň – a Renaissance town in South Bohemia’s fishpond landscape | Europe Explorer',
    description: 'Explore Třeboň, with its Renaissance château, historic square, medieval fortifications and the remarkable fishpond landscape of South Bohemia.',
    kicker: 'A town shaped by water over centuries',
    lead: 'Třeboň brings together the Renaissance character of a historic town and a landscape shaped over centuries by fish farming. Behind its old walls and arcades lies the story of the Rosenberg family, while the surrounding ponds, canals and embankments reveal one of South Bohemia’s most remarkable feats of water management.',
    support: 'Explore Třeboň’s historic centre and places across the surrounding fishpond landscape on the Europe Explorer map.',
    cta: 'Explore on the map',
    storyTitle: 'A Renaissance town at the heart of a water landscape',
    story: 'Třeboň grew along a trade route between Bohemia and Austria, but water became the force that shaped its character. From the Middle Ages onwards, ponds and channels were built across the surrounding wetlands, gradually transforming the Třeboň Basin into an extensive network of connected waters. The town reached its greatest prosperity under the Rosenbergs in the 15th and 16th centuries. After a fire in 1562, the original castle was rebuilt as a Renaissance château, and the historic centre acquired much of the appearance it retains today. Burgher houses with Renaissance and Baroque gables line the long square, overlooked by the tower of the old town hall. Petr Vok of Rosenberg added another defining chapter when he moved to Třeboň in 1602 and made the château his principal residence. Třeboň is therefore more than a picturesque town surrounded by ponds. It is a place where the history of an aristocratic seat, urban life and centuries of carefully managed water systems come together in a landscape with a character all its own.',
    factLabel: 'Did you know?',
    fact: 'Petr Vok of Rosenberg moved to Třeboň in 1602. In the final years of his life, the town became the main centre of the Rosenberg court.',
    imageAlt: 'Masaryk Square in Třeboň with historic town houses, the Marian column and the town hall tower',
    back: 'Back to Czechia'
  },
  es: {
    locale: 'es_ES',
    title: 'Třeboň – ciudad renacentista entre los estanques de Bohemia del Sur | Europe Explorer',
    description: 'Descubre Třeboň: su castillo renacentista, la plaza histórica, las antiguas fortificaciones y el paisaje de estanques del sur de Bohemia.',
    kicker: 'Una ciudad moldeada por el agua durante siglos',
    lead: 'Třeboň combina el carácter renacentista de una ciudad histórica con un paisaje transformado durante siglos por la piscicultura. Tras sus murallas y soportales aparece la historia de los Rožmberk, mientras que los estanques, canales y diques de los alrededores muestran una de las grandes obras hidráulicas de Bohemia del Sur.',
    support: 'Explora en el mapa de Europe Explorer el centro histórico de Třeboň y los lugares de su paisaje de estanques.',
    cta: 'Explorar en el mapa',
    storyTitle: 'Una ciudad renacentista en el corazón de un paisaje acuático',
    story: 'Třeboň creció junto a una ruta comercial entre Bohemia y Austria, pero fue el agua la que definió su carácter. Desde la Edad Media se construyeron estanques y canales en los humedales de los alrededores, transformando poco a poco la cuenca de Třeboň en una extensa red de superficies de agua conectadas. La ciudad vivió su mayor auge bajo el dominio de los Rožmberk durante los siglos XV y XVI. Tras el incendio de 1562, el antiguo castillo se reconstruyó como palacio renacentista y el centro histórico adquirió buena parte del aspecto que conserva hoy. Las casas burguesas con frontones renacentistas y barrocos bordean la larga plaza, dominada por la torre del antiguo ayuntamiento. Petr Vok de Rožmberk añadió otro capítulo decisivo al trasladarse a Třeboň en 1602 y convertir el palacio en su residencia principal. Por eso Třeboň es mucho más que una ciudad pintoresca rodeada de estanques: aquí se unen la historia de una residencia aristocrática, la vida urbana y siglos de gestión del agua en un paisaje de personalidad propia.',
    factLabel: '¿Sabías que…?',
    fact: 'Petr Vok de Rožmberk se trasladó a Třeboň en 1602. En los últimos años de su vida, la ciudad se convirtió en el centro principal de la corte de los Rožmberk.',
    imageAlt: 'Plaza Masaryk de Třeboň con casas históricas, columna mariana y torre del ayuntamiento',
    back: 'Volver a Chequia'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Třeboň – ville Renaissance au cœur des étangs de Bohême du Sud | Europe Explorer',
    description: 'Découvrez Třeboň, son château Renaissance, sa place historique, ses anciennes fortifications et les étangs de Bohême du Sud.',
    kicker: 'Une ville façonnée par l’eau au fil des siècles',
    lead: 'Třeboň associe le caractère Renaissance d’une ville historique à un paysage façonné pendant des siècles par la pisciculture. Derrière les remparts et les arcades se dessine l’histoire des Rosenberg, tandis que les étangs, canaux et digues alentour témoignent d’un remarquable travail hydraulique en Bohême du Sud.',
    support: 'Explorez sur la carte Europe Explorer le centre historique de Třeboň et les lieux de son paysage d’étangs.',
    cta: 'Explorer sur la carte',
    storyTitle: 'Une ville Renaissance au cœur d’un paysage d’eau',
    story: 'Třeboň s’est développée sur une route commerciale entre la Bohême et l’Autriche, mais c’est l’eau qui a profondément façonné son identité. Dès le Moyen Âge, des étangs et des canaux furent aménagés dans les zones humides voisines, transformant progressivement le bassin de Třeboň en un vaste réseau de plans d’eau reliés entre eux. La ville connut son plus grand essor sous les Rosenberg aux XVe et XVIe siècles. Après l’incendie de 1562, l’ancien château fut reconstruit en résidence Renaissance et le centre historique prit une forme qu’il conserve encore en grande partie. Les maisons bourgeoises aux pignons Renaissance et baroques bordent la longue place, dominée par la tour de l’ancien hôtel de ville. Petr Vok de Rosenberg marqua lui aussi l’histoire de la ville lorsqu’il s’y installa en 1602 et fit du château sa résidence principale. Třeboň est donc bien plus qu’une jolie ville entourée d’étangs : l’histoire d’une résidence aristocratique, la vie urbaine et des siècles de maîtrise de l’eau s’y rejoignent dans un paysage au caractère singulier.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Petr Vok de Rosenberg s’installa à Třeboň en 1602. À la fin de sa vie, la ville devint le principal centre de la cour des Rosenberg.',
    imageAlt: 'Place Masaryk à Třeboň avec maisons historiques, colonne mariale et tour de l’hôtel de ville',
    back: 'Retour en Tchéquie'
  },
  it: {
    locale: 'it_IT',
    title: 'Třeboň – città rinascimentale tra gli stagni della Boemia meridionale | Europe Explorer',
    description: 'Scopri Třeboň: il castello rinascimentale, la piazza storica, le antiche fortificazioni e il paesaggio degli stagni della Boemia meridionale.',
    kicker: 'Una città modellata dall’acqua nel corso dei secoli',
    lead: 'Třeboň unisce il carattere rinascimentale di una città storica a un paesaggio modellato per secoli dalla piscicoltura. Dietro le mura e i portici si incontra la storia dei Rosenberg, mentre stagni, canali e argini circostanti raccontano una delle più importanti opere idrauliche della Boemia meridionale.',
    support: 'Esplora sulla mappa di Europe Explorer il centro storico di Třeboň e i luoghi del paesaggio degli stagni circostante.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Una città rinascimentale nel cuore di un paesaggio d’acqua',
    story: 'Třeboň si sviluppò lungo una via commerciale tra la Boemia e l’Austria, ma fu l’acqua a definirne il carattere. Fin dal Medioevo, nelle zone umide circostanti furono costruiti stagni e canali che trasformarono gradualmente il bacino di Třeboň in un’ampia rete di specchi d’acqua collegati. La città conobbe il suo massimo splendore sotto i Rosenberg nei secoli XV e XVI. Dopo l’incendio del 1562, il castello originario fu ricostruito come residenza rinascimentale e il centro storico assunse gran parte dell’aspetto che conserva ancora oggi. Le case borghesi con frontoni rinascimentali e barocchi costeggiano la lunga piazza, dominata dalla torre del vecchio municipio. Petr Vok di Rosenberg aggiunse un capitolo decisivo trasferendosi a Třeboň nel 1602 e facendo del castello la propria residenza principale. Třeboň è quindi molto più di una pittoresca città circondata da stagni: qui si incontrano la storia di una dimora aristocratica, la vita urbana e secoli di gestione delle acque in un paesaggio dal carattere inconfondibile.',
    factLabel: 'Lo sapevi?',
    fact: 'Petr Vok di Rosenberg si trasferì a Třeboň nel 1602. Negli ultimi anni della sua vita, la città divenne il centro principale della corte dei Rosenberg.',
    imageAlt: 'Piazza Masaryk a Třeboň con case storiche, colonna mariana e torre del municipio',
    back: 'Torna in Cechia'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Třeboň – renaissancestad in het vijverlandschap van Zuid-Bohemen | Europe Explorer',
    description: 'Ontdek Třeboň met het renaissancekasteel, het historische plein, de oude stadsmuren en het bijzondere vijverlandschap van Zuid-Bohemen.',
    kicker: 'Een stad die eeuwenlang door water is gevormd',
    lead: 'Třeboň combineert het renaissancekarakter van een historische stad met een landschap dat eeuwenlang door de viskweek is gevormd. Achter de stadsmuren en arcades leeft de geschiedenis van de Rosenbergs voort; de vijvers, kanalen en dijken rondom vertellen het verhaal van een bijzonder waterbouwkundig landschap in Zuid-Bohemen.',
    support: 'Ontdek op de Europe Explorer-kaart het historische centrum van Třeboň en plekken in het omliggende vijverlandschap.',
    cta: 'Ontdek op de kaart',
    storyTitle: 'Een renaissancestad midden in een waterrijk landschap',
    story: 'Třeboň groeide langs een handelsroute tussen Bohemen en Oostenrijk, maar het water bepaalde uiteindelijk het karakter van de stad. Vanaf de middeleeuwen werden in de omliggende moerassen vijvers en kanalen aangelegd, waardoor het bekken van Třeboň geleidelijk veranderde in een uitgebreid netwerk van verbonden wateren. Onder het bewind van de Rosenbergs beleefde de stad in de vijftiende en zestiende eeuw haar grootste bloei. Na de brand van 1562 werd het oorspronkelijke kasteel verbouwd tot een renaissancekasteel en kreeg het historische centrum grotendeels de vorm die vandaag nog herkenbaar is. Burgerhuizen met renaissance- en barokgevels omringen het langgerekte plein, waarboven de toren van het oude stadhuis uitsteekt. Petr Vok van Rosenberg schreef een belangrijk hoofdstuk toen hij in 1602 naar Třeboň verhuisde en het kasteel tot zijn hoofdresidentie maakte. Třeboň is daarom veel meer dan een schilderachtig stadje tussen de vijvers: de geschiedenis van een adellijke residentie, het stedelijke leven en eeuwen van doordacht waterbeheer komen hier samen in een landschap met een eigen karakter.',
    factLabel: 'Wist je dat?',
    fact: 'Petr Vok van Rosenberg verhuisde in 1602 naar Třeboň. In de laatste jaren van zijn leven werd de stad het belangrijkste centrum van het Rosenbergse hof.',
    imageAlt: 'Masarykplein in Třeboň met historische huizen, Mariakolom en de toren van het stadhuis',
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
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Trebon', 'Wittingau'], containedInPlace: { '@type': 'AdministrativeArea', name: 'South Bohemian Region' }, description: t.description, url: canonical },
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
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4080" height="3072" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
