import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/turracher-hoehe'
const DESTINATION_ID = 'at-turracher-hoehe'
const CENTER = { lat: '46.915861', lon: '13.880556', zoom: '13' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Turracher_H%C3%B6he_-_Turracher_See_%281.763_m_%C3%BC.A%29._und_Schwarzsee_%281.841_m_%C3%BC.A%29.jpg/1280px-Turracher_H%C3%B6he_-_Turracher_See_%281.763_m_%C3%BC.A%29._und_Schwarzsee_%281.841_m_%C3%BC.A%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Turracher_H%C3%B6he_-_Turracher_See_(1.763_m_%C3%BC.A)._und_Schwarzsee_(1.841_m_%C3%BC.A.).jpg',
  author: 'Naturpuur',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  width: 1280,
  height: 776
}
const COUNTRY = {
  cs: 'Rakousko', de: 'Österreich', en: 'Austria',
  es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk'
}
const LANGS = {
  cs: {
    locale: 'cs_AT',
    title: 'Turracher Höhe – tři jezera na hranici Korutan a Štýrska | Europe Explorer',
    description: 'Poznejte Turracher Höhe: horské sedlo se třemi jezery, lesy borovice limby a příběhem železářské tradice v srdci Nockberge.',
    h1: 'Turracher Höhe',
    kicker: 'Tři horská jezera na hranici dvou spolkových zemí',
    lead: 'Na pomezí Korutan a Štýrska se vysoko v Nockberge setkávají tři jezera, staré lesy borovice limby a horská krajina, která má svou tvář v každém ročním období.',
    support: 'Na mapě Europe Exploreru prozkoumáte horské sedlo, tři jezera i okolní krajinu Nockberge.',
    cta: 'Prozkoumat Turracher Höhe na mapě',
    storyTitle: 'Tři jezera, limby a železářská minulost',
    story: 'Turracher Höhe leží v Gurktalských Alpách na horském sedle, přes které vede hranice mezi Korutany a Štýrskem. Krajinu tu utvářejí tři jezera – Turracher See, Schwarzsee a Grünsee – a rozsáhlé porosty borovice limby, jejíž pokroucené kmeny patří k nejvýraznějším znakům zdejších Nockberge. Okružní stezka kolem jezer propojuje vodní hladiny, horské louky i lesní zákoutí. Zimní tvář oblasti formuje lyžařské středisko s tratěmi vysoko nad hranicí lesa, běžkařskými trasami a cestami pro pěší. Turracher Höhe však není jen sezonní resort. V nedalekém Turrachu připomíná muzeum Holz und Eisen přibližně 250 let těžby a železářství. Právě zde se roku 1863 vyráběla ocel Bessemerovým postupem jako první na evropském kontinentu. Horská krajina tak spojuje přírodní dědictví s průmyslovou pamětí.',
    factLabel: 'Věděli jste?',
    fact: 'V Turrachu se roku 1863 vyráběla ocel Bessemerovým postupem jako první na evropském kontinentu.',
    imageAlt: 'Pohled z výšky na jezera Turracher See a Schwarzsee v horské krajině Nockberge.',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_AT',
    title: 'Turracher Höhe – drei Bergseen zwischen Kärnten und Steiermark | Europe Explorer',
    description: 'Entdecken Sie die Turracher Höhe: drei Bergseen, Zirbenwälder und die jahrhundertealte Eisenverarbeitung in den Nockbergen.',
    h1: 'Turracher Höhe',
    kicker: 'Drei Bergseen an der Grenze zweier Bundesländer',
    lead: 'Zwischen Kärnten und der Steiermark treffen hoch oben in den Nockbergen drei Bergseen, alte Zirbenwälder und eine Landschaft aufeinander, die zu jeder Jahreszeit ihren eigenen Charakter zeigt.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte den Pass, die drei Seen und die umliegende Nockberge-Landschaft.',
    cta: 'Turracher Höhe auf der Karte entdecken',
    storyTitle: 'Drei Seen, Zirben und eine Geschichte des Eisens',
    story: 'Die Turracher Höhe liegt in den Gurktaler Alpen auf einem Pass an der Grenze zwischen Kärnten und der Steiermark. Drei Bergseen – Turracher See, Schwarzsee und Grünsee – prägen mit Zirbenwäldern die Landschaft der Nockberge. Die knorrigen Stämme der Zirbelkiefern prägen ihr Bild. Der Drei-Seen-Rundweg verbindet Wasserflächen, Almwiesen und Waldstücke. Im Winter bestimmen das hoch gelegene Skigebiet, Langlaufloipen und Winterwanderwege das Bild. Doch die Turracher Höhe ist mehr als ein Ferienort. Im nahen Turrach erinnert das Montanmuseum Holz und Eisen an rund 250 Jahre Bergbau und Eisenverarbeitung. Hier wurde 1863 erstmals auf dem europäischen Kontinent Stahl nach dem Bessemer-Verfahren erzeugt. So treffen auf dem Hochplateau Naturerbe und Industriegeschichte aufeinander.',
    factLabel: 'Schon gewusst?',
    fact: '1863 wurde in Turrach erstmals auf dem europäischen Kontinent Stahl nach dem Bessemer-Verfahren erzeugt.',
    imageAlt: 'Blick von oben auf den Turracher See und den Schwarzsee in der Berglandschaft der Nockberge.',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_AT',
    title: 'Turracher Höhe – three mountain lakes between Carinthia and Styria | Europe Explorer',
    description: 'Discover Turracher Höhe, a mountain pass with three lakes, Swiss stone pine forests and a remarkable ironworking past in the Nockberge.',
    h1: 'Turracher Höhe',
    kicker: 'Three mountain lakes on the border of two Austrian states',
    lead: 'High in the Nockberge, where Carinthia meets Styria, three mountain lakes sit among old Swiss stone pine forests and an alpine landscape with a different character in every season.',
    support: 'Explore the mountain pass, its three lakes and the surrounding Nockberge landscape on the Europe Explorer map.',
    cta: 'Explore Turracher Höhe on the map',
    storyTitle: 'Three lakes, Swiss stone pines and an ironworking past',
    story: 'The Turracher Höhe lies in the Gurktal Alps on a mountain pass along the border between Carinthia and Styria. Three mountain lakes – Turracher See, Schwarzsee and Grünsee – shape the landscape with its Swiss stone pine forests. Their twisted trunks are a hallmark of the Nockberge. The Three Lakes Circuit links the shores, alpine meadows and woodland. In winter, the high-altitude ski area, cross-country trails and winter walks transform the plateau. Yet Turracher Höhe is more than a resort. Nearby Turrach’s Holz und Eisen mining museum recalls around 250 years of mining and ironworking. In 1863, steel was produced here using the Bessemer process for the first time on the European continent. The mountain landscape thus preserves both natural heritage and industrial history.',
    factLabel: 'Did you know?',
    fact: 'In 1863, Turrach became the first place on the European continent to produce steel using the Bessemer process.',
    imageAlt: 'A high view of Turracher See and Schwarzsee among the mountains of the Nockberge.',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_AT',
    title: 'Turracher Höhe – tres lagos alpinos entre Carintia y Estiria | Europe Explorer',
    description: 'Descubre Turracher Höhe: tres lagos de montaña, bosques de pino cembro y una singular historia siderúrgica en los Nockberge.',
    h1: 'Turracher Höhe',
    kicker: 'Tres lagos alpinos en la frontera de dos estados',
    lead: 'En las alturas de los Nockberge, entre Carintia y Estiria, tres lagos se encuentran entre antiguos bosques de pino cembro y un paisaje alpino que cambia con cada estación.',
    support: 'Explora en el mapa de Europe Explorer el puerto de montaña, sus tres lagos y el paisaje de los Nockberge.',
    cta: 'Explorar Turracher Höhe en el mapa',
    storyTitle: 'Tres lagos, pinos cembro y memoria del hierro',
    story: 'Turracher Höhe se encuentra en los Alpes de Gurktal, en un puerto atravesado por la frontera entre Carintia y Estiria. Tres lagos – Turracher See, Schwarzsee y Grünsee – definen el paisaje junto con los bosques de pino cembro, cuyos troncos retorcidos caracterizan los montes Nockberge. La ruta circular de los tres lagos enlaza las orillas, prados y bosque. En invierno, la estación de esquí de gran altitud, las pistas de fondo y los senderos nevados transforman la meseta. Pero Turracher Höhe es más que un destino estacional. En la cercana Turrach, el museo Holz und Eisen recuerda unos 250 años de minería y siderurgia. En 1863 se produjo aquí acero mediante el proceso Bessemer por primera vez en el continente europeo. Así, la montaña reúne patrimonio natural y memoria industrial.',
    factLabel: '¿Sabías que…?',
    fact: 'En 1863 se produjo en Turrach acero mediante el proceso Bessemer por primera vez en el continente europeo.',
    imageAlt: 'Vista elevada de los lagos Turracher See y Schwarzsee en el paisaje montañoso de los Nockberge.',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_AT',
    title: 'Turracher Höhe – trois lacs entre Carinthie et Styrie | Europe Explorer',
    description: 'Découvrez la Turracher Höhe : trois lacs alpins, des forêts de pins cembro et une histoire sidérurgique singulière dans les Nockberge.',
    h1: 'Turracher Höhe',
    kicker: 'Trois lacs de montagne à la frontière de deux Länder',
    lead: 'Dans les hauteurs des Nockberge, entre la Carinthie et la Styrie, trois lacs se nichent parmi les forêts de pins cembro et les paysages alpins.',
    support: 'Explorez sur la carte Europe Explorer le col, ses trois lacs et les paysages environnants des Nockberge.',
    cta: 'Explorer la Turracher Höhe sur la carte',
    storyTitle: 'Trois lacs, pins cembro et mémoire du fer',
    story: 'La Turracher Höhe se situe dans les Alpes de Gurktal, sur un col à la frontière entre la Carinthie et la Styrie. Trois lacs – Turracher See, Schwarzsee et Grünsee – dessinent le paysage avec les forêts de pins cembro, dont les troncs noueux caractérisent les Nockberge. Le circuit des trois lacs relie les rives, les alpages et les bois. En hiver, le domaine skiable d’altitude, les pistes de fond et les chemins de randonnée hivernale transforment le plateau. Mais la Turracher Höhe ne se résume pas à une station. À Turrach, le musée minier Holz und Eisen évoque près de 250 ans d’exploitation et de métallurgie. En 1863, on y produisit de l’acier selon le procédé Bessemer pour la première fois sur le continent européen. Ce paysage unit ainsi patrimoine naturel et mémoire industrielle.',
    factLabel: 'Le saviez-vous ?',
    fact: 'En 1863, Turrach fut le premier lieu du continent européen à produire de l’acier selon le procédé Bessemer.',
    imageAlt: 'Vue en hauteur sur les lacs Turracher See et Schwarzsee dans les montagnes des Nockberge.',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_AT',
    title: 'Turracher Höhe – tre laghi alpini tra Carinzia e Stiria | Europe Explorer',
    description: 'Scopri la Turracher Höhe: tre laghi alpini, boschi di pino cembro e una storia siderurgica unica nei Nockberge.',
    h1: 'Turracher Höhe',
    kicker: 'Tre laghi alpini al confine tra due regioni austriache',
    lead: 'Sulle alture dei Nockberge, tra Carinzia e Stiria, tre laghi alpini si incontrano tra antichi boschi di pino cembro e paesaggi che cambiano con le stagioni.',
    support: 'Esplora sulla mappa Europe Explorer il passo, i tre laghi e il paesaggio circostante dei Nockberge.',
    cta: 'Esplora la Turracher Höhe sulla mappa',
    storyTitle: 'Tre laghi, pini cembri e memoria del ferro',
    story: 'La Turracher Höhe si trova nelle Alpi di Gurktal, su un passo al confine tra Carinzia e Stiria. Tre laghi – Turracher See, Schwarzsee e Grünsee – caratterizzano il paesaggio insieme ai boschi di pino cembro, i cui tronchi contorti sono tipici dei Nockberge. Il percorso circolare dei tre laghi collega rive, pascoli alpini e boschi. In inverno, il comprensorio sciistico d’alta quota, le piste da fondo e i sentieri sulla neve trasformano l’altopiano. Ma la Turracher Höhe non è soltanto una località turistica. Nella vicina Turrach, il museo minerario Holz und Eisen ricorda circa 250 anni di attività estrattiva e siderurgica. Nel 1863 qui fu prodotto acciaio con il processo Bessemer per la prima volta sul continente europeo. La montagna custodisce così patrimonio naturale e memoria industriale.',
    factLabel: 'Lo sapevi?',
    fact: 'Nel 1863 a Turrach fu prodotto acciaio con il processo Bessemer per la prima volta sul continente europeo.',
    imageAlt: 'Veduta dall’alto dei laghi Turracher See e Schwarzsee tra le montagne dei Nockberge.',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_AT',
    title: 'Turracher Höhe – drie bergmeren tussen Karinthië en Stiermarken | Europe Explorer',
    description: 'Ontdek de Turracher Höhe: drie bergmeren, alpendenbossen en een bijzondere geschiedenis van ijzerbewerking in de Nockberge.',
    h1: 'Turracher Höhe',
    kicker: 'Drie bergmeren op de grens van twee Oostenrijkse deelstaten',
    lead: 'Hoog in de Nockberge, waar Karinthië en Stiermarken elkaar raken, liggen drie bergmeren tussen oude alpendenbossen en een landschap dat elk seizoen een ander gezicht toont.',
    support: 'Ontdek op de Europe Explorer-kaart de bergpas, de drie meren en het omliggende landschap van de Nockberge.',
    cta: 'Ontdek de Turracher Höhe op de kaart',
    storyTitle: 'Drie meren, alpendennen en de geschiedenis van ijzer',
    story: 'De Turracher Höhe ligt in de Gurktaler Alpen, op een bergpas aan de grens tussen Karinthië en Stiermarken. Drie bergmeren – Turracher See, Schwarzsee en Grünsee – bepalen samen met alpendenbossen het landschap. De grillige stammen van deze bomen zijn kenmerkend voor de Nockberge. De Drie-Merenroute verbindt oevers, alpenweiden en bos. In de winter geven het hooggelegen skigebied, langlaufloipes en winterwandelpaden het plateau een ander aanzien. Toch is de Turracher Höhe meer dan een vakantieoord. In het nabijgelegen Turrach herinnert het mijnmuseum Holz und Eisen aan circa 250 jaar mijnbouw en ijzerbewerking. In 1863 werd hier voor het eerst op het Europese continent staal volgens het Bessemerproces geproduceerd. Zo komen natuur en industrieel erfgoed samen in het berglandschap.',
    factLabel: 'Wist je dat?',
    fact: 'In 1863 werd in Turrach voor het eerst op het Europese continent staal volgens het Bessemerproces geproduceerd.',
    imageAlt: 'Uitzicht van boven op de Turracher See en Schwarzsee in het berglandschap van de Nockberge.',
    back: 'Terug naar Europe Explorer'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">Turracher Höhe</span></nav>'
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
      '@type': 'Place',
      name: 'Turracher Höhe',
      alternateName: ['Turracherhöhe', 'Turracher Höhe Pass', 'Turracher Pass', 'Turracher See'],
      containedInPlace: { '@type': 'Country', name: COUNTRY[lang] },
      geo: { '@type': 'GeoCoordinates', latitude: 46.915861, longitude: 13.880556 },
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      sameAs: [
        'https://www.turracherhoehe.at/',
        'https://www.visitcarinthia.at/destinations/places/turracher-hoehe/',
        'https://www.bmluk.gv.at/im-fokus/bildung/lehrpfade/kaernten/dreiseenrundweg-turracher-hoehe.html',
        'https://www.steirischemuseen.at/m/Museum/223/class=%22link%22',
        'https://commons.wikimedia.org/wiki/Turracher_H%C3%B6he'
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: 'Turracher Höhe', item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '"><meta property="og:image:type" content="image/jpeg">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style></head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.h1) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="776" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
