import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/brandys-nad-labem-stara-boleslav'
const NAME = 'Brandýs nad Labem-Stará Boleslav'
const CENTER = { lat: '50.191', lon: '14.668', zoom: '13' }
const DESTINATION = { lat: 50.18709, lon: 14.66326 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Brand%C3%BDs_nad_Labem%2C_z%C3%A1mek%2C_br%C3%A1na_u_%C5%99eky.jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:Brand%C3%BDs_nad_Labem,_z%C3%A1mek,_br%C3%A1na_u_%C5%99eky.jpg',
  author: 'Palickap',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-central-bohemia')
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: "Brandýs nad Labem-Stará Boleslav – dva historické světy na Labi | Europe Explorer",
    description: "Objevte Brandýs nad Labem-Stará Boleslav: renesanční zámek, baziliku sv. Václava, svatováclavskou tradici i příběh dvou měst spojených v roce 1960.",
    kicker: "Dvě historická města, jedno souměstí na Labi",
    lead: "Na jednom břehu renesanční zámek a královské příběhy, na druhém nejstarší české poutní místo spojené se svatým Václavem. Brandýs a Stará Boleslav spojuje Labe i společná současnost.",
    support: "Na mapě Europe Exploreru můžete objevovat obě historická centra, památky na obou březích Labe i okolní Polabí.",
    cta: "Prozkoumat na mapě",
    storyTitle: "Dvě města, dvě dějinné role a jeden labský příběh",
    story: "Brandýs nad Labem a Stará Boleslav mají odlišné kořeny, přesto dnes tvoří jeden městský celek. Stará Boleslav vznikla kolem přemyslovského hradiště založeného na přelomu 9. a 10. století k ochraně důležitého labského brodu. Právě zde byl podle tradice roku 935 zavražděn kníže Václav; na místě někdejšího kostela sv. Kosmy a Damiána stojí bazilika sv. Václava, založená po roce 1039. Roku 1052 tu vznikla nejstarší česká kolegiátní kapitula. Mladší Brandýs se rozvíjel u obchodní cesty a přechodu přes řeku. Gotický hrad byl v 16. století přestavěn na renesanční zámek, oblíbené sídlo Habsburků i císaře Rudolfa II. Roku 1813 se tu sešli rakouský císař, pruský král a ruský car při přípravách proti Napoleonovi. Obě města se spojila až roku 1960 a zachovala si svá historická jména.",
    factLabel: "Věděli jste?",
    fact: "V roce 1960 se dvě samostatná města spojila, ale návrhy na nový název neprošly. Výsledkem je nejdelší oficiální název města v Česku.",
    imageAlt: "Renesanční zámek Brandýs nad Labem s branou nad řekou Labe",
    back: "Zpět na Europe Explorer",
  },
  de: {
    locale: 'de_DE',
    title: "Brandýs nad Labem-Stará Boleslav – zwei historische Städte an der Elbe | Europe Explorer",
    description: "Entdecken Sie Brandýs nad Labem-Stará Boleslav mit Renaissance-Schloss, Wenzelsbasilika, Wallfahrtstradition und der Geschichte zweier 1960 vereinter Städte.",
    kicker: "Zwei historische Städte, eine Doppelstadt an der Elbe",
    lead: "Am einen Ufer steht ein Renaissance-Schloss mit königlicher Geschichte, am anderen liegt einer der ältesten Wallfahrtsorte Tschechiens, verbunden mit dem heiligen Wenzel. Die Elbe verbindet beide Stadtteile.",
    support: "Auf der Europe-Explorer-Karte entdecken Sie beide historischen Zentren, Sehenswürdigkeiten an beiden Elbufern und die Landschaft des Elbtals.",
    cta: "Auf der Karte entdecken",
    storyTitle: "Zwei Städte, zwei historische Rollen und eine gemeinsame Elbgeschichte",
    story: "Brandýs nad Labem und Stará Boleslav haben unterschiedliche Ursprünge, bilden heute aber eine Stadt. Stará Boleslav entstand aus einer Burgstätte um 900, die eine wichtige Elbfurt schützte. Der Überlieferung nach wurde hier 935 Fürst Wenzel ermordet. Die nach 1039 gegründete Wenzelsbasilika steht am Ort der früheren Kirche St. Kosmas und Damian; 1052 entstand das älteste Kollegiatkapitel Böhmens. Brandýs wuchs an einer Handelsstraße und am Flussübergang. Seine gotische Burg wurde im 16. Jahrhundert zum Renaissance-Schloss umgebaut und diente den Habsburgern, besonders Rudolf II., als Residenz. 1813 trafen sich hier der österreichische Kaiser, der preußische König und der russische Zar gegen Napoleon. Erst 1960 wurden beide Städte vereint, ihre Namen blieben erhalten.",
    factLabel: "Schon gewusst?",
    fact: "1960 wurden zwei eigenständige Städte vereinigt. Da man sich auf keinen neuen Namen einigte, blieb die ungewöhnlich lange historische Doppelbezeichnung bestehen.",
    imageAlt: "Renaissanceschloss Brandýs nad Labem mit Toranlage über der Elbe",
    back: "Zurück zu Europe Explorer",
  },
  en: {
    locale: 'en_US',
    title: "Brandýs nad Labem-Stará Boleslav – two historic towns on the Elbe | Europe Explorer",
    description: "Explore Brandýs nad Labem-Stará Boleslav, from its Renaissance château and St Wenceslas Basilica to the pilgrimage tradition and the story of two towns united in 1960.",
    kicker: "Two historic towns, one riverside community",
    lead: "One bank holds a Renaissance château and royal stories; the other preserves one of the Czech lands’ oldest pilgrimage sites, linked with Saint Wenceslas. The Elbe connects their histories.",
    support: "Explore both historic centres, landmarks on either bank of the Elbe and the surrounding river landscape on the Europe Explorer map.",
    cta: "Explore on the map",
    storyTitle: "Two towns, two histories and one story shaped by the Elbe",
    story: "Brandýs nad Labem and Stará Boleslav have different origins but now form one town. Stará Boleslav grew around a Přemyslid stronghold founded around 900 to guard an Elbe crossing. Tradition says Prince Wenceslas was murdered here in 935. The Basilica of St Wenceslas, founded after 1039, stands where the earlier Church of Saints Cosmas and Damian once stood; in 1052, Bohemia’s oldest collegiate chapter was established here. Brandýs developed later beside a trade route and river crossing. Its Gothic castle became a Renaissance château in the sixteenth century and a favoured Habsburg residence, especially for Emperor Rudolf II. In 1813, the Austrian emperor, Prussian king and Russian tsar met there to plan against Napoleon. The two towns united in 1960, keeping their historic names.",
    factLabel: "Did you know?",
    fact: "When the two towns merged in 1960, proposals for a new name were rejected. Their combined historic names created the Czech Republic’s longest town name.",
    imageAlt: "Renaissance château of Brandýs nad Labem with its riverside gate above the Elbe",
    back: "Back to Europe Explorer",
  },
  es: {
    locale: 'es_ES',
    title: "Brandýs nad Labem-Stará Boleslav – dos ciudades históricas junto al Elba | Europe Explorer",
    description: "Descubre Brandýs nad Labem-Stará Boleslav: su castillo renacentista, la basílica de San Wenceslao, la tradición de peregrinación y la unión de dos ciudades en 1960.",
    kicker: "Dos ciudades históricas unidas junto al Elba",
    lead: "En una orilla se alza un castillo renacentista ligado a la historia real; en la otra se encuentra uno de los lugares de peregrinación más antiguos de Chequia, vinculado a san Wenceslao.",
    support: "Explora en el mapa de Europe Explorer los dos centros históricos, los monumentos de ambas orillas del Elba y el paisaje del valle.",
    cta: "Explorar en el mapa",
    storyTitle: "Dos ciudades, dos historias y un destino unido por el Elba",
    story: "Brandýs nad Labem y Stará Boleslav tienen orígenes distintos, pero hoy forman una sola ciudad. Stará Boleslav surgió alrededor de una fortaleza premíslida fundada hacia 900 para proteger un vado del Elba. Según la tradición, allí fue asesinado el príncipe Wenceslao en 935. La basílica de San Wenceslao, fundada después de 1039, ocupa el lugar de la antigua iglesia de san Cosme y san Damián; en 1052 nació aquí el capítulo colegial más antiguo de Bohemia. Brandýs creció junto a una ruta comercial. Su castillo gótico se convirtió en palacio renacentista en el siglo XVI y fue residencia de los Habsburgo, incluido Rodolfo II. En 1813 se reunieron allí los monarcas de Austria, Prusia y Rusia para preparar la campaña contra Napoleón. Ambas ciudades se unieron en 1960 y conservaron sus nombres.",
    factLabel: "¿Sabías que…?",
    fact: "En 1960 se unieron dos ciudades independientes. Como no prosperó ningún nombre nuevo, conservaron sus denominaciones históricas y formaron el nombre municipal más largo de Chequia.",
    imageAlt: "Castillo renacentista de Brandýs nad Labem con su puerta junto al río Elba",
    back: "Volver a Europe Explorer",
  },
  fr: {
    locale: 'fr_FR',
    title: "Brandýs nad Labem-Stará Boleslav – deux villes historiques sur l’Elbe | Europe Explorer",
    description: "Découvrez Brandýs nad Labem-Stará Boleslav : son château Renaissance, la basilique Saint-Venceslas, la tradition de pèlerinage et l’union de deux villes en 1960.",
    kicker: "Deux villes historiques réunies au bord de l’Elbe",
    lead: "Sur une rive se dresse un château Renaissance lié à l’histoire royale ; sur l’autre se trouve l’un des plus anciens lieux de pèlerinage de Tchéquie, associé à saint Venceslas.",
    support: "Explorez sur la carte Europe Explorer les deux centres historiques, les monuments des deux rives de l’Elbe et le paysage fluvial environnant.",
    cta: "Explorer sur la carte",
    storyTitle: "Deux villes, deux histoires et un destin façonné par l’Elbe",
    story: "Brandýs nad Labem et Stará Boleslav ont des origines différentes, mais forment aujourd’hui une seule ville. Stará Boleslav s’est développée autour d’un oppidum fondé vers 900 pour protéger un gué sur l’Elbe. Selon la tradition, le prince Venceslas y fut assassiné en 935. La basilique Saint-Venceslas, fondée après 1039, occupe l’emplacement de l’ancienne église Saints-Côme-et-Damien ; le plus ancien chapitre collégial de Bohême y fut établi en 1052. Brandýs grandit près d’une route commerciale. Son château gothique fut transformé en résidence Renaissance au XVIe siècle et accueillit les Habsbourg, notamment Rodolphe II. En 1813, les souverains d’Autriche, de Prusse et de Russie s’y rencontrèrent contre Napoléon. Les deux villes furent réunies en 1960 et gardèrent leurs noms historiques.",
    factLabel: "Le saviez-vous ?",
    fact: "En 1960, les deux villes furent réunies. Faute d’accord sur un nouveau nom, elles conservèrent leurs noms historiques, formant ainsi le plus long nom de ville de Tchéquie.",
    imageAlt: "Château Renaissance de Brandýs nad Labem et sa porte au-dessus de l’Elbe",
    back: "Retour à Europe Explorer",
  },
  it: {
    locale: 'it_IT',
    title: "Brandýs nad Labem-Stará Boleslav – due città storiche sull’Elba | Europe Explorer",
    description: "Scopri Brandýs nad Labem-Stará Boleslav: il castello rinascimentale, la basilica di San Venceslao, la tradizione di pellegrinaggio e l’unione delle due città nel 1960.",
    kicker: "Due città storiche riunite lungo l’Elba",
    lead: "Su una riva sorge un castello rinascimentale legato alla storia reale; sull’altra si trova uno dei più antichi luoghi di pellegrinaggio della Cechia, legato a san Venceslao.",
    support: "Esplora sulla mappa di Europe Explorer i due centri storici, i monumenti sulle rive dell’Elba e il paesaggio fluviale circostante.",
    cta: "Esplora sulla mappa",
    storyTitle: "Due città, due storie e un destino legato all’Elba",
    story: "Brandýs nad Labem e Stará Boleslav hanno origini diverse, ma oggi formano un’unica città. Stará Boleslav nacque attorno a una roccaforte dei Přemyslidi fondata intorno al 900 per proteggere un guado sull’Elba. Secondo la tradizione, qui il principe Venceslao fu assassinato nel 935. La basilica di San Venceslao, fondata dopo il 1039, sorge sul luogo dell’antica chiesa dei santi Cosma e Damiano; nel 1052 vi nacque il più antico capitolo collegiale della Boemia. Brandýs si sviluppò lungo una via commerciale. Il castello gotico divenne residenza rinascimentale nel XVI secolo e accolse gli Asburgo, tra cui Rodolfo II. Nel 1813 vi si incontrarono i sovrani di Austria, Prussia e Russia per preparare la campagna contro Napoleone. Le due città furono unite nel 1960, mantenendo i nomi storici.",
    factLabel: "Lo sapevi?",
    fact: "Nel 1960 due città autonome furono unite. Non essendo stato approvato un nuovo nome, conservarono le denominazioni storiche, formando il nome cittadino più lungo della Cechia.",
    imageAlt: "Castello rinascimentale di Brandýs nad Labem con la porta sul fiume Elba",
    back: "Torna a Europe Explorer",
  },
  nl: {
    locale: 'nl_NL',
    title: "Brandýs nad Labem-Stará Boleslav – twee historische steden aan de Elbe | Europe Explorer",
    description: "Ontdek Brandýs nad Labem-Stará Boleslav: het renaissancekasteel, de Sint-Wenceslasbasiliek, de pelgrimstraditie en de vereniging van twee steden in 1960.",
    kicker: "Twee historische steden verbonden aan de Elbe",
    lead: "Op de ene oever staat een renaissancekasteel met koninklijke geschiedenis; op de andere ligt een van de oudste Tsjechische bedevaartplaatsen, verbonden met Sint-Wenceslas.",
    support: "Ontdek op de kaart van Europe Explorer beide historische centra, monumenten aan weerszijden van de Elbe en het omringende rivierlandschap.",
    cta: "Ontdek op de kaart",
    storyTitle: "Twee steden, twee geschiedenissen en één verhaal aan de Elbe",
    story: "Brandýs nad Labem en Stará Boleslav hebben verschillende oorsprongen, maar vormen nu één stad. Stará Boleslav ontstond rond een Přemyslidenburcht die omstreeks 900 werd gebouwd om een Elbe-oversteek te bewaken. Volgens de overlevering werd prins Wenceslas hier in 935 vermoord. De Sint-Wenceslasbasiliek, gesticht na 1039, staat op de plek van de vroegere kerk van Cosmas en Damianus; in 1052 werd hier het oudste kapittel van Bohemen opgericht. Brandýs ontwikkelde zich bij een handelsroute. Het gotische kasteel werd in de zestiende eeuw verbouwd tot renaissancekasteel en was geliefd bij de Habsburgers, vooral keizer Rudolf II. In 1813 kwamen drie vorsten er bijeen om plannen tegen Napoleon te bespreken. Pas in 1960 werden de steden samengevoegd; hun historische namen bleven behouden.",
    factLabel: "Wist je dat?",
    fact: "In 1960 werden twee zelfstandige steden samengevoegd. Omdat er geen overeenstemming kwam over een nieuwe naam, bleven de historische namen samen bestaan.",
    imageAlt: "Renaissanceslot van Brandýs nad Labem met de poort boven de rivier de Elbe",
    back: "Terug naar Europe Explorer",
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = region?.route ? SITE + '/' + lang + region.route : SITE + '/' + lang + '/places/czechia'
  const regionName = region?.localized_names?.[lang] || 'Central Bohemia'
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
    { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Neradice', 'Neratowitz'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-brandys-nad-labem-stara-boleslav')
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="720">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}',
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>', '</head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER / DISCOVER</span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + (region?.route || '/places/czechia/central-bohemia') + '">' + escapeHtml(regionName) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + NAME + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>' + NAME + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="960" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml, '</main>', '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
