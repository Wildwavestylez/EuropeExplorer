import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/vyskov'
const CENTER = { lat: '49.2775', lon: '16.9989', zoom: '16' }
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Z%C3%A1mek%20Vy%C5%A1kov%202026.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Z%C3%A1mek_Vy%C5%A1kov_2026.jpg',
  author: 'V0lkanic',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia',
  fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const BREADCRUMB = {
  cs: 'Drobečková navigace', de: 'Brotkrumennavigation', en: 'Breadcrumb',
  es: 'Ruta de navegación', fr: 'Fil d’Ariane', it: 'Percorso di navigazione', nl: 'Kruimelpad'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Vyškov – historické biskupské město na Hané | Europe Explorer',
    description: 'Objevte Vyškov: někdejší biskupské město s renesanční radnicí, zámkem přestavěným z gotického hradu a jedinečným příběhem Hané.',
    kicker: 'Biskupské město, kde se historie potkává s Hanou',
    lead: 'Vyškov vyrostl na řece Hané jako významné sídlo olomouckých biskupů. Jeho historické centrum dodnes připomíná dobu, kdy se zde potkávala církevní moc, řemesla a obchodní cesty.',
    support: 'Prozkoumejte historické centrum Vyškova i zajímavá místa v okolí na mapě Europe Exploreru.',
    cta: 'Prozkoumat Vyškov na mapě',
    storyTitle: 'Město s biskupským dědictvím a hanáckým charakterem',
    story: 'První písemná zmínka o Vyškově pochází z roku 1141. Ve středověku se město dostalo do majetku olomouckých biskupů a po více než šest století zůstávalo jedním z jejich důležitých správních a hospodářských center. Tuto kapitolu připomíná zámek, přestavěný z gotického hradu. Po husitském zničení biskupského hradu Melice se ve Vyškově roku 1449 uvádí nová tvrz; po roce 1470 ji biskup Protasius Černohorský z Boskovic obnovil. Na Masarykově náměstí stojí renesanční radnice s výraznou věží a úzkou uličkou překlenutou prampouchy. Nedaleký kostel Nanebevzetí Panny Marie prošel později barokní přestavbou. Dnešní Vyškov přidává k historickému jádru i osobitou hanáckou atmosféru a živé kulturní zázemí.',
    factLabel: 'Věděli jste?',
    fact: 'Vyškov patřil k olomouckým biskupům více než 600 let a býval jedním z významných center jejich panství.',
    imageAlt: 'Zámek Vyškov, přestavěný z původního gotického hradu',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Vyškov – historische Bischofsstadt an der Haná | Europe Explorer',
    description: 'Entdecken Sie Vyškov: eine ehemalige Bischofsstadt mit Renaissance-Rathaus, Schloss auf den Mauern einer gotischen Burg und mährischem Haná-Erbe.',
    kicker: 'Eine Bischofsstadt zwischen Geschichte und Haná',
    lead: 'Vyškov entstand am Fluss Haná als bedeutender Sitz der Olmützer Bischöfe. Die Altstadt erinnert bis heute an eine Zeit, in der kirchliche Macht, Handwerk und Handelswege zusammentrafen.',
    support: 'Entdecken Sie das historische Zentrum von Vyškov und seine Umgebung auf der Karte von Europe Explorer.',
    cta: 'Vyškov auf der Karte entdecken',
    storyTitle: 'Bischöfliches Erbe und der Charakter der Haná',
    story: 'Die erste schriftliche Erwähnung von Vyškov stammt aus dem Jahr 1141. Im Mittelalter gelangte die Stadt in den Besitz der Olmützer Bischöfe und blieb mehr als sechs Jahrhunderte lang eines ihrer wichtigen Verwaltungs- und Wirtschaftszentren. Daran erinnert das Schloss, das aus einer gotischen Burg hervorging. Nachdem die bischöfliche Burg Melice während der Hussitenkriege zerstört worden war, ist 1449 in Vyškov eine neue Festung belegt; nach 1470 ließ Bischof Protasius Černohorský von Boskowitz sie wiederherstellen. Am Masaryk-Platz steht das Renaissance-Rathaus mit seinem markanten Turm und einer schmalen, von Strebebögen überspannten Gasse. Die nahe Marienkirche erhielt später eine barocke Umgestaltung. Heute verbindet Vyškov sein historisches Erbe mit der offenen Atmosphäre der mährischen Haná.',
    factLabel: 'Wussten Sie schon?',
    fact: 'Vyškov gehörte mehr als 600 Jahre den Olmützer Bischöfen und war eines der wichtigen Zentren ihrer Herrschaft.',
    imageAlt: 'Schloss Vyškov, das aus einer ursprünglichen gotischen Burg umgebaut wurde',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Vyškov – a historic bishop’s town in the Haná region | Europe Explorer',
    description: 'Discover Vyškov, a former episcopal town with a Renaissance town hall, a chateau rebuilt from a Gothic castle and a distinctive Haná heritage.',
    kicker: 'An episcopal town shaped by history and the Haná region',
    lead: 'Vyškov grew beside the Haná River as an important seat of the bishops of Olomouc. Its historic centre still recalls the era when ecclesiastical power, crafts and trade routes met here.',
    support: 'Explore Vyškov’s historic centre and places of interest in the surrounding area on the Europe Explorer map.',
    cta: 'Explore Vyškov on the map',
    storyTitle: 'A town shaped by bishops and the Haná landscape',
    story: 'The first written record of Vyškov dates to 1141. In the Middle Ages the town became the property of the bishops of Olomouc and remained one of their important administrative and economic centres for more than six centuries. Its chateau recalls that chapter: the building was transformed from a Gothic castle. After the Hussite destruction of the bishops’ castle at Melice, a new fortress was recorded in Vyškov in 1449; after 1470 Bishop Protasius Černohorský of Boskovice had it restored. Masaryk Square is watched over by a Renaissance town hall with a distinctive tower and a narrow lane bridged by supporting arches known as prampouchy. The nearby Church of the Assumption of the Virgin Mary was later remodelled in the Baroque style. Today, Vyškov combines this layered past with the open, agricultural character of the Haná region.',
    factLabel: 'Did you know?',
    fact: 'Vyškov belonged to the bishops of Olomouc for more than 600 years and was one of the important centres of their estate.',
    imageAlt: 'Vyškov Chateau, rebuilt from an original Gothic castle',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Vyškov – histórica ciudad episcopal de la región de Haná | Europe Explorer',
    description: 'Descubre Vyškov, antigua ciudad episcopal con ayuntamiento renacentista, un castillo reconstruido sobre una fortaleza gótica y herencia morava.',
    kicker: 'Una ciudad episcopal entre la historia y la región de Haná',
    lead: 'Vyškov creció junto al río Haná como importante sede de los obispos de Olomouc. Su centro histórico recuerda la época en que coincidían aquí el poder eclesiástico, los oficios y las rutas comerciales.',
    support: 'Explora el centro histórico de Vyškov y los lugares de interés de sus alrededores en el mapa de Europe Explorer.',
    cta: 'Explorar Vyškov en el mapa',
    storyTitle: 'Una ciudad marcada por los obispos y la región de Haná',
    story: 'La primera mención escrita de Vyškov data de 1141. En la Edad Media, la ciudad pasó a manos de los obispos de Olomouc y durante más de seis siglos fue uno de los centros administrativos y económicos de sus dominios. El castillo actual recuerda aquella etapa: el edificio fue transformado a partir de una fortaleza gótica. Tras la destrucción husita del castillo episcopal de Melice, en 1449 ya se documenta una nueva fortaleza en Vyškov; después de 1470, el obispo Protasius Černohorský de Boskovice la restauró. En la plaza Masaryk se alza el ayuntamiento renacentista, con una torre característica y un estrecho pasaje cubierto por arcos de apoyo, conocidos como prampouchy. La cercana iglesia de la Asunción de la Virgen María fue remodelada posteriormente en estilo barroco. Hoy, Vyškov combina este pasado con el carácter abierto y agrícola de Haná.',
    factLabel: '¿Sabías que…?',
    fact: 'Vyškov perteneció a los obispos de Olomouc durante más de 600 años y fue uno de los centros importantes de sus dominios.',
    imageAlt: 'Castillo de Vyškov, reconstruido a partir de una antigua fortaleza gótica',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Vyškov – ancienne ville épiscopale de la région de Haná | Europe Explorer',
    description: 'Découvrez Vyškov, ancienne ville épiscopale avec son hôtel de ville Renaissance, son château issu d’une forteresse gothique et son héritage morave.',
    kicker: 'Une ville épiscopale entre histoire et région de Haná',
    lead: 'Vyškov s’est développé sur les rives de la Haná comme siège important des évêques d’Olomouc. Son centre historique évoque encore l’époque où pouvoir religieux, artisanat et routes commerciales se croisaient.',
    support: 'Explorez le centre historique de Vyškov et les lieux intéressants des environs sur la carte Europe Explorer.',
    cta: 'Explorer Vyškov sur la carte',
    storyTitle: 'Une ville façonnée par les évêques et la région de Haná',
    story: 'La première mention écrite de Vyškov date de 1141. Au Moyen Âge, la ville passa aux mains des évêques d’Olomouc et demeura pendant plus de six siècles l’un des centres administratifs et économiques de leurs domaines. Le château actuel rappelle cette histoire : il a été aménagé à partir d’une forteresse gothique. Après la destruction du château épiscopal de Melice pendant les guerres hussites, une nouvelle forteresse est attestée à Vyškov en 1449 ; après 1470, l’évêque Protasius Černohorský de Boskovice la fit restaurer. Sur la place Masaryk se dresse l’hôtel de ville Renaissance, reconnaissable à sa tour et à une ruelle étroite franchie par des arcs de soutien appelés prampouchy. L’église voisine de l’Assomption de la Vierge Marie fut ensuite remaniée dans le style baroque. Aujourd’hui, Vyškov associe cet héritage à l’identité agricole et accueillante de Haná.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Vyškov appartint aux évêques d’Olomouc pendant plus de 600 ans et fut l’un des centres importants de leurs domaines.',
    imageAlt: 'Château de Vyškov, aménagé à partir d’une ancienne forteresse gothique',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Vyškov – storica città vescovile nella regione di Haná | Europe Explorer',
    description: 'Scopri Vyškov, antica città vescovile con municipio rinascimentale, castello nato da una fortezza gotica e un’identità morava.',
    kicker: 'Una città vescovile tra storia e regione di Haná',
    lead: 'Vyškov si sviluppò lungo il fiume Haná come importante sede dei vescovi di Olomouc. Il centro storico conserva il ricordo di un’epoca in cui potere ecclesiastico, artigianato e vie commerciali si incontravano.',
    support: 'Esplora il centro storico di Vyškov e i luoghi interessanti dei dintorni sulla mappa di Europe Explorer.',
    cta: 'Esplora Vyškov sulla mappa',
    storyTitle: 'Una città segnata dai vescovi e dal paesaggio di Haná',
    story: 'La prima menzione scritta di Vyškov risale al 1141. Nel Medioevo la città passò ai vescovi di Olomouc e per oltre sei secoli rimase uno dei centri amministrativi ed economici più importanti dei loro possedimenti. Il castello ricorda quel periodo: l’edificio fu ricavato da una fortezza gotica. Dopo la distruzione del castello vescovile di Melice durante le guerre hussite, nel 1449 a Vyškov è documentata una nuova fortezza; dopo il 1470 il vescovo Protasius Černohorský di Boskovice ne promosse il restauro. In piazza Masaryk sorge il municipio rinascimentale, con la sua torre caratteristica e un vicolo stretto attraversato da archi di sostegno chiamati prampouchy. La vicina chiesa dell’Assunzione della Vergine Maria fu poi rinnovata in stile barocco. Oggi Vyškov unisce questa storia al carattere aperto e agricolo della regione di Haná.',
    factLabel: 'Lo sapevi?',
    fact: 'Vyškov appartenne ai vescovi di Olomouc per oltre 600 anni e fu uno dei centri importanti dei loro domini.',
    imageAlt: 'Castello di Vyškov, ricavato da un’antica fortezza gotica',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Vyškov – historische bisschopsstad in de regio Haná | Europe Explorer',
    description: 'Ontdek Vyškov, een voormalige bisschopsstad met een renaissance-stadhuis, een kasteel uit een gotische burcht en een eigen Moravisch karakter.',
    kicker: 'Een bisschopsstad tussen geschiedenis en de regio Haná',
    lead: 'Vyškov groeide aan de rivier de Haná uit tot een belangrijke zetel van de bisschoppen van Olomouc. Het historische centrum herinnert nog aan de tijd waarin kerkelijke macht, ambachten en handelsroutes hier samenkwamen.',
    support: 'Ontdek het historische centrum van Vyškov en interessante plekken in de omgeving op de kaart van Europe Explorer.',
    cta: 'Ontdek Vyškov op de kaart',
    storyTitle: 'Een stad gevormd door bisschoppen en het landschap van Haná',
    story: 'De eerste schriftelijke vermelding van Vyškov dateert uit 1141. In de middeleeuwen kwam de stad in bezit van de bisschoppen van Olomouc en bleef zij meer dan zes eeuwen een belangrijk bestuurlijk en economisch centrum van hun gebied. Het kasteel herinnert aan die periode: het gebouw werd verbouwd vanuit een gotische burcht. Nadat de bisschoppelijke burcht Melice tijdens de Hussietenoorlogen was verwoest, wordt in 1449 in Vyškov een nieuwe vesting vermeld; na 1470 liet bisschop Protasius Černohorský van Boskovice deze herstellen. Aan het Masarykplein staat het renaissance-stadhuis met zijn markante toren en een smalle steeg die wordt overspannen door steunbogen, prampouchy genoemd. De nabijgelegen Maria-Hemelvaartkerk kreeg later een barokke verbouwing. Tegenwoordig combineert Vyškov dit gelaagde verleden met het open, agrarische karakter van de regio Haná.',
    factLabel: 'Wist je dat?',
    fact: 'Vyškov was meer dan 600 jaar eigendom van de bisschoppen van Olomouc en was een van de belangrijke centra van hun domein.',
    imageAlt: 'Kasteel van Vyškov, verbouwd vanuit een oorspronkelijke gotische burcht',
    back: 'Terug naar Europe Explorer'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="' + escapeHtml(BREADCRUMB[lang]) + '"><a href="/' + lang + '/places/czechia">' +
    escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">Vyškov</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Vyškov',
      alternateName: ['Wischau'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'South Moravian Region, Czechia' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.2775, longitude: 16.9989 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: 'Vyškov', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-vyskov')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="' + escapeHtml(t.title) + '"><meta name="twitter:description" content="' + escapeHtml(t.description) + '"><meta name="twitter:image" content="' + PHOTO.src + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Vyškov</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="4096" height="2304" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
