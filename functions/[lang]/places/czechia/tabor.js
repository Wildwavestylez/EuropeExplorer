import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/tabor'
const NAME = 'Tábor'
const CENTER = { lat: '49.4141', lon: '14.6587', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/T%C3%A1bor%2C_%C5%BDi%C5%BEkovo_n%C3%A1m%C4%9Bst%C3%AD_jihoz%C3%A1pad_%282%29.jpg/1280px-T%C3%A1bor%2C_%C5%BDi%C5%BEkovo_n%C3%A1m%C4%9Bst%C3%AD_jihoz%C3%A1pad_%282%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Tábor,_Žižkovo_náměstí_jihozápad_(2).jpg',
  author: 'Palickap',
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
    title: 'Tábor – husitské město s příběhem, který formoval české dějiny | Europe Explorer',
    description: 'Objevte Tábor: Žižkovo náměstí, husitskou historii, středověké podzemí, věž Kotnov a vodní nádrž Jordán.',
    kicker: 'Husitské město na skalním ostrohu nad Lužnicí',
    lead: 'Tábor vyrostl jako husitská pevnost nad údolím Lužnice. Jeho spletité uličky, mohutné hradby a historické náměstí dodnes připomínají dobu, kdy se zde psala výrazná kapitola českých dějin.',
    support: 'Na mapě Europe Exploreru můžete prozkoumat historické centrum Tábora i zajímavá místa v okolí.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Město, které se zrodilo v čase husitských válek',
    story: 'Na místě dnešního Tábora stálo už ve 13. století město Hradiště, jehož život však přerušilo povstání proti králi. Roku 1420 zde husité založili nové město a dali mu biblické jméno Tábor. Z pevnosti nad Lužnicí podnikali výpravy, které výrazně ovlivnily průběh husitských válek. Po uklidnění poměrů získal Tábor roku 1437 postavení královského města. Jeho dnešní podobu utvářelo pozdně středověké a renesanční období: Žižkovo náměstí lemují měšťanské domy a monumentální Stará radnice, pod historickými domy se rozprostírá síť sklepů a chodeb. Na okraji starého města připomínají někdejší obranný systém věž Kotnov a Bechyňská brána. Zcela jiný příběh vypráví Jordán, vodní nádrž vybudovaná roku 1492 jako zásobárna pitné vody. Tábor tak spojuje dramatickou husitskou minulost s architekturou města, které si zachovalo mimořádně osobitý středověký ráz.',
    factLabel: 'Věděli jste?',
    fact: 'Jordán byl vybudován roku 1492 jako zásobárna pitné vody. Patří k nejstarším údolním nádržím ve střední Evropě.',
    imageAlt: 'Žižkovo náměstí v Táboře s historickými měšťanskými domy',
    back: 'Zpět na Českou republiku'
  },
  de: {
    locale: 'de_DE',
    title: 'Tábor – Hussitenstadt mit bewegter Geschichte | Europe Explorer',
    description: 'Entdecken Sie Tábor mit dem Žižka-Platz, seiner Hussitengeschichte, den mittelalterlichen unterirdischen Gängen, dem Kotnov-Turm und dem Jordán-Stausee.',
    kicker: 'Eine Hussitenstadt über dem Tal der Lužnice',
    lead: 'Tábor entstand als Hussitenfestung über dem Tal der Lužnice. Enge Gassen, mächtige Befestigungen und der historische Marktplatz erinnern bis heute an ein prägendes Kapitel der böhmischen Geschichte.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte die historische Altstadt von Tábor und interessante Orte in der Umgebung.',
    cta: 'Auf der Karte entdecken',
    storyTitle: 'Eine Stadt aus der Zeit der Hussitenkriege',
    story: 'Am Ort des heutigen Tábor lag bereits im 13. Jahrhundert die Siedlung Hradiště, deren Entwicklung durch einen Aufstand gegen den König unterbrochen wurde. Im Jahr 1420 gründeten Hussiten hier eine neue Stadt und gaben ihr den biblischen Namen Tábor. Von der hoch über der Lužnice gelegenen Festung aus unternahmen sie Feldzüge, die den Verlauf der Hussitenkriege entscheidend beeinflussten. Nach der Befriedung erhielt Tábor 1437 den Status einer königlichen Stadt. Sein heutiges Gesicht entstand vor allem im Spätmittelalter und in der Renaissance: Bürgerhäuser und das monumentale Alte Rathaus prägen den Žižka-Platz, unter den historischen Gebäuden erstreckt sich ein Netz aus Kellern und Gängen. Am Rand der Altstadt erinnern der Kotnov-Turm und das Bechyně-Tor an die einstige Befestigung. Eine andere Geschichte erzählt der Jordán, ein 1492 als Trinkwasserspeicher angelegter Stausee. Tábor verbindet so seine bewegte Hussitenvergangenheit mit einer Architektur, die den mittelalterlichen Charakter der Stadt bis heute bewahrt.',
    factLabel: 'Schon gewusst?',
    fact: 'Der Jordán wurde 1492 als Trinkwasserspeicher angelegt und zählt zu den ältesten Talstauseen Mitteleuropas.',
    imageAlt: 'Žižka-Platz in Tábor mit historischen Bürgerhäusern',
    back: 'Zurück zu Tschechien'
  },
  en: {
    locale: 'en_US',
    title: 'Tábor – the historic Hussite town above the Lužnice | Europe Explorer',
    description: 'Explore Tábor, from Žižka Square and its Hussite past to medieval underground passages, Kotnov Tower and the historic Jordán reservoir.',
    kicker: 'A Hussite stronghold above the Lužnice valley',
    lead: 'Tábor grew as a Hussite stronghold above the Lužnice valley. Its winding lanes, substantial fortifications and historic square still evoke a defining chapter in Czech history.',
    support: 'Explore Tábor’s historic centre and interesting places nearby on the Europe Explorer map.',
    cta: 'Explore on the map',
    storyTitle: 'A town born in the age of the Hussite wars',
    story: 'A settlement called Hradiště already stood on the site of Tábor in the 13th century, but its development was interrupted during an uprising against the king. In 1420, Hussites founded a new town here and gave it the biblical name Tábor. From this fortified position above the Lužnice, their armies set out on campaigns that helped shape the Hussite Wars. After the conflict subsided, Tábor was granted the status of a royal town in 1437. Much of its present character emerged in the late Middle Ages and Renaissance: burgher houses and the monumental Old Town Hall frame Žižka Square, while a network of cellars and passages runs beneath the historic buildings. At the edge of the old town, Kotnov Tower and Bechyně Gate recall the former defensive system. The Jordán reservoir tells a different story; built in 1492 to supply drinking water, it became a remarkable part of the town’s landscape. Tábor brings together a dramatic Hussite past and an unusually well-preserved medieval townscape.',
    factLabel: 'Did you know?',
    fact: 'The Jordán reservoir was built in 1492 as a source of drinking water and is among the oldest valley reservoirs in Central Europe.',
    imageAlt: 'Žižka Square in Tábor lined with historic town houses',
    back: 'Back to Czechia'
  },
  es: {
    locale: 'es_ES',
    title: 'Tábor – ciudad husita sobre el valle del Lužnice | Europe Explorer',
    description: 'Descubre Tábor: la plaza Žižka, su historia husita, los pasadizos subterráneos medievales, la torre Kotnov y el embalse Jordán.',
    kicker: 'Una fortaleza husita sobre el valle del Lužnice',
    lead: 'Tábor nació como fortaleza husita sobre el valle del Lužnice. Sus callejuelas, murallas y plaza histórica todavía evocan uno de los capítulos más decisivos de la historia checa.',
    support: 'Explora en el mapa de Europe Explorer el centro histórico de Tábor y los lugares interesantes de sus alrededores.',
    cta: 'Explorar en el mapa',
    storyTitle: 'Una ciudad nacida en tiempos de las guerras husitas',
    story: 'En el lugar de la actual Tábor ya existía en el siglo XIII un asentamiento llamado Hradiště, cuyo desarrollo se interrumpió durante una rebelión contra el rey. En 1420, los husitas fundaron aquí una nueva ciudad y le dieron el nombre bíblico de Tábor. Desde esta fortaleza situada sobre el Lužnice emprendieron campañas que marcaron el desarrollo de las guerras husitas. Tras el fin de los conflictos, Tábor obtuvo en 1437 el estatus de ciudad real. Su aspecto actual se formó sobre todo a finales de la Edad Media y durante el Renacimiento: las casas burguesas y el monumental Ayuntamiento Viejo rodean la plaza Žižka, mientras que bajo los edificios históricos se extiende una red de sótanos y pasadizos. En el borde del casco antiguo, la torre Kotnov y la puerta de Bechyně recuerdan el antiguo sistema defensivo. El embalse Jordán cuenta otra historia: fue construido en 1492 para abastecer de agua potable a la ciudad. Tábor une así un pasado husita intenso con un conjunto urbano medieval de carácter excepcional.',
    factLabel: '¿Sabías que…?',
    fact: 'El embalse Jordán se construyó en 1492 como reserva de agua potable y figura entre los embalses de valle más antiguos de Europa central.',
    imageAlt: 'Plaza Žižka de Tábor rodeada de casas históricas',
    back: 'Volver a Chequia'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Tábor – cité hussite au-dessus de la vallée de la Lužnice | Europe Explorer',
    description: 'Découvrez Tábor : la place Žižka, son histoire hussite, ses passages souterrains médiévaux, la tour Kotnov et le réservoir Jordán.',
    kicker: 'Une place forte hussite au-dessus de la vallée de la Lužnice',
    lead: 'Tábor s’est développée comme une place forte hussite au-dessus de la vallée de la Lužnice. Ses ruelles, ses remparts et sa place historique évoquent encore un chapitre majeur de l’histoire tchèque.',
    support: 'Explorez sur la carte Europe Explorer le centre historique de Tábor et les lieux intéressants des environs.',
    cta: 'Explorer sur la carte',
    storyTitle: 'Une ville née au temps des guerres hussites',
    story: 'Au XIIIe siècle, une localité nommée Hradiště existait déjà à l’emplacement de Tábor, mais son développement fut interrompu lors d’une révolte contre le roi. En 1420, les hussites y fondèrent une nouvelle ville à laquelle ils donnèrent le nom biblique de Tábor. Depuis cette forteresse dominant la Lužnice, ils menèrent des campagnes qui marquèrent profondément les guerres hussites. Après la fin des conflits, Tábor obtint en 1437 le statut de ville royale. Son visage actuel s’est formé surtout à la fin du Moyen Âge et à la Renaissance : maisons bourgeoises et ancien hôtel de ville monumental bordent la place Žižka, tandis qu’un réseau de caves et de passages s’étend sous les bâtiments historiques. À la limite de la vieille ville, la tour Kotnov et la porte de Bechyně rappellent l’ancien système défensif. Le réservoir Jordán raconte une autre histoire : construit en 1492 pour approvisionner la ville en eau potable, il fait désormais partie intégrante du paysage. Tábor associe ainsi un passé hussite mouvementé à un ensemble urbain médiéval remarquablement préservé.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Le réservoir Jordán fut construit en 1492 pour fournir de l’eau potable. Il compte parmi les plus anciens réservoirs de vallée d’Europe centrale.',
    imageAlt: 'Place Žižka à Tábor bordée de maisons historiques',
    back: 'Retour en Tchéquie'
  },
  it: {
    locale: 'it_IT',
    title: 'Tábor – la città hussita sopra la valle della Lužnice | Europe Explorer',
    description: 'Scopri Tábor: piazza Žižka, la storia hussita, i passaggi sotterranei medievali, la torre Kotnov e il bacino di Jordán.',
    kicker: 'Una roccaforte hussita sopra la valle della Lužnice',
    lead: 'Tábor nacque come roccaforte hussita sopra la valle della Lužnice. I vicoli tortuosi, le fortificazioni e la piazza storica evocano ancora oggi un capitolo decisivo della storia ceca.',
    support: 'Esplora sulla mappa di Europe Explorer il centro storico di Tábor e i luoghi interessanti nei dintorni.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Una città nata durante le guerre hussite',
    story: 'Nel luogo dell’odierna Tábor esisteva già nel XIII secolo un insediamento chiamato Hradiště, il cui sviluppo fu interrotto durante una rivolta contro il re. Nel 1420 gli hussiti fondarono qui una nuova città e le diedero il nome biblico di Tábor. Da questa fortezza sopra la Lužnice partirono campagne che influenzarono profondamente il corso delle guerre hussite. Dopo la fine dei conflitti, nel 1437 Tábor ottenne lo status di città reale. Il suo aspetto attuale si formò soprattutto tra tardo Medioevo e Rinascimento: case borghesi e il monumentale Municipio Vecchio incorniciano piazza Žižka, mentre sotto gli edifici storici si estende una rete di cantine e passaggi. Ai margini del centro antico, la torre Kotnov e la porta di Bechyně ricordano l’antico sistema difensivo. Il bacino di Jordán racconta invece un’altra storia: fu costruito nel 1492 per fornire acqua potabile alla città. Tábor unisce così un passato hussita intenso a un tessuto urbano medievale di carattere raro.',
    factLabel: 'Lo sapevi?',
    fact: 'Il bacino di Jordán fu costruito nel 1492 come riserva di acqua potabile ed è tra i più antichi bacini vallivi dell’Europa centrale.',
    imageAlt: 'Piazza Žižka a Tábor con le sue case storiche',
    back: 'Torna in Cechia'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Tábor – Hussietenstad boven het dal van de Lužnice | Europe Explorer',
    description: 'Ontdek Tábor: het Žižka-plein, de Hussietengeschiedenis, middeleeuwse ondergrondse gangen, de Kotnovtoren en het Jordán-stuwmeer.',
    kicker: 'Een Hussietenvesting boven het dal van de Lužnice',
    lead: 'Tábor groeide uit tot een Hussietenvesting boven het dal van de Lužnice. De kronkelende straatjes, stevige stadsmuren en het historische plein herinneren nog altijd aan een bepalend hoofdstuk uit de Tsjechische geschiedenis.',
    support: 'Ontdek op de Europe Explorer-kaart het historische centrum van Tábor en interessante plekken in de omgeving.',
    cta: 'Ontdek op de kaart',
    storyTitle: 'Een stad ontstaan in de tijd van de Hussietenoorlogen',
    story: 'Op de plaats van het huidige Tábor lag in de dertiende eeuw al een nederzetting met de naam Hradiště, maar haar ontwikkeling werd onderbroken tijdens een opstand tegen de koning. In 1420 stichtten de Hussieten hier een nieuwe stad en gaven haar de Bijbelse naam Tábor. Vanuit deze vesting boven de Lužnice trokken legers op die het verloop van de Hussietenoorlogen sterk beïnvloedden. Na afloop van de conflicten kreeg Tábor in 1437 de status van koningsstad. Het huidige stadsbeeld ontstond vooral in de late middeleeuwen en de renaissance: burgerhuizen en het monumentale Oude Stadhuis omringen het Žižka-plein, terwijl onder de historische gebouwen een netwerk van kelders en gangen ligt. Aan de rand van de oude stad herinneren de Kotnovtoren en de Bechyně-poort aan het vroegere verdedigingssysteem. Het Jordán-stuwmeer vertelt een ander verhaal: het werd in 1492 aangelegd als drinkwaterreservoir. Zo verbindt Tábor zijn bewogen Hussietenverleden met een middeleeuws stadsbeeld dat opvallend goed bewaard is gebleven.',
    factLabel: 'Wist je dat?',
    fact: 'Het Jordán-stuwmeer werd in 1492 aangelegd als drinkwaterreservoir en behoort tot de oudste stuwmeren in een rivierdal van Midden-Europa.',
    imageAlt: 'Het Žižka-plein in Tábor met historische herenhuizen',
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
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Tabor', 'Hradiště'], containedInPlace: { '@type': 'AdministrativeArea', name: 'South Bohemian Region' }, description: t.description, url: canonical },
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
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="958" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
