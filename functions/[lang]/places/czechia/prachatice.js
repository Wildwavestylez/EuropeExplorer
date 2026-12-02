import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/prachatice'
const NAME = 'Prachatice'
const CENTER = { lat: '49.012797', lon: '13.997767', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Velk%C3%A9_n%C3%A1m%C4%9Bst%C3%AD%2C_Prachatice.jpg/1280px-Velk%C3%A9_n%C3%A1m%C4%9Bst%C3%AD%2C_Prachatice.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Velké_náměstí,_Prachatice.jpg',
  author: 'MIGORMCZ',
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
    title: 'Prachatice – renesanční město na Zlaté stezce | Europe Explorer',
    description: 'Poznejte Prachatice: renesanční Velké náměstí, zdobené měšťanské domy, městské hradby a příběh Zlaté stezky, po níž se do Čech vozila sůl.',
    kicker: 'Renesanční perla na cestě přes Šumavu',
    lead: 'Prachatice vyrostly z obchodu na Zlaté stezce. Jejich historické centrum si dodnes uchovává renesanční podobu, výrazné měšťanské domy i stopy někdejšího bohatství ze solného obchodu.',
    support: 'Na mapě Europe Exploreru můžete prozkoumat historické centrum Prachatic i zajímavá místa v podhůří Šumavy.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Město, které zbohatlo na soli a uchovalo si renesanční tvář',
    story: 'Dějiny Prachatic jsou úzce spjaty se Zlatou stezkou, středověkou obchodní cestou, po níž se z Pasova přes Šumavu dopravovala do Čech především sůl. Samotná stezka je písemně doložena už roku 1010; její původní cílové tržiště leželo ve Starých Prachaticích. Dnešní město pod Libínem vzniklo na přelomu 13. a 14. století a roku 1323 mu Jan Lucemburský potvrdil městská práva. Zásadní rozkvět přišel v 16. století za Rožmberků, kdy obchod se solí přinášel měšťanům bohatství a proměnil centrum v mimořádně reprezentativní renesanční celek. V roce 1609 udělil Rudolf II. Prachaticím práva královského města. Na Velkém náměstí dodnes vynikají domy s bohatými sgrafitovými fasádami a stará radnice; historické jádro obepínají dochované městské hradby s Dolní bránou. Město bylo roku 1981 vyhlášeno městskou památkovou rezervací a v roce 2002 získalo titul Historické město roku. Prachatice tak nejsou jen zastávkou na cestě k Šumavě, ale samy vyprávějí příběh evropského obchodu, který vtiskl jejich ulicím osobitou podobu.',
    factLabel: 'Věděli jste?',
    fact: 'V roce 1382 získaly Prachatice právo solného skladu. Díky němu musela další města nakupovat sůl právě zde, což výrazně posílilo jejich bohatství.',
    imageAlt: 'Renesanční stará radnice a historické domy na Velkém náměstí v Prachaticích',
    back: 'Zpět na Českou republiku'
  },
  de: {
    locale: 'de_DE',
    title: 'Prachatice – Renaissance-Stadt am Goldenen Steig | Europe Explorer',
    description: 'Entdecken Sie Prachatice mit dem Renaissance-Marktplatz, reich verzierten Bürgerhäusern, Stadtmauern und der Geschichte des mittelalterlichen Salzhandels.',
    kicker: 'Renaissancejuwel am Goldenen Steig',
    lead: 'Prachatice verdankt seinen Aufstieg dem Handel auf dem Goldenen Steig. Die historische Altstadt hat ihr Renaissancebild mit prächtigen Bürgerhäusern und Spuren des einstigen Salzreichtums bewahrt.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte die Altstadt von Prachatice und interessante Orte am Rand des Böhmerwaldes.',
    cta: 'Auf der Karte entdecken',
    storyTitle: 'Eine Stadt, reich durch Salz und geprägt von der Renaissance',
    story: 'Die Geschichte von Prachatice ist eng mit dem Goldenen Steig verbunden, einem mittelalterlichen Handelsweg, auf dem vor allem Salz aus Passau über den Böhmerwald nach Böhmen transportiert wurde. Die Route ist bereits 1010 schriftlich belegt; ihr ursprünglicher Zielmarkt lag in Staré Prachatice. Die heutige Stadt unterhalb des Berges Libín entstand um die Wende vom 13. zum 14. Jahrhundert. 1323 bestätigte König Johann von Luxemburg ihre Stadtrechte. Ihren großen Aufschwung erlebte Prachatice im 16. Jahrhundert unter den Rosenbergern: Der Salzhandel brachte Wohlstand und ließ eine außergewöhnlich repräsentative Renaissance-Altstadt entstehen. 1609 verlieh Kaiser Rudolf II. der Stadt königliche Stadtrechte. Am Großen Platz beeindrucken bis heute Bürgerhäuser mit kunstvollen Sgraffitofassaden und das Alte Rathaus; die erhaltenen Stadtmauern mit dem Unteren Tor umschließen den historischen Kern. 1981 wurde die Altstadt zum städtischen Denkmalschutzgebiet erklärt, 2002 erhielt Prachatice die Auszeichnung „Historische Stadt des Jahres“. Die Stadt ist damit weit mehr als ein Ausgangspunkt für Ausflüge in den Böhmerwald: Ihre Straßen erzählen von einem europäischen Handelsnetz, das ihr bis heute ihren besonderen Charakter verleiht.',
    factLabel: 'Schon gewusst?',
    fact: '1382 erhielt Prachatice das Recht auf ein Salzlager. Andere Städte mussten ihr Salz dadurch in Prachatice kaufen – eine wichtige Quelle des Wohlstands.',
    imageAlt: 'Renaissance-Altes Rathaus und historische Bürgerhäuser am Großen Platz in Prachatice',
    back: 'Zurück zu Tschechien'
  },
  en: {
    locale: 'en_US',
    title: 'Prachatice – a Renaissance town on the Golden Path | Europe Explorer',
    description: 'Discover Prachatice: its Renaissance main square, richly decorated burgher houses, medieval walls and the story of the salt trade along the Golden Path.',
    kicker: 'A Renaissance jewel on the Golden Path',
    lead: 'Prachatice grew through trade along the Golden Path. Its historic centre still preserves a distinctive Renaissance character, ornate burgher houses and traces of the wealth once brought by the salt trade.',
    support: 'Explore the historic centre of Prachatice and the foothills of the Šumava Mountains on the Europe Explorer map.',
    cta: 'Explore on the map',
    storyTitle: 'A town shaped by salt and its Renaissance golden age',
    story: 'Prachatice’s history is closely tied to the Golden Path, a medieval trade route that carried salt—above all from Passau—across the Šumava Mountains into Bohemia. The route is documented as early as 1010, and its original market destination lay in Staré Prachatice. The present town beneath Mount Libín developed around the turn of the 14th century; in 1323, King John of Luxembourg confirmed its town rights. Prachatice reached its height in the 16th century under the Rosenbergs, when the salt trade brought prosperity and transformed the centre into an outstanding Renaissance ensemble. In 1609, Emperor Rudolf II granted the town royal privileges. The main square still features richly decorated burgher houses with sgraffito façades and the Old Town Hall, while surviving town walls and the Lower Gate frame the historic core. The centre was declared an Urban Conservation Area in 1981, and Prachatice received the Historic Town of the Year award in 2002. More than a gateway to the Šumava Mountains, Prachatice is a place whose streets preserve the story of a European trading network.',
    factLabel: 'Did you know?',
    fact: 'In 1382, Prachatice received the right to store salt. Other towns were required to buy their supplies here, helping the town prosper.',
    imageAlt: 'Renaissance Old Town Hall and historic houses on the main square in Prachatice',
    back: 'Back to Czechia'
  },
  es: {
    locale: 'es_ES',
    title: 'Prachatice – ciudad renacentista en la Ruta Dorada | Europe Explorer',
    description: 'Descubre Prachatice: su plaza renacentista, las casas burguesas decoradas, las murallas medievales y la historia del comercio de sal por la Ruta Dorada.',
    kicker: 'Una joya renacentista en la Ruta Dorada',
    lead: 'Prachatice prosperó gracias al comercio de la Ruta Dorada. Su centro histórico conserva el carácter renacentista, las fachadas ornamentadas de sus casas y las huellas de la antigua riqueza del comercio de sal.',
    support: 'Explora en el mapa de Europe Explorer el centro histórico de Prachatice y las estribaciones de Šumava.',
    cta: 'Explorar en el mapa',
    storyTitle: 'Una ciudad enriquecida por la sal y transformada por el Renacimiento',
    story: 'La historia de Prachatice está estrechamente ligada a la Ruta Dorada, una vía comercial medieval por la que se transportaba sal, sobre todo desde Passau, atravesando Šumava hacia Bohemia. La ruta aparece documentada ya en 1010 y su mercado de destino original se encontraba en Staré Prachatice. La ciudad actual, bajo el monte Libín, se desarrolló a finales del siglo XIII y comienzos del XIV; en 1323, Juan de Luxemburgo confirmó sus derechos municipales. Su gran prosperidad llegó en el siglo XVI bajo los Rožmberk: el comercio de sal enriqueció a sus habitantes y dio forma a un extraordinario conjunto renacentista. En 1609, el emperador Rodolfo II le concedió privilegios de ciudad real. En la plaza principal aún destacan las casas burguesas con elaborados esgrafiados y el antiguo ayuntamiento; las murallas conservadas y la Puerta Baja rodean el núcleo histórico. El centro fue declarado zona de conservación urbana en 1981 y Prachatice recibió el título de Ciudad Histórica del Año en 2002. Más que una puerta de entrada a Šumava, Prachatice conserva en sus calles la memoria de una red comercial europea.',
    factLabel: '¿Sabías que…?',
    fact: 'En 1382 Prachatice obtuvo el derecho a almacenar sal. Otras ciudades debían comprarla allí, lo que impulsó notablemente su prosperidad.',
    imageAlt: 'Antiguo ayuntamiento renacentista y casas históricas en la plaza principal de Prachatice',
    back: 'Volver a Chequia'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Prachatice – ville Renaissance sur la Route dorée | Europe Explorer',
    description: 'Découvrez Prachatice : sa place Renaissance, ses maisons bourgeoises ornées, ses remparts médiévaux et l’histoire du commerce du sel sur la Route dorée.',
    kicker: 'Un joyau Renaissance sur la Route dorée',
    lead: 'Prachatice s’est développée grâce au commerce de la Route dorée. Son centre historique conserve son caractère Renaissance, ses maisons richement décorées et les traces de la prospérité liée au sel.',
    support: 'Explorez sur la carte Europe Explorer le centre historique de Prachatice et les contreforts de la Šumava.',
    cta: 'Explorer sur la carte',
    storyTitle: 'Une ville enrichie par le sel et façonnée par la Renaissance',
    story: 'L’histoire de Prachatice est étroitement liée à la Route dorée, un itinéraire commercial médiéval par lequel le sel, notamment celui de Passau, traversait la Šumava pour rejoindre la Bohême. Cette route est attestée par écrit dès 1010 et son marché d’arrivée initial se trouvait à Staré Prachatice. La ville actuelle, au pied du mont Libín, s’est développée au tournant des XIIIe et XIVe siècles ; en 1323, Jean de Luxembourg confirma ses droits municipaux. Prachatice connut son grand essor au XVIe siècle sous les Rožmberk : le commerce du sel apporta la richesse et transforma le centre en un remarquable ensemble Renaissance. En 1609, l’empereur Rodolphe II lui accorda les privilèges de ville royale. La place principale conserve de belles maisons bourgeoises aux façades en sgraffite ainsi que l’ancien hôtel de ville ; les remparts préservés et la Porte inférieure entourent le cœur historique. Celui-ci fut classé secteur de conservation urbaine en 1981, et Prachatice reçut le titre de Ville historique de l’année en 2002. Bien plus qu’une porte d’entrée vers la Šumava, la ville garde dans ses rues la mémoire d’un réseau commercial européen.',
    factLabel: 'Le saviez-vous ?',
    fact: 'En 1382, Prachatice obtint le droit d’entreposer le sel. Les autres villes devaient alors s’y approvisionner, ce qui contribua à sa prospérité.',
    imageAlt: 'Ancien hôtel de ville Renaissance et maisons historiques sur la place principale de Prachatice',
    back: 'Retour en Tchéquie'
  },
  it: {
    locale: 'it_IT',
    title: 'Prachatice – città rinascimentale sulla Via dell’Oro | Europe Explorer',
    description: 'Scopri Prachatice: la piazza rinascimentale, le case borghesi decorate, le mura medievali e la storia del commercio del sale lungo la Via dell’Oro.',
    kicker: 'Un gioiello rinascimentale sulla Via dell’Oro',
    lead: 'Prachatice prosperò grazie ai commerci lungo la Via dell’Oro. Il centro storico conserva ancora il suo carattere rinascimentale, le facciate ornate delle case e le tracce della ricchezza legata al sale.',
    support: 'Esplora sulla mappa di Europe Explorer il centro storico di Prachatice e le pendici della Šumava.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Una città arricchita dal sale e dal suo splendore rinascimentale',
    story: 'La storia di Prachatice è strettamente legata alla Via dell’Oro, una rotta commerciale medievale lungo la quale il sale, soprattutto quello proveniente da Passau, attraversava la Šumava per raggiungere la Boemia. Il percorso è documentato già nel 1010 e il suo mercato di arrivo originario si trovava a Staré Prachatice. La città attuale, ai piedi del monte Libín, si sviluppò tra la fine del XIII e l’inizio del XIV secolo; nel 1323 Giovanni di Lussemburgo ne confermò i diritti cittadini. Il periodo di massimo splendore arrivò nel XVI secolo sotto i Rožmberk: il commercio del sale portò ricchezza e trasformò il centro in uno straordinario complesso rinascimentale. Nel 1609 l’imperatore Rodolfo II concesse alla città i privilegi di città reale. Sulla piazza principale si ammirano ancora case borghesi con elaborate decorazioni a sgraffito e il Municipio Vecchio; le mura conservate e la Porta Inferiore racchiudono il nucleo storico. Il centro fu dichiarato zona di conservazione urbana nel 1981 e nel 2002 Prachatice ricevette il titolo di Città storica dell’anno. Più che una porta d’accesso alla Šumava, Prachatice conserva nelle sue strade la memoria di una rete commerciale europea.',
    factLabel: 'Lo sapevi?',
    fact: 'Nel 1382 Prachatice ottenne il diritto di deposito del sale: le altre città dovevano acquistarlo qui, contribuendo alla prosperità locale.',
    imageAlt: 'Municipio Vecchio rinascimentale e case storiche sulla piazza principale di Prachatice',
    back: 'Torna in Cechia'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Prachatice – renaissancestad aan de Gouden Route | Europe Explorer',
    description: 'Ontdek Prachatice: het renaissanceplein, rijk versierde burgerhuizen, middeleeuwse stadsmuren en de geschiedenis van de zout handel over de Gouden Route.',
    kicker: 'Een renaissancejuweel aan de Gouden Route',
    lead: 'Prachatice groeide dankzij de handel over de Gouden Route. Het historische centrum heeft zijn renaissancekarakter, rijk versierde gevels en sporen van de vroegere zoutwelvaart behouden.',
    support: 'Ontdek op de Europe Explorer-kaart het historische centrum van Prachatice en de uitlopers van het Bohemer Woud.',
    cta: 'Ontdek op de kaart',
    storyTitle: 'Een stad die rijk werd door zout en de renaissance',
    story: 'De geschiedenis van Prachatice is nauw verbonden met de Gouden Route, een middeleeuwse handelsweg waarlangs vooral zout uit Passau via het Bohemer Woud naar Bohemen werd vervoerd. De route is al in 1010 schriftelijk vermeld; de oorspronkelijke marktplaats aan het eind ervan lag in Staré Prachatice. De huidige stad onder de berg Libín ontwikkelde zich rond de overgang van de dertiende naar de veertiende eeuw. In 1323 bevestigde koning Jan van Luxemburg de stadsrechten. De grootste bloei volgde in de zestiende eeuw onder de Rožmberks: de zouthandel bracht welvaart en gaf het centrum zijn bijzondere renaissance-uitstraling. In 1609 verleende keizer Rudolf II de stad koninklijke stadsrechten. Op het Grote Plein vallen nog altijd de burgerhuizen met verfijnde sgraffitogevels en het Oude Stadhuis op; bewaarde stadsmuren en de Lage Poort omsluiten de historische kern. Het centrum werd in 1981 uitgeroepen tot stedelijk beschermd gebied en Prachatice ontving in 2002 de onderscheiding Historische Stad van het Jaar. Prachatice is veel meer dan een toegangspoort tot het Bohemer Woud: de straten bewaren het verhaal van een Europees handelsnetwerk.',
    factLabel: 'Wist je dat?',
    fact: 'In 1382 kreeg Prachatice het recht om zout op te slaan. Andere steden moesten hun zout hier kopen, wat de stad veel welvaart bracht.',
    imageAlt: 'Renaissance Oude Stadhuis en historische huizen aan het Grote Plein in Prachatice',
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
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Prachatitz', 'Prahatice'], containedInPlace: { '@type': 'AdministrativeArea', name: 'South Bohemian Region' }, description: t.description, url: canonical },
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
