import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/friesach'
const DESTINATION_ID = 'at-friesach'
const CENTER = { lat: '46.952139', lon: '14.405444', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Granary_and_city_moat%2C_Friesach.jpg/1280px-Granary_and-city-moat%2C_Friesach.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Granary_and_city_moat,_Friesach.jpg',
  author: 'Herzi Pinki',
  license: 'CC BY-SA 3.0 AT',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/at/deed.en',
  width: 1280,
  height: 857
}
const COUNTRY = {
  cs: 'Rakousko', de: 'Österreich', en: 'Austria',
  es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk'
}
const REGION = regionRegistry.regions.find(region => region.id === 'at-kaernten')
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
  cs: {
    locale: 'cs_AT', h1: 'Friesach',
    title: 'Friesach – středověké město s hradbami a vodním příkopem | Europe Explorer',
    description: 'Objevte Friesach v Korutanech: nejstarší město země s dochovanými hradbami, vodním příkopem a hrady nad historickým centrem.',
    kicker: 'Korutanské město, kde středověk zůstal součástí ulic',
    lead: 'Friesach patří k nejstarším městům Korutan. Kamenné hradby, obranné věže a vodní příkop obklopují historické jádro, nad nímž se zvedají hradní návrší Petersberg a Geiersberg.',
    support: 'Prozkoumejte historické centrum, opevnění i další místa Korutan na mapě Europe Exploreru.',
    cta: 'Objevit Friesach na mapě',
    storyTitle: 'Město obehnané vodou a kamennými hradbami',
    story: "Friesach vyrostl z dvojitého tržiště, které kolem roku 1180 vzniklo na území salcburského a gurkského panství. Poloha na obchodních cestách a blízká těžba stříbra přinesly městu bohatství; razil se zde také známý Friesacher Pfennig. V první polovině 13. století vzniklo opevnění, jehož hradby, věže, brány a vodní příkop dodnes určují podobu historického jádra. Nad střechami se zvedají hrady na Petersbergu a Geiersbergu, zatímco Virgilienberg připomíná moc salcburských arcibiskupů. Náměstí a uličky si zachovaly středověký půdorys, který doplňují kostely, kláštery a staré měšťanské domy. Projekt Burgbau Friesach dnes ukazuje, jak se hrad staví tradičními materiály a postupy bez moderních strojů. Friesach tak není pouhou kulisou minulosti: středověké dědictví zůstává součástí živého města.",
    factLabel: 'Věděli jste?',
    fact: 'Friesach je známý také středověkou mincí Friesacher Pfennig, která se zde razila díky bohatství z obchodu a těžby stříbra.',
    imageAlt: 'Středověké městské hradby a vodní příkop u historické sýpky ve Friesachu.'
  },
  de: {
    locale: 'de_AT', h1: 'Friesach',
    title: 'Friesach – mittelalterliche Stadt mit Mauern und Wassergraben | Europe Explorer',
    description: 'Entdecke Friesach in Kärnten: die älteste Stadt des Landes mit mittelalterlichen Mauern, wasserführendem Stadtgraben und Burganlagen.',
    kicker: 'Eine Kärntner Stadt, in der das Mittelalter im Stadtbild weiterlebt',
    lead: 'Friesach zählt zu den ältesten Städten Kärntens. Stadtmauern, Wehrtürme und ein wasserführender Graben umschließen den historischen Kern; darüber erheben sich die Burgberge Petersberg und Geiersberg.',
    support: 'Entdecke die Altstadt, ihre Befestigungen und weitere Orte Kärntens auf der Europe-Explorer-Karte.',
    cta: 'Friesach auf der Karte entdecken',
    storyTitle: 'Eine Stadt zwischen Wassergraben und Wehrmauern',
    story: "Friesach entstand aus einem Doppelmarkt, der um 1180 auf Besitzungen von Salzburg und Gurk gegründet wurde. Handelswege und Silberbergbau brachten Wohlstand; hier wurde der bekannte Friesacher Pfennig geprägt. In der ersten Hälfte des 13. Jahrhunderts entstand eine Befestigung, deren Mauern, Türme, Tore und wasserführender Stadtgraben das Zentrum bis heute prägen. Über den Dächern erheben sich die Burgen auf Petersberg und Geiersberg; der Virgilienberg erinnert an die Salzburger Erzbischöfe. Hauptplatz und Gassen bewahren den mittelalterlichen Grundriss, ergänzt durch Kirchen, Klöster und Bürgerhäuser. Burgbau Friesach zeigt, wie eine Höhenburg mit traditionellen Materialien und mittelalterlichen Techniken ohne moderne Maschinen entsteht. So bleibt das Erbe Teil einer lebendigen Stadt.",
    factLabel: 'Schon gewusst?',
    fact: 'Der Friesacher Pfennig war im Mittelalter eine weit verbreitete Silbermünze, die den Wohlstand der Stadt widerspiegelte.',
    imageAlt: 'Mittelalterliche Stadtmauer und wasserführender Stadtgraben neben dem historischen Speicher in Friesach.'
  },
  en: {
    locale: 'en_AT', h1: 'Friesach',
    title: 'Friesach – a medieval town of walls, castles and a living moat | Europe Explorer',
    description: 'Discover Friesach in Carinthia, Austria: medieval walls, a water-filled moat, hilltop castles and one of the region’s oldest town centres.',
    kicker: 'A Carinthian town where the Middle Ages remain part of the streetscape',
    lead: 'Friesach is one of Carinthia’s oldest towns. Stone walls, defensive towers and a water-filled moat frame its historic centre, overlooked by the castle hills of Petersberg and Geiersberg.',
    support: 'Explore the historic centre, its fortifications and other places in Carinthia on the Europe Explorer map.',
    cta: 'Explore Friesach on the map',
    storyTitle: 'A town framed by water and medieval walls',
    story: "Friesach grew from a double market founded around 1180 on lands belonging to Salzburg and Gurk. Trade and nearby silver mining brought prosperity, and the town became known for the Friesacher Pfennig, a medieval coin. In the first half of the thirteenth century, fortifications took shape. Their walls, towers, gates and water-filled moat still define the historic centre. Castle sites on Petersberg and Geiersberg rise above the rooftops; the Virgilienberg recalls Salzburg’s archbishops. The main square and lanes retain a medieval layout, framed by churches, monasteries and historic houses. The Burgbau Friesach project shows how a hilltop castle can be built with traditional materials and medieval techniques, without modern machinery. The medieval heritage remains part of a living town.",
    factLabel: 'Did you know?',
    fact: 'Friesach is associated with the medieval Friesacher Pfennig, a silver coin whose circulation reflected the town’s trading wealth.',
    imageAlt: 'Medieval town walls and water-filled moat beside the historic granary in Friesach.'
  },
  es: {
    locale: 'es_AT', h1: 'Friesach',
    title: 'Friesach – ciudad medieval de murallas y fosos de agua | Europe Explorer',
    description: 'Descubre Friesach, en Carintia: murallas medievales, un foso con agua, castillos sobre colinas y un centro histórico excepcional.',
    kicker: 'Una ciudad de Carintia donde la Edad Media sigue presente',
    lead: 'Friesach es una de las ciudades más antiguas de Carintia. Murallas de piedra, torres defensivas y un foso con agua rodean el casco histórico, dominado por las colinas fortificadas de Petersberg y Geiersberg.',
    support: 'Explora el centro histórico, sus fortificaciones y otros lugares de Carintia en el mapa de Europe Explorer.',
    cta: 'Explorar Friesach en el mapa',
    storyTitle: 'Una ciudad entre murallas y un foso lleno de agua',
    story: "Friesach nació de un mercado doble fundado hacia 1180 en territorios de Salzburgo y Gurk. Las rutas comerciales y la minería de plata trajeron prosperidad; la ciudad acuñó el Friesacher Pfennig, una moneda medieval. En la primera mitad del siglo XIII se levantó una fortificación. Sus murallas, torres, puertas y foso de agua siguen definiendo el centro histórico. Los castillos de Petersberg y Geiersberg dominan los tejados, mientras Virgilienberg recuerda a los arzobispos de Salzburgo. La plaza y las calles conservan el trazado medieval, entre iglesias, monasterios y casas antiguas. El proyecto Burgbau Friesach muestra cómo construir un castillo con materiales y técnicas medievales, sin maquinaria moderna. Su herencia medieval sigue viva en la ciudad.",
    factLabel: '¿Sabías que…?',
    fact: 'Friesach dio nombre al Friesacher Pfennig, una moneda medieval de plata vinculada a la prosperidad comercial de la ciudad.',
    imageAlt: 'Muralla medieval y foso de agua junto al antiguo granero histórico de Friesach.'
  },
  fr: {
    locale: 'fr_AT', h1: 'Friesach',
    title: 'Friesach – ville médiévale aux remparts et douves en eau | Europe Explorer',
    description: 'Découvrez Friesach en Carinthie : remparts médiévaux, douves en eau, châteaux sur les hauteurs et centre historique préservé.',
    kicker: 'Une ville de Carinthie où le Moyen Âge reste visible à chaque détour',
    lead: 'Friesach compte parmi les plus anciennes villes de Carinthie. Remparts de pierre, tours défensives et douves en eau entourent son centre historique, dominé par les hauteurs fortifiées du Petersberg et du Geiersberg.',
    support: 'Explorez le centre historique, ses fortifications et les autres lieux de Carinthie sur la carte Europe Explorer.',
    cta: 'Explorer Friesach sur la carte',
    storyTitle: 'Une ville ceinte de remparts et de douves',
    story: "Friesach s’est développée à partir d’un double marché fondé vers 1180 sur des terres de Salzbourg et de Gurk. Les routes commerciales et les mines d’argent lui apportèrent la prospérité ; la ville est liée au Friesacher Pfennig, une monnaie médiévale. Une enceinte fut construite dans la première moitié du XIIIe siècle. Remparts, tours, portes et douves en eau marquent encore le centre historique. Les châteaux du Petersberg et du Geiersberg dominent les toits ; le Virgilienberg rappelle les archevêques de Salzbourg. La place et les rues ont conservé leur trame médiévale, avec églises, monastères et maisons anciennes. Le projet Burgbau Friesach montre comment bâtir un château avec des matériaux et techniques médiévaux, sans machines modernes. Cet héritage reste vivant dans la ville.",
    factLabel: 'Le saviez-vous ?',
    fact: 'Le Friesacher Pfennig, une monnaie d’argent médiévale, témoigne de la prospérité commerciale de Friesach.',
    imageAlt: 'Remparts médiévaux et douves en eau près de l’ancien grenier historique de Friesach.'
  },
  it: {
    locale: 'it_AT', h1: 'Friesach',
    title: 'Friesach – città medievale tra mura e fossato d’acqua | Europe Explorer',
    description: 'Scopri Friesach in Carinzia: mura medievali, un fossato d’acqua, castelli sulle alture e un centro storico ben conservato.',
    kicker: 'Una città carinziana in cui il Medioevo vive ancora nelle strade',
    lead: 'Friesach è una delle città più antiche della Carinzia. Mura in pietra, torri difensive e un fossato d’acqua circondano il centro storico, dominato dalle alture fortificate del Petersberg e del Geiersberg.',
    support: 'Esplora il centro storico, le fortificazioni e altri luoghi della Carinzia sulla mappa di Europe Explorer.',
    cta: 'Esplora Friesach sulla mappa',
    storyTitle: 'Una città tra mura medievali e acqua',
    story: "Friesach nacque da un doppio mercato fondato intorno al 1180 su territori di Salisburgo e Gurk. Le vie commerciali e le miniere d’argento portarono prosperità; qui si coniava il Friesacher Pfennig, moneta medievale. Nella prima metà del XIII secolo fu costruita una cinta fortificata. Mura, torri, porte e fossato d’acqua caratterizzano ancora il centro storico. I castelli sul Petersberg e sul Geiersberg dominano i tetti; il Virgilienberg ricorda gli arcivescovi di Salisburgo. La piazza e i vicoli conservano l’impianto medievale, tra chiese, monasteri e case antiche. Il progetto Burgbau Friesach mostra come costruire un castello con materiali e tecniche medievali, senza macchinari moderni. Questa eredità è ancora viva nella città.",
    factLabel: 'Lo sapevi?',
    fact: 'Il Friesacher Pfennig, una moneta medievale d’argento, testimonia la prosperità commerciale della città.',
    imageAlt: 'Mura medievali e fossato d’acqua accanto all’antico granaio di Friesach.'
  },
  nl: {
    locale: 'nl_AT', h1: 'Friesach',
    title: 'Friesach – middeleeuwse stad met muren en een watervoerende gracht | Europe Explorer',
    description: 'Ontdek Friesach in Karinthië: middeleeuwse stadsmuren, een watervoerende gracht, burchten op heuvels en een historische binnenstad.',
    kicker: 'Een stad in Karinthië waar de middeleeuwen zichtbaar zijn gebleven',
    lead: 'Friesach behoort tot de oudste steden van Karinthië. Stenen muren, verdedigingstorens en een watervoerende gracht omsluiten de historische kern, met de burchtheuvels Petersberg en Geiersberg erboven.',
    support: 'Ontdek het historische centrum, de vestingwerken en andere plekken in Karinthië op de Europe Explorer-kaart.',
    cta: 'Ontdek Friesach op de kaart',
    storyTitle: 'Een stad tussen water en middeleeuwse muren',
    story: "Friesach ontstond uit een dubbele markt die rond 1180 werd gesticht op gebieden van Salzburg en Gurk. Handelsroutes en zilvermijnen brachten welvaart; de stad werd bekend door de munt Friesacher Pfennig. In de eerste helft van de dertiende eeuw kreeg Friesach een omwalling. Muren, verdedigingstorens, poorten en een watervoerende gracht bepalen nog altijd het historische stadsbeeld. Burchten op de Petersberg en Geiersberg steken boven de daken uit; de Virgilienberg herinnert aan de aartsbisschoppen van Salzburg. Het marktplein en de straten bewaren een middeleeuwse plattegrond, met kerken, kloosters en oude huizen. Burgbau Friesach laat zien hoe een burcht met middeleeuwse technieken en zonder moderne machines wordt gebouwd. Het erfgoed leeft voort in de stad.",
    factLabel: 'Wist je dat?',
    fact: 'De middeleeuwse zilveren munt Friesacher Pfennig herinnert aan de handelsrijkdom van de stad.',
    imageAlt: 'Middeleeuwse stadsmuur en watervoerende gracht naast de historische graanschuur in Friesach.'
  }
}
function mapUrl(lang) {
  return '/?view=map&country=AT&lat=' + CENTER.lat + '&lon=' + CENTER.lon + '&zoom=' + CENTER.zoom + '&lang=' + lang
}
function breadcrumbHtml(lang) {
  const regionName = REGION?.localized_names?.[lang] || 'Kärnten'
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION.route + '">' + escapeHtml(regionName) + '</a><span aria-hidden="true">›</span><span aria-current="page">Friesach</span></nav>'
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
      name: 'Friesach',
      alternateName: ['Friesach in Kärnten', 'Breže'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Sankt Veit an der Glan, Carinthia, Austria' },
      address: { '@type': 'PostalAddress', addressLocality: 'Friesach', addressRegion: 'Carinthia', addressCountry: 'AT' },
      geo: { '@type': 'GeoCoordinates', latitude: 46.952139, longitude: 14.405444 },
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      sameAs: [
        'https://friesach.gv.at/ueber-die-gemeinde',
        'https://friesach.gv.at/buergerservice/tourismus',
        'https://www.kaernten.at/reiseziele/orte/friesach/',
        'https://www.bda.gv.at/dam/jcr:85eec72f-652e-422f-aca0-987113876d05/Friesach_Ensemble.pdf',
        PHOTO.filePage
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: REGION.localized_names[lang], item: SITE + '/' + lang + REGION.route },
        { '@type': 'ListItem', position: 3, name: 'Friesach', item: canonical }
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer') + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
