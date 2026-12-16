import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/bad-zell'
const DESTINATION_ID = 'at-bad-zell'
const CENTER = { lat: '48.34998', lon: '14.66932', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Bad_Zell_1.jpg/1280px-Bad_Zell_1.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Bad_Zell_1.jpg',
  author: 'Fr.Maximilian',
  license: 'CC BY-SA 2.0 DE',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/de/deed.en',
  width: 1280,
  height: 960
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  cs: {
    locale: 'cs_AT', country: 'Rakousko', region: 'Horní Rakousko',
    title: 'Bad Zell – lázeňské městečko s gotickým srdcem Mühlviertelu | Europe Explorer',
    description: 'Poznejte Bad Zell v Horním Rakousku: pozdně gotický kostel sv. Jana Křtitele, historické tržiště a poutní pramen Hedwigsbründl.',
    kicker: 'Tržní městečko, kde se historie potkává s lázeňskou tradicí',
    lead: 'Bad Zell si zachovalo klidný charakter starého trhu ve zvlněném Mühlviertelu. Nad náměstím se zvedá pozdně gotický kostel svatého Jana Křtitele a nedaleko obce připomíná pramen Hedwigsbründl dlouhou tradici poutí i zdejších lázní.',
    support: 'Na mapě Europe Exploreru prozkoumáte historické centrum, kostel i okolní krajinu přírodního parku Mühlviertel.',
    cta: 'Prozkoumat Bad Zell na mapě',
    storyTitle: 'Od středověkého trhu k lázeňskému místu',
    factLabel: 'Věděli jste?', fact: 'Jméno Bad Zell získal někdejší Markt Zell až v říjnu 1976, kdy se rozvíjelo místní lázeňství.',
    imageAlt: 'Pozdně gotický farní kostel svatého Jana Křtitele nad střechami Bad Zell',
    back: 'Zpět na průvodce Horním Rakouskem',
    story: 'Bad Zell leží ve zvlněné krajině východního Mühlviertelu. Nad potokem Kettenbach se zvedá pozdně gotický kostel svatého Jana Křtitele; kostel je doložen kolem roku 1260 a Zell se stal samostatnou farností roku 1366. Jméno místa se v listinách objevuje už roku 1208 a obecní kronika spojuje jeho počátky s mnichy z Řezna. Na křižovatce pěti dálkových cest vyrostl trh s náměstím severně od kostela. Pramen Hedwigsbründl je po staletí spojen s poutní tradicí a příběhy o léčivé vodě. Průzkum zdrojů začal roku 1953 a dvě další vody byly roku 1971 uznány jako léčivé. V letech 1974–1976 vzniklo lázeňské zařízení; v říjnu 1976 získal někdejší Markt Zell jméno Bad Zell. Dnes obec spojuje historii trhu, lázeňskou tradici a lesy přírodního parku Mühlviertel.'
  },
  de: {
    locale: 'de_AT', country: 'Österreich', region: 'Oberösterreich',
    title: 'Bad Zell – Kurort mit spätgotischem Herzen im Mühlviertel | Europe Explorer',
    description: 'Entdecken Sie Bad Zell in Oberösterreich: die spätgotische Pfarrkirche, den historischen Marktplatz und die Wallfahrtsquelle Hedwigsbründl.',
    kicker: 'Ein alter Marktort mit lebendiger Kurtradition',
    lead: 'Bad Zell bewahrt den ruhigen Charakter eines historischen Marktortes im Hügelland des Mühlviertels. Über dem Platz erhebt sich die spätgotische Pfarrkirche, während das Hedwigsbründl vor den Toren des Ortes an eine lange Wallfahrts- und Kurtradition erinnert.',
    support: 'Entdecken Sie das historische Zentrum, die Pfarrkirche und die Landschaft des Naturparks Mühlviertel auf der Europe-Explorer-Karte.',
    cta: 'Bad Zell auf der Karte entdecken',
    storyTitle: 'Vom mittelalterlichen Markt zum Kurort',
    factLabel: 'Schon gewusst?', fact: 'Den Namen Bad Zell erhielt der frühere Markt Zell erst im Oktober 1976, als sich der Kurbetrieb entwickelte.',
    imageAlt: 'Spätgotische Pfarrkirche zum heiligen Johannes dem Täufer über den Dächern von Bad Zell',
    back: 'Zurück zum Reiseführer Oberösterreich',
    story: 'Bad Zell liegt im östlichen Mühlviertel. Über dem Kettenbach erhebt sich die spätgotische Pfarrkirche zum heiligen Johannes dem Täufer; sie ist um 1260 belegt, 1366 wurde Zell zur eigenen Pfarre. Der Ortsname erscheint 1208 in Urkunden; lokale Überlieferung nennt Mönche aus Regensburg als Gründer. Am Kreuzungspunkt von fünf Fernwegen entwickelte sich ein Markt mit einem Platz nördlich der Kirche. Das Hedwigsbründl ist seit Jahrhunderten ein Wallfahrtsort. Die Quellen wurden ab 1953 untersucht; zwei weitere wurden 1971 als Heilquellen anerkannt. Zwischen 1974 und 1976 entstand eine Kuranlage; im Oktober 1976 erhielt der Markt Zell den Namen Bad Zell. Heute treffen Marktgeschichte und Kurtradition auf die Wälder des Naturparks Mühlviertel.'
  },
  en: {
    locale: 'en_AT', country: 'Austria', region: 'Upper Austria',
    title: 'Bad Zell – a historic market town and spa in the Mühlviertel | Europe Explorer',
    description: 'Explore Bad Zell in Upper Austria, from its late-Gothic parish church and old market square to the pilgrimage spring of Hedwigsbründl.',
    kicker: 'A historic market town shaped by its healing springs',
    lead: 'Bad Zell retains the quiet character of an old market town in the rolling Mühlviertel. Its late-Gothic parish church rises above the square, while the nearby Hedwigsbründl spring recalls the pilgrimage tradition that helped shape the town’s spa identity.',
    support: 'Explore the historic centre, parish church and wooded Mühlviertel Nature Park on the Europe Explorer map.',
    cta: 'Explore Bad Zell on the map',
    storyTitle: 'From medieval market to spa town',
    factLabel: 'Did you know?', fact: 'The former market village of Zell took the name Bad Zell in October 1976, as its spa facilities developed.',
    imageAlt: 'Late-Gothic parish church of St John the Baptist rising above the rooftops of Bad Zell',
    back: 'Back to the Upper Austria guide',
    story: 'Bad Zell lies among the hills of the eastern Mühlviertel. Above the Kettenbach stands the late-Gothic parish church of St John the Baptist; it is documented around 1260, and Zell became a parish in 1366. The name appears in records in 1208, while local history traces the settlement to monks from Regensburg. At the meeting point of five routes, a market grew around a square north of the church. The Hedwigsbründl spring has long been linked to pilgrimage and stories of healing water. Its sources were investigated from 1953, and two further springs were recognised as medicinal in 1971. A spa complex followed between 1974 and 1976; in October 1976, the market village took the name Bad Zell. Today, market heritage and spa tradition meet the wooded Mühlviertel Nature Park.'
  },
  es: {
    locale: 'es_AT', country: 'Austria', region: 'Alta Austria',
    title: 'Bad Zell – villa histórica y balneario en el Mühlviertel | Europe Explorer',
    description: 'Descubre Bad Zell, en Alta Austria: la iglesia tardogótica de san Juan Bautista, la plaza del mercado y el manantial de Hedwigsbründl.',
    kicker: 'Un antiguo mercado marcado por sus manantiales medicinales',
    lead: 'Bad Zell conserva el ambiente tranquilo de una antigua villa de mercado entre las colinas del Mühlviertel. Sobre la plaza se alza su iglesia tardogótica, mientras que el manantial Hedwigsbründl recuerda la tradición de peregrinación y bienestar del lugar.',
    support: 'Explora el centro histórico, la iglesia y los bosques del Parque Natural del Mühlviertel en el mapa de Europe Explorer.',
    cta: 'Explorar Bad Zell en el mapa',
    storyTitle: 'De mercado medieval a localidad termal',
    factLabel: '¿Sabías que…?', fact: 'El antiguo mercado de Zell adoptó el nombre de Bad Zell en octubre de 1976, con el desarrollo del balneario.',
    imageAlt: 'Iglesia parroquial tardogótica de san Juan Bautista sobre los tejados de Bad Zell',
    back: 'Volver a la guía de Alta Austria',
    story: 'Bad Zell se encuentra entre las colinas del Mühlviertel oriental. Sobre el arroyo Kettenbach se alza la iglesia tardogótica de san Juan Bautista, documentada hacia 1260; Zell se convirtió en parroquia en 1366. El nombre aparece en documentos ya en 1208; la tradición local menciona monjes de Ratisbona. En el cruce de cinco rutas surgió un mercado con una plaza al norte de la iglesia. El manantial Hedwigsbründl se asocia desde hace siglos con peregrinaciones y aguas curativas. Su entorno empezó a estudiarse en 1953 y otras dos fuentes fueron reconocidas como medicinales en 1971. Entre 1974 y 1976 se construyó un centro termal; en octubre de 1976, Zell adoptó el nombre de Bad Zell. Hoy conviven la memoria comercial, la tradición termal y los bosques del Parque Natural del Mühlviertel.'
  },
  fr: {
    locale: 'fr_AT', country: 'Autriche', region: 'Haute-Autriche',
    title: 'Bad Zell – bourg historique et station thermale du Mühlviertel | Europe Explorer',
    description: 'Découvrez Bad Zell en Haute-Autriche : son église gothique tardive, sa place du marché et la source de pèlerinage Hedwigsbründl.',
    kicker: 'Un ancien marché façonné par ses sources reconnues pour leurs vertus thérapeutiques',
    lead: 'Bad Zell a conservé le calme d’un ancien bourg marchand dans les collines du Mühlviertel. Son église gothique tardive domine la place, tandis que la source Hedwigsbründl rappelle la tradition de pèlerinage à l’origine de son identité thermale.',
    support: 'Explorez le centre historique, l’église et les forêts du parc naturel du Mühlviertel sur la carte Europe Explorer.',
    cta: 'Explorer Bad Zell sur la carte',
    storyTitle: 'Du marché médiéval à la station thermale',
    factLabel: 'Le saviez-vous ?', fact: 'L’ancien marché de Zell prit le nom de Bad Zell en octobre 1976, avec le développement de la station thermale.',
    imageAlt: 'Église paroissiale gothique tardive Saint-Jean-Baptiste dominant les toits de Bad Zell',
    back: 'Retour au guide de Haute-Autriche',
    story: 'Bad Zell se niche dans les collines du Mühlviertel oriental. Au-dessus du Kettenbach se dresse l’église gothique tardive dédiée à saint Jean-Baptiste, attestée vers 1260 ; Zell devint paroisse en 1366. Le nom apparaît dans les archives dès 1208 ; la tradition locale évoque des moines de Ratisbonne. Au croisement de cinq routes, un marché se développa autour d’une place au nord de l’église. Hedwigsbründl est liée aux pèlerinages et aux récits d’eaux bienfaisantes. Son environnement fut étudié à partir de 1953 ; deux autres sources furent reconnues comme eaux médicinales en 1971. Un établissement de cure fut construit entre 1974 et 1976 ; en octobre 1976, l’ancien marché prit le nom de Bad Zell. Aujourd’hui, le bourg unit mémoire marchande, thermalisme et forêts du parc naturel du Mühlviertel.'
  },
  it: {
    locale: 'it_AT', country: 'Austria', region: 'Alta Austria',
    title: 'Bad Zell – borgo storico e località termale nel Mühlviertel | Europe Explorer',
    description: 'Scopri Bad Zell nell’Alta Austria: la chiesa tardogotica di San Giovanni Battista, la piazza del mercato e la sorgente Hedwigsbründl.',
    kicker: 'Un antico mercato tra sorgenti e tradizione termale',
    lead: 'Bad Zell conserva il carattere tranquillo di un antico borgo di mercato tra le colline del Mühlviertel. La chiesa tardogotica domina la piazza, mentre la vicina sorgente Hedwigsbründl racconta la tradizione di pellegrinaggio da cui è nata la vocazione termale del paese.',
    support: 'Esplora il centro storico, la chiesa e i boschi del Parco naturale del Mühlviertel sulla mappa di Europe Explorer.',
    cta: 'Esplora Bad Zell sulla mappa',
    storyTitle: 'Da mercato medievale a località termale',
    factLabel: 'Lo sapevi?', fact: 'L’antico mercato di Zell assunse il nome di Bad Zell nell’ottobre 1976, con lo sviluppo delle terme.',
    imageAlt: 'Chiesa tardogotica di San Giovanni Battista sopra i tetti di Bad Zell',
    back: 'Torna alla guida dell’Alta Austria',
    story: 'Bad Zell si trova tra le colline del Mühlviertel orientale. Sopra il torrente Kettenbach sorge la chiesa tardogotica di san Giovanni Battista, documentata intorno al 1260; Zell divenne parrocchia nel 1366. Il nome compare negli atti già nel 1208 e la storia locale attribuisce le origini a monaci di Ratisbona. All’incrocio di cinque vie si sviluppò un mercato, con la piazza a nord della chiesa. La sorgente Hedwigsbründl è legata da secoli a pellegrinaggi e racconti sulle virtù dell’acqua. L’area fu studiata dal 1953 e nel 1971 altre due sorgenti furono riconosciute come terapeutiche. Tra il 1974 e il 1976 fu costruito un centro termale; nel 1976 l’antico mercato assunse il nome di Bad Zell. Oggi memoria mercantile e tradizione termale incontrano i boschi del Parco naturale del Mühlviertel.'
  },
  nl: {
    locale: 'nl_AT', country: 'Oostenrijk', region: 'Opper-Oostenrijk',
    title: 'Bad Zell – historische markt en kuuroord in het Mühlviertel | Europe Explorer',
    description: 'Ontdek Bad Zell in Opper-Oostenrijk: de laatgotische Johanneskerk, het historische marktplein en de bedevaartsbron Hedwigsbründl.',
    kicker: 'Een oude marktgemeente met een kuurtraditie',
    lead: 'Bad Zell heeft het rustige karakter van een historische marktgemeente in het heuvelachtige Mühlviertel behouden. De laatgotische kerk torent boven het plein uit; de nabijgelegen bron Hedwigsbründl herinnert aan de bedevaartstraditie die de kuurgeschiedenis van het dorp vormde.',
    support: 'Verken het historische centrum, de kerk en de bossen van het Natuurpark Mühlviertel op de Europe Explorer-kaart.',
    cta: 'Ontdek Bad Zell op de kaart',
    storyTitle: 'Van middeleeuwse markt tot kuuroord',
    factLabel: 'Wist je dat?', fact: 'De vroegere markt Zell kreeg in oktober 1976 de naam Bad Zell, toen het kuuroord zich ontwikkelde.',
    imageAlt: 'Laatgotische parochiekerk van Johannes de Doper boven de daken van Bad Zell',
    back: 'Terug naar de gids van Opper-Oostenrijk',
    story: 'Bad Zell ligt tussen de heuvels van het oostelijke Mühlviertel. Boven de beek Kettenbach staat de laatgotische kerk van Johannes de Doper, vermeld rond 1260; Zell werd in 1366 een zelfstandige parochie. De plaatsnaam duikt al in 1208 op; de lokale overlevering noemt monniken uit Regensburg als stichters. Op het kruispunt van vijf routes groeide een markt rond het plein ten noorden van de kerk. De bron Hedwigsbründl is eeuwenlang een bedevaartsoord. Het brongebied werd vanaf 1953 onderzocht; twee andere bronnen werden in 1971 officieel als geneeskrachtig erkend. Tussen 1974 en 1976 verrees een kuuroord en in oktober 1976 kreeg de markt de naam Bad Zell. Vandaag komen marktgeschiedenis en kuurtraditie samen in de bossen van het Natuurpark Mühlviertel.'
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon,
    zoom: CENTER.zoom, lang
  }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) {
    return new Response('Not found', {
      status: 404,
      headers: { 'content-type': 'text/plain; charset=utf-8' }
    })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow">' +
    '<a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a>' +
    '<span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a>' +
    '<span aria-hidden="true">›</span><span aria-current="page">Bad Zell</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Bad Zell',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.34998, longitude: 14.66932 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Bad Zell', item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = '<!doctype html><html lang="' + lang + '"><head>' +
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">' +
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates +
    '<meta name="robots" content="index,follow,max-image-preview:large">' +
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '"><meta property="og:image:type" content="image/jpeg">' +
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">' +
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>' +
    '<style>' +
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);' +
    ':root{font-family:"DM Sans",sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}' +
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px "DM Mono",monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}' +
    '.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px "DM Mono",monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}' +
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}' +
    '</style></head><body><div class="shell">' +
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>' +
    '<main><section class="hero">' + breadcrumb + '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>Bad Zell</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>' +
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="960" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>' +
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>' +
    discovery + '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'

  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
