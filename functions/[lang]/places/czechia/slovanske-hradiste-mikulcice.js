import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'cz-slovanske-hradiste-mikulcice'
const SLUG = '/places/czechia/slovanske-hradiste-mikulcice'
const CENTER = { lat: '48.8044167', lon: '17.0856944', zoom: '16' }
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Mikul%C4%8Dice-Valy%2C_III._kostel_%281%29.jpg/1280px-Mikul%C4%8Dice-Valy%2C_III._kostel_%281%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Mikul%C4%8Dice-Valy%2C_III._kostel_%281%29.jpg',
  author: 'Palickap',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}

const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "name": "Slovanské hradiště Mikulčice",
    "title": "Slovanské hradiště Mikulčice – centrum Velké Moravy | Europe Explorer",
    "description": "Objevte mikulčické hradiště Valy, významné mocenské a duchovní centrum Velké Moravy s pozůstatky kostelů, knížecího paláce a raně středověkého opevnění.",
    "kicker": "Tam, kde mezi rameny Moravy pulzovalo srdce Velké Moravy",
    "lead": "V lužní krajině při řece Moravě se rozkládalo jedno z nejvýznamnějších center Velké Moravy. Mikulčické hradiště odkrývá svět knížecího sídla, kamenných kostelů, opevnění i dávných obchodních cest.",
    "support": "Projděte si archeologický areál a jeho okolí na mapě Europe Exploreru.",
    "cta": "Prozkoumat hradiště na mapě",
    "storyTitle": "Mocenské a duchovní srdce Velké Moravy",
    "factLabel": "Věděli jste?",
    "fact": "V Mikulčicích je doloženo 12 kostelů a více než 2 500 hrobů.",
    "imageAlt": "Kamenné základy velkomoravského kostela v archeologickém areálu Mikulčice-Valy",
    "back": "Zpět na Europe Explorer",
    "story": "V 9. století se mezi rameny řeky Moravy rozkládalo rozsáhlé hradiště, které patřilo k hlavním mocenským a duchovním centrům Velké Moravy. Říční ramena a mokřady vytvářely přirozenou ochranu, zatímco opevněná akropole s předhradím tvořila jádro sídelní aglomerace. Archeologové zde odkryli pozůstatky knížecího paláce, trojlodní baziliky a dalších kostelů; v okolí svatyní se rozprostírala pohřebiště s mimořádně bohatými hroby. Celé sídliště zabíralo přibližně padesát hektarů, samotné opevněné jádro asi deset. Nálezy šperků, zbraní, řemeslných výrobků i dřevěných člunů ukazují na vyspělou společnost a dálkové kontakty. Systematický výzkum začal roku 1954 a pokračuje dodnes. Dnešní archeopark propojuje terénní pozůstatky s muzeem, expozicemi a vyhlídkou."
  },
  "de": {
    "locale": "de_DE",
    "name": "Slawischer Burgwall Mikulčice",
    "title": "Slawischer Burgwall Mikulčice – Zentrum Großmährens | Europe Explorer",
    "description": "Entdecken Sie den Burgwall Mikulčice-Valy, ein bedeutendes Macht- und Kirchenzentrum Großmährens mit den Überresten von Kirchen, Fürstenpalast und frühmittelalterlichen Befestigungen.",
    "kicker": "Wo an den Armen der March das Herz Großmährens schlug",
    "lead": "In der Auenlandschaft an der March lag eines der bedeutendsten Zentren Großmährens. Der Burgwall von Mikulčice erschließt die Welt eines Fürstensitzes mit steinernen Kirchen, Befestigungen und alten Handelswegen.",
    "support": "Erkunden Sie das archäologische Areal und seine Umgebung auf der Karte von Europe Explorer.",
    "cta": "Den Burgwall auf der Karte entdecken",
    "storyTitle": "Macht- und Glaubenszentrum Großmährens",
    "factLabel": "Schon gewusst?",
    "fact": "In Mikulčice sind zwölf Kirchen und mehr als 2.500 Gräber nachgewiesen.",
    "imageAlt": "Steinerne Fundamente einer großmährischen Kirche im archäologischen Areal Mikulčice-Valy",
    "back": "Zurück zu Europe Explorer",
    "story": "Im 9. Jahrhundert erstreckte sich zwischen den Armen der March eine weitläufige befestigte Siedlung, die zu den wichtigsten politischen und kirchlichen Zentren Großmährens gehörte. Flussarme und Feuchtgebiete boten natürlichen Schutz; die befestigte Akropolis mit ihrer Vorburg bildete den Kern der Siedlungsagglomeration. Archäologen legten die Reste eines Fürstenpalastes, einer dreischiffigen Basilika und weiterer Kirchen frei. Rund um die Sakralbauten lagen Friedhöfe mit außergewöhnlich reichen Gräbern. Die gesamte Siedlung umfasste etwa fünfzig Hektar, der befestigte Kern rund zehn. Schmuck, Waffen, kunsthandwerkliche Erzeugnisse und hölzerne Einbäume zeugen von einer differenzierten Gesellschaft und weitreichenden Kontakten. Die systematische archäologische Forschung begann 1954 und dauert bis heute an. Der heutige Archäopark verbindet die sichtbaren Spuren im Gelände mit Museum, Ausstellungen und Aussichtsturm."
  },
  "en": {
    "locale": "en_GB",
    "name": "Mikulčice Slavic Hillfort",
    "title": "Mikulčice Slavic Hillfort – a centre of Great Moravia | Europe Explorer",
    "description": "Explore Mikulčice-Valy, a major political and religious centre of Great Moravia, with the remains of churches, a princely palace and early medieval fortifications.",
    "kicker": "Where the heart of Great Moravia once beat beside the Morava",
    "lead": "Among the floodplain meadows of the Morava River stood one of the most important centres of Great Moravia. Mikulčice reveals a world of princely power, stone churches, fortifications and long-distance trade.",
    "support": "Explore the archaeological site and its surroundings on the Europe Explorer map.",
    "cta": "Explore the hillfort on the map",
    "storyTitle": "A political and spiritual heart of Great Moravia",
    "factLabel": "Did you know?",
    "fact": "Archaeologists have identified twelve churches and more than 2,500 graves at Mikulčice.",
    "imageAlt": "Stone foundations of a Great Moravian church at the Mikulčice-Valy archaeological site",
    "back": "Back to Europe Explorer",
    "story": "In the ninth century, a vast fortified settlement stretched between the branches of the Morava River. It became one of the principal political and religious centres of Great Moravia. River channels and wetlands offered natural protection, while a fortified acropolis and its outer settlement formed the heart of the community. Excavations have revealed a princely palace, a three-aisled basilica and the remains of other churches. Cemeteries around the sacred buildings contained richly furnished burials. The wider settlement covered about fifty hectares, with roughly ten hectares enclosed by fortifications. Jewellery, weapons, craftwork and wooden dugout boats point to a sophisticated society connected to distant regions. Systematic archaeological research began in 1954 and continues today. The modern archaeological park brings together the surviving traces in the landscape, a museum, exhibitions and an observation tower."
  },
  "es": {
    "locale": "es_ES",
    "name": "Yacimiento eslavo de Mikulčice",
    "title": "Yacimiento eslavo de Mikulčice – centro de la Gran Moravia | Europe Explorer",
    "description": "Descubre Mikulčice-Valy, uno de los grandes centros políticos y religiosos de la Gran Moravia, con restos de iglesias, un palacio principesco y fortificaciones altomedievales.",
    "kicker": "Donde latía el corazón de la Gran Moravia junto al río Morava",
    "lead": "En las llanuras aluviales del río Morava se encontraba uno de los centros más importantes de la Gran Moravia. Mikulčice permite acercarse al mundo de los príncipes, las iglesias de piedra, las fortificaciones y el comercio medieval.",
    "support": "Explora el yacimiento arqueológico y sus alrededores en el mapa de Europe Explorer.",
    "cta": "Explorar el yacimiento en el mapa",
    "storyTitle": "Centro político y espiritual de la Gran Moravia",
    "factLabel": "¿Sabías que…?",
    "fact": "En Mikulčice se han documentado doce iglesias y más de 2.500 tumbas.",
    "imageAlt": "Cimientos de piedra de una iglesia de la Gran Moravia en el yacimiento arqueológico de Mikulčice-Valy",
    "back": "Volver a Europe Explorer",
    "story": "En el siglo IX, entre los brazos del río Morava se extendía un gran asentamiento fortificado que fue uno de los principales centros políticos y religiosos de la Gran Moravia. Los cauces y los humedales ofrecían una defensa natural; la acrópolis fortificada y su arrabal formaban el núcleo del asentamiento. Las excavaciones han sacado a la luz los restos de un palacio principesco, una basílica de tres naves y otras iglesias. Alrededor de los edificios religiosos se extendían cementerios con enterramientos de gran riqueza. El conjunto ocupaba unas cincuenta hectáreas, de las cuales aproximadamente diez correspondían al núcleo amurallado. Joyas, armas, objetos artesanales y embarcaciones excavadas en un solo tronco revelan una sociedad desarrollada y conectada con regiones lejanas. La investigación arqueológica sistemática comenzó en 1954 y continúa hoy. El parque arqueológico reúne los vestigios del terreno, un museo, exposiciones y una torre panorámica."
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Site fortifié slave de Mikulčice",
    "title": "Site fortifié slave de Mikulčice – cœur de la Grande-Moravie | Europe Explorer",
    "description": "Découvrez Mikulčice-Valy, grand centre politique et religieux de la Grande-Moravie, avec les vestiges d’églises, d’un palais princier et de fortifications du haut Moyen Âge.",
    "kicker": "Là où battait le cœur de la Grande-Moravie, près de la Morava",
    "lead": "Dans les prairies alluviales de la Morava s’élevait l’un des principaux centres de la Grande-Moravie. Mikulčice dévoile l’univers d’un siège princier, de ses églises de pierre, de ses fortifications et de ses échanges lointains.",
    "support": "Explorez le site archéologique et ses environs sur la carte Europe Explorer.",
    "cta": "Explorer le site sur la carte",
    "storyTitle": "Un centre politique et spirituel de la Grande-Moravie",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les archéologues ont identifié douze églises et plus de 2 500 tombes à Mikulčice.",
    "imageAlt": "Fondations en pierre d’une église de la Grande-Moravie sur le site archéologique de Mikulčice-Valy",
    "back": "Retour à Europe Explorer",
    "story": "Au IXe siècle, un vaste établissement fortifié s’étendait entre les bras de la Morava. Il comptait parmi les principaux centres politiques et religieux de la Grande-Moravie. Les chenaux du fleuve et les zones humides formaient une défense naturelle ; l’acropole fortifiée et son avant-poste constituaient le cœur de l’agglomération. Les fouilles ont révélé les vestiges d’un palais princier, d’une basilique à trois nefs et d’autres églises. Des cimetières entouraient les édifices religieux, avec des sépultures particulièrement riches. L’ensemble occupait environ cinquante hectares, dont une dizaine pour le noyau fortifié. Bijoux, armes, objets artisanaux et pirogues monoxyles témoignent d’une société développée et de contacts lointains. Les recherches archéologiques systématiques ont commencé en 1954 et se poursuivent aujourd’hui. Le parc archéologique associe les vestiges visibles, un musée, des expositions et une tour d’observation."
  },
  "it": {
    "locale": "it_IT",
    "name": "Insediamento fortificato slavo di Mikulčice",
    "title": "Insediamento slavo di Mikulčice – centro della Grande Moravia | Europe Explorer",
    "description": "Scopri Mikulčice-Valy, importante centro politico e religioso della Grande Moravia, con i resti di chiese, di un palazzo principesco e di fortificazioni altomedievali.",
    "kicker": "Dove batteva il cuore della Grande Moravia lungo il fiume Morava",
    "lead": "Nella pianura alluvionale del fiume Morava sorgeva uno dei centri più importanti della Grande Moravia. Mikulčice racconta il mondo di una sede principesca, delle chiese in pietra, delle fortificazioni e dei commerci a lunga distanza.",
    "support": "Esplora il sito archeologico e i suoi dintorni sulla mappa di Europe Explorer.",
    "cta": "Esplora il sito sulla mappa",
    "storyTitle": "Centro politico e spirituale della Grande Moravia",
    "factLabel": "Lo sapevi?",
    "fact": "A Mikulčice sono documentate dodici chiese e oltre 2.500 tombe.",
    "imageAlt": "Fondamenta in pietra di una chiesa della Grande Moravia nel sito archeologico di Mikulčice-Valy",
    "back": "Torna a Europe Explorer",
    "story": "Nel IX secolo, tra i rami del fiume Morava si estendeva un vasto insediamento fortificato, uno dei principali centri politici e religiosi della Grande Moravia. I canali fluviali e le zone umide offrivano una difesa naturale; l’acropoli fortificata e il suo avamposto formavano il nucleo dell’abitato. Gli scavi hanno portato alla luce i resti di un palazzo principesco, di una basilica a tre navate e di altre chiese. Attorno agli edifici sacri si estendevano cimiteri con sepolture particolarmente ricche. L’intero insediamento occupava circa cinquanta ettari, di cui una decina racchiusi dalle fortificazioni. Gioielli, armi, manufatti e imbarcazioni ricavate da un unico tronco testimoniano una società evoluta e legami lontani. La ricerca archeologica sistematica iniziò nel 1954 e continua ancora oggi. Il parco archeologico unisce le testimonianze sul terreno, un museo, mostre e una torre panoramica."
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Slavische burcht Mikulčice",
    "title": "Slavische burcht Mikulčice – centrum van Groot-Moravië | Europe Explorer",
    "description": "Ontdek Mikulčice-Valy, een belangrijk politiek en religieus centrum van Groot-Moravië, met resten van kerken, een vorstenpaleis en vroegmiddeleeuwse verdedigingswerken.",
    "kicker": "Waar aan de rivier de Morava het hart van Groot-Moravië klopte",
    "lead": "In het overstromingslandschap langs de Morava lag een van de belangrijkste centra van Groot-Moravië. Mikulčice brengt de wereld van een vorstelijke residentie, stenen kerken, verdedigingswerken en verre handelscontacten tot leven.",
    "support": "Verken de archeologische vindplaats en de omgeving op de kaart van Europe Explorer.",
    "cta": "Ontdek de burcht op de kaart",
    "storyTitle": "Politiek en geestelijk centrum van Groot-Moravië",
    "factLabel": "Wist je dat?",
    "fact": "In Mikulčice zijn twaalf kerken en meer dan 2.500 graven aangetoond.",
    "imageAlt": "Stenen funderingen van een Groot-Moravische kerk op de archeologische vindplaats Mikulčice-Valy",
    "back": "Terug naar Europe Explorer",
    "story": "In de negende eeuw lag tussen de rivierarmen van de Morava een uitgestrekte versterkte nederzetting. Zij was een van de belangrijkste politieke en religieuze centra van Groot-Moravië. Rivierarmen en moerassen boden natuurlijke bescherming; de versterkte acropolis met haar voorburcht vormde de kern van de nederzetting. Archeologen legden de resten bloot van een vorstenpaleis, een driebeukige basiliek en andere kerken. Rond de religieuze gebouwen lagen begraafplaatsen met opvallend rijke graven. De hele nederzetting besloeg ongeveer vijftig hectare, waarvan circa tien hectare binnen de verdedigingswerken lag. Sieraden, wapens, ambachtelijke voorwerpen en uitgeholde boomstambootjes wijzen op een ontwikkelde samenleving met contacten over grote afstanden. Het systematische archeologische onderzoek begon in 1954 en gaat nog steeds door. Het huidige archeopark verbindt de zichtbare resten in het landschap met een museum, tentoonstellingen en een uitkijktoren."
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
    '<span aria-current="page">' + escapeHtml(LANGS[lang].name) + '</span></nav>'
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
      '@type': 'TouristAttraction',
      name: 'Slovanské hradiště Mikulčice',
      alternateName: ['Mikulčice-Valy', 'Mikulčice Archaeopark', 'Slavic hillfort of Mikulčice'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'South Moravian Region, Czechia' },
      geo: { '@type': 'GeoCoordinates', latitude: 48.9547708, longitude: 17.1429634 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: LANGS[lang].name, item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, ID)
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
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
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="960" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
