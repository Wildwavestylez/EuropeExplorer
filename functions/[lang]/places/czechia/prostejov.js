import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/prostejov'
const CENTER = { lat: '49.472214', lon: '17.109372', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Star%C3%A1_a_nov%C3%A1_radnice%2C_Prost%C4%9Bjov.jpg/960px-Star%C3%A1_a_nov%C3%A1_radnice%2C_Prost%C4%9Bjov.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Star%C3%A1_a_nov%C3%A1_radnice,_Prost%C4%9Bjov.jpg',
  author: 'Jiří Komárek',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION = {
  cs: 'Střední Morava', de: 'Mittelmähren', en: 'Central Moravia',
  es: 'Moravia Central', fr: 'Moravie centrale',
  it: 'Moravia centrale', nl: 'Centraal-Moravië'
}
const COUNTRY = {
  cs: 'Česko', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}

const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Prostějov – hanácké město renesančních domů a radniční věže | Europe Explorer',
    description: 'Poznejte Prostějov, historické město Hané s renesanční starou radnicí, výraznou novou radnicí s orlojem a příběhem textilního průmyslu.',
    kicker: 'Hanácké město, kde se renesanční dědictví potkává s odvážnou radnicí',
    lead: 'Prostějov vyrostl v srdci Hané na obchodních cestách a během staletí spojil renesanční měšťanské domy, někdejší židovskou kulturní tradici i průmyslovou energii. Jeho nejvýraznější siluetě dnes vévodí radniční věž s orlojem.',
    support: 'Na mapě Europe Exploreru můžete objevovat historické centrum Prostějova, jeho památky i další místa v hanáckém okolí.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Příběh města mezi renesancí a průmyslovou modernou',
    story: 'První písemná zmínka o Prostějovu pochází z roku 1141, kdy se osada uváděla jako Prostějovice. Městská práva získal roku 1390 od pánů z Kravař a skutečný rozkvět přišel za Pernštejnů. Na konci 15. století začalo budování kamenných hradeb a v 16. století se město proměnilo v živé obchodní a řemeslné centrum. Dodnes to připomíná stará radnice, dokončená kolem roku 1530, jejíž renesanční portál patří k nejcennějším detailům historického jádra. Později Prostějov poznamenala třicetiletá válka i velký požár roku 1697. V 19. století se znovu nadechl díky obchodu, textilní výrobě a oděvnímu průmyslu, v němž získal významné postavení. Nová radnice z let 1911–1914 pak dala městu reprezentativní dominantu: 66 metrů vysokou věž a orloj s astronomickým ciferníkem. Prostějov tak vypráví příběh Hané, která se dokázala proměňovat, aniž ztratila vlastní tvář.',
    factLabel: 'Věděli jste?',
    fact: 'Radniční věž měří 66 metrů. Veřejnosti se otevřela v roce 2011 a vyhlídková plošina se nachází ve výšce 46 metrů.',
    imageAlt: 'Stará a nová radnice v Prostějově na historickém náměstí',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Prostějov – Hanna-Stadt mit Renaissance-Erbe und markantem Rathausturm | Europe Explorer',
    description: 'Entdecken Sie Prostějov in der Hanna-Ebene: historische Renaissancebauten, das neue Rathaus mit astronomischer Uhr und die Geschichte der Textilindustrie.',
    kicker: 'Eine Stadt in der Hanna-Ebene zwischen Renaissance und Moderne',
    lead: 'Prostějov entwickelte sich im Herzen der Hanna-Ebene an wichtigen Handelswegen. Renaissancehäuser, jüdisches Kulturerbe und eine lange industrielle Tradition prägen die Stadt; ihr markantestes Wahrzeichen ist heute der Rathausturm mit astronomischer Uhr.',
    support: 'Auf der Europe-Explorer-Karte können Sie die historische Altstadt, ihre Denkmäler und weitere Orte in der Hanna-Ebene entdecken.',
    cta: 'Auf der Karte entdecken',
    storyTitle: 'Zwischen Renaissance und industriellem Aufbruch',
    story: 'Die erste schriftliche Erwähnung von Prostějov stammt aus dem Jahr 1141, als der Ort noch Prostějovice hieß. 1390 erhielt er von den Herren von Kravař Stadtrechte. Einen bedeutenden Aufschwung erlebte die Stadt unter der Herrschaft der Pernsteiner: Ab 1495 wurden steinerne Befestigungen errichtet, und im 16. Jahrhundert entwickelte sich Prostějov zu einem lebhaften Handels- und Handwerkszentrum. Davon zeugt das alte Rathaus, das um 1530 fertiggestellt wurde und mit seinem Renaissanceportal zu den wertvollsten historischen Details der Altstadt gehört. Der Dreißigjährige Krieg und ein großer Stadtbrand im Jahr 1697 brachten schwere Rückschläge. Im 19. Jahrhundert gewann Prostějov durch Handel, Textilherstellung und Bekleidungsindustrie erneut an Bedeutung. Das neue Rathaus aus den Jahren 1911 bis 1914 setzte schließlich einen weithin sichtbaren Akzent: Sein 66 Meter hoher Turm trägt eine astronomische Uhr. So erzählt Prostějov von einer Stadt, die sich immer wieder wandelte und dabei ihren Charakter als Zentrum der Hanna-Ebene bewahrte.',
    factLabel: 'Schon gewusst?',
    fact: 'Der Rathausturm ist 66 Meter hoch. Seit 2011 ist er für Besucher zugänglich; die innere Aussichtsplattform liegt 46 Meter über dem Boden.',
    imageAlt: 'Altes und neues Rathaus auf dem historischen Platz in Prostějov',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Prostějov – a Haná town of Renaissance heritage and an ornate town hall | Europe Explorer',
    description: 'Explore Prostějov in the Haná plain, with its Renaissance old town hall, striking new town hall and astronomical clock, and a rich textile history.',
    kicker: 'A Haná town shaped by Renaissance trade and industrial ambition',
    lead: 'In the heart of the Haná plain, Prostějov grew along important trade routes. Renaissance townhouses, Jewish cultural heritage and a strong industrial past shape its identity, while the tower of its ornate town hall defines the skyline.',
    support: 'Explore Prostějov’s historic centre, landmarks and other places across the Haná region on the Europe Explorer map.',
    cta: 'Explore on the map',
    storyTitle: 'A town between Renaissance prosperity and modern industry',
    story: 'The first written record of Prostějov dates to 1141, when the settlement was known as Prostějovice. It received town privileges in 1390 from the Lords of Kravaře, but its major period of growth came under the Pernštejn family. Stone fortifications began to rise in 1495, and during the sixteenth century the town became a lively centre of trade and crafts. The former town hall, completed around 1530, still recalls that prosperity: its Renaissance portal is one of the historic centre’s most valuable architectural details. The Thirty Years’ War and a devastating fire in 1697 brought difficult times. Prostějov revived in the nineteenth century through commerce, textile production and clothing manufacture, industries that gave it a prominent place in the region. The new town hall, built between 1911 and 1914, announced a more confident age. Its 66-metre tower and astronomical clock became the town’s defining landmark. Prostějov brings together the layered history of Haná: a place repeatedly reshaped by trade, craftsmanship and industry, yet still marked by a distinctive local character.',
    factLabel: 'Did you know?',
    fact: 'The town hall tower is 66 metres high. It opened to the public in 2011, and its indoor viewing platform is 46 metres above ground.',
    imageAlt: 'The old and new town halls in Prostějov’s historic centre',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Prostějov – historia renacentista y el singular ayuntamiento de Haná | Europe Explorer',
    description: 'Descubre Prostějov, ciudad de la llanura de Haná con edificios renacentistas, un ayuntamiento monumental con reloj astronómico y una importante historia textil.',
    kicker: 'Una ciudad de Haná entre el legado renacentista y la industria',
    lead: 'En el corazón de la llanura de Haná, Prostějov creció junto a antiguas rutas comerciales. Sus casas renacentistas, la herencia cultural judía y la tradición industrial definen su carácter; la torre del ayuntamiento destaca en el horizonte.',
    support: 'Explora el centro histórico de Prostějov, sus monumentos y otros lugares de la región de Haná en el mapa de Europe Explorer.',
    cta: 'Explorar en el mapa',
    storyTitle: 'Entre la prosperidad renacentista y la modernidad industrial',
    story: 'La primera referencia escrita a Prostějov data de 1141, cuando el asentamiento aparecía con el nombre de Prostějovice. En 1390 recibió el rango de ciudad de los señores de Kravaře, aunque su gran desarrollo llegó bajo la familia Pernštejn. En 1495 comenzó la construcción de murallas de piedra y, durante el siglo XVI, Prostějov se convirtió en un activo centro de comercio y artesanía. El antiguo ayuntamiento, terminado hacia 1530, conserva el recuerdo de aquella prosperidad: su portal renacentista es uno de los detalles arquitectónicos más valiosos del casco histórico. La Guerra de los Treinta Años y el gran incendio de 1697 frenaron su crecimiento. En el siglo XIX la ciudad volvió a prosperar gracias al comercio, la producción textil y la confección, actividades que le dieron relevancia regional. El nuevo ayuntamiento, construido entre 1911 y 1914, anunció otra época. Su torre de 66 metros y su reloj astronómico se convirtieron en el emblema de Prostějov. La ciudad reúne así las distintas capas de la historia de Haná: comercio, oficios e industria, junto a una identidad local muy marcada.',
    factLabel: '¿Sabías que…?',
    fact: 'La torre del ayuntamiento mide 66 metros. Se abrió al público en 2011 y su mirador interior se encuentra a 46 metros de altura.',
    imageAlt: 'Los ayuntamientos antiguo y nuevo en el centro histórico de Prostějov',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Prostějov – patrimoine Renaissance et hôtel de ville emblématique de la Haná | Europe Explorer',
    description: 'Découvrez Prostějov, au cœur de la plaine de Haná : ancien hôtel de ville Renaissance, nouvel édifice avec horloge astronomique et histoire textile.',
    kicker: 'Une ville de la Haná entre héritage Renaissance et essor industriel',
    lead: 'Au cœur de la plaine de Haná, Prostějov s’est développé le long d’importantes routes commerciales. Maisons Renaissance, héritage culturel juif et tradition industrielle composent son identité, tandis que la tour de son hôtel de ville marque le paysage urbain.',
    support: 'Explorez le centre historique de Prostějov, ses monuments et les lieux de la région de Haná sur la carte Europe Explorer.',
    cta: 'Explorer sur la carte',
    storyTitle: 'De la prospérité de la Renaissance à l’industrie moderne',
    story: 'La première mention écrite de Prostějov remonte à 1141, lorsque le lieu était appelé Prostějovice. Les seigneurs de Kravaře lui accordèrent le statut de ville en 1390, mais son essor majeur eut lieu sous la famille Pernštejn. La construction de fortifications en pierre commença en 1495 et, au XVIe siècle, la ville devint un centre actif de commerce et d’artisanat. L’ancien hôtel de ville, achevé vers 1530, rappelle encore cette prospérité : son portail Renaissance compte parmi les détails architecturaux les plus précieux du centre historique. La guerre de Trente Ans puis le grand incendie de 1697 marquèrent une période difficile. Au XIXe siècle, Prostějov retrouva son dynamisme grâce au commerce, au textile et à la confection, qui lui donnèrent une place importante dans la région. Le nouvel hôtel de ville, construit entre 1911 et 1914, incarna cette confiance retrouvée. Sa tour de 66 mètres et son horloge astronomique devinrent le symbole de la ville. Prostějov raconte ainsi les transformations de la Haná, entre échanges, savoir-faire et industrie, sans perdre son caractère propre.',
    factLabel: 'Le saviez-vous ?',
    fact: 'La tour de l’hôtel de ville mesure 66 mètres. Ouverte au public en 2011, elle possède une plateforme intérieure située à 46 mètres de hauteur.',
    imageAlt: 'L’ancien et le nouvel hôtel de ville dans le centre historique de Prostějov',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Prostějov – eredità rinascimentale e municipio simbolo della regione di Haná | Europe Explorer',
    description: 'Scopri Prostějov, nella pianura di Haná: il vecchio municipio rinascimentale, il nuovo municipio con orologio astronomico e la storia dell’industria tessile.',
    kicker: 'Una città della Haná tra Rinascimento e sviluppo industriale',
    lead: 'Nel cuore della pianura di Haná, Prostějov si sviluppò lungo importanti vie commerciali. Case rinascimentali, patrimonio culturale ebraico e tradizione industriale ne definiscono l’identità; la torre del municipio ne caratterizza il profilo urbano.',
    support: 'Sulla mappa di Europe Explorer puoi esplorare il centro storico di Prostějov, i suoi monumenti e altri luoghi della regione di Haná.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Dalla prosperità rinascimentale all’industria moderna',
    story: 'La prima menzione scritta di Prostějov risale al 1141, quando l’insediamento era chiamato Prostějovice. Nel 1390 i signori di Kravaře gli concessero i diritti di città, ma la fase di maggiore sviluppo arrivò sotto la famiglia Pernštejn. Nel 1495 iniziarono i lavori per le fortificazioni in pietra e, nel XVI secolo, Prostějov divenne un vivace centro di commerci e mestieri. Il vecchio municipio, completato intorno al 1530, conserva la memoria di quel periodo: il suo portale rinascimentale è uno dei dettagli architettonici più preziosi del centro storico. La guerra dei Trent’anni e il grande incendio del 1697 furono duri colpi per la città. Nel XIX secolo Prostějov ritrovò slancio grazie al commercio, alla produzione tessile e all’abbigliamento, settori che le diedero rilievo regionale. Il nuovo municipio, costruito tra il 1911 e il 1914, segnò una nuova stagione. La torre alta 66 metri e il suo orologio astronomico divennero il simbolo della città. Prostějov racconta così la storia stratificata della Haná, tra scambi, artigianato e industria, mantenendo una forte identità locale.',
    factLabel: 'Lo sapevi?',
    fact: 'La torre del municipio è alta 66 metri. È stata aperta al pubblico nel 2011 e la piattaforma panoramica interna si trova a 46 metri.',
    imageAlt: 'Il vecchio e il nuovo municipio nel centro storico di Prostějov',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Prostějov – renaissancestad in Haná met een markant stadhuis | Europe Explorer',
    description: 'Ontdek Prostějov in de Haná-vlakte: renaissancearchitectuur, het nieuwe stadhuis met astronomische klok en een rijke textielgeschiedenis.',
    kicker: 'Een stad in Haná tussen renaissance-erfgoed en industrie',
    lead: 'In het hart van de Haná-vlakte groeide Prostějov langs belangrijke handelsroutes. Renaissancehuizen, Joods cultureel erfgoed en een industrieel verleden bepalen het karakter; de toren van het stadhuis vormt het herkenbare silhouet.',
    support: 'Ontdek op de Europe Explorer-kaart het historische centrum van Prostějov, zijn monumenten en andere plekken in de regio Haná.',
    cta: 'Ontdek op de kaart',
    storyTitle: 'Van renaissancewelvaart naar moderne industrie',
    story: 'De eerste schriftelijke vermelding van Prostějov dateert uit 1141, toen de nederzetting Prostějovice heette. In 1390 kreeg de plaats stadsrechten van de heren van Kravaře, maar de grootste bloeiperiode volgde onder de familie Pernštejn. In 1495 begon de bouw van stenen stadsmuren en in de zestiende eeuw ontwikkelde Prostějov zich tot een levendig centrum van handel en ambacht. Het oude stadhuis, voltooid rond 1530, herinnert nog aan die voorspoed: het renaissanceportaal behoort tot de waardevolste architectonische details van de historische binnenstad. De Dertigjarige Oorlog en een grote stadsbrand in 1697 brachten zware tegenslag. In de negentiende eeuw herleefde Prostějov dankzij handel, textielproductie en kledingnijverheid, die de stad regionaal aanzien gaven. Het nieuwe stadhuis uit 1911–1914 markeerde een volgende fase. De 66 meter hoge toren en de astronomische klok werden het herkenningsteken van de stad. Zo vertelt Prostějov het gelaagde verhaal van Haná: gevormd door handel, vakmanschap en industrie, maar met een uitgesproken eigen karakter.',
    factLabel: 'Wist je dat?',
    fact: 'De stadhuistoren is 66 meter hoog. Sinds 2011 is hij toegankelijk voor bezoekers; het inpandige uitzichtpunt ligt op 46 meter hoogte.',
    imageAlt: 'Het oude en nieuwe stadhuis in het historische centrum van Prostějov',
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

  const region = regionRegistry.regions.find(item => item.id === 'cz-central-moravia')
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
    { '@type': 'ListItem', position: 3, name: 'Prostějov', item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Prostějov', alternateName: ['Proßnitz'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 49.472214, longitude: 17.109372 } },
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
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region.route}">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Prostějov</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Prostějov</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="637" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
