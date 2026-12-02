import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationRelated } from '../../../../_lib/destination-related.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/pisek'
const NAME = 'Písek'
const CENTER = { lat: '49.3085', lon: '14.1469', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Pisek_namesti_03062005.JPG/1280px-Pisek_namesti_03062005.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Pisek_namesti_03062005.JPG',
  author: 'Stanislav Ferzik',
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
    title: 'Písek – královské město zlata, Otavy a prvního elektrického osvětlení | Europe Explorer',
    description: 'Poznejte Písek, historické královské město na Otavě. Objevte Alšovo náměstí, středověké centrum, příběh zlata i Křižíkovu elektrickou revoluci.',
    kicker: 'Královské město na zlatonosné Otavě',
    lead: 'Písek vyrostl na březích Otavy díky zlatu, obchodu a královské přízni. Jeho historické centrum dodnes připomíná středověké město, které mělo význam daleko za hranicemi dnešního jihočeského regionu.',
    support: 'Na mapě Europe Exploreru můžete prozkoumat historický Písek i zajímavá místa v jeho okolí.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Město, které spojilo zlato s elektrickým světlem',
    story: 'Kořeny Písku sahají do 13. století, kdy čeští králové založili na břehu Otavy hrad a město, aby chránili zdejší rýžoviště zlata i důležitou obchodní cestu. První písemná zmínka o městě se objevuje v listině Václava I. z roku 1243. Za Přemysla Otakara II. se Písek proměnil v královské město s hradem, kostelem, klášterem a kamenným mostem přes řeku. Ve středověku byl také centrem rozsáhlého Prácheňského kraje. Později se výrazně zapsal do dějin techniky: 23. června 1887 zde František Křižík rozsvítil obloukové lampy a Písek se stal prvním městem v Čechách se stálým veřejným elektrickým osvětlením. O rok později začala v bývalém Podskalském mlýně pracovat městská vodní elektrárna. Dnešní historické centrum, jehož součástí je i Alšovo náměstí s mariánským sloupem, tak vypráví příběh města, které dokázalo propojit středověké bohatství s odvahou přijímat nové technologie.',
    factLabel: 'Věděli jste?',
    fact: 'Písek získal stálé veřejné elektrické osvětlení už 23. června 1887, kdy František Křižík rozsvítil v centru města obloukové lampy.',
    imageAlt: 'Alšovo náměstí v Písku s mariánským sloupem a historickými domy',
    back: 'Zpět na Českou republiku'
  },
  de: {
    locale: 'de_DE',
    title: 'Písek – Königsstadt an der Otava, Gold und frühes elektrisches Licht | Europe Explorer',
    description: 'Entdecken Sie Písek, die historische Königsstadt an der Otava: den Alšovo-Platz, die mittelalterliche Altstadt, den Goldbergbau und Křižíks elektrische Pionierleistung.',
    kicker: 'Königsstadt am goldführenden Fluss Otava',
    lead: 'Písek entstand an den Ufern der Otava dank Gold, Handel und königlicher Förderung. Die historische Altstadt erinnert bis heute an eine mittelalterliche Stadt, deren Bedeutung weit über Südböhmen hinausreichte.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte die historische Stadt Písek und interessante Orte in ihrer Umgebung.',
    cta: 'Auf der Karte entdecken',
    storyTitle: 'Eine Stadt zwischen Gold und elektrischem Licht',
    story: 'Die Geschichte von Písek reicht bis ins 13. Jahrhundert zurück. Böhmische Könige gründeten am Ufer der Otava eine Burg und eine Stadt, um die Goldseifen der Gegend und eine wichtige Handelsroute zu schützen. Die erste schriftliche Erwähnung der Stadt findet sich in einer Urkunde König Wenzels I. aus dem Jahr 1243. Unter Přemysl Ottokar II. entwickelte sich Písek zu einer Königsstadt mit Burg, Kirche, Kloster und einer steinernen Brücke über den Fluss. Im Mittelalter war die Stadt außerdem Zentrum der ausgedehnten Region Prácheň. Später schrieb Písek auch Technikgeschichte: Am 23. Juni 1887 ließ František Křižík hier Bogenlampen aufleuchten. Damit wurde Písek zur ersten Stadt in Böhmen mit einer dauerhaft installierten öffentlichen elektrischen Beleuchtung. Ein Jahr später nahm im ehemaligen Mühlengebäude von Podskalí ein städtisches Wasserkraftwerk den Betrieb auf. Die historische Innenstadt mit dem Alšovo-Platz und seiner Mariensäule erzählt so von einer Stadt, die mittelalterlichen Wohlstand mit technischem Pioniergeist verband.',
    factLabel: 'Schon gewusst?',
    fact: 'Am 23. Juni 1887 schaltete František Křižík in Písek Bogenlampen ein – die Stadt erhielt damit als erste in Böhmen eine dauerhafte öffentliche elektrische Beleuchtung.',
    imageAlt: 'Alšovo-Platz in Písek mit Mariensäule und historischen Häusern',
    back: 'Zurück zu Tschechien'
  },
  en: {
    locale: 'en_US',
    title: 'Písek – the royal town of gold, the Otava and early electric light | Europe Explorer',
    description: 'Discover Písek, the historic royal town on the Otava: Alšovo Square, its medieval centre, the story of gold and Křižík’s pioneering electric lighting.',
    kicker: 'A royal town on the gold-bearing Otava',
    lead: 'Písek grew on the banks of the Otava through gold, trade and royal patronage. Its historic centre still recalls a medieval town whose influence once reached far beyond today’s South Bohemian region.',
    support: 'Explore historic Písek and interesting places nearby on the Europe Explorer map.',
    cta: 'Explore on the map',
    storyTitle: 'A town that connected gold with electric light',
    story: 'Písek’s roots reach back to the 13th century, when the Bohemian kings founded a castle and town on the banks of the Otava to protect local gold-washing grounds and an important trade route. The town’s first written mention appears in a charter issued by King Wenceslas I in 1243. Under Přemysl Ottokar II, Písek developed into a royal town with a castle, church, monastery and a stone bridge across the river. In the Middle Ages it also became the centre of the extensive Prácheň region. Centuries later, Písek made a different kind of history. On 23 June 1887, František Křižík illuminated the town with arc lamps, making Písek the first town in Bohemia to have permanent public electric lighting. A year later, a municipal hydroelectric plant began operating in a former mill at Podskalí. Today, the historic centre, including Alšovo Square and its Marian Column, tells the story of a place that connected medieval prosperity with a willingness to embrace new technology.',
    factLabel: 'Did you know?',
    fact: 'On 23 June 1887, František Křižík lit arc lamps in Písek, making it the first town in Bohemia with permanent public electric lighting.',
    imageAlt: 'Alšovo Square in Písek with its Marian Column and historic buildings',
    back: 'Back to Czechia'
  },
  es: {
    locale: 'es_ES',
    title: 'Písek – ciudad real del oro, el río Otava y la primera iluminación eléctrica | Europe Explorer',
    description: 'Descubre Písek, la histórica ciudad real junto al Otava: la plaza Alšovo, el centro medieval, la historia del oro y la iluminación pionera de Křižík.',
    kicker: 'Ciudad real a orillas del Otava aurífero',
    lead: 'Písek creció junto al río Otava gracias al oro, el comercio y el favor de los reyes. Su centro histórico aún conserva el recuerdo de una ciudad medieval cuya importancia superaba los límites de la actual Bohemia del Sur.',
    support: 'Explora en el mapa de Europe Explorer la histórica ciudad de Písek y los lugares interesantes de sus alrededores.',
    cta: 'Explorar en el mapa',
    storyTitle: 'Una ciudad que unió el oro con la luz eléctrica',
    story: 'Los orígenes de Písek se remontan al siglo XIII, cuando los reyes de Bohemia fundaron un castillo y una ciudad a orillas del Otava para proteger los lavaderos de oro de la zona y una importante ruta comercial. La primera mención escrita de la ciudad aparece en un documento del rey Wenceslao I fechado en 1243. Durante el reinado de Přemysl Otakar II, Písek se convirtió en ciudad real, con castillo, iglesia, monasterio y un puente de piedra sobre el río. En la Edad Media fue también el centro de la extensa región de Prácheň. Siglos después, Písek pasó a la historia de la tecnología: el 23 de junio de 1887, František Křižík iluminó la ciudad con lámparas de arco. Así, Písek se convirtió en la primera ciudad de Bohemia con alumbrado público eléctrico permanente. Un año más tarde comenzó a funcionar una central hidroeléctrica municipal en un antiguo molino de Podskalí. Hoy, el centro histórico, incluida la plaza Alšovo con su columna mariana, cuenta la historia de una ciudad que supo unir la prosperidad medieval con la innovación técnica.',
    factLabel: '¿Sabías que…?',
    fact: 'El 23 de junio de 1887, František Křižík encendió lámparas de arco en Písek, que se convirtió en la primera ciudad de Bohemia con alumbrado público eléctrico permanente.',
    imageAlt: 'Plaza Alšovo de Písek con la columna mariana y edificios históricos',
    back: 'Volver a Chequia'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Písek – cité royale de l’or, de l’Otava et de l’éclairage électrique | Europe Explorer',
    description: 'Découvrez Písek, cité royale historique sur l’Otava : la place Alšovo, le centre médiéval, l’histoire de l’or et l’éclairage pionnier de Křižík.',
    kicker: 'Une cité royale sur l’Otava aurifère',
    lead: 'Písek s’est développée sur les rives de l’Otava grâce à l’or, au commerce et à la faveur des rois. Son centre historique évoque encore une ville médiévale dont l’influence dépassait largement la Bohême du Sud actuelle.',
    support: 'Explorez sur la carte Europe Explorer la ville historique de Písek et les lieux intéressants des environs.',
    cta: 'Explorer sur la carte',
    storyTitle: 'Une ville qui a relié l’or à la lumière électrique',
    story: 'Les origines de Písek remontent au XIIIe siècle, lorsque les rois de Bohême fondèrent un château et une ville sur les rives de l’Otava afin de protéger les sites locaux de lavage de l’or et une importante route commerciale. La première mention écrite de la ville figure dans un acte du roi Venceslas Ier daté de 1243. Sous Přemysl Otakar II, Písek devint une ville royale dotée d’un château, d’une église, d’un monastère et d’un pont de pierre sur la rivière. Au Moyen Âge, elle fut également le centre de la vaste région de Prácheň. Des siècles plus tard, Písek entra dans l’histoire des techniques : le 23 juin 1887, František Křižík y alluma des lampes à arc. La ville devint ainsi la première de Bohême à disposer d’un éclairage public électrique permanent. Un an plus tard, une centrale hydroélectrique municipale fut mise en service dans un ancien moulin de Podskalí. Aujourd’hui, le centre historique, avec notamment la place Alšovo et sa colonne mariale, raconte l’histoire d’une ville qui a associé prospérité médiévale et esprit pionnier.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Le 23 juin 1887, František Křižík alluma des lampes à arc à Písek, première ville de Bohême dotée d’un éclairage public électrique permanent.',
    imageAlt: 'Place Alšovo à Písek avec sa colonne mariale et ses bâtiments historiques',
    back: 'Retour en Tchéquie'
  },
  it: {
    locale: 'it_IT',
    title: 'Písek – città reale dell’oro, dell’Otava e della prima illuminazione elettrica | Europe Explorer',
    description: 'Scopri Písek, la storica città reale sull’Otava: piazza Alšovo, il centro medievale, la storia dell’oro e l’illuminazione pionieristica di Křižík.',
    kicker: 'Una città reale sul fiume Otava aurifero',
    lead: 'Písek crebbe sulle rive dell’Otava grazie all’oro, ai commerci e al favore dei sovrani. Il suo centro storico conserva ancora il ricordo di una città medievale la cui importanza superava i confini dell’attuale Boemia meridionale.',
    support: 'Esplora sulla mappa di Europe Explorer la città storica di Písek e i luoghi interessanti nei dintorni.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Una città che unì l’oro alla luce elettrica',
    story: 'Le origini di Písek risalgono al XIII secolo, quando i re di Boemia fondarono un castello e una città sulle rive dell’Otava per proteggere i giacimenti auriferi alluvionali della zona e un’importante via commerciale. La prima menzione scritta della città compare in un documento di re Venceslao I del 1243. Sotto Přemysl Otakar II, Písek divenne una città reale con castello, chiesa, monastero e un ponte di pietra sul fiume. Nel Medioevo fu anche il centro della vasta regione di Prácheň. Secoli dopo, Písek entrò nella storia della tecnologia: il 23 giugno 1887 František Křižík illuminò la città con lampade ad arco. Písek divenne così la prima città della Boemia con illuminazione elettrica pubblica permanente. Un anno più tardi entrò in funzione una centrale idroelettrica municipale ricavata da un vecchio mulino a Podskalí. Oggi il centro storico, con piazza Alšovo e la sua colonna mariana, racconta la storia di una città capace di unire la prosperità medievale allo spirito innovativo.',
    factLabel: 'Lo sapevi?',
    fact: 'Il 23 giugno 1887 František Křižík accese a Písek lampade ad arco: fu la prima città della Boemia con illuminazione elettrica pubblica permanente.',
    imageAlt: 'Piazza Alšovo a Písek con la colonna mariana e gli edifici storici',
    back: 'Torna in Cechia'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Písek – koningsstad van goud, de Otava en vroege elektrische straatverlichting | Europe Explorer',
    description: 'Ontdek Písek, de historische koningsstad aan de Otava: het Alšovo-plein, het middeleeuwse centrum, de goudgeschiedenis en Křižíks pionierswerk.',
    kicker: 'Een koningsstad aan de goudhoudende Otava',
    lead: 'Písek groeide aan de oevers van de Otava dankzij goud, handel en koninklijke steun. Het historische centrum herinnert nog altijd aan een middeleeuwse stad waarvan de betekenis veel verder reikte dan het huidige Zuid-Bohemen.',
    support: 'Ontdek op de Europe Explorer-kaart het historische Písek en interessante plekken in de omgeving.',
    cta: 'Ontdek op de kaart',
    storyTitle: 'Een stad die goud met elektrisch licht verbond',
    story: 'De wortels van Písek gaan terug tot de dertiende eeuw, toen de Boheemse koningen aan de Otava een burcht en stad stichtten om de plaatselijke goudwasplaatsen en een belangrijke handelsroute te beschermen. De eerste schriftelijke vermelding van de stad staat in een oorkonde van koning Wenceslaus I uit 1243. Onder Přemysl Otakar II ontwikkelde Písek zich tot een koningsstad met een burcht, kerk, klooster en een stenen brug over de rivier. In de middeleeuwen was de stad ook het centrum van de uitgestrekte regio Prácheň. Eeuwen later schreef Písek opnieuw geschiedenis, ditmaal op technologisch gebied. Op 23 juni 1887 liet František Křižík hier booglampen branden. Daarmee werd Písek de eerste stad in Bohemen met permanente openbare elektrische verlichting. Een jaar later begon een gemeentelijke waterkrachtcentrale in een voormalige molen in Podskalí te werken. Het historische centrum, met onder meer het Alšovo-plein en de Mariakolom, vertelt zo het verhaal van een stad die middeleeuwse welvaart wist te verbinden met technische vernieuwing.',
    factLabel: 'Wist je dat?',
    fact: 'Op 23 juni 1887 liet František Křižík booglampen branden in Písek, de eerste stad in Bohemen met permanente openbare elektrische verlichting.',
    imageAlt: 'Het Alšovo-plein in Písek met de Mariakolom en historische gebouwen',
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
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Pisek'], containedInPlace: { '@type': 'AdministrativeArea', name: 'South Bohemian Region' }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const html = \`<!doctype html>
<html lang="\${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>\${escapeHtml(t.title)}</title><meta name="description" content="\${escapeHtml(t.description)}">
<link rel="canonical" href="\${canonical}"><link rel="alternate" hreflang="x-default" href="\${SITE}/en\${SLUG}">\${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="article"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="\${t.locale}"><meta property="og:title" content="\${escapeHtml(t.title)}"><meta property="og:description" content="\${escapeHtml(t.description)}"><meta property="og:url" content="\${canonical}"><meta property="og:image" content="\${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="\${PHOTO.src}">
<script type="application/ld+json">\${JSON.stringify(jsonLd).replace(/</g, '\\\\u003c')}</script>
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
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">\${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/\${lang}/places/czechia">\${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/\${lang}\${region.route}">\${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">\${escapeHtml(NAME)}</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">\${escapeHtml(t.kicker)}</div><h1>\${escapeHtml(NAME)}</h1><p class="lead">\${escapeHtml(t.lead)}</p><p class="map-support">\${escapeHtml(t.support)}</p><a class="cta" href="\${mapUrl(lang)}">\${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="\${PHOTO.src}" width="1280" height="960" alt="\${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: \${PHOTO.author} · <a href="\${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="\${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">\${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">\${escapeHtml(t.storyTitle)}</h2><p>\${escapeHtml(t.story)}</p><div class="fact"><strong>\${escapeHtml(t.factLabel)}</strong> \${escapeHtml(t.fact)}</div></article></section>
${destinationRelated(lang, 'cz-pisek')}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/\${lang}/places/czechia">\${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>\`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
