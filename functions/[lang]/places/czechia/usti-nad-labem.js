import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/usti-nad-labem'
const CENTER = { lat: '50.66016', lon: '14.04105', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/%C3%9Ast%C3%AD_nad_Labem%2C_d%C4%9Bkansk%C3%BD_kostel_Panny_Marie_a_sv._Vojt%C4%9Bcha.JPG/1280px-%C3%9Ast%C3%AD_nad_Labem%2C_d%C4%9Bkansk%C3%BD_kostel_Panny_Marie_a_sv._Vojt%C4%9Bcha.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:%C3%9Ast%C3%AD_nad_Labem,_d%C4%9Bkansk%C3%BD_kostel_Panny_Marie_a_sv._Vojt%C4%9Bcha.JPG',
  author: 'Dobroš',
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
    title: 'Ústí nad Labem – hrad Střekov, Labské údolí a příběh průmyslového města | Europe Explorer',
    description: 'Poznejte Ústí nad Labem v údolí Labe: hrad Střekov, šikmou věž kostela Nanebevzetí Panny Marie i technické dědictví města.',
    kicker: 'Město, kde se Labe prodírá Českým středohořím',
    lead: 'Ústí nad Labem vyrůstá v sevřeném údolí soutoku Labe a Bíliny. Nad řekou se na skalním ostrohu zvedá hrad Střekov; v centru připomíná proměnlivé dějiny města šikmá věž kostela Nanebevzetí Panny Marie. Mosty, zdymadlo a industriální stavby vyprávějí příběh místa, které po staletí žilo z řeky a dopravy.',
    support: 'Otevřete Ústí nad Labem v mapě Europe Exploreru a pokračujte v objevování města i jeho okolí.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Město, které vyrostlo z říční cesty',
    story: 'První písemná zmínka o Ústí nad Labem pochází z let 1056–1057. Už na počátku roku 1249 se město objevuje jako královské a jeho poloha na Labi mu dávala význam jako obchodnímu i dopravnímu bodu mezi Čechami a Saskem. Nad pravým břehem řeky vznikl na počátku 14. století hrad Střekov, který měl střežit zdejší obchodní cestu. Jeho romantická silueta později přitahovala malíře i hudebníky – mezi obdivovateli byl také Richard Wagner. V druhé polovině 19. století se Ústí proměnilo v jedno z nejvýznamnějších průmyslových a obchodních center Čech. Řeka přitom zůstala jeho hlavní osou: pod hradem vyrostlo v letech 1923–1936 Masarykovo zdymadlo s plavební komorou a elektrárnou. Dnešní město tak vedle historických památek ukazuje i technické stavby a vrstvy průmyslové minulosti, které vysvětlují jeho osobitý charakter.',
    factLabel: 'Věděli jste?',
    fact: 'Věž kostela Nanebevzetí Panny Marie se po náletu v dubnu 1945 vychýlila od svislé osy o přibližně 2,09 metru.',
    imageAlt: 'Gotický děkanský kostel Panny Marie a sv. Vojtěcha v Ústí nad Labem, pohled od severozápadu',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Ústí nad Labem – Burg Střekov, Elbtal und die Geschichte einer Industriestadt | Europe Explorer',
    description: 'Entdecke Ústí nad Labem im Elbtal: die Burg Střekov, den schiefen Kirchturm und das technische Erbe der nordböhmischen Stadt.',
    kicker: 'Eine Stadt, in der sich die Elbe durch das Böhmische Mittelgebirge windet',
    lead: 'Ústí nad Labem liegt im engen Tal am Zusammenfluss von Elbe und Bílina. Über dem Fluss erhebt sich die Burg Střekov auf einem Felsvorsprung; im Zentrum erinnert der schiefe Turm der Mariä-Himmelfahrt-Kirche an die wechselvolle Geschichte der Stadt. Brücken, das Stauwehr und Industriebauten erzählen von einem Ort, dessen Leben seit Jahrhunderten vom Fluss und vom Verkehr geprägt wird.',
    support: 'Öffne Ústí nad Labem auf der Europe-Explorer-Karte und entdecke die Stadt und ihre Umgebung weiter.',
    cta: 'Auf der Karte erkunden',
    storyTitle: 'Eine Stadt an einer alten Flussroute',
    story: 'Die erste schriftliche Erwähnung von Ústí nad Labem stammt aus den Jahren 1056–1057. Bereits Anfang 1249 wird der Ort als Königsstadt bezeichnet. Seine Lage an der Elbe machte ihn zu einem wichtigen Handels- und Verkehrspunkt zwischen Böhmen und Sachsen. Zu Beginn des 14. Jahrhunderts entstand oberhalb des rechten Elbufers die Burg Střekov, die den Handelsweg sichern sollte. Ihre romantische Silhouette zog später Maler und Musiker an; zu ihren Bewunderern gehörte auch Richard Wagner. In der zweiten Hälfte des 19. Jahrhunderts entwickelte sich Ústí zu einem der bedeutendsten Industrie- und Handelszentren Böhmens. Der Fluss blieb dabei die Lebensader der Stadt: Unterhalb der Burg entstand zwischen 1923 und 1936 das Masaryk-Stauwehr mit Schleuse und Kraftwerk. Heute stehen historische Bauwerke neben technischen Zeugnissen und Spuren der Industriegeschichte – gemeinsam erklären sie den besonderen Charakter der Stadt.',
    factLabel: 'Wussten Sie schon?',
    fact: 'Der Turm der Mariä-Himmelfahrt-Kirche wurde beim Luftangriff im April 1945 beschädigt und ist heute an seiner Spitze etwa 2,09 Meter aus dem Lot.',
    imageAlt: 'Gotische Dekanatskirche der Jungfrau Maria und des heiligen Adalbert in Ústí nad Labem, Ansicht von Nordwesten',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Ústí nad Labem – Střekov Castle, the Elbe Valley and an industrial past | Europe Explorer',
    description: 'Explore Ústí nad Labem in the Elbe Valley, from Střekov Castle and the leaning church tower to the city’s industrial and engineering heritage.',
    kicker: 'A city where the Elbe cuts through the Bohemian Central Highlands',
    lead: 'Ústí nad Labem occupies the narrow valley where the Elbe meets the Bílina. Střekov Castle rises above the river from a rocky outcrop, while the leaning tower of the Church of the Assumption recalls the city’s turbulent past. Bridges, a river weir and industrial buildings tell the story of a place shaped for centuries by water and transport.',
    support: 'Open Ústí nad Labem on the Europe Explorer map and continue discovering the city and its surroundings.',
    cta: 'Explore on the map',
    storyTitle: 'A city shaped by an important river route',
    story: 'The first written record of Ústí nad Labem dates from 1056–1057. By early 1249 it was already described as a royal town, and its position on the Elbe made it an important point on trade and transport routes between Bohemia and Saxony. Střekov Castle was built above the river’s right bank in the early fourteenth century to guard this route. Its romantic silhouette later attracted painters and musicians, including Richard Wagner. During the second half of the nineteenth century, Ústí became one of Bohemia’s major industrial and commercial centres. The river remained central to its development: between 1923 and 1936, the Masaryk lock and weir complex, complete with a navigation lock and power station, was built below the castle. The city today brings historic landmarks together with engineering works and traces of its industrial past, all of which help explain its distinctive character.',
    factLabel: 'Did you know?',
    fact: 'The tower of the Church of the Assumption was damaged in the April 1945 air raid and now leans by about 2.09 metres at its top.',
    imageAlt: 'Gothic deanery Church of the Virgin Mary and Saint Adalbert in Ústí nad Labem, viewed from the northwest',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Ústí nad Labem – el castillo de Střekov, el valle del Elba y su pasado industrial | Europe Explorer',
    description: 'Descubre Ústí nad Labem en el valle del Elba: el castillo de Střekov, la torre inclinada de la iglesia y el patrimonio industrial de la ciudad.',
    kicker: 'La ciudad donde el Elba atraviesa las Tierras Altas Centrales de Bohemia',
    lead: 'Ústí nad Labem se extiende por el estrecho valle donde confluyen el Elba y el Bílina. Sobre el río se alza el castillo de Střekov, asentado en un espolón rocoso; en el centro, la torre inclinada de la iglesia de la Asunción recuerda la historia agitada de la ciudad. Puentes, esclusas y edificios industriales cuentan la historia de un lugar marcado durante siglos por el río y el transporte.',
    support: 'Abre Ústí nad Labem en el mapa de Europe Explorer y sigue descubriendo la ciudad y sus alrededores.',
    cta: 'Explorar en el mapa',
    storyTitle: 'Una ciudad nacida junto a una ruta fluvial',
    story: 'La primera mención escrita de Ústí nad Labem data de 1056–1057. A comienzos de 1249 ya aparece como ciudad real, y su posición junto al Elba la convirtió en un punto importante para el comercio y el transporte entre Bohemia y Sajonia. A principios del siglo XIV se construyó el castillo de Střekov sobre la margen derecha del río para proteger esta ruta comercial. Su silueta romántica atrajo más tarde a pintores y músicos, entre ellos Richard Wagner. Durante la segunda mitad del siglo XIX, Ústí se convirtió en uno de los principales centros industriales y comerciales de Bohemia. El río siguió siendo el eje de su desarrollo: entre 1923 y 1936 se construyó bajo el castillo el complejo de la presa de Masaryk, con esclusa de navegación y central eléctrica. Hoy conviven en la ciudad monumentos históricos, obras de ingeniería y huellas de su pasado industrial, que juntas explican su carácter singular.',
    factLabel: '¿Sabías que…?',
    fact: 'La torre de la iglesia de la Asunción sufrió daños durante el bombardeo de abril de 1945 y hoy se desvía unos 2,09 metros de la vertical en su extremo superior.',
    imageAlt: 'Iglesia gótica decanal de la Virgen María y san Adalberto en Ústí nad Labem, vista desde el noroeste',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Ústí nad Labem – le château de Střekov, la vallée de l’Elbe et un passé industriel | Europe Explorer',
    description: 'Découvrez Ústí nad Labem dans la vallée de l’Elbe : le château de Střekov, la tour penchée de l’église et le patrimoine industriel de la ville.',
    kicker: 'Une ville où l’Elbe traverse les hautes terres centrales de Bohême',
    lead: 'Ústí nad Labem s’étire dans l’étroite vallée où l’Elbe rejoint la Bílina. Le château de Střekov se dresse sur un éperon rocheux au-dessus du fleuve ; au centre, la tour penchée de l’église de l’Assomption rappelle les épisodes mouvementés de l’histoire locale. Ponts, barrage et bâtiments industriels racontent une ville façonnée depuis des siècles par le fleuve et les transports.',
    support: 'Ouvrez Ústí nad Labem sur la carte Europe Explorer et poursuivez la découverte de la ville et de ses environs.',
    cta: 'Explorer sur la carte',
    storyTitle: 'Une ville façonnée par une grande voie fluviale',
    story: 'La première mention écrite d’Ústí nad Labem remonte à 1056–1057. Au début de 1249, la ville est déjà mentionnée comme ville royale. Sa position sur l’Elbe en faisait un point important des échanges et des transports entre la Bohême et la Saxe. Au début du XIVe siècle, le château de Střekov fut construit au-dessus de la rive droite afin de protéger cette route commerciale. Sa silhouette romantique attira ensuite des peintres et des musiciens, dont Richard Wagner. Dans la seconde moitié du XIXe siècle, Ústí devint l’un des principaux centres industriels et commerciaux de Bohême. Le fleuve resta au cœur de son développement : entre 1923 et 1936, le complexe du barrage Masaryk, doté d’une écluse et d’une centrale électrique, fut construit au pied du château. Aujourd’hui, monuments historiques, ouvrages techniques et traces du passé industriel coexistent et donnent à la ville son identité particulière.',
    factLabel: 'Le saviez-vous ?',
    fact: 'La tour de l’église de l’Assomption a été endommagée lors du bombardement d’avril 1945 et son sommet est aujourd’hui décalé d’environ 2,09 mètres par rapport à la verticale.',
    imageAlt: 'Église gothique décanale de la Vierge Marie et de saint Adalbert à Ústí nad Labem, vue du nord-ouest',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Ústí nad Labem – il castello di Střekov, la valle dell’Elba e il passato industriale | Europe Explorer',
    description: 'Scopri Ústí nad Labem nella valle dell’Elba: il castello di Střekov, la torre pendente della chiesa e il patrimonio industriale della città.',
    kicker: 'La città dove l’Elba attraversa gli Altipiani centrali boemi',
    lead: 'Ústí nad Labem si sviluppa nella stretta valle dove l’Elba incontra la Bílina. Sopra il fiume, su uno sperone roccioso, sorge il castello di Střekov; nel centro, la torre pendente della chiesa dell’Assunzione ricorda la storia movimentata della città. Ponti, una diga e gli edifici industriali raccontano un luogo plasmato per secoli dal fiume e dai trasporti.',
    support: 'Apri Ústí nad Labem sulla mappa di Europe Explorer e continua a scoprire la città e i suoi dintorni.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Una città cresciuta lungo una via fluviale',
    story: 'La prima menzione scritta di Ústí nad Labem risale al 1056–1057. All’inizio del 1249 la località era già indicata come città reale e la sua posizione sull’Elba la rendeva un importante punto commerciale e di trasporto tra Boemia e Sassonia. All’inizio del XIV secolo, sopra la riva destra del fiume fu costruito il castello di Střekov per proteggere questa rotta. La sua sagoma romantica attirò in seguito pittori e musicisti, tra cui Richard Wagner. Nella seconda metà dell’Ottocento Ústí divenne uno dei principali centri industriali e commerciali della Boemia. Il fiume rimase al centro del suo sviluppo: tra il 1923 e il 1936, ai piedi del castello fu realizzato il complesso della diga Masaryk, con conca di navigazione e centrale elettrica. Oggi la città unisce monumenti storici, opere ingegneristiche e tracce del passato industriale, elementi che ne definiscono il carattere.',
    factLabel: 'Lo sapevi?',
    fact: 'La torre della chiesa dell’Assunzione fu danneggiata nel bombardamento dell’aprile 1945 e oggi la sua sommità è fuori asse di circa 2,09 metri.',
    imageAlt: 'Chiesa gotica decanale della Vergine Maria e di sant’Adalberto a Ústí nad Labem, vista da nord-ovest',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Ústí nad Labem – kasteel Střekov, het Elbedal en een industrieel verleden | Europe Explorer',
    description: 'Ontdek Ústí nad Labem in het Elbedal: kasteel Střekov, de scheve kerktoren en het industriële erfgoed van de stad.',
    kicker: 'Een stad waar de Elbe door het Boheems Middelgebergte snijdt',
    lead: 'Ústí nad Labem ligt in het nauwe dal waar de Elbe en de Bílina samenkomen. Boven de rivier staat kasteel Střekov op een rotsuitloper; in het centrum herinnert de scheve toren van de Maria-Hemelvaartkerk aan de bewogen geschiedenis van de stad. Bruggen, een stuwdam en industriële gebouwen vertellen het verhaal van een plaats die eeuwenlang door de rivier en het vervoer werd gevormd.',
    support: 'Open Ústí nad Labem op de kaart van Europe Explorer en ontdek de stad en haar omgeving verder.',
    cta: 'Verken op de kaart',
    storyTitle: 'Een stad aan een eeuwenoude rivierroute',
    story: 'De eerste schriftelijke vermelding van Ústí nad Labem dateert uit 1056–1057. Begin 1249 wordt de plaats al als koningsstad genoemd. Door de ligging aan de Elbe was zij een belangrijk handels- en vervoersknooppunt tussen Bohemen en Saksen. Begin veertiende eeuw werd boven de rechteroever kasteel Střekov gebouwd om deze handelsroute te bewaken. De romantische contouren trokken later schilders en musici aan, onder wie Richard Wagner. In de tweede helft van de negentiende eeuw groeide Ústí uit tot een van de belangrijkste industriële en commerciële centra van Bohemen. De rivier bleef de levensader: tussen 1923 en 1936 werd onder het kasteel het Masaryk-stuwcomplex met schutsluis en elektriciteitscentrale gebouwd. Tegenwoordig staan historische monumenten naast technische bouwwerken en sporen van het industriële verleden. Samen geven ze de stad haar eigen karakter.',
    factLabel: 'Wist je dat?',
    fact: 'De toren van de Maria-Hemelvaartkerk raakte beschadigd bij het bombardement van april 1945 en wijkt aan de top tegenwoordig ongeveer 2,09 meter uit het lood.',
    imageAlt: 'Gotische dekenale kerk van de Maagd Maria en Sint-Adalbert in Ústí nad Labem, gezien vanuit het noordwesten',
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
    { '@type': 'ListItem', position: regionIsLinkable ? 3 : 2, name: 'Ústí nad Labem', item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Ústí nad Labem', alternateName: ['Aussig an der Elbe', 'Aussig'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Ústecký kraj, Czechia' }, description: t.description, url: canonical },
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
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span>${regionIsLinkable ? '<a href="/' + lang + region.route + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span>' : ''}<span aria-current="page">Ústí nad Labem</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Ústí nad Labem</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="1707" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
