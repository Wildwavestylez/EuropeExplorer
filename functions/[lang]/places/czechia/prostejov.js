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
    story: 'První písemná zmínka o Prostějovu pochází z roku 1141, kdy se osada nazývala Prostějovice. Městská práva získal roku 1390 od pánů z Kravař a největší rozkvět přišel za Pernštejnů. Roku 1495 začala stavba kamenných hradeb a v 16. století se město proměnilo v živé obchodní a řemeslné centrum. Jeho někdejší sebevědomí připomíná stará radnice dokončená kolem roku 1530 s cenným renesančním portálem. Třicetiletá válka a požár roku 1697 přinesly těžké škody, ale Prostějov se znovu vzchopil. V 19. století jej posílil obchod, textilní výroba a oděvní průmysl. Nová radnice z let 1911–1914 pak městu dala výraznou dominantu: 66 metrů vysokou věž s orlojem, jehož astronomický ciferník vychází z astrolábu. V Prostějově se tak potkává renesanční dědictví Hané s průmyslovou modernou.',
    factLabel: 'Věděli jste?',
    fact: 'Prostějovský orloj má astronomický ciferník založený na astrolábu a patří mezi pouhé čtyři novodobé orloje v Česku. Radniční věž měří 66 metrů a vyhlídka je ve výšce 46 metrů.',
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
    story: 'Die erste schriftliche Erwähnung von Prostějov stammt aus dem Jahr 1141; damals hieß der Ort Prostějovice. Stadtrechte erhielt er 1390 von den Herren von Kravař. Unter den Pernsteinern begann 1495 der Bau steinerner Befestigungen; im 16. Jahrhundert wurde Prostějov zu einem Handels- und Handwerkszentrum. Das alte Rathaus mit seinem Renaissanceportal erinnert daran. Der Dreißigjährige Krieg und ein Stadtbrand 1697 brachten Rückschläge. Im 19. Jahrhundert gewann die Stadt durch Textil- und Bekleidungsindustrie erneut an Bedeutung. Das neue Rathaus von 1911 bis 1914 wurde zum Wahrzeichen: Sein 66 Meter hoher Turm trägt eine astronomische Uhr mit einem Zifferblatt nach dem Vorbild eines Astrolabiums. Prostějov verbindet das Renaissance-Erbe der Hanna-Ebene mit dem Aufbruch der Industriezeit.',
    factLabel: 'Schon gewusst?',
    fact: 'Die astronomische Uhr des Rathauses besitzt ein Zifferblatt nach dem Vorbild eines Astrolabiums und gehört zu nur vier modernen astronomischen Uhren in Tschechien. Der Turm ist 66 Meter hoch; die Aussichtsebene liegt auf 46 Metern.',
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
    story: 'The first written record of Prostějov dates to 1141, when it was known as Prostějovice. It received town privileges in 1390 from the Lords of Kravaře. Under the Pernštejn family, stone fortifications began in 1495; by the sixteenth century the town was a centre of trade and crafts. The former town hall, completed around 1530, still recalls that era with its Renaissance portal. The Thirty Years’ War and a fire in 1697 brought hard times. In the nineteenth century, textile and clothing manufacture gave Prostějov new importance. Its new town hall, built in 1911–1914, became the defining landmark: a 66-metre tower with an astronomical clock whose dial is based on an astrolabe. Prostějov brings together Haná’s Renaissance heritage and the industrial age.',
    factLabel: 'Did you know?',
    fact: 'The town hall clock has an astrolabe-based astronomical dial and is one of only four modern astronomical clocks in Czechia. The tower is 66 metres high, with an indoor viewing platform at 46 metres.',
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
    story: 'La primera referencia escrita a Prostějov data de 1141, cuando se llamaba Prostějovice. Recibió el rango de ciudad en 1390 de los señores de Kravaře y vivió su auge bajo la familia Pernštejn. En 1495 comenzó la construcción de murallas de piedra y, en el siglo XVI, se convirtió en un centro de comercio y artesanía. El antiguo ayuntamiento, terminado hacia 1530, conserva su valioso portal renacentista. La Guerra de los Treinta Años y el incendio de 1697 causaron graves daños. En el siglo XIX la ciudad prosperó gracias al textil y la confección. El nuevo ayuntamiento, construido entre 1911 y 1914, se convirtió en su emblema: una torre de 66 metros con reloj astronómico y una esfera inspirada en el astrolabio. Prostějov une la herencia renacentista de Haná con la modernidad industrial.',
    factLabel: '¿Sabías que…?',
    fact: 'El reloj del ayuntamiento tiene una esfera astronómica basada en el astrolabio y es uno de los cuatro relojes astronómicos modernos de Chequia. La torre mide 66 metros y el mirador interior está a 46 metros.',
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
    story: 'La première mention écrite de Prostějov remonte à 1141, lorsque le lieu s’appelait Prostějovice. Les seigneurs de Kravaře lui accordèrent le statut de ville en 1390, puis les Pernštejn favorisèrent son essor. Les fortifications de pierre commencèrent en 1495 et, au XVIe siècle, Prostějov devint un centre de commerce et d’artisanat. L’ancien hôtel de ville, achevé vers 1530, rappelle cette époque avec son portail Renaissance. La guerre de Trente Ans et l’incendie de 1697 causèrent de lourds dégâts. Au XIXe siècle, le textile et la confection lui redonnèrent de l’importance. Le nouvel hôtel de ville, construit de 1911 à 1914, devint son emblème : une tour de 66 mètres surmontée d’une horloge astronomique dont le cadran s’inspire de l’astrolabe. Prostějov associe l’héritage Renaissance de la Haná à l’élan industriel moderne.',
    factLabel: 'Le saviez-vous ?',
    fact: 'L’horloge de l’hôtel de ville possède un cadran astronomique inspiré de l’astrolabe et fait partie des quatre horloges astronomiques modernes de Tchéquie. La tour mesure 66 mètres et la plateforme intérieure se trouve à 46 mètres.',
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
    story: 'La prima menzione scritta di Prostějov risale al 1141, quando l’insediamento era chiamato Prostějovice. I signori di Kravaře gli concessero i diritti di città nel 1390. Sotto la famiglia Pernštejn, nel 1495 iniziarono le fortificazioni in pietra e, nel XVI secolo, Prostějov divenne un centro di commerci e mestieri. Il vecchio municipio, completato intorno al 1530, conserva un prezioso portale rinascimentale. La guerra dei Trent’anni e l’incendio del 1697 causarono gravi danni. Nel XIX secolo tessile e abbigliamento le diedero nuova importanza. Il nuovo municipio, costruito tra il 1911 e il 1914, divenne il simbolo della città: una torre di 66 metri con orologio astronomico e quadrante ispirato all’astrolabio. Prostějov unisce l’eredità rinascimentale della Haná alla modernità industriale.',
    factLabel: 'Lo sapevi?',
    fact: 'L’orologio del municipio ha un quadrante astronomico ispirato all’astrolabio ed è uno dei soli quattro orologi astronomici moderni della Cechia. La torre è alta 66 metri e la terrazza panoramica interna si trova a 46 metri.',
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
    story: 'De eerste schriftelijke vermelding van Prostějov dateert uit 1141, toen de plaats Prostějovice heette. In 1390 kreeg zij stadsrechten van de heren van Kravaře; onder de familie Pernštejn volgde een bloeiperiode. In 1495 begon de bouw van stenen stadsmuren en in de zestiende eeuw werd Prostějov een centrum van handel en ambacht. Het oude stadhuis, voltooid rond 1530, herinnert met zijn renaissanceportaal aan die tijd. De Dertigjarige Oorlog en de brand van 1697 brachten zware schade toe. In de negentiende eeuw zorgden textiel en kledingnijverheid voor nieuwe betekenis. Het nieuwe stadhuis uit 1911–1914 werd het herkenningsteken: een 66 meter hoge toren met een astronomische klok waarvan de wijzerplaat op een astrolabium is gebaseerd. Zo verbindt Prostějov het renaissance-erfgoed van Haná met de industriële moderniteit.',
    factLabel: 'Wist je dat?',
    fact: 'De stadhuisklok heeft een astronomische wijzerplaat op basis van een astrolabium en behoort tot slechts vier moderne astronomische klokken in Tsjechië. De toren is 66 meter hoog; het inpandige uitzichtpunt ligt op 46 meter.',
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
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="637" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">© ${PHOTO.author}, <a href="https://jirikomarek.net" target="_blank" rel="noopener noreferrer">JiriKomarek.net</a> · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
