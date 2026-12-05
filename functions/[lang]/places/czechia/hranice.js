import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/hranice'
const CENTER = { lat: '49.5486', lon: '17.7343', zoom: '16' }
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Hranice%2C_kostel_St%C4%9Bt%C3%AD_sv._Jana_K%C5%99titele_crop.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Hranice,_kostel_Stětí_sv._Jana_Křtitele_crop.jpg',
  author: 'Palickap',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia',
  fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  cs: 'Střední Morava',
  de: 'Mittelmähren',
  en: 'Central Moravia',
  es: 'Moravia Central',
  fr: 'Moravie centrale',
  it: 'Moravia centrale',
  nl: 'Centraal-Moravië'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Hranice – historické město v Moravské bráně | Europe Explorer',
    description: 'Poznejte Hranice na Moravě: renesanční zámek se skleněným nádvořím, barokní kostel, synagogu i příběh Moravské brány a Hranické propasti.',
    kicker: 'Historické město na cestě Moravskou branou',
    lead: 'Hranice spojují půvabné historické centrum s příběhem dávné obchodní křižovatky. Renesanční zámek, barokní kostel a maursky laděná synagoga připomínají vrstvy dějin na severovýchodní Moravě.',
    support: 'Historické centrum Hranic i zajímavá místa Moravské brány prozkoumáte na mapě Europe Exploreru.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Město mezi Moravou a Odrou',
    story: 'Hranice leží v Moravské bráně, přirozeném koridoru mezi povodím Moravy a Odry, kterým už od pravěku vedly důležité cesty. Nejstarší zmínka se objevuje v listinném falzu datovaném rokem 1169; městská práva se začala utvářet roku 1276 a jejich povýšení bylo dokončeno roku 1292. Za Pernštejnů se město proměnilo v opevněné hospodářské centrum. Historické jádro připomíná renesanční zámek s neobvyklým skleněným zastřešením nádvoří, stará radnice i barokní kostel Stětí svatého Jana Křtitele na Masarykově náměstí. Výraznou stopu zde zanechala také židovská obec: synagoga z roku 1863 spojuje maurské a byzantské prvky. Krajinu za městem proslavila Hranická propast s potvrzenou hloubkou 519,5 metru; její zatopené pokračování stále čeká na úplné prozkoumání.',
    factLabel: 'Věděli jste?',
    fact: 'Potvrzená hloubka Hranické propasti dosahuje 519,5 metru. Podvodní průzkum se dostal do hloubky 450 metrů, aniž dosáhl dna.',
    imageAlt: 'Barokní kostel Stětí svatého Jana Křtitele na Masarykově náměstí v Hranicích',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Hranice – historische Stadt an der Mährischen Pforte | Europe Explorer',
    description: 'Entdecken Sie Hranice, historisch Mährisch Weißkirchen, mit Renaissanceschloss, verglastem Innenhof, Synagoge und dem nahen Hranice-Abgrund.',
    kicker: 'Eine historische Stadt an der Mährischen Pforte',
    lead: 'Hranice verbindet eine reizvolle Altstadt mit der Geschichte eines alten Verkehrswegs. Renaissanceschloss, Barockkirche und Synagoge erzählen von den wechselvollen Jahrhunderten Nordostmährens.',
    support: 'Entdecken Sie die Altstadt von Hranice und besondere Orte an der Mährischen Pforte auf der Europe-Explorer-Karte.',
    cta: 'Auf der Karte entdecken',
    storyTitle: 'Eine Stadt zwischen March und Oder',
    story: 'Hranice, historisch Mährisch Weißkirchen, liegt in der Mährischen Pforte zwischen March und Oder, einem wichtigen Korridor seit vorgeschichtlicher Zeit. Die älteste Erwähnung steht in einer Urkundenfälschung von 1169; Stadtrechte wurden 1276 teilweise verliehen und 1292 vollendet. Unter den Pernsteinern wurde der Ort zu einem befestigten Wirtschaftsstandort. Das historische Zentrum prägen das Renaissanceschloss mit verglastem Innenhof, das Alte Rathaus und die barocke Kirche der Enthauptung Johannes des Täufers am Masaryk-Platz. Die jüdische Gemeinde hinterließ ebenfalls ein bedeutendes Erbe: Die Synagoge von 1863 verbindet maurische und byzantinische Formen. Nahe der Stadt liegt der Hranice-Abgrund. Seine bestätigte Tiefe beträgt 519,5 Meter; der Grund ist noch unerforscht.',
    factLabel: 'Schon gewusst?',
    fact: 'Der Hranice-Abgrund ist 519,5 Meter tief. Der Unterwasserbereich wurde bis 450 Meter Tiefe erforscht; der tiefste Punkt ist noch nicht erreicht.',
    imageAlt: 'Barocke Kirche der Enthauptung Johannes des Täufers am Masaryk-Platz in Hranice',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Hranice – a historic town in the Moravian Gate | Europe Explorer',
    description: 'Explore Hranice in Moravia: its Renaissance château, glass-roofed courtyard, Baroque church, 19th-century synagogue and the nearby Hranice Abyss.',
    kicker: 'A historic town on an ancient route through Moravia',
    lead: 'Hranice pairs a characterful historic centre with the story of a long-standing crossroads. Its Renaissance château, Baroque church and distinctive synagogue reveal layers of history in north-eastern Moravia.',
    support: 'Explore the historic centre of Hranice and places across the Moravian Gate on the Europe Explorer map.',
    cta: 'Explore on the map',
    storyTitle: 'A town between the Morava and Oder',
    story: 'Hranice, historically known as Mährisch Weißkirchen, stands in the Moravian Gate, a natural corridor between the Morava and Oder river basins used since prehistoric times. Its earliest mention appears in a forged charter dated 1169; town privileges were partly granted in 1276 and completed in 1292. Under the Pernštejn family, Hranice became a fortified economic centre. The historic core brings together a Renaissance château with a glass-roofed courtyard, the Old Town Hall and the Baroque Church of the Beheading of Saint John the Baptist on Masaryk Square. The Jewish community also left a landmark: the 1863 synagogue blends Moorish and Byzantine forms. Nearby lies the Hranice Abyss, with a confirmed depth of 519.5 metres; its flooded passages remain unexplored.',
    factLabel: 'Did you know?',
    fact: 'The Hranice Abyss has a confirmed depth of 519.5 metres. Underwater exploration has reached 450 metres below the surface without reaching the bottom.',
    imageAlt: 'Baroque Church of the Beheading of Saint John the Baptist on Masaryk Square in Hranice',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Hranice – ciudad histórica en la Puerta de Moravia | Europe Explorer',
    description: 'Descubre Hranice, en Moravia: su palacio renacentista, el patio acristalado, la iglesia barroca, la sinagoga y el cercano Abismo de Hranice.',
    kicker: 'Una ciudad histórica en una antigua ruta de Moravia',
    lead: 'Hranice combina un centro histórico lleno de carácter con la memoria de una antigua encrucijada. Su palacio renacentista, la iglesia barroca y la singular sinagoga cuentan la historia de Moravia nororiental.',
    support: 'Explora el centro histórico de Hranice y los lugares de la Puerta de Moravia en el mapa de Europe Explorer.',
    cta: 'Explorar en el mapa',
    storyTitle: 'Una ciudad entre el Morava y el Óder',
    story: 'Hranice, conocida históricamente como Mährisch Weißkirchen, se encuentra en la Puerta de Moravia, corredor natural entre las cuencas del Morava y el Óder utilizado desde la prehistoria. Su mención más antigua aparece en un documento falsificado de 1169; los derechos urbanos se concedieron parcialmente en 1276 y se completaron en 1292. Bajo los Pernštejn, la localidad se convirtió en un centro económico fortificado. El casco histórico reúne un palacio renacentista con patio acristalado, el antiguo ayuntamiento y la iglesia barroca de la Decapitación de San Juan Bautista en la plaza Masaryk. La sinagoga de 1863 combina formas moriscas y bizantinas. Cerca se encuentra el Abismo de Hranice, con 519,5 metros de profundidad confirmada y galerías inundadas aún sin explorar.',
    factLabel: '¿Sabías que…?',
    fact: 'El Abismo de Hranice alcanza una profundidad confirmada de 519,5 metros. La exploración submarina ha llegado hasta los 450 metros sin alcanzar el fondo.',
    imageAlt: 'Iglesia barroca de la Decapitación de San Juan Bautista en la plaza Masaryk de Hranice',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Hranice – ville historique de la Porte de Moravie | Europe Explorer',
    description: 'Découvrez Hranice en Moravie : château Renaissance, cour vitrée, église baroque, synagogue du XIXe siècle et gouffre de Hranice.',
    kicker: 'Une ville historique sur une ancienne voie de Moravie',
    lead: 'Hranice associe un centre historique plein de caractère à l’histoire d’un ancien carrefour. Château Renaissance, église baroque et synagogue singulière racontent les siècles de la Moravie du Nord-Est.',
    support: 'Explorez le centre historique de Hranice et les lieux de la Porte de Moravie sur la carte Europe Explorer.',
    cta: 'Explorer sur la carte',
    storyTitle: 'Une ville entre la Morava et l’Oder',
    story: 'Hranice, autrefois appelée Mährisch Weißkirchen, se trouve dans la Porte de Moravie, un couloir naturel entre les bassins de la Morava et de l’Oder, parcouru depuis la préhistoire. Sa plus ancienne mention figure dans un faux acte de 1169 ; les privilèges urbains furent accordés en partie en 1276, puis achevés en 1292. Sous les Pernštejn, la ville devint un centre économique fortifié. Son cœur historique réunit un château Renaissance doté d’une cour vitrée, l’ancien hôtel de ville et l’église baroque de la Décollation de saint Jean-Baptiste sur la place Masaryk. La communauté juive a laissé un autre monument : la synagogue de 1863 mêle les styles mauresque et byzantin. À proximité s’ouvre le gouffre de Hranice, profond de 519,5 mètres ; ses galeries noyées restent inexplorées.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Le gouffre de Hranice atteint une profondeur confirmée de 519,5 mètres. L’exploration sous-marine a atteint 450 mètres de profondeur sans parvenir au fond.',
    imageAlt: 'Église baroque de la Décollation de saint Jean-Baptiste sur la place Masaryk à Hranice',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Hranice – città storica nella Porta Morava | Europe Explorer',
    description: 'Scopri Hranice in Moravia: castello rinascimentale, cortile vetrato, chiesa barocca, sinagoga ottocentesca e il vicino Abisso di Hranice.',
    kicker: 'Una città storica lungo un’antica via della Moravia',
    lead: 'Hranice unisce un centro storico ricco di carattere alla memoria di un antico crocevia. Il castello rinascimentale, la chiesa barocca e la singolare sinagoga raccontano la storia della Moravia nord-orientale.',
    support: 'Esplora il centro storico di Hranice e i luoghi della Porta Morava sulla mappa di Europe Explorer.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Una città tra la Morava e l’Oder',
    story: 'Hranice, storicamente nota come Mährisch Weißkirchen, sorge nella Porta Morava, corridoio naturale tra i bacini della Morava e dell’Oder attraversato da vie importanti fin dalla preistoria. La prima menzione compare in un falso documento del 1169; i privilegi urbani furono concessi in parte nel 1276 e completati nel 1292. Sotto i Pernštejn la città divenne un centro economico fortificato. Il centro storico riunisce un castello rinascimentale con cortile vetrato, il Vecchio Municipio e la chiesa barocca della Decollazione di San Giovanni Battista in piazza Masaryk. La comunità ebraica ha lasciato un altro segno: la sinagoga del 1863 fonde elementi moreschi e bizantini. Poco distante si trova l’Abisso di Hranice, con una profondità confermata di 519,5 metri e ambienti sommersi inesplorati.',
    factLabel: 'Lo sapevi?',
    fact: 'L’Abisso di Hranice raggiunge una profondità confermata di 519,5 metri. L’esplorazione subacquea ha raggiunto 450 metri di profondità senza arrivare al fondo.',
    imageAlt: 'Chiesa barocca della Decollazione di San Giovanni Battista in piazza Masaryk a Hranice',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Hranice – historische stad in de Moravische Poort | Europe Explorer',
    description: 'Ontdek Hranice in Moravië: het renaissancekasteel met glazen binnenplaats, de barokkerk, de synagoge en de nabijgelegen Hranice-afgrond.',
    kicker: 'Een historische stad aan een oude route door Moravië',
    lead: 'Hranice combineert een sfeervol historisch centrum met het verhaal van een eeuwenoud kruispunt. Het renaissancekasteel, de barokkerk en de bijzondere synagoge vertellen over de geschiedenis van noordoostelijk Moravië.',
    support: 'Ontdek het historische centrum van Hranice en bijzondere plekken in de Moravische Poort op de Europe Explorer-kaart.',
    cta: 'Ontdek op de kaart',
    storyTitle: 'Een stad tussen de Morava en de Oder',
    story: 'Hranice, vroeger bekend als Mährisch Weißkirchen, ligt in de Moravische Poort, een natuurlijke doorgang tussen de stroomgebieden van de Morava en de Oder die sinds de prehistorie een doorgang vormde. De oudste vermelding staat in een vervalste oorkonde uit 1169; stadsrechten werden gedeeltelijk verleend in 1276 en in 1292 voltooid. Onder de familie Pernštejn groeide Hranice uit tot een versterkt economisch centrum. De historische kern omvat een renaissancekasteel met glazen binnenplaats, het Oude Stadhuis en de barokke kerk van de Onthoofding van Johannes de Doper aan het Masarykplein. De synagoge uit 1863 combineert Moorse en Byzantijnse vormen. Vlakbij ligt de Hranice-afgrond, met een bevestigde diepte van 519,5 meter; de ondergelopen gangen zijn nog niet volledig verkend.',
    factLabel: 'Wist je dat?',
    fact: 'De Hranice-afgrond is 519,5 meter diep. Het onderwateronderzoek bereikte een diepte van 450 meter, maar de bodem is nog niet bereikt.',
    imageAlt: 'Barokke kerk van de Onthoofding van Johannes de Doper aan het Masarykplein in Hranice',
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

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<a href="/' + lang + '/places/czechia/central-moravia">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Hranice</span></nav>'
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
      name: 'Hranice',
      alternateName: ['Hranice na Moravě', 'Mährisch Weißkirchen', 'Weißkirchen in Mähren'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Přerov District, Olomouc Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.5486, longitude: 17.7343 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/czechia/central-moravia' },
        { '@type': 'ListItem', position: 3, name: 'Hranice', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-hranice')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">',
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
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Hranice</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="3111" height="2911" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
